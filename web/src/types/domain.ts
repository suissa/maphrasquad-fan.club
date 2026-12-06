/**
 * Tipos do dominio do maphrasquad.
 *
 * Espelham os JSONs gerados pelo pipeline atual (data/site.json,
 * data/analysis.json, data/suggestions.json, data/reaction-compilations.json)
 * e os contratos JSON da API em server/. Nenhum campo e opcional "por
 * conveniencia": quando o dado pode vir ausente na fonte, o campo e nullable.
 */

/* ------------------------------- catalogo ------------------------------- */

export interface Reaction {
  readonly rank: number;
  readonly id: string;
  readonly title: string;
  readonly channel: string;
  readonly channelId: string;
  readonly avatar: string | null;
  readonly views: number;
  readonly viewsText: string;
  readonly published: string;
  readonly lengthSeconds: number;
  readonly length: string;
  readonly thumb: string;
  readonly thumbFallback: string;
  readonly url: string;
  readonly embed: string;
}

export interface Song {
  readonly key: string;
  readonly id: string;
  readonly title: string;
  readonly artist: string;
  readonly song: string;
  readonly views: number;
  readonly lengthSeconds: number;
  readonly publish: string;
  readonly channel: string;
  readonly channelId: string;
  readonly avatar: string | null;
  readonly thumb: string;
  readonly thumbFallback: string;
  readonly url: string;
  readonly embed: string;
  readonly totalReactions: number;
  readonly totalViewsReactions: number;
  readonly reactions: readonly Reaction[];
}

export interface Channel {
  readonly name: string;
  readonly channelId: string;
  readonly avatar: string | null;
}

export interface Totals {
  readonly songs: number;
  readonly reactions: number;
  readonly views: number;
}

export interface SiteCatalog {
  readonly generatedAt: string;
  readonly channel: Channel;
  readonly totals: Totals;
  readonly songs: readonly Song[];
}

/** Item de data/analysis.json (canal que analisou um cover). */
export interface AnalysisEntry extends Reaction {
  readonly songKey: string;
}

/** Item de data/suggestions.json (musica sugerida para cover). */
export interface Suggestion {
  readonly id: string;
  readonly artist: string;
  readonly song: string;
  readonly title: string;
  readonly year: number;
  readonly why: string;
  readonly tags: readonly string[];
  readonly channel: string;
  readonly views: number;
  readonly lengthSeconds: number;
  readonly publish: string;
  readonly thumb: string;
  readonly thumbFallback?: string;
  readonly url: string;
}

/** Item de data/reaction-compilations.json. */
export interface ReactionCompilation {
  readonly id: string;
  readonly title: string;
  readonly channel: string;
  readonly views: number;
  readonly lengthSeconds: number;
  readonly publish: string;
  readonly thumb: string;
  readonly url: string;
  readonly embed?: string;
}

/* ------------------------------- comunidade ------------------------------ */

export type CommunityScope = 'reaction' | 'gallery' | 'blog' | 'timeline';

export interface HeartState {
  readonly count: number;
  readonly mine: boolean;
}

export interface RatingState {
  readonly avg: number;
  readonly count: number;
  readonly mine: number;
}

export interface Comment {
  readonly id: string;
  readonly scope: string;
  readonly target: string;
  readonly author: string;
  readonly body: string;
  readonly created_at: string;
  readonly likes?: number;
}

export interface CommunitySummary {
  readonly hearts: number;
  readonly comments: number;
  readonly ratings: RatingState;
}

export interface CommunityPayload {
  readonly hearts?: HeartState;
  readonly ratings?: RatingState;
  readonly comments?: readonly Comment[];
}

/* --------------------------------- perfil -------------------------------- */

export type Visibility = 'public' | 'friends' | 'private';

export interface ProfileSummary {
  readonly nick: string | null;
  readonly displayName: string | null;
  readonly bio: string | null;
  readonly isPrivate: boolean;
  readonly country: string | null;
  readonly avatarUrl: string | null;
  readonly friendsVisibility: Visibility;
}

/**
 * Favorita de um perfil, como a API devolve desde o commit `92a42df`:
 * `GET /api/profiles/:nick` e `GET /api/profile` trazem `favorite`.
 * `url` já vem como `/{key}.html`.
 */
export interface ProfileFavorite {
  /** Id do cover (chave do catálogo). Use este para qualquer chave/rota interna. */
  readonly id: string;
  readonly title: string;
  readonly artist: string;
  readonly song: string;
  /** Página estática já montada pelo servidor (`/unethical.html`). */
  readonly page: string;
  /** Link do vídeo — só para abrir/embutir, nunca como chave. */
  readonly youtubeUrl: string;
  /** Capa pronta (`/assets/covers/<arquivo>.jpg`): não monte a URL por conta própria. */
  readonly image: string;
  readonly votes: number;
}

