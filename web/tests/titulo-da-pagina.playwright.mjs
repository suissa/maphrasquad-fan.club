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

    // navegação pelo menu, como o usuário faz: abre "Conteúdos" e clica em Galeria
    await page.locator('header summary', { hasText: /CONTE[UÚ]DOS/i }).click();
    await page.locator('a[href="/gallery/"]:visible').first().click();
    await page.waitForFunction(() => document.title.startsWith('Galeria'));
    assert.equal(await page.title(), 'Galeria — MAPHRA SQUAD');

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

test('página que é HTML do servidor não tem o título sobrescrito', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    // /blog/ é página do servidor: o app não deve mexer no <title> dela
    await page.goto(`${APP}/app/blog/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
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

    await page.goto(`${APP}/app/`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => /voice in covers/.test(document.title));
    assert.equal(await page.title(), "MAPHRA SQUAD — MAPHRA's voice in covers");
  } finally {
    await page.close();
  }
});
