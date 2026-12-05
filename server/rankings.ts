/**
 * maphrasquad — rankings independentes de conteudo da comunidade (issue #38)
 *
 * Tres categorias explicitas e nunca misturadas:
 *   technical_analysis  analise tecnica de performance/cover/producao
 *   remix               versao remixada de uma musica
 *   mashup              combinacao de duas ou mais musicas/partes
 *
 * Regras do contrato:
 *   - 1 avaliacao por identidade e conteudo, editavel (upsert);
 *   - ninguem avalia o proprio envio;
 *   - ordem deterministica: media desc, quantidade desc, envio mais antigo, id;
 *   - conteudo oculto/removido nao aparece;
 *   - media com menos de MIN_CONSENSUS avaliacoes vem marcada como "poucas avaliacoes";
 *   - ranking nao gera pontos no MaphraGrowthz (posicao/estrelas sao so leitura).
 *
 * O store recebe o banco por injecao para ser testavel em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { nowISO } from './db.js';

export const RANKING_KINDS = ['technical_analysis', 'remix', 'mashup'] as const;
export type RankingKind = (typeof RANKING_KINDS)[number];

export const MIN_CONSENSUS = 3;
const MAX_TITLE = 140;
const MAX_AUTHOR = 60;
const MAX_URL = 300;
const SUBMIT_LIMIT_PER_HOUR = 5;

export interface RankingInput {
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  songKey?: string | null;
  actorId: string;
}

export interface RankingEntry {
  id: string;
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  songKey: string | null;
  status: 'published' | 'hidden';
  createdAt: string;
  reviews: number;
  average: number;
  hasConsensus: boolean;
  isMine: boolean;
  myStars: number;
}

export interface RankingStore {
  submit(input: RankingInput): RankingEntry;
  rate(id: string, who: string, stars: unknown): RankingEntry;
  get(id: string, who?: string): RankingEntry | null;
  top(kind: RankingKind, options?: { songKey?: string | null; limit?: number; who?: string }): RankingEntry[];
  moderate(id: string, action: unknown): RankingEntry;
  listBySong(songKey: string, who?: string): Record<RankingKind, RankingEntry[]>;
}

export class RankingError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function isRankingKind(value: unknown): value is RankingKind {
  return typeof value === 'string' && (RANKING_KINDS as readonly string[]).includes(value);
}

const KINDS_SQL = "('technical_analysis','remix','mashup')";

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function cleanRankingUrl(value: unknown): string {
  const raw = clean(value, MAX_URL);
  if (!raw) throw new RankingError(400, 'url obrigatoria');
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new RankingError(400, 'url invalida');
  }
  if (parsed.protocol !== 'https:') throw new RankingError(400, 'apenas links https');
  if (!parsed.hostname.includes('.')) throw new RankingError(400, 'host invalido');
  parsed.hash = '';
  return parsed.toString();
}

export function cleanStars(value: unknown): number {
  const stars = Number(value);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) throw new RankingError(400, 'avaliacao deve ser de 1 a 5');
  return stars;
}

export function rankingIdentity(value: unknown): string {
  const who = clean(value, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

export function createRankingStore(db: BetterSqlite3.Database): RankingStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ranking_content (
      id          TEXT PRIMARY KEY,
      kind        TEXT NOT NULL CHECK(kind IN ${KINDS_SQL}),
      title       TEXT NOT NULL,
      author      TEXT NOT NULL,
      url         TEXT NOT NULL,
      song_key    TEXT,
      status      TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published','hidden')),
      submitted_by TEXT NOT NULL,
      created_at  TEXT NOT NULL,
      UNIQUE(kind, url)
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_content_kind ON ranking_content(kind, status, created_at);
    CREATE INDEX IF NOT EXISTS idx_ranking_content_song ON ranking_content(song_key, kind, status);
    CREATE INDEX IF NOT EXISTS idx_ranking_content_actor ON ranking_content(submitted_by, created_at);
    CREATE TABLE IF NOT EXISTS ranking_reviews (
      content_id TEXT NOT NULL,
      who        TEXT NOT NULL,
      stars      INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (content_id, who)
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_reviews_content ON ranking_reviews(content_id);
  `);

  const stmtInsert = db.prepare(
    `INSERT INTO ranking_content (id, kind, title, author, url, song_key, status, submitted_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'published', ?, ?)`
  );
  const stmtById = db.prepare('SELECT * FROM ranking_content WHERE id = ?');
  const stmtRecentByActor = db.prepare(
    'SELECT COUNT(*) AS n FROM ranking_content WHERE submitted_by = ? AND created_at >= ?'
  );
  const stmtReviewUpsert = db.prepare(
    `INSERT INTO ranking_reviews (content_id, who, stars, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(content_id, who) DO UPDATE SET stars = excluded.stars, updated_at = excluded.updated_at`
  );
  const stmtAggregate = db.prepare(
    'SELECT COUNT(*) AS n, COALESCE(AVG(stars), 0) AS avg FROM ranking_reviews WHERE content_id = ?'
  );
  const stmtMine = db.prepare('SELECT stars FROM ranking_reviews WHERE content_id = ? AND who = ?');
  const stmtModerate = db.prepare('UPDATE ranking_content SET status = ? WHERE id = ?');

  interface Row {
    id: string;
    kind: RankingKind;
    title: string;
    author: string;
    url: string;
    song_key: string | null;
    status: 'published' | 'hidden';
    submitted_by: string;
    created_at: string;
  }

  function hydrate(row: Row | undefined, who: string): RankingEntry | null {
    if (!row) return null;
    const aggregate = stmtAggregate.get(row.id) as { n: number; avg: number };
    const mine = who ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
    const average = Math.round(Number(aggregate.avg || 0) * 100) / 100;
    return {
      id: row.id,
      kind: row.kind,
      title: row.title,
      author: row.author,
      url: row.url,
      songKey: row.song_key,
      status: row.status,
      createdAt: row.created_at,
      reviews: aggregate.n,
      average,
      hasConsensus: aggregate.n >= MIN_CONSENSUS,
      isMine: Boolean(who) && row.submitted_by === who,
      myStars: mine ? mine.stars : 0
    };
  }

  function submit(input: RankingInput): RankingEntry {
    if (!isRankingKind(input.kind)) throw new RankingError(400, 'categoria invalida');
    const title = clean(input.title, MAX_TITLE);
    const author = clean(input.author, MAX_AUTHOR);
    const actorId = rankingIdentity(input.actorId);
    const url = cleanRankingUrl(input.url);
    const songKey = input.songKey ? clean(input.songKey, 60) : null;
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (!author) throw new RankingError(400, 'autoria obrigatoria');
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recent = stmtRecentByActor.get(actorId, hourAgo) as { n: number };
    if (recent.n >= SUBMIT_LIMIT_PER_HOUR) throw new RankingError(429, 'limite de envios por hora atingido');
    const id = randomUUID();
    try {
      stmtInsert.run(id, input.kind, title, author, url, songKey, actorId, nowISO());
    } catch (error) {
      if (String((error as Error).message).includes('UNIQUE')) throw new RankingError(409, 'este conteudo ja esta no ranking');
      throw error;
    }
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function get(id: string, who = ''): RankingEntry | null {
    return hydrate(stmtById.get(clean(id, 60)) as Row, rankingIdentity(who));
  }

  function rate(id: string, who: string, stars: unknown): RankingEntry {
    const actorId = rankingIdentity(who);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    if (!row || row.status !== 'published') throw new RankingError(404, 'conteudo nao encontrado');
    if (row.submitted_by === actorId) throw new RankingError(403, 'nao e permitido avaliar o proprio envio');
    const value = cleanStars(stars);
    const now = nowISO();
    stmtReviewUpsert.run(row.id, actorId, value, now, now);
    return hydrate(stmtById.get(row.id) as Row, actorId) as RankingEntry;
  }

  function top(kind: RankingKind, options: { songKey?: string | null; limit?: number; who?: string } = {}): RankingEntry[] {
    if (!isRankingKind(kind)) throw new RankingError(400, 'categoria invalida');
    const limit = Math.min(50, Math.max(1, Math.floor(Number(options.limit) || 10)));
    const who = rankingIdentity(options.who);
    const songKey = options.songKey ? clean(options.songKey, 60) : null;
    const rows = db.prepare(
      `SELECT c.*, COUNT(r.who) AS reviews, COALESCE(AVG(r.stars), 0) AS average
       FROM ranking_content c
       LEFT JOIN ranking_reviews r ON r.content_id = c.id
       WHERE c.kind = ? AND c.status = 'published' ${songKey ? 'AND c.song_key = ?' : ''}
       GROUP BY c.id
       ORDER BY average DESC, reviews DESC, c.created_at ASC, c.id ASC
       LIMIT ?`
    ).all(...(songKey ? [kind, songKey, limit] : [kind, limit])) as Array<Row & { reviews: number; average: number }>;
    return rows.map((row) => {
      const mine = who ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
      return {
        id: row.id,
        kind: row.kind,
        title: row.title,
        author: row.author,
        url: row.url,
        songKey: row.song_key,
        status: row.status,
        createdAt: row.created_at,
        reviews: row.reviews,
        average: Math.round(Number(row.average || 0) * 100) / 100,
        hasConsensus: row.reviews >= MIN_CONSENSUS,
        isMine: Boolean(who) && row.submitted_by === who,
        myStars: mine ? mine.stars : 0
      };
    });
  }

  function moderate(id: string, action: unknown): RankingEntry {
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    if (action !== 'hide' && action !== 'restore') throw new RankingError(400, 'acao invalida');
    stmtModerate.run(action === 'hide' ? 'hidden' : 'published', row.id);
    return hydrate(stmtById.get(row.id) as Row, '') as RankingEntry;
  }

  function listBySong(songKey: string, who = ''): Record<RankingKind, RankingEntry[]> {
    const key = clean(songKey, 60);
    return {
      technical_analysis: top('technical_analysis', { songKey: key, who }),
      remix: top('remix', { songKey: key, who }),
      mashup: top('mashup', { songKey: key, who })
    };
  }

  return { submit, rate, get, top, moderate, listBySong };
}
