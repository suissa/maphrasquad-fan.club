/**
 * maphrasquad — rankings independentes de conteudo da comunidade (#38, #66, #67, #68)
 *
 * Tres categorias explicitas e nunca misturadas:
 *   technical_analysis  analise tecnica de performance/cover/producao
 *   remix               versao remixada de uma musica
 *   mashup              combinacao de duas ou mais musicas/partes
 *
 * Contrato (imposto aqui, nao no cliente):
 *   - 1 avaliacao ativa por identidade e conteudo, editavel (upsert, nao infla a contagem);
 *   - ninguem avalia o proprio envio;
 *   - ordem deterministica: media desc, quantidade desc, envio mais antigo, id;
 *   - conteudo oculto (moderacao) ou excluido (autor) nao aparece em superficie publica;
 *   - media com menos de MIN_CONSENSUS avaliacoes vem marcada como "poucas avaliacoes";
 *   - ranking nao gera pontos no MaphraGrowthz (posicao/estrelas sao so leitura);
 *   - identidade `v:` (navegador) e fraca: serve para evitar voto repetido, nao como prova;
 *   - todo link e reduzido a uma URL canonica por plataforma + id externo, para detectar
 *     envios equivalentes (youtu.be/x, watch?v=x e /shorts/x sao o mesmo conteudo);
 *   - o mesmo link pode existir em categorias diferentes (uma analise e um remix podem
 *     partir do mesmo video), mas nunca duas vezes na mesma categoria;
 *   - o conteudo e sempre um unico video; as musicas sao metadado opcional ate o limite
 *     da categoria (mashup pode citar varias faixas sem exigir nenhuma).
 *
 * O store recebe o banco por injecao para ser testavel em memoria.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { nowISO } from './db.js';

export const RANKING_KINDS = ['technical_analysis', 'remix', 'mashup'] as const;
export type RankingKind = (typeof RANKING_KINDS)[number];

/** Plataformas reconhecidas na normalizacao de URL. `other` mantem o host canonico. */
export const CONTENT_PLATFORMS = [
  'youtube',
  'tiktok',
  'instagram',
  'x',
  'soundcloud',
  'spotify',
  'vimeo',
  'bandcamp',
  'other'
] as const;
export type ContentPlatform = (typeof CONTENT_PLATFORMS)[number];

export const CONTENT_STATUSES = ['published', 'hidden'] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const MIN_CONSENSUS = 3;
/** Limite de envios por identidade na ultima hora. */
export const SUBMIT_LIMIT_PER_HOUR = 5;

const MAX_TITLE = 140;
const MAX_AUTHOR = 60;
const MAX_URL = 300;
const MAX_DESCRIPTION = 1000;
const MAX_CREDITS = 300;
const MAX_THUMBNAIL = 600;
const MIN_DESCRIPTION = 20;
const MAX_REASON = 300;

/**
 * Quantas musicas cada categoria aceita. O conteudo e sempre UM video: as
 * musicas sao metadado opcional (um mashup pode citar varias faixas, mas nao e
 * obrigatorio marcar nenhuma para enviar).
 */
export const SONG_LIMITS: Readonly<Record<RankingKind, { readonly min: number; readonly max: number }>> = {
  technical_analysis: { min: 0, max: 4 },
  remix: { min: 0, max: 3 },
  mashup: { min: 0, max: 6 }
};

/** Identificador de conteudo, sempre UUID v4 gerado pelo servidor. */
export type RankingId = string & { readonly __rankingId: unique symbol };
/** Chave de musica do catalogo (`data/site.json`). */
export type SongKey = string & { readonly __songKey: unique symbol };
/** Identidade do autor/votante: `u:<uuid>` (sessao) ou `v:<hash>` (navegador, fraca). */
export type RankingIdentity = string & { readonly __rankingIdentity: unique symbol };

export type IdentityStrength = 'user' | 'visitor' | 'none';

export interface RankingSongRef {
  readonly key: SongKey;
  readonly position: number;
}

export interface RankingInput {
  readonly kind: RankingKind;
  readonly title: string;
  readonly author: string;
  readonly url: string;
  /** Musica principal, mantida por compatibilidade com o cliente antigo. */
  readonly songKey?: string | null;
  /** Lista completa de musicas; quando ausente, usa `songKey`. */
  readonly songKeys?: readonly string[] | null;
  readonly description?: string;
  readonly credits?: string | null;
  readonly thumbnail?: string | null;
  readonly actorId: string;
}

export interface RankingPatch {
  readonly title?: string;
  readonly author?: string;
  readonly url?: string;
  readonly songKey?: string | null;
  readonly songKeys?: readonly string[] | null;
  readonly description?: string;
  readonly credits?: string | null;
  readonly thumbnail?: string | null;
}

export interface RankingEntry {
  readonly id: RankingId;
  readonly kind: RankingKind;
  readonly title: string;
  readonly author: string;
  readonly url: string;
  /** URL canonica derivada da plataforma — usada para detectar duplicidade. */
  readonly canonicalUrl: string;
  readonly platform: ContentPlatform;
  readonly externalId: string | null;
  readonly description: string;
  readonly credits: string | null;
  readonly thumbnail: string | null;
  /** Musica principal (primeira da lista), por compatibilidade. */
  readonly songKey: SongKey | null;
  readonly songs: readonly RankingSongRef[];
  readonly status: ContentStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** Autor excluiu (soft delete); distinto de `hidden` por moderacao. */
  readonly deletedAt: string | null;
  readonly reviews: number;
  readonly average: number;
  readonly hasConsensus: boolean;
  readonly isMine: boolean;
  readonly myStars: number;
}

