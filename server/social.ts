/**
 * maphrasquad — timeline do fã + rede social (amigos e bloqueios)
 *
 * Banco: data/interactions.db (mesmo do login)
 *   timeline_posts  posts do usuario (texto + musica/artes/momento)
 *   friendships     pedidos e vinculos de_amigos (status: pending | accepted)
 *   blocks          usuarios bloqueados
 *
 * Visibilidade de um post: public | friends | private
 * Visibilidade da lista de amigos: public | private (por usuario)
 */
import { randomUUID } from 'node:crypto';
import { dbI, nowISO } from './db.js';
import type { FriendsVisibility, PostVisibility, SocialProfile, TimelinePost } from './types.js';

dbI.exec(`
  CREATE TABLE IF NOT EXISTS timeline_posts (
    id         TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    body       TEXT NOT NULL DEFAULT '',
    song_id    TEXT,
    art_id     TEXT,
    moment_id  TEXT,
    visibility TEXT NOT NULL DEFAULT 'friends',
    created_at TEXT NOT NULL,
    updated_at TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_timeline_user ON timeline_posts(user_id, created_at DESC);

  CREATE TABLE IF NOT EXISTS friendships (
    user_id    TEXT NOT NULL,
    friend_id  TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL,
    PRIMARY KEY (user_id, friend_id)
  );
  CREATE INDEX IF NOT EXISTS idx_friend_other ON friendships(friend_id, status);

  CREATE TABLE IF NOT EXISTS blocks (
    user_id    TEXT NOT NULL,
    blocked_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (user_id, blocked_id)
  );
`);

/* ---------- visibilidade ---------- */

export function validPostVisibility(v: unknown): PostVisibility | null {
  return v === 'public' || v === 'friends' || v === 'private' ? v : null;
}

export function validFriendsVisibility(v: unknown): FriendsVisibility | null {
  return v === 'public' || v === 'private' ? v : null;
}

/** Lista de amigos publica ou privada (padrao: publica). */
export function friendsVisibilityOf(userId: string): FriendsVisibility {
  const row = dbI.prepare('SELECT friends_visibility FROM profiles WHERE user_id = ?')
    .get(userId) as { friends_visibility: string | null } | undefined;
  return row?.friends_visibility === 'private' ? 'private' : 'public';
}

export function setFriendsVisibility(userId: string, value: FriendsVisibility): void {
  dbI.prepare('UPDATE profiles SET friends_visibility = ?, updated_at = ? WHERE user_id = ?')
    .run(value, nowISO(), userId);
}

/* ---------- bloqueios ---------- */

export function blockedBetween(a: string, b: string): boolean {
  if (!a || !b || a === b) return false;
  const row = dbI.prepare(
    'SELECT 1 AS x FROM blocks WHERE (user_id = ? AND blocked_id = ?) OR (user_id = ? AND blocked_id = ?)'
  ).get(a, b, b, a);
  return !!row;
}

export function blockUser(userId: string, otherId: string): void {
  if (!otherId || otherId === userId) throw Object.assign(new Error('usuário inválido'), { code: 400 });
  dbI.prepare('INSERT OR IGNORE INTO blocks (user_id, blocked_id, created_at) VALUES (?, ?, ?)')
    .run(userId, otherId, nowISO());
  // bloquear derruba a amizade e os pedidos pendentes
  dbI.prepare('DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)')
    .run(userId, otherId, otherId, userId);
}

export function unblockUser(userId: string, otherId: string): void {
  dbI.prepare('DELETE FROM blocks WHERE user_id = ? AND blocked_id = ?').run(userId, otherId);
}

export function listBlocked(userId: string): SocialProfile[] {
  const rows = dbI.prepare(`
    SELECT u.id, p.nick, p.display_name, u.country
    FROM blocks b JOIN users u ON u.id = b.blocked_id
    LEFT JOIN profiles p ON p.user_id = u.id
    WHERE b.user_id = ? ORDER BY b.created_at DESC
  `).all(userId) as Array<{ id: string; nick: string | null; display_name: string | null; country: string | null }>;
  return rows.map((r) => ({
    id: r.id, nick: r.nick, displayName: r.display_name || '', country: r.country
  }));
}

/* ---------- amigos ---------- */

export function isFriend(a: string, b: string): boolean {
  if (!a || !b || a === b) return false;
  const row = dbI.prepare(
    "SELECT 1 AS x FROM friendships WHERE status = 'accepted' AND ((user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?))"
  ).get(a, b, b, a);
  return !!row;
}

function profileRows(sql: string, ...params: Array<string | number>): SocialProfile[] {
  const rows = dbI.prepare(sql).all(...params) as Array<{
    id: string; nick: string | null; display_name: string | null; country: string | null; created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    nick: r.nick,
    displayName: r.display_name || '',
    country: r.country,
    since: r.created_at
  }));
}

export function listFriends(userId: string): SocialProfile[] {
  return profileRows(`
    SELECT u.id, p.nick, p.display_name, u.country, f.created_at
    FROM friendships f JOIN users u ON u.id = f.friend_id
    LEFT JOIN profiles p ON p.user_id = u.id
    WHERE f.user_id = ? AND f.status = 'accepted' AND u.active = 1
    ORDER BY f.created_at DESC
  `, userId);
}

