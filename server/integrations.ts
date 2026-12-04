import type Database from 'better-sqlite3';

type Platform = 'youtube' | 'instagram' | 'tiktok';
type SyncStatus = 'success' | 'error' | 'skipped';

interface ExternalItem {
  platform: Platform;
  externalId: string;
  title: string;
  description: string;
  publishedAt: string | null;
  permalink: string;
  thumbnailUrl: string | null;
  sourceAccount: string;
}

interface ProviderResult {
  status: SyncStatus;
  count: number;
  errorCode?: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_ITEMS = 25;
const ALLOWED_HOSTS: Record<Platform, string[]> = {
  youtube: ['youtube.com', 'www.youtube.com', 'youtu.be'],
  instagram: ['instagram.com', 'www.instagram.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com', 'vm.tiktok.com']
};

function cleanText(value: unknown, max = 4000): string {
  return String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max);
}

function normalizeThumbnailUrl(platform: Platform, value: unknown): string | null {
  try {
    const url = new URL(String(value ?? ''));
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.toLowerCase();
    const allowed = platform === 'youtube'
      ? ['i.ytimg.com', 'yt3.ggpht.com']
      : platform === 'instagram'
        ? ['cdninstagram.com', 'fbcdn.net', 'facebook.com']
        : ['tiktokcdn.com', 'tiktok.com'];
    if (!allowed.some((domain) => host === domain || host.endsWith('.' + domain))) return null;
    url.username = '';
    url.password = '';
    url.hash = '';
    return url.toString();
  } catch {
    return null;
  }
}

export function normalizeOfficialUrl(platform: Platform, value: unknown): string | null {
  try {
    const url = new URL(String(value ?? ''));
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.toLowerCase();
    if (!ALLOWED_HOSTS[platform].includes(host)) return null;
    url.username = '';
    url.password = '';
    url.hash = '';
    return url.toString();
  } catch {
    return null;
  }
}

function parseDate(value: unknown): string | null {
  if (value == null || value === '') return null;
  const date = typeof value === 'number' ? new Date(value * 1000) : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function safeErrorCode(error: unknown): string {
  const message = error instanceof Error ? error.message : 'PROVIDER_ERROR';
  const match = message.match(/HTTP_(\d{3})/);
  return match ? 'HTTP_' + match[1] : 'PROVIDER_ERROR';
}

async function requestJSON(url: string, init?: RequestInit): Promise<Record<string, any>> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('HTTP_' + response.status);
  const payload = await response.json() as Record<string, any>;
  if (payload.error) throw new Error('PROVIDER_ERROR');
  return payload;
}

function env(name: string): string {
  return String(process.env[name] || '').trim();
}

function configured(platform: Platform): boolean {
  if (platform === 'youtube') return !!(env('YOUTUBE_DATA_API_KEY') && env('MAPHRA_YOUTUBE_CHANNEL_ID'));
  if (platform === 'instagram') return !!(env('MAPHRA_INSTAGRAM_USER_ID') && env('MAPHRA_INSTAGRAM_ACCESS_TOKEN'));
  return !!(env('MAPHRA_TIKTOK_OPEN_ID') && env('MAPHRA_TIKTOK_ACCESS_TOKEN'));
}

function mapYouTube(items: any[]): ExternalItem[] {
  return items.flatMap((item): ExternalItem[] => {
    const snippet = item?.snippet || {};
    const id = cleanText(item?.contentDetails?.videoId || item?.id?.videoId, 120);
    const permalink = normalizeOfficialUrl('youtube', 'https://www.youtube.com/watch?v=' + encodeURIComponent(id));
    if (!id || !permalink) return [];
    const thumbs = snippet.thumbnails || {};
    const thumbnail = thumbs.maxres?.url || thumbs.high?.url || thumbs.medium?.url || thumbs.default?.url;
    return [{
      platform: 'youtube', externalId: id,
      title: cleanText(snippet.title, 500),
      description: cleanText(snippet.description),
      publishedAt: parseDate(snippet.publishedAt),
      permalink,
      thumbnailUrl: thumbnail ? normalizeThumbnailUrl('youtube', thumbnail) : null,
      sourceAccount: cleanText(snippet.channelTitle || 'MAPHRA', 200)
    }];
  });
}

