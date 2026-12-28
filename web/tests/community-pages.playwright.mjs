/**
 * Browser coverage for the React community pages plus read-only API contract checks.
 * Run with `bash scripts/ci-front.sh` or `cd web && npm test`.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const APP = process.env['MAPHRA_APP'] ?? 'http://127.0.0.1:5199';
const API = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';
const OPEN_CHALLENGE = '11111111-1111-4111-8111-111111111111';
const CLOSED_CHALLENGE = '33333333-3333-4333-8333-333333333333';
const OPEN_ENTRY = '22222222-2222-4222-8222-222222222222';
const browserData = {
  challenges: [
    {
      id: OPEN_CHALLENGE,
      kind: 'visual',
      title: 'Visual challenge',
      brief: 'Create a visual response to a MAPHRA song.',
      rules: 'Original work only.',
      songKey: null,
      status: 'open',
      opensAt: null,
      closesAt: '2099-12-31T23:59:59.000Z',
      acceptsEntries: true,
      acceptsVotes: true,
      winnerEntryId: null,
      entries: [],
    },
    {
      id: CLOSED_CHALLENGE,
      kind: 'vocal',
      title: 'Closed vocal challenge',
      brief: 'A completed vocal challenge.',
      rules: '',
      songKey: null,
      status: 'closed',
      opensAt: null,
      closesAt: '2000-01-01T00:00:00.000Z',
      acceptsEntries: false,
      acceptsVotes: false,
      winnerEntryId: null,
      entries: [],
    },
    {
      id: '44444444-4444-4444-8444-444444444444',
      kind: 'visual',
      title: 'Unpublished draft',
      brief: 'Not public.',
      rules: '',
      songKey: null,
      status: 'draft',
      opensAt: null,
      closesAt: null,
      acceptsEntries: false,
      acceptsVotes: false,
      winnerEntryId: null,
      entries: [],
    },
  ],
};

let browser;

async function appUp() {
  try {
    const response = await fetch(`${APP}/app/challenges/`, { signal: AbortSignal.timeout(3000) });
    return response.status < 500;
  } catch {
    return false;
  }
}

async function apiUp() {
  try {
    return (await fetch(`${API}/api/health`, { signal: AbortSignal.timeout(3000) })).ok;
  } catch {
    return false;
  }
}

function reply(route, body, status = 200) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
}

async function mockApi(page, { user = null, likes = [] } = {}) {
  const calls = [];
  await page.route('**/api/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const body = request.method() === 'POST' ? request.postDataJSON() : null;
    calls.push({ method: request.method(), path: url.pathname, query: url.searchParams, body });

    if (url.pathname === '/api/auth/me') return reply(route, { user });
    if (url.pathname === '/api/challenges' && request.method() === 'GET') {
      return reply(route, { signal: 'internal', challenges: browserData.challenges });
    }
    if (url.pathname.startsWith('/api/challenges/') && !url.pathname.endsWith('/entries') && !url.pathname.endsWith('/vote')) {
      const id = url.pathname.split('/').at(-1);
      const challenge = browserData.challenges.find((item) => item.id === id);
      if (challenge === undefined) return reply(route, { error: 'desafio nao encontrado' }, 404);
      const entries = id === OPEN_CHALLENGE
        ? [
            {
              id: OPEN_ENTRY,
              challengeId: OPEN_CHALLENGE,
              title: 'Approved entry',
              url: 'https://www.youtube.com/watch?v=entry123456',
              status: 'approved',
              votes: 1,
              average: 5,
              isMine: false,
              myStars: 0,
              createdAt: '2026-01-01T00:00:00.000Z',
            },
            {
              id: '55555555-5555-4555-8555-555555555555',
              challengeId: OPEN_CHALLENGE,
              title: 'Another pending submission',
              url: 'https://www.youtube.com/watch?v=pending12345',
              status: 'pending',
              votes: 0,
              average: 0,
              isMine: false,
              myStars: 0,
              createdAt: '2026-01-02T00:00:00.000Z',
            },
          ]
        : [];
      return reply(route, { signal: 'internal', challenge: { ...challenge, entries } });
    }
    if (url.pathname === `/api/challenges/${OPEN_CHALLENGE}/entries`) {
      return reply(route, { ok: true, entry: { id: 'new-entry', status: 'pending' } }, 201);
    }
    if (url.pathname === `/api/challenges/entries/${OPEN_ENTRY}/vote`) return reply(route, { ok: true, entry: {} });
    if (url.pathname === '/api/invites/summary') {
      return reply(route, {
        summary: { inviterId: 'u:test', invites: 2, users: 1, claims: { pending: 1, approved: 1, rejected: 0 } },
      });
    }
    if (url.pathname === '/api/invites' && request.method() === 'POST') {
      return reply(route, {
        ok: true,
        invite: {
          id: 'invite-id',
          code: 'SAFE1234',
          inviterId: 'u:test',
          status: 'active',
          maxUses: 1,
          uses: 0,
          createdAt: '2026-01-01T00:00:00.000Z',
          expiresAt: '2026-02-01T00:00:00.000Z',
        },
      }, 201);
    }
    if (url.pathname === '/api/invites/claim' && request.method() === 'POST') {
      return reply(route, { error: 'esta pessoa ja tem uma indicacao registrada' }, 409);
    }
    if (url.pathname === '/api/official-likes' && request.method() === 'GET') return reply(route, { signal: 'internal', likes });
    if (url.pathname === '/api/official-likes' && request.method() === 'POST') {
      return reply(route, { error: 'interacao oficial ja registrada para este conteudo' }, 409);
    }
    return reply(route, { error: `not mocked: ${url.pathname}` }, 404);
  });
  return calls;
}

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
});