export interface RankingPage {
  readonly items: readonly RankingEntry[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly hasMore: boolean;
}

export interface RankingListOptions {
  readonly songKey?: SongKey | null;
  readonly limit?: number;
  /** Aceita consulta livre; so casa titulo, autoria, descricao e plataforma. */
  readonly query?: string | null;
  readonly offset?: number;
  readonly who?: string;
}

export type ModerationFilter = 'published' | 'hidden' | 'deleted';

export interface ModerationListOptions {
  readonly status?: ModerationFilter | null;
  readonly limit?: number;
  readonly offset?: number;
}

export interface ModerationEvent {
  readonly id: string;
  readonly actorId: string;
  readonly action: ModeratorAction | AuthorAction;
  readonly contentId: RankingId;
  readonly title: string;
  readonly reason: string | null;
  readonly createdAt: string;
}

export type ModeratorAction = 'hide' | 'restore';
export type AuthorAction = 'edit' | 'delete' | 'undelete';
export type ModerationAction = ModeratorAction | AuthorAction;

export interface RankingStore {
  submit(input: RankingInput): RankingEntry;
  update(id: string, who: string, input: Partial<RankingInput>): RankingEntry;
  remove(id: string, who: string, reason?: unknown): RankingEntry;
  restore(id: string, who: string): RankingEntry;
  rate(id: string, who: string, stars: unknown): RankingEntry;
  get(id: string, who?: string, options?: { readonly includeUnavailable?: boolean }): RankingEntry | null;
  update(id: string, actorId: string, patch: RankingPatch): RankingEntry;
  remove(id: string, actorId: string): RankingEntry;
  undelete(id: string, actorId: string): RankingEntry;
  top(kind: RankingKind, options?: RankingListOptions): readonly RankingEntry[];
  list(kind: RankingKind, options?: RankingListOptions): RankingPage;
  moderate(id: string, action: unknown, actorId: string, reason?: unknown): RankingEntry;
  listBySubmitter(who: string, options?: { readonly limit?: number; readonly offset?: number }): RankingPage;
  listForModeration(options?: ModerationListOptions): RankingPage;
  listBySong(songKey: string, who?: string): Readonly<Record<RankingKind, readonly RankingEntry[]>>;
  events(limit?: number): readonly ModerationEvent[];
  songKeysOf(id: string): readonly SongKey[];
}

/** Erro de dominio dos rankings. `code` padroniza o corpo JSON da API. */
export class RankingError extends Error {
  readonly status: number;
  readonly code: RankingErrorCode;
  constructor(status: number, message: string, code?: RankingErrorCode) {
    super(message);
    this.status = status;
    this.code = code ?? defaultCodeFor(status);
  }
}

export type RankingErrorCode =
  | 'validation'
  | 'identity_required'
  | 'not_found'
  | 'duplicate'
  | 'rate_limit'
  | 'forbidden'
  | 'invalid_rating'
  | 'payload_too_large';

function defaultCodeFor(status: number): RankingErrorCode {
  if (status === 401) return 'identity_required';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 409) return 'duplicate';
  if (status === 413) return 'payload_too_large';
  if (status === 429) return 'rate_limit';
  return 'validation';
}

export function isRankingKind(value: unknown): value is RankingKind {
  return typeof value === 'string' && (RANKING_KINDS as readonly string[]).includes(value);
}

export function isContentPlatform(value: unknown): value is ContentPlatform {
  return typeof value === 'string' && (CONTENT_PLATFORMS as readonly string[]).includes(value);
}

const KINDS_SQL = "('technical_analysis','remix','mashup')";
const PLATFORMS_SQL =
  "('youtube','tiktok','instagram','x','soundcloud','spotify','vimeo','bandcamp','other')";

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Converte um texto em identidade valida, ou vazio quando nao for. */
export function rankingIdentity(value: unknown): RankingIdentity {
  const who = clean(value, 120);
  return (/^[uv]:\S{1,100}$/.test(who) ? who : '') as RankingIdentity;
}

/**
 * Forca da identidade: sessao autenticada e prova forte; navegador nao e.
 * O cliente nunca decide isso — vem do prefixo gravado pelo servidor.
 */
export function identityStrength(who: string): IdentityStrength {
  if (who.startsWith('u:')) return 'user';
  if (who.startsWith('v:')) return 'visitor';
  return 'none';
}

/** Valida um id de conteudo (UUID v4) vindo de URL ou corpo. */
export function toRankingId(value: unknown): RankingId {
  const raw = String(value ?? '').trim().toLowerCase();
  if (!/^[a-f0-9-]{36}$/.test(raw)) throw new RankingError(404, 'conteudo nao encontrado');
  return raw as RankingId;
}

/** Valida uma chave de musica: minusculas, digitos e hifen. */
export function toSongKey(value: unknown): SongKey {
  const raw = String(value ?? '').trim().toLowerCase();
  if (!/^[a-z0-9-]{1,60}$/.test(raw)) throw new RankingError(400, 'musica invalida');
  return raw as SongKey;
}

