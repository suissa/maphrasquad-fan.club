/**
 * Menu agrupado (4 itens + Conta), páginas de Remixes/Mashups/Reações
 * e 4 categorias independentes em Rankings (incluindo Reaction).
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';

let browser;

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

test('menu agrupado exibe 4 itens principais, submenus e Conta', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  try {
    await page.goto(`${APP}/app/covers/`, { waitUntil: 'networkidle' });
    const navLabels = await page
      .locator('header.site-header > nav.nav > details > summary, header.site-header > nav.nav > a')
      .allInnerTexts();
    assert.deepEqual(
      navLabels.map((s) => s.replace(/⌄/g, '').trim().toUpperCase()),
      ['MAPHRA', 'CONTEÚDOS', 'MAPHRAGROWTHZ', 'FÓRUM'],
    );
    // botão de conta: ícone de perfil no lugar do texto (o rótulo vive no aria-label)
    const contaLink = page.locator('.header-right a.nav-account-link');
    assert.equal(await contaLink.count(), 1);
    assert.equal((await contaLink.innerText()).trim(), '', 'o botão de conta não deve ter texto');
    assert.equal(await contaLink.getAttribute('aria-label'), 'Conta');
    assert.match((await contaLink.locator('img').getAttribute('src')) ?? '', /profile-icon\.png$/);

    await page.locator('header.site-header > nav.nav summary', { hasText: 'Conteúdos' }).click();
    const contentLinks = (
      await page.locator('header.site-header > nav.nav details[open] .nav-community__panel a').allInnerTexts()
    ).map((s) => s.trim().toUpperCase());
    for (const expected of ['ARTIGOS', 'REMIXES', 'MASHUPS', 'REAÇÕES', 'RANKINGS']) {
      assert.ok(contentLinks.includes(expected), `esperava "${expected}" no submenu Conteúdos`);
    }
  } finally {
    await page.close();
  }
});

test('paginas /remixes/, /mashups/, /reactions/, /account/ e 4 abas em /rankings/', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  try {
    for (const [route, heading] of [
      ['/app/remixes/', 'Remixes'],
      ['/app/mashups/', 'Mashups'],
      ['/app/reactions/', 'Reações'],
      ['/app/account/', 'Sign in without a password'],
    ]) {
      await page.goto(`${APP}${route}`, { waitUntil: 'networkidle' });
      const h1 = await page.locator('main h1').first().innerText();
      assert.equal(h1.trim(), heading, `h1 esperado em ${route}`);
    }

    await page.goto(`${APP}/app/rankings/`, { waitUntil: 'networkidle' });
    const tabs = await page.locator('.rankings__tabs button[data-rank-kind]').evaluateAll((items) =>
      items.map((item) => item.getAttribute('data-rank-kind')),
    );
    assert.deepEqual(tabs, ['technical_analysis', 'remix', 'mashup', 'reaction', 'music_video']);

    const apiCheck = await fetch(`${API}/api/rankings/reaction`);
    assert.equal(apiCheck.status, 200);
  } finally {
    await page.close();
  }
});
