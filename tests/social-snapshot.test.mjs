/**
 * Snapshot social: o JSON estatico que o coletor diario grava e a API serve em
 * `GET /api/social/youtube`.
 *
 * Roda offline: o cliente e injetado, entao a suite nao depende do YouTube.
 */
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isSocialSnapshot, readSocialSnapshot } from '../server/dist/social-snapshot.js';
import { buildSnapshot, parseArgs, writeSnapshot } from '../server/dist/social-sync.js';

const NOW = new Date('2026-12-06T07:15:00.000Z');

/** Cliente falso com os numeros reais de @MaphraMusic (2026-12-06). */
function fakeClient() {
  return {
    async listContent() {
      return {
        schemaVersion: '1.0.0',
        source: 'youtube-public',
        generatedAt: NOW.toISOString(),
        data: [
          {
            platform: 'youtube',
            contentId: 'ILR4LQiLDE4',
            accountId: '@MaphraMusic',
            contentType: 'video',
            title: 'Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)',
            description: '...',
            permalink: 'https://www.youtube.com/watch?v=ILR4LQiLDE4',
            publishedAt: '2026-11-30T04:11:08.000Z',
            thumbnailUrl: 'https://i2.ytimg.com/vi/ILR4LQiLDE4/hqdefault.jpg',
            metrics: { views: 2_606_800, reach: null, impressions: null, likes: 132_404, comments: null, shares: null, saves: null },
            metricsAvailability: 'public',
            collectedAt: NOW.toISOString(),
          },
        ],
      };
    },
    async getAccountAnalytics() {
      return {
        schemaVersion: '1.0.0',
        source: 'youtube-public',
        generatedAt: NOW.toISOString(),
        data: {
          platform: 'youtube',
          accountId: '@MaphraMusic',
          period: { since: '2025-12-06T07:15:00.000Z', until: NOW.toISOString() },
          followers: { current: 863_000, gained: null, lost: null },
          audience: { reach: null, impressions: null, profileViews: null },
          engagement: { likes: null, comments: null, shares: null },
          metricsAvailability: 'public',
          collectedAt: NOW.toISOString(),
          publicProfile: {
            displayName: 'MAPHRA',
            subscribers: 863_000,
            videos: 10,
            totalViews: 116_357_934,
            joinedLabel: 'Inscreveu-se em 26 de abr. de 2024',
            canonicalUrl: 'https://www.youtube.com/@MaphraMusic',
            subscribersLabel: '863 mil inscritos',
            period: { videos: 7, views: 98_569_474, likes: 1_916_265 },
          },
        },
      };
    },
  };
}

let dir;

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'maphra-social-'));
});

after(async () => {
  await rm(dir, { recursive: true, force: true });
});

test('buildSnapshot junta canal, totais e videos reais', async () => {
  const snapshot = await buildSnapshot(fakeClient(), { handle: '@MaphraMusic', limit: 20, days: 365 }, NOW);

  assert.equal(snapshot.schemaVersion, '1.0.0');
  assert.equal(snapshot.source, 'youtube-public');
  assert.equal(snapshot.generatedAt, NOW.toISOString());
  assert.equal(snapshot.channel.handle, '@MaphraMusic');
  assert.equal(snapshot.channel.displayName, 'MAPHRA');
  assert.equal(snapshot.channel.url, 'https://www.youtube.com/@MaphraMusic');
  assert.equal(snapshot.channel.subscribers, 863_000);
  assert.equal(snapshot.channel.subscribersLabel, '863 mil inscritos');
  assert.equal(snapshot.channel.videos, 10);
  assert.equal(snapshot.channel.totalViews, 116_357_934);

  assert.deepEqual(snapshot.totals, { videos: 1, views: 2_606_800, likes: 132_404 });
  assert.equal(snapshot.videos[0].id, 'ILR4LQiLDE4');
  assert.equal(snapshot.videos[0].views, 2_606_800);
  assert.equal(snapshot.videos[0].likes, 132_404);
  assert.equal(snapshot.period.until, NOW.toISOString());
  assert.equal(snapshot.period.since, '2025-12-06T07:15:00.000Z');

  assert.ok(isSocialSnapshot(JSON.parse(JSON.stringify(snapshot))), 'snapshot serializado deve ser valido');
});

test('writeSnapshot grava atomico e readSocialSnapshot le de volta', async () => {
  const snapshot = await buildSnapshot(fakeClient(), { handle: '@MaphraMusic', limit: 20, days: 365 }, NOW);
  const arquivo = join(dir, 'social', 'youtube.json');

  const bytes = await writeSnapshot(snapshot, arquivo);
  assert.ok(bytes > 100, 'deve reportar o tamanho gravado');

  const lido = readSocialSnapshot(arquivo);
  assert.ok(lido !== null);
  assert.equal(lido.channel.totalViews, 116_357_934);
  assert.equal(lido.totals.likes, 132_404);

  const bruto = await readFile(arquivo, 'utf8');
  assert.ok(bruto.endsWith('\n'), 'arquivo termina com newline');
  assert.ok(bruto.includes('"youtube-public"'));
});

test('readSocialSnapshot devolve null quando ainda nao houve coleta', () => {
  assert.equal(readSocialSnapshot(join(dir, 'nao-existe.json')), null);
});

test('readSocialSnapshot recusa arquivo fora do formato', async () => {
  const invalido = join(dir, 'invalido.json');
  await writeFile(invalido, JSON.stringify({ schemaVersion: '2.0.0' }), 'utf8');
  assert.throws(() => readSocialSnapshot(invalido), /SNAPSHOT_INVALIDO/);
});

test('parseArgs respeita limites das opcoes', () => {
  const padrao = parseArgs([]);
  assert.equal(padrao.options.limit, 20);
  assert.equal(padrao.options.days, 365);
  assert.equal(padrao.help, false);

  const custom = parseArgs(['--limit', '500', '--days', '99999', '--output', 'x/y.json']);
  assert.equal(custom.options.limit, 100, 'limit satura em 100');
  assert.equal(custom.options.days, 3650, 'days satura em 3650');
  assert.ok(custom.output.endsWith('x/y.json'));

  assert.equal(parseArgs(['--help']).help, true);
});
