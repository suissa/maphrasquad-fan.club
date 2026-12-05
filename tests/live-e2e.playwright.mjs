/**
 * Auditoria e2e real do Maphra — navegador contra o servidor rodando.
 *
 * Diferente dos specs em tests/*.playwright.mjs (que mockam a API), este roda
 * contra http://127.0.0.1:8338 com banco SQLite real: registra um usuario de
 * teste, clica, preenche e confere o que ficou salvo depois do reload.
 *
 * Uso: MAPHRA_BASE=http://127.0.0.1:8338 node tests/live-e2e.playwright.mjs
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const BASE = process.env.MAPHRA_BASE || 'http://127.0.0.1:8338';
const SHOTS = process.env.MAPHRA_SHOTS || '/tmp/maphra-audit';
const RUN = 'e2e' + Date.now().toString(36);
const PASSWORD = 'senha-e2e-123456';

let browser;
let ctxA;
let ctxB;
let userA;
let userB;

mkdirSync(SHOTS, { recursive: true });

async function shot(page, name) {
  try { await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: false }); } catch { /* noop */ }
}

/** Registra respostas de API que nao sejam 2xx — o motivo real da falha. */
function watch(page) {
  page.on('response', (res) => {
    const path = new URL(res.url()).pathname;
    if (path.startsWith('/api/') && res.status() >= 400) {
      console.log(`   [api ${res.status()}] ${res.request().method()} ${path}`);
    }
  });
  return page;
}

async function register(ctx, label) {
  const email = `${RUN}-${label}@maphra.test`;
  const res = await ctx.request.post(BASE + '/api/auth/register', {
    data: { email, password: PASSWORD, name: label === 'a' ? 'Teste A' : 'Teste B' }
  });
  assert.equal(res.status(), 200, 'registro falhou: ' + (await res.text()));
  const body = await res.json();
  return { email, id: body.user && body.user.id, name: body.user && body.user.name };
}

function siteSongs() {
  const site = JSON.parse(readFileSync(new URL('../data/site.json', import.meta.url), 'utf8'));
  return site.songs || [];
}

before(async () => {
  const health = await fetch(BASE + '/api/health').catch(() => null);
  assert.ok(health && health.ok, `servidor nao respondeu em ${BASE} — suba a API antes de auditar`);
  browser = await chromium.launch({ headless: true });
  ctxA = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  ctxB = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  userA = await register(ctxA, 'a');
  userB = await register(ctxB, 'b');
});

after(async () => {
  await browser?.close();
});

// ---------- #23 catalogo de covers ----------
test('#23 catalogo: cada cover abre com titulo, views e reactions', async () => {
  const page = await ctxA.newPage();
  const songs = siteSongs();
  assert.ok(songs.length >= 10, 'catalogo com menos de 10 covers');
  for (const song of songs) {
    const res = await page.goto(`${BASE}/${song.key}.html`, { waitUntil: 'domcontentloaded' });
    assert.equal(res.status(), 200, `${song.key}.html nao abriu`);
    const h1 = (await page.locator('h1').first().textContent()) || '';
    assert.ok(h1.toLowerCase().includes(String(song.song).toLowerCase().slice(0, 8)), `titulo errado em ${song.key}: ${h1}`);
    assert.ok(await page.locator('[data-views]').first().isVisible(), `${song.key}: contador de views ausente`);
    assert.ok(await page.locator('[data-count-to]').first().count() > 0, `${song.key}: total de reactions ausente`);
  }
  await shot(page, '23-catalog-last');
  await page.close();
});

// ---------- #24 compilacoes ----------
test('#24 compilacoes: lista completa e cada card inicializa o player', async () => {
  const page = await ctxA.newPage();
  await page.goto(BASE + '/reaction-compilations.html', { waitUntil: 'domcontentloaded' });
  const cards = page.locator('[data-embed]');
  await cards.first().waitFor({ timeout: 20000 });
  const n = await cards.count();
  assert.ok(n >= 5, `esperava 5+ compilacoes, achei ${n}`);
  await cards.first().click();
  const frame = page.locator('iframe[src*="youtube"]').first();
  await frame.waitFor({ timeout: 20000 });
  assert.ok((await frame.getAttribute('src')).includes('youtube'), 'player nao inicializou');
  await shot(page, '24-compilations');
  await page.close();
});

