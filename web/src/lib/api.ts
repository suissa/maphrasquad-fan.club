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
  ForumReportReason,
  ForumTopic,
  ForumVote,
  ForumVoteState,
  HeartState,
  PhoneNumber,
  CountryCode,
  ProfileSummary,
  NotificationsPayload,
  ProfileArtUploadResult,
  ProfileDream,
  ProfileDreamPayload,
  PublicProfile,
  SaveProfileDreamInput,
  CommunityRankingEntry,
  CommunityRankingKind,
  CommunityRankingPage,
  CommunityRankingPatch,
  SubmittedVideo,
  Challenge,
  ChallengesPayload,
  RatingState,
  Invite,
  InviteSummary,
  OfficialLike,
  SearchPost,
  TimelineFeed,
  TimelinePost,
  Visibility,
  TwoFaPasskeyOptionsResponse,
  TwoFaPasskeyVerifyResponse,
  TwoFaCodeRequestResponse,
  WebAuthnCredentialPayload,
  OnboardingInput,
  OnboardingResponse,
  DuelChoice,
  VocalDuelPayload,
  VocalDuelSummary,
  VocalDuelView,
} from '../types/domain.js';
import type { AliasCheck } from '../types/domain.js';
import type { ChannelSnapshot } from '../types/channel.js';
import type { MaphraAnalyticsSnapshot } from '../types/analytics.js';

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

  challenges(signal?: AbortSignal): Promise<Result<ChallengesPayload>> {
    return request<ChallengesPayload>('/api/challenges', withSignal(signal));
  },

  challenge(id: string, visitorId: string, signal?: AbortSignal): Promise<Result<{ challenge: Challenge }>> {
    const query = new URLSearchParams({ visitorId });
    return request<{ challenge: Challenge }>(`/api/challenges/${encodeURIComponent(id)}?${query}`, withSignal(signal));
  },

  submitChallengeEntry(input: {
    id: string;
    title: string;
    url: string;
    rights: boolean;
    visitorId: string;
  }): Promise<Result<{ ok: boolean; entry: Challenge['entries'][number] }>> {
    return request<{ ok: boolean; entry: Challenge['entries'][number] }>(
      `/api/challenges/${encodeURIComponent(input.id)}/entries`,
      { method: 'POST', body: { title: input.title, url: input.url, rights: input.rights, visitorId: input.visitorId } },
    );
  },

  voteChallengeEntry(input: { id: string; stars: number; visitorId: string }): Promise<Result<{ ok: boolean }>> {
    return request<{ ok: boolean }>(`/api/challenges/entries/${encodeURIComponent(input.id)}/vote`, {
      method: 'POST',
      body: { stars: input.stars, visitorId: input.visitorId },
    });
  },

  createInvite(): Promise<Result<{ ok: boolean; invite: Invite }>> {
    return request<{ ok: boolean; invite: Invite }>('/api/invites', {
      method: 'POST',
      body: { maxUses: 1, ttlDays: 30 },
    });
  },

  inviteSummary(signal?: AbortSignal): Promise<Result<{ summary: InviteSummary }>> {
    return request<{ summary: InviteSummary }>('/api/invites/summary', withSignal(signal));
  },

  claimInvite(input: { code: string; visitorId: string }): Promise<Result<{ ok: boolean; claim: { status: string } }>> {
    return request<{ ok: boolean; claim: { status: string } }>('/api/invites/claim', {
      method: 'POST',
      body: input,
    });
  },

  officialLikes(visitorId: string, signal?: AbortSignal): Promise<Result<{ likes: readonly OfficialLike[] }>> {
    const query = new URLSearchParams({ visitorId });
    return request<{ likes: readonly OfficialLike[] }>(`/api/official-likes?${query}`, withSignal(signal));
  },

  submitOfficialLike(input: {
    account: OfficialLike['account'];
    targetType: OfficialLike['targetType'];
    targetId: string;
    proofUrl: string;
    visitorId: string;
  }): Promise<Result<{ ok: boolean; like: OfficialLike }>> {
    return request<{ ok: boolean; like: OfficialLike }>('/api/official-likes', {
      method: 'POST',
      body: input,
    });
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

  updateProfile(input: {
    readonly displayName?: string;
    readonly bio?: string;
    readonly isPrivate?: boolean;
    readonly likedGalleryPublic?: boolean;
  }): Promise<Result<{ readonly ok: true; readonly profile: { readonly likedGalleryPublic: boolean } }>> {
    return request<{ readonly ok: true; readonly profile: { readonly likedGalleryPublic: boolean } }>('/api/profile', {
      method: 'PUT',
      body: input,
    });
  },

  uploadProfileArt(input: {
    readonly filename: string;
    readonly mime: string;
    readonly data: string;
  }): Promise<Result<ProfileArtUploadResult>> {
    return request<ProfileArtUploadResult>('/api/profile/arts', {
      method: 'POST',
      body: input,
    });
  },

  deleteProfileArt(id: string): Promise<Result<{ readonly ok: true }>> {
    return request<{ readonly ok: true }>(`/api/profile/arts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  notifications(limit = 30, signal?: AbortSignal): Promise<Result<NotificationsPayload>> {
    return request<NotificationsPayload>(`/api/notifications?limit=${limit}`, withSignal(signal));
  },

  markNotificationRead(id: string): Promise<Result<{ readonly ok: true; readonly marked: boolean; readonly unreadCount: number }>> {
    return request<{ readonly ok: true; readonly marked: boolean; readonly unreadCount: number }>('/api/notifications/read', {
      method: 'POST',
      body: { id },
    });
  },

  markAllNotificationsRead(): Promise<Result<{ readonly ok: true; readonly marked: number; readonly unreadCount: number }>> {
    return request<{ readonly ok: true; readonly marked: number; readonly unreadCount: number }>('/api/notifications/read-all', {
      method: 'POST',
      body: {},
    });
  },

  publicProfileDream(nick: string, signal?: AbortSignal): Promise<Result<ProfileDreamPayload>> {
    return request<ProfileDreamPayload>(
      `/api/profiles/${encodeURIComponent(nick)}/dream`,
      withSignal(signal),
    );
  },

  myDream(signal?: AbortSignal): Promise<Result<{ readonly nick: string; readonly dream: ProfileDream | null }>> {
    return request<{ readonly nick: string; readonly dream: ProfileDream | null }>(
      '/api/profile/dream',
      withSignal(signal),
    );
  },

  saveMyDream(input: SaveProfileDreamInput): Promise<Result<{ readonly ok: true; readonly dream: ProfileDream }>> {
    return request<{ readonly ok: true; readonly dream: ProfileDream }>('/api/profile/dream', {
      method: 'PUT',
      body: input,
    });
  },

  deleteMyDream(): Promise<Result<{ readonly ok: true }>> {
    return request<{ readonly ok: true }>('/api/profile/dream', {
      method: 'DELETE',
    });
  },

  async countriesList(signal?: AbortSignal): Promise<Result<readonly Country[]>> {
    const res = await request<{ readonly countries?: readonly Country[] } | readonly Country[]>(
      '/api/countries',
      withSignal(signal),
    );
    if (!res.ok) return res;
    const payload = res.value;
    if (Array.isArray(payload)) return ok(payload);
    if ('countries' in payload && Array.isArray(payload.countries)) return ok(payload.countries);
    return ok([]);
  },

  /**
   * Passkey sem link: o cadastro usa a sessão criada pelo código de 6 dígitos e
   * o login descobre a credencial no próprio navegador (`allowCredentials` vazio).
   */
  passkeyRegisterOptions(): Promise<Result<TwoFaPasskeyOptionsResponse>> {
    return request<TwoFaPasskeyOptionsResponse>('/api/2fa/passkey/register/options', {
      method: 'POST',
      body: {},
    });
  },

  passkeyRegisterVerify(input: {
    readonly credential: WebAuthnCredentialPayload;
  }): Promise<Result<TwoFaPasskeyVerifyResponse>> {
    return request<TwoFaPasskeyVerifyResponse>('/api/2fa/passkey/register/verify', {
      method: 'POST',
      body: input,
    });
  },

  passkeyLoginOptions(): Promise<Result<TwoFaPasskeyOptionsResponse>> {
    return request<TwoFaPasskeyOptionsResponse>('/api/2fa/passkey/login/options', {
      method: 'POST',
      body: {},
    });
  },

  passkeyLoginVerify(input: {
    readonly credential: WebAuthnCredentialPayload;
  }): Promise<Result<TwoFaPasskeyVerifyResponse>> {
    return request<TwoFaPasskeyVerifyResponse>('/api/2fa/passkey/login/verify', {
      method: 'POST',
      body: input,
    });
  },

  profileOnboarding(input: OnboardingInput): Promise<Result<OnboardingResponse>> {
    return request<OnboardingResponse>('/api/profile/onboarding', { method: 'POST', body: input });
  },

  twoFaCodeSend(input: {
    readonly phone: PhoneNumber;
    readonly country: CountryCode;
  }): Promise<Result<TwoFaCodeRequestResponse>> {
    return request<TwoFaCodeRequestResponse>('/api/2fa/code/send', {
      method: 'POST',
      body: input,
    });
  },

  twoFaCodeEnter(input: {
    readonly phone: PhoneNumber;
    readonly country: CountryCode;
    readonly code: string;
  }): Promise<Result<TwoFaPasskeyVerifyResponse>> {
    return request<TwoFaPasskeyVerifyResponse>('/api/2fa/code/enter', {
      method: 'POST',
      body: input,
    });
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
  /** Snapshot real do canal @maphrasquad (atualizado 1x por dia pelo cron). */
  channel(signal?: AbortSignal): Promise<Result<ChannelSnapshot>> {
    return request<ChannelSnapshot>('/api/channel', withSignal(signal));
  },

  /** Analytics mensais reais do canal oficial @MaphraMusic (inscritos + views por video). */
  analytics(signal?: AbortSignal): Promise<Result<MaphraAnalyticsSnapshot>> {
    return request<MaphraAnalyticsSnapshot>('/api/analytics/maphra', withSignal(signal));
  },

  rankings(
    kind: CommunityRankingKind,
    input: {
      visitorId?: string;
      song?: string;
      limit?: number;
      offset?: number;
      query?: string;
      /** `views` ordena por visualizações; `rating` (padrão) pela nota da comunidade. */
      sort?: 'rating' | 'views';
    } = {},
    signal?: AbortSignal,
  ): Promise<Result<CommunityRankingPage>> {
    const query = new URLSearchParams();
    if (input.visitorId !== undefined) query.set('visitorId', input.visitorId);
    if (input.song !== undefined) query.set('song', input.song);
    if (input.limit !== undefined) query.set('limit', String(input.limit));
    if (input.offset !== undefined) query.set('offset', String(input.offset));
    if (input.query !== undefined) query.set('q', input.query);
    if (input.sort !== undefined) query.set('sort', input.sort);
    const suffix = query.toString();
    return request<CommunityRankingPage>(`/api/rankings/${kind}${suffix.length > 0 ? `?${suffix}` : ''}`, withSignal(signal));
  },

  rankingBySong(
    songKey: string,
    visitorId: string,
    signal?: AbortSignal,
  ): Promise<Result<{
    song: string;
    signal: string;
    rankings: Readonly<Record<CommunityRankingKind, readonly CommunityRankingEntry[]>>;
  }>> {
    const query = new URLSearchParams({ visitorId });
    return request(
      `/api/songs/${encodeURIComponent(songKey)}/rankings?${query.toString()}`,
      withSignal(signal),
    );
  },

  /** Detalhe publico de um conteudo; 404 quando oculto ou excluido. */
  rankingContent(id: string, visitorId?: string, signal?: AbortSignal): Promise<Result<{ entry: CommunityRankingEntry }>> {
    const query = new URLSearchParams();
    if (visitorId !== undefined) query.set('visitorId', visitorId);
    const suffix = query.toString();
    return request<{ entry: CommunityRankingEntry }>(
      `/api/rankings/content/${encodeURIComponent(id)}${suffix.length > 0 ? `?${suffix}` : ''}`,
      withSignal(signal),
    );
  },

  /** Edicao pelo autor; a API valida propriedade e duplicidade. */
  updateRanking(input: {
    id: string;
    visitorId: string;
    patch: CommunityRankingPatch;
  }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(
      `/api/rankings/content/${encodeURIComponent(input.id)}`,
      { method: 'PATCH', body: { ...input.patch, visitorId: input.visitorId } },
    );
  },

  /** Exclusao logica pelo autor (avaliacoes sao preservadas). */
  removeRanking(input: { id: string; visitorId: string }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(
      `/api/rankings/content/${encodeURIComponent(input.id)}`,
      { method: 'DELETE', body: { visitorId: input.visitorId } },
    );
  },

  restoreRanking(input: { id: string; visitorId: string }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(
      `/api/rankings/content/${encodeURIComponent(input.id)}/restore`,
      { method: 'POST', body: { visitorId: input.visitorId } },
    );
  },

  /** Meus envios, inclusive oculto e excluido. */
  myRankings(
    input: { visitorId: string; limit?: number; offset?: number },
    signal?: AbortSignal,
  ): Promise<Result<{ entries: readonly CommunityRankingEntry[]; total: number; hasMore: boolean }>> {
    const query = new URLSearchParams({ visitorId: input.visitorId });
    if (input.limit !== undefined) query.set('limit', String(input.limit));
    if (input.offset !== undefined) query.set('offset', String(input.offset));
    return request<{ entries: readonly CommunityRankingEntry[]; total: number; hasMore: boolean }>(
      `/api/rankings/mine?${query.toString()}`,
      withSignal(signal),
    );
  },

  /** Avalia 1..5 estrelas; o servidor recusa o próprio envio e atualiza a nota. */
  rateRanking(input: { id: string; stars: number; visitorId: string }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/content/${input.id}/rating`, {
      method: 'POST',
      body: { stars: input.stars, visitorId: input.visitorId },
    });
  },

  /** Envia um conteúdo para o ranking do tipo escolhido. */
  submitRanking(input: {
    kind: CommunityRankingKind;
    title: string;
    author: string;
    url: string;
    songKey?: string | null;
    /** Associacoes de musicas sao opcionais; os limites maximos dependem da categoria. */
    songKeys?: readonly string[];
    description?: string;
    credits?: string | null;
    thumbnail?: string | null;
    visitorId: string;
  }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry }>(`/api/rankings/${input.kind}`, {
      method: 'POST',
      body: {
        title: input.title,
        author: input.author,
        url: input.url,
        songKey: input.songKey ?? null,
        songKeys: input.songKeys ?? (input.songKey ? [input.songKey] : []),
        description: input.description ?? '',
        credits: input.credits ?? null,
        thumbnail: input.thumbnail ?? null,
        visitorId: input.visitorId,
      },
    });
  },

  /**
   * Cadastra um video colando **so** o link do YouTube.
   *
   * O servidor busca titulo, canal, capa e visualizacoes e valida pelo titulo
   * se o video e da MAPHRA e da categoria escolhida. A sessao do site e
   * obrigatoria: sem login a API responde 401 e nada e gravado.
   */
  submitRankingByUrl(input: {
    kind: CommunityRankingKind;
    url: string;
  }): Promise<Result<{ ok: boolean; entry: CommunityRankingEntry; video: SubmittedVideo }>> {
    return request<{ ok: boolean; entry: CommunityRankingEntry; video: SubmittedVideo }>(
      `/api/rankings/${input.kind}/youtube`,
      { method: 'POST', body: { url: input.url } },
    );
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

  searchRankings(query: string, signal?: AbortSignal): Promise<Result<{ entries: readonly CommunityRankingEntry[] }>> {
    return request<{ entries: readonly CommunityRankingEntry[] }>(
      `/api/search/rankings?q=${encodeURIComponent(query)}`,
      withSignal(signal),
    );
  },

  /** `GET /api/forum/categories` responde `{ categories }`. */
  forumCategories(signal?: AbortSignal): Promise<Result<readonly ForumCategory[]>> {
    return request<{ readonly categories: readonly ForumCategory[] }>('/api/forum/categories', withSignal(signal)).then(
      (result) => (result.ok ? ok(result.value.categories) : result),
    );
  },

  forumTopics(
    params: { category?: string; query?: string; sort?: string; page?: number; limit?: number },
    signal?: AbortSignal,
  ): Promise<Result<ForumTopicsPayload>> {
    const query = new URLSearchParams();
    if (params.category !== undefined && params.category !== '') query.set('category', params.category);
    if (params.query !== undefined && params.query !== '') query.set('q', params.query);
    if (params.sort !== undefined) query.set('sort', params.sort);
    if (params.page !== undefined) query.set('page', String(params.page));
    if (params.limit !== undefined) query.set('limit', String(params.limit));
    const suffix = query.size > 0 ? `?${query.toString()}` : '';
    return request<ForumTopicsPayload>(`/api/forum/topics${suffix}`, withSignal(signal));
  },

  /** `GET /api/forum/topics/:id` responde `{ topic }`. */
  forumTopic(id: string, signal?: AbortSignal): Promise<Result<ForumTopic>> {
    return request<{ readonly topic: ForumTopic }>(
      `/api/forum/topics/${encodeURIComponent(id)}`,
      withSignal(signal),
    ).then((result) => (result.ok ? ok(result.value.topic) : result));
  },

  /** `GET /api/forum/topics/:id/replies` responde `{ replies }` em arvore. */
  forumReplies(id: string, signal?: AbortSignal): Promise<Result<readonly ForumReply[]>> {
    return request<{ readonly replies: readonly ForumReply[] }>(
      `/api/forum/topics/${encodeURIComponent(id)}/replies`,
      withSignal(signal),
    ).then((result) => (result.ok ? ok(result.value.replies) : result));
  },

  forumCreateTopic(input: {
    readonly categoryId: string;
    readonly title: string;
    readonly body: string;
  }): Promise<Result<ForumTopic>> {
    return request<{ readonly ok: true; readonly topic: ForumTopic }>('/api/forum/topics', {
      method: 'POST',
      body: input,
    }).then((result) => (result.ok ? ok(result.value.topic) : result));
  },

  forumCreateReply(
    topicId: string,
    input: { readonly body: string; readonly parentId?: string | null },
  ): Promise<Result<ForumReply>> {
    return request<{ readonly ok: true; readonly reply: ForumReply }>(
      `/api/forum/topics/${encodeURIComponent(topicId)}/replies`,
      { method: 'POST', body: input },
    ).then((result) => (result.ok ? ok(result.value.reply) : result));
  },

  forumVote(input: {
    readonly targetType: 'topic' | 'reply';
    readonly targetId: string;
    readonly value: ForumVote;
  }): Promise<Result<ForumVoteState>> {
    return request<{ readonly ok: true; readonly vote: ForumVoteState }>('/api/forum/votes', {
      method: 'PUT',
      body: input,
    }).then((result) => (result.ok ? ok(result.value.vote) : result));
  },

  forumReport(input: {
    readonly targetType: 'topic' | 'reply';
    readonly targetId: string;
    readonly reason: ForumReportReason;
    readonly details?: string;
  }): Promise<Result<unknown>> {
    return request<unknown>('/api/forum/reports', { method: 'POST', body: input });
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

  duels(signal?: AbortSignal): Promise<Result<VocalDuelPayload>> {
    return request<VocalDuelPayload>('/api/duels', withSignal(signal));
  },

  voteDuel(input: { readonly duelId: string; readonly choice: DuelChoice }): Promise<Result<{ readonly duel: VocalDuelView; readonly summary: VocalDuelSummary }>> {
    return request<{ readonly duel: VocalDuelView; readonly summary: VocalDuelSummary }>('/api/duels/vote', {
      method: 'POST',
      body: input,
    });
  },

  clearDuelVote(duelId: string): Promise<Result<{ readonly duel: VocalDuelView; readonly summary: VocalDuelSummary }>> {
    return request<{ readonly duel: VocalDuelView; readonly summary: VocalDuelSummary }>(
      `/api/duels/vote/${encodeURIComponent(duelId)}`,
      { method: 'DELETE' },
    );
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
  readonly limit: number;
  readonly pages: number;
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
