export type SocialPlatform = 'youtube' | 'instagram' | 'tiktok';
export type MetricValue = number | string | null;

/**
 * De onde o dado veio.
 *
 * `social-network-api` = API normalizada (mock local em testes, integração
 * autorizada em produção). `youtube-public` = leitura pública do canal no
 * YouTube (sem API key, sem OAuth).
 */
export type SocialDataSource = 'social-network-api' | 'youtube-public';

export function isSocialDataSource(value: unknown): value is SocialDataSource {
  return value === 'social-network-api' || value === 'youtube-public';
}

export interface SocialContent {
  platform: SocialPlatform;
  contentId: string;
  accountId: string;
  contentType: 'video' | 'reel' | 'short' | 'post';
  title: string;
  description: string;
  permalink: string;
  publishedAt: string;
  thumbnailUrl: string | null;
  metrics: {
    views: number | null;
    reach: number | null;
    impressions: number | null;
    likes: number | null;
    comments: number | null;
    shares: number | null;
    saves: number | null;
  };
  metricsAvailability: 'public' | 'authorized' | 'unavailable';
  collectedAt: string;
}

export interface AccountAnalytics {
  platform: SocialPlatform;
  accountId: string;
  period: { since: string; until: string };
  followers: { current: number | null; gained: number | null; lost: number | null };
  audience: { reach: number | null; impressions: number | null; profileViews: number | null };
  engagement: { likes: number | null; comments: number | null; shares: number | null };
  metricsAvailability: 'public' | 'authorized' | 'unavailable';
  collectedAt: string;
  /**
   * Números públicos do perfil (o que a página do canal mostra para qualquer
   * visitante). Só existe quando a fonte é `youtube-public`; `reach`,
   * `impressions` e `profileViews` continuam `null` porque o YouTube não os
   * expõe sem autorização — nada aqui é estimado.
   */
  publicProfile?: PublicProfile;
}

export interface PublicProfile {
  readonly displayName: string;
  readonly subscribers: number | null;
  readonly videos: number | null;
  readonly totalViews: number | null;
  readonly joinedLabel: string | null;
  readonly canonicalUrl: string;
  /** Video público com contagem arredondada pelo YouTube (ex.: "863 mil"). */
  readonly subscribersLabel: string | null;
  /** Agregado real do que está no feed (os últimos vídeos), dentro do período. */
  readonly period: {
    readonly videos: number;
    readonly views: number;
    readonly likes: number;
  };
}

export interface ApiEnvelope<T> {
  schemaVersion: '1.0.0';
  source: SocialDataSource;
  generatedAt: string;
  data: T;
}

export interface SocialApi {
  listContent(platform: SocialPlatform, limit?: number): Promise<ApiEnvelope<SocialContent[]>>;
  getAccountAnalytics(platform: SocialPlatform, accountId: string, since: string, until: string): Promise<ApiEnvelope<AccountAnalytics>>;
}

export function isSocialPlatform(value: unknown): value is SocialPlatform {
  return value === 'youtube' || value === 'instagram' || value === 'tiktok';
}

export function assertContentEnvelope(value: unknown): asserts value is ApiEnvelope<SocialContent[]> {
  if (!value || typeof value !== 'object') throw new Error('INVALID_RESPONSE');
  const v = value as ApiEnvelope<unknown>;
  if (v.schemaVersion !== '1.0.0' || !isSocialDataSource(v.source) || !Array.isArray(v.data)) throw new Error('INVALID_RESPONSE');
  for (const item of v.data) {
    if (!item || typeof item !== 'object') throw new Error('INVALID_CONTENT');
    const c = item as SocialContent;
    if (!isSocialPlatform(c.platform) || typeof c.contentId !== 'string' ||
      typeof c.accountId !== 'string' || typeof c.title !== 'string' ||
      typeof c.description !== 'string' || typeof c.permalink !== 'string' ||
      typeof c.publishedAt !== 'string' || !c.metrics || typeof c.metrics.views !== 'number' && c.metrics.views !== null) {
      throw new Error('INVALID_CONTENT');
    }
  }
}

export function assertAnalyticsEnvelope(value: unknown): asserts value is ApiEnvelope<AccountAnalytics> {
  if (!value || typeof value !== 'object') throw new Error('INVALID_RESPONSE');
  const v = value as ApiEnvelope<unknown>;
  if (v.schemaVersion !== '1.0.0' || !isSocialDataSource(v.source) || !v.data || typeof v.data !== 'object') throw new Error('INVALID_RESPONSE');
  const d = v.data as AccountAnalytics;
  if (!isSocialPlatform(d.platform) || typeof d.accountId !== 'string' ||
    typeof d.period?.since !== 'string' || typeof d.period?.until !== 'string' ||
    typeof d.followers?.current !== 'number' && d.followers?.current !== null ||
    typeof d.audience?.reach !== 'number' && d.audience?.reach !== null) throw new Error('INVALID_ANALYTICS');
}
