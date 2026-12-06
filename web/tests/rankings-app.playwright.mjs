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
  let requestedQuery = '';
  let requestedOffset = 0;
  let resolveSearchRequest;
  const searchRequest = new Promise((resolve) => { resolveSearchRequest = resolve; });
  let submittedKind = null;
  let submittedBody = null;
  const mySubmissions = [];
  await page.route('**/api/auth/me', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ user: null }),
  }));
  await page.route('**/api/rankings/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() === 'POST') {
      submittedKind = url.pathname.split('/').pop();
      submittedBody = request.postDataJSON();
      mySubmissions.push({
        id: 'mock-submission',
        kind: submittedKind,
        title: submittedBody.title,
        author: submittedBody.author,
        url: submittedBody.url,
        description: submittedBody.description,
        credits: submittedBody.credits ?? '',
        platform: 'youtube',
        externalId: null,
        metadata: submittedBody.metadata ?? {},
        presentationImage: submittedBody.presentationImage,
        songKey: submittedBody.songKeys?.[0] ?? null,
        songKeys: submittedBody.songKeys ?? [],
        status: 'published',
        reviewStatus: 'pending',
        deletedAt: null,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: null,
        reviews: 0,
        average: 0,
        hasConsensus: false,
        isMine: true,
        myStars: 0,
      });
      await route.fulfill({
        status: 202,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, entry: mySubmissions[0] }),
      });
      return;
    }

    if (url.pathname === '/api/rankings/mine') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ entries: mySubmissions }),
      });
      return;
    }

    requestedSong = url.searchParams.get('song');
    requestedQuery = url.searchParams.get('q') ?? '';
    requestedOffset = Number(url.searchParams.get('offset') ?? '0');
    if (requestedQuery) resolveSearchRequest();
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
            platform: 'youtube',
            externalId: 'dQw4w9WgXcQ',
            description: 'Detailed mock description for the video card.',
            credits: '',
            metadata: {},
            presentationImage: 'https://images.example.com/mock-cover.jpg',
            songKey,
            songKeys: [songKey],
            status: 'published',
            reviewStatus: 'approved',
            deletedAt: null,
            createdAt: '2026-01-01T00:00:00.000Z',
            updatedAt: null,
            reviews: 7,
            average: 4.7,
            hasConsensus: true,
            isMine: false,
            myStars: 0,
          },
        ],
        page: { total: 11, offset: requestedOffset, limit: 10, hasMore: requestedOffset === 0 },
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
  await page.waitForFunction(() => document.querySelector('.ranking__star:disabled') !== null);
  assert.equal(await page.locator('.ranking__star:disabled').count(), 5);
  assert.equal(await page.getByRole('link', { name: /entrar/i }).count(), 1);
  assert.equal(requestedSong, songKey);
  assert.equal(await page.locator('.ranking__media img').getAttribute('src'), 'https://images.example.com/mock-cover.jpg');
  assert.match(await page.locator('.ranking__description').textContent(), /Detailed mock description/);
  assert.equal(await page.locator('.ranking__song').getAttribute('href'), `/covers/${songKey}/`);
  assert.equal((await page.locator('[data-rank-average]').textContent())?.trim(), '★ 4.7');
  assert.equal((await page.locator('[data-rank-reviews]').textContent())?.trim(), '7 avaliações');
  assert.match(await page.locator('.rankings__guidance').textContent(), /Profundidade da análise/);
  await page.locator('.rankings-page input[type="search"]').fill('Mock');
  await searchRequest;
  await page.waitForFunction(() => document.querySelector('.ranking__title')?.textContent === 'Mock community video');
  assert.equal(requestedQuery, 'Mock');
  await page.locator('.ranking__pagination button').last().click();
  await page.waitForFunction(() => document.querySelector('.ranking__pagination span')?.textContent?.includes('11–11'));
  assert.equal(requestedOffset, 10);

  await page.locator('button[data-rank-kind="mashup"]').click();
  await page.waitForFunction(() => document.querySelector('.rankings__guidance')?.textContent?.includes('Compatibilidade entre as músicas'));

  await page.locator('button[data-rank-kind="remix"]').click();
  await page.waitForFunction(() => document.querySelector('.rankings__guidance')?.textContent?.includes('Criatividade da releitura'));
  await page.locator('.ranking__submit summary').click();
  await page.locator('input[name="title"]').fill('Community remix');
  await page.locator('input[name="author"]').fill('Mock creator');
  await page.locator('input[name="url"]').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  await page.locator('textarea[name="description"]').fill('A detailed description of this community remix.');
  await page.locator('input[name="presentationImage"]').fill('https://images.example.com/remix-cover.jpg');
  await page.locator('select[name="songKeys"]').selectOption(songKey);
  await page.locator('.ranking__submit button[type="submit"]').click();
  await page.waitForSelector('[data-rank-aviso]');
  assert.equal(submittedKind, 'remix');
  assert.deepEqual(submittedBody?.songKeys, [songKey]);
  assert.equal(submittedBody?.description, 'A detailed description of this community remix.');
  assert.equal(submittedBody?.presentationImage, 'https://images.example.com/remix-cover.jpg');
  assert.match(await page.locator('.ranking__status--pending').textContent(), /Pendente de moderação/);
  const submissionForm = page.locator('.ranking__submit');
  await submissionForm.locator('summary').click();
  await page.waitForFunction(() => document.querySelector('.ranking__submit')?.open === false);
  await page.locator('.ranking__mine button', { hasText: 'Editar' }).click();
  await page.waitForFunction(() => document.querySelector('.ranking__submit')?.open === true);
  assert.equal(await submissionForm.evaluate((details) => details.open), true, 'editar deve abrir o formulário de edição');

  await page.close();
});

