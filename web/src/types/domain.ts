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
  readonly embed?: string;
}

/** Item de data/reaction-compilations.json. */
export interface ReactionCompilation {
  readonly id: string;
  readonly title: string;
  readonly song: string;
  readonly band: string;
  readonly channel: string;
  readonly channelUrl: string;
  readonly publishedAt: string;
  readonly url: string;
  readonly embed: string;
  readonly thumbnail: string;
  readonly rule: string;
}

export type ChallengeKind = 'visual' | 'vocal';
export type ChallengeStatus = 'draft' | 'open' | 'judging' | 'closed';
export type ChallengeEntryStatus = 'pending' | 'approved' | 'rejected' | 'hidden';

export interface ChallengeEntry {
  readonly id: string;
  readonly challengeId: string;
  readonly title: string;
  readonly url: string;
  readonly status: ChallengeEntryStatus;
  readonly votes: number;
  readonly average: number;
  readonly isMine: boolean;
  readonly myStars: number;
  readonly createdAt: string;
}

export interface Challenge {
  readonly id: string;
  readonly kind: ChallengeKind;
  readonly title: string;
  readonly brief: string;
  readonly rules: string;
  readonly songKey: string | null;
  readonly status: ChallengeStatus;
  readonly opensAt: string | null;
  readonly closesAt: string | null;
  readonly acceptsEntries: boolean;
  readonly acceptsVotes: boolean;
  readonly winnerEntryId: string | null;
  readonly entries: readonly ChallengeEntry[];
}

export interface ChallengesPayload {
  readonly signal: string;
  readonly challenges: readonly Challenge[];
}

export interface Invite {
  readonly id: string;
  readonly code: string;
  readonly inviterId: string;
  readonly status: 'active' | 'revoked';
  readonly maxUses: number;
  readonly uses: number;
  readonly createdAt: string;
  readonly expiresAt: string;
}

export interface InviteSummary {
  readonly inviterId: string;
  readonly invites: number;
  readonly users: number;
  readonly claims: { readonly pending: number; readonly approved: number; readonly rejected: number };
}

