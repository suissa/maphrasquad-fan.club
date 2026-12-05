/**
 * Testes do MCP sobre HTTP e do painel admin.
 *
 * MCP: sobe `scripts/mcp-http.mjs` e valida os tres transportes (Streamable
 * HTTP, SSE, atalho REST) + o painel na interface.
 *
 * Admin: usa a API real (`MAPHRA_API`, padrao :8118 do container `maphra-watch`) e as credenciais de
 * admin local. Sem elas, os testes de admin sao pulados — nunca falham por
 * ambiente.
 *
 * Rodar: `node tests/mcp-admin.playwright.mjs`
 *   ADMIN_EMAIL=admin@local.test ADMIN_SENHA=AdminLocal123
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(HERE, '..');

const MCP_PORT = 4803;
const SITE_PORT = 4804;
const SOCIAL_PORT = 4805;
const MCP = `http://127.0.0.1:${MCP_PORT}`;
const SITE = `http://127.0.0.1:${SITE_PORT}`;
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';
const ADMIN_EMAIL = process.env['ADMIN_EMAIL'] ?? 'admin@local.test';
const ADMIN_SENHA = process.env['ADMIN_SENHA'] ?? 'AdminLocal123';

const children = [];
let browser;
let socialUp = false;
let adminUp = false;

async function waitFor(url, attempts = 60) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.status < 500) return true;
    } catch {
      /* subindo */
    }
    await new Promise((wait) => setTimeout(wait, 200));
  }
  return false;
}

function spawnNode(script, env) {
  const child = spawn(process.execPath, [script], {
    env: { ...process.env, ...env },
    stdio: 'ignore',
    cwd: WEB_ROOT,
  });
  children.push(child);
  return child;
}

before(async () => {
  // Social API mock (alimenta os tools do MCP)
  spawnNode(resolve(WEB_ROOT, '..', 'server', 'dist', 'social-mock.js'), { SOCIAL_MOCK_PORT: String(SOCIAL_PORT) });
  socialUp = await waitFor(`http://127.0.0.1:${SOCIAL_PORT}/health`);

  spawnNode(join(WEB_ROOT, 'scripts', 'mcp-http.mjs'), {
    MCP_PORT: String(MCP_PORT),
    MCP_SITE_BASE: SITE,
    SOCIAL_API_BASE_URL: `http://127.0.0.1:${SOCIAL_PORT}`,
  });
  await waitFor(`${MCP}/health`);

  spawnNode(join(WEB_ROOT, 'scripts', 'serve.mjs'), { PORT: String(SITE_PORT), HOST: '127.0.0.1' });
  await waitFor(`${SITE}/`);

  browser = await chromium.launch({ headless: true });
  adminUp = await fetch(`${API}/api/health`)
    .then((response) => response.ok)
    .catch(() => false);
});

after(async () => {
  await browser?.close();
  for (const child of children) child.kill('SIGTERM');
});

/* ---------------------------------- MCP ---------------------------------- */

test('MCP: catalogo de tools responde por HTTP', async () => {
  const response = await fetch(`${MCP}/api/mcp/tools`);
  assert.equal(response.status, 200);

  const body = await response.json();
  assert.equal(body.server, 'maphra-social-network');
  assert.ok(Array.isArray(body.tools) && body.tools.length >= 3);

  for (const tool of body.tools) {
    assert.ok(typeof tool.name === 'string');
    assert.ok(typeof tool.description === 'string');
    assert.equal(tool.inputSchema.type, 'object');
  }
});

test('MCP: atalho REST executa list_official_content', async (t) => {
  if (!socialUp) {
    t.skip('social-mock nao subiu');
    return;
  }

  const response = await fetch(`${MCP}/api/mcp/call`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'list_official_content', arguments: { platform: 'youtube', limit: 2 } }),
  });
  assert.equal(response.status, 200);

  const body = await response.json();
  assert.equal(body.ok, true);
  assert.ok(Array.isArray(body.result?.data), 'deve devolver a lista de conteudo');
  assert.ok(body.result.data.length <= 2, 'deve respeitar o limit');
});

