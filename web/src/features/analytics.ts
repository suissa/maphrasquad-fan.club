import { api, loadGeneratedJsonOr } from '../lib/api.js';
import type { MaphraAnalyticsSnapshot } from '../types/analytics.js';

/**
 * Busca o snapshot de analytics do @MaphraMusic pela API; em build estatico ou
 * offline, cai para `/data/maphra-analytics.json`.
 */
export async function loadAnalytics(signal?: AbortSignal): Promise<MaphraAnalyticsSnapshot | null> {
  const live = await api.analytics(signal);
  if (live.ok) return live.value;
  return loadGeneratedJsonOr<MaphraAnalyticsSnapshot | null>('/data/maphra-analytics.json', null, signal);
}
