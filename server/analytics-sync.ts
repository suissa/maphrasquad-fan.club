/**
 * Coletor diario de analytics do canal oficial @MaphraMusic.
 *
 * Inspirado nos scripts de base em `D:\.scripts\youtube` (`youtube.ts` +
 * `update-spotify-cities.ts`):
 *   - Se houver credenciais da YouTube Data API v3 (`YOUTUBE_API_KEY` ou OAuth
 *     `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` + `GOOGLE_REFRESH_TOKEN`),
 *     consulta `channels.list` + `playlistItems.list` + `videos.list`.
 *   - Caso contrario (ou se o token estiver expirado), usa o coletor publico
 *     `server/social-youtube.ts` (zero dependencias, sem chave).
 *   - Preserva TODOS os pontos historicos mensais anteriores em
 *     `social/maphra-analytics.json`, atualizando o mes corrente com os dados
 *     reais de hoje e recalculando deltas mensais e media mensal desde o
 *     lancamento de cada video.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  analyticsSnapshotPath,
  isMaphraAnalyticsSnapshot,
  type AnalyticsChannelHandle,
  type AnalyticsChannelId,
  type AnalyticsSource,
  type AnalyticsVideoId,
  type IsoDateString,
  type LikeCount,
  type MaphraAnalyticsSnapshot,
  type MonthKey,
  type MonthlyChannelPoint,
  type SubscriberCount,
  type VideoCount,
  type VideoMonthlyPoint,
  type ViewCount,
} from './analytics.js';
import {
  DEFAULT_CHANNEL,
  YouTubePublicClient,
  type ChannelHandle,
} from './social-youtube.js';

interface LiveVideoItem {
  readonly id: AnalyticsVideoId;
  readonly title: string;
  readonly url: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: IsoDateString;
  readonly views: ViewCount;
  readonly likes: LikeCount | null;
}

interface LiveChannelData {
  readonly source: AnalyticsSource;
  readonly handle: AnalyticsChannelHandle;
  readonly channelId: AnalyticsChannelId;
  readonly displayName: string;
  readonly url: string;
  readonly subscribers: SubscriberCount;
  readonly totalViews: ViewCount;
  readonly videos: readonly LiveVideoItem[];
}

function monthDiff(fromMonth: string, toMonth: string): number {
  const [fy, fm] = fromMonth.split('-').map(Number);
  const [ty, tm] = toMonth.split('-').map(Number);
  if (!fy || !fm || !ty || !tm) return 0;
  return Math.max(0, (ty - fy) * 12 + (tm - fm));
}

function parseArtistAndShortTitle(rawTitle: string): { artist: string; shortTitle: string } {
  const cleaned = rawTitle.replace(/\s*\(MAPHRA Vocal Cover\)\s*$/i, '').trim();
  const dash = cleaned.indexOf(' - ');
  if (dash > 0) {
    return {
      artist: cleaned.slice(0, dash).trim(),
      shortTitle: cleaned.slice(dash + 3).trim(),
    };
  }
  return { artist: 'MAPHRA', shortTitle: cleaned };
}

async function fetchViaYouTubeDataApi(handle: string): Promise<LiveChannelData | null> {
  const apiKey = process.env['YOUTUBE_API_KEY'];
  const clientId = process.env['GOOGLE_CLIENT_ID'];
  const clientSecret = process.env['GOOGLE_CLIENT_SECRET'];
  const refreshToken = process.env['GOOGLE_REFRESH_TOKEN'];

  let bearer: string | null = null;
  if (!apiKey && clientId && clientSecret && refreshToken) {
    try {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          refresh_token: refreshToken,
          grant_type: 'refresh_token',
        }),
        signal: AbortSignal.timeout(12_000),
      });
      const tokenJson = (await tokenRes.json()) as { access_token?: string };
      if (tokenRes.ok && tokenJson.access_token) {
        bearer = tokenJson.access_token;
      }
    } catch {
      bearer = null;
    }
  }

  if (!apiKey && !bearer) return null;

  const headers: Record<string, string> = bearer ? { authorization: `Bearer ${bearer}` } : {};
  const authQuery = (params: URLSearchParams): string => {
    if (apiKey && !bearer) params.set('key', apiKey);
    return params.toString();
  };

  try {
    const chParams = new URLSearchParams({
      part: 'snippet,statistics,contentDetails',
      forHandle: handle.startsWith('@') ? handle : `@${handle}`,
    });
    const chRes = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?${authQuery(chParams)}`,
      { headers, signal: AbortSignal.timeout(12_000) },
    );
    if (!chRes.ok) return null;
    const chJson = (await chRes.json()) as {
      items?: Array<{
        id: string;
        snippet?: { title?: string; customUrl?: string };
        statistics?: { subscriberCount?: string; viewCount?: string };
        contentDetails?: { relatedPlaylists?: { uploads?: string } };
      }>;
    };
    const item = chJson.items?.[0];
    const uploadsId = item?.contentDetails?.relatedPlaylists?.uploads;
    if (!item || !uploadsId) return null;

    const plParams = new URLSearchParams({
      part: 'contentDetails',
      playlistId: uploadsId,
      maxResults: '50',
    });
    const plRes = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?${authQuery(plParams)}`,
      { headers, signal: AbortSignal.timeout(12_000) },
    );
    if (!plRes.ok) return null;
    const plJson = (await plRes.json()) as {
      items?: Array<{ contentDetails?: { videoId?: string } }>;
    };
    const ids = (plJson.items ?? [])
      .map((entry) => entry.contentDetails?.videoId)
      .filter((id): id is string => typeof id === 'string' && id.length > 0);
    if (ids.length === 0) return null;

    const vidParams = new URLSearchParams({
      part: 'snippet,statistics',
      id: ids.join(','),
    });
    const vidRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?${authQuery(vidParams)}`,
      { headers, signal: AbortSignal.timeout(12_000) },
    );
    if (!vidRes.ok) return null;
    const vidJson = (await vidRes.json()) as {
      items?: Array<{
        id: string;
        snippet?: {
          title?: string;
          publishedAt?: string;
          thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
        };
        statistics?: { viewCount?: string; likeCount?: string };
      }>;
    };

    const videos: LiveVideoItem[] = (vidJson.items ?? []).map((v) => ({
      id: v.id as AnalyticsVideoId,
      title: v.snippet?.title ?? v.id,
      url: `https://www.youtube.com/watch?v=${v.id}`,
      thumbnailUrl: v.snippet?.thumbnails?.high?.url ?? v.snippet?.thumbnails?.medium?.url ?? null,
      publishedAt: (v.snippet?.publishedAt ?? new Date().toISOString()) as IsoDateString,
      views: Number(v.statistics?.viewCount ?? 0) as ViewCount,
      likes: v.statistics?.likeCount !== undefined ? (Number(v.statistics.likeCount) as LikeCount) : null,
    }));

    return {
      source: 'youtube-api',
      handle: (item.snippet?.customUrl ?? handle) as AnalyticsChannelHandle,
      channelId: item.id as AnalyticsChannelId,
      displayName: item.snippet?.title ?? 'MAPHRA',
      url: `https://www.youtube.com/${handle.startsWith('@') ? handle : `@${handle}`}`,
      subscribers: Number(item.statistics?.subscriberCount ?? 0) as SubscriberCount,
      totalViews: Number(item.statistics?.viewCount ?? 0) as ViewCount,
      videos,
    };
  } catch {
    return null;
  }
}

async function fetchViaPublicYouTube(handle: ChannelHandle): Promise<LiveChannelData> {
  const client = new YouTubePublicClient(handle);
  const now = new Date();
  const until = now.toISOString();
  const since = new Date(now.getTime() - 365 * 86_400_000).toISOString();
  const [contentRes, analyticsRes] = await Promise.all([
    client.listContent('youtube', 20),
    client.getAccountAnalytics('youtube', handle, since, until),
  ]);
  const perfil = analyticsRes.data.publicProfile;
  const videos: LiveVideoItem[] = contentRes.data
    .filter((item) => item.platform === 'youtube' && item.contentType === 'video')
    .map((v) => ({
      id: v.contentId as AnalyticsVideoId,
      title: v.title,
      url: v.permalink,
      thumbnailUrl: v.thumbnailUrl ?? null,
      publishedAt: v.publishedAt as IsoDateString,
      views: (v.metrics.views ?? 0) as ViewCount,
      likes: v.metrics.likes !== null && v.metrics.likes !== undefined ? (v.metrics.likes as LikeCount) : null,
    }));
  const sumViews = videos.reduce((acc, v) => acc + v.views, 0);
  return {
    source: 'youtube-public',
    handle: handle as unknown as AnalyticsChannelHandle,
    channelId: 'UCaUbhZHASlYW9TlrKt1rLYg' as AnalyticsChannelId,
    displayName: perfil?.displayName ?? 'MAPHRA',
    url: perfil?.canonicalUrl ?? `https://www.youtube.com/${handle}`,
    subscribers: (analyticsRes.data.followers.current ?? 0) as SubscriberCount,
    totalViews: (perfil?.totalViews ?? sumViews) as ViewCount,
    videos,
  };
}

export function rebuildAnalyticsSnapshot(
  existing: MaphraAnalyticsSnapshot | null,
  live: LiveChannelData,
  nowIso: string = new Date().toISOString(),
): MaphraAnalyticsSnapshot {
  const todayDate = nowIso.slice(0, 10) as IsoDateString;
  const currentMonth = nowIso.slice(0, 7) as MonthKey;

  const currentVideoMap: Record<string, ViewCount> = {};
  for (const v of live.videos) {
    currentVideoMap[v.id] = v.views;
  }

  // Preserva todos os meses historicos e atualiza/adiciona o mes atual
  const byMonth = new Map<string, MonthlyChannelPoint>();
  for (const point of existing?.monthlyChannel ?? []) {
    byMonth.set(point.month, point);
  }

  const sumCurrentVideoViews = live.videos.reduce((acc, v) => acc + v.views, 0) as ViewCount;
  byMonth.set(currentMonth, {
    month: currentMonth,
    date: todayDate,
    subscribers: live.subscribers,
    subscribersDelta: null,
    totalViews: sumCurrentVideoViews,
    viewsDelta: null,
    videoCount: live.videos.length as VideoCount,
    source: live.source,
    videos: currentVideoMap,
  });

  const sortedMonths = [...byMonth.values()].sort((a, b) => a.month.localeCompare(b.month));

  // Recalcula deltas mensais reais (inscritos e views totais)
  let prevSubs: number | null = null;
  let prevViews: number | null = null;
  const monthlyChannel: MonthlyChannelPoint[] = sortedMonths.map((pt) => {
    const subsDelta =
      pt.subscribers !== null && prevSubs !== null
        ? ((pt.subscribers - prevSubs) as SubscriberCount)
        : null;
    const viewsDelta =
      pt.totalViews !== null && prevViews !== null
        ? ((pt.totalViews - prevViews) as ViewCount)
        : null;
    if (pt.subscribers !== null) prevSubs = pt.subscribers;
    if (pt.totalViews !== null) prevViews = pt.totalViews;
    return {
      ...pt,
      subscribersDelta: subsDelta,
      viewsDelta,
    };
  });

  // Constroi a serie mensal desde o lancamento para cada video
  const videos = [...live.videos]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((v) => {
      const launchMonth = v.publishedAt.slice(0, 7) as MonthKey;
      const { artist, shortTitle } = parseArtistAndShortTitle(v.title);
      const monthsAlive = Math.max(1, monthDiff(launchMonth, currentMonth) + 1);
      const avgMonthlyViews = Math.round(v.views / monthsAlive) as ViewCount;

      const monthly: VideoMonthlyPoint[] = [];
      let prevVideoViews: number | null = null;
      for (const mPoint of monthlyChannel) {
        if (mPoint.month < launchMonth) continue;
        const measured = mPoint.videos[v.id];
        if (measured === undefined) continue;
        const gain =
          prevVideoViews === null
            ? (measured as ViewCount)
            : (Math.max(0, measured - prevVideoViews) as ViewCount);
        prevVideoViews = measured;
        monthly.push({
          month: mPoint.month,
          date: mPoint.date,
          monthsSinceLaunch: monthDiff(launchMonth, mPoint.month),
          views: measured,
          monthlyGain: gain,
          source: mPoint.source,
        });
      }

      return {
        id: v.id,
        title: v.title,
        shortTitle,
        artist,
        url: v.url,
        thumbnailUrl: v.thumbnailUrl,
        publishedAt: v.publishedAt,
        launchMonth,
        currentViews: v.views,
        currentLikes: v.likes,
        monthsSinceLaunch: monthsAlive,
        avgMonthlyViews,
        monthly,
      };
    });

  const totalLikes = live.videos.reduce((acc, v) => acc + (v.likes ?? 0), 0) as LikeCount;

  return {
    schemaVersion: '1.0.0',
    generatedAt: nowIso as IsoDateString,
    channel: {
      handle: live.handle,
      channelId: live.channelId,
      displayName: live.displayName,
      url: live.url,
      joinedAt: (existing?.channel.joinedAt ?? '2024-04-26') as IsoDateString,
      subscribers: live.subscribers,
      totalViews: Math.max(live.totalViews, sumCurrentVideoViews) as ViewCount,
      totalLikes,
      videoCount: live.videos.length as VideoCount,
    },
    monthlyChannel,
    videos,
  };
}

function writeAtomically(destPath: string, data: MaphraAnalyticsSnapshot): void {
  mkdirSync(dirname(destPath), { recursive: true });
  const tmp = `${destPath}.tmp.${process.pid}`;
  writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  renameSync(tmp, destPath);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let outPath = analyticsSnapshotPath() as string;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--output' && args[i + 1]) {
      outPath = resolve(args[i + 1]!);
      i += 1;
    }
  }

  let existing: MaphraAnalyticsSnapshot | null = null;
  if (existsSync(outPath)) {
    try {
      const parsed: unknown = JSON.parse(readFileSync(outPath, 'utf8'));
      if (isMaphraAnalyticsSnapshot(parsed)) existing = parsed;
    } catch {
      existing = null;
    }
  }

  const handle = (process.env['MAPHRA_YOUTUBE'] ?? DEFAULT_CHANNEL) as ChannelHandle;
  const live = (await fetchViaYouTubeDataApi(handle)) ?? (await fetchViaPublicYouTube(handle));
  const updated = rebuildAnalyticsSnapshot(existing, live);
  writeAtomically(outPath, updated);

  console.log(
    `[analytics-sync] ${updated.channel.handle} (${live.source}): ${updated.channel.subscribers} inscritos, ${updated.channel.videoCount} videos, ${updated.monthlyChannel.length} meses gravados em ${outPath}`,
  );
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  (process.argv[1].endsWith('analytics-sync.js') || process.argv[1].endsWith('analytics-sync.ts'));

if (isEntrypoint) {
  main().catch((err) => {
    console.error('[analytics-sync] erro:', err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
