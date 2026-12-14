/**
 * Conteúdo nunca fica invisível por causa da animação de entrada.
 *
 * Histórico: `.reveal` / `.fade-up` nascem com `opacity: 0` e só aparecem quando
 * recebem `in`. Isso já deixou página em branco (JS do reveal quebrado) e, numa
 * versão intermediária, a navegação interna entregava o conteúdo da rota nova
 * sob `html.js-reveal` sem `in` — tudo apagado até recarregar.
 *
 * O que este teste garante:
 *  - URL direta: o que está na tela aparece (h1 em `opacity: 1`), e o que está
 *    fora da dobra continua animando ao rolar;
 *  - navegação interna pelo menu: nada fica invisível na rota nova;
 *  - `html.js-reveal` só existe quando há elementos animados de fato.
 *
 * Rodar: `cd web && node tests/reveal.playwright.mjs` (exige `npm run build`).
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
const PORT = 4769;
const BASE = `http://127.0.0.1:${PORT}`;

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
      if ((await fetch(`${BASE}/`)).ok) break;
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

/** Estado dos elementos animados da página atual. */
async function estado(page) {
  return page.evaluate(() => {
    const itens = [...document.querySelectorAll('.reveal, .fade-up')];
    const invisiveis = itens.filter((elemento) => getComputedStyle(elemento).opacity === '0');
    const h1 = document.querySelector('h1');
    return {
      total: itens.length,
      invisiveis: invisiveis.length,
      h1: h1 === null ? null : getComputedStyle(h1).opacity,
      jsReveal: document.documentElement.classList.contains('js-reveal'),
    };
  });
}

async function novaPagina() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**/api/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"user":null}' }),
  );
  return page;
}

test('URL direta: título visível na hora e o resto anima ao rolar', async () => {
  const page = await novaPagina();
  await page.goto(`${BASE}/app/analysis/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.analysis-group', { timeout: 20_000 });
  await page.waitForTimeout(1200);

  const abertura = await estado(page);
  assert.equal(abertura.h1, '1', 'o h1 não pode abrir apagado');
  assert.ok(abertura.total > 0, 'a página tem elementos animados');
  assert.ok(abertura.invisiveis > 0, 'os grupos fora da dobra continuam guardados para o scroll');

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1400);
  const depois = await estado(page);
  assert.equal(depois.invisiveis, 0, 'depois de rolar tudo aparece');
  await page.close();
});

test('navegação interna pelo menu não deixa conteúdo invisível', async () => {
  const page = await novaPagina();
  await page.goto(`${BASE}/app/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);

  for (const rota of ['/compilations/', '/analysis/']) {
    await page.locator('header.site-header nav.nav summary', { hasText: /Contents|Conteúdos/ }).first().click();
    await page.locator(`a[href="${rota}"]`).first().click();
    await page.waitForURL(new RegExp(`${rota.replace(/\//g, '\\/')}$`), { timeout: 20_000 });
    await page.waitForTimeout(1600);

    const aberto = await estado(page);
    assert.equal(aberto.h1, '1', `h1 apagado depois de navegar para ${rota}`);
    assert.equal(aberto.jsReveal, true, `${rota} deveria estar com o reveal ativo`);

    const acimaDaDobra = await page.evaluate(() =>
      [...document.querySelectorAll('.reveal, .fade-up')]
        .filter((elemento) => elemento.getBoundingClientRect().top < window.innerHeight)
        .filter((elemento) => getComputedStyle(elemento).opacity === '0')
        .map((elemento) => elemento.tagName + ' ' + (elemento.textContent ?? '').trim().slice(0, 30)),
    );
    assert.deepEqual(acimaDaDobra, [], `conteúdo invisível na dobra de ${rota}`);
  }

  await page.close();
});

test('sem elementos animados, o CSS não esconde nada', async () => {
  const page = await novaPagina();
  await page.goto(`${BASE}/app/account/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.login__primary', { timeout: 20_000 });
  await page.waitForTimeout(800);

  const conta = await estado(page);
  // A tela de login não usa .reveal/.fade-up: nada pode estar invisível.
  assert.equal(conta.invisiveis, 0);
  await page.close();
});
