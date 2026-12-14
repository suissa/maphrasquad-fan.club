/**
 * A aba do navegador acompanha a rota.
 *
 * Regressão vista na produção: abrir a timeline e clicar em "Meu perfil" abria o
 * perfil com a aba ainda escrita "Novidades" — o site prerenderizado tem título
 * certo em cada página, mas a navegação do cliente não mexia no `document.title`.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';

let browser;

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

test('o título muda ao navegar dentro do app, sem recarregar', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  // marca que sobrevive a um F5: se o número continuar 1, não houve recarga
  await page.addInitScript(() => {
    window.localStorage.setItem('maphra-lang-v2', 'pt');
    const atual = Number(sessionStorage.getItem('maphra-marcador') ?? '0');
    sessionStorage.setItem('maphra-marcador', String(atual + 1));
  });
  try {
    await page.goto(`${APP}/app/covers/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => /MAPHRA SQUAD/.test(document.title));
    assert.equal(await page.title(), 'Covers — MAPHRA SQUAD');

    const cargasAntes = await page.evaluate(() => Number(sessionStorage.getItem('maphra-marcador')));

    // navegação pelo menu, como o usuário faz: abre "Conteúdos" e clica em Compilações
    await page.locator('header summary', { hasText: /CONTE[UÚ]DOS/i }).click();
    await page.locator('a[href="/compilations/"]:visible').first().click();
    await page.waitForFunction(() => document.title.startsWith('Compilações'));
    assert.equal(await page.title(), 'Compilações — MAPHRA SQUAD');

    await page.locator('header summary', { hasText: /MAPHRA/i }).first().click();
    await page.locator('a[href="/biography/"]:visible').first().click();
    await page.waitForFunction(() => document.title.startsWith('Biografia'));
    assert.equal(await page.title(), 'Biografia — MAPHRA SQUAD');

    const cargasDepois = await page.evaluate(() => Number(sessionStorage.getItem('maphra-marcador')));
    assert.equal(cargasDepois, cargasAntes, 'a navegação foi do app (sem recarregar a página)');
  } finally {
    await page.close();
  }
});

test('rota que o app não renderiza fica com o título do servidor', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    // o manual do MaphraGrowthz é HTML do servidor: o app não escreve título ali
    await page.goto(`${APP}/app/MaphraGrowthz/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const titulo = await page.title();
    assert.doesNotMatch(titulo, /— MAPHRA SQUAD$/, `título do servidor foi sobrescrito: ${titulo}`);
  } finally {
    await page.close();
  }
});

test('o título segue o idioma escolhido', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'en'));
  try {
    await page.goto(`${APP}/app/gallery/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => /MAPHRA SQUAD/.test(document.title));
    assert.equal(await page.title(), 'Gallery — MAPHRA SQUAD');

    await page.goto(`${APP}/app/timeline/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.title.startsWith('Updates'));
    assert.equal(await page.title(), 'Updates — MAPHRA SQUAD');

    await page.goto(`${APP}/app/search/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.title.startsWith('Universal search'));
    assert.equal(await page.title(), 'Universal search — MAPHRA SQUAD');

    await page.goto(`${APP}/app/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => /voice in covers/.test(document.title));
    assert.equal(await page.title(), "MAPHRA SQUAD — MAPHRA's voice in covers");
  } finally {
    await page.close();
  }
});
