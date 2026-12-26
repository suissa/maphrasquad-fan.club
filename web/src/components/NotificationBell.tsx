import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import { useRouter } from '../lib/router.js';
import { useSession } from './SessionBox.js';
import type { NotificationItem } from '../types/domain.js';
import '../styles/notifications.css';

function formatRelative(iso: string, en: boolean): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return en ? 'just now' : 'agora';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min} min`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

export function NotificationBell(): ReactElement | null {
  const en = useLang() === 'en';
  const { navigate } = useRouter();
  const { user, loading } = useSession();

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<readonly NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [freshId, setFreshId] = useState<string | null>(null);
  const [toast, setToast] = useState<NotificationItem | null>(null);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const animTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerArrivalAnimation = useCallback((item: NotificationItem): void => {
    setAnimating(false);
    setFreshId(item.id);
    setToast(item);
    window.requestAnimationFrame(() => setAnimating(true));

    if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => setAnimating(false), 1250);

    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 4500);
  }, []);

  useEffect(() => {
    if (loading || user === null) return undefined;

    const controller = new AbortController();
    void api.notifications(30, controller.signal).then((result) => {
      if (controller.signal.aborted || !result.ok) return;
      setItems(result.value.notifications);
      setUnreadCount(result.value.unreadCount);
    });

    const source = new EventSource('/api/notifications/stream', { withCredentials: true });
    source.addEventListener('ready', (event) => {
      try {
        const payload = JSON.parse((event as MessageEvent<string>).data) as { unreadCount?: number };
        if (typeof payload.unreadCount === 'number') setUnreadCount(payload.unreadCount);
      } catch {
        // Ignora evento malformado.
      }
    });
    source.addEventListener('unread', (event) => {
      try {
        const payload = JSON.parse((event as MessageEvent<string>).data) as { unreadCount?: number };
        if (typeof payload.unreadCount === 'number') setUnreadCount(payload.unreadCount);
      } catch {
        // Ignora evento malformado.
      }
    });
    source.addEventListener('notification', (event) => {
      try {
        const payload = JSON.parse((event as MessageEvent<string>).data) as {
          item?: NotificationItem;
          unreadCount?: number;
        };
        if (payload.item) {
          const incoming = payload.item;
          setItems((prev) => [incoming, ...prev.filter((row) => row.id !== incoming.id)].slice(0, 30));
          triggerArrivalAnimation(incoming);
        }
        if (typeof payload.unreadCount === 'number') setUnreadCount(payload.unreadCount);
      } catch {
        // Ignora evento malformado.
      }
    });

    return () => {
      controller.abort();
      source.close();
      if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, [loading, user, triggerArrivalAnimation]);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (event: MouseEvent): void => {
      const target = event.target;
      if (target instanceof Node && !wrapRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (loading || user === null) return null;

  const openNotification = async (item: NotificationItem): Promise<void> => {
    if (item.readAt === null) {
      const res = await api.markNotificationRead(item.id);
      if (res.ok) {
        setItems((prev) =>
          prev.map((row) => (row.id === item.id ? { ...row, readAt: new Date().toISOString() } : row)),
        );
        setUnreadCount(res.value.unreadCount);
      }
    }
    setOpen(false);
    setToast(null);
    if (item.href) navigate(item.href);
  };

  const markAllRead = async (): Promise<void> => {
    const res = await api.markAllNotificationsRead();
    if (!res.ok) return;
    const stamp = new Date().toISOString();
    setItems((prev) => prev.map((row) => (row.readAt === null ? { ...row, readAt: stamp } : row)));
    setUnreadCount(0);
  };

  return (
    <div ref={wrapRef} className="notif-bell-wrap" data-notification-center="">
      <button
        type="button"
        className={animating ? 'notif-bell is-animating' : 'notif-bell'}
        aria-label={en ? 'Notifications' : 'Notificações'}
        aria-expanded={open}
        title={en ? 'Notifications' : 'Notificações'}
        onClick={() => setOpen((prev) => !prev)}
        data-notification-bell=""
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 ? (
          <span className="notif-bell__badge" data-notification-badge="">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="notif-panel" role="dialog" aria-label={en ? 'Notifications' : 'Notificações'} data-notification-panel="">
          <div className="notif-panel__head">
            <strong>{en ? 'Notifications' : 'Notificações'}</strong>
            {unreadCount > 0 ? (
              <button type="button" className="notif-panel__readall" onClick={() => void markAllRead()}>
                {en ? 'Mark all read' : 'Marcar todas'}
              </button>
            ) : null}
          </div>
          <div className="notif-panel__list">
            {items.length === 0 ? (
              <p className="notif-panel__empty">
                {en ? 'No notifications yet.' : 'Nenhuma notificação por enquanto.'}
              </p>
            ) : (
              items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={[
                    'notif-item',
                    item.readAt === null ? 'is-unread' : '',
                    item.id === freshId ? 'is-fresh' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => void openNotification(item)}
                >
                  <span className="notif-item__dot" aria-hidden="true" />
                  <span className="notif-item__content">
                    <span className="notif-item__title">{item.title}</span>
                    <span className="notif-item__body">{item.body}</span>
                    <span className="notif-item__time">{formatRelative(item.createdAt, en)}</span>
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      ) : null}

      {toast === null ? null : (
        <div
          className="notif-toast"
          role="status"
          aria-live="polite"
          data-notification-toast=""
          onClick={() => void openNotification(toast)}
        >
          <span className="notif-toast__accent" aria-hidden="true" />
          <div className="notif-toast__text">
            <p className="notif-toast__title">{toast.title}</p>
            <p className="notif-toast__body">{toast.body}</p>
          </div>
          <button
            type="button"
            className="notif-toast__close"
            aria-label={en ? 'Dismiss' : 'Fechar'}
            onClick={(event) => {
              event.stopPropagation();
              setToast(null);
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
