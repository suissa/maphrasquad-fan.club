/**
 * Teste Playwright VISIVEL (headless: false) do 2FA passwordless SEM link:
 * código de 6 dígitos no WhatsApp cria a sessão, e a passkey é cadastrada e
 * usada com essa sessão (`/api/2fa/passkey/register/*` e `/login/*`).
 *
 * Nenhuma etapa pede link: o WhatsApp recebe só o código, e o cadastro da
 * passkey parte de uma conta já autenticada (aqui, o admin local, para o teste
 * não depender de ler a mensagem do celular).
 *
 * Exige interação real do usuário no prompt do Windows Hello / security key.
 * Não simula WebAuthn nem deixa o teste passar sem a passkey.
 *
 * Não roda no CI: precisa de usuário na frente do navegador e de um display. A
 * suíte `npm test` inclui `tests/*.playwright.mjs`, então aqui a execução é
 * pulada quando `CI` está definida ou quando não há display (Linux sem $DISPLAY).
 * Para forçar mesmo assim: `PASSKEY_E2E=1`.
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
/** Há display para abrir navegador visível? (Linux sem XWayland/X11 não tem) */
const HAS_DISPLAY = process.platform !== 'linux' || Boolean(process.env['DISPLAY']);

/** Força a execução interativa mesmo em CI/headless. */
const FORCE_INTERACTIVE = process.env['PASSKEY_E2E'] === '1';

/**
 * O teste só faz sentido com alguém para aprovar a passkey: fora do CI e com
 * display, salvo `PASSKEY_E2E=1`.
 */
const INTERACTIVE = FORCE_INTERACTIVE || (!process.env['CI'] && HAS_DISPLAY);

const PASSKEY_TIMEOUT_MS = Math.max(180_000, Number(process.env['PASSKEY_TIMEOUT_MS'] ?? 180_000));
const DEMO_WAIT_MS = Number(process.env['PASSKEY_DEMO_WAIT_MS'] ?? 0);
const WAIT_MS = DEMO_WAIT_MS > 0 ? DEMO_WAIT_MS : PASSKEY_TIMEOUT_MS;

const ADMIN_EMAIL = process.env['ADMIN_EMAIL'] ?? 'admin@local.test';
const ADMIN_SENHA = process.env['ADMIN_SENHA'] ?? 'AdminLocal123';

let browser;

async function fetchAuthMe(page) {
  return page.evaluate(async () => {
    const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  });
}

/** Pede o código só para provar o caminho: a mensagem é sempre código, nunca link. */
async function assertCodeMessageHasNoLink(page) {
  const res = await page.request.post(`${API}/api/2fa/code/send`, {
    data: { phone: '5515991957645', country: 'BR' },
    failOnStatusCode: false,
  });
  const corpo = await res.text();
  assert.equal(corpo.includes('http'), false, 'a resposta do envio de código não pode conter URL');
  assert.equal(corpo.includes('devLink'), false, 'nenhuma rota devolve devLink');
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

test('2FA sem link: cadastro de passkey com a sessão e login por passkey', {
  timeout: WAIT_MS * 2 + 60_000,
  skip: INTERACTIVE ? false : 'precisa de navegador visível e alguém para aprovar a passkey (rode local; PASSKEY_E2E=1 força)'
}, async () => {
  const health = await fetch(`${API}/api/countries`, { signal: AbortSignal.timeout(4000) }).catch(() => null);
  assert.ok(health && health.ok, `API local indisponível em ${API} (inicie com PORT=8399 TWOFA_MODE=native)`);

  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // 0) Nenhuma rota do fluxo antigo responde, e o envio de código não traz link
    for (const rota of ['/api/2fa/request', '/api/2fa/passkey/options', '/api/2fa/code/request']) {
      const res = await page.request.post(`${API}${rota}`, { data: {}, failOnStatusCode: false });
      const corpo = await res.text();
      // a rota pode cair na pagina estatica; o que nao pode e responder o fluxo antigo
      assert.equal(corpo.includes('devLink'), false, `${rota} não pode devolver devLink`);
      assert.equal(corpo.trimStart().startsWith('{'), false, `${rota} não responde mais JSON de 2FA`);
    }
    await assertCodeMessageHasNoLink(page);

    // 1) Sessão pela senha do admin local: é só o atalho do teste para ter
    //    uma conta autenticada sem depender de ler o WhatsApp
    const login = await page.request.post(`${API}/api/auth/login`, {
      data: { email: ADMIN_EMAIL, password: ADMIN_SENHA },
      failOnStatusCode: false,
    });
    assert.equal(login.status(), 200, 'login do admin local precisa funcionar para o teste');

    // 2) Cadastra a passkey usando a sessão
    await page.goto(`${APP}/account/`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="account-add-passkey"]').waitFor({ state: 'visible', timeout: 10_000 });

    console.log('\n==============================================================');
    console.log('registre a passkey agora (Windows Hello / security key)');
    console.log(`Aguardando até ${Math.round(WAIT_MS / 1000)}s...`);
    console.log('==============================================================\n');

    await page.locator('[data-testid="account-add-passkey"]').click();

    await Promise.race([
      page.locator('[data-testid="account-passkey-status"]').waitFor({ state: 'visible', timeout: WAIT_MS }),
      page.locator('[data-testid="account-error"]').waitFor({ state: 'visible', timeout: WAIT_MS }).then(async () => {
        const msg = await page.locator('[data-testid="account-error"]').textContent();
        throw new Error(`Falha no cadastro da passkey: ${msg}`);
      }),
    ]);

    // 3) Sai da conta e entra de novo com a passkey (sem código, sem link)
    await page.locator('[data-testid="account-logout"]').click();
    await page.locator('[data-testid="account-passkey-login"]').waitFor({ state: 'visible', timeout: 10_000 });

    const meAfterLogout = await fetchAuthMe(page);
    assert.equal(meAfterLogout.data?.user ?? null, null, 'Sessão deve estar limpa após logout');

    console.log('\n==============================================================');
    console.log('autentique com a passkey agora (modo authentication)');
    console.log(`Aguardando até ${Math.round(WAIT_MS / 1000)}s...`);
    console.log('==============================================================\n');

    await page.locator('[data-testid="account-passkey-login"]').click();

    await Promise.race([
      page.waitForURL('**/timeline/**', { timeout: WAIT_MS }),
      page.locator('[data-testid="account-error"]').waitFor({ state: 'visible', timeout: WAIT_MS }).then(async () => {
        const msg = await page.locator('[data-testid="account-error"]').textContent();
        throw new Error(`Falha no login por passkey: ${msg}`);
      }),
    ]);

    const meAfterLogin = await fetchAuthMe(page);
    assert.equal(meAfterLogin.status, 200);
    assert.ok(meAfterLogin.data?.user, 'GET /api/auth/me deve ter o usuário depois do login por passkey');
  } finally {
    await context.close();
  }
});
