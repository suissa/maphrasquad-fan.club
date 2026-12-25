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

async function loginAdmin() {
  const response = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env['ADMIN_EMAIL'] ?? 'admin@local.test',
      password: process.env['ADMIN_SENHA'] ?? 'AdminLocal123',
    }),
  });
  assert.equal(response.status, 200, 'login de admin para aprovar ranking');
  const cookie = response.headers.get('set-cookie')?.split(';', 1)[0];
  assert.ok(cookie, 'login de admin precisa definir cookie de sessão');
  return cookie;
}

/**
 * Cadastro por link exige sessão: os envios de teste usam uma conta comum,
 * nunca visitante anônimo e nunca o admin (que avalia o envio dos outros).
 */
async function novaConta() {
  const marca = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const response = await fetch(`${API}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: `e2e-${marca}@maphra.test`, password: 'E2eSenha123', name: 'e2e' }),
  });
  assert.equal(response.status, 200, 'conta de e2e criada');
  const cookie = response.headers.get('set-cookie')?.split(';', 1)[0];
  assert.ok(cookie, 'cadastro precisa definir cookie de sessão');
  return cookie;
}

async function aprovarRanking(id, cookie) {
  const response = await fetch(`${API}/api/admin/rankings/moderate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ id, action: 'approve' }),
  });
  assert.equal(response.status, 200, 'moderação deve aprovar o envio');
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
  assert.deepEqual(kinds, ['technical_analysis', 'remix', 'mashup', 'reaction', 'music_video']);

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

test('rankings: deep link abre a aba e destaca conteúdo fora do top 10', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const entry = {
    id,
    kind: 'remix',
    title: 'Remix fora do Top 10',
    author: 'e2e',
    url: 'https://www.youtube.com/watch?v=outside',
    canonicalUrl: 'https://www.youtube.com/watch?v=outside',
    platform: 'youtube',
    externalId: 'outside',
    description: '',
    credits: null,
    thumbnail: null,
    songKey: 'doomed',
    songs: [{ key: 'doomed', position: 0 }],
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: null,
    reviews: 10,
    average: 5,
    hasConsensus: true,
    isMine: false,
    myStars: 0,
  };
  const page = await browser.newPage();
  await page.route('**/api/rankings/remix**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ kind: 'remix', signal: 'stable', top: [], total: 11, limit: 10, offset: 0, hasMore: true }),
    }),
  );
  await page.route(`**/api/rankings/content/${id}**`, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ entry }) }),
  );

  await page.goto(`${APP}/app/rankings/?kind=remix&id=${id}&song=doomed`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector(`li[data-rank-highlight="true"][data-rank-id="${id}"]`, { timeout: 20_000 });
  assert.equal(await page.locator('button[data-rank-kind="remix"]').getAttribute('aria-pressed'), 'true');

  await page.close();
});

test('rankings: envio aprovado aparece com média e contagem', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const autor = await novoVisitante();
  const marca = Date.now();
  const titulo = `Remix e2e ${marca}`;
  const url = `https://www.youtube.com/watch?v=e2e${marca}`;
  const autorCookie = await novaConta();

  const envio = await fetch(`${API}/api/rankings/remix`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: autorCookie },
    body: JSON.stringify({ title: titulo, author: 'e2e', url, songKeys: ['doomed'], visitorId: autor }),
  });
  assert.equal(envio.status, 202, 'envio novo deve aguardar moderação');

  const entry = (await envio.json()).entry;
  assert.equal(entry.reviewStatus, 'pending');
  const id = entry.id;
  const adminCookie = await loginAdmin();
  await aprovarRanking(id, adminCookie);
  const nota = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({ stars: 5 }),
  });
  assert.equal(nota.status, 200);

  const search = await fetch(`${API}/api/search/rankings?q=${encodeURIComponent(titulo)}`);
  assert.equal(search.status, 200);
  assert.ok((await search.json()).entries.some((item) => item.id === id));
  const bySong = await fetch(`${API}/api/songs/doomed/rankings?visitorId=${encodeURIComponent(autor)}`);
  assert.equal(bySong.status, 200);
  assert.ok((await bySong.json()).rankings.remix.some((item) => item.id === id));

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
  const adminCookie = await loginAdmin();

  // sem sessão, nem o envio manual entra
  const anonimo = await fetch(`${API}/api/rankings/mashup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'anonimo', author: 'e2e', url, songKeys: ['doomed', 'silence'], visitorId: autor }),
  });
  assert.equal(anonimo.status, 401, 'cadastro exige login');

  const primeiro = await fetch(`${API}/api/rankings/mashup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    // Musicas associadas sao opcionais para Mashup.
    body: JSON.stringify({
      title: `Mashup e2e ${marca}`,
      author: 'e2e',
      url,
      songKeys: ['doomed', 'silence'],
      visitorId: autor,
    }),
  });
  assert.equal(primeiro.status, 202);
  const id = (await primeiro.json()).entry.id;
  await aprovarRanking(id, adminCookie);

  const proprio = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({ stars: 5 }),
  });
  assert.equal(proprio.status, 403, 'ninguém avalia o próprio envio');

  const duplicado = await fetch(`${API}/api/rankings/mashup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({
      title: 'outro titulo',
      author: 'e2e',
      url,
      songKeys: ['doomed', 'silence'],
      visitorId: autor,
    }),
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
    headers: { 'Content-Type': 'application/json', Cookie: await novaConta() },
    body: JSON.stringify({
      title: `Analise e2e ${Date.now()}`,
      author: 'e2e',
      url: `https://www.youtube.com/watch?v=ta${Date.now()}`,
      visitorId: await novoVisitante(),
    }),
  });
  assert.equal(envio.status, 202);
  const id = (await envio.json()).entry.id;
  const adminCookie = await loginAdmin();
  await aprovarRanking(id, adminCookie);

  const invalida = await fetch(`${API}/api/rankings/content/${id}/rating`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({ stars: 9 }),
  });
  assert.equal(invalida.status, 400, 'só 1..5 estrelas');
});
