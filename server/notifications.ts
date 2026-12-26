/**
 * Notificações em tempo real (SQLite + hub SSE em memória).
 *
 * Tipagem nominal semântica para garantir que IDs de destinatário, ator e
 * notificação nunca circulem como strings soltas.
 */
import { randomUUID } from 'node:crypto';

declare const notificationIdBrand: unique symbol;
declare const notificationRecipientIdBrand: unique symbol;
declare const notificationActorIdBrand: unique symbol;
declare const notificationTitleBrand: unique symbol;
declare const notificationBodyBrand: unique symbol;
declare const notificationHrefBrand: unique symbol;
declare const notificationTimestampBrand: unique symbol;

export type NotificationId = string & { readonly [notificationIdBrand]: 'NotificationId' };
export type NotificationRecipientId = string & { readonly [notificationRecipientIdBrand]: 'NotificationRecipientId' };
export type NotificationActorId = string & { readonly [notificationActorIdBrand]: 'NotificationActorId' };
export type NotificationTitle = string & { readonly [notificationTitleBrand]: 'NotificationTitle' };
export type NotificationBody = string & { readonly [notificationBodyBrand]: 'NotificationBody' };
export type NotificationHref = string & { readonly [notificationHrefBrand]: 'NotificationHref' };
export type NotificationTimestamp = string & { readonly [notificationTimestampBrand]: 'NotificationTimestamp' };

export type NotificationKind =
  | 'gallery_like'
  | 'friend_request'
  | 'friend_accepted'
  | 'forum_reply'
  | 'system';

export interface NotificationItem {
  readonly id: NotificationId;
  readonly recipientId: NotificationRecipientId;
  readonly actorId: NotificationActorId | null;
  readonly kind: NotificationKind;
  readonly title: NotificationTitle;
  readonly body: NotificationBody;
  readonly href: NotificationHref | null;
  readonly readAt: NotificationTimestamp | null;
  readonly createdAt: NotificationTimestamp;
}

export interface CreateNotificationInput {
  readonly recipientId: NotificationRecipientId;
  readonly actorId?: NotificationActorId | null;
  readonly kind: NotificationKind;
  readonly title: NotificationTitle;
  readonly body: NotificationBody;
  readonly href?: NotificationHref | null;
}

export type NotificationStreamEvent =
  | { readonly type: 'ready'; readonly unreadCount: number }
  | { readonly type: 'notification'; readonly item: NotificationItem; readonly unreadCount: number }
  | { readonly type: 'unread'; readonly unreadCount: number };

export type NotificationListener = (event: NotificationStreamEvent) => void;

export interface NotificationDb {
  exec(sql: string): unknown;
  prepare(sql: string): {
    run(...params: unknown[]): { changes: number | bigint };
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
  };
}

interface NotificationRow {
  readonly id: string;
  readonly recipient_id: string;
  readonly actor_id: string | null;
  readonly kind: string;
  readonly title: string;
  readonly body: string;
  readonly href: string | null;
  readonly read_at: string | null;
  readonly created_at: string;
}

export function asNotificationId(raw: string): NotificationId {
  return raw as NotificationId;
}
export function asNotificationRecipientId(raw: string): NotificationRecipientId {
  return raw as NotificationRecipientId;
}
export function asNotificationActorId(raw: string): NotificationActorId {
  return raw as NotificationActorId;
}
export function asNotificationTitle(raw: string): NotificationTitle {
  return raw.trim().slice(0, 120) as NotificationTitle;
}
export function asNotificationBody(raw: string): NotificationBody {
  return raw.trim().slice(0, 280) as NotificationBody;
}
export function asNotificationHref(raw: string): NotificationHref {
  const trimmed = raw.trim().slice(0, 240);
  return (trimmed.startsWith('/') ? trimmed : '/') as NotificationHref;
}

function toNotificationKind(raw: string): NotificationKind {
  switch (raw) {
    case 'gallery_like':
    case 'friend_request':
    case 'friend_accepted':
    case 'forum_reply':
    case 'system':
      return raw;
    default:
      return 'system';
  }
}

function mapRow(row: NotificationRow): NotificationItem {
  return {
    id: row.id as NotificationId,
    recipientId: row.recipient_id as NotificationRecipientId,
    actorId: row.actor_id ? (row.actor_id as NotificationActorId) : null,
    kind: toNotificationKind(row.kind),
    title: row.title as NotificationTitle,
    body: row.body as NotificationBody,
    href: row.href ? (row.href as NotificationHref) : null,
    readAt: row.read_at ? (row.read_at as NotificationTimestamp) : null,
    createdAt: row.created_at as NotificationTimestamp,
  };
}

