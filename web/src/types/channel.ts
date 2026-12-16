/**
 * Snapshot do canal @maphrasquad servido por `/api/channel` e gravado pelo
 * cron diario em `social/maphrasquad.json`. Todos os campos vem do YouTube.
 */
export interface ChannelVideo {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly thumbnailUrl: string | null;
  readonly publishedAt: string;
  readonly views: number | null;
  readonly likes: number | null;
}

export interface ChannelSnapshot {
  readonly schemaVersion: string;
  readonly generatedAt: string;
  readonly source: string;
  readonly channel: {
    readonly handle: string;
    readonly displayName: string;
    readonly url: string;
    readonly subscribers: number | null;
    readonly subscribersLabel: string | null;
    readonly videos: number | null;
    readonly totalViews: number | null;
    readonly joinedLabel: string | null;
  };
  readonly totals: {
    readonly videos: number;
    readonly views: number;
    readonly likes: number;
  };
  readonly period: {
    readonly since: string;
    readonly until: string;
  };
  readonly videos: readonly ChannelVideo[];
}
