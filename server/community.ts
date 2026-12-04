/**
 * maphrasquad — comunidade do fã-clube (comentários + corações)
 *
 * Banco: data/community.db (SQLite)
 *   comments     recado de um fã sobre uma música (scope=song) ou uma reação (scope=reaction)
 *   hearts       coração de um visitante (1 por identidade por alvo)
 *   comment_rate histórico de postagens (rate limit + limpeza)
 *
 * Identidade: quem tem conta usa o nome da conta; sem conta, o apelido local.
 * Regra do rate limit: 3 recados por 5 min e 20 por dia, por identidade e por IP.
 */
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { DATA_DIR, nowISO } from './db.js';
import type { CommunityComment, CommunityCounts, RatingSummary } from './types.js';

export type Scope = 'song' | 'reaction' | 'gallery' | 'blog';

export const dbC = new Database(join(DATA_DIR, 'community.db'));
dbC.pragma('journal_mode = WAL');
dbC.exec(`
  CREATE TABLE IF NOT EXISTS comments (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    scope      TEXT NOT NULL,
    target_id  TEXT NOT NULL,
    author     TEXT NOT NULL,
    body       TEXT NOT NULL,
    visitor_id TEXT,
    user_id    TEXT,
    created_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_comments_target ON comments(scope, target_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_comments_user ON comments(user_id);
  CREATE TABLE IF NOT EXISTS hearts (
    who        TEXT NOT NULL,
    scope      TEXT NOT NULL,
    target_id  TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (who, scope, target_id)
  );
  CREATE INDEX IF NOT EXISTS idx_hearts_target ON hearts(scope, target_id);
  CREATE TABLE IF NOT EXISTS ratings (
    who        TEXT NOT NULL,
    scope      TEXT NOT NULL,
    target_id  TEXT NOT NULL,
    rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    updated_at TEXT NOT NULL,
    PRIMARY KEY (who, scope, target_id)
  );
  CREATE INDEX IF NOT EXISTS idx_ratings_target ON ratings(scope, target_id);
  CREATE TABLE IF NOT EXISTS comment_rate (
    who TEXT NOT NULL,
    ip  TEXT NOT NULL,
    ts  TEXT NOT NULL,
    action TEXT NOT NULL DEFAULT 'comment'
  );
  CREATE INDEX IF NOT EXISTS idx_rate_who ON comment_rate(who, ts);
  CREATE INDEX IF NOT EXISTS idx_rate_ip ON comment_rate(ip, ts);
  CREATE INDEX IF NOT EXISTS idx_rate_action ON comment_rate(action, who, ts);
`);
const rateColumns = dbC.prepare('PRAGMA table_info(comment_rate)').all() as Array<{ name: string }>;
if (!rateColumns.some((column) => column.name === 'action')) {
  dbC.exec("ALTER TABLE comment_rate ADD COLUMN action TEXT NOT NULL DEFAULT 'comment'");
}
dbC.exec('CREATE INDEX IF NOT EXISTS idx_rate_action ON comment_rate(action, who, ts)');

/* ---------- limites ---------- */
export const MAX_AUTHOR = 24;
export const MAX_BODY = 600;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX = 3;
const RATE_DAY_MS = 24 * 60 * 60 * 1000;
const RATE_DAY_MAX = 20;

/* palavras bloqueadas (pt) — checagem por palavra inteira */
const BLOCKED = [
  'puta', 'puto', 'putas', 'putos', 'merda', 'caralho', 'caralhos', 'foda-se',
  'fodase', 'bosta', 'bostas', 'porra', 'arrombado', 'arrombada', 'fdp', 'fdps',
  'cacete', 'desgracada', 'desgraça', 'otário', 'otaria', 'idiota', 'imbecil'
];
const SPAM_URL = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|br|xyz)\b)/i;
const SPAM_MAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const SPAM_PHONE = /\b\+?\d{2,}\s?\d{4,}\s?\d{4}\b/;

