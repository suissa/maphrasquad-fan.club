/**
 * Cliente HTTP tipado da API atual (server/*.ts, servida na :8118 pelo container
 * `maphra-watch`; em dev o Vite faz proxy de /api para essa origem) + leitura dos JSON
 * de dados gerados pelo pipeline.
 *
 * Regras herdadas do front antigo que continuam valendo:
 *  - `credentials: 'same-origin'` (cookie de sessao `maphra_session`);
 *  - visitante anonimo identificado por `visitorId` (localStorage `maphra-visitor`);
 *  - erro do servidor vem como `{ error: string }`.
 */
import { apiError, err, ok, type ApiError, type Result } from './result.js';
import type {
  AuthMe,
  CommunityPayload,
  Country,
  ForumCategory,
  ForumReply,
  ForumTopic,
  HeartState,
  ProfileSummary,
  PublicProfile,
  CommunityRankingEntry,
  CommunityRankingKind,
  CommunityRankingSearchPayload,
  CommunityRankingTopPayload,
  RatingState,
  SearchPost,
  TimelineFeed,
  TimelinePost,
  Visibility,
} from '../types/domain.js';
import type { AliasCheck } from '../types/domain.js';

export interface RequestOptions {
  readonly method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly body?: unknown;
  readonly signal?: AbortSignal;
  /** Envia sem `Content-Type` (GET simples) — default true para metodos com corpo. */
  readonly json?: boolean;
}

interface ErrorBody {
  readonly error?: unknown;
}

function isErrorBody(value: unknown): value is ErrorBody {
  return typeof value === 'object' && value !== null && 'error' in value;
}

function errorMessageFrom(payload: unknown, status: number): string {
  if (isErrorBody(payload) && typeof payload.error === 'string' && payload.error.length > 0) {
    return payload.error;
  }
  return `HTTP ${status}`;
}

/** GET/POST JSON com corpo de erro normalizado. */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<Result<T>> {
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = { Accept: 'application/json' };
  let body: string | undefined;

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  const init: RequestInit = { method, headers, credentials: 'same-origin' };
  if (body !== undefined) init.body = body;
  if (options.signal !== undefined) init.signal = options.signal;

  let response: Response;
  try {
    response = await fetch(path, init);
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') {
      return err(apiError('aborted', 'requisicao cancelada'));
    }
    return err(apiError('network', 'sem conexao com a API'));
  }

  const text = await response.text().catch((): string => '');
  let payload: unknown = null;
  if (text.length > 0) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      if (!response.ok) return err(apiError('http', `HTTP ${response.status}`, response.status));
      return err(apiError('parse', 'resposta invalida da API', response.status));
    }
  }

  if (!response.ok) {
    return err(apiError('http', errorMessageFrom(payload, response.status), response.status, payload));
  }

  return ok(payload as T);
}

/* ------------------------------ endpoints -------------------------------- */