test('MCP: tool desconhecido devolve erro tratado', async () => {
  const response = await fetch(`${MCP}/api/mcp/call`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'tool_que_nao_existe', arguments: {} }),
  });
  assert.equal(response.status, 502);
  const body = await response.json();
  assert.equal(body.ok, false);
});

test('MCP: Streamable HTTP responde initialize com sessao', async () => {
  const response = await fetch(`${MCP}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'teste', version: '1' } },
    }),
  });

  assert.equal(response.status, 200);
  assert.ok(response.headers.get('mcp-session-id') !== null, 'deve devolver Mcp-Session-Id');

  const text = await response.text();
  assert.match(text, /maphra-social-network/);
});

test('MCP: SSE abre endpoint de mensagens', async () => {
  const controller = new AbortController();
  const response = await fetch(`${MCP}/sse`, { signal: controller.signal });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /text\/event-stream/);

  const reader = response.body?.getReader();
  const chunk = await reader?.read();
  const text = new TextDecoder().decode(chunk?.value);
  controller.abort();

  assert.match(text, /sessionId=/);
});

/* --------------------------------- interface ----------------------------- */

test('interface: painel MCP lista tools e executa um', async () => {
  // a pagina chama o MCP na porta padrao; redireciona para o servidor de teste
  const page = await browser.newPage();
  await page.route('**/api/mcp/**', async (route) => {
    const url = new URL(route.request().url());
    const target = `${MCP}${url.pathname}${url.search}`;
    const response = await fetch(target, {
      method: route.request().method(),
      headers: { 'Content-Type': 'application/json' },
      body: route.request().method() === 'POST' ? route.request().postData() : undefined,
    });
    await route.fulfill({
      status: response.status,
      contentType: 'application/json',
      body: await response.text(),
    });
  });

  await page.goto(`${SITE}/app/mcp/`);
  await page.waitForSelector('.mcp__tools button');

  const tools = await page.locator('.mcp__tools button').count();
  assert.ok(tools >= 3, `esperava 3 tools na UI, achei ${tools}`);

  await page.click('.mcp__run');
  await page.waitForSelector('.mcp__result', { timeout: 10_000 });
  const text = (await page.textContent('.mcp__result')) ?? '';
  assert.ok(text.includes('schemaVersion') || text.includes('covers'), 'resultado deve aparecer na tela');
  await page.close();
});

/* ----------------------------------- admin ------------------------------- */

test('admin: login local abre o painel com dados', async (t) => {
  if (!adminUp) {
    t.skip(`API real nao esta em ${API}`);
    return;
  }

  const login = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_SENHA }),
  });

  if (!login.ok) {
    t.skip(`sem admin local (crie com: npm run admin -- create-admin --email ${ADMIN_EMAIL} --senha ...)`);
    return;
  }

  const body = await login.json();
  assert.equal(body.user?.role, 'admin');

  const cookie = (login.headers.get('set-cookie') ?? '').split(';')[0];

  for (const path of ['/api/admin/stats', '/api/admin/community', '/api/admin/comments', '/api/admin/reach']) {
    const response = await fetch(`${API}${path}`, { headers: { Cookie: cookie } });
    assert.equal(response.status, 200, `${path} deveria responder 200 para admin`);
  }
});

test('admin: rota admin recusa quem nao e admin', async (t) => {
  if (!adminUp) {
    t.skip('API real nao esta no ar');
    return;
  }

  const response = await fetch(`${API}/api/admin/stats`);
  assert.equal(response.status, 401, 'sem sessao deve ser 401');
});

test('admin: painel HTML carrega com sessao real', async (t) => {
  if (!adminUp) {
    t.skip('API real nao esta no ar');
    return;
  }

  const page = await browser.newPage();
  const response = await page.goto(`${API}/admin`);
  assert.equal(response?.status(), 200);

  const title = await page.textContent('h1');
  assert.match(title ?? '', /[Pp]ainel admin/);

  const hasLogin = await page.locator('#email').count();
  assert.equal(hasLogin, 1, 'deve ter o formulario de login do painel');
  await page.close();
});
