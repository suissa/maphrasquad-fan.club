import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

const entries = {
  technical_analysis: [
    { id: '11111111-1111-1111-1111-111111111111', kind: 'technical_analysis', title: 'Analise da performance', author: 'Coach', url: 'https://example.com/a', songKey: 'doomed', status: 'published', createdAt: '2026-01-01T00:00:00Z', reviews: 4, average: 4.75, hasConsensus: true, isMine: false, myStars: 0 }
  ],
  remix: [
    { id: '22222222-2222-2222-2222-222222222222', kind: 'remix', title: 'Remix sinfonico', author: 'Produtor', url: 'https://example.com/b', songKey: 'doomed', status: 'published', createdAt: '2026-01-02T00:00:00Z', reviews: 1, average: 5, hasConsensus: false, isMine: false, myStars: 0 }
  ],
  mashup: []
};

test('rankings page switches categories, renders scores and rates content', async (t) => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = resolve(root, '.' + (pathname === '/' ? '/rankings.html' : pathname));
      if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end('Forbidden'); return; }
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const address = server.address();
  const base = 'http://127.0.0.1:' + address.port;

  const browser = await chromium.launch({ headless: true });
  t.after(async () => { await browser?.close(); await new Promise((done) => server.close(done)); });

  const page = await browser.newPage();
  const rated = [];
  await page.route('**/api/rankings/**', async (route) => {
    const url = new URL(route.request().url());
    if (route.request().method() === 'POST') {
      rated.push(url.pathname);
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, entry: entries.remix[0] }) });
    }
    const kind = url.pathname.split('/').pop();
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ kind, signal: 'internal', top: entries[kind] || [] }) });
  });

  await page.goto(base + '/rankings.html');

  // O site abre em ingles; a escolha do seletor do topo vale para a pagina toda.
  await page.waitForSelector('.rankings-card__title', { timeout: 15000 });
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  const firstTitle = page.locator('.rankings-card__title');
  assert.equal(await firstTitle.first().textContent(), 'Analise da performance');
  assert.match(await page.locator('.rankings-card__score').first().textContent(), /4[.,]8/);

  await page.locator('[data-rankings-tabs] [data-kind="remix"]').click();
  await page.waitForFunction(() => document.querySelector('.rankings-card__title')?.textContent === 'Remix sinfonico');

  await page.locator('.rankings-card__score').first().waitFor();
  await page.locator('.rankings-star').nth(3).click();
  await page.waitForFunction(() => document.querySelector('[data-rankings-status]')?.textContent?.length > 0);
  assert.equal(rated.length, 1);
  assert.match(rated[0], /^\/api\/rankings\/content\/22222222/);

  await page.locator('[data-rankings-tabs] [data-kind="mashup"]').click();
  await page.waitForSelector('.rankings-empty', { timeout: 15000 });
  assert.match(await page.locator('.rankings-empty').textContent(), /No rated content/);

  // bandeira do Brasil: a mesma mensagem sai em portugues
  await page.locator('.lang-toggle button[data-lang="pt"]').click();
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'pt');
  assert.match(await page.locator('.rankings-empty').textContent(), /Nenhum conteúdo avaliado/);
});