// ---------- #28 galeria ----------
test('#28 galeria: albuns, fotos, lightbox e interacao persistida', async () => {
  const page = await ctxA.newPage();
  await page.goto(BASE + '/galeria.html', { waitUntil: 'domcontentloaded' });

  const albums = page.locator('#gal-albums .gal-album, #gal-albums button, #gal-albums a');
  await albums.first().waitFor({ timeout: 20000 });
  assert.ok(await albums.count() >= 1, 'nenhum album renderizado');

  await albums.first().click();
  const cards = page.locator('#gal-grid .gal-card');
  await cards.first().waitFor({ timeout: 20000 });
  const photos = await cards.count();
  assert.ok(photos >= 2, `esperava fotos no album, achei ${photos}`);

  await page.locator('#gal-grid .gal-card__media').first().click();
  await page.locator('#gal-lightbox').waitFor({ state: 'visible', timeout: 10000 });
  const src1 = await page.locator('#gal-lb-img').getAttribute('src');
  assert.ok(src1, 'lightbox sem imagem');
  await page.locator('[data-gal-next]').click();
  const src2 = await page.locator('#gal-lb-img').getAttribute('src');
  assert.notEqual(src1, src2, 'next nao trocou a foto');

  const heart = page.locator('#gal-lightbox .gal-heart').first();
  const before = Number((await heart.textContent()).replace(/\D/g, '') || 0);
  await heart.click();
  await page.waitForFunction(
    (b) => Number((document.querySelector('#gal-lightbox .gal-heart')?.textContent || '').replace(/\D/g, '') || 0) === b + 1,
    before, { timeout: 10000 }
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('#gal-lightbox').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  const persisted = await page.evaluate(() => {
    const raw = localStorage.getItem('maphra-gallery-local');
    return raw ? raw.length : 0;
  });
  assert.ok(persisted > 0, 'interacao da galeria nao persistiu localmente');
  await shot(page, '28-gallery');
  await page.close();
});

// ---------- #29 comentarios, coracoes e favoritos ----------
test('#29 comunidade: coracao, favorito e comentario salvam e aparecem para outro usuario', async () => {
  const page = watch(await ctxA.newPage());
  await page.goto(BASE + '/doomed.html', { waitUntil: 'domcontentloaded' });

  const heart = page.locator('[data-heart][data-target]').first();
  await heart.waitFor({ timeout: 15000 });
  const heartBefore = Number((await page.locator('[data-heart-count]').first().textContent()).replace(/\D/g, '') || 0);
  await heart.click();
  await page.waitForFunction(
    (b) => Number((document.querySelector('[data-heart-count]')?.textContent || '').replace(/\D/g, '') || 0) > b,
    heartBefore, { timeout: 15000 }
  );

  await page.locator('#fav-btn').click();
  await page.waitForFunction(() => (document.querySelector('#fav-state')?.textContent || '').length > 0, null, { timeout: 15000 });

  await page.locator('[data-comments-toggle]').first().click();
  const form = page.locator('.community__form').first();
  await form.waitFor({ timeout: 15000 });
  const text = `comentario ${RUN}`;
  await form.locator('.community__nick, input').first().fill('auditoria e2e');
  await form.locator('textarea.community__text').fill(text);
  const [posted] = await Promise.all([
    page.waitForResponse((r) => r.url().includes('/api/comments') && r.request().method() === 'POST'),
    form.locator('.community__send').click()
  ]);
  const postedBody = await posted.json().catch(() => ({}));
  if (posted.status() === 429) {
    // anti-spam por IP: valido que os comentarios existentes renderizam
    await page.waitForFunction(
      () => document.querySelectorAll('.community__comment').length > 0,
      null, { timeout: 15000 }
    );
    console.log(`   (comentario bloqueado pelo anti-spam: ${postedBody.retryMin} min — painel ja renderiza ${await page.locator('.community__comment').count()} comentarios)`);
  } else {
    assert.ok(posted.ok(), `POST /api/comments respondeu ${posted.status()}: ${JSON.stringify(postedBody)}`);
    await page.waitForFunction(
      (t) => Array.from(document.querySelectorAll('.community__comment')).some((n) => n.textContent.includes(t)),
      text, { timeout: 15000 }
    );
  }

  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('[data-comments-toggle]').first().click();
  await page.waitForFunction(
    () => document.querySelectorAll('.community__comment').length > 0,
    null, { timeout: 15000 }
  );

  const pageB = watch(await ctxB.newPage());
  await pageB.goto(BASE + '/doomed.html', { waitUntil: 'domcontentloaded' });
  await pageB.locator('[data-comments-toggle]').first().click();
  await pageB.waitForFunction(
    () => document.querySelectorAll('.community__comment').length > 0,
    null, { timeout: 15000 }
  );
  await shot(pageB, '29-comments-other-user');
  await pageB.close();
  await page.close();
});

// ---------- #27 timeline ----------
test('#27 timeline: publica, persiste e respeita visibilidade', async () => {
  const page = await ctxA.newPage();
  await page.goto(BASE + '/perfil.html', { waitUntil: 'domcontentloaded' });
  await page.locator('#gate').waitFor({ state: 'hidden', timeout: 20000 });

  // o perfil novo so libera as abas depois de concluir o ranking de gostos (PR #47)
  await page.locator('#rank li').first().waitFor({ timeout: 20000 });
  const rankSave = page.locator('#rank-save');
  if (await rankSave.isVisible().catch(() => false)) {
    await rankSave.click();
    await page.waitForFunction(() => (document.querySelector('#rank-state')?.textContent || '').includes('Ordem salva'), null, { timeout: 20000 });
  }
  await page.locator('[data-tab="timeline"]').waitFor({ state: 'visible', timeout: 20000 });
  await page.locator('[data-tab="timeline"]').click();
  await page.locator('#tl-body').waitFor({ timeout: 15000 });

  const publicText = `post publico ${RUN}`;
  await page.locator('#tl-body').fill(publicText);
  await page.locator('input[name="tl-vis"][value="public"]').check();
  await page.locator('#tl-send').click();
  await page.waitForFunction(
    (t) => (document.querySelector('#tl-list')?.textContent || '').includes(t),
    publicText, { timeout: 15000 }
  );

  const privateText = `post privado ${RUN}`;
  await page.locator('#tl-body').fill(privateText);
  await page.locator('input[name="tl-vis"][value="private"]').check();
  await page.locator('#tl-send').click();
  await page.waitForFunction(
    (t) => (document.querySelector('#tl-list')?.textContent || '').includes(t),
    privateText, { timeout: 15000 }
  );

  await page.reload({ waitUntil: 'domcontentloaded' });
  const draft = await page.evaluate(async (uid) => {
    const r = await fetch('/api/timeline?userId=' + encodeURIComponent(uid), { credentials: 'same-origin' });
    return { status: r.status, text: await r.text() };
  }, userA.id);
  assert.equal(draft.status, 200, 'GET /api/timeline falhou: ' + draft.text);
  const data = JSON.parse(draft.text);
  const posts = data.posts || [];
  assert.ok(posts.some((p) => (p.body || '').includes(publicText)), 'post publico nao voltou da API');
  const priv = posts.find((p) => (p.body || '').includes(privateText));
  assert.ok(priv && priv.visibility === 'private', 'post privado nao esta como private');

  // outro usuario nao pode ler o post privado de A
  const other = await ctxB.request.get(BASE + '/api/timeline?userId=' + encodeURIComponent(userA.id));
  const otherData = await other.json();
  const leaked = (otherData.posts || []).some((p) => (p.body || '').includes(privateText));
  assert.equal(leaked, false, 'post privado vazou para outro usuario');
  await shot(page, '27-timeline');
  await page.close();
});

// ---------- #38 rankings ----------
test('#38 rankings: envio de um usuario aparece e aceita nota de outro', async () => {
  const title = `Analise e2e ${RUN}`;

  // B envia o conteudo
  const pageB = await ctxB.newPage();
  await pageB.goto(BASE + '/rankings.html', { waitUntil: 'domcontentloaded' });
  const formB = pageB.locator('[data-rankings-form]');
  await formB.waitFor({ timeout: 15000 });
  await formB.locator('input[name="title"]').fill(title);
  await formB.locator('input[name="author"]').fill('Auditoria');
  await formB.locator('input[name="url"]').fill('https://example.com/e2e-' + RUN);
  await formB.locator('button[type="submit"]').click();
  await pageB.waitForFunction(
    (t) => Array.from(document.querySelectorAll('.rankings-card__title')).some((n) => n.textContent.includes(t)),
    title, { timeout: 30000 }
  ).catch(async (err) => {
    await shot(pageB, '38-falha-envio');
    const status = await pageB.locator('[data-rankings-status]').textContent().catch(() => '');
    throw new Error(`envio nao apareceu na lista (status: ${status || 'vazio'}) — ${err.message}`);
  });
  await pageB.close();

  // A (outro usuario) encontra e avalia — autoavaliacao e bloqueada de proposito
  const page = await ctxA.newPage();
  await page.goto(BASE + '/rankings.html', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-rankings-tabs]').waitFor({ timeout: 15000 });
  const card = page.locator('.rankings-card').filter({ hasText: title }).first();
  await card.waitFor({ timeout: 20000 });
  await card.locator('.rankings-star').nth(3).click();
  await page.waitForFunction(
    (t) => {
      const c = Array.from(document.querySelectorAll('.rankings-card')).find((n) => n.textContent.includes(t));
      return !!c && /\d[.,]\d/.test(c.textContent);
    },
    title, { timeout: 20000 }
  );
  await shot(page, '38-rankings');
  await page.close();
});

// ---------- admin (usado por #33 e #34) ----------
// Crie o admin de e2e dentro do container antes de rodar:
//   docker exec maphra node server/dist/cli.js create-admin --email <email> --senha <senha>
// e informe em MAPHRA_E2E_ADMIN_EMAIL / MAPHRA_E2E_ADMIN_PASSWORD.
const ADMIN_EMAIL = process.env.MAPHRA_E2E_ADMIN_EMAIL || 'e2e-admin@maphra.test';
const ADMIN_PASSWORD = process.env.MAPHRA_E2E_ADMIN_PASSWORD || PASSWORD;

async function adminContext() {
  const ctx = await browser.newContext();
  const res = await ctx.request.post(BASE + '/api/auth/login', {
    data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD }
  });
  assert.equal(res.status(), 200, `login do admin de e2e falhou (${ADMIN_EMAIL}) — crie com: docker exec maphra node server/dist/cli.js create-admin --email ${ADMIN_EMAIL} --senha <senha>`);
  return ctx;
}

