import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

async function freePort() {
  const probe = createServer();
  await new Promise((done) => probe.listen(0, '127.0.0.1', done));
  const port = probe.address().port;
  await new Promise((done) => probe.close(done));
  return port;
}

async function jsonRequest(base, path, options = {}) {
  const response = await fetch(base + path, {
    method: options.method || 'GET',
    headers: Object.assign({ Accept: 'application/json' }, options.cookie ? { Cookie: options.cookie } : {},
      options.body ? { 'Content-Type': 'application/json' } : {}),
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const body = await response.json().catch(() => ({}));
  return { status: response.status, body, cookie: response.headers.get('set-cookie') };
}

test('forum API enforces reports, moderation, rate limits and public visibility', async (t) => {
  const dataDir = await mkdtemp(join(tmpdir(), 'maphra-forum-api-'));
  const port = await freePort();
  const base = 'http://127.0.0.1:' + port;
  const email = 'forum-admin-' + process.pid + '@example.test';
  const password = 'ForumTest-' + process.pid + '-Strong';
  const env = Object.assign({}, process.env, {
    MAPHRA_DATA_DIR: dataDir,
    SITE_JSON: resolve('data/site.json'),
    PORT: String(port),
    NODE_ENV: 'test',
    MAPHRA_FORUM_TOPIC_RATE_MAX: '1',
    MAPHRA_FORUM_REPLY_RATE_MAX: '10',
    MAPHRA_FORUM_REPORT_RATE_MAX: '10'
  });

  const admin = spawnSync(process.execPath, [
    'server/dist/cli.js', 'create-admin',
    '--email', email, '--senha', password, '--nome', 'Forum Integration Admin'
  ], { cwd: process.cwd(), env, encoding: 'utf8' });
  assert.equal(admin.status, 0, admin.stderr || admin.stdout);

  const server = spawn(process.execPath, ['server/dist/index.js'], {
    cwd: process.cwd(), env, stdio: ['ignore', 'pipe', 'pipe']
  });
  let browser;
  let serverOutput = '';
  server.stdout.on('data', (chunk) => { serverOutput += chunk.toString(); });
  server.stderr.on('data', (chunk) => { serverOutput += chunk.toString(); });
  t.after(async () => {
    await browser?.close();
    server.kill('SIGTERM');
    await new Promise((done) => server.once('exit', done));
    await rm(dataDir, { recursive: true, force: true });
  });

  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      const response = await fetch(base + '/api/auth/me');
      if (response.ok) { ready = true; break; }
    } catch { /* server ainda inicializando */ }
    await new Promise((done) => setTimeout(done, 150));
  }
  assert.equal(ready, true, 'API did not start: ' + serverOutput);

  const login = await jsonRequest(base, '/api/auth/login', {
    method: 'POST', body: { email, password }
  });
  assert.equal(login.status, 200, JSON.stringify(login.body));
  const cookie = String(login.cookie || '').split(';')[0];
  assert.ok(cookie, 'session cookie missing');

  const topicResponse = await jsonRequest(base, '/api/forum/topics', {
    method: 'POST', cookie,
    body: { categoryId: 'general', title: 'Discussão para moderação', body: 'Conteúdo público inicial' }
  });
  assert.equal(topicResponse.status, 201, JSON.stringify(topicResponse.body));
  const topicId = topicResponse.body.topic.id;

  const replyResponse = await jsonRequest(base, '/api/forum/topics/' + topicId + '/replies', {
    method: 'POST', cookie, body: { body: 'Resposta para teste de moderação' }
  });
  assert.equal(replyResponse.status, 201, JSON.stringify(replyResponse.body));
  const replyId = replyResponse.body.reply.id;

  const reportResponse = await jsonRequest(base, '/api/forum/reports', {
    method: 'POST', cookie,
    body: { targetType: 'topic', targetId: topicId, reason: 'spam', details: 'Publicação repetitiva' }
  });
  assert.equal(reportResponse.status, 201, JSON.stringify(reportResponse.body));
  const reportId = reportResponse.body.report.id;

  const duplicate = await jsonRequest(base, '/api/forum/reports', {
    method: 'POST', cookie,
    body: { targetType: 'topic', targetId: topicId, reason: 'spam', details: '' }
  });
  assert.equal(duplicate.status, 409);

  const pending = await jsonRequest(base, '/api/admin/forum/reports?status=pending', { cookie });
  assert.equal(pending.status, 200);
  assert.equal(pending.body.reports.length, 1);

  browser = await chromium.launch({ headless: true });
  const adminPage = await browser.newPage();
  await adminPage.setExtraHTTPHeaders({ Cookie: cookie });
  adminPage.on('dialog', (dialog) => dialog.accept('Revisão da moderação'));
  await adminPage.goto(base + '/admin.html');
  await adminPage.getByRole('heading', { name: 'Denúncias do fórum' }).waitFor();
  await adminPage.getByRole('button', { name: 'Ocultar' }).click();
  const hiddenPublic = await jsonRequest(base, '/api/forum/topics/' + topicId);
  assert.equal(hiddenPublic.status, 404);
  await adminPage.locator('#forum-report-status').selectOption('resolved');
  await adminPage.locator('#btn-forum-reports').click();
  await adminPage.getByRole('button', { name: 'Restaurar' }).waitFor();
  await adminPage.getByRole('button', { name: 'Restaurar' }).click();
  const resolved = await jsonRequest(base, '/api/admin/forum/reports?status=resolved', { cookie });
  assert.equal(resolved.body.reports[0].targetStatus, 'published');
  assert.equal((await jsonRequest(base, '/api/forum/topics/' + topicId)).status, 200);

  const replyReport = await jsonRequest(base, '/api/forum/reports', {
    method: 'POST', cookie,
    body: { targetType: 'reply', targetId: replyId, reason: 'harassment', details: 'Conteúdo abusivo' }
  });
  assert.equal(replyReport.status, 201);
  const removed = await jsonRequest(base, '/api/admin/forum/reports/' + replyReport.body.report.id, {
    method: 'POST', cookie, body: { action: 'remove', note: 'Removida após análise' }
  });
  assert.equal(removed.status, 200);
  const publicReplies = await jsonRequest(base, '/api/forum/topics/' + topicId + '/replies');
  assert.equal(publicReplies.status, 200);
  assert.equal(publicReplies.body.replies.some((reply) => reply.body === 'Resposta para teste de moderação'), false);

  const history = await jsonRequest(base, '/api/admin/forum/moderation-history?limit=20', { cookie });
  assert.equal(history.status, 200);
  assert.equal(history.body.events.length, 3);

  const rateLimited = await jsonRequest(base, '/api/forum/topics', {
    method: 'POST', cookie,
    body: { categoryId: 'general', title: 'Segunda discussão', body: 'Deve ser bloqueada pelo limite' }
  });
  assert.equal(rateLimited.status, 429);
});
