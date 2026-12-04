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

test('public forum renders topics, opens a discussion and handles empty search results', async (t) => {
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = resolve(root, '.' + pathname);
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
          id: '11111111-1111-4111-8111-111111111111',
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
  await page.route('**/api/forum/topics/11111111-1111-4111-8111-111111111111', (route) => {
    if (route.request().method() !== 'GET') return route.fallback();
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        topic: {
          id: '11111111-1111-4111-8111-111111111111',
          category: { id: 'music', name: 'Músicas', slug: 'music' },
          title: 'Doomed reactions',
          body: 'Vamos conversar sobre as reações.',
          author: { id: 'user-1', name: 'Fã', nick: 'metalhead' },
          status: 'published', replyCount: 1, voteCount: 0, score: 0, myVote: 0,
          createdAt: '2026-12-04T12:00:00.000Z'
        }
      })
    });
  });
  await page.route('**/api/forum/reports', (route) => route.fulfill({
    status: 201,
    contentType: 'application/json',
    body: JSON.stringify({ ok: true, report: { id: '33333333-3333-4333-8333-333333333333', status: 'pending' } })
  }));
  await page.route('**/api/forum/topics/11111111-1111-4111-8111-111111111111/replies', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ replies: [{
      id: '22222222-2222-4222-8222-222222222222',
      body: 'Essa versão ficou excelente.',
      author: { id: 'user-2', name: 'Outro fã', nick: 'listener' },
      createdAt: '2026-12-04T13:00:00.000Z',
      status: 'published', voteCount: 0, score: 0, myVote: 0, replies: []
    }] })
  }));

  await page.goto('http://127.0.0.1:' + address.port + '/forum.html');
  await page.getByRole('heading', { name: 'Fórum' }).waitFor();
  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('heading', { name: 'Forum' }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Forum' }).waitFor();
  await page.getByRole('button', { name: 'Português' }).click();
  await page.getByRole('heading', { name: 'Fórum' }).waitFor();

  await page.getByRole('link', { name: 'Doomed reactions' }).waitFor();
  assert.equal(await page.locator('.forum-topic-card').count(), 1);

  await page.getByRole('link', { name: 'Doomed reactions' }).click();
  await page.getByRole('heading', { name: 'Doomed reactions' }).waitFor();
  await page.getByText('Essa versão ficou excelente.').waitFor();
  await page.getByRole('button', { name: 'Denunciar' }).first().click();
  await page.locator('.forum-report-form select[name="reason"]').selectOption('spam');
  await page.locator('.forum-report-form textarea[name="details"]').fill('Publicação repetitiva');
  await page.getByRole('button', { name: 'Enviar denúncia' }).click();
  await page.getByText('Denúncia enviada para análise da moderação.').waitFor();

  await page.getByRole('button', { name: /Voltar ao fórum/ }).click();
  await page.locator('#forum-query').fill('not-found');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByText(/Nenhuma discussão encontrada/).waitFor();
  assert.equal(await page.locator('.forum-topic-card').count(), 0);
});
