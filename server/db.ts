/**
 * maphrasquad — bancos SQLite (camada de dados da API)
 *
 *   data/favorites.db     votos de "Minha favorita"
 *   data/interactions.db  interacoes do site + usuarios + sessoes
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import type BetterSqlite3 from 'better-sqlite3';
import type {
  AdminUserRow, CountRow, EventRow, FavoriteState, NamedCountRow, Prefs, UserRow
} from './types.js';

function findRoot(start: string): string {
  let dir = start;
  for (let i = 0; i < 6; i += 1) {
    if (existsSync(join(dir, 'package.json'))) return dir;
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return start;
}

export const ROOT = findRoot(dirname(fileURLToPath(import.meta.url)));
export const PUBLIC = join(ROOT, 'dist');
export const DATA_DIR = join(ROOT, 'data');

mkdirSync(DATA_DIR, { recursive: true });

/* ==================== favorita (uma por identidade) ==================== */
/**
 * Identidade da favorita: 'u:<userId>' (conta) ou 'v:<visitorId>' (visitante).
 * Tipo nominal para nao passar string solta onde se espera identidade.
 */
declare const favoriteIdentityTag: unique symbol;
export type FavoriteIdentity = string & { readonly [favoriteIdentityTag]: 'FavoriteIdentity' };

const IDENTITY_PATTERN = /^(?:u|v):[A-Za-z0-9_-]{4,120}$/;

export function asFavoriteIdentity(raw: unknown): FavoriteIdentity | null {
  const value = typeof raw === 'string' ? raw.trim() : '';
  return IDENTITY_PATTERN.test(value) ? (value as FavoriteIdentity) : null;
}

/** Identidade de uma conta: e ela que guarda a favorita do perfil. */
export function favoriteIdentityOfUser(userId: string): FavoriteIdentity | null {
  return asFavoriteIdentity('u:' + userId);
}

export interface FavoritePicker {
  readFavoritePick(who: FavoriteIdentity | null): string | null;
  readState(who: FavoriteIdentity | null): FavoriteState;
  setFavorite(who: FavoriteIdentity, videoId: string, on?: boolean): FavoriteState;
}

/**
 * Store da favorita: uma escolha por identidade (tabela `picks`) + contagem
 * agregada do site (tabela `votes`). Recebe o banco para poder ser testado
 * em `:memory:`.
 */
