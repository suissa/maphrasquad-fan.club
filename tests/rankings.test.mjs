/**
 * Rankings da comunidade (#38, #66, #67, #68, #72) — contrato da API.
 *
 * Roda contra `server/dist/rankings.js` (o `npm test` compila antes) e usa um
 * banco em memoria por teste, para nao depender de estado externo.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  MIN_CONSENSUS,
  RankingError,
  SONG_LIMITS,
  cleanRankingUrl,
  cleanRankingImageUrl,
  cleanStars,
  cleanViews,
  createRankingStore,
  identityStrength,
  isRankingKind,
  isRankingSort,
  normalizeRankingUrl,
  rankingIdentity,
  toSongKey
} from '../server/dist/rankings.js';

const DESCRIPTION = 'Analise detalhada da performance, respiracao e mixagem do cover.';

function setup() {
  const db = new Database(':memory:');
  const rankings = createRankingStore(db);
  const submit = (overrides = {}) => {
    const { pending = false, ...inputOverrides } = overrides;
    const entry = rankings.submit({
      kind: 'technical_analysis',
      title: 'Analise da performance em Doomed',
      author: 'Vocal Coach',
      url: 'https://www.youtube.com/watch?v=' + (inputOverrides.videoId || Math.random().toString(36).slice(2, 13)),
      description: DESCRIPTION,
      songKey: 'doomed',
      actorId: 'u:submiter',
      ...inputOverrides
    });
    if (!pending) rankings.moderate(entry.id, 'approve', 'u:test-admin');
    return entry;
  };
  return { db, rankings, submit };
}

const status = (value) => (error) => error instanceof RankingError && error.status === value;

test('categorias sao explicitas e nunca se misturam', () => {
  const { rankings, submit } = setup();
  const analysis = submit({ kind: 'technical_analysis', pending: true });
  const remix = submit({ kind: 'remix' });
  const mashup = submit({ kind: 'mashup', songKeys: ['doomed', 'silence'] });
  assert.equal(analysis.kind, 'technical_analysis');
  assert.equal(analysis.reviewStatus, 'pending');
  assert.equal(rankings.top('technical_analysis').length, 0);
  rankings.moderate(analysis.id, 'approve', 'u:admin');
  assert.equal(rankings.top('technical_analysis').length, 1);
  assert.equal(rankings.top('remix').length, 1);
  assert.equal(rankings.top('remix')[0].id, remix.id);
  assert.equal(rankings.top('mashup')[0].id, mashup.id);
  assert.equal(isRankingKind('podcast'), false);
});

test('media e quantidade ordenam o ranking, com desempate deterministico', () => {
  const { db, rankings, submit } = setup();
  const best = submit();
  const few = submit();
  const worst = submit();

  rankings.rate(best.id, 'u:a', 5);
  rankings.rate(best.id, 'u:b', 5);
  rankings.rate(few.id, 'u:a', 5);
  rankings.rate(worst.id, 'u:a', 2);

  const top = rankings.top('technical_analysis');
  assert.deepEqual(top.map((entry) => entry.id), [best.id, few.id, worst.id]);
  assert.equal(top[0].reviews, 2);
  assert.equal(top[0].average, 5);

  const t1 = submit();
  const t2 = submit();
  rankings.rate(t1.id, 'u:tie', 5);
  rankings.rate(t2.id, 'u:tie', 5);
  db.prepare('UPDATE ranking_content SET created_at = ? WHERE id IN (?, ?)').run('2026-01-01T00:00:00Z', t1.id, t2.id);
  const tied = rankings
    .top('technical_analysis', { limit: 10 })
    .filter((entry) => entry.id === t1.id || entry.id === t2.id);
  assert.deepEqual(tied.map((entry) => entry.id), [t1.id, t2.id].sort());
});

test('poucas avaliacoes nao viram consenso', () => {
  const { rankings, submit } = setup();
  const entry = submit();
  rankings.rate(entry.id, 'u:a', 5);
  assert.equal(rankings.top('technical_analysis')[0].hasConsensus, false);
  for (let i = 0; i < MIN_CONSENSUS - 1; i += 1) rankings.rate(entry.id, 'u:x' + i, 4);
  assert.equal(rankings.top('technical_analysis')[0].hasConsensus, true);
});

test('uma avaliacao por identidade, editavel, sem inflar a contagem', () => {
  const { rankings, submit } = setup();
  const entry = submit();
  rankings.rate(entry.id, 'u:a', 2);
  const updated = rankings.rate(entry.id, 'u:a', 5);
  assert.equal(updated.reviews, 1);
  assert.equal(updated.average, 5);
  assert.equal(updated.myStars, 5);
});

test('autor nao avalia o proprio envio, nem por identidade de navegador', () => {
  const { rankings, submit } = setup();
  const entry = submit({ actorId: 'u:autor' });
  assert.throws(() => rankings.rate(entry.id, 'u:autor', 5), status(403));
  const visitor = submit({ actorId: 'v:navegador-1' });
  assert.throws(() => rankings.rate(visitor.id, 'v:navegador-1', 5), status(403));
});

test('identidade de navegador e fraca, de sessao e forte', () => {
  assert.equal(identityStrength('u:abc'), 'user');
  assert.equal(identityStrength('v:abc'), 'visitor');
  assert.equal(identityStrength('abc'), 'none');
  assert.equal(rankingIdentity('v:abc'), 'v:abc');
  assert.equal(rankingIdentity('abc'), '');
});

test('descricao, creditos, miniatura e plataforma entram no conteudo', () => {
  const { rankings, submit } = setup();
  const entry = submit({
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    description: DESCRIPTION,
    credits: 'Mix: Fulano · Master: Beltrano',
    thumbnail: 'https://img.example.com/thumb.jpg'
  });
  assert.equal(entry.description, DESCRIPTION);
  assert.equal(entry.credits, 'Mix: Fulano · Master: Beltrano');
  assert.equal(entry.thumbnail, 'https://img.example.com/thumb.jpg');
  assert.equal(entry.platform, 'youtube');
  assert.equal(entry.externalId, 'dQw4w9WgXcQ');
  assert.equal(entry.canonicalUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');

  assert.throws(() => submit({ description: 'curta demais' }), status(400));
  assert.throws(() => submit({ thumbnail: 'http://img.example.com/t.jpg' }), /https/);
  const semDescricao = submit({ description: '' });
  assert.equal(semDescricao.description, '');
});

test('mashup e um unico video: musicas sao opcionais e cada categoria tem seu limite', () => {
  const { rankings, submit } = setup();
  // o conteudo e sempre um video; nenhuma categoria exige musica marcada
  const semMusica = submit({ kind: 'mashup', songKeys: [] });
  assert.deepEqual(semMusica.songs, []);
  assert.equal(semMusica.kind, 'mashup');
  const umaMusica = submit({ kind: 'mashup', songKeys: ['doomed'] });
  assert.deepEqual(umaMusica.songs.map((song) => song.key), ['doomed']);
  const mashup = submit({ kind: 'mashup', songKeys: ['doomed', 'silence'] });
  assert.deepEqual(mashup.songs.map((song) => song.key), ['doomed', 'silence']);

  const quatro = ['doomed', 'silence', 'the-summoning', 'take-me-back-to-eden'];
  const analysis = submit({ kind: 'technical_analysis', songKeys: quatro });
  assert.equal(analysis.songs.length, SONG_LIMITS.technical_analysis.max);

  assert.throws(
    () => submit({ kind: 'technical_analysis', songKeys: [...quatro, 'jaws'] }),
    /no maximo 4/
  );
  const seis = ['doomed', 'silence', 'jaws', 'the-summoning', 'take-me-back-to-eden', 'the-offering'];
  const grande = submit({ kind: 'mashup', songKeys: seis });
  assert.equal(grande.songs.length, 6);
  assert.throws(() => submit({ kind: 'mashup', songKeys: [...seis, 'sundowning'] }), /no maximo 6/);
});

test('musicas repetidas no envio nao duplicam relacao', () => {
  const { rankings, submit } = setup();
  const entry = submit({ kind: 'mashup', songKeys: ['doomed', 'doomed', 'silence'] });
  assert.deepEqual(entry.songs.map((song) => song.key), ['doomed', 'silence']);
  assert.deepEqual(rankings.songKeysOf(entry.id), ['doomed', 'silence']);
});

test('url equivalente da mesma plataforma e detectada como duplicidade', () => {
  const { rankings, submit } = setup();
  submit({ url: 'https://youtu.be/dQw4w9WgXcQ', actorId: 'u:a' });
  assert.throws(
    () => submit({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30s', actorId: 'u:b' }),
    (error) => error instanceof RankingError && error.code === 'duplicate'
  );
  assert.throws(
    () => submit({ url: 'https://m.youtube.com/shorts/dQw4w9WgXcQ', actorId: 'u:c' }),
    status(409)
  );
  // outra categoria aceita o mesmo conteudo
  const remix = submit({ kind: 'remix', url: 'https://youtu.be/dQw4w9WgXcQ', actorId: 'u:d' });
  assert.equal(remix.kind, 'remix');
  assert.equal(rankings.top('remix').length, 1);
});

test('normalizacao por plataforma extrai o id externo', () => {
  assert.deepEqual(normalizeRankingUrl('https://youtu.be/abc123XYZ'), {
    url: 'https://www.youtube.com/watch?v=abc123XYZ',
    canonicalUrl: 'https://www.youtube.com/watch?v=abc123XYZ',
    platform: 'youtube',
    externalId: 'abc123XYZ'
  });
  assert.equal(normalizeRankingUrl('https://www.instagram.com/reel/Cx1y2Z3/').externalId, 'Cx1y2Z3');
  assert.equal(normalizeRankingUrl('https://www.tiktok.com/@user/video/7311111111111111111').externalId, '7311111111111111111');
  assert.equal(normalizeRankingUrl('https://x.com/maphra/status/1234567890').platform, 'x');
  assert.equal(normalizeRankingUrl('https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT').externalId, '4cOdK2wGLETKBW3PvgPWqT');
  const semId = normalizeRankingUrl('https://example.com/algum/post?utm=1');
  assert.equal(semId.platform, 'other');
  assert.equal(semId.externalId, null);
  assert.equal(semId.canonicalUrl, 'https://example.com/algum/post');
  assert.throws(() => normalizeRankingUrl('https://youtu.be/'), /sem id/);
});

test('conteudo oculto sai do ranking, do detalhe e da avaliacao', () => {
  const { rankings, submit } = setup();
  const entry = submit({ url: 'https://example.com/hidden-post' });
  rankings.moderate(entry.id, 'hide', 'u:admin', 'fora do escopo');
  assert.equal(rankings.top('technical_analysis').length, 0);
  assert.equal(rankings.get(entry.id), null);
  assert.throws(() => rankings.rate(entry.id, 'u:a', 5), status(404));
  rankings.moderate(entry.id, 'restore', 'u:admin');
  assert.equal(rankings.top('technical_analysis').length, 1);
  assert.equal(rankings.get(entry.id).status, 'published');
});

test('auditoria de moderacao registra responsavel, acao, motivo e conteudo', () => {
  const { rankings, submit } = setup();
  const entry = submit();
  rankings.moderate(entry.id, 'hide', 'u:admin', 'link quebrado');
  rankings.moderate(entry.id, 'restore', 'u:admin');
  rankings.moderate(entry.id, 'hide', 'u:outro-admin', 'duplicado');
  const events = rankings.events();
  const lifecycle = events.filter((event) => event.action !== 'approve');
  assert.equal(events.length, 4);
  assert.equal(events.find((event) => event.action === 'approve').actorId, 'u:test-admin');
  assert.deepEqual(
    lifecycle.map((event) => [event.actorId, event.action, event.reason, event.title]),
    [
      ['u:outro-admin', 'hide', 'duplicado', entry.title],
      ['u:admin', 'restore', null, entry.title],
      ['u:admin', 'hide', 'link quebrado', entry.title]
    ]
  );
  assert.equal(events[0].contentId, entry.id);
  assert.throws(() => rankings.moderate(entry.id, 'delete', 'u:admin'), /acao invalida/);
  assert.throws(() => rankings.moderate(entry.id, 'hide', ''), status(401));
  assert.throws(() => rankings.moderate(entry.id, 'hide', 'u:admin', 'x'.repeat(301)), /limite/);
});

test('detalhe expoe o conteudo publicado e respeita quem consulta', () => {
  const { rankings, submit } = setup();
  const entry = submit({ actorId: 'u:autor' });
  rankings.rate(entry.id, 'u:eleitor', 4);
  const mine = rankings.get(entry.id, 'u:autor');
  assert.equal(mine.isMine, true);
  assert.equal(mine.myStars, 0);
  const voter = rankings.get(entry.id, 'u:eleitor');
  assert.equal(voter.myStars, 4);
  assert.equal(voter.isMine, false);
  assert.equal(rankings.get('00000000-0000-4000-8000-000000000000'), null);
  assert.throws(() => rankings.get('nao-e-uuid'), status(404));
});

test('autor edita o proprio conteudo e ninguem mais', () => {
  const { rankings, submit } = setup();
  const entry = submit({ actorId: 'u:autor' });
  rankings.rate(entry.id, 'u:eleitor', 5);
  const edited = rankings.update(entry.id, 'u:autor', {
    title: 'Analise revisada do cover',
    description: 'Texto novo, mais completo, sobre a mesma analise.',
    songKeys: ['silence']
  });
  rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.equal(edited.title, 'Analise revisada do cover');
  assert.deepEqual(edited.songs.map((song) => song.key), ['silence']);
  assert.equal(edited.reviews, 1, 'avaliacoes sobrevivem a edicao');
  assert.equal(edited.average, 5);
  assert.equal(rankings.top('technical_analysis', { songKey: toSongKey('doomed') }).length, 0);
  assert.equal(rankings.top('technical_analysis', { songKey: toSongKey('silence') }).length, 1);

  assert.throws(() => rankings.update(entry.id, 'u:outro', { title: 'sequestrei o conteudo' }), status(403));
  assert.throws(() => rankings.update(entry.id, '', { title: 'sem identidade' }), status(401));
  assert.throws(() => rankings.update(entry.id, 'u:autor', { url: 'http://example.com/outro' }), /https/);
});

test('autor exclui logicamente, preserva avaliacoes e restaura', () => {
  const { rankings, submit } = setup();
  const entry = submit({ actorId: 'u:autor' });
  rankings.rate(entry.id, 'u:eleitor', 4);
  const removed = rankings.remove(entry.id, 'u:autor');
  assert.notEqual(removed.deletedAt, null);
  assert.equal(rankings.top('technical_analysis').length, 0);
  assert.equal(rankings.get(entry.id), null);
  assert.throws(() => rankings.rate(entry.id, 'u:outro', 3), status(404));
  assert.throws(() => rankings.update(entry.id, 'u:autor', { title: 'nao pode editar excluido' }), status(409));

  const hidden = rankings.get(entry.id, 'u:autor', { includeUnavailable: true });
  assert.equal(hidden.reviews, 1, 'avaliacao preservada na exclusao logica');

  assert.throws(() => rankings.remove(entry.id, 'u:outro'), status(403));
  assert.throws(() => rankings.undelete(entry.id, 'u:outro'), status(403));
  const restored = rankings.undelete(entry.id, 'u:autor');
  rankings.moderate(entry.id, 'approve', 'u:admin');
  assert.equal(restored.deletedAt, null);
  assert.equal(rankings.top('technical_analysis').length, 1);
  assert.equal(rankings.top('technical_analysis')[0].reviews, 1);
});

test('pagina sem alterar a ordenacao oficial do Top 10', () => {
  const { rankings } = setup();
  const created = [];
  for (let i = 0; i < 7; i += 1) {
    const entry = rankings.submit({
      kind: 'remix',
      title: 'Remix numero ' + i,
      author: 'DJ ' + i,
      url: 'https://example.com/pagina-' + i,
      description: DESCRIPTION,
      songKey: 'doomed',
      actorId: 'u:autor-' + i
    });
    rankings.moderate(entry.id, 'approve', 'u:admin');
    for (let vote = 0; vote <= i; vote += 1) rankings.rate(entry.id, 'u:voter-' + i + '-' + vote, 5);
    created.push(entry);
  }
  const firstPage = rankings.list('remix', { limit: 3, offset: 0 });
  assert.equal(firstPage.total, 7);
  assert.equal(firstPage.items.length, 3);
  assert.equal(firstPage.hasMore, true);
  const secondPage = rankings.list('remix', { limit: 3, offset: 3 });
  assert.equal(secondPage.offset, 3);
  const ids = [...firstPage.items, ...secondPage.items].map((entry) => entry.id);
  assert.deepEqual(ids, rankings.top('remix', { limit: 6 }).map((entry) => entry.id));
  assert.equal(new Set(ids).size, ids.length, 'nenhum item repetido entre paginas');
  const lastPage = rankings.list('remix', { limit: 50, offset: 6 });
  assert.equal(lastPage.items.length, 1);
  assert.equal(lastPage.hasMore, false);
});

test('filtro por musica considera qualquer faixa ligada ao conteudo', () => {
  const { rankings } = setup();
  const mashup = rankings.submit({
    kind: 'mashup',
    title: 'Doomed com Silence',
    author: 'DJ Mash',
    url: 'https://example.com/mashup-1',
    description: DESCRIPTION,
    songKeys: ['doomed', 'silence'],
    actorId: 'u:mash'
  });
  rankings.moderate(mashup.id, 'approve', 'u:admin');
  assert.equal(rankings.top('mashup', { songKey: toSongKey('doomed') }).length, 1);
  assert.equal(rankings.top('mashup', { songKey: toSongKey('silence') })[0].id, mashup.id);
  assert.equal(rankings.top('mashup', { songKey: toSongKey('jaws') }).length, 0);
  const bySong = rankings.listBySong('silence');
  assert.equal(bySong.mashup.length, 1);
  assert.deepEqual(bySong.technical_analysis, []);
});

test('busca do ranking acha por titulo, autoria, descricao e musica', () => {
  const { rankings, submit } = setup();
  submit({ title: 'Respiracao no refrao', author: 'Coach Ana', songKey: 'doomed' });
  submit({ kind: 'remix', title: 'Versao lo-fi', author: 'DJ Bia', songKeys: ['silence'], description: 'Remix suave com foco no violao.' });
  assert.equal(rankings.list('technical_analysis', { query: 'respiracao' }).total, 1);
  assert.equal(rankings.list('technical_analysis', { query: 'ana' }).total, 1);
  assert.equal(rankings.list('remix', { query: 'violao' }).total, 1);
  assert.equal(rankings.list('remix', { query: 'silence' }).total, 1);
  assert.equal(rankings.list('technical_analysis', { query: 'nada-a-ver' }).total, 0);
});

test('meus envios listam inclusive oculto e excluido, com paginacao', () => {
  const { rankings, submit } = setup();
  const first = submit({ actorId: 'u:autor' });
  const second = submit({ actorId: 'u:autor' });
  submit({ actorId: 'u:outro' });
  rankings.remove(second.id, 'u:autor');
  const page = rankings.listBySubmitter('u:autor', { limit: 10 });
  assert.equal(page.total, 2);
  assert.deepEqual(page.items.map((entry) => entry.id).sort(), [first.id, second.id].sort());
  const limited = rankings.listBySubmitter('u:autor', { limit: 1 });
  assert.equal(limited.items.length, 1);
  assert.equal(limited.hasMore, true);
  assert.equal(rankings.listBySubmitter('').total, 0);
});

test('moderacao lista ocultos e excluidos sem vazar para o publico', () => {
  const { rankings, submit } = setup();
  const hidden = submit();
  const deleted = submit();
  rankings.moderate(hidden.id, 'hide', 'u:admin', 'analise duplicada');
  rankings.remove(deleted.id, 'u:submiter');
  assert.equal(rankings.list('technical_analysis').total, 0);
  assert.equal(rankings.listForModeration({ status: 'hidden' }).total, 1);
  assert.equal(rankings.listForModeration({ status: 'deleted' }).total, 1);
  assert.equal(rankings.listForModeration({ status: 'published' }).total, 0);
  assert.equal(rankings.listForModeration().total, 2);
});

test('validacao de url, estrelas, titulo, musica e identidade', () => {
  assert.throws(() => cleanRankingUrl('http://example.com'), /https/);
  assert.throws(() => cleanRankingUrl('nao-e-url'), /invalida/);
  assert.equal(cleanRankingUrl('https://example.com/x#frag'), 'https://example.com/x');
  assert.throws(() => cleanStars(0), /1 a 5/);
  assert.throws(() => cleanStars(6), /1 a 5/);
  assert.throws(() => cleanStars(3.5), /1 a 5/);
  assert.equal(cleanStars('4'), 4);
  assert.equal(rankingIdentity('u:abc'), 'u:abc');
  assert.equal(rankingIdentity('abc'), '');
  assert.equal(toSongKey('Doomed'), 'doomed');
  assert.throws(() => toSongKey('Doomed!!'), /invalida/);
  const { rankings } = setup();
  assert.throws(
    () => rankings.submit({ kind: 'remix', title: 'ab', author: 'x', url: 'https://example.com/z', actorId: 'u:a' }),
    /3 caracteres/
  );
  assert.throws(
    () => rankings.submit({ kind: 'remix', title: 'abc', author: '', url: 'https://example.com/z', actorId: 'u:a' }),
    /autoria/
  );
  assert.throws(
    () => rankings.submit({ kind: 'remix', title: 'abc', author: 'x', url: 'https://example.com/z', actorId: '' }),
    /identidade/
  );
});

test('mesmo conteudo nao entra duas vezes e envio tem limite por hora', () => {
  const { rankings, submit } = setup();
  submit({ url: 'https://example.com/dup', actorId: 'u:dup' });
  assert.throws(
    () => submit({ url: 'https://example.com/dup', actorId: 'u:dup' }),
    (error) => error instanceof RankingError && error.status === 409 && error.code === 'duplicate'
  );
  for (let i = 1; i <= 5; i += 1) submit({ url: 'https://example.com/burst' + i, actorId: 'u:burst' });
  assert.throws(
    () => submit({ url: 'https://example.com/burst6', actorId: 'u:burst' }),
    (error) => error instanceof RankingError && error.status === 429 && error.code === 'rate_limit'
  );
});

test('erros carregam codigo estavel para o cliente', () => {
  const { rankings, submit } = setup();
  const entry = submit({ actorId: 'u:autor' });
  const codes = [];
  const capture = (fn) => {
    try {
      fn();
    } catch (error) {
      codes.push([error.status, error.code]);
      return;
    }
    assert.fail('esperava erro');
  };
  capture(() => rankings.rate(entry.id, 'u:autor', 5));
  capture(() => rankings.rate(entry.id, 'u:eleitor', 9));
  capture(() => rankings.rate('00000000-0000-4000-8000-000000000000', 'u:eleitor', 5));
  capture(() => rankings.rate(entry.id, '', 5));
  capture(() => rankings.update(entry.id, 'u:outro', { title: 'sem permissao' }));
  submit({ kind: 'remix', title: 'Remix repetido', author: 'DJ', url: 'https://example.com/mesmo-link', actorId: 'u:dup-1' });
  capture(() =>
    rankings.submit({ kind: 'remix', title: 'Remix repetido', author: 'DJ', url: 'https://example.com/mesmo-link', actorId: 'u:dup-2' })
  );
  assert.deepEqual(codes, [
    [403, 'forbidden'],
    [400, 'invalid_rating'],
    [404, 'not_found'],
    [401, 'identity_required'],
    [403, 'forbidden'],
    [409, 'duplicate']
  ]);
});

test('categoria reaction funciona com migracao de tabela antiga e expoe submittedByUserId', () => {
  const db = new Database(':memory:');
  db.exec(`
    CREATE TABLE ranking_content (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK(kind IN ('technical_analysis','remix','mashup')),
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      url TEXT NOT NULL,
      song_key TEXT,
      status TEXT NOT NULL DEFAULT 'published',
      submitted_by TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
  const rankings = createRankingStore(db);
  const entry = rankings.submit({
    kind: 'reaction',
    title: 'React incrível ao cover',
    author: 'Canal React',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    description: 'Reação detalhada com comentários sobre técnica vocal.',
    songKey: 'cancao-teste',
    actorId: 'u:sugestor-1',
  });
  assert.equal(entry.kind, 'reaction');
  assert.equal(entry.submittedByUserId, 'sugestor-1');
  const approved = rankings.moderate(entry.id, 'approve', 'u:admin-1');
  assert.equal(approved.reviewStatus, 'approved');
  const bySong = rankings.listBySong('cancao-teste');
  assert.equal(bySong.reaction.length, 1);
  assert.equal(bySong.reaction[0].id, entry.id);
});

test('ordem por visualizacoes: mais visto primeiro, nota como desempate', () => {
  const { rankings, submit } = setup();
  const primeiro = submit({
    kind: 'mashup',
    videoId: 'viewsAAA001',
    title: 'Mashup com muitas visualizacoes',
    author: 'Canal Grande',
    views: 250000
  });
  const segundo = submit({
    kind: 'mashup',
    videoId: 'viewsBBB002',
    title: 'Mashup com poucas visualizacoes',
    author: 'Canal Pequeno',
    views: 1200
  });
  // A nota maior continua existindo, so nao manda na ordem por visualizacoes.
  rankings.rate(segundo.id, 'u:ouvinte-1', 5);
  rankings.rate(segundo.id, 'u:ouvinte-2', 4);
  rankings.rate(primeiro.id, 'u:ouvinte-1', 1);

  const porViews = rankings.top('mashup', { sort: 'views' });
  assert.deepEqual(porViews.map((entry) => entry.id), [primeiro.id, segundo.id]);
  assert.equal(porViews[0].views, 250000);
  assert.equal(porViews[1].average, 4.5);

  const porNota = rankings.top('mashup');
  assert.deepEqual(porNota.map((entry) => entry.id), [segundo.id, primeiro.id]);

  const pagina = rankings.list('mashup', { sort: 'views', limit: 1 });
  assert.deepEqual(pagina.items.map((entry) => entry.id), [primeiro.id]);
  assert.equal(pagina.total, 2);
  assert.equal(pagina.hasMore, true);
});

test('visualizacoes invalidas e ordem desconhecida nao passam', () => {
  const { rankings } = setup();
  assert.throws(
    () => rankings.submit({
      kind: 'mashup',
      title: 'Mashup com views negativas',
      author: 'Canal',
      url: 'https://www.youtube.com/watch?v=viewsNeg0001',
      description: DESCRIPTION,
      views: -5,
      actorId: 'u:autor'
    }),
    status(400)
  );
  assert.equal(cleanViews(undefined), 0);
  assert.equal(cleanViews('42'), 42);
  assert.equal(isRankingSort('views'), true);
  assert.equal(isRankingSort('nota'), false);
  // ordem desconhecida cai no padrao por nota, sem quebrar a listagem
  assert.equal(rankings.top('mashup', { sort: 'nota' }).length, 0);
});