export function cleanStars(value: unknown): number {
  const stars = Number(value);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    throw new RankingError(400, 'avaliacao deve ser de 1 a 5', 'invalid_rating');
  }
  return stars;
}

/**
 * Descricao e opcional para nao quebrar o formulario antigo do site, mas quando
 * enviada precisa ter conteudo suficiente para o card do ranking.
 */
export function cleanRankingDescription(value: unknown): string {
  const description = String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, MAX_DESCRIPTION);
  if (description === '') return '';
  if (description.length < MIN_DESCRIPTION) {
    throw new RankingError(400, `descricao deve ter ao menos ${MIN_DESCRIPTION} caracteres`);
  }
  return description;
}

function cleanCredits(value: unknown): string | null {
  const credits = String(value ?? '').trim();
  if (credits === '') return null;
  if (credits.length > MAX_CREDITS) throw new RankingError(400, 'creditos excedem o limite');
  return credits;
}

function cleanThumbnail(value: unknown): string | null {
  const raw = String(value ?? '').trim();
  if (raw === '') return null;
  const parsed = parseHttps(raw, MAX_THUMBNAIL, 'miniatura');
  parsed.hash = '';
  return parsed.toString();
}

/** Host com ponto, https obrigatorio, limites de tamanho. */
export function cleanRankingUrl(value: unknown): string {
  return normalizeRankingUrl(value).canonicalUrl;
}

export interface NormalizedUrl {
  readonly canonicalUrl: string;
  readonly platform: ContentPlatform;
  readonly externalId: string | null;
}

function parseHttps(raw: string, max: number, label: string): URL {
  if (raw.length > max) throw new RankingError(400, `${label} excede o limite de caracteres`);
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new RankingError(400, `${label} invalida`);
  }
  if (parsed.protocol !== 'https:') throw new RankingError(400, `${label} precisa usar https`);
  if (!parsed.hostname.includes('.')) throw new RankingError(400, `${label} com host invalido`);
  return parsed;
}

function firstSegment(segments: readonly string[], index: number): string | null {
  const value = segments[index];
  return value === undefined || value === '' ? null : value;
}

/**
 * Reduz a URL a forma canonica e extrai o id externo da plataforma.
 * Mesmo conteudo em URLs diferentes devolve o mesmo `canonicalUrl` + `externalId`.
 */
export function normalizeRankingUrl(value: unknown): NormalizedUrl {
  const raw = clean(value, MAX_URL);
  if (raw === '') throw new RankingError(400, 'url obrigatoria');
  const parsed = parseHttps(raw, MAX_URL, 'url');
  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const segments = parsed.pathname.split('/').filter((part) => part !== '');
  const param = (name: string): string | null => {
    const found = parsed.searchParams.get(name);
    return found === null || found.trim() === '' ? null : found.trim();
  };

  if (host === 'youtu.be') {
    const id = firstSegment(segments, 0);
    if (id === null) throw new RankingError(400, 'link do youtube sem id');
    return youtube(id);
  }
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
    const shorts = segments[0] === 'shorts' ? firstSegment(segments, 1) : null;
    const embed = segments[0] === 'embed' ? firstSegment(segments, 1) : null;
    const live = segments[0] === 'live' ? firstSegment(segments, 1) : null;
    const id = param('v') ?? shorts ?? embed ?? live;
    if (id === null) throw new RankingError(400, 'link do youtube sem id');
    return youtube(id);
  }
  if (host === 'tiktok.com' && segments.includes('video')) {
    const index = segments.indexOf('video');
    return external('tiktok', firstSegment(segments, index + 1), parsed, `https://www.tiktok.com/@${segments[0] ?? 'user'}/video/`);
  }
  if (host === 'instagram.com') {
    const kindIndex = segments.findIndex((part) => part === 'reel' || part === 'reels' || part === 'p' || part === 'tv');
    if (kindIndex >= 0) {
      const id = firstSegment(segments, kindIndex + 1);
      if (id === null) throw new RankingError(400, 'link do instagram sem id');
      return external('instagram', id, parsed, `https://www.instagram.com/${segments[kindIndex] === 'reels' ? 'reel' : segments[kindIndex]}/`);
    }
    return plain('instagram', parsed);
  }
  if (host === 'x.com' || host === 'twitter.com') {
    const statusIndex = segments.indexOf('status');
    if (statusIndex >= 0) {
      const id = firstSegment(segments, statusIndex + 1);
      if (id === null) throw new RankingError(400, 'link do x sem id');
      return external('x', id, parsed, `https://x.com/${segments[0] ?? 'i'}/status/`);
    }
    return plain('x', parsed);
  }
  if (host === 'soundcloud.com') return plain('soundcloud', parsed);
  if (host === 'open.spotify.com' || host === 'spotify.com') {
    const trackIndex = segments.findIndex((part) => part === 'track' || part === 'album' || part === 'episode');
    if (trackIndex >= 0) {
      const id = firstSegment(segments, trackIndex + 1);
      if (id === null) throw new RankingError(400, 'link do spotify sem id');
      return external('spotify', id, parsed, `https://open.spotify.com/${segments[trackIndex]}/`);
    }
    return plain('spotify', parsed);
  }
  if (host === 'vimeo.com') {
    const id = segments.find((part) => /^\d+$/.test(part)) ?? null;
    if (id === null) return plain('vimeo', parsed);
    return external('vimeo', id, parsed, 'https://vimeo.com/');
  }
  if (host === 'bandcamp.com' || host.endsWith('.bandcamp.com')) return plain('bandcamp', parsed);
  return plain('other', parsed);
}

