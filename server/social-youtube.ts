/**
 * Leitura PUBLICA do canal do YouTube — dados reais, sem API key e sem OAuth.
 *
 * Antes o MCP so falava com a "Social Network API" normalizada, que em
 * desenvolvimento e o mock (`server/social-mock.ts`): titulos "(youtube)" e
 * numeros inventados. Este adaptador busca o que a pagina do canal mostra para
 * qualquer visitante:
 *
 *   - `feeds/videos.xml`  -> video, titulo, publicado em (ISO), views e likes
 *   - pagina `/about`     -> inscritos, total de videos, views totais, data de criacao
 *
 * O que o YouTube NAO expoe publicamente (alcance, impressoes, comentarios,
 * compartilhamentos) fica `null` com `metricsAvailability: 'public'` — nada e
 * estimado. Alcance real exige a YouTube Analytics API com OAuth do dono.
 */
import type {
  AccountAnalytics,
  ApiEnvelope,
  PublicProfile,
  SocialApi,
  SocialContent,
  SocialPlatform,
} from './social-contract.js';

declare const brand: unique symbol;

/** Etiqueta nominal: handle (`@MaphraMusic`) ou id de canal (`UC...`). */
type Branded<Value, Tag extends string> = Value & { readonly [brand]: Tag };
export type ChannelHandle = Branded<string, 'ChannelHandle'>;
export type ChannelId = Branded<string, 'ChannelId'>;

const ORIGIN = 'https://www.youtube.com';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const FETCH_TIMEOUT_MS = 15_000;
const CACHE_TTL_MS = 120_000;

/** Handle padrao do canal oficial (sobrescreva com `MAPHRA_YOUTUBE`). */
export const DEFAULT_CHANNEL: ChannelHandle = '@MaphraMusic' as ChannelHandle;

export interface ChannelProfile {
  readonly channelId: ChannelId;
  readonly displayName: string;
  readonly canonicalUrl: string;
  readonly subscribers: number | null;
  /** Texto como o YouTube mostra ("863 mil inscritos"), porque o numero e arredondado. */
  readonly subscribersLabel: string | null;
  readonly videos: number | null;
  readonly totalViews: number | null;
  readonly joinedLabel: string | null;
}

export interface PublicVideo {
  readonly videoId: string;
  readonly title: string;
  readonly description: string;
  readonly permalink: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: string;
  readonly views: number | null;
  readonly likes: number | null;
}

/* ------------------------------ contagens -------------------------------- */

const SUFFIX_FACTOR: Readonly<Record<string, number>> = {
  k: 1_000,
  mil: 1_000,
  m: 1_000_000,
  mi: 1_000_000,
  b: 1_000_000_000,
  bi: 1_000_000_000,
  bn: 1_000_000_000,
};

/**
 * Converte o texto de contagem do YouTube em numero.
 *
 * Aceita os dois idiomas que a pagina pode devolver: "116.357.934 visualizacoes"
 * (pt-BR, ponto de milhar), "116,357,934 views" (en-US) e forma compacta
 * "863 mil" / "12K" / "1,2 mi".
 */
export function parseCompactCount(raw: string): number | null {
  const match = /([\d.,]+)\s*(mil|mi|bi|bn|k|m|b)?/i.exec(raw.normalize('NFC'));
  if (match === null) return null;

  const digits = match[1] ?? '';
  const suffix = (match[2] ?? '').toLowerCase();
  const factor = SUFFIX_FACTOR[suffix];

  if (factor !== undefined) {
    const mantissa = Number(digits.replace(/\./g, '').replace(',', '.'));
    return Number.isFinite(mantissa) ? Math.round(mantissa * factor) : null;
  }

  const plain = Number(digits.replace(/[.,]/g, ''));
  return Number.isFinite(plain) && digits.length > 0 ? plain : null;
}

/* ------------------------------- parsing --------------------------------- */

function firstMatch(source: string, pattern: RegExp): string | null {
  const match = pattern.exec(source);
  return match?.[1] ?? null;
}