export function cleanText(v: unknown, max: number): string {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function validScope(v: unknown): Scope | null {
  return v === 'song' || v === 'reaction' || v === 'gallery' || v === 'blog' ? v : null;
}

export function validTarget(v: unknown): string {
  return cleanText(v, 120);
}

/** Identidade do visitante: conta tem prioridade, senao o apelido/visitorId local. */
export function identityOf(visitorId: string | null, userId: string | null): string {
  if (userId) return 'u:' + userId;
  const vid = cleanText(visitorId, 64);
  return vid ? 'v:' + vid : '';
}

export function authorOf(body: Record<string, unknown>, userName: string | null): string {
  const fromAccount = cleanText(userName || '', MAX_AUTHOR);
  if (fromAccount) return fromAccount;
  return cleanText(body.author, MAX_AUTHOR);
}

/* ---------- filtro ---------- */
export interface FilterResult { ok: boolean; error?: string; errorCode?: string; }

export function checkComment(body: string, author: string): FilterResult {
  if (!author) return { ok: false, error: 'diga seu apelido', errorCode: 'autor' };
  if (!body) return { ok: false, error: 'escreva algo antes de enviar', errorCode: 'vazio' };
  const lower = body.toLowerCase();
  for (const word of BLOCKED) {
    const re = new RegExp('(^|[^a-z0-9à-ÿ])' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9à-ÿ]|$)', 'i');
    if (re.test(lower)) return { ok: false, error: 'linguagem imprópria', errorCode: 'filtro' };
  }
  if (SPAM_URL.test(body)) return { ok: false, error: 'links não são permitidos', errorCode: 'filtro' };
  if (SPAM_MAIL.test(body)) return { ok: false, error: 'e-mail não é permitido', errorCode: 'filtro' };
  if (SPAM_PHONE.test(body)) return { ok: false, error: 'telefone não é permitido', errorCode: 'filtro' };
  return { ok: true };
}

/* ---------- rate limit ---------- */
export interface RateResult { ok: boolean; error?: string; errorCode?: string; retryMin?: number; }

export function rateCheck(
  who: string, ip: string, action: 'comment' | 'forum_topic' | 'forum_reply' | 'forum_report' = 'comment'
): RateResult {
  const forumPrefix = action === 'comment' ? '' : 'MAPHRA_FORUM_' + action.replace('forum_', '').toUpperCase();
  const envNumber = (name: string, fallback: number, min: number, max: number): number => {
    const parsed = Number(process.env[name]);
    return Number.isFinite(parsed) && parsed >= min ? Math.min(max, Math.floor(parsed)) : fallback;
  };
  const windowMs = action === 'comment'
    ? RATE_WINDOW_MS
    : envNumber(forumPrefix + '_RATE_WINDOW_MS', action === 'forum_topic' ? 300000 : action === 'forum_reply' ? 60000 : 3600000, 1000, 86400000);
  const max = action === 'comment'
    ? RATE_MAX
    : envNumber(forumPrefix + '_RATE_MAX', action === 'forum_topic' ? 3 : 5, 1, 100);
  const dayMax = action === 'comment' ? RATE_DAY_MAX : envNumber('MAPHRA_FORUM_DAILY_ACTION_MAX', 20, 1, 200);
  const now = Date.now();
  const windowIso = new Date(now - windowMs).toISOString();
  const dayIso = new Date(now - RATE_DAY_MS).toISOString();
  const inWindow = dbC.prepare(
    'SELECT COUNT(*) AS n FROM comment_rate WHERE action = ? AND (who = ? OR ip = ?) AND ts >= ?'
  ).get(action, who, ip, windowIso) as { n: number };
  if (inWindow.n >= max) {
    return { ok: false, error: 'limite temporario atingido; tente novamente mais tarde.', errorCode: 'rate', retryMin: Math.max(1, Math.ceil(windowMs / 60000)) };
  }
  const inDay = dbC.prepare(
    'SELECT COUNT(*) AS n FROM comment_rate WHERE action = ? AND (who = ? OR ip = ?) AND ts >= ?'
  ).get(action, who, ip, dayIso) as { n: number };
  if (inDay.n >= dayMax) {
    return { ok: false, error: 'limite diario atingido para esta acao.', errorCode: 'rate', retryMin: 60 };
  }
  dbC.prepare('INSERT INTO comment_rate (who, ip, ts, action) VALUES (?, ?, ?, ?)').run(who, ip, nowISO(), action);
  return { ok: true };
}

