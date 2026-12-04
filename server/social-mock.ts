import http from 'node:http';
import { isSocialPlatform, type AccountAnalytics, type ApiEnvelope, type SocialContent, type SocialPlatform } from './social-contract.js';

const PORT = Number(process.env.SOCIAL_MOCK_PORT || 8349);
const now = '2026-12-04T00:00:00.000Z';
const content: SocialContent[] = (['youtube', 'instagram', 'tiktok'] as SocialPlatform[]).map((platform, index) => ({
  platform, contentId: platform + '-mock-001', accountId: 'maphra-official',
  contentType: platform === 'instagram' ? 'reel' : 'video',
  title: 'MAPHRA — mock official update (' + platform + ')',
  description: 'Fixture de integração. Não representa dados reais.',
  permalink: platform === 'youtube' ? 'https://www.youtube.com/watch?v=mock001' : platform === 'instagram' ? 'https://www.instagram.com/reel/mock001/' : 'https://www.tiktok.com/@maphra/video/mock001',
  publishedAt: '2026-12-03T12:00:00.000Z',
  thumbnailUrl: null,
  metrics: { views: 1200 + index * 100, reach: 900 + index * 100, impressions: 1400 + index * 100, likes: 90 + index * 10, comments: 12 + index, shares: 8 + index, saves: 5 + index },
  metricsAvailability: 'authorized', collectedAt: now
}));

function envelope<T>(data: T): ApiEnvelope<T> {
  return { schemaVersion: '1.0.0', source: 'social-network-api', generatedAt: now, data };
}

export function createSocialMockServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    if (req.method !== 'GET') { res.writeHead(405); res.end(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' })); return; }
    if (url.pathname === '/health') { res.writeHead(200); res.end(JSON.stringify({ status: 'ok', mode: 'mock' })); return; }
    if (url.pathname === '/v1/content') {
      const platform = url.searchParams.get('platform');
      if (!isSocialPlatform(platform)) { res.writeHead(400); res.end(JSON.stringify({ error: 'INVALID_PLATFORM' })); return; }
      const limit = Math.max(1, Math.min(100, Number(url.searchParams.get('limit') || 25)));
      const rows = content.filter(item => item.platform === platform).slice(0, limit);
      res.writeHead(200); res.end(JSON.stringify(envelope(rows))); return;
    }
    if (url.pathname === '/v1/analytics') {
      const platform = url.searchParams.get('platform');
      const accountId = url.searchParams.get('accountId') || '';
      const since = url.searchParams.get('since') || '';
      const until = url.searchParams.get('until') || '';
      if (!isSocialPlatform(platform) || !accountId || !Number.isFinite(Date.parse(since)) || !Number.isFinite(Date.parse(until))) {
        res.writeHead(400); res.end(JSON.stringify({ error: 'INVALID_ANALYTICS_QUERY' })); return;
      }
      const offset = (['youtube', 'instagram', 'tiktok'] as SocialPlatform[]).indexOf(platform);
      const data: AccountAnalytics = {
        platform, accountId, period: { since, until },
        followers: { current: 15000 + offset * 1200, gained: 120 + offset * 10, lost: 15 + offset },
        audience: { reach: 9000 + offset * 500, impressions: 14000 + offset * 700, profileViews: 650 + offset * 40 },
        engagement: { likes: 820 + offset * 50, comments: 90 + offset * 8, shares: 60 + offset * 5 },
        metricsAvailability: 'authorized', collectedAt: now
      };
      res.writeHead(200); res.end(JSON.stringify(envelope(data))); return;
    }
    res.writeHead(404); res.end(JSON.stringify({ error: 'NOT_FOUND' }));
  });
}

if (process.argv[1]?.endsWith('social-mock.js')) {
  createSocialMockServer().listen(PORT, '127.0.0.1', () => process.stdout.write('Social API mock listening on http://127.0.0.1:' + PORT + '\n'));
}
