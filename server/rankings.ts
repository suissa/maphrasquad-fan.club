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
const MAX_DESCRIPTION = 1000;
const MAX_PRESENTATION_IMAGE = 600;
const SUBMIT_LIMIT_PER_HOUR = 5;
const REVIEW_STATUSES = ['pending', 'approved', 'rejected'] as const;
export type RankingReviewStatus = (typeof REVIEW_STATUSES)[number];

export interface RankingInput {
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  description: string;
  presentationImage?: string | null;
  songKey?: string | null;
  actorId: string;
}

export interface RankingEntry {
  id: string;
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  description: string;
  presentationImage: string | null;
  songKey: string | null;
  status: 'published' | 'hidden';
  reviewStatus: RankingReviewStatus;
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
  listBySubmitter(who: string, limit?: number): RankingEntry[];
  listForModeration(status?: string | null, limit?: number): RankingEntry[];
  top(kind: RankingKind, options?: { songKey?: string | null; limit?: number; who?: string }): RankingEntry[];
  moderate(id: string, action: unknown, actorId: string): RankingEntry;
  listBySong(songKey: string, who?: string): Record<RankingKind, RankingEntry[]>;
  events(limit?: number): Array<Record<string, unknown>>;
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

export function cleanRankingImageUrl(value: unknown): string | null {
  const raw = String(value ?? '').trim();
  if (!raw) return null;
  if (raw.length > MAX_PRESENTATION_IMAGE) throw new RankingError(400, 'imagem excede o limite de caracteres');
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new RankingError(400, 'imagem invalida');
  }
  if (parsed.protocol !== 'https:') throw new RankingError(400, 'a imagem precisa usar https');
  if (!parsed.hostname.includes('.')) throw new RankingError(400, 'host da imagem invalido');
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
      description TEXT NOT NULL DEFAULT '',
      presentation_image TEXT,
      song_key    TEXT,
      status      TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published','hidden')),
      review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('pending','approved','rejected')),
      reviewed_at TEXT,
      reviewed_by TEXT,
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
    CREATE TABLE IF NOT EXISTS ranking_moderation_events (
      id TEXT PRIMARY KEY,
      actor_id TEXT NOT NULL,
      content_id TEXT NOT NULL,
      action TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_moderation_events_created ON ranking_moderation_events(created_at DESC);
  `);

  const columns = new Set(
    (db.prepare('PRAGMA table_info(ranking_content)').all() as Array<{ name: string }>).map((column) => column.name),
  );
  if (!columns.has('description')) {
    db.exec("ALTER TABLE ranking_content ADD COLUMN description TEXT NOT NULL DEFAULT ''");
  }
  if (!columns.has('presentation_image')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN presentation_image TEXT');
  }
  if (!columns.has('review_status')) {
    db.exec("ALTER TABLE ranking_content ADD COLUMN review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('pending','approved','rejected'))");
  }
  if (!columns.has('reviewed_at')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN reviewed_at TEXT');
  }
  if (!columns.has('reviewed_by')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN reviewed_by TEXT');
  }

  const stmtInsert = db.prepare(
    `INSERT INTO ranking_content
      (id, kind, title, author, url, description, presentation_image, song_key, status, review_status, submitted_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', 'pending', ?, ?)`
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
  const stmtModerate = db.prepare(
    'UPDATE ranking_content SET status = ?, review_status = ?, reviewed_at = ?, reviewed_by = ? WHERE id = ?',
  );

  interface Row {
    id: string;
    kind: RankingKind;
    title: string;
    author: string;
    url: string;
    description: string;
    presentation_image: string | null;
    song_key: string | null;
    status: 'published' | 'hidden';
    review_status: RankingReviewStatus;
    reviewed_at: string | null;
    reviewed_by: string | null;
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
      description: row.description,
      presentationImage: row.presentation_image,
      songKey: row.song_key,
      status: row.status,
      reviewStatus: row.review_status,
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
    const description = String(input.description ?? '').replace(/\r\n?/g, '\n').trim().slice(0, MAX_DESCRIPTION);
    const presentationImage = cleanRankingImageUrl(input.presentationImage);
    const actorId = rankingIdentity(input.actorId);
    const url = cleanRankingUrl(input.url);
    const songKey = input.songKey ? clean(input.songKey, 60) : null;
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (!author) throw new RankingError(400, 'autoria obrigatoria');
    if (description.length < 20) throw new RankingError(400, 'descricao deve ter ao menos 20 caracteres');
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recent = stmtRecentByActor.get(actorId, hourAgo) as { n: number };
    if (recent.n >= SUBMIT_LIMIT_PER_HOUR) throw new RankingError(429, 'limite de envios por hora atingido');
    const id = randomUUID();
    try {
      stmtInsert.run(id, input.kind, title, author, url, description, presentationImage, songKey, actorId, nowISO());
    } catch (error) {
      if (String((error as Error).message).includes('UNIQUE')) throw new RankingError(409, 'este conteudo ja esta no ranking');
      throw error;
    }
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function get(id: string, who = ''): RankingEntry | null {
    return hydrate(stmtById.get(clean(id, 60)) as Row, rankingIdentity(who));
  }

  function listBySubmitter(who: string, limit = 50): RankingEntry[] {
    const actorId = rankingIdentity(who);
    if (!actorId) return [];
    const size = Math.min(100, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = db
      .prepare('SELECT * FROM ranking_content WHERE submitted_by = ? ORDER BY created_at DESC LIMIT ?')
      .all(actorId, size) as Row[];
    return rows.map((row) => hydrate(row, actorId) as RankingEntry);
  }

  function listForModeration(status?: string | null, limit = 50): RankingEntry[] {
    const filter = REVIEW_STATUSES.includes(status as RankingReviewStatus) ? String(status) : null;
    const size = Math.min(100, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = (filter
      ? db.prepare('SELECT * FROM ranking_content WHERE review_status = ? ORDER BY created_at ASC LIMIT ?').all(filter, size)
      : db.prepare('SELECT * FROM ranking_content ORDER BY created_at DESC LIMIT ?').all(size)) as Row[];
    return rows.map((row) => hydrate(row, '') as RankingEntry);
  }

  function rate(id: string, who: string, stars: unknown): RankingEntry {
    const actorId = rankingIdentity(who);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    if (!row || row.status !== 'published' || row.review_status !== 'approved') {
      throw new RankingError(404, 'conteudo nao encontrado');
    }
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
       WHERE c.kind = ? AND c.status = 'published' AND c.review_status = 'approved' ${songKey ? 'AND c.song_key = ?' : ''}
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
        description: row.description,
        presentationImage: row.presentation_image,
        songKey: row.song_key,
        status: row.status,
        reviewStatus: row.review_status,
        createdAt: row.created_at,
        reviews: row.reviews,
        average: Math.round(Number(row.average || 0) * 100) / 100,
        hasConsensus: row.reviews >= MIN_CONSENSUS,
        isMine: Boolean(who) && row.submitted_by === who,
        myStars: mine ? mine.stars : 0
      };
    });
  }

  function moderate(id: string, action: unknown, actorIdValue: string): RankingEntry {
    const row = stmtById.get(clean(id, 60)) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    const actorId = rankingIdentity(actorIdValue);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    if (action === 'approve' || action === 'reject') {
      if (row.review_status !== 'pending') throw new RankingError(409, 'envio ja revisado');
      const approved = action === 'approve';
      stmtModerate.run(approved ? 'published' : 'hidden', approved ? 'approved' : 'rejected', nowISO(), actorId, row.id);
    } else if (action === 'hide' || action === 'restore') {
      if (row.review_status !== 'approved') throw new RankingError(409, 'somente envios aprovados podem ser ocultados ou restaurados');
      if (action === 'restore' && row.status !== 'hidden') throw new RankingError(409, 'conteudo nao esta oculto');
      if (action === 'hide' && row.status !== 'published') throw new RankingError(409, 'conteudo nao esta publicado');
      stmtModerate.run(action === 'hide' ? 'hidden' : 'published', row.review_status, row.reviewed_at, row.reviewed_by, row.id);
    } else {
      throw new RankingError(400, 'acao invalida');
    }
    db.prepare('INSERT INTO ranking_moderation_events (id, actor_id, content_id, action, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(randomUUID(), actorId, row.id, String(action), nowISO());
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

  function events(limit = 50): Array<Record<string, unknown>> {
    const size = Math.min(100, Math.max(1, Math.floor(Number(limit) || 50)));
    return db
      .prepare('SELECT id, actor_id AS actorId, content_id AS contentId, action, created_at AS createdAt FROM ranking_moderation_events ORDER BY created_at DESC LIMIT ?')
      .all(size) as Array<Record<string, unknown>>;
  }

  return { submit, rate, get, listBySubmitter, listForModeration, top, moderate, listBySong, events };
}
