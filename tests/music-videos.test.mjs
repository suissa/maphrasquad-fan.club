import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createRankingStore, isRankingKind, SONG_LIMITS } from '../server/dist/rankings.js';
import { parseYouTubeLink, validateVideoTitle } from '../server/dist/youtube.js';

const SONGS = [
  { key: 'doomed', title: 'Sleep Token - Doomed' },
  { key: 'kill-or-be-killed', title: 'Jutes - Kill or Be Killed' },
];

test('music_video aceita qualquer videoclipe publico do YouTube sem exigir MAPHRA ou musicas', () => {
  assert.equal(isRankingKind('music_video'), true);
  assert.equal(SONG_LIMITS.music_video.min, 0);
  const link = parseYouTubeLink('https://www.youtube.com/watch?v=Tk9TM7-eTmw');
  assert.equal(link.canonicalUrl, 'https://www.youtube.com/watch?v=Tk9TM7-eTmw');
  const validated = validateVideoTitle('Falling In Reverse - "Joseph" (feat. Corey Taylor and Serj Tankian)', 'music_video', SONGS);
  assert.equal(validated.songKey, null);
  assert.equal(validated.marker, 'music_video');
});

test('music_video permite zero, uma ou varias musicas ate o teto e rejeita acima do teto', () => {
  const db = new Database(':memory:');
  const store = createRankingStore(db);
  const zero = store.submit({
    kind: 'music_video',
    title: 'Falling In Reverse - "Joseph" (feat. Corey Taylor and Serj Tankian)',
    author: 'Epitaph Records',
    url: 'https://www.youtube.com/watch?v=Tk9TM7-eTmw',
    description: 'Indicacao da comunidade.',
    songKeys: [],
    views: 123456,
    actorId: 'u:test-suissa',
  });
  assert.equal(zero.kind, 'music_video');
  assert.equal(zero.songKeys.length, 0);
  assert.equal(zero.views, 123456);

  const one = store.submit({
    kind: 'music_video',
    title: 'Clip One',
    author: 'Channel One',
    url: 'https://www.youtube.com/watch?v=aaaaaaaaaaa',
    description: 'Video com uma musica opcional.',
    songKeys: ['doomed'],
    actorId: 'u:test-suissa',
  });
  assert.equal(one.songKeys.length, 1);

  assert.throws(() => store.submit({
    kind: 'music_video',
    title: 'Too Many Songs',
    author: 'Channel Two',
    url: 'https://www.youtube.com/watch?v=bbbbbbbbbbb',
    description: 'Acima do teto de tres musicas.',
    songKeys: ['doomed', 'kill-or-be-killed', 'silence', 'impose'],
    actorId: 'u:test-suissa',
  }));
});

test('migracao da tabela antiga ranking_content adiciona music_video preservando views', () => {
  const db = new Database(':memory:');
  db.exec(`
    CREATE TABLE ranking_content (
      id          TEXT PRIMARY KEY,
      kind        TEXT NOT NULL CHECK(kind IN ('technical_analysis','remix','mashup','reaction')),
      title       TEXT NOT NULL,
      author      TEXT NOT NULL,
      url         TEXT NOT NULL,
      normalized_url TEXT NOT NULL DEFAULT '',
      platform    TEXT NOT NULL DEFAULT 'other',
      external_id TEXT,
      description TEXT NOT NULL DEFAULT '',
      credits     TEXT NOT NULL DEFAULT '',
      metadata    TEXT NOT NULL DEFAULT '{}',
      presentation_image TEXT,
      song_key    TEXT,
      status      TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published','hidden')),
      review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('pending','approved','rejected')),
      reviewed_at TEXT,
      reviewed_by TEXT,
      deleted_at  TEXT,
      submitted_by TEXT NOT NULL,
      created_at  TEXT NOT NULL,
      updated_at  TEXT,
      views INTEGER NOT NULL DEFAULT 0,
      UNIQUE(kind, url)
    );
    INSERT INTO ranking_content (id, kind, title, author, url, submitted_by, created_at, views)
    VALUES ('11111111-1111-1111-1111-111111111111', 'reaction', 'Existing Reaction', 'Author', 'https://www.youtube.com/watch?v=ccccccccccc', 'u:1', '2026-12-01T00:00:00.000Z', 9876);
  `);
  const store = createRankingStore(db);
  const existing = store.get('11111111-1111-1111-1111-111111111111');
  assert.ok(existing);
  assert.equal(existing.views, 9876);
  const inserted = store.submit({
    kind: 'music_video',
    title: 'Falling In Reverse - "Joseph" (feat. Corey Taylor and Serj Tankian)',
    author: 'Epitaph Records',
    url: 'https://www.youtube.com/watch?v=Tk9TM7-eTmw',
    description: 'Indicacao apos migracao.',
    actorId: 'u:test-suissa',
  });
  assert.equal(inserted.kind, 'music_video');
});