export function ratePurge(): void {
  dbC.prepare('DELETE FROM comment_rate WHERE ts < ?').run(new Date(Date.now() - RATE_DAY_MS * 2).toISOString());
}

/* ---------- leituras ---------- */
const stmtHeartCount = dbC.prepare('SELECT COUNT(*) AS n FROM hearts WHERE scope = ? AND target_id = ?');
const stmtHeartMine = dbC.prepare('SELECT 1 AS x FROM hearts WHERE who = ? AND scope = ? AND target_id = ?');
const stmtHeartAll = dbC.prepare('SELECT target_id, COUNT(*) AS n FROM hearts WHERE scope = ? GROUP BY target_id');
const stmtCommentCount = dbC.prepare(
  'SELECT COUNT(*) AS n FROM comments WHERE scope = ? AND target_id = ? AND deleted_at IS NULL'
);
const stmtCommentAll = dbC.prepare(
  'SELECT target_id, COUNT(*) AS n FROM comments WHERE scope = ? AND deleted_at IS NULL GROUP BY target_id'
);
const stmtComments = dbC.prepare(
  `SELECT id, scope, target_id, author, body, visitor_id, user_id, created_at, deleted_at FROM comments
   WHERE scope = ? AND target_id = ? AND deleted_at IS NULL ORDER BY created_at DESC LIMIT ?`
);

export function heartCount(scope: Scope, target: string): number {
  return (stmtHeartCount.get(scope, target) as { n: number }).n;
}

export function heartMine(who: string, scope: Scope, target: string): boolean {
  if (!who) return false;
  return Boolean(stmtHeartMine.get(who, scope, target));
}

export function commentCount(scope: Scope, target: string): number {
  return (stmtCommentCount.get(scope, target) as { n: number }).n;
}

/** Contagens em lote: uma request devolve os contadores de N alvos. */
export function countsFor(scope: Scope, targets: string[], who = ''): CommunityCounts {
  const hearts: Record<string, number> = {}, comments: Record<string, number> = {}, ratings: Record<string, RatingSummary> = {};
  const h = stmtHeartAll.all(scope) as Array<{ target_id: string; n: number }>;
  const c = stmtCommentAll.all(scope) as Array<{ target_id: string; n: number }>;
  const r = stmtRateAll.all(scope) as Array<{ target_id: string; avg: number; count: number }>;
  const mine = who ? stmtRateMineAll.all(who, scope) as Array<{ target_id: string; rating: number }> : [];
  const hm = new Map(h.map((x) => [x.target_id, x.n])), cm = new Map(c.map((x) => [x.target_id, x.n]));
  const rm = new Map(r.map((x) => [x.target_id, { avg: Number(x.avg || 0), count: Number(x.count || 0) }]));
  const mm = new Map(mine.map((x) => [x.target_id, x.rating]));
  for (const target of targets) {
    hearts[target] = hm.get(target) || 0; comments[target] = cm.get(target) || 0;
    const summary = rm.get(target); ratings[target] = { avg: summary?.avg || 0, count: summary?.count || 0, mine: mm.get(target) || 0 };
  }
  return { hearts, comments, ratings };
}

export function reactionCreatorRankings(reactions: Array<{ id: string; channel?: string; channelId?: string | null; avatar?: string | null }>) {
  const valid = reactions.filter((r) => r.id && (r.channelId || r.channel));
  if (!valid.length) return [];
  const ids = [...new Set(valid.map((r) => r.id))], marks = ids.map(() => '?').join(',');
  const rows = dbC.prepare(`SELECT target_id, AVG(rating) AS avg, COUNT(*) AS count FROM ratings
    WHERE scope = 'reaction' AND target_id IN (${marks}) GROUP BY target_id`).all(...ids) as Array<{target_id:string;avg:number;count:number}>;
  const ratings = new Map(rows.map((r) => [r.target_id, r]));
  const creators = new Map<string,{channel:string;channelId:string|null;avatar:string|null;ratingSum:number;ratingCount:number;reactionCount:number}>();
  for (const reaction of valid) {
    const key = reaction.channelId || reaction.channel!.trim().toLowerCase();
    let creator = creators.get(key);
    if (!creator) { creator = { channel:reaction.channel || 'Criador', channelId:reaction.channelId || null, avatar:reaction.avatar || null, ratingSum:0, ratingCount:0, reactionCount:0 }; creators.set(key,creator); }
    creator.reactionCount += 1;
    const row = ratings.get(reaction.id);
    if (row) { creator.ratingSum += row.avg * row.count; creator.ratingCount += row.count; }
  }
  return [...creators.values()].filter((x) => x.ratingCount).map((x) => ({...x,avg:x.ratingSum/x.ratingCount}))
    .sort((a,b) => b.avg-a.avg || b.ratingCount-a.ratingCount || a.channel.localeCompare(b.channel)).slice(0,10)
    .map(({ratingSum,...x},i) => ({...x,position:i+1,avg:Math.round(x.avg*100)/100}));
}

