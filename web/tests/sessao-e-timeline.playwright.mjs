/**
 * Sessão e estados da timeline, com a API mockada no navegador.
 *
 * Três bugs medidos em produção:
 *  1. conta criada por WhatsApp tem `name: null`, e o app tratava isso como
 *     "sem sessão" (formulário de e-mail/senha aparecia no lugar do nome);
 *  2. o formulário de e-mail/senha não existe mais (o site é passwordless):
 *     quem não tem sessão recebe o caminho para `/account/`;
 *  3. zero posts com sessão caía em "Could not load the posts right now.".
 *
 * O mock de `/api/**` mantém o teste independente do banco.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';

const CONTA_WHATSAPP = {
  id: 'd0deaaa0-f4b2-4183-87b8-7e474188d793',
  name: null,
  nick: 'd0de',
  phone: '5515991957645',
  role: 'visitor',
};

let browser;

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

async function appUp() {
  try {
    const res = await fetch(`${APP}/app/`);
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Monta a página com respostas controladas da API.
 * `sessao`: objeto do usuário ou null (sem sessão).
 */
async function abrir(page, { sessao, timeline = 200, feed = 200, busca = 200 }) {
  await page.route('**/api/auth/me', (rota) =>
    rota.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ user: sessao }) }),
  );
  const responder = (status, corpo) => (rota) =>
    rota.fulfill({ status, contentType: 'application/json', body: JSON.stringify(corpo) });
  await page.route('**/api/timeline/feed', timeline === 200 ? responder(200, { posts: [] }) : responder(timeline, { error: 'boom' }));
  await page.route('**/api/timeline', (rota) => {
    if (rota.request().method() !== 'GET') return rota.continue();
    return timeline === 200
      ? responder(200, { posts: [] })(rota)
      : responder(timeline, { error: sessao === null ? 'nao autenticado' : 'boom' })(rota);
  });
  await page.route('**/api/search/posts**', busca === 200 ? responder(200, { posts: [] }) : responder(busca, { error: 'boom' }));
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  await page.goto(`${APP}/app/timeline/`, { waitUntil: 'networkidle' });
}

test('conta criada por WhatsApp (name null) aparece logada e sem formulário de senha', async (t) => {
  if (!(await appUp())) {
    t.skip(`app não está em ${APP}`);
    return;
  }
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await abrir(page, { sessao: CONTA_WHATSAPP, timeline: 200 });
    assert.equal(await page.locator('[data-session="logged"]').count(), 1, 'a sessão com name null precisa contar como logada');
    assert.equal(await page.locator('[data-session="login"]').count(), 0, 'não existe mais formulário de e-mail/senha');
    assert.equal(await page.locator('input[type="password"]').count(), 0, 'nenhuma tela pede senha');
    const texto = await page.locator('[data-session="logged"]').innerText();
    assert.ok(texto.includes('@d0de'), `esperava o @nick no lugar do nome nulo: ${texto}`);
    assert.equal(await page.locator('[data-timeline-error]').count(), 0, 'sessão com 0 posts não é erro');
  } finally {
    await page.close();
  }
});

test('sem sessão: só o CTA para /account/, nenhum campo de e-mail ou senha', async (t) => {
  if (!(await appUp())) {
    t.skip(`app não está em ${APP}`);
    return;
  }
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await abrir(page, { sessao: null, timeline: 401 });
    const anon = page.locator('[data-session="anon"]');
    assert.equal(await anon.count(), 1, 'sem sessão precisa mostrar o CTA');
    const cta = anon.locator('a[data-session-cta]');
    assert.equal(await cta.getAttribute('href'), '/account/');
    assert.equal((await cta.innerText()).trim(), 'Entrar com WhatsApp');
    assert.equal(await page.locator('input[type="email"]').count(), 0);
    assert.equal(await page.locator('input[type="password"]').count(), 0);
    assert.equal(await page.locator('[data-timeline-anon]').count(), 1, 'sem sessão a timeline explica o motivo');
    assert.equal(await page.locator('[data-timeline-error]').count(), 0, 'sem sessão não é erro de carregamento');
  } finally {
    await page.close();
  }
});

test('logado com 0 posts: texto de "nenhum post ainda", sem tom de erro', async (t) => {
  if (!(await appUp())) {
    t.skip(`app não está em ${APP}`);
    return;
  }
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await abrir(page, { sessao: CONTA_WHATSAPP, timeline: 200 });
    const vazio = page.locator('[data-timeline-empty]');
    assert.equal(await vazio.count(), 1, 'logado e sem posts precisa do estado de vazio');
    assert.match((await vazio.innerText()).trim(), /Nenhum post ainda/);
    assert.equal(await page.locator('[data-timeline-error]').count(), 0);
  } finally {
    await page.close();
  }
});

test('erro real de rede: aí sim a mensagem de erro aparece', async (t) => {
  if (!(await appUp())) {
    t.skip(`app não está em ${APP}`);
    return;
  }
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await abrir(page, { sessao: CONTA_WHATSAPP, timeline: 500, feed: 500, busca: 500 });
    assert.equal(await page.locator('[data-timeline-error]').count(), 1, '500 nas três leituras é erro de verdade');
    assert.match((await page.locator('[data-timeline-error]').innerText()).trim(), /Não foi possível carregar/);
    assert.equal(await page.locator('[data-timeline-empty]').count(), 0);
  } finally {
    await page.close();
  }
});