test('compilations: filters catalog data and links externally without embedding media', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage();
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  await mockApi(page);
  await page.goto(`${APP}/app/compilations/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-compilations] [data-compilation-id="hU897jKyi4Q"]', { timeout: 20_000 });

  const item = page.locator('[data-compilation-id="hU897jKyi4Q"]');
  assert.match((await item.textContent()) ?? '', /Kill Or Be Killed/);
  assert.equal(await item.locator('a[target="_blank"][rel*="noopener"]').getAttribute('href'), 'https://www.youtube.com/watch?v=hU897jKyi4Q');
  assert.equal(await page.locator('iframe, video').count(), 0);

  await page.getByRole('searchbox').fill('no-compilation-matches-this-query');
  assert.equal(await page.locator('[data-compilation-id]').count(), 0);
  assert.match((await page.locator('.empty').textContent()) ?? '', /Nenhuma compilação/);
  await page.close();
});

test('challenges: guest guidance, entry rights, voting, and closed voting state', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage();
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  const calls = await mockApi(page);
  await page.goto(`${APP}/app/challenges/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector(`[data-challenge-id="${OPEN_CHALLENGE}"]`, { timeout: 20_000 });

  assert.ok(await page.locator('[data-challenge-guest]').isVisible());
  assert.equal(await page.getByText('Another pending submission').count(), 0, 'pending entries from other visitors stay hidden');
  assert.match((await page.locator(`[data-challenge-id="${CLOSED_CHALLENGE}"]`).textContent()) ?? '', /votação não está mais disponível/i);
  assert.equal(await page.locator(`[data-challenge-id="${CLOSED_CHALLENGE}"] [data-challenge-vote]`).count(), 0);

  await page.locator(`[data-challenge-vote="${OPEN_ENTRY}"][data-stars="4"]`).click();
  await page.getByRole('status').filter({ hasText: 'Voto registrado: 4' }).waitFor();
  const vote = calls.find((call) => call.path.endsWith(`/entries/${OPEN_ENTRY}/vote`));
  assert.equal(vote?.body?.stars, 4);
  assert.equal(typeof vote?.body?.visitorId, 'string');

  const form = page.locator(`[data-challenge-id="${OPEN_CHALLENGE}"] form`);
  await form.locator('[name="title"]').fill('My visual entry');
  await form.locator('[name="url"]').fill('https://www.youtube.com/watch?v=mine1234567');
  await form.locator('[name="rights"]').check();
  await form.getByRole('button', { name: 'Inscrever' }).click();
  await page.getByRole('status').filter({ hasText: 'Inscrição enviada' }).waitFor();
  const entry = calls.find((call) => call.path === `/api/challenges/${OPEN_CHALLENGE}/entries`);
  assert.equal(entry?.body?.rights, true);
  assert.equal(entry?.body?.title, 'My visual entry');
  assert.equal(typeof entry?.body?.visitorId, 'string');
  assert.ok(calls.some((call) => call.path === `/api/challenges/${OPEN_CHALLENGE}` && call.query.has('visitorId')));
  await page.close();
});

