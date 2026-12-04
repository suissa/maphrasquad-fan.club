/**
 * Forum persistence and domain rules.
 * The forum database is isolated from community.db and interactions.db.
 */
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { DATA_DIR, nowISO } from './db.js';

type Sqlite = InstanceType<typeof Database>;
export type ForumSort = 'newest' | 'oldest' | 'active';

export interface TopicInput {
  categoryId?: unknown;
  title?: unknown;
  body?: unknown;
}

export interface TopicAuthor {
  id: string;
  name: string;
  nick: string | null;
}

export interface TopicListOptions {
  category?: string | null;
  q?: string | null;
  sort?: string | null;
  page?: number;
  limit?: number;
  includeHidden?: boolean;
}

export class ForumError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ForumError';
    this.status = status;
  }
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
    id: row.id,
    category: { id: row.category_id, name: row.category_name, slug: row.category_slug },
    title: row.title,
    body: row.body,
    author: { id: row.author_id, name: row.author_name, nick: row.author_nick },
    status: row.status,
    replyCount: row.reply_count,
    voteCount: row.vote_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function createForumStore(db: Sqlite) {
  db.pragma('foreign_keys = ON');
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS forum_categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS forum_topics (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL REFERENCES forum_categories(id),
      title TEXT NOT NULL CHECK(length(title) BETWEEN 5 AND 120),
      body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 12000),
      author_id TEXT NOT NULL,
      author_name TEXT NOT NULL,
      author_nick TEXT,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'hidden', 'deleted')),
      reply_count INTEGER NOT NULL DEFAULT 0 CHECK(reply_count >= 0),
      vote_count INTEGER NOT NULL DEFAULT 0 CHECK(vote_count >= 0),
      created_at TEXT NOT NULL,
      updated_at TEXT,
      deleted_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_forum_topics_feed
      ON forum_topics(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_topics_category
      ON forum_topics(category_id, status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_forum_topics_author
      ON forum_topics(author_id, created_at DESC);
  `);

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
      t.reply_count, t.vote_count, t.created_at, t.updated_at
    FROM forum_topics t JOIN forum_categories c ON c.id = t.category_id
  `;

  function listCategories(): Array<Record<string, unknown>> {
    return categoriesQuery.all() as Array<Record<string, unknown>>;
  }

  function listTopics(options: TopicListOptions = {}): { topics: Array<Record<string, unknown>>; page: number; limit: number; total: number; pages: number } {
    const page = Math.max(1, Math.floor(Number(options.page) || 1));
    const limit = Math.min(50, Math.max(1, Math.floor(Number(options.limit) || 20)));
    const sort: ForumSort = options.sort === 'oldest' || options.sort === 'active' ? options.sort : 'newest';
    const where = ["t.status = 'published'", 'c.active = 1'];
    const params: Array<string | number> = [];
    if (options.includeHidden) where[0] = "t.status IN ('published', 'hidden')";
    if (options.category) {
      where.push('t.category_id = ?');
      params.push(String(options.category).slice(0, 40));
    }
    const query = String(options.q || '').trim().slice(0, 100);
    if (query) {
      where.push("(t.title LIKE ? ESCAPE '\\' OR t.body LIKE ? ESCAPE '\\')");
      const escaped = query.replace(/[\\%_]/g, '\\$&');
      params.push('%' + escaped + '%', '%' + escaped + '%');
    }
    const clause = ' WHERE ' + where.join(' AND ');
    const total = (db.prepare('SELECT COUNT(*) AS n FROM forum_topics t JOIN forum_categories c ON c.id=t.category_id' + clause)
      .get(...params) as { n: number }).n;
    const order = sort === 'oldest' ? 't.created_at ASC, t.id ASC'
      : sort === 'active' ? '(t.reply_count + t.vote_count) DESC, t.created_at DESC'
        : 't.created_at DESC, t.id DESC';
    const rows = db.prepare(topicSelect + clause + ' ORDER BY ' + order + ' LIMIT ? OFFSET ?')
      .all(...params, limit, (page - 1) * limit) as Array<Record<string, unknown>>;
    return {
      topics: rows.map((row) => mapTopic(row) as Record<string, unknown>),
      page, limit, total, pages: Math.ceil(total / limit)
    };
  }

  function getTopic(id: string, includeHidden = false): Record<string, unknown> | null {
    const row = db.prepare(topicSelect + ' WHERE t.id = ? AND ' +
      (includeHidden ? "t.status IN ('published', 'hidden')" : "t.status = 'published'"))
      .get(id) as Record<string, unknown> | undefined;
    return mapTopic(row);
  }

  function createTopic(input: TopicInput, author: TopicAuthor): Record<string, unknown> {
    const categoryId = String(input.categoryId ?? '').trim().slice(0, 40);
    const title = cleanTitle(input.title);
    const body = cleanBody(input.body);
    if (!categoryId) throw new ForumError(400, 'categoria obrigatoria');
    if (title.length < 5 || title.length > 120) throw new ForumError(400, 'titulo deve ter entre 5 e 120 caracteres');
    if (!body || body.length > 12000) throw new ForumError(400, 'texto deve ter entre 1 e 12000 caracteres');
    if (!db.prepare('SELECT 1 FROM forum_categories WHERE id = ? AND active = 1').get(categoryId)) {
      throw new ForumError(400, 'categoria invalida');
    }
    const id = randomUUID();
    const createdAt = nowISO();
    db.prepare(`
      INSERT INTO forum_topics
        (id, category_id, title, body, author_id, author_name, author_nick, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, categoryId, title, body, author.id, cleanTitle(author.name).slice(0, 80) || 'Fã',
      author.nick ? String(author.nick).slice(0, 32) : null, createdAt);
    return getTopic(id) as Record<string, unknown>;
  }

  function updateTopic(id: string, actorId: string, isAdmin: boolean, input: TopicInput): Record<string, unknown> {
    const existing = db.prepare("SELECT author_id FROM forum_topics WHERE id = ? AND status = 'published'")
      .get(id) as { author_id: string } | undefined;
    if (!existing) throw new ForumError(404, 'discussao nao encontrada');
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para editar esta discussao');
    const fields: string[] = [];
    const values: Array<string> = [];
    if (input.title !== undefined) {
      const title = cleanTitle(input.title);
      if (title.length < 5 || title.length > 120) throw new ForumError(400, 'titulo deve ter entre 5 e 120 caracteres');
      fields.push('title = ?'); values.push(title);
    }
    if (input.body !== undefined) {
      const body = cleanBody(input.body);
      if (!body || body.length > 12000) throw new ForumError(400, 'texto deve ter entre 1 e 12000 caracteres');
      fields.push('body = ?'); values.push(body);
    }
    if (input.categoryId !== undefined) {
      const categoryId = String(input.categoryId ?? '').trim();
      if (!db.prepare('SELECT 1 FROM forum_categories WHERE id = ? AND active = 1').get(categoryId)) {
        throw new ForumError(400, 'categoria invalida');
      }
      fields.push('category_id = ?'); values.push(categoryId);
    }
    if (fields.length) {
      fields.push('updated_at = ?'); values.push(nowISO(), id);
      db.prepare('UPDATE forum_topics SET ' + fields.join(', ') + ' WHERE id = ?').run(...values);
    }
    return getTopic(id, isAdmin) as Record<string, unknown>;
  }

  function deleteTopic(id: string, actorId: string, isAdmin: boolean): boolean {
    const existing = db.prepare("SELECT author_id FROM forum_topics WHERE id = ? AND status = 'published'")
      .get(id) as { author_id: string } | undefined;
    if (!existing) return false;
    if (existing.author_id !== actorId && !isAdmin) throw new ForumError(403, 'sem permissao para excluir esta discussao');
    db.prepare("UPDATE forum_topics SET status = 'deleted', deleted_at = ?, updated_at = ? WHERE id = ?")
      .run(nowISO(), nowISO(), id);
    return true;
  }

  return { listCategories, listTopics, getTopic, createTopic, updateTopic, deleteTopic };
}

export const forumDB = new Database(join(DATA_DIR, 'forum.db'));
export const forum = createForumStore(forumDB);
