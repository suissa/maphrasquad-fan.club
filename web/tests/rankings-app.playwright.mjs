/**
 * Rankings da comunidade no app (#38).
 *
 * Roda contra a API real (MAPHRA_API, padrão :8118) e o app (MAPHRA_APP, :5199),
 * como os outros testes de navegador do front. Cobre o que é da interface e o
 * que é regra do servidor: abas independentes, média/contagem, "poucas
 * avaliações", autoavaliação recusada e envio duplicado.
 *
 * Rodar: `cd web && node tests/rankings-app.playwright.mjs`
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';

let browser;

async function appUp() {
  try {
    const response = await fetch(`${APP}/app/rankings/`, { signal: AbortSignal.timeout(3000) });
    return response.status < 500;
  } catch {
    return false;
  }
}

async function novoVisitante() {
  return `e2e-rank-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

test('rankings: três abas independentes (análise técnica, remix, mashup)', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage();
  await page.goto(`${APP}/app/rankings/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.rankings__tabs button', { timeout: 20_000 });

  const kinds = await page.locator('.rankings__tabs button').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('data-rank-kind')),
  );
  assert.deepEqual(kinds, ['technical_analysis', 'remix', 'mashup']);

  // a lista carrega o tipo escolhido; trocar de aba troca o ranking, não mistura
  await page.locator('button[data-rank-kind="remix"]').click();
  await page.waitForFunction(
    () => document.querySelector('[data-rank-list]')?.getAttribute('data-rank-kind') === 'remix' ||
      document.querySelector('[data-rank-empty]') !== null,
    { timeout: 20_000 },
  );
  const pressed = await page.locator('button[data-rank-kind="remix"]').getAttribute('aria-pressed');
  assert.equal(pressed, 'true');

  await page.close();
});

test('rankings: descoberta filtra por música, mostra critérios e envia vínculo selecionado', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }

  const page = await browser.newPage();
  let requestedSong = null;
  let submittedKind = null;
  let submittedBody = null;
  await page.route('**/api/rankings/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() === 'POST') {
      submittedKind = url.pathname.split('/').pop();
      submittedBody = request.postDataJSON();
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, entry: { id: 'mock-submission' } }),
      });
      return;
    }

    requestedSong = url.searchParams.get('song');
    const kind = url.pathname.split('/').pop();
    const songKey = requestedSong ?? 'take-me-back-to-eden';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        kind,
        signal: 'mock',
        top: [
          {
            id: 'mock-ranking-entry',
            kind,
            title: 'Mock community video',
            author: 'Mock creator',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            songKey,
            status: 'published',
            createdAt: '2026-01-01T00:00:00.000Z',
            reviews: 7,
            average: 4.7,
            hasConsensus: true,
            isMine: false,
            myStars: 0,
          },
        ],
      }),
    });
  });

  await page.goto(`${APP}/app/rankings/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-rank-song-filter]', { timeout: 20_000 });
  await page.waitForFunction(() => document.querySelectorAll('[data-rank-song-filter] option').length > 1);
  const songKey = await page.locator('[data-rank-song-filter] option').nth(1).getAttribute('value');
  assert.ok(songKey);

  await page.locator('[data-rank-song-filter]').selectOption(songKey);
  await page.waitForFunction(() => document.querySelector('.ranking__title')?.textContent === 'Mock community video');
  assert.equal(requestedSong, songKey);
  assert.match(await page.locator('.ranking__media img').getAttribute('src'), /i\.ytimg\.com\/vi\/dQw4w9WgXcQ/);
  assert.equal(await page.locator('.ranking__song').getAttribute('href'), `/covers/${songKey}/`);
  assert.equal((await page.locator('[data-rank-average]').textContent())?.trim(), '★ 4.7');
  assert.equal((await page.locator('[data-rank-reviews]').textContent())?.trim(), '7 avaliações');
  assert.match(await page.locator('.rankings__guidance').textContent(), /Profundidade da análise/);

  await page.locator('button[data-rank-kind="mashup"]').click();
  await page.waitForFunction(() => document.querySelector('.rankings__guidance')?.textContent?.includes('Compatibilidade entre as músicas'));

  await page.locator('button[data-rank-kind="remix"]').click();
  await page.waitForFunction(() => document.querySelector('.rankings__guidance')?.textContent?.includes('Criatividade da releitura'));
  await page.locator('.ranking__submit summary').click();
  await page.locator('input[name="title"]').fill('Community remix');
  await page.locator('input[name="author"]').fill('Mock creator');
  await page.locator('input[name="url"]').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  await page.locator('select[name="songKey"]').selectOption(songKey);
  await page.locator('.ranking__submit button[type="submit"]').click();
  await page.waitForSelector('[data-rank-aviso]');
  assert.equal(submittedKind, 'remix');
  assert.equal(submittedBody?.songKey, songKey);

  await page.close();
});

test('rankings: envio numa aba aparece nela com média e contagem', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const autor = await novoVisitante();
  const marca = Date.now();
  const titulo = `Remix e2e ${marca}`;
  const url = `https://www.youtube.com/watch?v=e2e${marca}`;

  const envio = await fetch(`${API}/api/rankings/remix`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: titulo, author: 'e2e', url, visitorId: autor }),
  });
  assert.equal(envio.status, 201, 'envio deveria criar o conteúdo');

  // outro visitante avalia: a média sai de zero para 5 e a contagem para 1
  const id = (await envio.json()).entry.id;
  const avaliador = await novoVisitante();
  const nota = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stars: 5, visitorId: avaliador }),
  });
  assert.equal(nota.status, 200);

  const page = await browser.newPage();
  await page.goto(`${APP}/app/rankings/`, { waitUntil: 'domcontentloaded' });
  await page.locator('button[data-rank-kind="remix"]').click();
  await page.waitForSelector(`li[data-rank-id="${id}"]`, { timeout: 20_000 });

  const linha = page.locator(`li[data-rank-id="${id}"]`);
  assert.match((await linha.textContent()) ?? '', new RegExp(titulo));
  assert.equal((await linha.locator('[data-rank-average]').textContent())?.trim(), '5.0');
  assert.match((await linha.locator('[data-rank-reviews]').textContent()) ?? '', /^1 /);
  // uma avaliação só não é consenso: o selo tem de aparecer
  assert.equal(await linha.locator('[data-rank-few]').count(), 1);

  // o mesmo conteúdo NÃO aparece no ranking de mashup (rankings separados)
  await page.locator('button[data-rank-kind="mashup"]').click();
  await page.waitForTimeout(500);
  assert.equal(await page.locator(`li[data-rank-id="${id}"]`).count(), 0);

  await page.close();
});