test('invites: lets guests claim, limits code creation to a session, and displays only own code', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const guest = await browser.newPage();
  await guest.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  const guestCalls = await mockApi(guest);
  await guest.goto(`${APP}/app/invites/?convite=ABCD2345`, { waitUntil: 'domcontentloaded' });
  await guest.getByRole('heading', { name: 'Convites pessoais' }).waitFor();
  assert.equal(await guest.locator('[data-own-invite]').count(), 0);
  assert.equal(await guest.locator('[name="code"]').inputValue(), 'ABCD2345');
  await guest.getByRole('button', { name: 'Solicitar convite' }).click();
  await guest.getByRole('status').filter({ hasText: 'Não foi possível usar o código' }).waitFor();
  assert.equal(guestCalls.find((call) => call.path === '/api/invites/claim')?.body?.code, 'ABCD2345');
  await guest.close();

  const member = await browser.newPage();
  await member.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  const memberCalls = await mockApi(member, { user: { id: 'test-user' } });
  await member.goto(`${APP}/app/invites/`, { waitUntil: 'domcontentloaded' });
  await member.getByRole('button', { name: 'Gerar convite' }).waitFor();
  assert.match((await member.locator('.community-summary').textContent()) ?? '', /Aprovadas/);
  await member.getByRole('button', { name: 'Gerar convite' }).click();
  await member.locator('[data-own-invite]').waitFor();
  assert.equal(await member.locator('[data-own-invite] code').textContent(), 'SAFE1234');
  const shareUrl = new URL(await member.locator('[data-own-invite] input').inputValue());
  assert.equal(shareUrl.origin, new URL(APP).origin);
  assert.match(shareUrl.pathname, /\/invites\/$/);
  assert.equal(shareUrl.searchParams.get('convite'), 'SAFE1234');
  assert.ok(memberCalls.some((call) => call.path === '/api/invites' && call.method === 'POST'));
  await member.close();
});

