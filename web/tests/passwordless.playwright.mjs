/**
 * Teste Playwright VISIVEL (headless: false) para 2FA passwordless:
 * WhatsApp -> magic link (?token=) -> passkey (registration -> onboarding -> logout -> authentication).
 *
 * Exige interacao real do usuario no prompt do Windows Hello / security key.
 * Nao simula WebAuthn nem deixa o teste passar sem a passkey.
 *
 * Nao roda no CI: precisa de usuario na frente do navegador e de um display. A
 * suite `npm test` inclui `tests/*.playwright.mjs`, entao aqui a execucao e
 * pulada quando `CI` esta definida ou quando nao ha display (Linux sem $DISPLAY).
 * Para forcar mesmo assim: `PASSKEY_E2E=1`.
 *
 * Uso:
 *   cd web
 *   MAPHRA_APP=http://localhost:5299 MAPHRA_API=http://localhost:8399 node tests/passwordless.playwright.mjs
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = (process.env['MAPHRA_APP'] ?? 'http://localhost:5299').replace(/\/$/, '');
const API = (process.env['MAPHRA_API'] ?? 'http://localhost:8399').replace(/\/$/, '');
/** Ha display para abrir navegador visivel? (Linux sem XWayland/X11 nao tem) */
const HAS_DISPLAY = process.platform !== 'linux' || Boolean(process.env['DISPLAY']);

/** Forca a execucao interativa mesmo em CI/headless. */
const FORCE_INTERACTIVE = process.env['PASSKEY_E2E'] === '1';

/**
 * O teste so faz sentido com alguem para aprovar a passkey: fora do CI e com
 * display, salvo `PASSKEY_E2E=1`.
 */
const INTERACTIVE = FORCE_INTERACTIVE || (!process.env['CI'] && HAS_DISPLAY);

const PASSKEY_TIMEOUT_MS = Math.max(180_000, Number(process.env['PASSKEY_TIMEOUT_MS'] ?? 180_000));
const DEMO_WAIT_MS = Number(process.env['PASSKEY_DEMO_WAIT_MS'] ?? 0);
const WAIT_MS = DEMO_WAIT_MS > 0 ? DEMO_WAIT_MS : PASSKEY_TIMEOUT_MS;

let browser;

function extractTokenFromDevLink(devLink) {
  const raw = String(devLink || '');
  const hashMatch = raw.match(/#link=([A-Za-z0-9._-]+)/);
  if (hashMatch?.[1]) return hashMatch[1];
  const queryMatch = raw.match(/[?&]token=([A-Za-z0-9._-]+)/);
  if (queryMatch?.[1]) return queryMatch[1];
  throw new Error(`devLink sem token reconhecivel: ${raw}`);
}

function randomLetters(len) {
  const abc = 'abcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < len; i += 1) {
    out += abc[Math.floor(Math.random() * abc.length)];
  }
  return out;
}

async function fetchAuthMe(page) {
  return page.evaluate(async () => {
    const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  });
}

before(async () => {
  if (!INTERACTIVE) return;
  const launchOpts = { headless: false };
  if (process.env['PW_CHANNEL']) {
    launchOpts.channel = process.env['PW_CHANNEL'];
  }
  browser = await chromium.launch(launchOpts);
});

after(async () => {
  await browser?.close();
});