/** Resposta de GET /api/profiles/:nick (JSON da API, camelCase). */
export interface PublicProfile extends ProfileSummary {
  readonly joinedAt?: string;
  readonly favoriteSongId?: string | null;
  /** Favorita atual da pessoa (null quando não escolheu). */
  readonly favorite?: ProfileFavorite | null;
}

/** Resposta de GET /api/alias/check. */
export interface AliasCheck {
  readonly available: boolean;
  readonly reason?: string;
}

export interface SessionUser {
  readonly id: string;
  readonly email?: string;
  readonly phone?: string;
  readonly nick?: string | null;
  readonly admin?: boolean;
}

export interface AuthMe {
  readonly user: SessionUser | null;
}

export interface ArtItem {
  readonly id: string;
  readonly filename: string | null;
  readonly created_at: string;
}

export interface MomentItem {
  readonly id: string;
  readonly label: string;
  readonly coverId: string | null;
}

export interface KarmaReaction {
  readonly id: string;
  readonly target: string;
  readonly rating: number;
  readonly created_at: string;
  readonly songKey?: string;
}

export interface Country {
  readonly code: string;
  readonly name: string;
  readonly flag?: string;
}

/* -------------------------------- timeline ------------------------------- */

export interface TimelinePost {
  readonly id: string;
  readonly body: string;
  readonly visibility: Visibility;
  readonly createdAt: string;
  readonly nick: string | null;
  readonly songId: string | null;
  readonly artId: string | null;
  readonly hearts?: number;
}

export interface TimelineFeed {
  readonly posts: readonly TimelinePost[];
}

export interface SearchPost {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly tags: readonly string[];
  readonly nick: string | null;
  /** ISO — a API devolve, usado para ordenar a timeline. */
  readonly createdAt: string;
}

/* ---------------------------------- forum -------------------------------- */

export interface ForumCategory {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly topicCount?: number;
}

export interface ForumTopic {
  readonly id: string;
  readonly categoryId: string;
  readonly title: string;
  readonly body: string;
  readonly author: string;
  readonly votes: number;
  readonly replies: number;
  readonly createdAt: string;
}

export interface ForumReply {
  readonly id: string;
  readonly topicId: string;
  readonly parentId: string | null;
  readonly body: string;
  readonly author: string;
  readonly votes: number;
  readonly createdAt: string;
}

/* -------------------------------- rankings ------------------------------- */

export type RankingKind = 'taste' | 'content' | 'reactions';

export interface RankingEntry {
  readonly id: string;
  readonly position: number;
  readonly label: string;
  readonly score: number;
  readonly nick?: string | null;
}

/* -------------------------------- search --------------------------------- */

export interface SearchIndexItem {
  readonly type: string;
  readonly title: string;
  readonly description: string;
  readonly content?: string;
  readonly tags?: readonly string[];
  readonly url: string;
}

/* -------------------------------- utils ---------------------------------- */

/** Codigo de item de midia (cover, arte ou momento) usado como chave de voto. */
export type MediaId = string;

/** Par de scope/target usado por hearts, ratings e comentarios. */
export interface CommunityTarget {
  readonly scope: CommunityScope;
  readonly target: string;
}

/* -------------------------------- rankings ------------------------------- */

/**
 * Rankings independentes da comunidade (#38). Cada tipo e um ranking próprio —
 * nunca se misturam. Espelha `RANKING_KINDS` de `server/rankings.ts`.
 */
export type CommunityRankingKind = 'technical_analysis' | 'remix' | 'mashup';

export interface CommunityRankingEntry {
  readonly id: string;
  readonly kind: CommunityRankingKind;
  readonly title: string;
  readonly author: string;
  readonly url: string;
  readonly platform: string;
  readonly externalId: string | null;
  readonly description: string;
  readonly credits: string;
  readonly metadata: Readonly<Record<string, string | number | boolean | null>>;
  readonly presentationImage: string | null;
  readonly thumbnailUrl: string | null;
  readonly songKey: string | null;
  readonly songKeys: readonly string[];
  readonly status: 'published' | 'hidden';
  readonly reviewStatus: 'pending' | 'approved' | 'rejected';
  readonly deletedAt: string | null;
  readonly createdAt: string;
  readonly updatedAt: string | null;
  readonly reviews: number;
  readonly average: number;
  /** Média com menos de 3 avaliações não é consenso (o servidor decide). */
  readonly hasConsensus: boolean;
  readonly isMine: boolean;
  readonly myStars: number;
}

export interface CommunityRankingTopPayload {
  readonly kind: CommunityRankingKind;
  readonly signal: string;
  readonly top: readonly CommunityRankingEntry[];
  readonly page?: {
    readonly total: number;
    readonly offset: number;
    readonly limit: number;
    readonly hasMore: boolean;
  };
}

export interface CommunityRankingSearchPayload {
  readonly entries: readonly CommunityRankingEntry[];
}