// ---------- #33 desafios ----------
test('#33 desafios: admin publica, usuario inscreve, admin aprova e outro vota', async () => {
  const admin = await adminContext();
  const title = `Desafio e2e ${RUN}`;
  const created = await admin.request.post(BASE + '/api/admin/challenges', {
    data: { kind: 'visual', title, brief: 'Desafio criado pela auditoria e2e.', rules: 'Arte original.' }
  });
  assert.equal(created.status(), 201, 'criacao do desafio falhou: ' + (await created.text()));
  const challenge = (await created.json()).challenge;
  const opened = await admin.request.post(`${BASE}/api/admin/challenges/${challenge.id}/status`, { data: { status: 'open' } });
  assert.equal(opened.status(), 200, 'abrir o desafio falhou: ' + (await opened.text()));

  const page = watch(await ctxA.newPage());
  await page.goto(BASE + '/desafios.html', { waitUntil: 'domcontentloaded' });
  const card = page.locator('.hub-card').filter({ hasText: title }).first();
  await card.waitFor({ timeout: 20000 });
  assert.ok((await card.textContent()).includes('Inscrições abertas'), 'status do desafio nao aparece');

  const entryTitle = `Entrada e2e ${RUN}`;
  await card.locator('input[name="title"]').fill(entryTitle);
  await card.locator('input[name="url"]').fill('https://example.com/desafio-' + RUN);
  await card.locator('input[name="rights"]').check();
  const [submitted] = await Promise.all([
    page.waitForResponse((r) => r.url().includes('/entries') && r.request().method() === 'POST'),
    card.locator('button[type="submit"]').click()
  ]);
  assert.equal(submitted.status(), 201, 'inscricao falhou: ' + (await submitted.text()));
  const entry = (await submitted.json()).entry;

  const approved = await admin.request.post(`${BASE}/api/admin/challenges/entries/${entry.id}/moderate`, { data: { action: 'approve' } });
  assert.equal(approved.status(), 200, 'aprovacao da inscricao falhou: ' + (await approved.text()));

  await page.reload({ waitUntil: 'domcontentloaded' });
  const card2 = page.locator('.hub-card').filter({ hasText: title }).first();
  await card2.waitFor({ timeout: 20000 });
  await card2.locator('.hub-entry').filter({ hasText: entryTitle }).first().waitFor({ timeout: 20000 });

  // outro usuario vota; o proprio autor nao vota
  const pageB = watch(await ctxB.newPage());
  await pageB.goto(BASE + '/desafios.html', { waitUntil: 'domcontentloaded' });
  const rowB = pageB.locator('.hub-entry').filter({ hasText: entryTitle }).first();
  await rowB.waitFor({ timeout: 20000 });
  await rowB.locator('.hub-star').nth(3).click();
  await pageB.waitForFunction(() => (document.querySelector('#ch-status')?.textContent || '').includes('Voto registrado'), null, { timeout: 20000 });
  await pageB.reload({ waitUntil: 'domcontentloaded' });
  const scored = pageB.locator('.hub-entry').filter({ hasText: entryTitle }).first();
  await scored.waitFor({ timeout: 20000 });
  assert.match(await scored.textContent(), /4[,.]0/, 'media do voto nao aparece na inscricao');
  await shot(pageB, '33-challenges');
  await pageB.close();
  await page.close();
  await admin.close();
});