test('2FA passwordless: registro com passkey, onboarding, logout e autenticacao', {
  timeout: WAIT_MS * 2 + 60_000,
  skip: INTERACTIVE ? false : 'precisa de navegador visivel e alguem para aprovar a passkey (rode local; PASSKEY_E2E=1 forca)'
}, async () => {
  const health = await fetch(`${API}/api/countries`, { signal: AbortSignal.timeout(4000) }).catch(() => null);
  assert.ok(health && health.ok, `API local indisponivel em ${API} (inicie com PORT=8399 TWOFA_MODE=native MAGIC_LINK_DEV=1)`);

  const context = await browser.newContext();
  const page = await context.newPage();

  // Telefone unico para garantir modo registration na primeira passagem
  const phone = `55119${String(Date.now()).slice(-8)}`;
  const alias = `pass${randomLetters(6)}`;

  try {
    // 1) Abre /app/conta/ e pede o magic link
    await page.goto(`${APP}/app/conta/`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="account-country"]').selectOption('BR');
    await page.locator('[data-testid="account-phone"]').fill(phone);

    const [reqRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/2fa/request') && r.request().method() === 'POST'),
      page.locator('[data-testid="account-send-link"]').click(),
    ]);
    assert.equal(reqRes.status(), 200, 'POST /api/2fa/request deve retornar 200');
    const reqJson = await reqRes.json();
    assert.ok(reqJson.devLink, 'MAGIC_LINK_DEV=1 precisa devolver devLink para o teste');
    const regToken = extractTokenFromDevLink(reqJson.devLink);

    // 2) Abre o link no formato ?token= (defeito coberto) e confirma limpeza da URL
    await page.goto(`${APP}/app/conta/?token=${encodeURIComponent(regToken)}`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.location.search === '' && window.location.hash === '', null, { timeout: 5000 });
    assert.equal(new URL(page.url()).pathname, '/app/conta/', 'URL deve permanecer em /app/conta/ sem query/hash');

    // 3) Dispara registro da passkey e aguarda o usuario concluir o prompt real
    console.log('\n==============================================================');
    console.log('registre a passkey agora (Windows Hello / security key)');
    console.log(`Aguardando ate ${Math.round(WAIT_MS / 1000)}s...`);
    console.log('==============================================================\n');

    await page.locator('[data-testid="account-confirm-passkey"]').click();

    const outcome = await Promise.race([
      page.locator('[data-testid="account-alias"]').waitFor({ state: 'visible', timeout: WAIT_MS }).then(() => 'alias'),
      page.waitForURL('**/app/timeline/**', { timeout: WAIT_MS }).then(() => 'timeline'),
      page.locator('[data-testid="account-error"]').waitFor({ state: 'visible', timeout: WAIT_MS }).then(async () => {
        const msg = await page.locator('[data-testid="account-error"]').textContent();
        throw new Error(`Falha na cerimonia de registro da passkey: ${msg}`);
      }),
    ]);

    if (outcome === 'alias') {
      await page.locator('[data-testid="account-alias"]').fill(alias);
      await page.locator('[data-testid="account-save-alias"]').click();
      await page.waitForURL('**/app/timeline/**', { timeout: 15_000 });
    }

    // 4) Valida GET /api/auth/me 200 com usuario autenticado
    const meAfterReg = await fetchAuthMe(page);
    assert.equal(meAfterReg.status, 200, 'GET /api/auth/me deve retornar 200 apos registro');
    assert.ok(meAfterReg.data?.user, 'GET /api/auth/me deve conter user apos registro');

    // 5) Sai da conta e repete o login em modo authentication
    await page.goto(`${APP}/app/conta/`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="account-logout"]').click();
    await page.locator('[data-testid="account-phone"]').waitFor({ state: 'visible', timeout: 10_000 });

    const meAfterLogout = await fetchAuthMe(page);
    assert.equal(meAfterLogout.data?.user ?? null, null, 'Sessao deve estar limpa apos logout');

    await page.locator('[data-testid="account-country"]').selectOption('BR');
    await page.locator('[data-testid="account-phone"]').fill(phone);

    const [authReqRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/2fa/request') && r.request().method() === 'POST'),
      page.locator('[data-testid="account-send-link"]').click(),
    ]);
    assert.equal(authReqRes.status(), 200, 'Segundo POST /api/2fa/request deve retornar 200');
    const authReqJson = await authReqRes.json();
    const authToken = extractTokenFromDevLink(authReqJson.devLink);

    await page.goto(`${APP}/app/conta/?token=${encodeURIComponent(authToken)}`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.location.search === '' && window.location.hash === '', null, { timeout: 5000 });

    console.log('\n==============================================================');
    console.log('autentique com a passkey agora (modo authentication)');
    console.log(`Aguardando ate ${Math.round(WAIT_MS / 1000)}s...`);
    console.log('==============================================================\n');

    await page.locator('[data-testid="account-confirm-passkey"]').click();

    await Promise.race([
      page.waitForURL('**/app/timeline/**', { timeout: WAIT_MS }),
      page.locator('[data-testid="account-error"]').waitFor({ state: 'visible', timeout: WAIT_MS }).then(async () => {
        const msg = await page.locator('[data-testid="account-error"]').textContent();
        throw new Error(`Falha na cerimonia de autenticacao da passkey: ${msg}`);
      }),
    ]);

    const meAfterAuth = await fetchAuthMe(page);
    assert.equal(meAfterAuth.status, 200, 'GET /api/auth/me deve retornar 200 apos autenticacao');
    assert.ok(meAfterAuth.data?.user, 'GET /api/auth/me deve conter user apos autenticacao');
  } finally {
    await context.close();
  }
});
