/**
 * Catalogo de mashups da MAPHRA no YouTube.
 *
 * Idempotente: cada item e chaveado pela URL canonica do YouTube (`kind = 'mashup'`),
 * entao rodar de novo so atualiza titulo, autor e visualizacoes — nunca duplica.
 *
 * Entram apenas mashups/duetos/switching vocals com a voz da MAPHRA; covers do
 * canal oficial, reaction e reup sem mashup ficam de fora. As visualizacoes sao
 * um retrato do dia em que a lista foi medida (`VIEWS_SNAPSHOT`), nao um numero
 * ao vivo: para atualizar, rode de novo com os valores novos.
 *
 * Uso (raiz do repo):
 *   node scripts/seed-mashups.mjs                 # grava em data/interactions.db
 *   MAPHRA_DB=/outro.db node scripts/seed-mashups.mjs
 */
import Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DB_PATH = process.env.MAPHRA_DB ?? resolve(ROOT, 'data/interactions.db');
const VIEWS_SNAPSHOT = '2026-12-09';
const CATALOG_ACTOR = 'u:catalog-maphra';

/**
 * `songKey` liga o mashup a musica da MAPHRA usada nele (opcional: "dueto com
 * Bad Omens" nao diz qual faixa, entao fica sem vinculo).
 */
