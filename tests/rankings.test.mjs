import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  MIN_CONSENSUS,
  RankingError,
  cleanRankingUrl,
  cleanRankingImageUrl,
  cleanStars,
  createRankingStore,
  isRankingKind,
  rankingIdentity
} from '../server/dist/rankings.js';

function setup() {
  const db = new Database(':memory:');
  const rankings = createRankingStore(db);
  const submit = (overrides = {}) => {
    const input = {
      kind: 'technical_analysis',
      title: 'Analise da performance em Doomed',
      author: 'Vocal Coach',
      url: 'https://www.youtube.com/watch?v=' + (overrides.id || Math.random().toString(36).slice(2, 13)),
      description: 'Uma análise detalhada da interpretação e da produção vocal.',
      presentationImage: null,
      songKey: 'doomed',
      actorId: 'u:submiter',
      ...overrides
    };
    if (input.kind === 'mashup' && overrides.songKey === undefined && overrides.songKeys === undefined) {
      input.songKeys = ['doomed', 'silence'];
    }
    return rankings.submit(input);
  };
  return { db, rankings, submit };
}

test('categorias sao explicitas e nunca se misturam', () => {
  const { rankings, submit } = setup();
  const analysis = submit({ kind: 'technical_analysis', url: 'https://example.com/a' });
  const remix = submit({ kind: 'remix', url: 'https://example.com/b' });
  const mashup = submit({ kind: 'mashup', url: 'https://example.com/c' });
  for (const entry of [analysis, remix, mashup]) rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.equal(analysis.kind, 'technical_analysis');
  assert.equal(analysis.reviewStatus, 'pending');
  assert.equal(rankings.top('technical_analysis').length, 1);
  assert.equal(rankings.top('remix').length, 1);
  assert.equal(rankings.top('remix')[0].id, remix.id);
  assert.equal(rankings.top('mashup')[0].id, mashup.id);
  assert.equal(isRankingKind('podcast'), false);
});

test('media e quantidade ordenam o ranking, com desempate determinístico', () => {
  const { db, rankings, submit } = setup();
  const best = submit({ url: 'https://example.com/best' });
  const few = submit({ url: 'https://example.com/few' });
  const worst = submit({ url: 'https://example.com/worst' });
  for (const entry of [best, few, worst]) rankings.moderate(entry.id, 'approve', 'u:admin');

  rankings.rate(best.id, 'u:a', 5); rankings.rate(best.id, 'u:b', 5);
  rankings.rate(few.id, 'u:a', 5);
  rankings.rate(worst.id, 'u:a', 2);

  const top = rankings.top('technical_analysis');
  assert.deepEqual(top.map((entry) => entry.id), [best.id, few.id, worst.id]);
  assert.equal(top[0].reviews, 2);
  assert.equal(top[0].average, 5);

  // empate total (mesma media, mesma quantidade, mesmo created_at) -> ordena por id
  const t1 = submit({ url: 'https://example.com/tie-1' });
  const t2 = submit({ url: 'https://example.com/tie-2' });
  rankings.moderate(t1.id, 'approve', 'u:admin');
  rankings.moderate(t2.id, 'approve', 'u:admin');
  rankings.rate(t1.id, 'u:tie', 5);
  rankings.rate(t2.id, 'u:tie', 5);
  db.prepare('UPDATE ranking_content SET created_at = ? WHERE id IN (?, ?)').run('2026-01-01T00:00:00Z', t1.id, t2.id);
  const tied = rankings.top('technical_analysis', { limit: 10 }).filter((entry) => entry.id === t1.id || entry.id === t2.id);
  assert.deepEqual(tied.map((entry) => entry.id), [t1.id, t2.id].sort());
});

test('poucas avaliacoes nao viram consenso', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/consensus' });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  rankings.rate(entry.id, 'u:a', 5);
  assert.equal(rankings.top('technical_analysis')[0].hasConsensus, false);
  for (let i = 0; i < MIN_CONSENSUS - 1; i += 1) rankings.rate(entry.id, 'u:x' + i, 4);
  assert.equal(rankings.top('technical_analysis')[0].hasConsensus, true);
});

test('uma avaliacao por identidade, editavel, sem inflar a contagem', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/edit' });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  rankings.rate(entry.id, 'u:a', 2);
  const updated = rankings.rate(entry.id, 'u:a', 5);
  assert.equal(updated.reviews, 1);
  assert.equal(updated.average, 5);
  assert.equal(updated.myStars, 5);
});

test('autor nao avalia o proprio envio', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/self', actorId: 'u:autor' });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.throws(() => rankings.rate(entry.id, 'u:autor', 5), (error) => error instanceof RankingError && error.status === 403);
});

test('conteudo oculto sai do ranking e volta ao restaurar', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/hidden' });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  rankings.moderate(entry.id, 'hide', 'u:admin');
  assert.equal(rankings.top('technical_analysis').length, 0);
  assert.equal(rankings.get(entry.id).status, 'hidden');
  assert.throws(() => rankings.rate(entry.id, 'u:a', 5), (error) => error.status === 404);
  rankings.moderate(entry.id, 'restore', 'u:admin');
  assert.equal(rankings.top('technical_analysis').length, 1);
});

