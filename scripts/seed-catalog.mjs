/**
 * Catalogo de conteudo da MAPHRA no YouTube: mashups e remixes.
 *
 * Idempotente: cada item e chaveado pela URL canonica do YouTube, dentro do seu
 * `kind` (`mashup` ou `remix`), entao rodar de novo so atualiza titulo, autor e
 * visualizacoes — nunca duplica.
 *
 *   mashup  combinacao de duas ou mais musicas/partes (dueto, switching vocals)
 *   remix   versao remixada/editada de uma musica (slowed, nightcore, DnB, remix)
 *
 * Fora da lista: covers do canal oficial, reactions, lyric videos e lancamentos
 * oficiais (`lovely (re-imagined)` e single da MAPHRA, nao remix da comunidade).
 * As visualizacoes sao um retrato da data em `VIEWS_SNAPSHOT`; para atualizar,
 * rode de novo com os valores novos.
 *
 * Uso (raiz do repo):
 *   node scripts/seed-catalog.mjs                  # mashups + remixes
 *   node scripts/seed-catalog.mjs --kind=remix     # so uma categoria
 *   MAPHRA_DB=/outro.db node scripts/seed-catalog.mjs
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

const KINDS = ['mashup', 'remix'];

/**
 * `songKey` liga o video a musica da MAPHRA usada nele. Fica nulo quando o
 * video nao diz qual faixa foi usada.
 */
const CATALOG = {
  mashup: [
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
  ],
  remix: [
    {
      videoId: '4znmnMzay6I',
      title: 'Maphra - Doomed (slowed + reverb)',
      author: 'Xuxu',
      views: 12829,
      songKey: 'doomed',
      description: 'Edicao slowed + reverb do cover de "Doomed", com o andamento reduzido e mais cauda de reverberacao.'
    },
    {
      videoId: 'qtS0nTybxDA',
      title: 'Bring Me the Horizon - Doomed (LeBek Remix) (MAPHRA Vocal Cover)',
      author: 'Dab Dubstep',
      views: 5395,
      songKey: 'doomed',
      description: 'Remix dubstep de "Doomed" sobre o vocal da MAPHRA, creditado ao produtor LeBek.'
    },
    {
      videoId: 'cYC88SO9nyg',
      title: 'Faouzia - Unethical (Maphra vocal cover) (Slowed+Reverb)',
      author: 'Nakano Playlist',
      views: 3078,
      songKey: 'unethical',
      description: 'Versao slowed + reverb do cover de "Unethical", com letra na tela.'
    },
    {
      videoId: 'H2lALvGP4HQ',
      title: 'Nightcore - Doomed (MAPHRA Cover) (Bring Me The Horizon) [Lyrics]',
      author: 'MeowMusic',
      views: 2402,
      songKey: 'doomed',
      description: 'Remix nightcore do cover de "Doomed": andamento acelerado e tom mais alto, com letra.'
    },
    {
      videoId: 'v59McEmfG8E',
      title: 'Bring Me The Horizon - Doomed (MAPHRA x KRISTO Remix DnB)',
      author: 'Key\'sMusicLabel',
      views: 1996,
      songKey: 'doomed',
      description: 'Remix drum and bass de "Doomed" assinado por KRISTO, usando o vocal da MAPHRA.'
    },
    {
      videoId: 'q_QtX9ALlP4',
      title: 'Maphra - Silence (Lazarus Electrocore Remix)',
      author: 'Lazarus',
      views: 826,
      songKey: 'silence',
      description: 'Remix electrocore de "Silence" sobre a voz da MAPHRA, produzido pelo canal Lazarus.'
    },
    {
      videoId: 'lKNZzizce9s',
      title: 'Maphra - Doomed 【Nightcore】',
      author: 'Silly Nightcore',
      views: 214,
      songKey: 'doomed',
      description: 'Versao nightcore do cover de "Doomed", mais rapida e com tom elevado.'
    },
    {
      videoId: 'Jh5i_5cX_rk',
      title: 'Bring Me The Horizon - Doomed (MAPHRA Vocal Cover) - Psytrance Remix',
      author: 'Ganjitoka',
      views: 97,
      songKey: 'doomed',
      description: 'Remix psytrance do cover de "Doomed", trocando a base metal por batida de pista.'
    },
    {
      videoId: 'yJCuq1Gu4-s',
      title: 'Maphra - Kill or be killed - Nightcore',
      author: '⸸𝓤𝓷𝓱𝓸𝓵𝔂 𝓕𝓲𝓻𝓮𝓯𝓸𝔁 ⸸',
      views: 80,
      songKey: 'kill-or-be-killed',
      description: 'Remix nightcore de "Kill or Be Killed" com o vocal da MAPHRA acelerado.'
    },
    {
      videoId: '2ohx2dIfbH0',
      title: 'Nightcore Doomed - Maphra',
      author: 'Nightcore This',
      views: 30,
      songKey: 'doomed',
      description: 'Edicao nightcore curta do cover de "Doomed".'
    }
  ]
};

function youtubeUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function syncKind(db, kind, items, baseTime) {
  const find = db.prepare('SELECT id FROM ranking_content WHERE kind = ? AND url = ?');
  const insert = db.prepare(
    `INSERT INTO ranking_content
      (id, kind, title, author, url, normalized_url, platform, external_id, description, credits, metadata,
       presentation_image, song_key, status, review_status, reviewed_at, reviewed_by, submitted_by,
       created_at, updated_at, views)
     VALUES (?, ?, ?, ?, ?, ?, 'youtube', ?, ?, ?, '{}', NULL, ?, 'published', 'approved', ?, ?, ?, ?, ?, ?)`
  );
  const update = db.prepare(
    `UPDATE ranking_content
        SET title = ?, author = ?, description = ?, song_key = ?, views = ?, updated_at = ?
      WHERE id = ?`
  );
  const songLink = db.prepare(
    'INSERT OR IGNORE INTO ranking_songs (content_id, song_key, position) VALUES (?, ?, 0)'
  );
  let created = 0;
  let refreshed = 0;
  items.forEach((item, index) => {
    const url = youtubeUrl(item.videoId);
    const createdAt = new Date(baseTime + index * 1000).toISOString();
    const existing = find.get(kind, url);
    let id;
    if (existing) {
      id = existing.id;
      update.run(item.title, item.author, item.description, item.songKey, item.views, createdAt, id);
      refreshed += 1;
    } else {
      id = randomUUID();
      insert.run(
        id, kind, item.title, item.author, url, url, item.videoId, item.description, '',
        item.songKey, baseTime, CATALOG_ACTOR, CATALOG_ACTOR, createdAt, createdAt, item.views
      );
      created += 1;
    }
    if (item.songKey) songLink.run(id, item.songKey);
  });
  return { created, refreshed };
}

function main() {
  const arg = process.argv.find((value) => value.startsWith('--kind='));
  const requested = arg ? arg.slice('--kind='.length) : 'all';
  if (requested !== 'all' && !KINDS.includes(requested)) {
    console.error(`[catalog] kind invalido: ${requested} (use ${KINDS.join(', ')} ou all)`);
    process.exitCode = 2;
    return;
  }
  if (!existsSync(DB_PATH)) {
    console.error(`[catalog] banco nao encontrado: ${DB_PATH}`);
    process.exitCode = 2;
    return;
  }
  const db = new Database(DB_PATH);
  db.pragma('busy_timeout = 5000');

  const table = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ranking_content'")
    .get();
  if (!table) {
    console.error('[catalog] tabela ranking_content nao existe; rode a API uma vez antes');
    db.close();
    process.exitCode = 2;
    return;
  }
  const columns = new Set(
    db.prepare('PRAGMA table_info(ranking_content)').all().map((column) => column.name)
  );
  if (!columns.has('views')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN views INTEGER NOT NULL DEFAULT 0');
    console.log('[catalog] coluna views criada');
  }

  const baseTime = Date.parse(`${VIEWS_SNAPSHOT}T00:00:00.000Z`);
  const selected = requested === 'all' ? KINDS : [requested];
  const sync = db.transaction(() => {
    const result = {};
    for (const kind of selected) result[kind] = syncKind(db, kind, CATALOG[kind], baseTime);
    return result;
  });
  const result = sync();

  for (const kind of selected) {
    const total = db
      .prepare(
        "SELECT COUNT(*) AS n, COALESCE(SUM(views), 0) AS views FROM ranking_content WHERE kind = ? AND status = 'published' AND review_status = 'approved' AND deleted_at IS NULL"
      )
      .get(kind);
    console.log(
      `[catalog] ${kind}: ${CATALOG[kind].length} itens (${result[kind].created} novos, ` +
        `${result[kind].refreshed} atualizados) | publicado: ${total.n}, ${total.views} visualizacoes`
    );
  }
  db.close();
}

main();