const MASHUPS = [
  {
    videoId: 'kVww4E4_8Lc',
    title: 'The Maphra + Faouzia Mashup You Didn\'t Know You Needed!',
    author: 'Off Ramp Radio',
    views: 253986,
    songKey: 'unethical',
    description: 'Mashup que junta a voz da MAPHRA ao material da Faouzia, com foco no timbre de "Unethical".'
  },
  {
    videoId: 'zUpelsHU3fQ',
    title: 'Faouzia & MAPHRA - Unethical (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 75524,
    songKey: 'unethical',
    description: 'Switch de vocais que coloca a MAPHRA e a Faouzia dividindo a mesma base de "Unethical".'
  },
  {
    videoId: 'DHBf0IoukMQ',
    title: 'Sleep Token x MAPHRA - Take Me Back To Eden (Epic Duet Remix)',
    author: '1A1',
    views: 74782,
    songKey: 'take-me-back-to-eden',
    description: 'Dueto montado sobre "Take Me Back To Eden", alternando as vozes de Sleep Token e MAPHRA.'
  },
  {
    videoId: 'FAdY60gNdio',
    title: 'Take Me Back To Eden Mashup - Sleep Token x Maphra',
    author: 'Echo Ritual',
    views: 65376,
    songKey: 'take-me-back-to-eden',
    description: 'Mashup de "Take Me Back To Eden" com as duas vozes empilhadas nas estrofes e no refrao.'
  },
  {
    videoId: 'mEX8JVQR1_k',
    title: 'Courtney LaPlante & MAPHRA - Circle With Me (Dual Vocal Edit)',
    author: 'Off Ramp Radio',
    views: 59926,
    songKey: 'circle-with-me',
    description: 'Edicao de vocais duplos de "Circle With Me": Courtney LaPlante (Spiritbox) e MAPHRA na mesma faixa.'
  },
  {
    videoId: 'vT_5e7kl-1E',
    title: 'Bring Me The Horizon & MAPHRA - Doomed (Switching Vocals) | A Side',
    author: 'RU$H',
    views: 37456,
    songKey: 'doomed',
    description: 'Lado A de um switching vocals de "Doomed", com Oliver Sykes e MAPHRA se revezando.'
  },
  {
    videoId: 'uSIO4i0TeIk',
    title: 'They NEED to Collab! MAPHRA & Jutes "Kill or be Killed" Vocal Overlay',
    author: 'Off Ramp Radio',
    views: 36684,
    songKey: 'kill-or-be-killed',
    description: 'Sobreposicao vocal que simula o dueto que o publico pede entre MAPHRA e Jutes em "Kill or be Killed".'
  },
  {
    videoId: 'zvFd4qLGtfs',
    title: 'Sleep Token x Maphra - Take Me Back To Eden (Epic Mix) | REMASTERED',
    author: '1A1',
    views: 14683,
    songKey: 'take-me-back-to-eden',
    description: 'Versao remasterizada do mix epico de "Take Me Back To Eden" com Sleep Token e MAPHRA.'
  },
  {
    videoId: '9Nyfcsru6N4',
    title: 'Maphra x The Plot In You - Silence (FULL MASHUP)',
    author: 'Off Ramp Radio',
    views: 11387,
    songKey: 'silence',
    description: 'Mashup completo de "Silence", com a MAPHRA dividindo a musica com o The Plot In You.'
  },
  {
    videoId: 'kRQIAFPiC5U',
    title: 'Jutes and MAPHRA - Kill or Be Killed (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 8961,
    songKey: 'kill-or-be-killed',
    description: 'Switching vocals de "Kill or Be Killed" alternando Jutes e MAPHRA na mesma faixa.'
  },
  {
    videoId: 'bRx_Ey02uM4',
    title: 'End Of You - Amy Lee, Poppy, Courtney LaPlante & Maphra (Full Vocal Mashup)',
    author: 'Off Ramp Radio',
    views: 5669,
    songKey: 'end-of-you',
    description: 'Mashup vocal de "End of You" com Amy Lee, Poppy, Courtney LaPlante e MAPHRA na mesma musica.'
  },
  {
    videoId: 'cfTj23exW0c',
    title: 'Linkin Park & MAPHRA - The Emptiness Machine (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 5363,
    songKey: 'emptiness-machine',
    description: 'Switching vocals de "The Emptiness Machine" com Linkin Park e MAPHRA se alternando.'
  },
  {
    videoId: '9jaXFBiZ_nE',
    title: 'MAPHRA x Sleep Token - Take Me Back to Eden - MASHUP',
    author: 'D\'Artagnan',
    views: 3943,
    songKey: 'take-me-back-to-eden',
    description: 'Mashup direto de "Take Me Back To Eden" misturando Sleep Token e a voz da MAPHRA.'
  },
  {
    videoId: 'CWyg9qpTlls',
    title: 'The Plot In You & MAPHRA - Silence (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 3692,
    songKey: 'silence',
    description: 'Switching vocals de "Silence", com The Plot In You e MAPHRA trocando as partes.'
  },
  {
    videoId: 'J4yr2MnLrYs',
    title: 'BMTH X Marphra - doomed - fan remix',
    author: 'dan B-T',
    views: 3326,
    songKey: 'doomed',
    description: 'Remix de fa com "Doomed" do Bring Me The Horizon e a voz da MAPHRA por cima da base.'
  },
  {
    videoId: '2LER_39w45s',
    title: 'Doomed/Doomed (MASHUP) [Bring Me The Horizon x Maphra]',
    author: 'DJ SOUNDBLASTER',
    views: 3284,
    songKey: 'doomed',
    description: 'Mashup de "Doomed" com as duas versoes, a original do BMTH e a da MAPHRA, sobrepostas.'
  },
  {
    videoId: 'OeDLRAqrz0o',
    title: 'Sleep Token & MAPHRA - Take Me Back To Eden (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 3236,
    songKey: 'take-me-back-to-eden',
    description: 'Switching vocals de "Take Me Back To Eden" entre Sleep Token e MAPHRA.'
  },
  {
    videoId: 'uWthltJpSQg',
    title: 'BAD OMENS & MAPHRA - Impose (Switching Vocals) | Mashup',
    author: 'RU$H',
    views: 1585,
    songKey: 'impose',
    description: 'Switching vocals de "Impose", com Bad Omens e MAPHRA dividindo a mesma base.'
  },
  {
    videoId: 'yq_5wnvNXs0',
    title: 'Sleep Token & MAPHRA - Take Me Back To Eden (mashup)',
    author: 'while no one is looking.',
    views: 1306,
    songKey: 'take-me-back-to-eden',
    description: 'Mashup caseiro de "Take Me Back To Eden" com as vozes de Sleep Token e MAPHRA.'
  },
  {
    videoId: '-FlAx-x1DgU',
    title: 'Jutes x Maphra - Kill or Be Killed {Mashup}',
    author: 'MusicFreak',
    views: 1100,
    songKey: 'kill-or-be-killed',
    description: 'Mashup de "Kill or Be Killed" juntando Jutes e MAPHRA na mesma faixa.'
  },
  {
    videoId: 'hh04PE-rIqI',
    title: 'MAPHRA duet with Bad Omens',
    author: 'MusicWizard',
    views: 760,
    songKey: null,
    description: 'Dueto montado entre a MAPHRA e o Bad Omens; o video nao indica qual faixa foi usada.'
  },
  {
    videoId: 'k2IkkHBRw0I',
    title: 'Unethical - Faouzia (Vocal Harmony over Maphra)',
    author: 'mayday',
    views: 249,
    songKey: 'unethical',
    description: 'Harmonia vocal da Faouzia colocada por cima da versao da MAPHRA em "Unethical".'
  },
  {
    videoId: 'OdFesXaF_GU',
    title: 'Bring Me The Horizon x Maphra - Doomed (The Duet We Needed)',
    author: '1A1',
    views: 246,
    songKey: 'doomed',
    description: 'Dueto de "Doomed" com Bring Me The Horizon e MAPHRA dividindo as partes da musica.'
  },
  {
    videoId: 'jYFXHNEB3_Q',
    title: 'MAPHRA duet with Spiritbox',
    author: 'MusicWizard',
    views: 52,
    songKey: 'circle-with-me',
    description: 'Dueto curto entre MAPHRA e Spiritbox sobre "Circle With Me".'
  },
  {
    videoId: 'WKoKn6RXiMY',
    title: 'Jutes & MAPHRA - Kill or Be Killed (Vocal Mashup)',
    author: 'Дима Демидович',
    views: 42,
    songKey: 'kill-or-be-killed',
    description: 'Mashup vocal de "Kill or Be Killed" com Jutes e MAPHRA.'
  }
];

function youtubeUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function main() {
  if (!existsSync(DB_PATH)) {
    console.error(`[mashups] banco nao encontrado: ${DB_PATH}`);
    process.exitCode = 2;
    return;
  }
  const db = new Database(DB_PATH);
  db.pragma('busy_timeout = 5000');

  const table = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ranking_content'")
    .get();
  if (!table) {
    console.error('[mashups] tabela ranking_content nao existe; rode a API uma vez antes');
    db.close();
    process.exitCode = 2;
    return;
  }

  const columns = new Set(
    db.prepare('PRAGMA table_info(ranking_content)').all().map((column) => column.name)
  );
  if (!columns.has('views')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN views INTEGER NOT NULL DEFAULT 0');
    console.log('[mashups] coluna views criada');
  }

  const find = db.prepare('SELECT id, views FROM ranking_content WHERE kind = ? AND url = ?');
  const insert = db.prepare(
    `INSERT INTO ranking_content
      (id, kind, title, author, url, normalized_url, platform, external_id, description, credits, metadata,
       presentation_image, song_key, status, review_status, reviewed_at, reviewed_by, submitted_by,
       created_at, updated_at, views)
     VALUES (?, 'mashup', ?, ?, ?, ?, 'youtube', ?, ?, ?, '{}', NULL, ?, 'published', 'approved', ?, ?, ?, ?, ?, ?)`
  );
  const update = db.prepare(
    `UPDATE ranking_content
        SET title = ?, author = ?, description = ?, song_key = ?, views = ?, updated_at = ?
      WHERE id = ?`
  );
  const songLink = db.prepare(
    'INSERT OR IGNORE INTO ranking_songs (content_id, song_key, position) VALUES (?, ?, 0)'
  );

  const now = `${VIEWS_SNAPSHOT}T00:00:00.000Z`;
  let created = 0;
  let refreshed = 0;
  const apply = db.transaction(() => {
    MASHUPS.forEach((item, index) => {
      const url = youtubeUrl(item.videoId);
      const createdAt = new Date(Date.parse(now) + index * 1000).toISOString();
      const existing = find.get('mashup', url);
      let id;
      if (existing) {
        id = existing.id;
        update.run(item.title, item.author, item.description, item.songKey, item.views, createdAt, id);
        refreshed += 1;
      } else {
        id = randomUUID();
        insert.run(
          id, item.title, item.author, url, url, item.videoId, item.description, '',
          item.songKey, now, CATALOG_ACTOR, CATALOG_ACTOR, createdAt, createdAt, item.views
        );
        created += 1;
      }
      if (item.songKey) songLink.run(id, item.songKey);
    });
  });
  apply();

  const total = db
    .prepare("SELECT COUNT(*) AS n, COALESCE(SUM(views), 0) AS views FROM ranking_content WHERE kind = 'mashup' AND status = 'published' AND review_status = 'approved' AND deleted_at IS NULL")
    .get();
  db.close();
  console.log(
    `[mashups] ${MASHUPS.length} itens (${created} novos, ${refreshed} atualizados) | ` +
      `catalogo publicado: ${total.n} mashups, ${total.views} visualizacoes | banco ${DB_PATH}`
  );
}

main();
