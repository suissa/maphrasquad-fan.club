/**
 * Botão do login (Road Rage) só mostra o texto com a fonte carregada.
 *
 * A Road Rage é uma display pesada (341 KB no OTF, 187 KB no woff2) e demorava
 * 1–2 s no celular. Com `font-display: swap` o rótulo aparecia nesse intervalo
 * na fonte de fallback, que destoa do layout. Agora o rótulo nasce
 * transparente e só é revelado quando `document.fonts` confirma a fonte
 * (`html[data-display-font="ready"]`), com o woff2 preloaded e um limite de
 * segurança de 3 s caso a fonte falhe.
 *
 * Rodar: `cd web && node tests/login-font.playwright.mjs` (exige `npm run build`).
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
const PORT = 4795;
const BASE = `http://127.0.0.1:${PORT}`;

/** Atraso artificial da fonte: simula o celular que levava 1–2 s. */
const FONT_DELAY_MS = 1500;

let server;
let browser;

before(async () => {
  assert.ok(existsSync(join(DIST, 'app', 'index.html')), 'rode `npm run build` em web/ antes dos testes');
  server = spawn(process.execPath, [join(WEB_ROOT, 'scripts', 'serve.mjs')], {
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: 'ignore',
  });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/`);
      if (response.ok) break;
    } catch {
      /* servidor ainda subindo */
    }
    await new Promise((wait) => setTimeout(wait, 200));
  }

  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  server?.kill('SIGTERM');
});

test('o woff2 da Road Rage e preloaded e substitui o otf de 341 KB', async () => {
  const shell = await (await fetch(`${BASE}/app/`)).text();
  assert.match(
    shell,
    /<link rel="preload"[^>]+Road_Rage\.woff2[^>]+as="font"/,
    'o shell do app deve preloadar o woff2 da Road Rage',
  );

  const css = await (await fetch(`${BASE}/app/assets/${/(app-[^"]+\.css)/.exec(shell)?.[1] ?? ''}`)).text();
  assert.match(css, /Road_Rage\.woff2\)\s*format\("woff2"\)/, 'o @font-face deve pedir o woff2 primeiro');
  assert.match(css, /font-display:\s*block/, 'a display deve esconder o texto enquanto carrega');

  const woff2 = await fetch(`${BASE}/assets/fonts/Road_Rage.woff2`);
  assert.equal(woff2.status, 200);
  const bytes = (await woff2.arrayBuffer()).byteLength;
  assert.ok(bytes > 0 && bytes < 250_000, `woff2 deveria ser menor que o otf (341 KB), veio com ${bytes} bytes`);
});

test('o rotulo do botao so aparece quando a Road Rage esta pronta', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  const pedidos = [];
  await page.route('**/Road_Rage.*', async (route) => {
    pedidos.push(route.request().url().split('/').pop());
    await new Promise((wait) => setTimeout(wait, FONT_DELAY_MS));
    await route.continue();
  });
  await page.route('**/api/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"user":null}' }),
  );

  // Amostra a cada quadro: atributo do <html> + cor do rotulo.
  await page.addInitScript(() => {
    window.__amostras = [];
    const tick = () => {
      const label = document.querySelector('.login__label');
      if (label !== null) {
        window.__amostras.push({
          ready: document.documentElement.getAttribute('data-display-font'),
          cor: getComputedStyle(label).color,
        });
      }
      if (window.__amostras.length < 600) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });

  await page.goto(`${BASE}/app/account/`);
  await page.waitForFunction(() => document.documentElement.getAttribute('data-display-font') === 'ready', null, {
    timeout: 20_000,
  });
  await page.waitForTimeout(200);

  const amostras = await page.evaluate(() => window.__amostras);
  const escondidas = amostras.filter((a) => a.ready !== 'ready' && a.cor === 'rgba(0, 0, 0, 0)');
  const visiveis = amostras.filter((a) => a.ready === 'ready' && a.cor !== 'rgba(0, 0, 0, 0)');

  assert.ok(escondidas.length > 0, 'o rotulo deveria ficar transparente enquanto a fonte nao chega');
  assert.ok(visiveis.length > 0, 'o rotulo deveria aparecer depois de a fonte carregar');
  assert.equal(
    visiveis[0].ready,
    'ready',
    'o rotulo nao pode aparecer antes do atributo que marca a fonte pronta',
  );

  assert.ok(pedidos.length > 0, 'a fonte deveria ter sido pedida');
  assert.deepEqual([...new Set(pedidos)], ['Road_Rage.woff2'], 'so o woff2 deve ser baixado');

  const texto = await page.textContent('.login__label');
  assert.match(texto ?? '', /send code/i, 'o texto do botao continua no DOM');

  await context.close();
});