test('MAPHRA LIKE: shows personal review statuses and reports duplicate submissions', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const likes = [
    {
      id: 'like-approved',
      account: 'instagram',
      targetType: 'post',
      targetId: 'post-1',
      proofUrl: 'https://www.instagram.com/p/example/',
      status: 'approved',
      rewardPoints: 50,
      submittedBy: 'v:test',
      createdAt: '2026-01-01T00:00:00.000Z',
      reviewedAt: '2026-01-02T00:00:00.000Z',
      reviewedBy: 'u:admin',
      note: '',
    },
    {
      id: 'like-pending',
      account: 'youtube',
      targetType: 'ranking',
      targetId: 'ranking-1',
      proofUrl: 'https://www.youtube.com/watch?v=proof123456',
      status: 'pending',
      rewardPoints: 0,
      submittedBy: 'v:test',
      createdAt: '2026-01-03T00:00:00.000Z',
      reviewedAt: null,
      reviewedBy: null,
      note: '',
    },
  ];
  const page = await browser.newPage();
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  const calls = await mockApi(page, { likes });
  await page.goto(`${APP}/app/official-likes/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-official-likes] [data-official-like="like-pending"]', { timeout: 20_000 });

  assert.equal(await page.locator('[data-official-like]').count(), 2);
  assert.match((await page.locator('[data-official-like="like-approved"]').textContent()) ?? '', /50 MaphraGrowthz/);
  assert.doesNotMatch((await page.locator('[data-official-like="like-pending"]').textContent()) ?? '', /MaphraGrowthz/);

  await page.locator('[name="targetId"]').fill('duplicate-target');
  await page.locator('[name="proofUrl"]').fill('https://www.instagram.com/p/duplicate/');
  await page.getByRole('button', { name: 'Enviar para revisão' }).click();
  await page.getByRole('status').filter({ hasText: 'Não foi possível registrar a interação' }).waitFor();
  const submission = calls.find((call) => call.path === '/api/official-likes' && call.method === 'POST');
  assert.equal(submission?.body?.targetId, 'duplicate-target');
  assert.equal(submission?.body?.account, 'instagram');
  assert.equal(typeof submission?.body?.visitorId, 'string');
  await page.close();
});

test('community screens provide English titles when the saved language is English', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage();
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'en'));
  await mockApi(page);

  for (const [path, title] of [
    ['/app/compilations/', 'Reaction compilations'],
    ['/app/challenges/', 'Community challenges'],
    ['/app/invites/', 'Invite the community'],
    ['/app/official-likes/', 'MAPHRA LIKE'],
  ]) {
    await page.goto(`${APP}${path}`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: title }).waitFor({ timeout: 20_000 });
  }
  await page.close();
});

test('menu and universal search link to all new community routes', async (t) => {
  if (!(await appUp())) {
    t.skip(`app nao esta em ${APP}`);
    return;
  }
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  await page.addInitScript(() => window.localStorage.setItem('maphra-lang-v2', 'pt'));
  await mockApi(page);
  await page.goto(`${APP}/app/compilations/`, { waitUntil: 'domcontentloaded' });

  const contentsMenu = page.locator('header.site-header > nav.nav details', { has: page.locator('summary', { hasText: 'Conteúdos' }) });
  await contentsMenu.locator('summary').click();
  for (const route of ['/pt/compilations/', '/pt/challenges/']) {
    assert.equal(await contentsMenu.locator(`a[href="${route}"]`).count(), 1);
  }

  const growthMenu = page.locator('header.site-header > nav.nav details', { has: page.locator('summary', { hasText: 'MaphraGrowthz' }) });
  await growthMenu.locator('summary').click();
  assert.equal(await growthMenu.locator('a[href="/pt/official-likes/"]').count(), 1);

  for (const [query, title, route] of [
    ['compilações', 'Compilações de reactions', '/app/compilations/'],
    ['desafios', 'Desafios da comunidade', '/app/challenges/'],
    ['convites', 'Convites e indicações', '/app/invites/'],
    ['MAPHRA LIKE', 'MAPHRA LIKE', '/app/official-likes/'],
  ]) {
    await page.locator('#q').click();
    await page.locator('#q').fill(query);
    const option = page.locator('[data-search-results] button').filter({
      has: page.locator('.search__title').getByText(title, { exact: true }),
    });
    await option.waitFor({ timeout: 10_000 });
    await option.click();
    await page.waitForURL((url) => url.pathname === route);
  }
  await page.close();
});

test('API: anonymous reads and invalid invite/official-proof requests return their documented statuses', async (t) => {
  if (!(await apiUp())) {
    t.skip(`API nao esta em ${API}`);
    return;
  }
  const challenges = await fetch(`${API}/api/challenges`);
  assert.equal(challenges.status, 200);
  assert.ok(Array.isArray((await challenges.json()).challenges));

  const createInvite = await fetch(`${API}/api/invites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ maxUses: 1, ttlDays: 30 }),
  });
  assert.equal(createInvite.status, 401);

  const claim = await fetch(`${API}/api/invites/claim`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: `E2E${Date.now()}`, visitorId: `e2e-${Date.now()}` }),
  });
  assert.equal(claim.status, 404);

  const proof = await fetch(`${API}/api/official-likes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      account: 'instagram',
      targetType: 'post',
      targetId: `e2e-${Date.now()}`,
      proofUrl: 'https://example.invalid/proof',
      visitorId: `e2e-${Date.now()}`,
    }),
  });
  assert.equal(proof.status, 400);
});