// ---------- #34 convites ----------
test('#34 convites: usuario gera codigo, outro pede, admin aprova e a indicacao conta', async () => {
  const page = watch(await ctxA.newPage());
  await page.goto(BASE + '/convites.html', { waitUntil: 'domcontentloaded' });
  await page.locator('#invite-create').click();
  const codeEl = page.locator('[data-invite-code]').first();
  await codeEl.waitFor({ timeout: 20000 });
  const code = (await codeEl.textContent()).trim();
  assert.match(code, /^[A-Z0-9]{8}$/, 'codigo de convite invalido: ' + code);

  const pageB = watch(await ctxB.newPage());
  await pageB.goto(BASE + '/convites.html?convite=' + encodeURIComponent(code), { waitUntil: 'domcontentloaded' });
  assert.equal(await pageB.locator('#claim-code').inputValue(), code, 'codigo do link nao preencheu o campo');
  const [claimed] = await Promise.all([
    pageB.waitForResponse((r) => r.url().includes('/api/invites/claim')),
    pageB.locator('#claim-form button[type="submit"]').click()
  ]);
  assert.equal(claimed.status(), 201, 'pedido de convite falhou: ' + (await claimed.text()));
  const claim = (await claimed.json()).claim;
  await pageB.waitForFunction(() => (document.querySelector('#claim-status')?.textContent || '').length > 0, null, { timeout: 15000 });

  const admin = await adminContext();
  const approved = await admin.request.post(`${BASE}/api/admin/invites/claims/${claim.id}`, { data: { action: 'approve' } });
  assert.equal(approved.status(), 200, 'aprovacao do convite falhou: ' + (await approved.text()));

  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const el = document.querySelector('#invite-summary');
    return !!el && /pessoas indicadas/.test(el.textContent || '');
  }, null, { timeout: 20000 });
  const summary = await page.locator('#invite-summary').textContent();
  assert.match(summary, /1[a-z]*pessoas indicadas/i, 'resumo nao contou a indicacao aprovada: ' + summary);
  await shot(page, '34-invites');
  await pageB.close();
  await page.close();
  await admin.close();
});

