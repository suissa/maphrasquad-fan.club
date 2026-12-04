/**
 * Forum persistence and domain rules.
 * The forum database is isolated from community.db and interactions.db.
 */
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { DATA_DIR, nowISO } from './db.js';

type Sqlite = InstanceType<typeof Database>;
export type ForumSort = 'newest' | 'oldest' | 'popular' | 'active';
export interface TopicInput { categoryId?: unknown; title?: unknown; body?: unknown }
export interface TopicAuthor { id: string; name: string; nick: string | null }
export type ForumReportReason = 'spam' | 'harassment' | 'hate' | 'copyright' | 'personal_data' | 'other';
export type ForumModerationAction = 'hide' | 'restore' | 'remove' | 'dismiss';
export interface TopicListOptions {
  category?: string | null; q?: string | null; sort?: string | null;
  page?: number; limit?: number; includeHidden?: boolean; viewerId?: string | null;
}

export class ForumError extends Error {
  status: number;
  constructor(status: number, message: string) { super(message); this.name = 'ForumError'; this.status = status; }
}
function cleanTitle(value: unknown): string {
  return String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
}
function cleanBody(value: unknown): string {
  return String(value ?? '').replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .split('\n').map((line) => line.trim()).join('\n').trim();
}
function mapTopic(row: Record<string, unknown> | undefined): Record<string, unknown> | null {
  if (!row) return null;
  return {
    id: row.id, category: { id: row.category_id, name: row.category_name, slug: row.category_slug },
    title: row.title, body: row.body, author: { id: row.author_id, name: row.author_name, nick: row.author_nick },
    status: row.status, replyCount: row.reply_count, voteCount: row.vote_count, score: row.vote_score ?? 0,
    myVote: row.my_vote ?? 0, createdAt: row.created_at, updatedAt: row.updated_at
  };
}
function assertSafeContent(value: string, maxLinks = 2): void {
  if (/<\s*\/?\s*(script|iframe|object|embed|style)\b/i.test(value) || /javascript\s*:/i.test(value) || /data\s*:\s*text\/html/i.test(value)) {
    throw new ForumError(400, 'conteudo contem markup ou protocolo nao permitido');
  }
  const links = value.match(/(?:https?:\/\/|www\.)/gi) || [];
  if (links.length > maxLinks) throw new ForumError(400, 'limite de links por publicacao excedido');
}
function mapReply(row: Record<string, unknown>): Record<string, unknown> {
  const deleted = row.status === 'deleted';
  return {
    id: row.id, topicId: row.topic_id, parentId: row.parent_id, depth: row.depth,
    body: deleted ? '[resposta removida]' : row.body,
    author: { id: row.author_id, name: row.author_name, nick: row.author_nick },
    status: row.status, voteCount: row.vote_count, score: row.vote_score ?? 0, myVote: row.my_vote ?? 0,
    createdAt: row.created_at, updatedAt: row.updated_at
  };
}

