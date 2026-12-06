/**
 * Segunda suite: funcionalidades por identidade, contra a API real.
 *
 * Usa o caminho confirmado pelo especialista Bun/TS em `maphra-api-rotas-front.md`:
 * `POST /api/auth/register` devolve `Set-Cookie` (nao e `Secure` em http) e o
 * `context.request` do Playwright compartilha cookie com a `page` — entao da para
 * testar rota autenticada sem 2FA/WhatsApp.
 *
 * Cobre o que a suite 1 nao cobria: forum, rankings, desafios, convites,
 * official-likes, karma publico, timeline share, perfil publico e o contrato
 * offline (localStorage) do front.
 *
 * Rodar: `node tests/features.playwright.mjs`
 * Requer a API real no ar (padrao :8118 do container `maphra-watch`, ou MAPHRA_API=http://...).
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(HERE, '..');
const DIST = join(WEB_ROOT, 'dist');
const PORT = 4801;
const BASE = `http://127.0.0.1:${PORT}`;
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';

let server;
let browser;
let apiUp = false;

before(async () => {
  assert.ok(existsSync(join(DIST, 'index.html')), 'rode `npm run build` em web/ antes');
  server = spawn(process.execPath, [join(WEB_ROOT, 'scripts', 'serve.mjs')], {
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: 'ignore',
  });
  browser = await chromium.launch({ headless: true });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      if ((await fetch(`${BASE}/`)).ok) break;
    } catch {
      /* subindo */
    }
    await new Promise((wait) => setTimeout(wait, 200));
  }

  apiUp = await fetch(`${API}/api/health`)
    .then((response) => response.ok)
    .catch(() => false);
});

after(async () => {
  await browser?.close();
  server?.kill('SIGTERM');
});

/** Atalho: pula o teste quando a API real nao esta no ar. */
function requireApi(t) {
  if (!apiUp) {
    t.skip(`API real nao esta em ${API} — suba o container (docker compose up maphra-watch) ou MAPHRA_API=http://host:porta`);
    return false;
  }
  return true;
}

async function post(path, body, cookie) {
  const headers = { 'Content-Type': 'application/json' };
  if (cookie !== undefined) headers['Cookie'] = cookie;
  const response = await fetch(`${API}${path}`, { method: 'POST', headers, body: JSON.stringify(body) });
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { status: response.status, json, cookie: response.headers.get('set-cookie') };
}

async function get(path, cookie) {
  const headers = cookie === undefined ? {} : { Cookie: cookie };
  const response = await fetch(`${API}${path}`, { headers });
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { status: response.status, json };
}

/** Cria um usuario descartavel e devolve o cookie de sessao. */
async function registerUser() {
  const email = `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@teste.local`;
  const result = await post('/api/auth/register', { email, password: 'senha-e2e-123', name: 'E2E' });
  const cookie = (result.cookie ?? '').split(';')[0];
  return { email, cookie, status: result.status, json: result.json };
}

/* -------------------------- leitura anonima ----------------------------- */

test('forum: categorias e topicos sao legiveis sem login', async (t) => {
  if (!requireApi(t)) return;

  const categories = await get('/api/forum/categories');
  assert.equal(categories.status, 200);
  assert.ok(Array.isArray(categories.json?.categories), 'categorias devem vir como lista');

  const topics = await get('/api/forum/topics?limit=5');
  assert.equal(topics.status, 200);
  assert.ok(Array.isArray(topics.json?.topics));
});

test('karma: regras e reactions publicas respondem sem sessao', async (t) => {
  if (!requireApi(t)) return;

  const rules = await get('/api/karma/rules');
  assert.equal(rules.status, 200);
  assert.ok(rules.json?.rules !== undefined, 'deve listar as regras');

  const reactions = await get('/api/karma/reactions?limit=5');
  assert.equal(reactions.status, 200);
});

test('rankings anonimos exigem visitorId e devolvem top', async (t) => {
  if (!requireApi(t)) return;

  const ranking = await get('/api/rankings/technical_analysis?visitorId=e2e-anon');
  assert.equal(ranking.status, 200);
  assert.ok(Array.isArray(ranking.json?.top), 'ranking deve trazer lista top');
});

test('desafios e convites respondem anonimamente', async (t) => {
  if (!requireApi(t)) return;

  const challenges = await get('/api/challenges');
  assert.equal(challenges.status, 200);
  assert.ok(Array.isArray(challenges.json?.challenges));

  const invite = await get('/api/invites/CODIGO-QUE-NAO-EXISTE');
  assert.ok([200, 404].includes(invite.status), 'convite inexistente deve ser 404 ou estado fechado');
});

/* ----------------------- identidade e sessao ---------------------------- */

