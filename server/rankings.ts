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

export const RANKING_KINDS = ['technical_analysis', 'remix', 'mashup', 'reaction', 'music_video'] as const;
export type RankingKind = (typeof RANKING_KINDS)[number];

export const MIN_CONSENSUS = 3;
const MAX_TITLE = 140;
const MAX_AUTHOR = 60;
const MAX_URL = 300;
const MAX_DESCRIPTION = 1000;
const MAX_PRESENTATION_IMAGE = 600;
const MAX_CREDITS = 500;
const MAX_REASON = 300;
const SUBMIT_LIMIT_PER_HOUR = 5;
const REVIEW_STATUSES = ['pending', 'approved', 'rejected'] as const;
export type RankingReviewStatus = (typeof REVIEW_STATUSES)[number];
export type RankingPlatform = 'youtube' | 'spotify' | 'soundcloud' | 'tiktok' | 'instagram' | 'vimeo' | 'bandcamp' | 'x' | 'other';

export const SONG_LIMITS: Readonly<Record<RankingKind, { readonly min: number; readonly max: number }>> = {
  technical_analysis: { min: 0, max: 4 },
  remix: { min: 0, max: 3 },
  mashup: { min: 0, max: 6 },
  reaction: { min: 0, max: 3 },
  music_video: { min: 0, max: 3 },
};

export interface RankingMetadata {
  [key: string]: string | number | boolean | null;
}

export interface RankingInput {
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  description: string;
  credits?: string | null;
  presentationImage?: string | null;
  thumbnailUrl?: string | null;
  thumbnail?: string | null;
  songKey?: string | null;
  songKeys?: readonly string[] | null;
  metadata?: RankingMetadata | null;
  /**
   * Visualizacoes na plataforma de origem (snapshot). Nao vem do formulario
   * publico: quem envia nao informa views. Serve para ordenar o catalogo
   * "mais vistos primeiro" sem perder a nota da comunidade.
   */
  views?: number | null;
  actorId: string;
}

export interface RankingEntry {
  id: string;
  kind: RankingKind;
  title: string;
  author: string;
  url: string;
  canonicalUrl: string;
  platform: RankingPlatform;
  externalId: string | null;
  description: string;
  credits: string;
  metadata: RankingMetadata;
  presentationImage: string | null;
  thumbnailUrl: string | null;
  thumbnail: string | null;
  songKey: string | null;
  songKeys: readonly string[];
  songs: readonly { readonly key: string; readonly position: number }[];
  status: 'published' | 'hidden';
  reviewStatus: RankingReviewStatus;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string | null;
  /** Visualizacoes na plataforma de origem; 0 quando o conteudo nao tem esse dado. */
  views: number;
  reviews: number;
  average: number;
  hasConsensus: boolean;
  isMine: boolean;
  submittedByUserId: string | null;
  myStars: number;
}

export interface RankingPage {
  readonly items: readonly RankingEntry[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly hasMore: boolean;
}

/** Ordem da listagem: nota da comunidade (padrao) ou visualizacoes na origem. */
export const RANKING_SORTS = ['rating', 'views'] as const;
export type RankingSort = (typeof RANKING_SORTS)[number];

export interface RankingBrowseOptions {
  readonly songKey?: string | null;
  readonly songKeys?: readonly string[];
  readonly limit?: number;
  readonly offset?: number;
  readonly query?: string;
  readonly who?: string;
  /** `views` ordena por visualizacoes; `rating` mantem o Top por media. */
  readonly sort?: RankingSort;
}

export interface RankingStore {
  submit(input: RankingInput): RankingEntry;
  update(id: string, who: string, input: Partial<RankingInput>): RankingEntry;
  remove(id: string, who: string, reason?: unknown): RankingEntry;
  restore(id: string, who: string): RankingEntry;
  rate(id: string, who: string, stars: unknown): RankingEntry;
  get(id: string, who?: string, options?: { includeUnavailable?: boolean }): RankingEntry | null;
  undelete(id: string, who: string): RankingEntry;
  listBySubmitter(who: string, limit: number): RankingEntry[];
  listBySubmitter(who: string, options?: { limit?: number; offset?: number }): RankingPage;
  browseBySubmitter(who: string, options?: { limit?: number; offset?: number }): { entries: RankingEntry[]; total: number; offset: number; limit: number; hasMore: boolean };
  listForModeration(status: string | null, limit?: number): RankingEntry[];
  listForModeration(options?: { status?: string | null; limit?: number; offset?: number }): RankingPage;
  list(kind: RankingKind, options?: Omit<RankingBrowseOptions, 'query'> & { query?: string | null }): RankingPage;
  top(kind: RankingKind, options?: RankingBrowseOptions): RankingEntry[];
  browse(kind: RankingKind, options?: RankingBrowseOptions): { entries: RankingEntry[]; total: number; offset: number; limit: number; hasMore: boolean };
  searchPublic(query: string, limit?: number, songKeys?: readonly string[]): RankingEntry[];
  moderate(id: string, action: unknown, actorId: string, reason?: unknown): RankingEntry;
  listBySong(songKey: string, who?: string): Record<RankingKind, RankingEntry[]>;
  songKeysOf(id: string): readonly string[];
  events(limit?: number): Array<Record<string, unknown>>;
}

export class RankingError extends Error {
  status: number;
  code: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code ?? (status === 401 ? 'identity_required'
      : status === 403 ? 'forbidden'
        : status === 404 ? 'not_found'
          : status === 409 ? 'duplicate'
            : status === 413 ? 'payload_too_large'
              : status === 429 ? 'rate_limit'
                : 'validation');
  }
}