export const api = {
  /** Entra na conta: a API devolve `Set-Cookie` (maphra_session, httpOnly). */
  login(input: { email: string; password: string }): Promise<Result<AuthMe>> {
    return request<AuthMe>('/api/auth/login', { method: 'POST', body: input });
  },

  authMe(signal?: AbortSignal): Promise<Result<AuthMe>> {
    return request<AuthMe>('/api/auth/me', withSignal(signal));
  },

  logout(): Promise<Result<unknown>> {
    return request<unknown>('/api/auth/logout', { method: 'POST', body: {} });
  },

  profile(signal?: AbortSignal): Promise<Result<ProfileSummary>> {
    return request<ProfileSummary>('/api/profile', withSignal(signal));
  },

  publicProfile(nick: string, signal?: AbortSignal): Promise<Result<PublicProfile>> {
    return request<PublicProfile>(`/api/profiles/${encodeURIComponent(nick)}`, withSignal(signal));
  },

  countries(signal?: AbortSignal): Promise<Result<readonly Country[]>> {
    return request<readonly Country[]>('/api/countries', withSignal(signal));
  },

  checkAlias(alias: string, signal?: AbortSignal): Promise<Result<AliasCheck>> {
    return request<AliasCheck>(`/api/alias/check?alias=${encodeURIComponent(alias)}`, withSignal(signal));
  },

  community(scope: string, target: string, visitorId: string, signal?: AbortSignal): Promise<Result<CommunityPayload>> {
    const query = new URLSearchParams({ scope, target, visitorId });
    return request<CommunityPayload>(`/api/community?${query.toString()}`, withSignal(signal));
  },

  setHeart(input: { scope: string; target: string; on: boolean; visitorId: string }): Promise<Result<{ hearts: HeartState }>> {
    return request<{ hearts: HeartState }>('/api/hearts', { method: 'POST', body: input });
  },

  setRating(input: { scope: string; target: string; rating: number; visitorId: string }): Promise<Result<{ rating: RatingState }>> {
    return request<{ rating: RatingState }>('/api/ratings', { method: 'POST', body: input });
  },

  /**
   * "Minha favorita" — **uma por identidade** (conta `u:` ou visitante `v:`).
   *
   * `GET /api/favorites?visitorId=…` devolve `{favoriteId, votes}`; `votes` é a
   * contagem do site inteiro e `favoriteId` é só a de quem perguntou.
   *
   * **Identidade é a chave do catálogo (`cover.key`, ex. `take-me-back-to-eden`)**,
   * nunca o id do YouTube — o servidor passou a exigir `coverId` (commit
   * `bb3051a`) e responde 400 `cover desconhecido` para id de vídeo.
   * `POST` aceita `on`: true marca, false remove, ausente alterna.
   */
  favorite(visitorId: string, signal?: AbortSignal): Promise<Result<FavoritePayload>> {
    const query = new URLSearchParams({ visitorId });
    return request<FavoritePayload>(`/api/favorites?${query.toString()}`, withSignal(signal));
  },

  setFavorite(input: { coverId: string; visitorId: string; on?: boolean }): Promise<Result<FavoritePayload>> {
    const body: Record<string, unknown> = { coverId: input.coverId, visitorId: input.visitorId };
    if (input.on !== undefined) body['on'] = input.on;
    return request<FavoritePayload>('/api/favorites', { method: 'POST', body });
  },

  comment(input: { scope: string; target: string; body: string; visitorId: string }): Promise<Result<CommunityPayload>> {
    return request<CommunityPayload>('/api/comments', { method: 'POST', body: input });
  },

  gallery(targets: readonly string[], visitorId: string, signal?: AbortSignal): Promise<Result<GalleryPayload>> {
    const query = new URLSearchParams({ targets: targets.join(','), visitorId });
    return request<GalleryPayload>(`/api/gallery?${query.toString()}`, withSignal(signal));
  },

  /** Top 10 de um ranking (um por tipo: análise técnica, remix, mashup). */
  rankings(
    kind: CommunityRankingKind,
    input: { visitorId?: string; song?: string; songs?: readonly string[]; limit?: number; offset?: number; query?: string } = {},
    signal?: AbortSignal,
  ): Promise<Result<CommunityRankingTopPayload>> {
    const query = new URLSearchParams();
    if (input.visitorId !== undefined) query.set('visitorId', input.visitorId);
    if (input.song !== undefined) query.set('song', input.song);
    if (input.songs !== undefined && input.songs.length > 0) query.set('songs', input.songs.join(','));
    if (input.limit !== undefined) query.set('limit', String(input.limit));
    if (input.offset !== undefined) query.set('offset', String(input.offset));
    if (input.query !== undefined && input.query.trim().length > 0) query.set('q', input.query.trim());
    const suffix = query.toString();
    return request<CommunityRankingTopPayload>(`/api/rankings/${kind}${suffix.length > 0 ? `?${suffix}` : ''}`, withSignal(signal));
  },

  myRankings(
    visitorId: string,
    signal?: AbortSignal,
    options: { limit?: number; offset?: number } = {},
  ): Promise<Result<{
    entries: readonly CommunityRankingEntry[];
    page?: { readonly total: number; readonly offset: number; readonly limit: number; readonly hasMore: boolean };
  }>> {
    const query = new URLSearchParams({ visitorId });
    if (options.limit !== undefined) query.set('limit', String(options.limit));
    if (options.offset !== undefined) query.set('offset', String(options.offset));
    return request(`/api/rankings/mine?${query.toString()}`, withSignal(signal));
  },

  /** Avalia 1..5 estrelas; o servidor recusa o próprio envio e atualiza a nota. */
  rateRanking(input: { id: string; stars: number }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/content/${input.id}/rating`, {
      method: 'POST',
      body: { stars: input.stars },
    });
  },

  searchRankings(query: string, signal?: AbortSignal): Promise<Result<CommunityRankingSearchPayload>> {
    return request<CommunityRankingSearchPayload>(
      `/api/rankings/search?q=${encodeURIComponent(query)}`,
      withSignal(signal),
    );
  },

  rankingBySong(songKey: string, visitorId?: string, signal?: AbortSignal): Promise<Result<{
    song: string;
    signal: string;
    rankings: Readonly<Record<CommunityRankingKind, readonly CommunityRankingEntry[]>>;
  }>> {
    const query = new URLSearchParams();
    if (visitorId !== undefined) query.set('visitorId', visitorId);
    const suffix = query.toString();
    return request(`/api/songs/${encodeURIComponent(songKey)}/rankings${suffix ? `?${suffix}` : ''}`, withSignal(signal));
  },

  /** Envia um conteúdo para o ranking do tipo escolhido. */
  submitRanking(input: {
    kind: CommunityRankingKind;
    title: string;
    author: string;
    url: string;
    description: string;
    credits?: string;
    presentationImage?: string | null;
    songKey?: string | null;
    songKeys?: readonly string[];
    metadata?: Readonly<Record<string, string | number | boolean | null>>;
    visitorId: string;
  }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/${input.kind}`, {
      method: 'POST',
      body: {
        title: input.title,
        author: input.author,
        url: input.url,
        description: input.description,
        credits: input.credits ?? '',
        presentationImage: input.presentationImage ?? null,
        songKey: input.songKey ?? null,
        songKeys: input.songKeys ?? (input.songKey ? [input.songKey] : []),
        metadata: input.metadata ?? {},
        visitorId: input.visitorId,
      },
    });
  },

  updateRanking(input: {
    id: string;
    visitorId: string;
    kind?: CommunityRankingKind;
    title?: string;
    author?: string;
    url?: string;
    description?: string;
    credits?: string;
    presentationImage?: string | null;
    songKeys?: readonly string[];
    metadata?: Readonly<Record<string, string | number | boolean | null>>;
  }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/content/${input.id}`, {
      method: 'PUT',
      body: { ...input },
    });
  },

  deleteRanking(input: { id: string; visitorId: string; reason?: string }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/content/${input.id}`, {
      method: 'DELETE',
      body: input,
    });
  },

  restoreRanking(input: { id: string; visitorId: string }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/content/${input.id}/restore`, {
      method: 'POST',
      body: input,
    });
  },

  reactionViews(ids: readonly string[], signal?: AbortSignal): Promise<Result<ReactionViewsPayload>> {
    const query = new URLSearchParams({ ids: ids.join(',') });
    return request<ReactionViewsPayload>(`/api/reaction-views?${query.toString()}`, withSignal(signal));
  },

  timeline(signal?: AbortSignal): Promise<Result<TimelineFeed>> {
    return request<TimelineFeed>('/api/timeline', withSignal(signal));
  },

  timelineFeed(signal?: AbortSignal): Promise<Result<TimelineFeed>> {
    return request<TimelineFeed>('/api/timeline/feed', withSignal(signal));
  },

  postTimeline(input: { body: string; visibility: Visibility; songId?: string | null }): Promise<Result<TimelinePost>> {
    return request<TimelinePost>('/api/timeline', { method: 'POST', body: input });
  },

  searchPosts(query: string, signal?: AbortSignal): Promise<Result<{ posts: readonly SearchPost[] }>> {
    return request<{ posts: readonly SearchPost[] }>(`/api/search/posts?q=${encodeURIComponent(query)}`, withSignal(signal));
  },

  forumCategories(signal?: AbortSignal): Promise<Result<readonly ForumCategory[]>> {
    return request<readonly ForumCategory[]>('/api/forum/categories', withSignal(signal));
  },

  forumTopics(params: { category?: string; page?: number }, signal?: AbortSignal): Promise<Result<ForumTopicsPayload>> {
    const query = new URLSearchParams();
    if (params.category !== undefined) query.set('category', params.category);
    if (params.page !== undefined) query.set('page', String(params.page));
    const suffix = query.size > 0 ? `?${query.toString()}` : '';
    return request<ForumTopicsPayload>(`/api/forum/topics${suffix}`, withSignal(signal));
  },

  forumTopic(id: string, signal?: AbortSignal): Promise<Result<ForumTopic>> {
    return request<ForumTopic>(`/api/forum/topics/${encodeURIComponent(id)}`, withSignal(signal));
  },

  forumReplies(id: string, signal?: AbortSignal): Promise<Result<readonly ForumReply[]>> {
    return request<readonly ForumReply[]>(`/api/forum/topics/${encodeURIComponent(id)}/replies`, withSignal(signal));
  },

  officialUpdates(limit = 60, signal?: AbortSignal): Promise<Result<OfficialUpdatesPayload>> {
    return request<OfficialUpdatesPayload>(`/api/official-updates?limit=${limit}`, withSignal(signal));
  },

  /**
   * Timeline pública de um perfil: `GET /api/profiles/:nick/timeline`.
   * É a única leitura de posts que traz `songId`/`artId` (a busca pública não
   * devolve esses campos), então a timeline usa esta rota para montar os cards.
   */
  profileTimeline(nick: string, signal?: AbortSignal): Promise<Result<TimelineFeed>> {
    return request<TimelineFeed>(`/api/profiles/${encodeURIComponent(nick)}/timeline`, withSignal(signal));
  },

  /**
   * Compartilhamento de post da timeline (público, sem sessão).
   * `GET /api/timeline/:id/share` — devolve a legenda pronta e os links.
   */
  shareTimeline(postId: string, signal?: AbortSignal): Promise<Result<ShareKit>> {
    return request<ShareKit>(`/api/timeline/${encodeURIComponent(postId)}/share`, withSignal(signal));
  },

  blogShare(input: { slug: string; publication: string }): Promise<Result<unknown>> {
    return request<unknown>('/api/blog/share', { method: 'POST', body: input });
  },
} as const;

export interface GalleryPayload {
  readonly hearts: Readonly<Record<string, HeartState>>;
  readonly ratings: Readonly<Record<string, RatingState>>;
}

export interface ReactionViewsPayload {
  readonly items: Readonly<Record<string, { readonly views: number; readonly published: string | null }>>;
}

export interface ForumTopicsPayload {
  readonly topics: readonly ForumTopic[];
  readonly total: number;
  readonly page: number;
}

export interface OfficialUpdatesPayload {
  readonly items: readonly OfficialUpdate[];
}

/**
 * A API de "Minha favorita" responde o estado DIRETO
 * (`{"favoriteId":"x","votes":{...}}`), confirmado contra a :8118 — nao vem
 * embrulhado em `state`.
 */
export interface FavoritePayload {
  readonly favoriteId: string | null;
  readonly votes: Readonly<Record<string, number>>;
}

export interface ShareKit {
  readonly caption: string;
  readonly url: string;
  readonly networks?: Readonly<Record<string, string>>;
}

export interface OfficialUpdate {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly published: string;
  readonly thumbnail: string | null;
}

export interface AliasCheckResult extends AliasCheck {}

function withSignal(signal: AbortSignal | undefined): RequestOptions {
  return signal === undefined ? {} : { signal };
}

/**
 * Le um JSON estatico gerado pelo pipeline (site.json, analysis.json...).
 * Em dev o Vite serve a partir da raiz do repositorio (ver vite.config.ts).
 */
export async function loadGeneratedJson<T>(path: string, signal?: AbortSignal): Promise<Result<T>> {
  const init: RequestInit = { headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' } };
  if (signal !== undefined) init.signal = signal;
  try {
    const response = await fetch(path, init);
    if (!response.ok) return err(apiError('http', `HTTP ${response.status} em ${path}`, response.status));
    const data = (await response.json()) as T;
    return ok(data);
  } catch {
    return err(apiError('network', `nao foi possivel carregar ${path}`));
  }
}

/** Igual a loadGeneratedJson, mas degrada para `fallback` sem propagar erro. */
export async function loadGeneratedJsonOr<T>(path: string, fallback: T, signal?: AbortSignal): Promise<T> {
  const result = await loadGeneratedJson<T>(path, signal);
  return result.ok ? result.value : fallback;
}

export type { ApiError };