function mapInstagram(items: any[]): ExternalItem[] {
  return items.flatMap((item): ExternalItem[] => {
    const id = cleanText(item?.id, 120);
    const permalink = normalizeOfficialUrl('instagram', item?.permalink);
    if (!id || !permalink) return [];
    const media = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
    return [{
      platform: 'instagram', externalId: id,
      title: cleanText(item.caption, 500) || 'Publicação do Instagram',
      description: cleanText(item.caption),
      publishedAt: parseDate(item.timestamp),
      permalink,
      thumbnailUrl: media ? normalizeThumbnailUrl('instagram', media) : null,
      sourceAccount: 'MAPHRA'
    }];
  });
}

function mapTikTok(items: any[]): ExternalItem[] {
  return items.flatMap((item): ExternalItem[] => {
    const id = cleanText(item?.id, 120);
    const permalink = normalizeOfficialUrl('tiktok', item?.share_url);
    if (!id || !permalink) return [];
    return [{
      platform: 'tiktok', externalId: id,
      title: cleanText(item.title || item.video_description, 500) || 'Vídeo do TikTok',
      description: cleanText(item.video_description || item.title),
      publishedAt: parseDate(item.create_time),
      permalink,
      thumbnailUrl: item.cover_image_url ? normalizeThumbnailUrl('tiktok', item.cover_image_url) : null,
      sourceAccount: 'MAPHRA'
    }];
  });
}