export function toSongKey(value: unknown): string {
  const key = clean(value, 60).toLowerCase();
  if (!/^[a-z0-9-]{1,60}$/.test(key)) throw new RankingError(400, 'musica invalida');
  return key;
}

export function toRankingId(value: unknown): string {
  const id = clean(value, 60).toLowerCase();
  if (!/^[a-f0-9-]{36}$/.test(id)) throw new RankingError(404, 'conteudo nao encontrado');
  return id;
}

export function isRankingKind(value: unknown): value is RankingKind {
  return typeof value === 'string' && (RANKING_KINDS as readonly string[]).includes(value);
}

export function isRankingSort(value: unknown): value is RankingSort {
  return typeof value === 'string' && (RANKING_SORTS as readonly string[]).includes(value);
}

/** Visualizacoes na origem: inteiro nao negativo; ausente vira 0. */
export function cleanViews(value: unknown): number {
  if (value === undefined || value === null || value === '') return 0;
  const views = Number(value);
  if (!Number.isInteger(views) || views < 0 || views > 1_000_000_000_000) {
    throw new RankingError(400, 'visualizacoes invalidas');
  }
  return views;
}

const KINDS_SQL = `(${RANKING_KINDS.map((kind) => `'${kind}'`).join(',')})`;

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

export interface NormalizedRankingUrl {
  url: string;
  canonicalUrl: string;
  platform: RankingPlatform;
  externalId: string | null;
}

function platformForHost(hostname: string): RankingPlatform {
  const host = hostname.toLowerCase().replace(/^www\./, '');
  if (host === 'youtube.com' || host === 'youtu.be' || host.endsWith('.youtube.com')) return 'youtube';
  if (host === 'spotify.com' || host === 'open.spotify.com') return 'spotify';
  if (host === 'soundcloud.com' || host.endsWith('.soundcloud.com')) return 'soundcloud';
  if (host === 'tiktok.com' || host === 'vm.tiktok.com' || host.endsWith('.tiktok.com')) return 'tiktok';
  if (host === 'instagram.com' || host.endsWith('.instagram.com')) return 'instagram';
  if (host === 'vimeo.com' || host.endsWith('.vimeo.com')) return 'vimeo';
  if (host === 'bandcamp.com' || host.endsWith('.bandcamp.com')) return 'bandcamp';
  if (host === 'x.com' || host === 'twitter.com') return 'x';
  return 'other';
}

export function normalizeRankingUrl(value: unknown): NormalizedRankingUrl {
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
  const platform = platformForHost(parsed.hostname);
  parsed.hash = '';
  let externalId: string | null = null;
  if (platform === 'youtube') {
    const host = parsed.hostname.toLowerCase();
    const id = host === 'youtu.be'
      ? parsed.pathname.split('/').filter(Boolean)[0]
      : parsed.searchParams.get('v') ?? parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/]+)/)?.[1];
    if (!id || !/^[\w-]{1,20}$/.test(id)) throw new RankingError(400, 'youtube sem id valido');
    externalId = id;
    parsed = new URL('https://www.youtube.com/watch?v=' + id);
  } else if (platform === 'spotify') {
    const spotifyMatch = parsed.pathname.match(/^\/(?:intl-[a-z]{2}\/)?(track|album|episode|show|playlist)\/([A-Za-z0-9]+)(?:\/|$)/);
    if (spotifyMatch?.[1] && spotifyMatch[2]) {
      externalId = spotifyMatch[2];
      parsed = new URL('https://open.spotify.com/' + spotifyMatch[1] + '/' + spotifyMatch[2]);
    }
  } else if (platform === 'tiktok') {
    const tiktokId = parsed.pathname.match(/\/video\/(\d+)/)?.[1];
    if (tiktokId) externalId = tiktokId;
  } else if (platform === 'instagram') {
    const instagramMatch = parsed.pathname.match(/^\/(?:p|reel|tv)\/([^/]+)/);
    if (instagramMatch?.[1]) externalId = instagramMatch[1];
  } else if (platform === 'vimeo') {
    const vimeoId = parsed.pathname.match(/^\/(\d+)(?:\/|$)/)?.[1];
    if (vimeoId) {
      externalId = vimeoId;
      parsed = new URL('https://vimeo.com/' + vimeoId);
    }
  } else if (platform === 'x') {
    const status = parsed.pathname.match(/^\/([^/]+)\/status\/(\d+)/);
    if (status?.[1] && status[2]) {
      externalId = status[2];
      parsed = new URL(`https://x.com/${status[1]}/status/${status[2]}`);
    }
  }
  if (externalId === null) {
    const tracking = [...parsed.searchParams.keys()].filter((key) =>
      /^(utm(?:_.+)?|fbclid|gclid|si|feature|igshid|ref|ref_src)$/i.test(key),
    );
    tracking.forEach((key) => parsed.searchParams.delete(key));
    parsed.searchParams.sort();
    parsed.pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  }
  const url = parsed.toString();
  return { url, canonicalUrl: url, platform, externalId };
}

export function cleanRankingUrl(value: unknown): string {
  return normalizeRankingUrl(value).url;
}

export function cleanRankingDescription(value: unknown): string {
  const description = String(value ?? '').replace(/\r\n?/g, '\n').trim().slice(0, MAX_DESCRIPTION);
  if (description !== '' && description.length < 20) {
    throw new RankingError(400, 'descricao deve ter ao menos 20 caracteres');
  }
  return description;
}

