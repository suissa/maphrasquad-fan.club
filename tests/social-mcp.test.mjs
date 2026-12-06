import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createSocialMockServer } from '../server/dist/social-mock.js';
import { SocialApiClient } from '../server/dist/social-api-client.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

let mock;
let baseUrl;
let mcp;
let transport;

before(async () => {
  mock = createSocialMockServer();
  await new Promise(resolve => mock.listen(0, '127.0.0.1', resolve));
  baseUrl = 'http://127.0.0.1:' + mock.address().port;
});

after(async () => {
  if (transport) await transport.close();
  if (mock) await new Promise(resolve => mock.close(resolve));
});

test('mock content endpoint preserves the normalized social content contract', async () => {
  const api = new SocialApiClient(baseUrl);
  const result = await api.listContent('youtube', 10);
  assert.equal(result.schemaVersion, '1.0.0');
  assert.equal(result.source, 'social-network-api');
  assert.equal(result.data.length, 1);
  const item = result.data[0];
  assert.equal(item.platform, 'youtube');
  assert.equal(typeof item.contentId, 'string');
  assert.equal(typeof item.title, 'string');
  assert.equal(typeof item.publishedAt, 'string');
  assert.equal(typeof item.metrics.views, 'number');
  assert.equal(typeof item.metrics.likes, 'number');
  assert.equal(item.thumbnailUrl, null);
});

test('mock analytics endpoint preserves nullable numeric metric types and period', async () => {
  const api = new SocialApiClient(baseUrl);
  const result = await api.getAccountAnalytics('instagram', 'maphra-official', '2026-12-01T00:00:00.000Z', '2026-12-04T00:00:00.000Z');
  assert.equal(result.data.platform, 'instagram');
  assert.equal(result.data.accountId, 'maphra-official');
  assert.equal(typeof result.data.followers.current, 'number');
  assert.equal(typeof result.data.audience.reach, 'number');
  assert.equal(typeof result.data.engagement.shares, 'number');
  assert.equal(typeof result.data.collectedAt, 'string');
});

test('mock rejects unsupported platform with stable error shape', async () => {
  const response = await fetch(baseUrl + '/v1/content?platform=x');
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'INVALID_PLATFORM' });
});

test('MCP server exposes tools and relays mock API payloads without changing types', async () => {
  transport = new StdioClientTransport({
    command: process.execPath,
    args: ['server/dist/social-mcp.js'],
    env: { ...process.env, SOCIAL_API_BASE_URL: baseUrl }
  });
  mcp = new Client({ name: 'maphra-social-mcp-test', version: '1.0.0' });
  await mcp.connect(transport);
  const listed = await mcp.listTools();
  assert.deepEqual(listed.tools.map(tool => tool.name).sort(), ['get_official_account_analytics', 'list_official_content', 'maphra_catalog_summary']);
  const content = await mcp.callTool({ name: 'list_official_content', arguments: { platform: 'tiktok', limit: 5 } });
  assert.equal(content.isError, undefined);
  const payload = JSON.parse(content.content[0].text);
  assert.equal(payload.data[0].platform, 'tiktok');
  assert.equal(typeof payload.data[0].metrics.views, 'number');
  const analytics = await mcp.callTool({ name: 'get_official_account_analytics', arguments: {
    platform: 'youtube', accountId: 'maphra-official',
    since: '2026-12-01T00:00:00.000Z', until: '2026-12-04T00:00:00.000Z'
  } });
  const metrics = JSON.parse(analytics.content[0].text);
  assert.equal(typeof metrics.data.followers.gained, 'number');
});