export function listRequests(userId: string): SocialProfile[] {
  return profileRows(`
    SELECT u.id, p.nick, p.display_name, u.country, f.created_at
    FROM friendships f JOIN users u ON u.id = f.user_id
    LEFT JOIN profiles p ON p.user_id = u.id
    WHERE f.friend_id = ? AND f.status = 'pending' AND u.active = 1
    ORDER BY f.created_at DESC
  `, userId);
}

export function listSentRequests(userId: string): SocialProfile[] {
  return profileRows(`
    SELECT u.id, p.nick, p.display_name, u.country, f.created_at
    FROM friendships f JOIN users u ON u.id = f.friend_id
    LEFT JOIN profiles p ON p.user_id = u.id
    WHERE f.user_id = ? AND f.status = 'pending' AND u.active = 1
    ORDER BY f.created_at DESC
  `, userId);
}

export function sendFriendRequest(fromId: string, toId: string): void {
  if (!toId || fromId === toId) throw Object.assign(new Error('usuário inválido'), { code: 400 });
  if (blockedBetween(fromId, toId)) {
    throw Object.assign(new Error('não é possível adicionar este usuário'), { code: 403 });
  }
  if (isFriend(fromId, toId)) {
    throw Object.assign(new Error('vocês já são amigos'), { code: 409 });
  }
  const pending = dbI.prepare(
    "SELECT 1 AS x FROM friendships WHERE status = 'pending' AND ((user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?))"
  ).get(fromId, toId, toId, fromId);
  if (pending) throw Object.assign(new Error('já existe um pedido entre vocês'), { code: 409 });
  dbI.prepare('INSERT INTO friendships (user_id, friend_id, status, created_at) VALUES (?, ?, ?, ?)')
    .run(fromId, toId, 'pending', nowISO());
}

export function respondFriendRequest(userId: string, otherId: string, accept: boolean): void {
  const pending = dbI.prepare(
    "SELECT 1 AS x FROM friendships WHERE user_id = ? AND friend_id = ? AND status = 'pending'"
  ).get(otherId, userId);
  if (!pending) throw Object.assign(new Error('pedido não encontrado'), { code: 404 });
  if (accept) {
    dbI.prepare("UPDATE friendships SET status = 'accepted' WHERE user_id = ? AND friend_id = ?")
      .run(otherId, userId);
    dbI.prepare("INSERT OR REPLACE INTO friendships (user_id, friend_id, status, created_at) VALUES (?, ?, 'accepted', ?)")
      .run(userId, otherId, nowISO());
    return;
  }
  dbI.prepare('DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)')
    .run(userId, otherId, otherId, userId);
}

export function removeFriend(userId: string, otherId: string): void {
  dbI.prepare('DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)')
    .run(userId, otherId, otherId, userId);
}

/** Busca usuarios por alias ou nome (para adicionar amigo). */
export function searchUsers(meId: string, query: string, limit = 20): SocialProfile[] {
  const q = String(query || '').trim().toLowerCase();
  if (q.length < 2) return [];
  const like = '%' + q + '%';
  const rows = dbI.prepare(`
    SELECT u.id, p.nick, p.display_name, u.country, p.updated_at AS created_at
    FROM users u LEFT JOIN profiles p ON p.user_id = u.id
    WHERE u.active = 1 AND u.id != ?
      AND (lower(COALESCE(p.nick, '')) LIKE ? OR lower(COALESCE(p.display_name, '')) LIKE ? OR lower(COALESCE(u.name, '')) LIKE ?)
    ORDER BY COALESCE(p.nick, u.name) LIMIT ?
  `).all(meId, like, like, like, limit) as Array<{
    id: string; nick: string | null; display_name: string | null; country: string | null; created_at: string;
  }>;
  return rows
    .filter((r) => !blockedBetween(meId, r.id))
    .map((r) => ({
      id: r.id, nick: r.nick, displayName: r.display_name || r.nick || '', country: r.country
    }));
}

/* ---------- timeline ---------- */

const stmtPostInsert = dbI.prepare(`
  INSERT INTO timeline_posts (id, user_id, body, song_id, art_id, moment_id, visibility, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)
`);
const stmtPostById = dbI.prepare('SELECT * FROM timeline_posts WHERE id = ?');
const stmtPostOwn = dbI.prepare(
  'SELECT * FROM timeline_posts WHERE user_id = ? ORDER BY created_at DESC LIMIT ?'
);
const stmtPostUpdate = dbI.prepare(
  'UPDATE timeline_posts SET body = ?, visibility = ?, updated_at = ? WHERE id = ? AND user_id = ?'
);
const stmtPostDelete = dbI.prepare('DELETE FROM timeline_posts WHERE id = ? AND user_id = ?');

interface PostRow {
  id: string; user_id: string; body: string; song_id: string | null; art_id: string | null;
  moment_id: string | null; visibility: string; created_at: string; updated_at: string | null;
}

