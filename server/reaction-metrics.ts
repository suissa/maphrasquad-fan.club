import type Database from 'better-sqlite3';

interface CatalogSong {
  reactions?: Array<{ id: string }>;
}

type MetricSource = 'youtube_data_api' | 'invidious' | 'jina_reader';
type MetricPrecision = 'exact' | 'reported' | 'approximate';

interface MetricResult {
  videoId: string;
  views: number;
  source: MetricSource;
  precision: MetricPrecision;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const CACHE_MS = DAY_MS;
const FALLBACK_DAILY_LIMIT = 100;
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

export function parseViewCount(value: unknown): { views: number; precision: MetricPrecision } | null {
  const text = String(value ?? '').trim();
  const match = text.match(/([\d,.]+)\s*([KMB])?\s*(?:views|visualizações)/i);
  if (!match) return null;
  const number = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(number) || number < 0) return null;
  const suffix = String(match[2] || '').toUpperCase();
  const multiplier = suffix === 'K' ? 1e3 : suffix === 'M' ? 1e6 : suffix === 'B' ? 1e9 : 1;
  return {
    views: Math.round(number * multiplier),
    precision: 'approximate'
  };
}

function env(name: string): string {
  return String(process.env[name] || '').trim();
}

function errorCode(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  const http = message.match(/HTTP_(\d{3})/);
  if (http) return 'HTTP_' + http[1];
  if (/timeout|abort/i.test(message)) return 'TIMEOUT';
  return 'PROVIDER_ERROR';
}

async function fetchJSON(url: string): Promise<Record<string, any>> {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('HTTP_' + response.status);
  const body = await response.json() as Record<string, any>;
  if (body.error) throw new Error('PROVIDER_ERROR');
  return body;
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 MaphraSquadMetrics/1.0' },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error('HTTP_' + response.status);
  return response.text();
}

