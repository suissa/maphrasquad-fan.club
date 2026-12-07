import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

/**
 * Fórum no app React (`/app/forum/`).
 *
 * O `forum.html` estático virou um redirect para esta rota, então o teste
 * serve `dist/` como o servidor de produção faz: rotas do app caem no shell
 * de `dist/app/index.html` e o resto é arquivo literal. A API é mockada aqui.
 */
const root = resolve(process.env['MAPHRA_DIST'] ?? 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };

const TOPIC_ID = '11111111-1111-4111-8111-111111111111';
const REPORT_ID = '22222222-2222-4222-8222-222222222222';

let server;
let browser;

async function serveFile(res, file) {
  const body = await readFile(file);
  res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  res.end(body);
}

test('public forum renders topics, opens a discussion and reports', async (t) => {
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      // rota do cliente: qualquer /app/... sem extensao recebe o shell React
      if (pathname === '/app' || (pathname.startsWith('/app/') && extname(pathname) === '')) {
        await serveFile(res, join(root, 'app', 'index.html'));
        return;
      }
      const file = resolve(root, '.' + pathname);
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      await serveFile(res, file);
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
  await page.route('**/api/forum/categories', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ categories: [{ id: 'music', name: 'Músicas', description: 'Canções', sortOrder: 1 }] })
  }));
  await page.route(/\/api\/forum\/topics\?/, (route) => {
    const url = new URL(route.request().url());
    const topics = url.searchParams.get('q')
      ? []
      : [{
          id: TOPIC_ID,
          category: { id: 'music', name: 'Músicas', slug: 'music' },
          title: 'Doomed reactions',
          body: 'Vamos conversar sobre as reações.',
          author: { id: 'user-1', name: 'Fã', nick: 'metalhead' },
          status: 'published', replyCount: 1, voteCount: 0, score: 0, myVote: 0,
          createdAt: '2026-12-04T12:00:00.000Z'
        }];
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ topics, page: 1, limit: 20, total: topics.length, pages: 1 })
    });
  });
  await page.route(`**/api/forum/topics/${TOPIC_ID}`, (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      topic: {
        id: TOPIC_ID,
        category: { id: 'music', name: 'Músicas', slug: 'music' },
        title: 'Doomed reactions',
        body: 'Vamos conversar sobre as reações.',
        author: { id: 'user-1', name: 'Fã', nick: 'metalhead' },
        status: 'published', replyCount: 1, voteCount: 0, score: 0, myVote: 0,
        createdAt: '2026-12-04T12:00:00.000Z'
      }
    })
  }));
  await page.route(`**/api/forum/topics/${TOPIC_ID}/replies`, (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      replies: [{
        id: REPORT_ID,
        topicId: TOPIC_ID,
        parentId: null,
        depth: 0,
        body: 'Essa versão ficou excelente.',
        author: { id: 'user-2', name: 'Outro fã', nick: 'listener' },
        status: 'published', voteCount: 0, score: 0, myVote: 0,
        createdAt: '2026-12-04T13:00:00.000Z',
        replies: []
      }]
    })
  }));
  await page.route('**/api/forum/reports', (route) => route.fulfill({
    status: 201,
    contentType: 'application/json',
    body: JSON.stringify({ ok: true, report: { id: 'report-1', status: 'pending' } })
  }));
  await page.route('**/api/auth/me', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ user: null })
  }));

  await page.goto('http://127.0.0.1:' + address.port + '/app/forum/');
  await page.getByRole('heading', { name: 'Fórum' }).waitFor();

  // tipografia padrão do app: Supernova nos títulos, Expletus Sans no texto
  const h1Font = await page.locator('.community-page__hero h1').evaluate((node) => getComputedStyle(node).fontFamily);
  const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  assert.match(h1Font, /Supernova/i, 'título do fórum usa a fonte de títulos do app');
  assert.match(bodyFont, /Expletus Sans/i, 'texto do fórum usa a fonte do app');

  await page.getByRole('link', { name: 'Doomed reactions' }).waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 1);

  await page.getByRole('link', { name: 'Doomed reactions' }).click();
  await page.getByRole('heading', { name: 'Doomed reactions' }).waitFor();
  await page.getByText('Essa versão ficou excelente.').waitFor();
  await page.getByRole('button', { name: 'Denunciar conteúdo' }).first().click();
  await page.getByText('Denunciar para a moderação').waitFor();
  await page.getByRole('button', { name: 'Enviar denúncia' }).click();
  await page.getByText('Denúncia enviada para análise da moderação.').waitFor();

  await page.getByRole('button', { name: /Voltar ao fórum/ }).click();
  await page.getByPlaceholder('Buscar discussões…').fill('not-found');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByText(/Nenhuma discussão encontrada/).waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 0);
});