export function listComments(scope: Scope, target: string, limit = 50): CommunityComment[] {
  return stmtComments.all(scope, target, Math.max(1, Math.min(100, limit))) as CommunityComment[];
}

export function commentsFor(scope: Scope, target: string, who: string, limit = 50): {
  comments: { count: number; items: CommunityComment[] };
  hearts: { count: number; mine: boolean };
  rating: RatingSummary;
} {
  return {
    comments: {
      count: commentCount(scope, target),
      items: listComments(scope, target, limit)
    },
    hearts: { count: heartCount(scope, target), mine: heartMine(who, scope, target) },
    rating: ratingSummary(scope, target, who)
  };
}

/* ---------- escritas ---------- */
const stmtHeartAdd = dbC.prepare(
  'INSERT INTO hearts (who, scope, target_id, created_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING'
);
const stmtHeartDel = dbC.prepare('DELETE FROM hearts WHERE who = ? AND scope = ? AND target_id = ?');
const stmtCommentIns = dbC.prepare(
  `INSERT INTO comments (scope, target_id, author, body, visitor_id, user_id, created_at)
   VALUES (?, ?, ?, ?, ?, ?, ?)`
);

export function toggleHeart(
  who: string, scope: Scope, target: string, on?: boolean
): { count: number; mine: boolean } {
  if (!who) return { count: heartCount(scope, target), mine: false };
  const has = heartMine(who, scope, target);
  const want = typeof on === 'boolean' ? on : !has;
  if (want && !has) stmtHeartAdd.run(who, scope, target, nowISO());
  if (!want && has) stmtHeartDel.run(who, scope, target);
  return { count: heartCount(scope, target), mine: want };
}

/* ---------- avaliacoes (1..5 estrelas) ---------- */
const stmtRateUpsert = dbC.prepare(
  `INSERT INTO ratings (who, scope, target_id, rating, updated_at) VALUES (?, ?, ?, ?, ?)
   ON CONFLICT(who, scope, target_id) DO UPDATE SET rating = excluded.rating, updated_at = excluded.updated_at`
);
const stmtRateSummary = dbC.prepare(
  'SELECT ROUND(AVG(rating), 2) AS avg, COUNT(*) AS count FROM ratings WHERE scope = ? AND target_id = ?'
);
const stmtRateMine = dbC.prepare('SELECT rating FROM ratings WHERE who = ? AND scope = ? AND target_id = ?');
const stmtRateAll = dbC.prepare(
  'SELECT target_id, ROUND(AVG(rating), 2) AS avg, COUNT(*) AS count FROM ratings WHERE scope = ? GROUP BY target_id'
);
const stmtRateMineAll = dbC.prepare('SELECT target_id, rating FROM ratings WHERE who = ? AND scope = ?');
const stmtHeartMineAll = dbC.prepare('SELECT target_id FROM hearts WHERE who = ? AND scope = ?');

export function ratingSummary(scope: Scope, target: string, who: string): RatingSummary {
  const row = stmtRateSummary.get(scope, target) as { avg: number | null; count: number };
  const mineRow = who ? (stmtRateMine.get(who, scope, target) as { rating: number } | undefined) : undefined;
  return {
    avg: Number(row?.avg || 0),
    count: Number(row?.count || 0),
    mine: Number(mineRow?.rating || 0)
  };
}

export function setRating(who: string, scope: Scope, target: string, rating: number): RatingSummary {
  const r = Math.max(1, Math.min(5, Math.round(rating)));
  if (who) stmtRateUpsert.run(who, scope, target, r, nowISO());
  return ratingSummary(scope, target, who);
}