function chunks<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function createReactionMetrics(db: Database.Database, songs: CatalogSong[]) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS reaction_view_metrics (
      video_id TEXT PRIMARY KEY,
      views INTEGER,
      source TEXT,
      precision TEXT NOT NULL DEFAULT 'unknown',
      observed_at TEXT,
      checked_at TEXT NOT NULL,
      cache_until TEXT,
      status TEXT NOT NULL,
      error_code TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_reaction_metrics_observed
      ON reaction_view_metrics(observed_at);
    CREATE TABLE IF NOT EXISTS reaction_view_sync_runs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      started_at TEXT NOT NULL,
      finished_at TEXT,
      status TEXT NOT NULL,
      requested INTEGER NOT NULL DEFAULT 0,
      updated INTEGER NOT NULL DEFAULT 0,
      errors INTEGER NOT NULL DEFAULT 0,
      source TEXT
    );
  `);

  const ids = [...new Set(songs.flatMap((song) =>
    (Array.isArray(song.reactions) ? song.reactions : [])
      .map((reaction) => String(reaction.id || '').trim())
      .filter((id) => VIDEO_ID.test(id))
  ))];

  const upsertSuccess = db.prepare(`
    INSERT INTO reaction_view_metrics
      (video_id, views, source, precision, observed_at, checked_at, cache_until, status, error_code)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'success', NULL)
    ON CONFLICT(video_id) DO UPDATE SET
      views = excluded.views,
      source = excluded.source,
      precision = excluded.precision,
      observed_at = excluded.observed_at,
      checked_at = excluded.checked_at,
      cache_until = excluded.cache_until,
      status = 'success',
      error_code = NULL
  `);
  const upsertFailure = db.prepare(`
    INSERT INTO reaction_view_metrics (video_id, checked_at, status, error_code)
    VALUES (?, ?, 'error', ?)
    ON CONFLICT(video_id) DO UPDATE SET
      checked_at = excluded.checked_at,
      status = 'error',
      error_code = excluded.error_code
  `);
  const insertRun = db.prepare(`
    INSERT INTO reaction_view_sync_runs (started_at, status, requested)
    VALUES (?, 'running', 0)
  `);
  const finishRun = db.prepare(`
    UPDATE reaction_view_sync_runs
    SET finished_at = ?, status = ?, requested = ?, updated = ?, errors = ?, source = ?
    WHERE id = ?
  `);

  let syncing = false;

  function recordSuccess(metric: MetricResult): void {
    const now = new Date().toISOString();
    upsertSuccess.run(metric.videoId, metric.views, metric.source, metric.precision,
      now, now, new Date(Date.now() + CACHE_MS).toISOString());
  }

  function recordFailure(videoId: string, error: unknown): void {
    upsertFailure.run(videoId, new Date().toISOString(), errorCode(error));
  }

  async function youtubeBatch(videoIds: string[]): Promise<MetricResult[]> {
    const key = env('YOUTUBE_DATA_API_KEY');
    const url = new URL('https://www.googleapis.com/youtube/v3/videos');
    url.search = new URLSearchParams({
      part: 'statistics',
      id: videoIds.join(','),
      key
    }).toString();
    const data = await fetchJSON(url.toString());
    const found = new Map<string, MetricResult>();
    for (const item of Array.isArray(data.items) ? data.items : []) {
      const videoId = String(item.id || '');
      const views = Number(item.statistics?.viewCount);
      if (!VIDEO_ID.test(videoId) || !Number.isSafeInteger(views) || views < 0) continue;
      found.set(videoId, { videoId, views, source: 'youtube_data_api', precision: 'exact' });
    }
    return [...found.values()];
  }

  async function invidiousInstances(): Promise<string[]> {
    const configured = env('MAPHRA_INVIDIOUS_INSTANCES').split(',').map((value) => value.trim()).filter(Boolean);
    const candidates = configured.length
      ? configured
      : await fetchJSON('https://api.invidious.io/instances.json?sort_by=health')
        .then((rows) => (Array.isArray(rows) ? rows : []).filter((row: any) =>
          row?.[1]?.type === 'https' && row?.[1]?.api === true
        ).map((row: any) => String(row[1].uri || '')).filter(Boolean));
    return [...new Set(candidates)].flatMap((value) => {
      try {
        const url = new URL(value);
        return url.protocol === 'https:' ? [url.origin] : [];
      } catch { return []; }
    }).slice(0, 4);
  }

  async function fallbackMetric(videoId: string, instances: string[]): Promise<MetricResult> {
    for (const instance of instances) {
      try {
        const data = await fetchJSON(instance + '/api/v1/videos/' + encodeURIComponent(videoId));
        const views = Number(data.viewCount);
        if (Number.isSafeInteger(views) && views >= 0) {
          return { videoId, views, source: 'invidious', precision: 'reported' };
        }
      } catch { /* tenta a proxima fonte */ }
    }
    const text = await fetchText('https://r.jina.ai/https://www.youtube.com/watch?v=' + encodeURIComponent(videoId));
    const parsed = parseViewCount(text);
    if (!parsed) throw new Error('VIEWS_NOT_FOUND');
    return { videoId, views: parsed.views, source: 'jina_reader', precision: parsed.precision };
  }

  async function runPool<T>(items: T[], worker: (item: T) => Promise<void>, concurrency: number): Promise<void> {
    const queue = items.slice();
    const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
      while (queue.length) {
        const item = queue.shift();
        if (item !== undefined) await worker(item);
      }
    });
    await Promise.all(workers);
  }

  function list(requestedIds?: string[]) {
    const selected = requestedIds
      ? [...new Set(requestedIds.filter((id) => ids.includes(id)))]
      : ids;
    if (!selected.length) return [];
    const placeholders = selected.map(() => '?').join(',');
    return db.prepare(`
      SELECT video_id AS videoId, views, source, precision,
        observed_at AS observedAt, checked_at AS checkedAt,
        cache_until AS cacheUntil, status, error_code AS errorCode
      FROM reaction_view_metrics
      WHERE video_id IN (${placeholders})
      ORDER BY video_id
    `).all(...selected);
  }

  function status() {
    const latest = db.prepare(`
      SELECT started_at AS startedAt, finished_at AS finishedAt, status,
        requested, updated, errors, source
      FROM reaction_view_sync_runs ORDER BY id DESC LIMIT 1
    `).get() || null;
    return {
      catalogVideos: ids.length,
      apiConfigured: !!env('YOUTUBE_DATA_API_KEY'),
      fallbackDiscoveryEnabled: true,
      fallbackInstancesConfigured: !!env('MAPHRA_INVIDIOUS_INSTANCES'),
      latest
    };
  }

  async function sync() {
    if (syncing) return { busy: true, requested: ids.length, updated: 0, errors: 0 };
    syncing = true;
    const startedAt = new Date().toISOString();
    const run = insertRun.run(startedAt, ids.length);
    let attempted = 0;
    let updated = 0;
    let errors = 0;
    const sources = new Set<string>();
    try {
      const key = env('YOUTUBE_DATA_API_KEY');
      if (key) {
        attempted = ids.length;
        let failedIds: string[] = [];
        for (const batch of chunks(ids, 50)) {
          try {
            const metrics = await youtubeBatch(batch);
            const byId = new Map(metrics.map((metric) => [metric.videoId, metric]));
            for (const id of batch) {
              const metric = byId.get(id);
              if (metric) {
                recordSuccess(metric);
                updated++;
                sources.add(metric.source);
              } else {
                recordFailure(id, new Error('VIDEO_NOT_RETURNED'));
                errors++;
              }
            }
          } catch {
            const offset = ids.indexOf(batch[0]);
            failedIds = ids.slice(offset);
            break;
          }
        }
        if (failedIds.length) {
          let instances: string[] = [];
          try { instances = await invidiousInstances(); } catch { instances = []; }
          const fallbackIds = failedIds.slice(0, FALLBACK_DAILY_LIMIT);
          await runPool(fallbackIds, async (id) => {
            try {
              const metric = await fallbackMetric(id, instances);
              recordSuccess(metric);
              updated++;
              sources.add(metric.source);
            } catch (error) {
              recordFailure(id, error);
              errors++;
            }
          }, 5);
          for (const id of failedIds.slice(FALLBACK_DAILY_LIMIT)) {
            recordFailure(id, new Error('FALLBACK_DAILY_LIMIT'));
            errors++;
          }
        }
      } else {
        const stale = db.prepare(`
          SELECT video_id AS videoId FROM reaction_view_metrics
          WHERE cache_until IS NOT NULL AND cache_until > ?
        `).all(new Date().toISOString()) as Array<{ videoId: string }>;
        const fresh = new Set(stale.map((row) => row.videoId));
        const pending = ids.filter((id) => !fresh.has(id)).slice(0, FALLBACK_DAILY_LIMIT);
        attempted = pending.length;
        let instances: string[] = [];
        try { instances = await invidiousInstances(); } catch { instances = []; }
        await runPool(pending, async (id) => {
          try {
            const metric = await fallbackMetric(id, instances);
            recordSuccess(metric);
            updated++;
            sources.add(metric.source);
          } catch (error) {
            recordFailure(id, error);
            errors++;
          }
        }, 5);
      }

      const status = errors === 0 ? 'success' : updated > 0 ? 'partial' : 'error';
      finishRun.run(new Date().toISOString(), status, attempted, updated, errors,
        [...sources].join(',') || (key ? 'youtube_data_api' : 'fallback'), run.lastInsertRowid);
      return { busy: false, requested: attempted, updated, errors, status, sources: [...sources] };
    } finally {
      syncing = false;
    }
  }

  function scheduleDaily(): void {
    const now = new Date();
    const next = new Date(now);
    next.setUTCHours(4, 30, 0, 0);
    if (next.getTime() <= now.getTime()) next.setUTCDate(next.getUTCDate() + 1);
    const timer = setTimeout(() => {
      void sync();
      const interval = setInterval(() => { void sync(); }, DAY_MS);
      interval.unref();
    }, next.getTime() - now.getTime());
    timer.unref();
  }

  return { list, status, sync, scheduleDaily };
}
