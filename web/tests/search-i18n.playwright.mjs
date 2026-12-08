/**
 * `/search/` nos dois idiomas.
 *
 * A pagina agora e React (`web/src/pages/search.tsx`) e sai no HTML
 * prerenderizado: sem preferencia salva, em ingles (padrao do site); com
 * `maphra-lang-v2` = 'pt', a hidratacao traduz a pagina inteira.
 *
 * O teste serve o build gerado (`web/dist`) por conta propria, porque a pagina
 * nao existe no Vite dev: quem a escreve e o prerender.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

let browser;
let server;
let base;

/** Rota limpa vira `<rota>/index.html`; o resto e arquivo ou 404. */
async function servir(req, res) {
  try {
    const caminho = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const candidatos = [
      resolve(root, '.' + caminho),
      resolve(root, '.' + (caminho.endsWith('/') ? `${caminho}index.html` : `${caminho}/index.html`)),
    ];
    let arquivo = null;
    for (const candidato of candidatos) {
      if (candidato !== root && !candidato.startsWith(root + sep)) continue;
      const info = await stat(candidato).catch(() => null);
      if (info?.isFile()) {
        arquivo = candidato;
        break;
      }
    }
    if (arquivo === null) {
      res.writeHead(404).end('Not found');
      return;
    }
    const corpo = await readFile(arquivo);
    res.writeHead(200, { 'content-type': tipos[extname(arquivo)] || 'application/octet-stream' });
    res.end(corpo);
  } catch {
    res.writeHead(404).end('Not found');
  }
}

before(async () => {
  server = createServer(servir);
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  await new Promise((done) => server.close(done));
});

async function abrirPagina(lang, sufixo = '') {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  if (lang) await page.addInitScript((valor) => window.localStorage.setItem('maphra-lang-v2', valor), lang);
  const erros = [];
  page.on('console', (msg) => {
    // o servidor do teste nao tem API: 404 de /api/* nao conta como erro da pagina
    if (msg.type() === 'error' && !/api\//.test(msg.location()?.url ?? '') && !/Failed to load resource/.test(msg.text())) {
      erros.push(msg.text().slice(0, 120));
    }
  });
  page.on('pageerror', (erro) => erros.push(`pageerror ${erro.message.slice(0, 120)}`));
  await page.goto(`${base}/search/${sufixo}`, { waitUntil: 'networkidle' });
  return { page, erros };
}

test('busca: sem idioma salvo abre em ingles (padrao do site)', async () => {
  const { page, erros } = await abrirPagina(null);
  try {
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
    assert.equal((await page.locator('main h1').innerText()).trim(), 'Universal search');
    assert.equal(
      (await page.locator('.community-page__search span').innerText()).trim(),
      'What are you looking for?',
    );
    assert.match((await page.locator('.search-atoz h2').innerText()).trim(), /covers a-z index/i);
    assert.deepEqual(erros, []);
  } finally {
    await page.close();
  }
});

test('busca: com maphra-lang-v2=pt a pagina inteira fica em portugues', async () => {
  const { page, erros } = await abrirPagina('pt');
  try {
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'pt-BR');
    assert.equal((await page.locator('main h1').innerText()).trim(), 'Busca universal');
    assert.equal(
      (await page.locator('.community-page__search span').innerText()).trim(),
      'O que você procura?',
    );
    assert.match((await page.locator('.search-atoz h2').innerText()).trim(), /índice a-z dos covers/i);
    assert.deepEqual(erros, []);
  } finally {
    await page.close();
  }
});

test('busca: ?q= preenche o campo nos dois idiomas', async () => {
  for (const lang of [null, 'pt']) {
    const { page, erros } = await abrirPagina(lang, '?q=doomed');
    try {
      assert.equal(await page.locator('.community-page__search input').inputValue(), 'doomed');
      await page.waitForSelector('.search-result', { timeout: 10_000 });
      const resultados = await page.locator('.search-result').count();
      assert.ok(resultados > 0, 'esperava resultados para "doomed"');
      assert.deepEqual(erros, []);
    } finally {
      await page.close();
    }
  }
});
