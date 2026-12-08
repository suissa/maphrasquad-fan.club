/**
 * `/search/` é a única página estática que aparece nos dois idiomas na mesma
 * URL. Ela sai em inglês (padrão do site) com o português em `data-pt`, e um
 * script troca tudo quando `maphra-lang-v2` é 'pt'.
 *
 * O teste serve o build gerado (`web/dist`) por conta própria, porque a página
 * não existe no Vite dev: quem a escreve é `scripts/seo/generate.mjs`.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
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

/** `/search/` vira `dist/search.html`; o resto é arquivo ou 404. */
async function servir(req, res) {
  try {
    const caminho = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const mapa = { '/': '/index.html', '/search/': '/search.html' };
    const arquivo = resolve(root, '.' + (mapa[caminho] ?? caminho));
    if (arquivo !== root && !arquivo.startsWith(root + sep)) {
      res.writeHead(403).end('Forbidden');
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

async function abrirPagina(lang) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  if (lang) await page.addInitScript((valor) => window.localStorage.setItem('maphra-lang-v2', valor), lang);
  const erros = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') erros.push(msg.text().slice(0, 120));
  });
  page.on('pageerror', (erro) => erros.push(`pageerror ${erro.message.slice(0, 120)}`));
  await page.goto(`${base}/search/`, { waitUntil: 'networkidle' });
  return { page, erros };
}

test('busca: sem idioma salvo abre em ingles (padrao do site)', async () => {
  const { page, erros } = await abrirPagina(null);
  try {
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
    assert.match(await page.title(), /^Search maphrasquad/);
    assert.equal((await page.locator('main h1').innerText()).trim(), 'Search maphrasquad');
    assert.equal((await page.locator('form label').innerText()).trim(), 'What are you looking for?');
    assert.equal((await page.locator('form button').innerText()).trim(), 'Search');
    assert.equal((await page.locator('main h2').first().innerText()).trim(), 'A–Z index');
    assert.equal((await page.locator('aside h2').innerText()).trim(), 'Shortcuts');
    const descricao = await page.locator('meta[name="description"]').getAttribute('content');
    assert.match(descricao ?? '', /^Search MAPHRA covers/);
    const jsonLd = await page.locator('script#jsonld-pagina').innerText();
    assert.match(jsonLd, /"name":"Home"/);
    assert.match(jsonLd, /"name":"Search"/);
    assert.equal((await page.locator('footer.site p').innerText()).includes('arquivo não oficial'), false);
    assert.deepEqual(erros, []);
  } finally {
    await page.close();
  }
});

test('busca: com maphra-lang-v2=pt a pagina inteira fica em portugues', async () => {
  const { page, erros } = await abrirPagina('pt');
  try {
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'pt-BR');
    assert.match(await page.title(), /^Buscar no maphrasquad/);
    assert.equal((await page.locator('main h1').innerText()).trim(), 'Buscar no maphrasquad');
    assert.equal((await page.locator('form label').innerText()).trim(), 'O que você procura?');
    assert.equal((await page.locator('form button').innerText()).trim(), 'Buscar');
    assert.equal((await page.locator('main h2').first().innerText()).trim(), 'Índice A–Z');
    assert.equal((await page.locator('aside h2').innerText()).trim(), 'Atalhos');
    assert.equal((await page.locator('nav.crumbs').innerText()).includes('Início'), true);
    const descricao = await page.locator('meta[name="description"]').getAttribute('content');
    assert.match(descricao ?? '', /^Busque covers da MAPHRA/);
    assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), 'pt_BR');
    const jsonLd = await page.locator('script#jsonld-pagina').innerText();
    assert.match(jsonLd, /"name":"Início"/);
    assert.match(jsonLd, /"name":"Buscar"/);
    // cabecalho e rodape tambem acompanham
    assert.equal((await page.locator('header.site nav a').last().innerText()).trim(), 'Buscar');
    assert.equal((await page.locator('footer.site p').innerText()).includes('arquivo não oficial de fãs'), true);
    assert.deepEqual(erros, []);
  } finally {
    await page.close();
  }
});

test('busca: ?q= preenche o campo nos dois idiomas', async () => {
  for (const lang of [null, 'en', 'pt']) {
    const { page, erros } = await abrirPagina(lang);
    try {
      await page.goto(`${base}/search/?q=doomed`, { waitUntil: 'networkidle' });
      assert.equal(await page.inputValue('#q'), 'doomed', `?q= nao preencheu com lang=${lang}`);
      assert.deepEqual(erros, []);
    } finally {
      await page.close();
    }
  }
});