test('filtro por musica e lista por musica com as tres categorias', () => {
  const { rankings, submit } = setup();
  const doomed = submit({ url: 'https://example.com/doomed', songKey: 'doomed' });
  const silence = submit({ url: 'https://example.com/silence', songKey: 'silence' });
  const remix = submit({ kind: 'remix', url: 'https://example.com/doomed-remix', songKey: 'doomed' });
  for (const entry of [doomed, silence, remix]) rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.equal(rankings.top('technical_analysis', { songKey: 'doomed' }).length, 1);
  const bySong = rankings.listBySong('doomed');
  assert.equal(bySong.technical_analysis.length, 1);
  assert.equal(bySong.remix.length, 1);
  assert.deepEqual(bySong.mashup, []);
});

test('validacao de url, estrelas, titulo e identidade', () => {
  assert.throws(() => cleanRankingUrl('http://example.com'), /https/);
  assert.throws(() => cleanRankingUrl('nao-e-url'), /invalida/);
  assert.equal(cleanRankingUrl('https://example.com/x#frag'), 'https://example.com/x');
  assert.throws(() => cleanStars(0), /1 a 5/);
  assert.throws(() => cleanStars(6), /1 a 5/);
  assert.throws(() => cleanStars(3.5), /1 a 5/);
  assert.equal(cleanStars('4'), 4);
  assert.equal(rankingIdentity('u:abc'), 'u:abc');
  assert.equal(rankingIdentity('abc'), '');
  const { rankings } = setup();
  const required = { description: 'Descrição suficientemente longa para a contribuição.' };
  assert.throws(() => rankings.submit({ ...required, kind: 'remix', title: 'ab', author: 'x', url: 'https://example.com/z', actorId: 'u:a' }), /3 caracteres/);
  assert.throws(() => rankings.submit({ ...required, kind: 'remix', title: 'abc', author: '', url: 'https://example.com/z', actorId: 'u:a' }), /autoria/);
  assert.throws(() => rankings.submit({ ...required, kind: 'remix', title: 'abc', author: 'x', url: 'https://example.com/z', actorId: '' }), /identidade/);
  assert.equal(cleanRankingImageUrl(''), null);
  assert.throws(() => cleanRankingImageUrl('http://images.example.com/cover.jpg'), /https/);
  assert.equal(cleanRankingImageUrl('https://images.example.com/cover.jpg#preview'), 'https://images.example.com/cover.jpg');
  assert.throws(
    () => rankings.submit({
      kind: 'remix', title: 'abc', author: 'x', url: 'https://example.com/z', description: 'curta', actorId: 'u:a'
    }),
    /20 caracteres/
  );
});

test('mesmo conteudo nao entra duas vezes e envio tem limite por hora', () => {
  const { rankings, submit } = setup();
  submit({ url: 'https://example.com/dup', actorId: 'u:dup' });
  assert.throws(() => submit({ url: 'https://example.com/dup', actorId: 'u:dup' }), (error) => error.status === 409);
  for (let i = 1; i <= 5; i += 1) submit({ url: 'https://example.com/burst' + i, actorId: 'u:burst' });
  assert.throws(
    () => submit({ url: 'https://example.com/burst6', actorId: 'u:burst' }),
    (error) => error instanceof RankingError && error.status === 429
  );
});

test('novos envios ficam privados ate aprovacao e aceitam descricao e imagem', () => {
  const { rankings, submit } = setup();
  const entry = submit({
    url: 'https://example.com/pending',
    description: 'Análise de respiração, dinâmica e interpretação nesta performance.',
    presentationImage: 'https://images.example.com/preview.jpg',
  });

  assert.equal(entry.reviewStatus, 'pending');
  assert.equal(entry.description, 'Análise de respiração, dinâmica e interpretação nesta performance.');
  assert.equal(entry.presentationImage, 'https://images.example.com/preview.jpg');
  assert.deepEqual(rankings.top('technical_analysis'), []);
  assert.deepEqual(rankings.listForModeration('pending').map((item) => item.id), [entry.id]);
  assert.deepEqual(rankings.listBySubmitter('u:submiter').map((item) => item.reviewStatus), ['pending']);
  assert.throws(() => rankings.rate(entry.id, 'u:voter', 5), (error) => error.status === 404);
  assert.throws(() => rankings.moderate(entry.id, 'approve', ''), (error) => error.status === 401);

  const approved = rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.equal(approved.reviewStatus, 'approved');
  assert.equal(rankings.top('technical_analysis')[0].id, entry.id);
  assert.throws(() => rankings.moderate(entry.id, 'approve', 'u:admin'), (error) => error.status === 409);
  assert.equal(rankings.events()[0].action, 'approve');
});