export function createForumStore(db: Sqlite) {
  db.pragma('foreign_keys = ON');
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS forum_categories (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS forum_topics (
      id TEXT PRIMARY KEY, category_id TEXT NOT NULL REFERENCES forum_categories(id),
      title TEXT NOT NULL CHECK(length(title) BETWEEN 5 AND 120),
      body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 12000),
      author_id TEXT NOT NULL, author_name TEXT NOT NULL, author_nick TEXT,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'hidden', 'deleted')),
      reply_count INTEGER NOT NULL DEFAULT 0 CHECK(reply_count >= 0),
      vote_count INTEGER NOT NULL DEFAULT 0 CHECK(vote_count >= 0),
      vote_score INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL, updated_at TEXT, deleted_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_forum_topics_feed ON forum_topics(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_topics_category ON forum_topics(category_id, status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_topics_author ON forum_topics(author_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS forum_replies (
      id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES forum_topics(id),
      parent_id TEXT REFERENCES forum_replies(id), depth INTEGER NOT NULL CHECK(depth BETWEEN 0 AND 4),
      body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 12000),
      author_id TEXT NOT NULL, author_name TEXT NOT NULL, author_nick TEXT,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'hidden', 'deleted')),
      vote_count INTEGER NOT NULL DEFAULT 0 CHECK(vote_count >= 0), vote_score INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL, updated_at TEXT, deleted_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_forum_replies_topic ON forum_replies(topic_id, created_at, id);
    CREATE INDEX IF NOT EXISTS idx_forum_replies_parent ON forum_replies(parent_id, created_at, id);
    CREATE INDEX IF NOT EXISTS idx_forum_replies_author ON forum_replies(author_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS forum_votes (
      id TEXT PRIMARY KEY, target_type TEXT NOT NULL CHECK(target_type IN ('topic', 'reply')),
      target_id TEXT NOT NULL, user_id TEXT NOT NULL, value INTEGER NOT NULL CHECK(value IN (-1, 1)),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
      UNIQUE(target_type, target_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_forum_votes_target ON forum_votes(target_type, target_id);
    CREATE INDEX IF NOT EXISTS idx_forum_votes_user ON forum_votes(user_id, target_type);
    CREATE TABLE IF NOT EXISTS forum_reports (
      id TEXT PRIMARY KEY,
      target_type TEXT NOT NULL CHECK(target_type IN ('topic', 'reply')),
      target_id TEXT NOT NULL,
      reporter_id TEXT NOT NULL,
      reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','hate','copyright','personal_data','other')),
      details TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','resolved','dismissed')),
      reviewed_by TEXT,
      reviewed_at TEXT,
      resolution_note TEXT,
      created_at TEXT NOT NULL,
      UNIQUE(target_type, target_id, reporter_id)
    );
    CREATE INDEX IF NOT EXISTS idx_forum_reports_queue ON forum_reports(status, created_at);
    CREATE TABLE IF NOT EXISTS forum_moderation_events (
      id TEXT PRIMARY KEY,
      target_type TEXT NOT NULL CHECK(target_type IN ('topic', 'reply')),
      target_id TEXT NOT NULL,
      report_id TEXT,
      action TEXT NOT NULL CHECK(action IN ('hide','restore','remove','dismiss')),
      moderator_id TEXT NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_forum_moderation_target
      ON forum_moderation_events(target_type, target_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS forum_rate_limits (
      id TEXT PRIMARY KEY,
      action TEXT NOT NULL,
      who TEXT NOT NULL,
      ip TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_forum_rate_identity
      ON forum_rate_limits(action, who, created_at);
    CREATE INDEX IF NOT EXISTS idx_forum_rate_ip
      ON forum_rate_limits(action, ip, created_at);
    CREATE TRIGGER IF NOT EXISTS forum_moderation_events_no_update
      BEFORE UPDATE ON forum_moderation_events BEGIN
        SELECT RAISE(ABORT, 'forum moderation history is append-only');
      END;
    CREATE TRIGGER IF NOT EXISTS forum_moderation_events_no_delete
      BEFORE DELETE ON forum_moderation_events BEGIN
        SELECT RAISE(ABORT, 'forum moderation history is append-only');
      END;
  `);
  // Backward-compatible migration for databases created before score tracking.
  const topicColumns = db.prepare('PRAGMA table_info(forum_topics)').all() as Array<{ name: string }>;
  if (!topicColumns.some((column) => column.name === 'vote_score')) {
    db.exec('ALTER TABLE forum_topics ADD COLUMN vote_score INTEGER NOT NULL DEFAULT 0');
  }
  const seed = db.prepare(`
    INSERT OR IGNORE INTO forum_categories (id, name, description, sort_order, active, created_at)
    VALUES (?, ?, ?, ?, 1, ?)
  `);
  const seededAt = nowISO();
  [
    ['general', 'Geral', 'Conversas sobre a MAPHRA e a comunidade', 10],
    ['music', 'Música e covers', 'Lançamentos, covers, performances e referências musicais', 20],
    ['lyrics', 'Letras e significados', 'Interpretações, temas e histórias por trás das músicas', 30],
    ['fan-art', 'Fan art e criações', 'Artes, vídeos, montagens e projetos dos fãs', 40],
    ['news', 'Novidades', 'Atualizações e anúncios da comunidade', 50]
  ].forEach((row) => seed.run(...row, seededAt));

  const categoriesQuery = db.prepare(`
    SELECT id, name, description, sort_order AS sortOrder
    FROM forum_categories WHERE active = 1 ORDER BY sort_order, name
  `);
  const topicSelect = `
    SELECT t.id, t.category_id, c.name AS category_name, c.id AS category_slug,
      t.title, t.body, t.author_id, t.author_name, t.author_nick, t.status,
      t.reply_count, t.vote_count, t.vote_score, t.created_at, t.updated_at,
      COALESCE((SELECT value FROM forum_votes v WHERE v.target_type='topic' AND v.target_id=t.id AND v.user_id=?), 0) AS my_vote
    FROM forum_topics t JOIN forum_categories c ON c.id = t.category_id
  `;
  function listCategories(): Array<Record<string, unknown>> {
    return categoriesQuery.all() as Array<Record<string, unknown>>;
  }
  function listTopics(options: TopicListOptions = {}) {
    const page = Math.min(1000000, Math.max(1, Math.floor(Number(options.page) || 1)));
    const limit = Math.min(50, Math.max(1, Math.floor(Number(options.limit) || 20)));
    const sort: ForumSort = options.sort === 'oldest' || options.sort === 'popular' || options.sort === 'active' ? options.sort : 'newest';
    const where = ["t.status = 'published'", 'c.active = 1'];
    const params: Array<string | number> = [];
    if (options.includeHidden) where[0] = "t.status IN ('published', 'hidden')";
    if (options.category) { where.push('t.category_id = ?'); params.push(String(options.category).slice(0, 40)); }
    const query = String(options.q || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);
    if (query) { where.push('(t.title LIKE ? OR t.body LIKE ?)'); params.push('%' + query + '%', '%' + query + '%'); }
    const clause = ' WHERE ' + where.join(' AND ');
    const total = (db.prepare('SELECT COUNT(*) AS n FROM forum_topics t JOIN forum_categories c ON c.id=t.category_id' + clause)
      .get(...params) as { n: number }).n;
    const order = sort === 'oldest' ? 't.created_at ASC, t.id ASC'
      : sort === 'popular' ? '(t.vote_score + t.reply_count) DESC, t.vote_count DESC, t.created_at DESC, t.id DESC'
      : sort === 'active' ? 'COALESCE(t.updated_at, t.created_at) DESC, t.created_at DESC, t.id DESC'
      : 't.created_at DESC, t.id DESC';
    const rows = db.prepare(topicSelect + clause + ' ORDER BY ' + order + ' LIMIT ? OFFSET ?')
      .all(options.viewerId || '', ...params, limit, (page - 1) * limit) as Array<Record<string, unknown>>;
    return { topics: rows.map((row) => mapTopic(row) as Record<string, unknown>), page, limit, total, pages: Math.ceil(total / limit) };
  }
  function getTopic(id: string, includeHidden = false, viewerId: string | null = null) {
    const row = db.prepare(topicSelect + ' WHERE t.id = ? AND ' +
      (includeHidden ? "t.status IN ('published', 'hidden')" : "t.status = 'published'"))
      .get(viewerId || '', id) as Record<string, unknown> | undefined;
    return mapTopic(row);
  }
  function createTopic(input: TopicInput, author: TopicAuthor) {
    const categoryId = String(input.categoryId ?? '').trim().slice(0, 40);
    const title = cleanTitle(input.title); const body = cleanBody(input.body);
    if (!categoryId) throw new ForumError(400, 'categoria obrigatoria');
    if (title.length < 5 || title.length > 120) throw new ForumError(400, 'titulo deve ter entre 5 e 120 caracteres');
    if (!body || body.length > 12000) throw new ForumError(400, 'texto deve ter entre 1 e 12000 caracteres');
    assertSafeContent(title, 0);
    assertSafeContent(body, 2);
    if (!db.prepare('SELECT 1 FROM forum_categories WHERE id = ? AND active = 1').get(categoryId)) throw new ForumError(400, 'categoria invalida');
    const id = randomUUID(); const createdAt = nowISO();
    db.prepare(`INSERT INTO forum_topics (id, category_id, title, body, author_id, author_name, author_nick, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(id, categoryId, title, body, author.id,
      cleanTitle(author.name).slice(0, 80) || 'Fã', author.nick ? String(author.nick).slice(0, 32) : null, createdAt);
    return getTopic(id, false, author.id);
  }
  function updateTopic(id: string, actorId: string, isAdmin: boolean, input: TopicInput) {
    const existing = db.prepare("SELECT author_id FROM forum_topics WHERE id = ? AND status = 'published'").get(id) as { author_id: string } | undefined;
    if (!existing) throw new ForumError(404, 'discussao nao encontrada');
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para editar esta discussao');
    const fields: string[] = []; const values: string[] = [];
    if (input.title !== undefined) { const title = cleanTitle(input.title); if (title.length < 5 || title.length > 120) throw new ForumError(400, 'titulo deve ter entre 5 e 120 caracteres'); assertSafeContent(title, 0); fields.push('title = ?'); values.push(title); }
    if (input.body !== undefined) { const body = cleanBody(input.body); if (!body || body.length > 12000) throw new ForumError(400, 'texto deve ter entre 1 e 12000 caracteres'); assertSafeContent(body, 2); fields.push('body = ?'); values.push(body); }
    if (input.categoryId !== undefined) { const categoryId = String(input.categoryId ?? '').trim(); if (!db.prepare('SELECT 1 FROM forum_categories WHERE id = ? AND active = 1').get(categoryId)) throw new ForumError(400, 'categoria invalida'); fields.push('category_id = ?'); values.push(categoryId); }
    if (fields.length) { fields.push('updated_at = ?'); values.push(nowISO(), id); db.prepare('UPDATE forum_topics SET ' + fields.join(', ') + ' WHERE id = ?').run(...values); }
    return getTopic(id, isAdmin, actorId);
  }
  function deleteTopic(id: string, actorId: string, isAdmin: boolean) {
    const existing = db.prepare("SELECT author_id FROM forum_topics WHERE id = ? AND status = 'published'").get(id) as { author_id: string } | undefined;
    if (!existing) return false;
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para excluir esta discussao');
    db.prepare("UPDATE forum_topics SET status = 'deleted', deleted_at = ?, updated_at = ? WHERE id = ?").run(nowISO(), nowISO(), id);
    return true;
  }

  const createReplyTx = db.transaction((topicId: string, parentId: string | null, body: string, author: TopicAuthor) => {
    const topic = db.prepare("SELECT id FROM forum_topics WHERE id=? AND status='published'").get(topicId);
    if (!topic) throw new ForumError(404, 'discussao nao encontrada');
    let depth = 0;
    if (parentId) {
      const parent = db.prepare("SELECT id, topic_id, depth, status FROM forum_replies WHERE id=?").get(parentId) as
        { id: string; topic_id: string; depth: number; status: string } | undefined;
      if (!parent || parent.topic_id !== topicId || parent.status !== 'published') throw new ForumError(400, 'resposta-pai invalida');
      depth = parent.depth + 1;
      if (depth > 4) throw new ForumError(400, 'profundidade maxima de respostas: 5 niveis');
    }
    const id = randomUUID(); const createdAt = nowISO();
    db.prepare(`INSERT INTO forum_replies
      (id, topic_id, parent_id, depth, body, author_id, author_name, author_nick, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, topicId, parentId, depth, body, author.id,
      cleanTitle(author.name).slice(0, 80) || 'Fã', author.nick ? String(author.nick).slice(0, 32) : null, createdAt);
    db.prepare('UPDATE forum_topics SET reply_count=reply_count+1, updated_at=? WHERE id=?').run(createdAt, topicId);
    return id;
  });
  function createReply(topicId: string, parentId: unknown, bodyValue: unknown, author: TopicAuthor) {
    const body = cleanBody(bodyValue);
    if (!body || body.length > 12000) throw new ForumError(400, 'resposta deve ter entre 1 e 12000 caracteres');
    assertSafeContent(body, 2);
    const id = createReplyTx(topicId, parentId ? String(parentId) : null, body, author);
    const find = (items: Array<Record<string, any>>): Record<string, any> | null => {
      for (const item of items) { if (item.id === id) return item; const nested = find(item.replies || []); if (nested) return nested; }
      return null;
    };
    return find(getReplies(topicId, { viewerId: author.id }));
  }
  function getReplies(topicId: string, options: { includeHidden?: boolean; viewerId?: string | null } = {}) {
    const topicStatus = options.includeHidden ? "status IN ('published','hidden')" : "status = 'published'";
    const topic = db.prepare("SELECT id FROM forum_topics WHERE id=? AND " + topicStatus).get(topicId);
    if (!topic) throw new ForumError(404, 'discussao nao encontrada');
    const rows = db.prepare(`
      SELECT r.*, COALESCE((SELECT value FROM forum_votes v WHERE v.target_type='reply' AND v.target_id=r.id AND v.user_id=?),0) AS my_vote
      FROM forum_replies r WHERE r.topic_id=? AND
        (r.status='published' OR r.status='deleted' ${options.includeHidden ? "OR r.status='hidden'" : ''})
      ORDER BY r.created_at ASC, r.id ASC
    `).all(options.viewerId || '', topicId) as Array<Record<string, unknown>>;
    const nodes = new Map<string, Record<string, unknown> & { replies: unknown[] }>();
    for (const row of rows) nodes.set(String(row.id), { ...mapReply(row), replies: [] });
    const roots: Array<Record<string, unknown>> = [];
    for (const row of rows) {
      const node = nodes.get(String(row.id))!;
      const parentId = row.parent_id ? String(row.parent_id) : null;
      const parent = parentId ? nodes.get(parentId) : null;
      if (parent) parent.replies.push(node); else if (!parentId) roots.push(node);
    }
    return roots;
  }
  function updateReply(id: string, actorId: string, isAdmin: boolean, bodyValue: unknown) {
    const body = cleanBody(bodyValue);
    if (!body || body.length > 12000) throw new ForumError(400, 'resposta deve ter entre 1 e 12000 caracteres');
    assertSafeContent(body, 2);
    const existing = db.prepare("SELECT author_id FROM forum_replies WHERE id=? AND status='published'").get(id) as { author_id: string } | undefined;
    if (!existing) throw new ForumError(404, 'resposta nao encontrada');
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para editar esta resposta');
    db.prepare('UPDATE forum_replies SET body=?, updated_at=? WHERE id=?').run(body, nowISO(), id);
    return db.prepare("SELECT topic_id FROM forum_replies WHERE id=?").get(id) as { topic_id: string };
  }
  const deleteReplyTx = db.transaction((id: string) => {
    const existing = db.prepare("SELECT topic_id FROM forum_replies WHERE id=? AND status='published'").get(id) as { topic_id: string } | undefined;
    if (!existing) return null;
    db.prepare("UPDATE forum_replies SET status='deleted', body='[resposta removida]', deleted_at=?, updated_at=? WHERE id=?").run(nowISO(), nowISO(), id);
    db.prepare('UPDATE forum_topics SET reply_count=MAX(0, reply_count-1), updated_at=? WHERE id=?').run(nowISO(), existing.topic_id);
    return existing.topic_id;
  });
  function deleteReply(id: string, actorId: string, isAdmin: boolean) {
    const existing = db.prepare("SELECT author_id FROM forum_replies WHERE id=? AND status='published'").get(id) as { author_id: string } | undefined;
    if (!existing) return false;
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para excluir esta resposta');
    return Boolean(deleteReplyTx(id));
  }
  const setVoteTx = db.transaction((targetType: 'topic' | 'reply', targetId: string, userId: string, value: number) => {
    const table = targetType === 'topic' ? 'forum_topics' : 'forum_replies';
    const target = db.prepare(`SELECT id FROM ${table} WHERE id=? AND status='published'`).get(targetId);
    if (!target) throw new ForumError(404, 'alvo de voto nao encontrado');
    const old = db.prepare('SELECT value FROM forum_votes WHERE target_type=? AND target_id=? AND user_id=?')
      .get(targetType, targetId, userId) as { value: number } | undefined;
    const next = value === 0 ? null : value;
    if (next === null) {
      if (old) db.prepare('DELETE FROM forum_votes WHERE target_type=? AND target_id=? AND user_id=?').run(targetType, targetId, userId);
    } else {
      db.prepare(`INSERT INTO forum_votes (id,target_type,target_id,user_id,value,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?) ON CONFLICT(target_type,target_id,user_id)
        DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at`)
        .run(randomUUID(), targetType, targetId, userId, next, nowISO(), nowISO());
    }
    const delta = (next || 0) - (old?.value || 0);
    const countDelta = (next === null ? 0 : 1) - (old ? 1 : 0);
    db.prepare(`UPDATE ${table} SET vote_score=vote_score+?, vote_count=MAX(0,vote_count+?) WHERE id=?`)
      .run(delta, countDelta, targetId);
    const row = db.prepare(`SELECT vote_count, vote_score FROM ${table} WHERE id=?`).get(targetId) as { vote_count: number; vote_score: number };
    return { voteCount: row.vote_count, score: row.vote_score, myVote: next || 0 };
  });
  function setVote(targetTypeValue: unknown, targetIdValue: unknown, userId: string, valueValue: unknown) {
    const targetType = targetTypeValue === 'topic' || targetTypeValue === 'reply' ? targetTypeValue : null;
    const targetId = String(targetIdValue ?? '').trim();
    const value = Number(valueValue);
    if (!targetType || !targetId || ![-1, 0, 1].includes(value)) throw new ForumError(400, 'tipo, alvo ou voto invalido');
    return setVoteTx(targetType, targetId, userId, value);
  }

  function consumeRateLimit(actionValue: unknown, whoValue: unknown, ipValue: unknown): void {
    const action = actionValue === 'topic' || actionValue === 'reply' || actionValue === 'report' ? actionValue : null;
    if (!action) throw new ForumError(400, 'acao de rate limit invalida');
    const prefix = 'MAPHRA_FORUM_' + action.toUpperCase();
    const windowMs = Math.max(1000, Math.min(86400000, Number(process.env[prefix + '_RATE_WINDOW_MS']) || (action === 'topic' ? 300000 : action === 'reply' ? 60000 : 3600000)));
    const max = Math.max(1, Math.min(100, Number(process.env[prefix + '_RATE_MAX']) || (action === 'topic' ? 3 : action === 'reply' ? 5 : 5)));
    const dailyMax = Math.max(1, Math.min(200, Number(process.env.MAPHRA_FORUM_DAILY_ACTION_MAX) || 20));
    const who = String(whoValue || 'anonymous').slice(0, 120);
    const ip = String(ipValue || 'unknown').slice(0, 120);
    const now = Date.now();
    const windowStart = new Date(now - windowMs).toISOString();
    const dayStart = new Date(now - 86400000).toISOString();
    const inWindow = db.prepare('SELECT COUNT(*) AS n FROM forum_rate_limits WHERE action=? AND (who=? OR ip=?) AND created_at>=?')
      .get(action, who, ip, windowStart) as { n: number };
    if (inWindow.n >= max) throw new ForumError(429, 'limite temporario atingido; tente novamente mais tarde');
    const inDay = db.prepare('SELECT COUNT(*) AS n FROM forum_rate_limits WHERE action=? AND (who=? OR ip=?) AND created_at>=?')
      .get(action, who, ip, dayStart) as { n: number };
    if (inDay.n >= dailyMax) throw new ForumError(429, 'limite diario atingido para esta acao');
    db.prepare('INSERT INTO forum_rate_limits (id, action, who, ip, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(randomUUID(), action, who, ip, nowISO());
    db.prepare('DELETE FROM forum_rate_limits WHERE created_at < ?').run(new Date(now - 3 * 86400000).toISOString());
  }

  function reportContent(targetTypeValue: unknown, targetIdValue: unknown, reporterId: string, reasonValue: unknown, detailsValue: unknown) {
    const targetType = targetTypeValue === 'topic' || targetTypeValue === 'reply' ? targetTypeValue : null;
    const targetId = String(targetIdValue ?? '').trim().slice(0, 80);
    const reason = ['spam', 'harassment', 'hate', 'copyright', 'personal_data', 'other'].includes(String(reasonValue))
      ? String(reasonValue) as ForumReportReason : null;
    const details = cleanBody(detailsValue).slice(0, 1000);
    if (!targetType || !targetId || !reason) throw new ForumError(400, 'alvo ou motivo da denuncia invalido');
    const table = targetType === 'topic' ? 'forum_topics' : 'forum_replies';
    if (!db.prepare(`SELECT 1 FROM ${table} WHERE id=? AND status='published'`).get(targetId)) {
      throw new ForumError(404, 'conteudo nao encontrado');
    }
    const id = randomUUID();
    try {
      db.prepare(`
        INSERT INTO forum_reports
          (id, target_type, target_id, reporter_id, reason, details, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(id, targetType, targetId, reporterId, reason, details, nowISO());
    } catch (error) {
      if (String(error).includes('UNIQUE')) throw new ForumError(409, 'voce ja denunciou este conteudo');
      throw error;
    }
    return { id, targetType, targetId, reason, status: 'pending' as const };
  }

  function listReports(options: { status?: string | null; limit?: number } = {}) {
    const limit = Math.max(1, Math.min(100, Math.floor(Number(options.limit) || 50)));
    const status = ['pending', 'resolved', 'dismissed'].includes(String(options.status)) ? String(options.status) : 'pending';
    return db.prepare(`
      SELECT r.id, r.target_type AS targetType, r.target_id AS targetId,
        r.reporter_id AS reporterId, r.reason, r.details, r.status,
        r.reviewed_by AS reviewedBy, r.reviewed_at AS reviewedAt,
        r.resolution_note AS resolutionNote, r.created_at AS createdAt,
        CASE WHEN r.target_type='topic'
          THEN (SELECT title FROM forum_topics WHERE id=r.target_id)
          ELSE (SELECT substr(body,1,300) FROM forum_replies WHERE id=r.target_id)
        END AS targetPreview,
        CASE WHEN r.target_type='topic'
          THEN (SELECT status FROM forum_topics WHERE id=r.target_id)
          ELSE (SELECT status FROM forum_replies WHERE id=r.target_id)
        END AS targetStatus
      FROM forum_reports r WHERE r.status=?
      ORDER BY r.created_at ASC LIMIT ?
    `).all(status, limit);
  }

  const moderateReportTx = db.transaction((
    reportId: string, moderatorId: string, action: ForumModerationAction, note: string
  ) => {
    const report = db.prepare("SELECT * FROM forum_reports WHERE id=? AND (status='pending' OR (?='restore' AND status='resolved'))")
      .get(reportId, action) as {
        id: string; target_type: 'topic' | 'reply'; target_id: string;
      } | undefined;
    if (!report) throw new ForumError(404, 'denuncia pendente nao encontrada');
    const table = report.target_type === 'topic' ? 'forum_topics' : 'forum_replies';
    const target = db.prepare(`SELECT status FROM ${table} WHERE id=?`).get(report.target_id) as { status: string } | undefined;
    if (!target) throw new ForumError(404, 'conteudo denunciado nao encontrado');
    const timestamp = nowISO();
    if (action === 'hide' || action === 'restore' || action === 'remove') {
      const nextStatus = action === 'hide' ? 'hidden' : action === 'restore' ? 'published' : 'deleted';
      if (action === 'hide' && target.status !== 'published') throw new ForumError(409, 'somente conteudo publicado pode ser ocultado');
      if (action === 'restore' && target.status !== 'hidden') throw new ForumError(409, 'somente conteudo oculto pode ser restaurado');
      if (report.target_type === 'topic') {
        db.prepare(`UPDATE forum_topics SET status=?, deleted_at=?, updated_at=? WHERE id=?`)
          .run(nextStatus, nextStatus === 'deleted' ? timestamp : null, timestamp, report.target_id);
      } else {
        db.prepare(`UPDATE forum_replies SET status=?, deleted_at=?, updated_at=?, body=CASE WHEN ?='deleted' THEN '[resposta removida]' ELSE body END WHERE id=?`)
          .run(nextStatus, nextStatus === 'deleted' ? timestamp : null, timestamp, nextStatus, report.target_id);
        const wasVisible = target.status === 'published';
        const willBeVisible = nextStatus === 'published';
        if (wasVisible !== willBeVisible) {
          db.prepare('UPDATE forum_topics SET reply_count=MAX(0, reply_count+?), updated_at=? WHERE id=(SELECT topic_id FROM forum_replies WHERE id=?)')
            .run(willBeVisible ? 1 : -1, timestamp, report.target_id);
        }
      }
    }
    const reportStatus = action === 'dismiss' ? 'dismissed' : 'resolved';
    db.prepare('UPDATE forum_reports SET status=?, reviewed_by=?, reviewed_at=?, resolution_note=? WHERE id=?')
      .run(reportStatus, moderatorId, timestamp, note, reportId);
    db.prepare(`
      INSERT INTO forum_moderation_events
        (id, target_type, target_id, report_id, action, moderator_id, reason, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(randomUUID(), report.target_type, report.target_id, reportId, action, moderatorId, note, timestamp);
    return { id: reportId, targetType: report.target_type, targetId: report.target_id, action, status: reportStatus };
  });

  function moderateReport(reportIdValue: unknown, moderatorId: string, actionValue: unknown, noteValue: unknown) {
    const reportId = String(reportIdValue ?? '').trim();
    const action = ['hide', 'restore', 'remove', 'dismiss'].includes(String(actionValue))
      ? String(actionValue) as ForumModerationAction : null;
    const note = cleanBody(noteValue).slice(0, 1000);
    if (!reportId || !action) throw new ForumError(400, 'acao de moderacao invalida');
    return moderateReportTx(reportId, moderatorId, action, note);
  }

  function moderationHistory(targetTypeValue?: unknown, targetIdValue?: unknown, limitValue?: unknown) {
    const targetType = targetTypeValue === 'topic' || targetTypeValue === 'reply' ? targetTypeValue : null;
    const targetId = String(targetIdValue ?? '').trim();
    const limit = Math.max(1, Math.min(100, Math.floor(Number(limitValue) || 50)));
    if (targetType && targetId) {
      return db.prepare(`
        SELECT id, target_type AS targetType, target_id AS targetId, report_id AS reportId,
          action, moderator_id AS moderatorId, reason, created_at AS createdAt
        FROM forum_moderation_events WHERE target_type=? AND target_id=?
        ORDER BY created_at DESC LIMIT ?
      `).all(targetType, targetId, limit);
    }
    return db.prepare(`
      SELECT id, target_type AS targetType, target_id AS targetId, report_id AS reportId,
        action, moderator_id AS moderatorId, reason, created_at AS createdAt
      FROM forum_moderation_events ORDER BY created_at DESC LIMIT ?
    `).all(limit);
  }

  return { listCategories, listTopics, getTopic, createTopic, updateTopic, deleteTopic, createReply, getReplies, updateReply, deleteReply, setVote, consumeRateLimit, reportContent, listReports, moderateReport, moderationHistory };
}
export const forumDB = new Database(join(DATA_DIR, 'forum.db'));
export const forum = createForumStore(forumDB);