function cleanRankingMetadata(value: unknown): RankingMetadata {
  if (value === undefined || value === null) return {};
  if (typeof value !== 'object' || Array.isArray(value)) {
    throw new RankingError(400, 'metadados devem ser um objeto');
  }
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length > 20) throw new RankingError(400, 'metadados excedem o limite de campos');
  const result: RankingMetadata = {};
  for (const [rawKey, rawValue] of entries) {
    const key = clean(rawKey, 40);
    if (!key || !['string', 'number', 'boolean'].includes(typeof rawValue) && rawValue !== null) {
      throw new RankingError(400, 'metadados contem um campo invalido');
    }
    if (typeof rawValue === 'string' && rawValue.length > 300) {
      throw new RankingError(400, 'valor de metadado excede o limite');
    }
    if (typeof rawValue === 'number' && !Number.isFinite(rawValue)) {
      throw new RankingError(400, 'numero de metadado invalido');
    }
    result[key] = rawValue as string | number | boolean | null;
  }
  return result;
}

function cleanSongKeys(input: RankingInput, kind: RankingKind): string[] {
  const candidates = input.songKeys ?? (input.songKey ? [input.songKey] : []);
  if (!Array.isArray(candidates)) throw new RankingError(400, 'musicas devem ser uma lista');
  const keys = [...new Set(candidates.map((key) => clean(key, 60)).filter(Boolean))];
  const { min, max } = SONG_LIMITS[kind];
  if (keys.length < min) throw new RankingError(400, `${kind} exige ao menos ${min} musicas`);
  if (keys.length > max) throw new RankingError(400, `esta categoria aceita no maximo ${max} musicas`);
  return keys;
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
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    throw new RankingError(400, 'avaliacao deve ser de 1 a 5', 'invalid_rating');
  }
  return stars;
}

export function rankingIdentity(value: unknown): string {
  const who = clean(value, 120);
  return /^[uv]:\S{1,100}$/.test(who) ? who : '';
}

export function identityStrength(who: string): 'user' | 'visitor' | 'none' {
  if (who.startsWith('u:')) return 'user';
  if (who.startsWith('v:')) return 'visitor';
  return 'none';
}

