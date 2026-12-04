import type { AccountAnalytics, ApiEnvelope, SocialApi, SocialContent, SocialPlatform } from './social-contract.js';
import { assertAnalyticsEnvelope, assertContentEnvelope } from './social-contract.js';

export class SocialApiClient implements SocialApi {
  constructor(private readonly baseUrl = process.env.SOCIAL_API_BASE_URL || 'http://127.0.0.1:8349') {}

  private async get<T>(path: string): Promise<T> {
    const response = await fetch(new URL(path, this.baseUrl), { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('SOCIAL_API_HTTP_' + response.status);
    return await response.json() as T;
  }

  async listContent(platform: SocialPlatform, limit = 25): Promise<ApiEnvelope<SocialContent[]>> {
    const result = await this.get<ApiEnvelope<SocialContent[]>>('/v1/content?platform=' + encodeURIComponent(platform) + '&limit=' + encodeURIComponent(String(limit)));
    assertContentEnvelope(result);
    return result;
  }

  async getAccountAnalytics(platform: SocialPlatform, accountId: string, since: string, until: string): Promise<ApiEnvelope<AccountAnalytics>> {
    const qs = new URLSearchParams({ platform, accountId, since, until });
    const result = await this.get<ApiEnvelope<AccountAnalytics>>('/v1/analytics?' + qs.toString());
    assertAnalyticsEnvelope(result);
    return result;
  }
}