function decodeEntities(raw: string): string {
  return raw
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function isoOrNull(raw: string | null): string | null {
  if (raw === null) return null;
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? null : new Date(parsed).toISOString();
}

/** Extrai o perfil publico do HTML da pagina do canal (ytInitialData). */
export function parseChannelProfile(html: string): ChannelProfile {
  const channelId = firstMatch(html, /"externalId":"(UC[\w-]+)"/) ?? firstMatch(html, /"channelId":"(UC[\w-]+)"/);
  if (channelId === null) throw new Error('YOUTUBE_PARSE_FAILED: channelId');

  const subscribersLabel =
    firstMatch(html, /"subscriberCountText":"([^"]+)"/) ??
    firstMatch(html, /"subscriberCountText":\{"simpleText":"([^"]+)"\}/);
  const videosLabel = firstMatch(html, /"videoCountText":"([^"]+)"/) ?? firstMatch(html, /"videoCountText":\{"simpleText":"([^"]+)"\}/);
  const viewsLabel = firstMatch(html, /"viewCountText":"([^"]+)"/) ?? firstMatch(html, /"viewCountText":\{"simpleText":"([^"]+)"\}/);
  const canonical = firstMatch(html, /"canonicalChannelUrl":"([^"]+)"/);

  return {
    channelId: channelId as ChannelId,
    displayName: firstMatch(html, /"channelMetadataRenderer":\{"title":"([^"]+)"/) ?? channelId,
    canonicalUrl: canonical === null ? `${ORIGIN}/channel/${channelId}` : canonical.replace(/^http:/, 'https:'),
    subscribers: subscribersLabel === null ? null : parseCompactCount(subscribersLabel),
    subscribersLabel,
    videos: videosLabel === null ? null : parseCompactCount(videosLabel),
    totalViews: viewsLabel === null ? null : parseCompactCount(viewsLabel),
    joinedLabel: firstMatch(html, /"joinedDateText":\{"content":"([^"]+)"/),
  };
}