function youtube(id: string): NormalizedUrl {
  const cleanId = id.replace(/[^A-Za-z0-9_-]/g, '');
  if (cleanId.length < 6) throw new RankingError(400, 'id do youtube invalido');
  return {
    canonicalUrl: `https://www.youtube.com/watch?v=${cleanId}`,
    platform: 'youtube',
    externalId: cleanId
  };
}

function external(
  platform: ContentPlatform,
  id: string | null,
  parsed: URL,
  prefix: string
): NormalizedUrl {
  if (id === null) throw new RankingError(400, `link do ${platform} sem id`);
  const cleanId = id.replace(/[^A-Za-z0-9_-]/g, '');
  if (cleanId === '') throw new RankingError(400, `id do ${platform} invalido`);
  return {
    canonicalUrl: `${prefix}${cleanId}`,
    platform,
    externalId: cleanId
  };
}

/** Sem id reconhecivel: canonicaliza host + caminho, descartando query e hash. */
function plain(platform: ContentPlatform, parsed: URL): NormalizedUrl {
  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const path = parsed.pathname.replace(/\/+$/, '');
  return {
    canonicalUrl: `https://${host}${path}`,
    platform,
    externalId: null
  };
}

/** Musicas unicas, na ordem enviada, respeitando o limite da categoria. */
export function cleanSongKeys(kind: RankingKind, value: unknown, fallback?: unknown): readonly SongKey[] {
  const raw: unknown[] = Array.isArray(value) ? value : value == null && fallback != null ? [fallback] : [];
  const seen = new Set<string>();
  const keys: SongKey[] = [];
  for (const item of raw) {
    const key = toSongKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  const limits = SONG_LIMITS[kind];
  if (keys.length < limits.min) {
    throw new RankingError(400, `${kind} exige ao menos ${limits.min} musicas`);
  }
  // Nenhuma categoria exige musica: o envio e sempre de um video.
  if (keys.length > limits.max) {
    throw new RankingError(400, `${kind} aceita no maximo ${limits.max} musicas`);
  }
  return keys;
}

export function cleanModerationReason(value: unknown): string | null {
  const reason = String(value ?? '').trim();
  if (reason === '') return null;
  if (reason.length > MAX_REASON) throw new RankingError(400, 'motivo excede o limite');
  return reason;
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

  migrateColumns();

  db.exec(`
    CREATE TABLE IF NOT EXISTS ranking_content_songs (
      content_id TEXT NOT NULL,
      song_key   TEXT NOT NULL,
      position   INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (content_id, song_key)
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_content_songs_song ON ranking_content_songs(song_key, content_id);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_ranking_content_external
      ON ranking_content(kind, platform, external_id) WHERE external_id IS NOT NULL;
    CREATE INDEX IF NOT EXISTS idx_ranking_content_public
      ON ranking_content(kind, status, deleted_at, created_at);
    CREATE TABLE IF NOT EXISTS ranking_moderation_events (
      id         TEXT PRIMARY KEY,
      actor_id   TEXT NOT NULL,
      content_id TEXT NOT NULL,
      action     TEXT NOT NULL,
      reason     TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ranking_moderation_events_created
      ON ranking_moderation_events(created_at DESC);
  `);

  backfillSongs();
  backfillExternalIds();

  const stmtInsert = db.prepare(
    `INSERT INTO ranking_content
      (id, kind, title, author, url, canonical_url, platform, external_id, description, credits,
       thumbnail, song_key, status, deleted_at, deleted_by, submitted_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', NULL, NULL, ?, ?, ?)`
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
  const stmtSongsOf = db.prepare(
    'SELECT song_key, position FROM ranking_content_songs WHERE content_id = ? ORDER BY position ASC'
  );
  const stmtSongInsert = db.prepare(
    'INSERT OR REPLACE INTO ranking_content_songs (content_id, song_key, position) VALUES (?, ?, ?)'
  );
  const stmtSongsClear = db.prepare('DELETE FROM ranking_content_songs WHERE content_id = ?');
  const stmtEventInsert = db.prepare(
    'INSERT INTO ranking_moderation_events (id, actor_id, content_id, action, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const stmtSoftDelete = db.prepare(
    "UPDATE ranking_content SET status = 'hidden', deleted_at = ?, deleted_by = ?, updated_at = ? WHERE id = ?"
  );
  const stmtRestore = db.prepare(
    "UPDATE ranking_content SET status = 'published', deleted_at = NULL, deleted_by = NULL, updated_at = ? WHERE id = ?"
  );

  interface Row {
    id: string;
    kind: RankingKind;
    title: string;
    author: string;
    url: string;
    canonical_url: string | null;
    platform: string | null;
    external_id: string | null;
    description: string;
    credits: string | null;
    thumbnail: string | null;
    song_key: string | null;
    status: ContentStatus;
    deleted_at: string | null;
    deleted_by: string | null;
    submitted_by: string;
    created_at: string;
    updated_at: string | null;
  }

  function migrateColumns(): void {
    const columns = new Set(
      (db.prepare('PRAGMA table_info(ranking_content)').all() as Array<{ name: string }>).map(
        (column) => column.name
      )
    );
    const add = (name: string, sql: string): void => {
      if (!columns.has(name)) db.exec(`ALTER TABLE ranking_content ADD COLUMN ${name} ${sql}`);
    };
    add('canonical_url', 'TEXT');
    add('platform', `TEXT NOT NULL DEFAULT 'other'`);
    add('external_id', 'TEXT');
    add('description', "TEXT NOT NULL DEFAULT ''");
    add('credits', 'TEXT');
    add('thumbnail', 'TEXT');
    add('deleted_at', 'TEXT');
    add('deleted_by', 'TEXT');
    add('updated_at', 'TEXT');
    db.exec(`UPDATE ranking_content SET platform = 'other' WHERE platform IS NULL OR platform = ''`);
  }

  /** Bancos antigos tem uma unica musica em `song_key`; copia para a tabela de relacoes. */
  function backfillSongs(): void {
    db.exec(`
      INSERT OR IGNORE INTO ranking_content_songs (content_id, song_key, position)
      SELECT id, song_key, 0 FROM ranking_content
      WHERE song_key IS NOT NULL AND song_key <> ''
    `);
  }

  /** Preenche canonica/plataforma para linhas anteriores a #66. */
  function backfillExternalIds(): void {
    const rows = db
      .prepare("SELECT id, url FROM ranking_content WHERE canonical_url IS NULL OR canonical_url = ''")
      .all() as Array<{ id: string; url: string }>;
    for (const row of rows) {
      try {
        const normalized = normalizeRankingUrl(row.url);
        db.prepare(
          'UPDATE ranking_content SET canonical_url = ?, platform = ?, external_id = ? WHERE id = ?'
        ).run(normalized.canonicalUrl, normalized.platform, normalized.externalId, row.id);
      } catch {
        db.prepare("UPDATE ranking_content SET canonical_url = url, platform = 'other' WHERE id = ?").run(row.id);
      }
    }
  }

  function songsOf(id: RankingId): readonly RankingSongRef[] {
    const rows = stmtSongsOf.all(id) as Array<{ song_key: string; position: number }>;
    return rows.map((row) => ({ key: row.song_key as SongKey, position: row.position }));
  }

  function replaceSongs(id: RankingId, keys: readonly SongKey[]): void {
    stmtSongsClear.run(id);
    keys.forEach((key, index) => stmtSongInsert.run(id, key, index));
  }

  function aggregateOf(id: RankingId): { n: number; avg: number } {
    return stmtAggregate.get(id) as { n: number; avg: number };
  }

  function hydrate(row: Row | undefined, who: string): RankingEntry | null {
    if (!row) return null;
    const aggregate = aggregateOf(row.id as RankingId);
    const mine = who ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
    const songs = songsOf(row.id as RankingId);
    const average = Math.round(Number(aggregate.avg || 0) * 100) / 100;
    const metadata = cleanRankingMetadata(JSON.parse(row.metadata));
    return {
      id: row.id as RankingId,
      kind: row.kind,
      title: row.title,
      author: row.author,
      url: row.url,
      canonicalUrl: row.canonical_url ?? row.url,
      platform: isContentPlatform(row.platform) ? row.platform : 'other',
      externalId: row.external_id,
      description: row.description,
      credits: row.credits,
      thumbnail: row.thumbnail,
      songKey: songs.length > 0 ? songs[0].key : null,
      songs,
      status: row.status,
      reviewStatus: row.review_status,
      deletedAt: row.deleted_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at ?? row.created_at,
      deletedAt: row.deleted_at,
      reviews: aggregate.n,
      average,
      hasConsensus: aggregate.n >= MIN_CONSENSUS,
      isMine: Boolean(who) && row.submitted_by === who,
      myStars: mine ? mine.stars : 0
    };
  }

  /** Linha visivel publicamente: publicada e nao excluida pelo autor. */
  const PUBLIC_WHERE = "c.status = 'published' AND c.deleted_at IS NULL";

  function rowById(id: RankingId): Row | undefined {
    return stmtById.get(id) as Row | undefined;
  }

  function assertOwnership(row: Row, actorId: RankingIdentity): void {
    if (row.submitted_by !== actorId) throw new RankingError(403, 'conteudo de outro autor');
  }

  function availableRow(id: RankingId): Row {
    const row = rowById(id);
    if (row === undefined || row.deleted_at !== null || row.status !== 'published') {
      throw new RankingError(404, 'conteudo nao encontrado');
    }
    return row;
  }

  function logEvent(
    actorId: string,
    contentId: RankingId,
    action: ModerationAction,
    reason: string | null
  ): void {
    stmtEventInsert.run(randomUUID(), actorId, contentId, action, reason, nowISO());
  }

  function validateDuplicate(kind: RankingKind, normalized: NormalizedUrl, exceptId?: RankingId): void {
    if (normalized.externalId !== null) {
      const existing = db
        .prepare('SELECT id FROM ranking_content WHERE kind = ? AND platform = ? AND external_id = ? AND id <> ?')
        .get(kind, normalized.platform, normalized.externalId, exceptId ?? '') as { id: string } | undefined;
      if (existing !== undefined) {
        throw new RankingError(409, 'este conteudo ja esta no ranking', 'duplicate');
      }
      return;
    }
    const existing = db
      .prepare('SELECT id FROM ranking_content WHERE kind = ? AND canonical_url = ? AND id <> ?')
      .get(kind, normalized.canonicalUrl, exceptId ?? '') as { id: string } | undefined;
    if (existing !== undefined) {
      throw new RankingError(409, 'este conteudo ja esta no ranking', 'duplicate');
    }
  }

  function submit(input: RankingInput): RankingEntry {
    if (!isRankingKind(input.kind)) throw new RankingError(400, 'categoria invalida');
    const actorId = rankingIdentity(input.actorId);
    if (actorId === '') throw new RankingError(401, 'identidade obrigatoria');
    const title = clean(input.title, MAX_TITLE);
    const author = clean(input.author, MAX_AUTHOR);
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (author === '') throw new RankingError(400, 'autoria obrigatoria');
    const description = cleanRankingDescription(input.description);
    const credits = cleanCredits(input.credits);
    const thumbnail = cleanThumbnail(input.thumbnail);
    const normalized = normalizeRankingUrl(input.url);
    const songKeys = cleanSongKeys(input.kind, input.songKeys ?? null, input.songKey ?? null);
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recent = stmtRecentByActor.get(actorId, hourAgo) as { n: number };
    if (recent.n >= SUBMIT_LIMIT_PER_HOUR) {
      throw new RankingError(429, 'limite de envios por hora atingido', 'rate_limit');
    }
    validateDuplicate(input.kind, normalized);
    const id = randomUUID() as RankingId;
    const now = nowISO();
    try {
      stmtInsert.run(
        id,
        input.kind,
        title,
        author,
        normalized.canonicalUrl,
        normalized.canonicalUrl,
        normalized.platform,
        normalized.externalId,
        description,
        credits,
        thumbnail,
        songKeys.length > 0 ? songKeys[0] : null,
        actorId,
        now,
        now
      );
    } catch (error) {
      if (String((error as Error).message).includes('UNIQUE')) {
        throw new RankingError(409, 'este conteudo ja esta no ranking', 'duplicate');
      }
      throw error;
    }
    replaceSongs(id, songKeys);
    return hydrate(rowById(id), actorId) as RankingEntry;
  }

  function get(
    id: string,
    who = '',
    options: { readonly includeUnavailable?: boolean } = {}
  ): RankingEntry | null {
    const row = rowById(toRankingId(id));
    if (row === undefined) return null;
    const unavailable = row.deleted_at !== null || row.status !== 'published';
    if (unavailable && options.includeUnavailable !== true) return null;
    return hydrate(row, rankingIdentity(who));
  }

  function update(id: string, actorId: string, patch: RankingPatch): RankingEntry {
    const identity = rankingIdentity(actorId);
    if (identity === '') throw new RankingError(401, 'identidade obrigatoria');
    const target = toRankingId(id);
    const row = rowById(target);
    if (row === undefined) throw new RankingError(404, 'conteudo nao encontrado');
    assertOwnership(row, identity);
    if (row.deleted_at !== null) throw new RankingError(409, 'restaure o conteudo antes de editar', 'duplicate');

    const title = patch.title === undefined ? row.title : clean(patch.title, MAX_TITLE);
    const author = patch.author === undefined ? row.author : clean(patch.author, MAX_AUTHOR);
    if (title.length < 3) throw new RankingError(400, 'titulo deve ter ao menos 3 caracteres');
    if (author === '') throw new RankingError(400, 'autoria obrigatoria');
    const description =
      patch.description === undefined ? row.description : cleanRankingDescription(patch.description);
    const credits = patch.credits === undefined ? row.credits : cleanCredits(patch.credits);
    const thumbnail = patch.thumbnail === undefined ? row.thumbnail : cleanThumbnail(patch.thumbnail);
    const normalized =
      patch.url === undefined ? normalizeRankingUrl(row.url) : normalizeRankingUrl(patch.url);
    const songKeys =
      patch.songKeys === undefined && patch.songKey === undefined
        ? cleanSongKeys(row.kind, songsOf(target).map((song) => song.key))
        : cleanSongKeys(row.kind, patch.songKeys ?? null, patch.songKey ?? null);

    validateDuplicate(row.kind, normalized, target);
    const now = nowISO();
    db.prepare(
      `UPDATE ranking_content
          SET title = ?, author = ?, url = ?, canonical_url = ?, platform = ?, external_id = ?,
              description = ?, credits = ?, thumbnail = ?, song_key = ?, updated_at = ?
        WHERE id = ?`
    ).run(
      title,
      author,
      normalized.canonicalUrl,
      normalized.canonicalUrl,
      normalized.platform,
      normalized.externalId,
      description,
      credits,
      thumbnail,
      songKeys.length > 0 ? songKeys[0] : null,
      now,
      target
    );
    replaceSongs(target, songKeys);
    logEvent(identity, target, 'edit', null);
    return hydrate(rowById(target), identity) as RankingEntry;
  }

  /** Exclusao logica pelo autor: some das superficies publicas, avaliacoes ficam. */
  function remove(id: string, actorId: string): RankingEntry {
    const identity = rankingIdentity(actorId);
    if (identity === '') throw new RankingError(401, 'identidade obrigatoria');
    const target = toRankingId(id);
    const row = rowById(target);
    if (row === undefined) throw new RankingError(404, 'conteudo nao encontrado');
    assertOwnership(row, identity);
    if (row.deleted_at !== null) return hydrate(row, identity) as RankingEntry;
    const now = nowISO();
    stmtSoftDelete.run(now, identity, now, target);
    logEvent(identity, target, 'delete', null);
    return hydrate(rowById(target), identity) as RankingEntry;
  }

  /** Restauracao pelo autor; moderacao usa `moderate(id, 'restore', ...)`. */
  function undelete(id: string, actorId: string): RankingEntry {
    const identity = rankingIdentity(actorId);
    if (identity === '') throw new RankingError(401, 'identidade obrigatoria');
    const target = toRankingId(id);
    const row = rowById(target);
    if (row === undefined) throw new RankingError(404, 'conteudo nao encontrado');
    assertOwnership(row, identity);
    if (row.deleted_at === null) return hydrate(row, identity) as RankingEntry;
    const now = nowISO();
    db.prepare(
      "UPDATE ranking_content SET status = 'published', deleted_at = NULL, deleted_by = NULL, updated_at = ? WHERE id = ?"
    ).run(now, target);
    logEvent(identity, target, 'undelete', null);
    return hydrate(rowById(target), identity) as RankingEntry;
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
    if (actorId === '') throw new RankingError(401, 'identidade obrigatoria');
    const row = availableRow(toRankingId(id));
    if (row.submitted_by === actorId) {
      throw new RankingError(403, 'nao e permitido avaliar o proprio envio');
    }
    const value = cleanStars(stars);
    const now = nowISO();
    stmtReviewUpsert.run(row.id, actorId, value, now, now);
    return hydrate(rowById(row.id as RankingId), actorId) as RankingEntry;
  }

  function songFilter(songKey: SongKey | null): { sql: string; params: readonly string[] } {
    if (songKey === null) return { sql: '', params: [] };
    return {
      sql: 'AND EXISTS (SELECT 1 FROM ranking_content_songs s WHERE s.content_id = c.id AND s.song_key = ?)',
      params: [songKey]
    };
  }

  function queryFilter(query: string | null): { sql: string; params: readonly string[] } {
    if (query === null || query === '') return { sql: '', params: [] };
    const like = `%${query.toLowerCase()}%`;
    return {
      sql: `AND (LOWER(c.title) LIKE ? OR LOWER(c.author) LIKE ? OR LOWER(c.description) LIKE ?
             OR c.platform LIKE ? OR EXISTS (SELECT 1 FROM ranking_content_songs s2 WHERE s2.content_id = c.id AND s2.song_key LIKE ?))`,
      params: [like, like, like, like, like]
    };
  }

  function clampLimit(value: unknown, fallback = 10): number {
    return Math.min(50, Math.max(1, Math.floor(Number(value) || fallback)));
  }

  function clampOffset(value: unknown): number {
    return Math.min(10_000, Math.max(0, Math.floor(Number(value) || 0)));
  }

  function list(kind: RankingKind, options: RankingListOptions = {}): RankingPage {
    if (!isRankingKind(kind)) throw new RankingError(400, 'categoria invalida');
    const limit = clampLimit(options.limit);
    const offset = clampOffset(options.offset);
    const song = songFilter(options.songKey ?? null);
    const search = queryFilter(options.query === undefined ? null : options.query);
    const params = [kind, ...song.params, ...search.params];
    const total = db
      .prepare(`SELECT COUNT(*) AS n FROM ranking_content c WHERE ${PUBLIC_WHERE} AND c.kind = ? ${song.sql} ${search.sql}`)
      .get(...params) as { n: number };
    const rows = db
      .prepare(
        `SELECT c.*, COUNT(r.who) AS reviews, COALESCE(AVG(r.stars), 0) AS average
           FROM ranking_content c
           LEFT JOIN ranking_reviews r ON r.content_id = c.id
          WHERE ${PUBLIC_WHERE} AND c.kind = ? ${song.sql} ${search.sql}
          GROUP BY c.id
          ORDER BY average DESC, reviews DESC, c.created_at ASC, c.id ASC
          LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset) as Array<Row & { reviews: number; average: number }>;
    const who = rankingIdentity(options.who);
    return {
      items: rows.map((row) => toEntry(row, who)),
      total: total.n,
      limit,
      offset,
      hasMore: offset + rows.length < total.n
    };
  }

  /** Converte a linha ja agregada pela consulta, sem refazer a media. */
  function toEntry(row: Row & { reviews: number; average: number }, who: RankingIdentity): RankingEntry {
    const songs = songsOf(row.id as RankingId);
    const mine = who !== '' ? (stmtMine.get(row.id, who) as { stars: number } | undefined) : undefined;
    return {
      id: row.id as RankingId,
      kind: row.kind,
      title: row.title,
      author: row.author,
      url: row.url,
      canonicalUrl: row.canonical_url ?? row.url,
      platform: isContentPlatform(row.platform) ? row.platform : 'other',
      externalId: row.external_id,
      description: row.description,
      credits: row.credits,
      thumbnail: row.thumbnail,
      songKey: songs.length > 0 ? songs[0].key : null,
      songs,
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at ?? row.created_at,
      deletedAt: row.deleted_at,
      reviews: row.reviews,
      average: Math.round(Number(row.average || 0) * 100) / 100,
      hasConsensus: row.reviews >= MIN_CONSENSUS,
      isMine: who !== '' && row.submitted_by === who,
      myStars: mine ? mine.stars : 0
    };
  }

  /** Top oficial: mesma ordenacao da listagem, sem deslocamento. */
  function top(kind: RankingKind, options: RankingListOptions = {}): readonly RankingEntry[] {
    return list(kind, { ...options, offset: 0 }).items;
  }

  function moderate(id: string, action: unknown, actorId: string, reason?: unknown): RankingEntry {
    const actor = rankingIdentity(actorId);
    if (actor === '') throw new RankingError(401, 'identidade obrigatoria');
    if (action !== 'hide' && action !== 'restore') throw new RankingError(400, 'acao invalida');
    const target = toRankingId(id);
    const row = rowById(target);
    if (row === undefined) throw new RankingError(404, 'conteudo nao encontrado');
    const note = cleanModerationReason(reason);
    if (action === 'hide') {
      db.prepare("UPDATE ranking_content SET status = 'hidden', updated_at = ? WHERE id = ?").run(nowISO(), target);
    } else {
      stmtRestore.run(nowISO(), target);
    }
    logEvent(actor, target, action, note);
    return hydrate(rowById(target), '') as RankingEntry;
  }

  function listBySubmitter(
    who: string,
    options: { readonly limit?: number; readonly offset?: number } = {}
  ): RankingPage {
    const identity = rankingIdentity(who);
    if (identity === '') {
      return { items: [], total: 0, limit: clampLimit(options.limit, 50), offset: 0, hasMore: false };
    }
    const limit = clampLimit(options.limit, 50);
    const offset = clampOffset(options.offset);
    const total = db
      .prepare('SELECT COUNT(*) AS n FROM ranking_content WHERE submitted_by = ?')
      .get(identity) as { n: number };
    const rows = db
      .prepare('SELECT * FROM ranking_content WHERE submitted_by = ? ORDER BY created_at DESC, id ASC LIMIT ? OFFSET ?')
      .all(identity, limit, offset) as Row[];
    return {
      items: rows.map((row) => hydrate(row, identity) as RankingEntry),
      total: total.n,
      limit,
      offset,
      hasMore: offset + rows.length < total.n
    };
  }

  /** Lista administrativa: inclui ocultos e excluidos, para moderacao e auditoria. */
  function listForModeration(options: ModerationListOptions = {}): RankingPage {
    const limit = clampLimit(options.limit, 50);
    const offset = clampOffset(options.offset);
    const status = options.status ?? null;
    const where =
      status === 'deleted'
        ? 'WHERE c.deleted_at IS NOT NULL'
        : status === 'hidden'
          ? "WHERE c.status = 'hidden' AND c.deleted_at IS NULL"
          : status === 'published'
            ? 'WHERE c.status = \'published\' AND c.deleted_at IS NULL'
            : '';
    const total = db
      .prepare(`SELECT COUNT(*) AS n FROM ranking_content c ${where}`)
      .get() as { n: number };
    const rows = db
      .prepare(
        `SELECT c.*, COUNT(r.who) AS reviews, COALESCE(AVG(r.stars), 0) AS average
           FROM ranking_content c
           LEFT JOIN ranking_reviews r ON r.content_id = c.id
           ${where}
          GROUP BY c.id
          ORDER BY c.created_at DESC, c.id ASC
          LIMIT ? OFFSET ?`
      )
      .all(limit, offset) as Array<Row & { reviews: number; average: number }>;
    return {
      items: rows.map((row) => toEntry(row, '' as RankingIdentity)),
      total: total.n,
      limit,
      offset,
      hasMore: offset + rows.length < total.n
    };
  }

  function listBySong(songKey: string, who = ''): Readonly<Record<RankingKind, readonly RankingEntry[]>> {
    const key = toSongKey(songKey);
    const identity = rankingIdentity(who);
    return {
      technical_analysis: top('technical_analysis', { songKey: key, who: identity, limit: 50 }),
      remix: top('remix', { songKey: key, who: identity, limit: 50 }),
      mashup: top('mashup', { songKey: key, who: identity, limit: 50 })
    };
  }

  function events(limit = 50): readonly ModerationEvent[] {
    const size = Math.min(200, Math.max(1, Math.floor(Number(limit) || 50)));
    const rows = db
      .prepare(
        `SELECT e.id, e.actor_id, e.action, e.content_id, e.reason, e.created_at, c.title
           FROM ranking_moderation_events e
           LEFT JOIN ranking_content c ON c.id = e.content_id
          ORDER BY e.created_at DESC, e.rowid DESC
          LIMIT ?`
      )
      .all(size) as Array<{
      id: string;
      actor_id: string;
      action: ModerationAction;
      content_id: string;
      reason: string | null;
      created_at: string;
      title: string | null;
    }>;
    return rows.map((row) => ({
      id: row.id,
      actorId: row.actor_id,
      action: row.action,
      contentId: row.content_id as RankingId,
      title: row.title ?? '',
      reason: row.reason,
      createdAt: row.created_at
    }));
  }

  function songKeysOf(id: string): readonly SongKey[] {
    return songsOf(toRankingId(id)).map((song) => song.key);
  }

  return {
    submit,
    rate,
    get,
    update,
    remove,
    undelete,
    top,
    list,
    moderate,
    listBySubmitter,
    listForModeration,
    listBySong,
    events,
    songKeysOf
  };
}