export interface NotificationStore {
  readonly notify: (input: CreateNotificationInput) => NotificationItem;
  readonly list: (recipientId: NotificationRecipientId, limit?: number) => {
    readonly notifications: readonly NotificationItem[];
    readonly unreadCount: number;
  };
  readonly unreadCount: (recipientId: NotificationRecipientId) => number;
  readonly markRead: (recipientId: NotificationRecipientId, id: NotificationId) => boolean;
  readonly markAllRead: (recipientId: NotificationRecipientId) => number;
  readonly subscribe: (recipientId: NotificationRecipientId, listener: NotificationListener) => () => void;
  readonly subscriberCount: (recipientId: NotificationRecipientId) => number;
}

export function createNotificationStore(db: NotificationDb): NotificationStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS notifications (
      id           TEXT PRIMARY KEY,
      recipient_id TEXT NOT NULL,
      actor_id     TEXT,
      kind         TEXT NOT NULL,
      title        TEXT NOT NULL,
      body         TEXT NOT NULL,
      href         TEXT,
      read_at      TEXT,
      created_at   TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON notifications(recipient_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications(recipient_id, read_at);
  `);

  const stmtInsert = db.prepare(`
    INSERT INTO notifications (id, recipient_id, actor_id, kind, title, body, href, read_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?)
  `);
  const stmtList = db.prepare(`
    SELECT id, recipient_id, actor_id, kind, title, body, href, read_at, created_at
    FROM notifications
    WHERE recipient_id = ?
    ORDER BY created_at DESC, rowid DESC
    LIMIT ?
  `);
  const stmtUnread = db.prepare(`
    SELECT COUNT(*) AS n
    FROM notifications
    WHERE recipient_id = ? AND read_at IS NULL
  `);
  const stmtMarkRead = db.prepare(`
    UPDATE notifications
    SET read_at = ?
    WHERE id = ? AND recipient_id = ? AND read_at IS NULL
  `);
  const stmtMarkAllRead = db.prepare(`
    UPDATE notifications
    SET read_at = ?
    WHERE recipient_id = ? AND read_at IS NULL
  `);

  const channels = new Map<NotificationRecipientId, Set<NotificationListener>>();

  function broadcast(recipientId: NotificationRecipientId, event: NotificationStreamEvent): void {
    const listeners = channels.get(recipientId);
    if (!listeners || listeners.size === 0) return;
    for (const listener of listeners) {
      try {
        listener(event);
      } catch {
        // Ignora ouvintes desconectados para não bloquear os demais.
      }
    }
  }

  function unreadCount(recipientId: NotificationRecipientId): number {
    const row = stmtUnread.get(recipientId) as { n: number } | undefined;
    return Number(row?.n ?? 0);
  }

  function notify(input: CreateNotificationInput): NotificationItem {
    const id = randomUUID() as NotificationId;
    const createdAt = new Date().toISOString() as NotificationTimestamp;
    const actorId = input.actorId ?? null;
    const href = input.href ?? null;
    stmtInsert.run(id, input.recipientId, actorId, input.kind, input.title, input.body, href, createdAt);
    const item: NotificationItem = {
      id,
      recipientId: input.recipientId,
      actorId,
      kind: input.kind,
      title: input.title,
      body: input.body,
      href,
      readAt: null,
      createdAt,
    };
    broadcast(input.recipientId, {
      type: 'notification',
      item,
      unreadCount: unreadCount(input.recipientId),
    });
    return item;
  }

  function list(recipientId: NotificationRecipientId, limit = 30) {
    const bounded = Math.max(1, Math.min(100, Math.floor(limit)));
    const rows = stmtList.all(recipientId, bounded) as NotificationRow[];
    return {
      notifications: rows.map(mapRow),
      unreadCount: unreadCount(recipientId),
    };
  }

  function markRead(recipientId: NotificationRecipientId, id: NotificationId): boolean {
    const result = stmtMarkRead.run(new Date().toISOString(), id, recipientId);
    const changed = Number(result.changes) > 0;
    if (changed) {
      broadcast(recipientId, { type: 'unread', unreadCount: unreadCount(recipientId) });
    }
    return changed;
  }

  function markAllRead(recipientId: NotificationRecipientId): number {
    const result = stmtMarkAllRead.run(new Date().toISOString(), recipientId);
    const changed = Number(result.changes);
    if (changed > 0) {
      broadcast(recipientId, { type: 'unread', unreadCount: 0 });
    }
    return changed;
  }

  function subscribe(recipientId: NotificationRecipientId, listener: NotificationListener): () => void {
    let set = channels.get(recipientId);
    if (!set) {
      set = new Set();
      channels.set(recipientId, set);
    }
    set.add(listener);
    listener({ type: 'ready', unreadCount: unreadCount(recipientId) });
    return () => {
      const current = channels.get(recipientId);
      if (!current) return;
      current.delete(listener);
      if (current.size === 0) channels.delete(recipientId);
    };
  }

  function subscriberCount(recipientId: NotificationRecipientId): number {
    return channels.get(recipientId)?.size ?? 0;
  }

  return {
    notify,
    list,
    unreadCount,
    markRead,
    markAllRead,
    subscribe,
    subscriberCount,
  };
}
