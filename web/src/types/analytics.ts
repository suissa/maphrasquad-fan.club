/**
 * Contrato de dados da pagina /analytics/ (canal oficial @MaphraMusic).
 * Servido por `GET /api/analytics/maphra` e copiado para `/data/maphra-analytics.json`
 * no build estatico para SSR/prerender.
 */
export type AnalyticsSource = 'wayback' | 'youtube-api' | 'youtube-public';

export interface VideoMonthlyPoint {
  readonly month: string;
  readonly date: string;
  readonly monthsSinceLaunch: number;
  readonly views: number;
  readonly monthlyGain: number | null;
  readonly source: AnalyticsSource;
}

export interface AnalyticsVideoSeries {
  readonly id: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly artist: string;
  readonly url: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: string;
  readonly launchMonth: string;
  readonly currentViews: number;
  readonly currentLikes: number | null;
  readonly monthsSinceLaunch: number;
  readonly avgMonthlyViews: number;
  readonly monthly: readonly VideoMonthlyPoint[];
}

export interface MonthlyChannelPoint {
  readonly month: string;
  readonly date: string;
  readonly subscribers: number | null;
  readonly subscribersDelta: number | null;
  readonly totalViews: number | null;
  readonly viewsDelta: number | null;
  readonly videoCount: number;
  readonly source: AnalyticsSource;
  readonly videos: Readonly<Record<string, number>>;
}

export interface MaphraAnalyticsSnapshot {
  readonly schemaVersion: '1.0.0';
  readonly generatedAt: string;
  readonly channel: {
    readonly handle: string;
    readonly channelId: string;
    readonly displayName: string;
    readonly url: string;
    readonly joinedAt: string;
    readonly subscribers: number;
    readonly totalViews: number;
    readonly totalLikes: number;
    readonly videoCount: number;
  };
  readonly monthlyChannel: readonly MonthlyChannelPoint[];
  readonly videos: readonly AnalyticsVideoSeries[];
}
