/** Tipos compartilhados da API do maphrasquad. */

export type Role = 'admin' | 'reviewer' | 'visitor';

export interface UserRow {
  id: string;
  email: string | null;
  phone: string | null;
  name: string | null;
  country: string | null;
  role: Role;
  pass_hash: string;
  created_at: string;
  last_login: string | null;
  active: number;
}

export interface PublicUser {
  id: string;
  email: string | null;
  phone: string | null;
  name: string | null;
  country: string | null;
  nick: string | null;
  role: Role;
  createdAt: string | null;
  lastLogin: string | null;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  active: number;
}

export interface Session {
  token: string;
  user: SessionUser;
}

export type Prefs = Record<string, string>;

export interface EventInput {
  visitorId?: string;
  type: string;
  page?: string | null;
  target?: string | null;
  meta?: unknown;
}

export interface EventRow {
  id: number;
  ts: string;
  visitor_id: string | null;
  user_id: string | null;
  type: string;
  page: string | null;
  target: string | null;
  meta: string | null;
}

export interface CountRow {
  n: number;
}

export interface NamedCountRow {
  type?: string;
  page?: string | null;
  target?: string | null;
  theme?: string;
  lang?: string;
  value?: string | null;
  day?: string;
  n: number;
}

export interface AdminUserRow {
  id: string;
  email: string;
  phone: string | null;
  name: string | null;
  country: string | null;
  role: Role;
  created_at: string;
  last_login: string | null;
  active: number;
  events: number;
}

export interface Stats {
  total: number;
  visitors: number;
  users: number;
  sessions: number;
  last24h: number;
  last7d: number;
  byType: NamedCountRow[];
  byDay: NamedCountRow[];
  topPages: NamedCountRow[];
  topSearch: NamedCountRow[];
  topPlays: NamedCountRow[];
  topFavorites: NamedCountRow[];
  themes: NamedCountRow[];
  langs: NamedCountRow[];
  recent: EventRow[];
  topVisitors: NamedCountRow[];
}

export interface ProfileRow {
  user_id: string;
  display_name: string | null;
  bio: string | null;
  updated_at: string;
}

export interface ArtRow {
  id: string;
  user_id: string;
  filename: string | null;
  mime: string | null;
  size: number;
  created_at: string;
}

export interface ArtWithData extends ArtRow {
  data: Buffer;
}

export interface MomentRow {
  id: string;
  user_id: string;
  label: string;
  cover_id: string | null;
  song: string | null;
  created_at: string;
}

export interface SiteSong {
  id: string;
  key: string;
  title: string;
  artist: string;
  song: string;
}

export interface FavoriteState {
  favoriteId: string | null;
  votes: Record<string, number>;
}

/** Cover favorito de uma identidade, ja resolvido para o front. */
export interface FavoriteCover {
  /** Id do cover no catalogo (nunca o id do YouTube). */
  id: string;
  title: string;
  artist: string;
  song: string;
  /** Pagina do cover no site. */
  page: string;
  /** Link do video no YouTube. */
  youtubeUrl: string;
  /** Imagem do cover pronta para o front. */
  image: string;
  votes: number;
}

/* ---------- comunidade (comentários + corações) ---------- */

export type CommunityScope = 'song' | 'reaction' | 'gallery' | 'blog';

export interface RatingSummary {
  avg: number;
  count: number;
  mine: number;
}

export interface CommunityComment {
  id: number;
  scope: CommunityScope;
  target_id: string;
  author: string;
  body: string;
  visitor_id: string | null;
  user_id: string | null;
  created_at: string;
  deleted_at: string | null;
}

export interface CommunityCounts {
  hearts: Record<string, number>;
  comments: Record<string, number>;
  ratings: Record<string, RatingSummary>;
}

/* ==================== rede social ==================== */
export type PostVisibility = 'public' | 'friends' | 'private';
export type FriendsVisibility = 'public' | 'private';

export interface SocialProfile {
  id: string;
  nick: string | null;
  displayName: string;
  country: string | null;
  since?: string;
}

export interface TimelinePost {
  id: string;
  userId: string;
  body: string;
  songId: string | null;
  artId: string | null;
  momentId: string | null;
  visibility: PostVisibility;
  createdAt: string;
  updatedAt: string | null;
}