function tagValue(entry: string, tag: string): string | null {
  const match = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`).exec(entry);
  return match?.[1] === undefined ? null : decodeEntities(match[1]);
}

/** Extrai os videos do feed Atom do canal (10 mais recentes). */
export function parseFeedXml(xml: string): readonly PublicVideo[] {
  const entries = xml.split('<entry>').slice(1);
  const videos: PublicVideo[] = [];

  for (const entry of entries) {
    const videoId = tagValue(entry, 'yt:videoId');
    const title = tagValue(entry, 'title');
    const published = isoOrNull(tagValue(entry, 'published'));
    if (videoId === null || title === null || published === null) continue;

    const views = /<media:statistics[^>]*views="(\d+)"/.exec(entry);
    const likes = /<media:starRating[^>]*count="(\d+)"/.exec(entry);
    const thumb = /<media:thumbnail[^>]*url="([^"]+)"/.exec(entry);

    videos.push({
      videoId,
      title,
      description: tagValue(entry, 'media:description') ?? '',
      permalink: `${ORIGIN}/watch?v=${videoId}`,
      thumbnailUrl: thumb?.[1] ?? null,
      publishedAt: published,
      views: views === null ? null : Number(views[1]),
      likes: likes === null ? null : Number(likes[1]),
    });
  }

  return videos;
}

/* -------------------------------- cliente -------------------------------- */

/** Handle canonico do perfil (`https://www.youtube.com/@MaphraMusic` -> `@MaphraMusic`). */
export function handleFromProfile(profile: ChannelProfile): string {
  const last = profile.canonicalUrl.replace(/\/+$/, '').split('/').pop() ?? '';
  if (last.startsWith('@')) return last;
  return profile.channelId;
}

type FetchLike = (input: string, init?: { headers?: Record<string, string>; signal?: AbortSignal }) => Promise<Response>;

interface Cached<T> {
  readonly value: T;
  readonly at: number;
}

export class YouTubePublicClient implements SocialApi {
  private readonly handle: ChannelHandle;
  private readonly fetchImpl: FetchLike;
  private readonly profileCache = new Map<string, Cached<ChannelProfile>>();
  private feedCache: Cached<readonly PublicVideo[]> | undefined;

  constructor(handle: string = DEFAULT_CHANNEL, fetchImpl: FetchLike = fetch) {
    this.handle = (handle.startsWith('@') ? handle : `@${handle}`) as ChannelHandle;
    this.fetchImpl = fetchImpl;
  }

  /** Handle ou id de canal informado pelo cliente; senao, o canal padrao. */
  private target(accountId: string): string {
    if (accountId.startsWith('@')) return accountId;
    if (/^UC[\w-]{20,}$/.test(accountId)) return accountId;
    return this.handle;
  }

  private assertPlatform(platform: SocialPlatform): void {
    if (platform !== 'youtube') {
      throw new Error(
        `SEM_PROVEDOR_PUBLICO_${platform.toUpperCase()}: a leitura publica existe so para YouTube. ` +
          'Para Instagram/TikTok defina SOCIAL_API_BASE_URL (API normalizada com credenciais) — ' +
          'sem isso, nao ha dado real para essa plataforma.',
      );
    }
  }

  private async getText(url: string): Promise<string> {
    const response = await this.fetchImpl(url, {
      headers: {
        'user-agent': USER_AGENT,
        'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8',
        accept: 'text/html,application/atom+xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`YOUTUBE_HTTP_${response.status}`);
    return await response.text();
  }

  private async profile(accountId: string): Promise<ChannelProfile> {
    const target = this.target(accountId);
    const cached = this.profileCache.get(target);
    if (cached !== undefined && Date.now() - cached.at < CACHE_TTL_MS) return cached.value;

    const html = await this.getText(`${ORIGIN}/${target}/about`);
    const profile = parseChannelProfile(html);
    this.profileCache.set(target, { value: profile, at: Date.now() });
    return profile;
  }

  private async feed(): Promise<readonly PublicVideo[]> {
    const cached = this.feedCache;
    if (cached !== undefined && Date.now() - cached.at < CACHE_TTL_MS) return cached.value;

    const profile = await this.profile(this.handle);
    const xml = await this.getText(`${ORIGIN}/feeds/videos.xml?channel_id=${profile.channelId}`);
    const videos = parseFeedXml(xml);
    this.feedCache = { value: videos, at: Date.now() };
    return videos;
  }

  private toContent(video: PublicVideo, accountId: string, collectedAt: string): SocialContent {
    return {
      platform: 'youtube',
      contentId: video.videoId,
      accountId,
      contentType: 'video',
      title: video.title,
      description: video.description,
      permalink: video.permalink,
      publishedAt: video.publishedAt,
      thumbnailUrl: video.thumbnailUrl,
      metrics: {
        views: video.views,
        reach: null,
        impressions: null,
        likes: video.likes,
        comments: null,
        shares: null,
        saves: null,
      },
      metricsAvailability: 'public',
      collectedAt,
    };
  }

  async listContent(platform: SocialPlatform, limit = 25): Promise<ApiEnvelope<SocialContent[]>> {
    this.assertPlatform(platform);
    const profile = await this.profile(this.handle);
    const videos = (await this.feed()).slice(0, Math.max(1, limit));
    const collectedAt = new Date().toISOString();
    return {
      schemaVersion: '1.0.0',
      source: 'youtube-public',
      generatedAt: collectedAt,
      data: videos.map((video) => this.toContent(video, handleFromProfile(profile), collectedAt)),
    };
  }

  async getAccountAnalytics(
    platform: SocialPlatform,
    accountId: string,
    since: string,
    until: string,
  ): Promise<ApiEnvelope<AccountAnalytics>> {
    this.assertPlatform(platform);

    const profile = await this.profile(accountId);
    const videos = await this.feed();
    const sinceMs = Date.parse(since);
    const untilMs = Date.parse(until);
    const inside = videos.filter((video) => {
      const at = Date.parse(video.publishedAt);
      return (Number.isNaN(sinceMs) || at >= sinceMs) && (Number.isNaN(untilMs) || at <= untilMs);
    });

    const publicProfile: PublicProfile = {
      displayName: profile.displayName,
      subscribers: profile.subscribers,
      videos: profile.videos,
      totalViews: profile.totalViews,
      joinedLabel: profile.joinedLabel,
      canonicalUrl: profile.canonicalUrl,
      subscribersLabel: profile.subscribersLabel,
      period: {
        videos: inside.length,
        views: inside.reduce((total, video) => total + (video.views ?? 0), 0),
        likes: inside.reduce((total, video) => total + (video.likes ?? 0), 0),
      },
    };

    return {
      schemaVersion: '1.0.0',
      source: 'youtube-public',
      generatedAt: new Date().toISOString(),
      data: {
        platform: 'youtube',
        accountId,
        period: { since, until },
        followers: { current: profile.subscribers, gained: null, lost: null },
        // YouTube publico nao expoe alcance/impressoes/comentarios.
        audience: { reach: null, impressions: null, profileViews: null },
        engagement: { likes: null, comments: null, shares: null },
        metricsAvailability: 'public',
        collectedAt: new Date().toISOString(),
        publicProfile,
      },
    };
  }
}