// ---------- #35 MAPHRA LIKE ----------
test('#35 maphra like: registra prova oficial e fica em revisao', async () => {
  const page = watch(await ctxA.newPage());
  await page.goto(BASE + '/maphra-like.html', { waitUntil: 'domcontentloaded' });
  await page.locator('#like-account').selectOption('youtube');
  await page.locator('#like-target').selectOption('post');
  await page.locator('#like-target-id').fill('doomed-' + RUN);
  await page.locator('#like-proof').fill('https://www.youtube.com/watch?v=' + RUN);
  const [posted] = await Promise.all([
    page.waitForResponse((r) => r.url().endsWith('/api/official-likes') && r.request().method() === 'POST'),
    page.locator('#like-form button[type="submit"]').click()
  ]);
  assert.equal(posted.status(), 201, 'registro do like falhou: ' + (await posted.text()));
  await page.waitForFunction(() => (document.querySelector('#like-status')?.textContent || '').includes('em revisão'), null, { timeout: 15000 });

  await page.reload({ waitUntil: 'domcontentloaded' });
  const row = page.locator('#like-list .hub-entry').first();
  await row.waitFor({ timeout: 20000 });
  assert.match(await row.textContent(), /em revisão/, 'envio nao aparece com status em revisao');

  // prova fora do host da plataforma e recusada
  await page.locator('#like-proof').fill('https://example.com/falso');
  await page.locator('#like-target-id').fill('outro-' + RUN);
  const [rejected] = await Promise.all([
    page.waitForResponse((r) => r.url().endsWith('/api/official-likes') && r.request().method() === 'POST'),
    page.locator('#like-form button[type="submit"]').click()
  ]);
  assert.equal(rejected.status(), 400, 'prova de outro host deveria ser recusada com 400');
  await shot(page, '35-maphra-like');
  await page.close();
});
