import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
let server;
let browser;

test('Reaction Compilations lists every matching video and initializes each YouTube player', async (t) => {
  const catalog = JSON.parse(await readFile('data/reaction-compilations.json', 'utf8'));
  const pattern = /MAPHRA's\s+"([^"]+\s+\([^)]+ Vocal Cover\))"/i;
  const expected = catalog.filter((video) => pattern.test(video.title));
  assert.ok(expected.length > 0, 'the catalog must contain matching videos');

  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = resolve(root, '.' + (pathname === '/' ? '/reaction-compilations.html' : pathname));
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  const address = server.address();
  browser = await chromium.launch({ headless: true });
  t.after(async () => {
    await browser?.close();
    await new Promise((resolveClose) => server?.close(resolveClose));
  });

  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:' + address.port + '/reaction-compilations.html');
  await page.getByRole('heading', { name: 'Reaction Compilations', level: 1 }).waitFor();

  const cards = page.locator('.compilation-card');
  assert.equal(await cards.count(), expected.length, 'listed card count must match the filtered catalog');
  assert.equal(Number(await page.locator('.compilations-count strong').textContent()), expected.length, 'visible counter must match the number of cards');

  for (let index = 0; index < expected.length; index += 1) {
    const card = cards.nth(index);
    const video = expected[index];
    await card.locator('button[data-embed]').click();
    const iframe = card.locator('iframe');
    await iframe.waitFor({ state: 'attached' });

    const src = await iframe.getAttribute('src');
    assert.equal(src, 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.id) + '?rel=0&autoplay=1', 'clicked video must load its matching YouTube embed');
    assert.match(await iframe.getAttribute('allow'), /autoplay/, 'YouTube iframe must be allowed to autoplay');
    assert.equal(await card.locator('iframe').count(), 1, 'exactly one player should replace the clicked thumbnail');

    console.log('Player initialized: ' + video.id + ' — ' + video.song + ' (' + video.band + ')');
  }
});
