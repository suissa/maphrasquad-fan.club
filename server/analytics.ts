/**
 * Analytics do canal oficial @MaphraMusic (`GET /api/analytics/maphra`).
 *
 * Mantem a serie historica mensal real (inscritos do canal e visualizacoes por
 * video desde o lancamento de cada cover), combinando snapshots historicos
 * arquivados (Wayback Machine) com coletas diarias reais do YouTube.
 *
 * Tipagem nominal semantica estrita: nenhum identificador, data ou metrica
 * circula como primitivo solto no contrato do modulo.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

declare const analyticsBrand: unique symbol;

type Nominal<Base, Tag extends string> = Base & { readonly [analyticsBrand]: Tag };

export type AnalyticsSnapshotPath = Nominal<string, 'AnalyticsSnapshotPath'>;
export type AnalyticsChannelHandle = Nominal<string, 'AnalyticsChannelHandle'>;
export type AnalyticsChannelId = Nominal<string, 'AnalyticsChannelId'>;
export type AnalyticsVideoId = Nominal<string, 'AnalyticsVideoId'>;
export type MonthKey = Nominal<string, 'MonthKey'>;
export type IsoDateString = Nominal<string, 'IsoDateString'>;
export type SubscriberCount = Nominal<number, 'SubscriberCount'>;
export type ViewCount = Nominal<number, 'ViewCount'>;
export type LikeCount = Nominal<number, 'LikeCount'>;
export type VideoCount = Nominal<number, 'VideoCount'>;
export type AnalyticsSource = 'wayback' | 'youtube-api' | 'youtube-public';

export interface VideoMonthlyPoint {
  readonly month: MonthKey;
  readonly date: IsoDateString;
  readonly monthsSinceLaunch: number;
  readonly views: ViewCount;
  readonly monthlyGain: ViewCount | null;
  readonly source: AnalyticsSource;
}

export interface AnalyticsVideoSeries {
  readonly id: AnalyticsVideoId;
  readonly title: string;
  readonly shortTitle: string;
  readonly artist: string;
  readonly url: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: IsoDateString;
  readonly launchMonth: MonthKey;
  readonly currentViews: ViewCount;
  readonly currentLikes: LikeCount | null;
  readonly monthsSinceLaunch: number;
  readonly avgMonthlyViews: ViewCount;
  readonly monthly: readonly VideoMonthlyPoint[];
}

export interface MonthlyChannelPoint {
  readonly month: MonthKey;
  readonly date: IsoDateString;
  readonly subscribers: SubscriberCount | null;
  readonly subscribersDelta: SubscriberCount | null;
  readonly totalViews: ViewCount | null;
  readonly viewsDelta: ViewCount | null;
  readonly videoCount: VideoCount;
  readonly source: AnalyticsSource;
  readonly videos: Readonly<Record<string, ViewCount>>;
}

export interface MaphraAnalyticsSnapshot {
  readonly schemaVersion: '1.0.0';
  readonly generatedAt: IsoDateString;
  readonly channel: {
    readonly handle: AnalyticsChannelHandle;
    readonly channelId: AnalyticsChannelId;
    readonly displayName: string;
    readonly url: string;
    readonly joinedAt: IsoDateString;
    readonly subscribers: SubscriberCount;
    readonly totalViews: ViewCount;
    readonly totalLikes: LikeCount;
    readonly videoCount: VideoCount;
  };
  readonly monthlyChannel: readonly MonthlyChannelPoint[];
  readonly videos: readonly AnalyticsVideoSeries[];
}

function repoRoot(): string {
  return resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
}

export function analyticsSnapshotPath(): AnalyticsSnapshotPath {
  return resolve(
    process.env['ANALYTICS_SNAPSHOT'] ?? resolve(repoRoot(), 'social', 'maphra-analytics.json'),
  ) as AnalyticsSnapshotPath;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isMaphraAnalyticsSnapshot(value: unknown): value is MaphraAnalyticsSnapshot {
  if (!isRecord(value)) return false;
  if (value['schemaVersion'] !== '1.0.0') return false;
  if (typeof value['generatedAt'] !== 'string') return false;
  if (!isRecord(value['channel']) || typeof value['channel']['handle'] !== 'string') return false;
  if (!Array.isArray(value['monthlyChannel']) || !Array.isArray(value['videos'])) return false;
  return true;
}

interface CachedAnalytics {
  readonly path: string;
  readonly mtimeMs: number;
  readonly snapshot: MaphraAnalyticsSnapshot;
}

let cached: CachedAnalytics | null = null;

export function readAnalyticsSnapshot(
  path: AnalyticsSnapshotPath = analyticsSnapshotPath(),
): MaphraAnalyticsSnapshot | null {
  if (!existsSync(path)) return null;
  let mtimeMs: number;
  try {
    mtimeMs = statSync(path).mtimeMs;
  } catch {
    return null;
  }
  if (cached !== null && cached.path === path && cached.mtimeMs === mtimeMs) {
    return cached.snapshot;
  }
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
    if (!isMaphraAnalyticsSnapshot(parsed)) return null;
    cached = { path, mtimeMs, snapshot: parsed };
    return parsed;
  } catch {
    return null;
  }
}

export function clearAnalyticsSnapshotCache(): void {
  cached = null;
}