function toPost(row: PostRow): TimelinePost {
  return {
    id: row.id,
    userId: row.user_id,
    body: row.body || '',
    songId: row.song_id,
    artId: row.art_id,
    momentId: row.moment_id,
    visibility: (validPostVisibility(row.visibility) || 'friends') as PostVisibility,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

/** Quem pode ver o post: dono sempre; publico todo mundo; friends so amigos; private so o dono. */
export function canSeePost(post: TimelinePost, ownerId: string, viewerId: string | null): boolean {
  if (viewerId && viewerId === ownerId) return true;
  if (viewerId && blockedBetween(ownerId, viewerId)) return false;
  if (post.visibility === 'public') return true;
  if (post.visibility === 'private') return false;
  return !!viewerId && isFriend(viewerId, ownerId);
}

export function createPost(
  userId: string,
  data: { body?: string; songId?: string | null; artId?: string | null; momentId?: string | null; visibility?: PostVisibility }
): TimelinePost {
  const body = String(data.body || '').trim().slice(0, 2000);
  const songId = data.songId ? String(data.songId).slice(0, 120) : null;
  const artId = data.artId ? String(data.artId).slice(0, 120) : null;
  const momentId = data.momentId ? String(data.momentId).slice(0, 120) : null;
  if (!body && !songId && !artId && !momentId) {
    throw Object.assign(new Error('escreva algo ou anexe uma música, arte ou momento'), { code: 400 });
  }
  const visibility = validPostVisibility(data.visibility) || 'friends';
  const id = randomUUID();
  stmtPostInsert.run(id, userId, body, songId, artId, momentId, visibility, nowISO());
  return toPost(stmtPostById.get(id) as PostRow);
}

export function getPost(id: string): TimelinePost | null {
  const row = stmtPostById.get(id) as PostRow | undefined;
  return row ? toPost(row) : null;
}

export function listOwnPosts(userId: string, limit = 100): TimelinePost[] {
  return (stmtPostOwn.all(userId, limit) as PostRow[]).map(toPost);
}

/** Posts visiveis para quem assiste (feed: amigos + publicos + os proprios). */
export function listFeed(viewerId: string, limit = 100): TimelinePost[] {
  const rows = dbI.prepare(`
    SELECT p.* FROM timeline_posts p
    JOIN friendships f ON f.user_id = ? AND f.friend_id = p.user_id AND f.status = 'accepted'
    WHERE p.visibility IN ('public', 'friends')
    ORDER BY created_at DESC LIMIT ?
  `).all(viewerId, limit) as PostRow[];
  return rows.map(toPost).filter((p) => canSeePost(p, p.userId, viewerId));
}

/** Busca publica de posts; respeita a visibilidade e nunca retorna posts de amigos/privados. */
export function searchPublicPosts(query: string, limit = 40): Array<{
  id: string; title: string; body: string; nick: string; createdAt: string; tags: string[];
}> {
  const q = String(query || '').trim().toLowerCase().replace(/^#/, '');
  if (q.length < 2) return [];
  const rows = dbI.prepare(`
    SELECT p.id, p.body, p.created_at, COALESCE(pr.nick, '') AS nick
    FROM timeline_posts p
    LEFT JOIN profiles pr ON pr.user_id = p.user_id
    WHERE p.visibility = 'public' AND lower(p.body) LIKE ?
    ORDER BY p.created_at DESC LIMIT ?
  `).all('%' + q + '%', Math.min(Math.max(limit, 1), 100)) as Array<{
    id: string; body: string; created_at: string; nick: string;
  }>;
  return rows.map((row) => ({
    id: row.id,
    title: row.nick ? 'Post de @' + row.nick : 'Post da comunidade',
    body: row.body || '',
    nick: row.nick,
    createdAt: row.created_at,
    tags: Array.from(new Set(((row.body || '').match(/#[A-Za-z0-9_-]+/g) || []).map((tag) => tag.slice(1))))
  }));
}

/** Timeline de um perfil (publica ou do proprio dono). */
export function listTimelineOf(ownerId: string, viewerId: string | null, limit = 100): TimelinePost[] {
  const rows = stmtPostOwn.all(ownerId, limit) as PostRow[];
  return rows.map(toPost).filter((p) => canSeePost(p, ownerId, viewerId));
}

export function updatePost(userId: string, id: string, data: { body?: string; visibility?: PostVisibility }): TimelinePost {
  const current = stmtPostById.get(id) as PostRow | undefined;
  if (!current || current.user_id !== userId) {
    throw Object.assign(new Error('post não encontrado'), { code: 404 });
  }
  const body = data.body === undefined ? current.body : String(data.body || '').trim().slice(0, 2000);
  const visibility = validPostVisibility(data.visibility) || (validPostVisibility(current.visibility) as PostVisibility) || 'friends';
  stmtPostUpdate.run(body, visibility, nowISO(), id, userId);
  return toPost(stmtPostById.get(id) as PostRow);
}

export function deletePost(userId: string, id: string): boolean {
  return stmtPostDelete.run(id, userId).changes > 0;
}
