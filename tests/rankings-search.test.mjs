/**
 * #71 — extracao dos rankings para o indice de busca universal.
 *
 * Prova que so conteudo publico entra: oculto pela moderacao e excluido pelo autor
 * ficam fora, e um banco inexistente devolve lista vazia em vez de quebrar o build.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const DESCRIPTION = 'Descricao completa usada para conferir o indice de busca.';

function criarBanco(publicCount = 0) {
  const dir = mkdtempSync(join(tmpdir(), 'maphra-rankings-'));
  const file = join(dir, 'interactions.db');
  const db = new Database(file);
  db.exec(`
    CREATE TABLE ranking_content (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT NOT NULL, author TEXT NOT NULL,
      url TEXT NOT NULL, canonical_url TEXT, platform TEXT, external_id TEXT,
      description TEXT, credits TEXT, thumbnail TEXT, song_key TEXT,
      status TEXT NOT NULL DEFAULT 'published', deleted_at TEXT, deleted_by TEXT,
      submitted_by TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT
    );
    CREATE TABLE ranking_content_songs (
      content_id TEXT NOT NULL, song_key TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (content_id, song_key)
    );
  `);
  const inserir = db.prepare(`
    INSERT INTO ranking_content
      (id, kind, title, author, url, canonical_url, platform, external_id, description,
       song_key, status, deleted_at, deleted_by, submitted_by, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const musicas = db.prepare('INSERT INTO ranking_content_songs (content_id, song_key, position) VALUES (?, ?, ?)');
  const agora = '2026-12-06T10:00:00Z';
  inserir.run(
    '11111111-1111-4111-8111-111111111111', 'remix', 'Remix lo-fi de Doomed', 'DJ Bia',
    'https://youtu.be/aaaaaaaaaaa', 'https://www.youtube.com/watch?v=aaaaaaaaaaa', 'youtube',
    'aaaaaaaaaaa', DESCRIPTION, 'doomed', 'published', null, null, 'u:bia', agora, agora
  );
  musicas.run('11111111-1111-4111-8111-111111111111', 'doomed', 0);
  inserir.run(
    '22222222-2222-4222-8222-222222222222', 'mashup', 'Doomed com Silence', 'DJ Mash',
    'https://youtu.be/bbbbbbbbbbb', 'https://www.youtube.com/watch?v=bbbbbbbbbbb', 'youtube',
    'bbbbbbbbbbb', DESCRIPTION, 'doomed', 'published', null, null, 'u:mash', agora, agora
  );
  musicas.run('22222222-2222-4222-8222-222222222222', 'doomed', 0);
  musicas.run('22222222-2222-4222-8222-222222222222', 'silence', 1);
  for (let index = 0; index < publicCount; index += 1) {
    const id = String(index).padStart(36, '0');
    const createdAt = new Date(Date.UTC(2026, 0, 1, 0, index)).toISOString();
    inserir.run(
      id, 'remix', `Public ranking ${index}`, 'DJ Public',
      `https://youtu.be/${String(index).padStart(11, '0')}`,
      `https://www.youtube.com/watch?v=${String(index).padStart(11, '0')}`,
      'youtube', String(index).padStart(11, '0'), DESCRIPTION, null,
      'published', null, null, 'u:public', createdAt, createdAt
    );
  }
  inserir.run(
    '33333333-3333-4333-8333-333333333333', 'remix', 'Remix oculto', 'DJ Oculto',
    'https://youtu.be/ccccccccccc', 'https://www.youtube.com/watch?v=ccccccccccc', 'youtube',
    'ccccccccccc', DESCRIPTION, 'silence', 'hidden', null, null, 'u:oculto', agora, agora
  );
  inserir.run(
    '44444444-4444-4444-8444-444444444444', 'remix', 'Remix excluido', 'DJ Ex',
    'https://youtu.be/ddddddddddd', 'https://www.youtube.com/watch?v=dddddddddddd', 'youtube',
    'dddddddddddd', DESCRIPTION, 'silence', 'published', agora, 'u:ex', 'u:ex', agora, agora
  );
  db.close();
  return { dir, file };
}

async function carregar(file) {
  process.env.MAPHRA_RANKINGS_DB = file;
  const mod = await import(`../scripts/lib/rankings-search.mjs?db=${encodeURIComponent(file)}`);
  return mod.rankingSearchEntries();
}

test('indice inclui apenas conteudo publicado e nao excluido', async () => {
  const { dir, file } = criarBanco();
  try {
    const itens = await carregar(file);
    assert.equal(itens.length, 2);
    assert.deepEqual(
      itens.map((item) => item.title).sort(),
      ['Doomed com Silence', 'Remix lo-fi de Doomed']
    );
    assert.equal(itens.some((item) => item.title === 'Remix oculto'), false);
    assert.equal(itens.some((item) => item.title === 'Remix excluido'), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('item do indice identifica o tipo e aponta para a aba certa', async () => {
  const { dir, file } = criarBanco();
  try {
    const itens = await carregar(file);
    const remix = itens.find((item) => item.title === 'Remix lo-fi de Doomed');
    const mashup = itens.find((item) => item.title === 'Doomed com Silence');
    assert.equal(remix.type, 'Remix');
    assert.equal(mashup.type, 'Mashup');
    const url = new URL(remix.url, 'https://example.test/');
    assert.equal(url.pathname, '/rankings.html');
    assert.equal(url.searchParams.get('kind'), 'remix');
    assert.equal(url.searchParams.get('id'), '11111111-1111-4111-8111-111111111111');
    assert.equal(url.searchParams.get('song'), 'doomed');
    assert.ok(remix.tags.includes('doomed'));
    assert.ok(mashup.tags.includes('silence'), 'a segunda musica tambem vira tag');
    assert.match(remix.content, /DJ Bia/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('indice inclui todos os conteudos publicos, sem limite fixo', async () => {
  const { dir, file } = criarBanco(501);
  try {
    const itens = await carregar(file);
    assert.equal(itens.length, 503);
    assert.ok(itens.some((item) => item.title === 'Public ranking 0'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('sem banco o indice devolve vazio e o build nao quebra', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'maphra-rankings-vazio-'));
  const file = join(dir, 'nao-existe.db');
  try {
    assert.equal(existsSync(file), false);
    const itens = await carregar(file);
    assert.deepEqual(itens, []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