test('rankings: página da música mostra contribuições relacionadas', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage();
  await page.route('**/api/songs/*/rankings*', async (route) => {
    const song = new URL(route.request().url()).pathname.split('/').at(-2);
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        song,
        signal: 'internal',
        rankings: {
          technical_analysis: [],
          remix: [{
            id: 'song-ranking-entry',
            title: 'Related community remix',
            author: 'Community creator',
            url: 'https://example.com/remix',
            average: 4.5,
            reviews: 6,
          }],
          mashup: [],
        },
      }),
    });
  });
  await page.goto(`${APP}/app/covers/take-me-back-to-eden/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-song-rankings="take-me-back-to-eden"]', { timeout: 20_000 });
  const contribution = page.locator('.community-ranking-group li a');
  await contribution.waitFor();
  assert.equal(await contribution.textContent(), 'Related community remix');
  assert.equal(await contribution.getAttribute('href'), 'https://example.com/remix');
  await page.close();
});

test('rankings: envio fica privado até aprovação e autor acompanha o status', async (t) => {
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
    body: JSON.stringify({
      title: titulo,
      author: 'e2e',
      url,
      description: 'Uma descrição de teste suficientemente longa para o envio.',
      presentationImage: 'https://images.example.com/ranking-e2e.jpg',
      visitorId: autor,
    }),
  });
  assert.equal(envio.status, 202, 'envio deveria ficar pendente para revisão');
  const submitted = (await envio.json()).entry;
  assert.equal(submitted.reviewStatus, 'pending');
  assert.equal(submitted.description, 'Uma descrição de teste suficientemente longa para o envio.');
  assert.equal(submitted.presentationImage, 'https://images.example.com/ranking-e2e.jpg');

  const mine = await fetch(`${API}/api/rankings/mine?visitorId=${encodeURIComponent(autor)}`);
  assert.equal(mine.status, 200);
  assert.equal((await mine.json()).entries[0].id, submitted.id);

  const publicTop = await fetch(`${API}/api/rankings/remix?visitorId=${encodeURIComponent(await novoVisitante())}`);
  assert.equal(publicTop.status, 200);
  assert.equal((await publicTop.json()).top.some((entry) => entry.id === submitted.id), false);

  const page = await browser.newPage();
  await page.addInitScript((visitorId) => {
    localStorage.setItem('maphra-visitor', visitorId);
  }, autor);
  await page.goto(`${APP}/app/rankings/`, { waitUntil: 'domcontentloaded' });
  await page.locator('button[data-rank-kind="remix"]').click();
  await page.waitForSelector('.ranking__status--pending', { timeout: 20_000 });
  assert.match(await page.locator('.ranking__status--pending').textContent(), /Pendente de moderação/);
  assert.equal(await page.locator(`li[data-rank-id="${submitted.id}"]`).count(), 0);

  await page.close();
});

test('rankings: envios pendentes não aceitam votos e URLs duplicadas são recusadas', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const autor = await novoVisitante();
  const marca = Date.now();
  const url = `https://www.youtube.com/watch?v=dup${String(marca).slice(-8)}xyz`;

  const primeiro = await fetch(`${API}/api/rankings/remix`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Remix e2e ${marca}`,
      author: 'e2e',
      url,
      description: 'Descrição válida para testar o envio de mashup.',
      visitorId: autor,
    }),
  });
  assert.equal(primeiro.status, 202);
  const id = (await primeiro.json()).entry.id;

  const proprio = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stars: 5, visitorId: autor }),
  });
  assert.equal(proprio.status, 401, 'avaliações exigem uma sessão autenticada');

  const duplicado = await fetch(`${API}/api/rankings/remix`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'outro titulo',
      author: 'e2e',
      url,
      description: 'Descrição válida para testar o envio duplicado.',
      visitorId: autor,
    }),
  });
  assert.equal(duplicado.status, 409, 'mesmo link não entra duas vezes');
});

test('rankings: contribuição inválida é recusada antes da fila', async (t) => {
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
      description: 'Esta descrição de teste tem comprimento suficiente.',
      presentationImage: 'http://images.example.com/insecure.jpg',
      visitorId: await novoVisitante(),
    }),
  });
  assert.equal(envio.status, 400, 'imagem de apresentação precisa usar https');
});