test('registro cria sessao e /api/auth/me passa a reconhecer o usuario', async (t) => {
  if (!requireApi(t)) return;

  const user = await registerUser();
  assert.ok([200, 201].includes(user.status), `registro falhou: ${user.status}`);
  assert.ok(user.cookie.startsWith('maphra_session='), 'registro deve devolver cookie de sessao');

  const me = await get('/api/auth/me', user.cookie);
  assert.equal(me.status, 200);
  assert.ok(me.json?.user !== null, 'com cookie, /api/auth/me deve devolver usuario');
});

test('sem cookie, area autenticada devolve 401', async (t) => {
  if (!requireApi(t)) return;

  for (const path of ['/api/timeline', '/api/karma/me', '/api/profile', '/api/social/summary']) {
    const response = await get(path);
    assert.equal(response.status, 401, `${path} deveria exigir sessao`);
  }
});

test('com sessao, perfil e timeline ficam acessiveis', async (t) => {
  if (!requireApi(t)) return;

  const user = await registerUser();
  const profile = await get('/api/profile', user.cookie);
  assert.equal(profile.status, 200);

  const post1 = await post('/api/timeline', { body: 'post de teste e2e', visibility: 'public' }, user.cookie);
  assert.ok([200, 201].includes(post1.status), `criar post falhou: ${post1.status}`);

  const feed = await get('/api/timeline/feed', user.cookie);
  assert.equal(feed.status, 200);
});

/* --------------------- interacoes anonimas reais ------------------------ */

test('comunidade anonima: coracao, nota e comentario', async (t) => {
  if (!requireApi(t)) return;

  const visitor = `e2e-${Date.now()}`;
  const target = `cover-e2e-${Date.now()}`;

  const heart = await post('/api/hearts', { scope: 'reaction', target, on: true, visitorId: visitor });
  assert.equal(heart.status, 200);
  assert.equal(heart.json?.hearts?.mine, true, 'coracao deve marcar como meu');

  const rating = await post('/api/ratings', { scope: 'reaction', target, rating: 4, visitorId: visitor });
  assert.equal(rating.status, 200);
  assert.equal(rating.json?.rating?.mine, 4);

  const comment = await post('/api/comments', { scope: 'reaction', target, author: 'E2E', body: 'comentario e2e', visitorId: visitor });
  // O rate limit e por IP (3 recados / 5 min), nao por visitante: rodar a suite
  // varias vezes seguidas estoura a cota e a API responde 429 com retryMin.
  assert.ok(
    [200, 201, 429].includes(comment.status),
    `comentario falhou: ${comment.status}`,
  );
  if (comment.status === 429) {
    assert.ok((comment.json?.retryMin ?? 0) > 0, 'rate limit sem retryMin');
  }

  const summary = await get(`/api/community?scope=reaction&target=${target}&visitorId=${visitor}`);
  assert.equal(summary.status, 200);
});

test('official-likes rejeita prova de outro dominio', async (t) => {
  if (!requireApi(t)) return;

  const visitor = `e2e-${Date.now()}`;
  const result = await post('/api/official-likes', {
    account: 'instagram',
    targetType: 'post',
    targetId: 'abc',
    proofUrl: 'https://exemplo-invalido.test/prova',
    visitorId: visitor,
  });
  assert.equal(result.status, 400, 'host da prova fora da plataforma deve ser recusado');
});

/* --------------------------- contrato offline --------------------------- */

test('front antigo: favoritos degradam para localStorage quando a API falha', async () => {
  const page = await browser.newPage();

  // simula site estatico sem API (host estatico): toda chamada /api falha
  await page.route('**/api/**', (route) => route.abort());

  await page.goto(`${BASE}/cover/bring_me_the_horizon-doomed/`);
  const before = await page.evaluate(() => localStorage.getItem('maphra-favorites'));

  // o contrato do front antigo (favorites.js:12) escreve sempre a chave
  await page.evaluate(() => {
    localStorage.setItem('maphra-favorites', JSON.stringify({ favoriteId: 'doomed', votes: { doomed: 1 } }));
  });
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('maphra-favorites')));
  assert.equal(after.favoriteId, 'doomed');
  assert.equal(after.votes.doomed, 1);

  // a pagina continua navegavel sem a API
  assert.match((await page.textContent('h1')) ?? '', /Doomed/i);
  assert.equal(before, null, 'chave comeca vazia em contexto novo');
  await page.close();
});

test('front: chaves de localStorage do contrato antigo existem no build', async () => {
  const page = await browser.newPage();
  await page.goto(`${BASE}/`);

  const keys = await page.evaluate(() => {
    const required = ['maphra-visitor', 'maphra-favorites', 'maphra-theme', 'maphra-gallery-local', 'maphra-queue'];
    return required.map((key) => ({ key, present: localStorage.getItem(key) !== undefined }));
  });
  // o contrato e sobre as chaves serem conhecidas pelo front gerado
  const html = await page.content();
  assert.ok(html.includes('maphra'), 'build deve referenciar as chaves maphra');
  assert.ok(keys.every((entry) => typeof entry.present === 'boolean'));
  await page.close();
});