export function galleryStateFor(
  targets: string[],
  who: string
): {
  hearts: Record<string, { count: number; mine: boolean }>;
  ratings: Record<string, RatingSummary>;
} {
  const hearts: Record<string, { count: number; mine: boolean }> = {};
  const ratings: Record<string, RatingSummary> = {};
  const hCounts = new Map(
    (stmtHeartAll.all('gallery') as Array<{ target_id: string; n: number }>).map((r) => [r.target_id, r.n])
  );
  const hMine = new Set(
    who ? (stmtHeartMineAll.all(who, 'gallery') as Array<{ target_id: string }>).map((r) => r.target_id) : []
  );
  const rCounts = new Map(
    (stmtRateAll.all('gallery') as Array<{ target_id: string; avg: number; count: number }>)
      .map((r) => [r.target_id, { avg: Number(r.avg || 0), count: Number(r.count || 0) }])
  );
  const rMine = new Map(
    who ? (stmtRateMineAll.all(who, 'gallery') as Array<{ target_id: string; rating: number }>)
      .map((r) => [r.target_id, Number(r.rating || 0)]) : []
  );
  for (const t of targets) {
    hearts[t] = { count: hCounts.get(t) || 0, mine: hMine.has(t) };
    const r = rCounts.get(t);
    ratings[t] = { avg: r ? r.avg : 0, count: r ? r.count : 0, mine: rMine.get(t) || 0 };
  }
  return { hearts, ratings };
}

export function addComment(
  scope: Scope, target: string, author: string, body: string,
  visitorId: string | null, userId: string | null
): CommunityComment {
  const info = stmtCommentIns.run(
    scope, target, author, body,
    visitorId || null, userId || null, nowISO()
  );
  return {
    id: Number(info.lastInsertRowid),
    scope, target_id: target, author, body,
    visitor_id: visitorId || null, user_id: userId || null,
    created_at: nowISO(), deleted_at: null
  };
}

/* ---------- admin ---------- */
const stmtAdminList = dbC.prepare(
  `SELECT id, scope, target_id, author, body, visitor_id, user_id, created_at, deleted_at
   FROM comments ORDER BY id DESC LIMIT ?`
);
const stmtAdminByTarget = dbC.prepare(
  `SELECT id, scope, target_id, author, body, visitor_id, user_id, created_at, deleted_at
   FROM comments WHERE scope = ? AND target_id = ? ORDER BY id DESC LIMIT ?`
);
const stmtSoftDelete = dbC.prepare('UPDATE comments SET deleted_at = ? WHERE id = ? AND deleted_at IS NULL');
const stmtRestore = dbC.prepare('UPDATE comments SET deleted_at = NULL WHERE id = ? AND deleted_at IS NOT NULL');

export function adminListComments(opts: { scope?: Scope | null; target?: string | null; limit?: number }): CommunityComment[] {
  const limit = Math.max(1, Math.min(200, opts.limit || 50));
  if (opts.scope && opts.target) return stmtAdminByTarget.all(opts.scope, opts.target, limit) as CommunityComment[];
  return stmtAdminList.all(limit) as CommunityComment[];
}

export function adminModerate(id: number, action: 'delete' | 'restore'): boolean {
  const ts = nowISO();
  if (action === 'delete') return stmtSoftDelete.run(ts, id).changes > 0;
  return stmtRestore.run(id).changes > 0;
}

export function communitySummary(): {
  comments: number; deleted: number; hearts: number; targets: number; last24h: number;
} {
  const one = (sql: string): number => (dbC.prepare(sql).get() as { n: number }).n;
  return {
    comments: one('SELECT COUNT(*) AS n FROM comments WHERE deleted_at IS NULL'),
    deleted: one('SELECT COUNT(*) AS n FROM comments WHERE deleted_at IS NOT NULL'),
    hearts: one('SELECT COUNT(*) AS n FROM hearts'),
    targets: one('SELECT COUNT(DISTINCT target_id) AS n FROM hearts'),
    last24h: one("SELECT COUNT(*) AS n FROM comments WHERE created_at >= datetime('now','-1 day')")
  };
}