export function createFavoritePicker(database: BetterSqlite3.Database): FavoritePicker {
  database.exec(`
    CREATE TABLE IF NOT EXISTS votes (
      video_id TEXT PRIMARY KEY,
      clicks   INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS picks (
      who        TEXT PRIMARY KEY,
      video_id   TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const stmtAll = database.prepare('SELECT video_id, clicks FROM votes');
  const stmtGet = database.prepare('SELECT clicks FROM votes WHERE video_id = ?');
  const stmtUp = database.prepare(`
    INSERT INTO votes (video_id, clicks) VALUES (?, 1)
    ON CONFLICT(video_id) DO UPDATE SET clicks = clicks + 1
  `);
  const stmtSet = database.prepare(`
    INSERT INTO votes (video_id, clicks) VALUES (?, ?)
    ON CONFLICT(video_id) DO UPDATE SET clicks = excluded.clicks
  `);
  const stmtDel = database.prepare('DELETE FROM votes WHERE video_id = ?');
  const stmtPickGet = database.prepare('SELECT video_id FROM picks WHERE who = ?');
  const stmtPickSet = database.prepare(`
    INSERT INTO picks (who, video_id, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(who) DO UPDATE SET video_id = excluded.video_id, updated_at = excluded.updated_at
  `);
  const stmtPickDel = database.prepare('DELETE FROM picks WHERE who = ?');

  function voteCounts(): Record<string, number> {
    const votes: Record<string, number> = {};
    for (const row of stmtAll.all() as Array<{ video_id: string; clicks: number }>) {
      votes[row.video_id] = row.clicks;
    }
    return votes;
  }

  function readFavoritePick(who: FavoriteIdentity | null): string | null {
    if (!who) return null;
    const row = stmtPickGet.get(who) as { video_id: string } | undefined;
    return row ? row.video_id : null;
  }

  function readState(who: FavoriteIdentity | null): FavoriteState {
    return { favoriteId: readFavoritePick(who), votes: voteCounts() };
  }

  function decrement(videoId: string): void {
    const prev = (stmtGet.get(videoId) as { clicks: number } | undefined)?.clicks ?? 0;
    const next = Math.max(0, prev - 1);
    if (next === 0) stmtDel.run(videoId);
    else stmtSet.run(videoId, next);
  }

  /**
   * Define (ou troca) a favorita de uma identidade. Regra: uma por identidade.
   * - on === false: remove a favorita atual;
   * - on === true: marca o cover, tirando o voto do anterior;
   * - on ausente: alterna (mesmo cover desmarca, outro cover troca).
   * A contagem em `votes` e do site inteiro e acompanha cada movimento.
   */
  function setFavorite(who: FavoriteIdentity, videoId: string, on?: boolean): FavoriteState {
    const tx = database.transaction((id: string, mode: 'on' | 'off' | 'toggle') => {
      const current = readFavoritePick(who);

      if (mode === 'on') {
        if (current === id) return; // ja e a favorita: marcar de novo nao soma voto
      } else if (mode === 'off') {
        if (current === id) {
          decrement(id);
          stmtPickDel.run(who);
        }
        return;
      } else if (current === id) {
        decrement(id); // toggle: clicar na favorita atual desmarca
        stmtPickDel.run(who);
        return;
      }

      if (current) decrement(current);
      stmtUp.run(id);
      stmtPickSet.run(who, id, nowISO());
    });
    tx(videoId, on === true ? 'on' : on === false ? 'off' : 'toggle');
    return readState(who);
  }

  return { readFavoritePick, readState, setFavorite };
}

// timeout: varios processos (testes em paralelo) podem abrir/criar o mesmo arquivo
export const db = new Database(join(DATA_DIR, 'favorites.db'), { timeout: 5000 });
db.pragma('journal_mode = WAL');

const favoritePicker = createFavoritePicker(db);

export function readFavoritePick(who: FavoriteIdentity | null): string | null {
  return favoritePicker.readFavoritePick(who);
}

export function readState(who: FavoriteIdentity | null = null): FavoriteState {
  return favoritePicker.readState(who);
}

export function setFavorite(who: FavoriteIdentity, videoId: string, on?: boolean): FavoriteState {
  return favoritePicker.setFavorite(who, videoId, on);
}

/* ==================== interacoes, usuarios, sessoes ==================== */
export const dbI = new Database(join(DATA_DIR, 'interactions.db'), { timeout: 5000 });
dbI.pragma('journal_mode = WAL');
dbI.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    id         TEXT PRIMARY KEY,
    first_seen TEXT NOT NULL,
    last_seen  TEXT NOT NULL,
    user_agent TEXT
  );
  CREATE TABLE IF NOT EXISTS events (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    ts         TEXT NOT NULL,
    visitor_id TEXT,
    type       TEXT NOT NULL,
    page       TEXT,
    target     TEXT,
    meta       TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_events_type ON events(type);
  CREATE INDEX IF NOT EXISTS idx_events_ts   ON events(ts);
  CREATE INDEX IF NOT EXISTS idx_events_page ON events(page);
  CREATE TABLE IF NOT EXISTS preferences (
    visitor_id TEXT NOT NULL,
    key        TEXT NOT NULL,
    value      TEXT,
    updated_at TEXT,
    PRIMARY KEY (visitor_id, key)
  );
  CREATE TABLE IF NOT EXISTS users (
    id         TEXT PRIMARY KEY,
    email      TEXT UNIQUE,
    phone      TEXT UNIQUE,
    name       TEXT,
    country    TEXT,
    role       TEXT NOT NULL DEFAULT 'visitor',
    pass_hash  TEXT,
    created_at TEXT NOT NULL,
    last_login TEXT,
    active     INTEGER NOT NULL DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS auth_links (
    token_hash TEXT PRIMARY KEY,
    phone      TEXT NOT NULL,
    country    TEXT,
    expires_at TEXT NOT NULL,
    used_at    TEXT,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS auth_challenges (
    id         TEXT PRIMARY KEY,
    token_hash TEXT NOT NULL,
    mode       TEXT NOT NULL,
    user_id    TEXT,
    challenge  TEXT NOT NULL,
    options    TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS passkeys (
    credential_id TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    phone      TEXT NOT NULL,
    public_key TEXT NOT NULL,
    counter    INTEGER NOT NULL DEFAULT 0,
    transports TEXT,
    created_at TEXT NOT NULL,
    last_used_at TEXT
  );
  CREATE TABLE IF NOT EXISTS auth_codes (
    id         TEXT PRIMARY KEY,
    token_hash TEXT NOT NULL,
    code_hash  TEXT NOT NULL,
    attempts   INTEGER NOT NULL DEFAULT 0,
    expires_at TEXT NOT NULL,
    used_at    TEXT,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token      TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    user_agent TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  CREATE TABLE IF NOT EXISTS profiles (
    user_id     TEXT PRIMARY KEY,
    display_name TEXT,
    bio         TEXT,
    nick        TEXT,
    is_private  INTEGER NOT NULL DEFAULT 0,
    updated_at  TEXT
  );
  CREATE TABLE IF NOT EXISTS profile_covers (
    user_id  TEXT NOT NULL,
    cover_id TEXT NOT NULL,
    position INTEGER NOT NULL,
    PRIMARY KEY (user_id, cover_id)
  );
  CREATE TABLE IF NOT EXISTS profile_arts (
    id         TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    filename   TEXT,
    mime       TEXT,
    size       INTEGER NOT NULL DEFAULT 0,
    data       BLOB,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_arts_user ON profile_arts(user_id);
  CREATE TABLE IF NOT EXISTS profile_moments (
    id         TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    label      TEXT NOT NULL,
    cover_id   TEXT,
    song       TEXT,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_moments_user ON profile_moments(user_id);
`);

/** Colunas novas em tabelas ja existentes (migracao leve, sem perder dado). */
function ensureColumn(table: string, column: string, type: string): void {
  const hasColumn = (): boolean => {
    const cols = dbI.prepare(`PRAGMA table_info(${table})`).all() as Array<{ name: string }>;
    return cols.some((c) => c.name === column);
  };

  if (hasColumn()) return;

  try {
    dbI.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`);
  } catch (error) {
    // Test workers and multiple app instances can run this migration concurrently.
    // Ignore only the race where another process added this exact column first.
    if (!hasColumn()) throw error;
  }
}
ensureColumn('events', 'user_id', 'TEXT');
ensureColumn('preferences', 'user_id', 'TEXT');
ensureColumn('profiles', 'nick', 'TEXT');
ensureColumn('profiles', 'is_private', 'INTEGER NOT NULL DEFAULT 0');
ensureColumn('users', 'country', 'TEXT');
ensureColumn('users', 'phone', 'TEXT');
ensureColumn('profiles', 'friends_visibility', "TEXT NOT NULL DEFAULT 'public'");
ensureColumn('profiles', 'ranking_public', 'INTEGER NOT NULL DEFAULT 0');
ensureColumn('profiles', 'liked_gallery_public', 'INTEGER NOT NULL DEFAULT 1');

/** Reconstroi a tabela users quando email/senha ainda sao NOT NULL (2FA). */
function migrateUsersFor2FA(): void {
  const cols = dbI.prepare('PRAGMA table_info(users)').all() as Array<{ name: string; notnull: number }>;
  if (!cols.length) return;
  const email = cols.find((c) => c.name === 'email');
  const pass = cols.find((c) => c.name === 'pass_hash');
  const hasPhone = cols.some((c) => c.name === 'phone');
  const needs = (email && email.notnull === 1) || (pass && pass.notnull === 1) || !hasPhone;
  if (!needs) return;
  dbI.exec(`
    CREATE TABLE users_2fa (
      id         TEXT PRIMARY KEY,
      email      TEXT UNIQUE,
      phone      TEXT UNIQUE,
      name       TEXT,
      country    TEXT,
      role       TEXT NOT NULL DEFAULT 'visitor',
      pass_hash  TEXT,
      created_at TEXT NOT NULL,
      last_login TEXT,
      active     INTEGER NOT NULL DEFAULT 1
    );
    INSERT OR IGNORE INTO users_2fa (id, email, phone, name, country, role, pass_hash, created_at, last_login, active)
      SELECT id, email, NULL, name, country, role, pass_hash, created_at, last_login, active FROM users;
    DROP TABLE users;
    ALTER TABLE users_2fa RENAME TO users;
  `);
}
migrateUsersFor2FA();
dbI.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_nick ON profiles(nick)');
dbI.exec('CREATE INDEX IF NOT EXISTS idx_events_user ON events(user_id)');

export const nowISO = (): string => new Date().toISOString();

/* ==================== catalogo de paises ==================== */
export interface CountryRow {
  code: string;
  flag: string;
  name: string;
  locale: string;
  pt: string;
  en: string;
}

let countryList: CountryRow[] = [];
try {
  const raw = readFileSync(process.env.COUNTRIES_JSON || join(DATA_DIR, 'countries.json'), 'utf8');
  const parsed = JSON.parse(raw) as CountryRow[];
  countryList = Array.isArray(parsed) ? parsed : [];
} catch {
  countryList = [];
}

export function getCountries(): CountryRow[] {
  return countryList;
}

/** Pais pelo codigo ISO2 (usado para validar o pais escolhido). */
export function countryExists(code: string): boolean {
  const c = String(code || '').trim().toUpperCase();
  return !!c && countryList.some((x) => x.code === c);
}

export const stmtVisitor = dbI.prepare(`
  INSERT INTO visitors (id, first_seen, last_seen, user_agent) VALUES (?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET last_seen = excluded.last_seen, user_agent = excluded.user_agent
`);
export const stmtEvent = dbI.prepare(
  'INSERT INTO events (ts, visitor_id, user_id, type, page, target, meta) VALUES (?, ?, ?, ?, ?, ?, ?)'
);
export const stmtPrefSet = dbI.prepare(`
  INSERT INTO preferences (visitor_id, key, value, updated_at, user_id) VALUES (?, ?, ?, ?, ?)
  ON CONFLICT(visitor_id, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
`);
export const stmtPrefAll = dbI.prepare(
  'SELECT key, value, updated_at FROM preferences WHERE visitor_id = ? OR (user_id IS NOT NULL AND user_id = ?)'
);
export const stmtPrefUser = dbI.prepare('SELECT key, value FROM preferences WHERE user_id = ?');

/* ==================== usuarios e sessoes ==================== */
export const stmtUserByEmail = dbI.prepare('SELECT * FROM users WHERE lower(email) = lower(?)');
export const stmtUserById = dbI.prepare('SELECT * FROM users WHERE id = ?');
export const stmtUserInsert = dbI.prepare(`
  INSERT INTO users (id, email, name, country, role, pass_hash, created_at, last_login, active)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
`);
export const stmtUserSetCountry = dbI.prepare('UPDATE users SET country = ? WHERE id = ?');
export const stmtUserByPhone = dbI.prepare('SELECT * FROM users WHERE phone = ?');
export const stmtUserInsert2FA = dbI.prepare(`
  INSERT INTO users (id, email, phone, name, country, role, pass_hash, created_at, last_login, active)
  VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, 1)
`);
// `auth_links` saiu do fluxo (link magico removido); a tabela fica em bancos antigos.
export const stmtChallengeInsert = dbI.prepare(`
  INSERT INTO auth_challenges (id, token_hash, mode, user_id, challenge, options, expires_at, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
export const stmtChallengeGet = dbI.prepare('SELECT * FROM auth_challenges WHERE token_hash = ?');
/** Desafio exato que o navegador assinou (o mesmo token pode ter mais de um). */
export const stmtChallengeByValue = dbI.prepare('SELECT * FROM auth_challenges WHERE token_hash = ? AND challenge = ?');
export const stmtChallengePurge = dbI.prepare('DELETE FROM auth_challenges WHERE token_hash = ? AND expires_at < ?');
/** Codigo de 6 digitos enviado no WhatsApp como alternativa a passkey. */
export const stmtCodeInsert = dbI.prepare(`
  INSERT INTO auth_codes (id, token_hash, code_hash, attempts, expires_at, used_at, created_at)
  VALUES (?, ?, ?, 0, ?, NULL, ?)
`);
export const stmtCodeLatest = dbI.prepare(
  'SELECT * FROM auth_codes WHERE token_hash = ? ORDER BY created_at DESC LIMIT 1'
);
export const stmtCodeAttempt = dbI.prepare('UPDATE auth_codes SET attempts = attempts + 1 WHERE id = ?');
export const stmtCodeUse = dbI.prepare('UPDATE auth_codes SET used_at = ? WHERE id = ?');
export const stmtCodePurge = dbI.prepare('DELETE FROM auth_codes WHERE token_hash = ? AND expires_at < ?');
export const stmtPasskeyInsert = dbI.prepare(`
  INSERT INTO passkeys (credential_id, user_id, phone, public_key, counter, transports, created_at, last_used_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, NULL)
`);
export const stmtPasskeyByUser = dbI.prepare('SELECT * FROM passkeys WHERE user_id = ?');
export const stmtPasskeyById = dbI.prepare('SELECT * FROM passkeys WHERE credential_id = ?');
export const stmtPasskeyTouch = dbI.prepare(
  'UPDATE passkeys SET counter = ?, last_used_at = ? WHERE credential_id = ?'
);
export const stmtUserLogin = dbI.prepare('UPDATE users SET last_login = ? WHERE id = ?');
export const stmtUserRole = dbI.prepare('UPDATE users SET role = ? WHERE id = ?');
export const stmtUserActive = dbI.prepare('UPDATE users SET active = ? WHERE id = ?');
export const stmtUserPass = dbI.prepare('UPDATE users SET pass_hash = ? WHERE id = ?');

export const stmtSessionPut = dbI.prepare(`
  INSERT INTO sessions (token, user_id, created_at, expires_at, user_agent) VALUES (?, ?, ?, ?, ?)
`);
export const stmtSessionGet = dbI.prepare(`
  SELECT s.token, s.expires_at, u.id AS id, u.email, u.name, u.role, u.active
  FROM sessions s JOIN users u ON u.id = s.user_id
  WHERE s.token = ?
`);
export const stmtSessionDel = dbI.prepare('DELETE FROM sessions WHERE token = ?');
export const stmtSessionDelUser = dbI.prepare('DELETE FROM sessions WHERE user_id = ?');
export const stmtSessionPurge = dbI.prepare('DELETE FROM sessions WHERE expires_at < ?');

/* ==================== perfil do visitante ==================== */
export const stmtProfileGet = dbI.prepare('SELECT * FROM profiles WHERE user_id = ?');
export const stmtProfileUpsert = dbI.prepare(`
  INSERT INTO profiles (user_id, display_name, bio, nick, is_private, updated_at) VALUES (?, ?, ?, ?, ?, ?)
  ON CONFLICT(user_id) DO UPDATE SET display_name = excluded.display_name, bio = excluded.bio,
    nick = excluded.nick, is_private = excluded.is_private, updated_at = excluded.updated_at
`);
export const stmtProfileSetPrivate = dbI.prepare(
  'UPDATE profiles SET is_private = ?, updated_at = ? WHERE user_id = ?'
);
export const stmtProfileSetLikedGalleryPublic = dbI.prepare(
  'UPDATE profiles SET liked_gallery_public = ?, updated_at = ? WHERE user_id = ?'
);
export const stmtProfileNickByUser = dbI.prepare(
  'SELECT nick FROM profiles WHERE user_id = ?'
);
export const stmtArtMeta = dbI.prepare(
  'SELECT id, user_id, filename, mime, size, created_at FROM profile_arts WHERE id = ?'
);
export const stmtProfileByNick = dbI.prepare('SELECT * FROM profiles WHERE nick = ?');
export const stmtNickOwner = dbI.prepare('SELECT user_id FROM profiles WHERE nick = ?');
export const stmtArtGetAny = dbI.prepare('SELECT * FROM profile_arts WHERE id = ?');

/** Nicks reservados: rotas do site que nao podem virar perfil. */
export const RESERVED_NICKS = new Set([
  'api', 'admin', 'assets', 'conta', 'perfil', 'index', 'home', 'www', 'static',
  'images', 'img', 'data', 'docs', 'fonts', 'covers', 'login', 'logout', 'entrar',
  'sair', 'sobre', 'musicas', 'musica', 'reacoes', 'analise', 'visao', 'contato',
  'favicon', 'robots', 'sitemap', 'wp-admin', 'wp-content', 'my-dream', 'music-videos'
]);

/** Normaliza um texto para nick (minusculas, sem acento, so [a-z0-9_-]). */
export function slugifyNick(input: string): string {
  return String(input || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '').slice(0, 32);
}

/** Alias valido: 3 a 32 chars, so letras (sem numeros), - e _ ; comeca com letra. */
export function isValidNick(nick: string): boolean {
  return /^[a-z][a-z_-]{2,31}$/.test(nick);
}

/** Garante que o usuario tenha nick unico; cria um derivado do nome/e-mail se faltar. */
export function ensureNick(userId: string, email: string, name: string): string {
  const row = stmtProfileGet.get(userId) as { nick: string | null; display_name: string | null; bio: string | null; is_private: number } | undefined;
  if (row && row.nick) return row.nick;
  const base = slugifyNick(name || String(email || '').split('@')[0] || '') || 'fa-clube';
  let nick = base.slice(0, 32);
  let n = 1;
  while (stmtNickOwner.get(nick)) {
    n += 1;
    nick = (base.slice(0, 30) + '-' + n).slice(0, 32);
  }
  stmtProfileUpsert.run(userId, row?.display_name ?? name ?? null, row?.bio ?? null, nick,
    row?.is_private ?? 0, nowISO());
  return nick;
}
export const stmtRankAll = dbI.prepare(
  'SELECT cover_id, position FROM profile_covers WHERE user_id = ? ORDER BY position'
);
export const stmtRankClear = dbI.prepare('DELETE FROM profile_covers WHERE user_id = ?');
export const stmtRankSet = dbI.prepare(`
  INSERT INTO profile_covers (user_id, cover_id, position) VALUES (?, ?, ?)
  ON CONFLICT(user_id, cover_id) DO UPDATE SET position = excluded.position
`);
export const stmtArtInsert = dbI.prepare(`
  INSERT INTO profile_arts (id, user_id, filename, mime, size, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
`);
export const stmtArtList = dbI.prepare(
  'SELECT id, user_id, filename, mime, size, created_at FROM profile_arts WHERE user_id = ? ORDER BY created_at DESC'
);
export const stmtArtGet = dbI.prepare('SELECT * FROM profile_arts WHERE id = ? AND user_id = ?');
export const stmtArtDel = dbI.prepare('DELETE FROM profile_arts WHERE id = ? AND user_id = ?');
export const stmtMomentInsert = dbI.prepare(`
  INSERT INTO profile_moments (id, user_id, label, cover_id, song, created_at) VALUES (?, ?, ?, ?, ?, ?)
`);
export const stmtMomentList = dbI.prepare(
  'SELECT * FROM profile_moments WHERE user_id = ? ORDER BY created_at DESC'
);
export const stmtMomentGet = dbI.prepare('SELECT * FROM profile_moments WHERE id = ? AND user_id = ?');
export const stmtMomentUpdate = dbI.prepare(
  'UPDATE profile_moments SET label = ?, cover_id = ?, song = ? WHERE id = ? AND user_id = ?'
);
export const stmtMomentDel = dbI.prepare('DELETE FROM profile_moments WHERE id = ? AND user_id = ?');

/* ==================== catalogo de covers do site ==================== */
export interface SiteSongRow {
  id: string;
  key: string;
  title: string;
  artist: string;
  song: string;
  /** Link do video no YouTube — campo do registro, nao identificador do cover. */
  url?: string;
  reactions?: Array<{ id: string; channel: string; channelId?: string | null; avatar?: string | null }>;
}
let siteSongs: SiteSongRow[] = [];
try {
  const raw = readFileSync(process.env.SITE_JSON || join(DATA_DIR, 'site.json'), 'utf8');
  const parsed = JSON.parse(raw) as { songs?: SiteSongRow[] };
  siteSongs = Array.isArray(parsed.songs) ? parsed.songs : [];
} catch {
  siteSongs = [];
}
export function getSiteSongs(): SiteSongRow[] {
  return siteSongs;
}

/* ==================== consultas de leitura ==================== */
export function listUsers(): AdminUserRow[] {
  return dbI.prepare(`
    SELECT u.id, u.email, u.phone, u.name, u.country, u.role, u.created_at, u.last_login, u.active,
           (SELECT COUNT(*) FROM events e WHERE e.user_id = u.id) AS events
    FROM users u ORDER BY u.created_at DESC
  `).all() as AdminUserRow[];
}

export function listEvents(opts: { type?: string | null; days?: number | null; limit: number }): EventRow[] {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts.type) { where.push('e.type = ?'); params.push(opts.type); }
  if (opts.days) { where.push("e.ts >= datetime('now','-" + Number(opts.days) + " day')"); }
  const sql = `
    SELECT e.id, e.ts, e.visitor_id, e.user_id, e.type, e.page, e.target, e.meta
    FROM events e
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY e.id DESC LIMIT ${Math.max(1, Math.min(500, opts.limit))}
  `;
  return dbI.prepare(sql).all(...params) as EventRow[];
}

export function readPrefs(visitorId: string | null, userId: string | null): Prefs {
  const out: Prefs = {};
  if (!visitorId && !userId) return out;
  const rows = visitorId
    ? (stmtPrefAll.all(visitorId, userId || '') as Array<{ key: string; value: string }>)
    : (stmtPrefUser.all(userId) as Array<{ key: string; value: string }>);
  for (const row of rows) out[row.key] = row.value;
  return out;
}

export function savePrefs(visitorId: string | null, userId: string | null, patch: Prefs): void {
  const ts = nowISO();
  const vid = visitorId || (userId ? 'u:' + userId : '');
  for (const key of Object.keys(patch).slice(0, 20)) {
    stmtPrefSet.run(vid, key.slice(0, 40), String(patch[key]).slice(0, 200), ts, userId);
  }
}

export function countRows(sql: string): number {
  return (dbI.prepare(sql).get() as CountRow).n;
}

export function countBy(sql: string): NamedCountRow[] {
  return dbI.prepare(sql).all() as NamedCountRow[];
}