test('urls equivalentes nao duplicam conteudo e metadados preservam plataforma e id', () => {
  const { rankings, submit } = setup();
  const entry = submit({
    url: 'https://youtu.be/abcdefghijk?si=share',
    credits: 'Editing: Example',
    metadata: { language: 'en', durationSeconds: 240 },
  });
  assert.equal(entry.url, 'https://www.youtube.com/watch?v=abcdefghijk');
  assert.equal(entry.platform, 'youtube');
  assert.equal(entry.externalId, 'abcdefghijk');
  assert.equal(entry.credits, 'Editing: Example');
  assert.deepEqual(entry.metadata, { language: 'en', durationSeconds: 240 });
  assert.throws(
    () => submit({ url: 'https://www.youtube.com/watch?v=abcdefghijk', actorId: 'u:another' }),
    (error) => error.status === 409,
  );
});

test('mashup associa duas ou mais musicas, edita, restaura e continua em revisao', () => {
  const { rankings, submit } = setup();
  assert.throws(
    () => submit({ kind: 'mashup', url: 'https://example.com/one', songKeys: ['doomed'] }),
    /pelo menos duas/,
  );
  const entry = submit({
    kind: 'mashup',
    url: 'https://example.com/mashup',
    songKeys: ['doomed', 'silence'],
  });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.deepEqual(rankings.listBySong('doomed').mashup.map((item) => item.id), [entry.id]);
  assert.deepEqual(rankings.listBySong('silence').mashup.map((item) => item.id), [entry.id]);

  const edited = rankings.update(entry.id, 'u:submiter', {
    title: 'Updated mashup',
    songKeys: ['silence', 'new-song'],
  });
  assert.equal(edited.reviewStatus, 'pending');
  assert.equal(edited.status, 'hidden');
  assert.deepEqual(edited.songKeys, ['silence', 'new-song']);
  assert.deepEqual(rankings.listBySong('doomed').mashup, []);

  const deleted = rankings.remove(entry.id, 'u:submiter', 'No longer available');
  assert.notEqual(deleted.deletedAt, null);
  assert.deepEqual(rankings.listBySubmitter('u:submiter').map((item) => item.id), [entry.id]);
  const restored = rankings.restore(entry.id, 'u:submiter');
  assert.equal(restored.deletedAt, null);
  assert.equal(restored.reviewStatus, 'pending');
  assert.deepEqual(
    rankings.events().map((event) => event.action).sort(),
    ['approve', 'delete', 'edit', 'restore'],
  );
});

test('browse busca e pagina apenas conteudo publico com ordenacao estavel', () => {
  const { rankings, submit } = setup();
  const visible = submit({ url: 'https://example.com/visible', title: 'Visible vocal analysis' });
  const pending = submit({ url: 'https://example.com/pending-search', title: 'Hidden vocal analysis' });
  rankings.moderate(visible.id, 'approve', 'u:admin');
  const page = rankings.browse('technical_analysis', { query: 'vocal', limit: 1, offset: 0 });
  assert.deepEqual(page.entries.map((entry) => entry.id), [visible.id]);
  assert.equal(page.total, 1);
  assert.equal(page.hasMore, false);
  assert.deepEqual(rankings.searchPublic('vocal').map((entry) => entry.id), [visible.id]);
  const mine = rankings.browseBySubmitter('u:submiter', { limit: 1, offset: 1 });
  assert.equal(mine.total, 2);
  assert.equal(mine.entries.length, 1);
  assert.equal(mine.hasMore, false);
  assert.equal(pending.reviewStatus, 'pending');
});

test('envios rejeitados nao aparecem nem aceitam avaliacao', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/rejected' });
  const rejected = rankings.moderate(entry.id, 'reject', 'u:admin', 'Link does not meet the submission criteria.');
  assert.equal(rejected.reviewStatus, 'rejected');
  assert.deepEqual(rankings.top('technical_analysis'), []);
  assert.deepEqual(rankings.listBySubmitter('u:submiter').map((item) => item.reviewStatus), ['rejected']);
  assert.throws(() => rankings.rate(entry.id, 'u:voter', 4), (error) => error.status === 404);
});

test('migracao aprova registros existentes sem divulgar novos pendentes', () => {
  const db = new Database(':memory:');
  db.exec(`
    CREATE TABLE ranking_content (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT NOT NULL, author TEXT NOT NULL,
      url TEXT NOT NULL, song_key TEXT, status TEXT NOT NULL DEFAULT 'published',
      submitted_by TEXT NOT NULL, created_at TEXT NOT NULL, UNIQUE(kind, url)
    );
    INSERT INTO ranking_content VALUES (
      'legacy-id', 'remix', 'Legacy remix', 'Legacy artist', 'https://example.com/legacy',
      NULL, 'published', 'u:legacy', '2025-01-01T00:00:00.000Z'
    );
  `);
  const rankings = createRankingStore(db);
  const legacy = rankings.get('legacy-id');
  assert.equal(legacy.reviewStatus, 'approved');
  assert.equal(legacy.description, '');
  assert.equal(rankings.top('remix')[0].id, 'legacy-id');
  const submitted = rankings.submit({
    kind: 'remix',
    title: 'New pending remix',
    author: 'Artist',
    url: 'https://example.com/new',
    description: 'This is a sufficiently detailed submission description.',
    actorId: 'u:new',
  });
  assert.equal(submitted.reviewStatus, 'pending');
  assert.deepEqual(rankings.top('remix').map((item) => item.id), ['legacy-id']);
});