export function createOfficialIntegrations(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS official_content (
      platform TEXT NOT NULL,
      external_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      published_at TEXT,
      permalink TEXT NOT NULL,
      thumbnail_url TEXT,
      source_account TEXT NOT NULL,
      synced_at TEXT NOT NULL,
      PRIMARY KEY (platform, external_id)
    );
    CREATE INDEX IF NOT EXISTS idx_official_content_published
      ON official_content(published_at DESC);
    CREATE TABLE IF NOT EXISTS official_integration_runs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      platform TEXT NOT NULL,
      status TEXT NOT NULL,
      started_at TEXT NOT NULL,
      finished_at TEXT,
      items_count INTEGER NOT NULL DEFAULT 0,
      error_code TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_official_runs_platform
      ON official_integration_runs(platform, started_at DESC);
  `);

  const saveItems = db.prepare(`
    INSERT INTO official_content
      (platform, external_id, title, description, published_at, permalink, thumbnail_url, source_account, synced_at)
    VALUES (@platform, @externalId, @title, @description, @publishedAt, @permalink, @thumbnailUrl, @sourceAccount, @syncedAt)
    ON CONFLICT(platform, external_id) DO UPDATE SET
      title = excluded.title,
      description = excluded.description,
      published_at = excluded.published_at,
      permalink = excluded.permalink,
      thumbnail_url = excluded.thumbnail_url,
      source_account = excluded.source_account,
      synced_at = excluded.synced_at
  `);
  const startRun = db.prepare(`
    INSERT INTO official_integration_runs (platform, status, started_at)
    VALUES (?, 'running', ?)
  `);
  const finishRun = db.prepare(`
    UPDATE official_integration_runs
    SET status = ?, finished_at = ?, items_count = ?, error_code = ?
    WHERE id = ?
  `);

  async function fetchYouTube(): Promise<ExternalItem[]> {
    const key = env('YOUTUBE_DATA_API_KEY');
    const channelId = env('MAPHRA_YOUTUBE_CHANNEL_ID');
    const base = 'https://www.googleapis.com/youtube/v3/';
    const channelUrl = new URL(base + 'channels');
    channelUrl.search = new URLSearchParams({ part: 'contentDetails', id: channelId, key }).toString();
    const channelData = await requestJSON(channelUrl.toString());
    const uploads = cleanText(channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads, 120);
    if (!uploads) return [];
    const playlistUrl = new URL(base + 'playlistItems');
    playlistUrl.search = new URLSearchParams({
      part: 'snippet,contentDetails', playlistId: uploads, maxResults: String(MAX_ITEMS), key
    }).toString();
    const playlist = await requestJSON(playlistUrl.toString());
    return mapYouTube(Array.isArray(playlist.items) ? playlist.items : []);
  }

  async function fetchInstagram(): Promise<ExternalItem[]> {
    const version = env('MAPHRA_META_GRAPH_VERSION') || 'v22.0';
    const endpoint = new URL('https://graph.facebook.com/' + version + '/' +
      encodeURIComponent(env('MAPHRA_INSTAGRAM_USER_ID')) + '/media');
    endpoint.search = new URLSearchParams({
      fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp',
      limit: String(MAX_ITEMS),
      access_token: env('MAPHRA_INSTAGRAM_ACCESS_TOKEN')
    }).toString();
    const data = await requestJSON(endpoint.toString());
    return mapInstagram(Array.isArray(data.data) ? data.data : []);
  }

  async function fetchTikTok(): Promise<ExternalItem[]> {
    const fields = 'id,title,video_description,create_time,share_url,cover_image_url';
    const data = await requestJSON('https://open.tiktokapis.com/v2/video/list/?fields=' +
      encodeURIComponent(fields), {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env('MAPHRA_TIKTOK_ACCESS_TOKEN'),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ max_count: 20 })
    });
    return mapTikTok(Array.isArray(data.data?.videos) ? data.data.videos : []);
  }

  const fetchers: Record<Platform, () => Promise<ExternalItem[]>> = {
    youtube: fetchYouTube,
    instagram: fetchInstagram,
    tiktok: fetchTikTok
  };
  let running = false;

  async function syncPlatform(platform: Platform): Promise<ProviderResult> {
    const startedAt = new Date().toISOString();
    const run = startRun.run(platform, startedAt);
    if (!configured(platform)) {
      finishRun.run('skipped', new Date().toISOString(), 0, 'NOT_CONFIGURED', run.lastInsertRowid);
      return { status: 'skipped', count: 0, errorCode: 'NOT_CONFIGURED' };
    }
    try {
      const items = await fetchers[platform]();
      const syncedAt = new Date().toISOString();
      const transaction = db.transaction((rows: ExternalItem[]) => {
        for (const item of rows) saveItems.run({ ...item, syncedAt });
      });
      transaction(items);
      finishRun.run('success', new Date().toISOString(), items.length, null, run.lastInsertRowid);
      return { status: 'success', count: items.length };
    } catch (error) {
      const errorCode = safeErrorCode(error);
      finishRun.run('error', new Date().toISOString(), 0, errorCode, run.lastInsertRowid);
      return { status: 'error', count: 0, errorCode };
    }
  }

  async function syncAll(): Promise<{ busy: boolean; results: Record<Platform, ProviderResult> }> {
    if (running) {
      return { busy: true, results: {
        youtube: { status: 'skipped', count: 0, errorCode: 'SYNC_ALREADY_RUNNING' },
        instagram: { status: 'skipped', count: 0, errorCode: 'SYNC_ALREADY_RUNNING' },
        tiktok: { status: 'skipped', count: 0, errorCode: 'SYNC_ALREADY_RUNNING' }
      } };
    }
    running = true;
    try {
      const results = {} as Record<Platform, ProviderResult>;
      for (const platform of ['youtube', 'instagram', 'tiktok'] as Platform[]) {
        results[platform] = await syncPlatform(platform);
      }
      return { busy: false, results };
    } finally {
      running = false;
    }
  }

  function status() {
    return (['youtube', 'instagram', 'tiktok'] as Platform[]).map((platform) => {
      const latest = db.prepare(`
        SELECT status, started_at, finished_at, items_count, error_code
        FROM official_integration_runs WHERE platform = ?
        ORDER BY id DESC LIMIT 1
      `).get(platform) as {
        status: string; started_at: string; finished_at: string | null;
        items_count: number; error_code: string | null;
      } | undefined;
      return { platform, configured: configured(platform), lastRun: latest || null };
    });
  }

  function feed(limit = 30) {
    const safeLimit = Math.max(1, Math.min(100, Math.trunc(limit) || 30));
    return db.prepare(`
      SELECT platform, external_id AS externalId, title, description,
        published_at AS publishedAt, permalink, thumbnail_url AS thumbnailUrl,
        source_account AS sourceAccount, synced_at AS syncedAt
      FROM official_content
      ORDER BY COALESCE(published_at, synced_at) DESC
      LIMIT ?
    `).all(safeLimit);
  }

  function scheduleDaily(): void {
    const schedule = () => {
      const now = new Date();
      const next = new Date(now);
      next.setUTCHours(4, 0, 0, 0);
      if (next.getTime() <= now.getTime()) next.setUTCDate(next.getUTCDate() + 1);
      const timer = setTimeout(() => {
        void syncAll();
        const interval = setInterval(() => { void syncAll(); }, DAY_MS);
        interval.unref();
      }, next.getTime() - now.getTime());
      timer.unref();
    };
    schedule();
  }

  return { feed, status, syncAll, scheduleDaily };
}