test('rankings: autoavaliação e envio duplicado são recusados no servidor', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const autor = await novoVisitante();
  const marca = Date.now();
  const url = `https://www.youtube.com/watch?v=dup${marca}`;

  const primeiro = await fetch(`${API}/api/rankings/mashup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: `Mashup e2e ${marca}`, author: 'e2e', url, visitorId: autor }),
  });
  assert.equal(primeiro.status, 201);
  const id = (await primeiro.json()).entry.id;

  const proprio = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stars: 5, visitorId: autor }),
  });
  assert.equal(proprio.status, 403, 'ninguém avalia o próprio envio');

  const duplicado = await fetch(`${API}/api/rankings/mashup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'outro titulo', author: 'e2e', url, visitorId: autor }),
  });
  assert.equal(duplicado.status, 409, 'mesmo link não entra duas vezes');
});

test('rankings: nota inválida é recusada', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const envio = await fetch(`${API}/api/rankings/technical_analysis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Analise e2e ${Date.now()}`,
      author: 'e2e',
      url: `https://www.youtube.com/watch?v=ta${Date.now()}`,
      visitorId: await novoVisitante(),
    }),
  });
  assert.equal(envio.status, 201);
  const id = (await envio.json()).entry.id;

  const invalida = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stars: 9, visitorId: await novoVisitante() }),
  });
  assert.equal(invalida.status, 400, 'só 1..5 estrelas');
});