export interface OfficialLike {
  readonly id: string;
  readonly account: 'instagram' | 'x' | 'youtube' | 'tiktok';
  readonly targetType: 'post' | 'comment' | 'reaction' | 'topic' | 'ranking' | 'gallery';
  readonly targetId: string;
  readonly proofUrl: string;
  readonly status: 'pending' | 'approved' | 'rejected';
  readonly rewardPoints: number;
  readonly submittedBy: string;
  readonly createdAt: string;
  readonly reviewedAt: string | null;
  readonly reviewedBy: string | null;
  readonly note: string;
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
export interface ProfileDreamSummary {
  readonly headline: string;
  readonly referenceVideoId: string | null;
  readonly dreamFeat: readonly string[];
  readonly bonusFeat: readonly string[];
  readonly updatedAt: string;
}

export interface ProfileDream extends ProfileDreamSummary {
  readonly story: string;
  readonly referenceUrl: string | null;
  readonly referenceTitle: string | null;
}

export interface ProfileDreamPayload {
  readonly profile: {
    readonly nick: string;
    readonly displayName: string;
    readonly isPrivate: boolean;
    readonly owner: boolean;
  };
  readonly dream: ProfileDream | null;
}

export interface SaveProfileDreamInput {
  readonly headline: string;
  readonly story: string;
  readonly dreamFeat: readonly string[];
  readonly bonusFeat: readonly string[];
  readonly referenceUrl: string | null;
  readonly referenceTitle: string | null;
}

export interface PublicProfile extends ProfileSummary {
  readonly joinedAt?: string;
  readonly favoriteSongId?: string | null;
  /** Favorita atual da pessoa (null quando não escolheu). */
  readonly favorite?: ProfileFavorite | null;
  /** Resumo do "MY DREAM" do perfil (null quando ainda não escreveu). */
  readonly dream?: ProfileDreamSummary | null;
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
  readonly pt?: string;
  readonly en?: string;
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

/**
 * O forum da API guarda autor e categoria como objetos aninhados (nao como
 * ids soltos): a tela precisa do nick e do nome legivel sem uma segunda
 * requisicao por item. Os tipos abaixo seguem a resposta real de
 * `GET /api/forum/topics` — confirmada contra a API na :8118.
 */
export interface ForumAuthor {
  readonly id: string;
  readonly name: string;
  readonly nick: string | null;
}

export interface ForumCategory {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  /** So aparece dentro de uma discussao/resposta. */
  readonly slug?: string;
  readonly sortOrder?: number;
  /** Presente na lista de categorias quando a API conta as discussoes. */
  readonly topicCount?: number;
}

/** -1 contra, 0 sem voto, 1 a favor. */
export type ForumVote = -1 | 0 | 1;

export type ForumStatus = 'published' | 'hidden' | 'deleted';

export interface ForumTopic {
  readonly id: string;
  readonly category: ForumCategory;
  readonly title: string;
  readonly body: string;
  readonly author: ForumAuthor;
  readonly status: ForumStatus;
  readonly replyCount: number;
  readonly voteCount: number;
  readonly score: number;
  readonly myVote: ForumVote;
  readonly createdAt: string;
  readonly updatedAt: string | null;
}

export interface ForumReply {
  readonly id: string;
  readonly topicId: string;
  readonly parentId: string | null;
  /** 0 = resposta de primeiro nivel; a API limita o encadeamento. */
  readonly depth: number;
  readonly body: string;
  readonly author: ForumAuthor;
  readonly status: ForumStatus;
  readonly voteCount: number;
  readonly score: number;
  readonly myVote: ForumVote;
  readonly createdAt: string;
  readonly updatedAt: string | null;
  readonly replies: readonly ForumReply[];
}

export interface ForumVoteState {
  readonly voteCount: number;
  readonly score: number;
  readonly myVote: ForumVote;
}

export type ForumReportReason =
  | 'spam'
  | 'harassment'
  | 'hate'
  | 'sexual'
  | 'violence'
  | 'misinformation'
  | 'other';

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
 * Rankings independentes da comunidade (#38). Cada tipo e um ranking proprio —
 * nunca se misturam. Espelha `RANKING_KINDS` de `server/rankings.ts`.
 */
export type CommunityRankingKind = 'technical_analysis' | 'remix' | 'mashup' | 'reaction' | 'music_video';

/** Plataformas reconhecidas na normalizacao de URL (`server/rankings.ts`). */
export type CommunityRankingPlatform =
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'x'
  | 'soundcloud'
  | 'spotify'
  | 'vimeo'
  | 'bandcamp'
  | 'other';

/** Musica ligada ao conteudo, na ordem enviada (Mashup aceita varias). */
export interface CommunityRankingSong {
  readonly key: string;
  readonly position: number;
}

export interface CommunityRankingEntry {
  readonly id: string;
  readonly kind: CommunityRankingKind;
  readonly title: string;
  readonly author: string;
  readonly url: string;
  /** URL canonica por plataforma — e a chave de duplicidade. */
  readonly canonicalUrl: string;
  readonly platform: CommunityRankingPlatform;
  readonly externalId: string | null;
  readonly description: string;
  readonly credits: string;
  readonly metadata: Readonly<Record<string, string | number | boolean | null>>;
  readonly presentationImage: string | null;
  readonly thumbnailUrl: string | null;
  readonly thumbnail: string | null;
  /** Musica principal (primeira da lista), por compatibilidade. */
  readonly songKey: string | null;
  readonly songKeys: readonly string[];
  readonly songs: readonly CommunityRankingSong[];
  readonly status: 'published' | 'hidden';
  readonly reviewStatus: 'pending' | 'approved' | 'rejected';
  readonly createdAt: string;
  readonly updatedAt: string | null;
  /** Preenchido quando o autor excluiu (soft delete). */
  readonly deletedAt: string | null;
  /** Visualizacoes na plataforma de origem (0 quando o conteudo nao tem o dado). */
  readonly views: number;
  readonly reviews: number;
  readonly average: number;
  /** Media com menos de 3 avaliacoes nao e consenso (o servidor decide). */
  readonly hasConsensus: boolean;
  readonly submittedByUserId?: string | null;
  readonly isMine: boolean;
  readonly myStars: number;
}

/**
 * Video lido do YouTube no cadastro por link (`POST /api/rankings/<kind>/youtube`).
 * E o que o servidor viu no video, nao o que o usuario digitou.
 */
export interface SubmittedVideo {
  readonly id: string;
  readonly title: string;
  readonly channel: string;
  readonly views: number | null;
}

/** Pagina de listagem: `total`/`hasMore` vem do servidor, nao do cliente. */
export interface CommunityRankingPage {
  readonly kind: CommunityRankingKind;
  readonly signal: string;
  readonly top: readonly CommunityRankingEntry[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly hasMore: boolean;
}

/** Campos editaveis pelo autor; o tipo nunca muda depois do envio. */
export interface CommunityRankingPatch {
  readonly title?: string;
  readonly author?: string;
  readonly url?: string;
  readonly description?: string;
  readonly credits?: string | null;
  readonly thumbnail?: string | null;
  readonly songKeys?: readonly string[];
}

/** Codigos estaveis de erro devolvidos pela API dos rankings. */
export type CommunityRankingErrorCode =
  | 'validation'
  | 'identity_required'
  | 'not_found'
  | 'duplicate'
  | 'rate_limit'
  | 'forbidden'
  | 'invalid_rating'
  | 'payload_too_large';

export interface CommunityRankingTopPayload {
  readonly kind: CommunityRankingKind;
  readonly signal: string;
  readonly top: readonly CommunityRankingEntry[];
}

/* ------------------------- 2FA passwordless / conta ---------------------- */

export type PhoneNumber = string & { readonly __brand: 'PhoneNumber' };
export type CountryCode = string & { readonly __brand: 'CountryCode' };
export type UserAlias = string & { readonly __brand: 'UserAlias' };

export type TwoFaPasskeyMode = 'registration' | 'authentication';

export interface TwoFaRequestInput {
  readonly phone: PhoneNumber;
  readonly country: CountryCode;
}


export interface WebAuthnDescriptorJSON {
  readonly id: string;
  readonly type?: PublicKeyCredentialType;
  readonly transports?: readonly AuthenticatorTransport[];
}

export interface WebAuthnCreationOptionsJSON {
  readonly challenge: string;
  readonly rp: { readonly id: string; readonly name: string };
  readonly user: { readonly id: string; readonly name: string; readonly displayName: string };
  readonly pubKeyCredParams: readonly PublicKeyCredentialParameters[];
  readonly timeout?: number;
  readonly attestation?: AttestationConveyancePreference;
  readonly excludeCredentials?: readonly WebAuthnDescriptorJSON[];
  readonly authenticatorSelection?: AuthenticatorSelectionCriteria;
}

export interface WebAuthnRequestOptionsJSON {
  readonly challenge: string;
  readonly rpId?: string;
  readonly allowCredentials?: readonly WebAuthnDescriptorJSON[];
  readonly timeout?: number;
  readonly userVerification?: UserVerificationRequirement;
}

export interface TwoFaPasskeyOptionsResponse {
  readonly mode: TwoFaPasskeyMode;
  readonly options: WebAuthnCreationOptionsJSON | WebAuthnRequestOptionsJSON;
}

export interface WebAuthnCredentialPayload {
  readonly id: string;
  readonly rawId: string;
  readonly type: string;
  readonly authenticatorAttachment: string | null;
  readonly clientExtensionResults: AuthenticationExtensionsClientOutputs;
  readonly response:
    | {
        readonly clientDataJSON: string;
        readonly attestationObject: string;
        readonly transports: readonly string[] | undefined;
      }
    | {
        readonly clientDataJSON: string;
        readonly authenticatorData: string;
        readonly signature: string;
        readonly userHandle: string | undefined;
      };
}

export interface TwoFaPasskeyVerifyResponse {
  readonly ok: boolean;
  readonly created?: boolean;
  readonly needsAlias: boolean;
  readonly country?: string;
  readonly user: SessionUser | null;
}

export interface TwoFaCodeRequestResponse {
  readonly ok: boolean;
  readonly sent: boolean;
  readonly expiresAt?: string;
}

export interface OnboardingInput {
  readonly alias: UserAlias;
  readonly country: CountryCode;
}

export interface OnboardingResponse {
  readonly ok: boolean;
  readonly profile: {
    readonly nick: string;
    readonly displayName: string;
    readonly country: string;
    readonly isPrivate: boolean;
  };
  readonly route: string;
}


/* ------------------------- duelos vocais (/duels/) ----------------------- */



export type DuelChoice = 'rival' | 'maphra';

export type DuelCategory = 'nu-metal' | 'modern-metal' | 'symphonic-metal' | 'metalcore' | 'rock-metal';



export interface VocalDuelView {

  readonly id: string;

  readonly order: number;

  readonly rivalName: string;

  readonly band: string;

  readonly category: DuelCategory;

  readonly stylePt: string;

  readonly styleEn: string;

  readonly country: string;

  readonly rivalVotes: number;

  readonly maphraVotes: number;

  readonly totalVotes: number;

  readonly rivalPercent: number;

  readonly maphraPercent: number;

  readonly myChoice: DuelChoice | null;

}



export interface VocalDuelSummary {

  readonly totalDuels: number;

  readonly totalVotes: number;

  readonly maphraVotes: number;

  readonly rivalVotes: number;

  readonly myVotes: number;

}



export interface VocalDuelPayload {

  readonly summary: VocalDuelSummary;

  readonly duels: readonly VocalDuelView[];

}



export interface ProfileDuelPick {

  readonly duelId: string;

  readonly order: number;

  readonly rivalName: string;

  readonly band: string;

  readonly category: DuelCategory;

  readonly choice: DuelChoice;

  readonly updatedAt: string;

}



export interface ProfileDuelPicksSummary {

  readonly total: number;

  readonly maphraCount: number;

  readonly rivalCount: number;

  readonly items: readonly ProfileDuelPick[];

}



export interface LikedGalleryItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly album: string | null;
  readonly likedAt: string;
  readonly kind: 'gallery' | 'art';
}

export interface ProfileArtUploadResult {
  readonly ok: true;
  readonly art: {
    readonly id: string;
    readonly filename: string;
    readonly mime: 'image/webp' | 'image/jpeg';
    readonly size: number;
    readonly originalSize: number;
    readonly savedBytes: number;
    readonly width: number;
    readonly height: number;
    readonly format: 'webp' | 'jpeg';
    readonly originalDeleted: boolean;
    readonly created_at: string;
    readonly url: string;
  };
}

export type NotificationKind =
  | 'gallery_like'
  | 'friend_request'
  | 'friend_accepted'
  | 'forum_reply'
  | 'system';

export interface NotificationItem {
  readonly id: string;
  readonly recipientId: string;
  readonly actorId: string | null;
  readonly kind: NotificationKind;
  readonly title: string;
  readonly body: string;
  readonly href: string | null;
  readonly readAt: string | null;
  readonly createdAt: string;
}

export interface NotificationsPayload {
  readonly notifications: readonly NotificationItem[];
  readonly unreadCount: number;
}
