/**
 * Provedor publico do YouTube (dados reais, sem API key).
 *
 * Os fixtures sao recortes reais de @MaphraMusic coletados em 2026-12-06:
 * 863 mil inscritos, 10 videos, 116.357.934 views no canal; Doomed com
 * 41.497.414 views no feed (41.497.856 na pagina do video).
 *
 * O teste roda offline: o `fetch` e injetado, entao a suite nao depende de o
 * YouTube responder no CI.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseChannelProfile,
  parseCompactCount,
  parseFeedXml,
  YouTubePublicClient,
} from '../server/dist/social-youtube.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ABOUT = readFileSync(join(HERE, 'fixtures', 'youtube-about.html'), 'utf8');
const FEED = readFileSync(join(HERE, 'fixtures', 'youtube-feed.xml'), 'utf8');

/** `fetch` falso: devolve o HTML do canal ou o feed, e registra as URLs. */
function fakeFetch(urls = []) {
  return async (url) => {
    urls.push(url);
    const body = url.includes('/feeds/videos.xml') ? FEED : ABOUT;
    return { ok: true, status: 200, text: async () => body };
  };
}

test('contagem do YouTube vira numero (pt-BR e en-US)', () => {
  assert.equal(parseCompactCount('863 mil inscritos'), 863_000);
  assert.equal(parseCompactCount('116.357.934 visualizações'), 116_357_934);
  assert.equal(parseCompactCount('116,357,934 views'), 116_357_934);
  assert.equal(parseCompactCount('12K subscribers'), 12_000);
  assert.equal(parseCompactCount('1,2 mi de visualizações'), 1_200_000);
  assert.equal(parseCompactCount('41 mi de visualizações'), 41_000_000);
  assert.equal(parseCompactCount('sem numero'), null);
});

test('perfil do canal traz os numeros que a pagina mostra', () => {
  const perfil = parseChannelProfile(ABOUT);
  assert.equal(perfil.channelId, 'UCaUbhZHASlYW9TlrKt1rLYg');
  assert.equal(perfil.displayName, 'MAPHRA');
  assert.equal(perfil.subscribers, 863_000);
  assert.equal(perfil.subscribersLabel, '863 mil inscritos');
  assert.equal(perfil.videos, 10);
  assert.equal(perfil.totalViews, 116_357_934);
  assert.equal(perfil.joinedLabel, 'Inscreveu-se em 26 de abr. de 2024');
  assert.equal(perfil.canonicalUrl, 'https://www.youtube.com/@MaphraMusic');
});

test('feed do canal traz video, data ISO, views e likes reais', () => {
  const videos = parseFeedXml(FEED);
  assert.equal(videos.length, 2);
  assert.equal(videos[0].videoId, 'ILR4LQiLDE4');
  assert.equal(videos[0].title, 'Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)');
  assert.equal(videos[0].publishedAt, '2026-11-30T04:11:08.000Z');
  assert.equal(videos[0].views, 2_606_800);
  assert.equal(videos[0].likes, 132_404);
  assert.equal(videos[0].permalink, 'https://www.youtube.com/watch?v=ILR4LQiLDE4');
  assert.equal(videos[1].views, 41_497_414);
});

test('listContent devolve conteudo publico real, nao mock', async () => {
  const urls = [];
  const client = new YouTubePublicClient('@MaphraMusic', fakeFetch(urls));
  const envelope = await client.listContent('youtube', 2);

  assert.equal(envelope.source, 'youtube-public');
  assert.equal(envelope.schemaVersion, '1.0.0');
  assert.equal(envelope.data.length, 2);

  const [primeiro] = envelope.data;
  assert.equal(primeiro.contentId, 'ILR4LQiLDE4');
  assert.equal(primeiro.accountId, '@MaphraMusic');
  assert.equal(primeiro.contentType, 'video');
  assert.equal(primeiro.metrics.views, 2_606_800);
  assert.equal(primeiro.metrics.likes, 132_404);
  // YouTube publico nao expoe comentarios/alcance: null, nunca 0 inventado.
  assert.equal(primeiro.metrics.comments, null);
  assert.equal(primeiro.metrics.reach, null);
  assert.equal(primeiro.metricsAvailability, 'public');

  assert.ok(urls[0].endsWith('/@MaphraMusic/about'), `primeira chamada deve ser o perfil: ${urls[0]}`);
  assert.ok(urls[1].includes('channel_id=UCaUbhZHASlYW9TlrKt1rLYg'), 'o feed usa o id descoberto no perfil');
});

test('analytics publico: inscritos e totais do canal + agregado do periodo', async () => {
  const client = new YouTubePublicClient('@MaphraMusic', fakeFetch());
  const envelope = await client.getAccountAnalytics(
    'youtube',
    '@MaphraMusic',
    '2026-06-01T00:00:00.000Z',
    '2026-12-31T00:00:00.000Z',
  );

  const dados = envelope.data;
  assert.equal(envelope.source, 'youtube-public');
  assert.equal(dados.followers.current, 863_000);
  assert.equal(dados.followers.gained, null);
  assert.equal(dados.audience.reach, null, 'alcance exige autorizacao — nao pode ser inventado');
  assert.equal(dados.metricsAvailability, 'public');

  assert.equal(dados.publicProfile.videos, 10);
  assert.equal(dados.publicProfile.totalViews, 116_357_934);
  assert.equal(dados.publicProfile.canonicalUrl, 'https://www.youtube.com/@MaphraMusic');
  // So o video de 2026-11-30 cai no periodo pedido.
  assert.deepEqual(dados.publicProfile.period, { videos: 1, views: 2_606_800, likes: 132_404 });
});

test('plataforma sem leitura publica falha com mensagem explicita', async () => {
  const client = new YouTubePublicClient('@MaphraMusic', fakeFetch());
  await assert.rejects(() => client.listContent('instagram', 5), /SEM_PROVEDOR_PUBLICO_INSTAGRAM/);
});

test('perfil e feed ficam em cache entre chamadas', async () => {
  const urls = [];
  const client = new YouTubePublicClient('@MaphraMusic', fakeFetch(urls));
  await client.listContent('youtube', 2);
  const depoisDoPrimeiro = urls.length;
  await client.listContent('youtube', 1);
  assert.equal(urls.length, depoisDoPrimeiro, 'segunda chamada nao deve refazer as requisicoes');
});