export function createRankingStore(db: BetterSqlite3.Database): RankingStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ranking_content (
      id          TEXT PRIMARY KEY,
      kind        TEXT NOT NULL CHECK(kind IN ${KINDS_SQL}),
      title       TEXT NOT NULL,
      author      TEXT NOT NULL,
      url         TEXT NOT NULL,
      normalized_url TEXT NOT NULL DEFAULT '',
      platform    TEXT NOT NULL DEFAULT 'other',
      external_id TEXT,
      description TEXT NOT NULL DEFAULT '',
      credits     TEXT NOT NULL DEFAULT '',
      metadata    TEXT NOT NULL DEFAULT '{}',
      views       INTEGER NOT NULL DEFAULT 0,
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
      reason TEXT NOT NULL DEFAULT '',
      content_snapshot TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_moderation_events_created ON ranking_moderation_events(created_at DESC);
    CREATE TABLE IF NOT EXISTS ranking_songs (
      content_id TEXT NOT NULL,
      song_key TEXT NOT NULL,
      position INTEGER NOT NULL,
      PRIMARY KEY(content_id, song_key)
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_songs_song ON ranking_songs(song_key, content_id);
    CREATE TABLE IF NOT EXISTS ranking_lifecycle_events (
      id TEXT PRIMARY KEY,
      actor_id TEXT NOT NULL,
      content_id TEXT NOT NULL,
      action TEXT NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      content_snapshot TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_lifecycle_events_created ON ranking_lifecycle_events(created_at DESC);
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
  for (const [name, definition] of [
    ['normalized_url', "TEXT NOT NULL DEFAULT ''"],
    ['platform', "TEXT NOT NULL DEFAULT 'other'"],
    ['external_id', 'TEXT'],
    ['credits', "TEXT NOT NULL DEFAULT ''"],
    ['metadata', "TEXT NOT NULL DEFAULT '{}'"],
    ['deleted_at', 'TEXT'],
    ['updated_at', 'TEXT'],
  ] as const) {
    if (!columns.has(name)) db.exec(`ALTER TABLE ranking_content ADD COLUMN ${name} ${definition}`);
  }
  const existingTable = db
    .prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'ranking_content'")
    .get() as { sql?: string } | undefined;
  if (existingTable?.sql && !existingTable.sql.includes("'music_video'")) {
    if (!columns.has('views')) {
      db.exec('ALTER TABLE ranking_content ADD COLUMN views INTEGER NOT NULL DEFAULT 0');
    }
    db.exec(`
      CREATE TABLE ranking_content_v2 (
        id          TEXT PRIMARY KEY,
        kind        TEXT NOT NULL CHECK(kind IN ${KINDS_SQL}),
        title       TEXT NOT NULL,
        author      TEXT NOT NULL,
        url         TEXT NOT NULL,
        normalized_url TEXT NOT NULL DEFAULT '',
        platform    TEXT NOT NULL DEFAULT 'other',
        external_id TEXT,
        description TEXT NOT NULL DEFAULT '',
        credits     TEXT NOT NULL DEFAULT '',
        metadata    TEXT NOT NULL DEFAULT '{}',
        views       INTEGER NOT NULL DEFAULT 0,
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
        UNIQUE(kind, url)
      );
      INSERT INTO ranking_content_v2 (
        id, kind, title, author, url, normalized_url, platform, external_id, description, credits, metadata,
        views, presentation_image, song_key, status, review_status, reviewed_at, reviewed_by, deleted_at,
        submitted_by, created_at, updated_at
      )
      SELECT
        id, kind, title, author, url, normalized_url, platform, external_id, description, credits, metadata,
        views, presentation_image, song_key, status, review_status, reviewed_at, reviewed_by, deleted_at,
        submitted_by, created_at, updated_at
      FROM ranking_content;
      DROP TABLE ranking_content;
      ALTER TABLE ranking_content_v2 RENAME TO ranking_content;
      CREATE INDEX IF NOT EXISTS idx_ranking_content_kind ON ranking_content(kind, status, created_at);
      CREATE INDEX IF NOT EXISTS idx_ranking_content_song ON ranking_content(song_key, kind, status);
      CREATE INDEX IF NOT EXISTS idx_ranking_content_actor ON ranking_content(submitted_by, created_at);
    `);
  }
  // A coluna existe mesmo depois da migracao de tabela acima: reler as colunas.
  const contentColumns = new Set(
    (db.prepare('PRAGMA table_info(ranking_content)').all() as Array<{ name: string }>).map((column) => column.name),
  );
  if (!contentColumns.has('views')) {
    db.exec('ALTER TABLE ranking_content ADD COLUMN views INTEGER NOT NULL DEFAULT 0');
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_ranking_content_views ON ranking_content(kind, status, views DESC)');
  const moderationEventColumns = new Set(
    (db.prepare('PRAGMA table_info(ranking_moderation_events)').all() as Array<{ name: string }>).map((column) => column.name),
  );
  if (!moderationEventColumns.has('reason')) {
    db.exec("ALTER TABLE ranking_moderation_events ADD COLUMN reason TEXT NOT NULL DEFAULT ''");
  }
  if (!moderationEventColumns.has('content_snapshot')) {
    db.exec("ALTER TABLE ranking_moderation_events ADD COLUMN content_snapshot TEXT NOT NULL DEFAULT '{}'");
  }
  const legacyRows = db.prepare(
    "SELECT id, url FROM ranking_content WHERE normalized_url = '' OR platform = 'other' OR external_id IS NULL",
  ).all() as Array<{ id: string; url: string }>;
  const updateLegacy = db.prepare(
    'UPDATE ranking_content SET normalized_url = ?, platform = ?, external_id = ? WHERE id = ?',
  );
  for (const row of legacyRows) {
    try {
      const normalized = normalizeRankingUrl(row.url);
      updateLegacy.run(normalized.url, normalized.platform, normalized.externalId, row.id);
    } catch {
      updateLegacy.run(row.url, 'other', null, row.id);
    }
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_ranking_content_normalized ON ranking_content(kind, platform, external_id, normalized_url)');
  db.exec("INSERT OR IGNORE INTO ranking_songs (content_id, song_key, position) SELECT id, song_key, 0 FROM ranking_content WHERE song_key IS NOT NULL AND song_key <> ''");

  const stmtInsert = db.prepare(
    `INSERT INTO ranking_content
      (id, kind, title, author, url, normalized_url, platform, external_id, description, credits, metadata,
       presentation_image, song_key, status, review_status, submitted_by, created_at, updated_at, views)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', 'pending', ?, ?, ?, ?)`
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
  const stmtSongs = db.prepare('SELECT song_key FROM ranking_songs WHERE content_id = ? ORDER BY position, song_key');
  const stmtReplaceSongs = db.prepare('INSERT INTO ranking_songs (content_id, song_key, position) VALUES (?, ?, ?)');
  const stmtDeleteSongs = db.prepare('DELETE FROM ranking_songs WHERE content_id = ?');
  const stmtModerate = db.prepare(
    'UPDATE ranking_content SET status = ?, review_status = ?, reviewed_at = ?, reviewed_by = ? WHERE id = ?',
  );

  interface Row {
    id: string;
    kind: RankingKind;
    title: string;
    author: string;
    url: string;
    normalized_url: string;
    platform: RankingPlatform;
    external_id: string | null;
    description: string;
    credits: string;
    metadata: string;
    views: number;
    presentation_image: string | null;
    song_key: string | null;
    status: 'published' | 'hidden';
    review_status: RankingReviewStatus;
    reviewed_at: string | null;
    reviewed_by: string | null;
    deleted_at: string | null;
    submitted_by: string;
    created_at: string;
    updated_at: string | null;
  }

  function hydrate(row: Row | undefined, who: string): RankingEntry | null {
    if (!row) return null;
    const aggregate = stmtAggregate.get(row.id) as { n: number; avg: number };
    const mine = who ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
    const songKeys = (stmtSongs.all(row.id) as Array<{ song_key: string }>).map((song) => song.song_key);
    const average = Math.round(Number(aggregate.avg || 0) * 100) / 100;
    const metadata = cleanRankingMetadata(JSON.parse(row.metadata));
    return {
      id: row.id,
      kind: row.kind,
      title: row.title,
      author: row.author,
      url: row.url,
      canonicalUrl: row.normalized_url || row.url,
      platform: row.platform,
      externalId: row.external_id,
      description: row.description,
      credits: row.credits,
      metadata,
      presentationImage: row.presentation_image,
      thumbnailUrl: row.presentation_image,
      thumbnail: row.presentation_image,
      songKey: songKeys[0] ?? row.song_key,
      songKeys,
      songs: songKeys.map((key, position) => ({ key, position })),
      status: row.status,
      reviewStatus: row.review_status,
      deletedAt: row.deleted_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      views: Number(row.views) || 0,
      reviews: aggregate.n,
      average,
      hasConsensus: aggregate.n >= MIN_CONSENSUS,
      isMine: Boolean(who) && row.submitted_by === who,
      submittedByUserId: row.submitted_by.startsWith('u:') ? row.submitted_by.slice(2) : null,
      myStars: mine ? mine.stars : 0
    };
  }

  function submit(input: RankingInput): RankingEntry {
    if (!isRankingKind(input.kind)) throw new RankingError(400, 'categoria invalida');
    const title = clean(input.title, MAX_TITLE);
    const author = clean(input.author, MAX_AUTHOR);
    const description = cleanRankingDescription(input.description);
    const presentationImage = cleanRankingImageUrl(input.thumbnailUrl ?? input.presentationImage ?? input.thumbnail);
    const credits = clean(input.credits, MAX_CREDITS);
    const metadata = cleanRankingMetadata(input.metadata);
    const views = cleanViews(input.views);
    const actorId = rankingIdentity(input.actorId);
    const normalized = normalizeRankingUrl(input.url);
    const songKeys = cleanSongKeys(input, input.kind);
    const songKey = songKeys[0] ?? null;
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (!author) throw new RankingError(400, 'autoria obrigatoria');
    const duplicate = db.prepare(
      `SELECT id FROM ranking_content
       WHERE kind = ? AND (normalized_url = ? OR (? IS NOT NULL AND platform = ? AND external_id = ?))
       LIMIT 1`,
    ).get(input.kind, normalized.url, normalized.externalId, normalized.platform, normalized.externalId) as { id: string } | undefined;
    if (duplicate) throw new RankingError(409, 'este conteudo ja foi enviado para esta categoria');
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recent = stmtRecentByActor.get(actorId, hourAgo) as { n: number };
    if (recent.n >= SUBMIT_LIMIT_PER_HOUR) throw new RankingError(429, 'limite de envios por hora atingido');
    const id = randomUUID();
    try {
      const now = nowISO();
      const transaction = db.transaction(() => {
        stmtInsert.run(
          id, input.kind, title, author, normalized.url, normalized.url, normalized.platform, normalized.externalId,
          description, credits, JSON.stringify(metadata), presentationImage, songKey, actorId, now, now, views,
        );
        songKeys.forEach((key, position) => stmtReplaceSongs.run(id, key, position));
      });
      transaction();
    } catch (error) {
      if (String((error as Error).message).includes('UNIQUE')) throw new RankingError(409, 'este conteudo ja foi enviado para esta categoria');
      throw error;
    }
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function snapshot(row: Row): string {
    return JSON.stringify({ id: row.id, kind: row.kind, title: row.title, url: row.url, author: row.author });
  }

  function logLifecycle(row: Row, actorId: string, action: string, reason: string): void {
    db.prepare(
      'INSERT INTO ranking_lifecycle_events (id, actor_id, content_id, action, reason, content_snapshot, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).run(randomUUID(), actorId, row.id, action, reason, snapshot(row), nowISO());
  }

  function update(idValue: string, whoValue: string, patch: Partial<RankingInput>): RankingEntry {
    const actorId = rankingIdentity(whoValue);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    const id = clean(idValue, 60);
    const row = stmtById.get(id) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    if (row.submitted_by !== actorId) throw new RankingError(403, 'somente o autor pode editar este envio');
    if (row.deleted_at) throw new RankingError(409, 'conteudo excluido; restaure antes de editar');

    const kind = patch.kind ?? row.kind;
    const input: RankingInput = {
      kind,
      title: patch.title ?? row.title,
      author: patch.author ?? row.author,
      url: patch.url ?? row.url,
      description: patch.description ?? row.description,
      credits: patch.credits ?? row.credits,
      presentationImage: patch.thumbnailUrl ?? patch.presentationImage ?? patch.thumbnail ?? row.presentation_image,
      songKeys: patch.songKeys ?? (patch.songKey !== undefined ? (patch.songKey ? [patch.songKey] : []) : (stmtSongs.all(id) as Array<{ song_key: string }>).map((item) => item.song_key)),
      metadata: patch.metadata ?? cleanRankingMetadata(JSON.parse(row.metadata)),
      actorId,
    };
    if (!isRankingKind(kind)) throw new RankingError(400, 'categoria invalida');
    const title = clean(input.title, MAX_TITLE);
    const author = clean(input.author, MAX_AUTHOR);
    const description = cleanRankingDescription(input.description);
    const credits = clean(input.credits, MAX_CREDITS);
    const metadata = cleanRankingMetadata(input.metadata);
    const presentationImage = cleanRankingImageUrl(input.presentationImage);
    const normalized = normalizeRankingUrl(input.url);
    const songKeys = cleanSongKeys(input, kind);
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (!author) throw new RankingError(400, 'autoria obrigatoria');
    const duplicate = db.prepare(
      `SELECT id FROM ranking_content
       WHERE id <> ? AND kind = ? AND (normalized_url = ? OR (? IS NOT NULL AND platform = ? AND external_id = ?))
       LIMIT 1`,
    ).get(id, kind, normalized.url, normalized.externalId, normalized.platform, normalized.externalId) as { id: string } | undefined;
    if (duplicate) throw new RankingError(409, 'este conteudo ja foi enviado para esta categoria');

    const now = nowISO();
    const transaction = db.transaction(() => {
      db.prepare(
        `UPDATE ranking_content SET kind = ?, title = ?, author = ?, url = ?, normalized_url = ?, platform = ?,
         external_id = ?, description = ?, credits = ?, metadata = ?, presentation_image = ?, song_key = ?,
         status = 'hidden', review_status = 'pending', reviewed_at = NULL, reviewed_by = NULL, updated_at = ?
         WHERE id = ?`,
      ).run(kind, title, author, normalized.url, normalized.url, normalized.platform, normalized.externalId, description,
        credits, JSON.stringify(metadata), presentationImage, songKeys[0] ?? null, now, id);
      stmtDeleteSongs.run(id);
      songKeys.forEach((key, position) => stmtReplaceSongs.run(id, key, position));
      logLifecycle(row, actorId, 'edit', 'owner updated submission; re-review required');
    });
    transaction();
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function remove(idValue: string, whoValue: string, reasonValue: unknown = ''): RankingEntry {
    const actorId = rankingIdentity(whoValue);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    const id = clean(idValue, 60);
    const row = stmtById.get(id) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    if (row.submitted_by !== actorId) throw new RankingError(403, 'somente o autor pode excluir este envio');
    if (row.deleted_at) throw new RankingError(409, 'conteudo ja excluido');
    const now = nowISO();
    const reason = clean(reasonValue, 300);
    const transaction = db.transaction(() => {
      db.prepare("UPDATE ranking_content SET deleted_at = ?, status = 'hidden', updated_at = ? WHERE id = ?")
        .run(now, now, id);
      logLifecycle(row, actorId, 'delete', reason);
    });
    transaction();
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function restore(idValue: string, whoValue: string): RankingEntry {
    const actorId = rankingIdentity(whoValue);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    const id = clean(idValue, 60);
    const row = stmtById.get(id) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    if (row.submitted_by !== actorId) throw new RankingError(403, 'somente o autor pode restaurar este envio');
    if (!row.deleted_at) throw new RankingError(409, 'conteudo nao esta excluido');
    const transaction = db.transaction(() => {
      db.prepare(
        "UPDATE ranking_content SET deleted_at = NULL, status = 'hidden', review_status = 'pending', reviewed_at = NULL, reviewed_by = NULL, updated_at = ? WHERE id = ?",
      ).run(nowISO(), id);
      logLifecycle(row, actorId, 'restore', 'owner restored submission; re-review required');
    });
    transaction();
    return hydrate(stmtById.get(id) as Row, actorId) as RankingEntry;
  }

  function get(
    id: string,
    who = '',
    options: { includeUnavailable?: boolean } = {},
  ): RankingEntry | null {
    const identity = rankingIdentity(who);
    const row = stmtById.get(toRankingId(id)) as Row | undefined;
    if (!row) return null;
    const unavailable = row.status !== 'published' || row.review_status !== 'approved' || row.deleted_at !== null;
    const isOwner = identity !== '' && row.submitted_by === identity;
    if (unavailable && !(options.includeUnavailable && isOwner)) return null;
    return hydrate(row, identity);
  }

  function listBySubmitter(who: string, limit: number): RankingEntry[];
  function listBySubmitter(who: string, options?: { limit?: number; offset?: number }): RankingPage;
  function listBySubmitter(
    who: string,
    limitOrOptions?: number | { limit?: number; offset?: number },
  ): RankingEntry[] | RankingPage {
    if (typeof limitOrOptions === 'number') {
      const actorId = rankingIdentity(who);
      if (!actorId) return [];
      const size = Math.min(100, Math.max(1, Math.floor(Number(limitOrOptions) || 50)));
      const rows = db
        .prepare('SELECT * FROM ranking_content WHERE submitted_by = ? ORDER BY created_at DESC LIMIT ?')
        .all(actorId, size) as Row[];
      return rows.map((row) => hydrate(row, actorId) as RankingEntry);
    }
    const page = browseBySubmitter(who, limitOrOptions ?? {});
    return {
      items: page.entries,
      total: page.total,
      limit: page.limit,
      offset: page.offset,
      hasMore: page.hasMore,
    };
  }

  function browseBySubmitter(
    who: string,
    options: { limit?: number; offset?: number } = {},
  ): { entries: RankingEntry[]; total: number; offset: number; limit: number; hasMore: boolean } {
    const actorId = rankingIdentity(who);
    const limit = Math.min(50, Math.max(1, Math.floor(Number(options.limit) || 10)));
    const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
    if (!actorId) return { entries: [], total: 0, offset, limit, hasMore: false };
    const total = (db.prepare('SELECT COUNT(*) AS n FROM ranking_content WHERE submitted_by = ?').get(actorId) as { n: number }).n;
    const rows = db.prepare(
      'SELECT * FROM ranking_content WHERE submitted_by = ? ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?',
    ).all(actorId, limit, offset) as Row[];
    const entries = rows.map((row) => hydrate(row, actorId) as RankingEntry);
    return { entries, total, offset, limit, hasMore: offset + entries.length < total };
  }

  function listForModeration(status?: string | null, limit?: number): RankingEntry[];
  function listForModeration(options?: { status?: string | null; limit?: number; offset?: number }): RankingPage;
  function listForModeration(
    statusOrOptions?: string | null | { status?: string | null; limit?: number; offset?: number },
    legacyLimit = 50,
  ): RankingEntry[] | RankingPage {
    if (typeof statusOrOptions === 'string' || statusOrOptions === null) {
      const filter = REVIEW_STATUSES.includes(statusOrOptions as RankingReviewStatus) ? String(statusOrOptions) : null;
      const size = Math.min(100, Math.max(1, Math.floor(Number(legacyLimit) || 50)));
      const rows = (filter
        ? db.prepare('SELECT * FROM ranking_content WHERE review_status = ? ORDER BY created_at ASC LIMIT ?').all(filter, size)
        : db.prepare('SELECT * FROM ranking_content ORDER BY created_at DESC LIMIT ?').all(size)) as Row[];
      return rows.map((row) => hydrate(row, '') as RankingEntry);
    }

    const options = statusOrOptions ?? {};
    const status = options.status ?? null;
    const limit = Math.min(100, Math.max(1, Math.floor(Number(options.limit) || 50)));
    const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
    const filters: Record<string, { sql: string; value?: string }> = {
      pending: { sql: 'review_status = ?', value: 'pending' },
      approved: { sql: 'review_status = ?', value: 'approved' },
      rejected: { sql: 'review_status = ?', value: 'rejected' },
      published: { sql: "status = 'published' AND review_status = 'approved' AND deleted_at IS NULL" },
      hidden: { sql: "status = 'hidden' AND deleted_at IS NULL" },
      deleted: { sql: 'deleted_at IS NOT NULL' },
    };
    const filter = status === null ? undefined : filters[status];
    const where = filter === undefined ? '' : `WHERE ${filter.sql}`;
    const values = filter?.value === undefined ? [] : [filter.value];
    const total = (db.prepare(`SELECT COUNT(*) AS n FROM ranking_content ${where}`).get(...values) as { n: number }).n;
    const rows = db.prepare(
      `SELECT * FROM ranking_content ${where} ORDER BY created_at DESC, id ASC LIMIT ? OFFSET ?`,
    ).all(...values, limit, offset) as Row[];
    const items = rows.map((row) => hydrate(row, '') as RankingEntry);
    return { items, total, limit, offset, hasMore: offset + items.length < total };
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

  function browse(
    kind: RankingKind,
    options: RankingBrowseOptions = {},
  ): { entries: RankingEntry[]; total: number; offset: number; limit: number; hasMore: boolean } {
    if (!isRankingKind(kind)) throw new RankingError(400, 'categoria invalida');
    const limit = Math.min(50, Math.max(1, Math.floor(Number(options.limit) || 10)));
    const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
    const sort: RankingSort = isRankingSort(options.sort) ? options.sort : 'rating';
    const who = rankingIdentity(options.who);
    const songKeys = [...new Set([...(options.songKeys ?? []), ...(options.songKey ? [options.songKey] : [])]
      .map((key) => clean(key, 60)).filter(Boolean))];
    const clauses = ["c.kind = ?", "c.status = 'published'", "c.review_status = 'approved'", 'c.deleted_at IS NULL'];
    const values: Array<string | number> = [kind];
    if (songKeys.length > 0) {
      clauses.push(`EXISTS (SELECT 1 FROM ranking_songs s WHERE s.content_id = c.id AND s.song_key IN (${songKeys.map(() => '?').join(',')}))`);
      values.push(...songKeys);
    }
    const query = clean(options.query, 120);
    if (query) {
      clauses.push("(c.title LIKE ? ESCAPE '\\' OR c.author LIKE ? ESCAPE '\\' OR c.description LIKE ? ESCAPE '\\' OR c.credits LIKE ? ESCAPE '\\' OR c.platform LIKE ? ESCAPE '\\' OR EXISTS (SELECT 1 FROM ranking_songs s WHERE s.content_id = c.id AND s.song_key LIKE ? ESCAPE '\\'))");
      const term = '%' + query.replace(/[\\%_]/g, '\\$&') + '%';
      values.push(term, term, term, term, term, term);
    }
    const where = clauses.join(' AND ');
    // `rating`: nota da comunidade. `views`: catalogo do mais visto para o menos visto,
    // com a nota como desempate — a ordem e estavel e deterministica nos dois casos.
    // Videos do canal oficial (@maphrasquad) ficam no topo do catalogo por views,
    // sem inventar numero: o desempate entre eles e pelas views reais.
    const orderBy = sort === 'views'
      ? "CASE WHEN LOWER(TRIM(c.author)) = 'maphrasquad' THEN 0 ELSE 1 END ASC, c.views DESC, average DESC, reviews DESC, c.created_at ASC, c.id ASC"
      : 'average DESC, reviews DESC, c.created_at ASC, c.id ASC';
    const total = (db.prepare(`SELECT COUNT(*) AS n FROM ranking_content c WHERE ${where}`).get(...values) as { n: number }).n;
    const rows = db.prepare(
      `SELECT c.*, COUNT(r.who) AS reviews, COALESCE(AVG(r.stars), 0) AS average
       FROM ranking_content c
       LEFT JOIN ranking_reviews r ON r.content_id = c.id
       WHERE ${where}
       GROUP BY c.id
       ORDER BY ${orderBy}
       LIMIT ? OFFSET ?`,
    ).all(...values, limit, offset) as Array<Row & { reviews: number; average: number }>;
    const entries = rows.map((row) => {
      const mine = who ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
      const entry = hydrate(row, who) as RankingEntry;
      return { ...entry, reviews: row.reviews, average: Math.round(Number(row.average || 0) * 100) / 100,
        hasConsensus: row.reviews >= MIN_CONSENSUS, myStars: mine?.stars ?? 0 };
    });
    return { entries, total, offset, limit, hasMore: offset + entries.length < total };
  }

  function top(
    kind: RankingKind,
    options: RankingBrowseOptions = {},
  ): RankingEntry[] {
    return browse(kind, options).entries;
  }

  function list(
    kind: RankingKind,
    options: Omit<RankingBrowseOptions, 'query'> & { query?: string | null } = {},
  ): RankingPage {
    const page = browse(kind, { ...options, query: options.query ?? undefined });
    return {
      items: page.entries,
      total: page.total,
      limit: page.limit,
      offset: page.offset,
      hasMore: page.hasMore,
    };
  }

  function searchPublic(queryValue: string, limitValue = 40, songKeysValue: readonly string[] = []): RankingEntry[] {
    const query = clean(queryValue, 120);
    if (query.length < 2) return [];
    const limit = Math.min(40, Math.max(1, Math.floor(Number(limitValue) || 40)));
    const term = '%' + query.replace(/[\\%_]/g, '\\$&') + '%';
    const songKeys = [...new Set(songKeysValue.map((key) => clean(key, 60)).filter(Boolean))];
    const songFilter = songKeys.length > 0
      ? ` OR EXISTS (SELECT 1 FROM ranking_songs s WHERE s.content_id = c.id AND s.song_key IN (${songKeys.map(() => '?').join(',')}))`
      : '';
    const rows = db.prepare(
      `SELECT c.*, COUNT(r.who) AS reviews, COALESCE(AVG(r.stars), 0) AS average
       FROM ranking_content c LEFT JOIN ranking_reviews r ON r.content_id = c.id
       WHERE c.status = 'published' AND c.review_status = 'approved' AND c.deleted_at IS NULL
         AND (c.title LIKE ? ESCAPE '\\' OR c.author LIKE ? ESCAPE '\\' OR c.description LIKE ? ESCAPE '\\'
           OR c.credits LIKE ? ESCAPE '\\' OR c.platform LIKE ? ESCAPE '\\'
           OR EXISTS (SELECT 1 FROM ranking_songs s WHERE s.content_id = c.id AND s.song_key LIKE ? ESCAPE '\\')${songFilter})
       GROUP BY c.id ORDER BY average DESC, reviews DESC, c.created_at ASC, c.id ASC LIMIT ?`,
    ).all(term, term, term, term, term, term, ...songKeys, limit) as Array<Row & { reviews: number; average: number }>;
    return rows.map((row) => {
      const entry = hydrate(row, '') as RankingEntry;
      return { ...entry, reviews: row.reviews, average: Math.round(Number(row.average || 0) * 100) / 100,
        hasConsensus: row.reviews >= MIN_CONSENSUS };
    });
  }

  function moderate(idValue: string, action: unknown, actorIdValue: string, reasonValue: unknown = ''): RankingEntry {
    const row = stmtById.get(clean(idValue, 60)) as Row | undefined;
    if (!row) throw new RankingError(404, 'conteudo nao encontrado');
    const actorId = rankingIdentity(actorIdValue);
    if (!actorId) throw new RankingError(401, 'identidade obrigatoria');
    if (String(reasonValue ?? '').length > MAX_REASON) throw new RankingError(400, 'motivo excede o limite');
    if (row.deleted_at) throw new RankingError(409, 'conteudo excluido nao pode ser moderado');
    const reason = clean(reasonValue, 300);
    if (action === 'approve' || action === 'reject') {
      if (row.review_status !== 'pending') throw new RankingError(409, 'envio ja revisado');
      if (action === 'reject' && reason.length < 3) throw new RankingError(400, 'informe o motivo da rejeicao');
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
    db.prepare(
      'INSERT INTO ranking_moderation_events (id, actor_id, content_id, action, reason, content_snapshot, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).run(randomUUID(), actorId, row.id, String(action), reason, snapshot(row), nowISO());
    return hydrate(stmtById.get(row.id) as Row, '') as RankingEntry;
  }

  function listBySong(songKey: string, who = ''): Record<RankingKind, RankingEntry[]> {
    const key = clean(songKey, 60);
    return {
      technical_analysis: top('technical_analysis', { songKey: key, who }),
      remix: top('remix', { songKey: key, who }),
      mashup: top('mashup', { songKey: key, who }),
      reaction: top('reaction', { songKey: key, who }),
      music_video: top('music_video', { songKey: key, who })
    };
  }

  function songKeysOf(id: string): readonly string[] {
    return (stmtSongs.all(toRankingId(id)) as Array<{ song_key: string }>).map((song) => song.song_key);
  }

  function events(limit = 50): Array<Record<string, unknown>> {
    const size = Math.min(100, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = db
      .prepare(
        `SELECT id, actor_id AS actorId, content_id AS contentId, action, reason, content_snapshot AS contentSnapshot, created_at AS createdAt, rowid AS eventOrder, 0 AS eventSource
         FROM ranking_moderation_events
         UNION ALL
         SELECT id, actor_id AS actorId, content_id AS contentId, action, reason, content_snapshot AS contentSnapshot, created_at AS createdAt, rowid AS eventOrder, 1 AS eventSource
         FROM ranking_lifecycle_events
         ORDER BY createdAt DESC, eventOrder DESC, eventSource ASC LIMIT ?`,
      )
      .all(size) as Array<Record<string, unknown>>;
    return rows.map((row) => {
      const snapshotValue = typeof row.contentSnapshot === 'string'
        ? JSON.parse(row.contentSnapshot) as { title?: string }
        : {};
      return {
        id: row.id,
        actorId: row.actorId,
        contentId: row.contentId,
        action: row.action,
        reason: row.reason || null,
        contentSnapshot: row.contentSnapshot,
        createdAt: row.createdAt,
        title: snapshotValue.title ?? ''
      };
    });
  }

  return {
    submit,
    update,
    remove,
    restore,
    undelete: restore,
    rate,
    get,
    listBySubmitter,
    browseBySubmitter,
    listForModeration,
    list,
    top,
    browse,
    searchPublic,
    moderate,
    listBySong,
    songKeysOf,
    events,
  };
}
