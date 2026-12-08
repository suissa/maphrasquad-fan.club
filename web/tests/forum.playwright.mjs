import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

/**
 * Fórum no app React (`/app/forum/`) com a API mockada e COM ESTADO.
 *
 * O objetivo é exercitar a tela inteira sem depender da API real: o mock
 * filtra, ordena, pagina, vota, responde, cria e denuncia como o servidor —
 * então cada ação aparece na tela através do refetch normal do componente.
 *
 * Cobre: lista, categorias, busca, ordenação, paginação, abrir discussão,
 * votos (a favor/contra/toggle), respostas, denúncia, criação de discussão,
 * troca de idioma, estado deslogado (401) e estado de erro da API.
 *
 * Roda no CI junto da suíte do front: `cd web && node --test tests/forum.playwright.mjs`
 * (serve o build em `web/dist`; MAPHRA_DIST troca o diretório).
 */
const root = resolve(process.env['MAPHRA_DIST'] ?? 'dist');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const CATEGORIES = [
  { id: 'general', name: 'Geral', description: 'Conversas gerais', sortOrder: 10 },
  { id: 'music', name: 'Música e covers', description: 'Música', sortOrder: 20 },
  { id: 'lyrics', name: 'Letras e significados', description: 'Letras', sortOrder: 30 },
];

const USER = { id: '11111111-1111-4111-8111-111111111111', name: 'Fã Teste', nick: 'fateste', role: 'member' };

function topicId(index) {
  return `00000000-0000-4000-8000-${String(index).padStart(12, '0')}`;
}

/** 25 discussões: alterna categoria e a data cresce com o índice. */
function seedTopics() {
  return Array.from({ length: 25 }, (_, index) => {
    const number = index + 1;
    const category = CATEGORIES[number % 2 === 0 ? 2 : 1];
    const createdAt = new Date(Date.UTC(2026, 10, 1, 12, number)).toISOString();
    return {
      id: topicId(number),
      category: { id: category.id, name: category.name, slug: category.id },
      title: `Tópico ${String(number).padStart(2, '0')}`,
      body: `Corpo do tópico ${number}.`,
      author: { id: '22222222-2222-4222-8222-222222222222', name: 'Autora', nick: 'autora' },
      status: 'published',
      replyCount: 0,
      voteCount: 1,
      score: 1,
      myVote: 0,
      createdAt,
      updatedAt: createdAt,
    };
  });
}

function createDb({ signedIn = true, failTopics = false } = {}) {
  return {
    signedIn,
    failTopics,
    user: USER,
    categories: CATEGORIES,
    topics: seedTopics(),
    replies: new Map(),
    reports: [],
    requests: [],
  };
}

let server;
let browser;

function mockApi(db) {
  return async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname;
    const method = request.method();
    const send = (status, body) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    const body = () => {
      try {
        return JSON.parse(request.postData() ?? '{}');
      } catch {
        return {};
      }
    };

    db.requests.push({ method, path, query: url.search });

    if (path === '/api/auth/me') return send(200, { user: db.signedIn ? db.user : null });

    if (path === '/api/forum/categories') return send(200, { categories: db.categories });

    if (path === '/api/forum/topics' && method === 'GET') {
      if (db.failTopics) return send(500, { error: 'falha simulada' });
      const category = url.searchParams.get('category') ?? '';
      const query = (url.searchParams.get('q') ?? '').toLowerCase();
      const sort = url.searchParams.get('sort') ?? 'newest';
      const page = Number(url.searchParams.get('page') ?? 1);
      const limit = Number(url.searchParams.get('limit') ?? 20);

      let list = db.topics.filter((topic) => topic.status === 'published');
      if (category !== '') list = list.filter((topic) => topic.category.id === category);
      if (query !== '') {
        list = list.filter(
          (topic) => topic.title.toLowerCase().includes(query) || topic.body.toLowerCase().includes(query),
        );
      }
      const byDate = (left, right) => left.createdAt.localeCompare(right.createdAt);
      list = [...list].sort((left, right) => {
        if (sort === 'oldest') return byDate(left, right);
        if (sort === 'popular') return right.voteCount - left.voteCount || byDate(right, left);
        if (sort === 'active') return right.replyCount - left.replyCount || byDate(right, left);
        return byDate(right, left);
      });
      const pages = Math.max(1, Math.ceil(list.length / limit));
      const start = (page - 1) * limit;
      return send(200, {
        topics: list.slice(start, start + limit),
        page,
        limit,
        total: list.length,
        pages,
      });
    }

    if (path === '/api/forum/topics' && method === 'POST') {
      if (!db.signedIn) return send(401, { error: 'nao autenticado' });
      const input = body();
      const category = db.categories.find((item) => item.id === input['categoryId']);
      if (category === undefined) return send(400, { error: 'categoria invalida' });
      const createdAt = new Date().toISOString();
      const topic = {
        id: '99999999-9999-4999-8999-999999999999',
        category: { id: category.id, name: category.name, slug: category.id },
        title: String(input['title']),
        body: String(input['body']),
        author: { id: USER.id, name: USER.name, nick: USER.nick },
        status: 'published',
        replyCount: 0,
        voteCount: 0,
        score: 0,
        myVote: 0,
        createdAt,
        updatedAt: createdAt,
      };
      db.topics.push(topic);
      return send(201, { ok: true, topic });
    }

    const repliesMatch = /^\/api\/forum\/topics\/([0-9a-f-]{36})\/replies$/.exec(path);
    if (repliesMatch !== null) {
      const id = repliesMatch[1];
      if (method === 'GET') return send(200, { replies: db.replies.get(id) ?? [] });
      if (method === 'POST') {
        if (!db.signedIn) return send(401, { error: 'nao autenticado' });
        const input = body();
        const reply = {
          id: '88888888-8888-4888-8888-888888888888',
          topicId: id,
          parentId: null,
          depth: 0,
          body: String(input['body']),
          author: { id: USER.id, name: USER.name, nick: USER.nick },
          status: 'published',
          voteCount: 0,
          score: 0,
          myVote: 0,
          createdAt: new Date().toISOString(),
          updatedAt: null,
          replies: [],
        };
        db.replies.set(id, [...(db.replies.get(id) ?? []), reply]);
        const topic = db.topics.find((item) => item.id === id);
        if (topic !== undefined) topic.replyCount += 1;
        return send(201, { ok: true, reply });
      }
    }

    const topicMatch = /^\/api\/forum\/topics\/([0-9a-f-]{36})$/.exec(path);
    if (topicMatch !== null && method === 'GET') {
      const topic = db.topics.find((item) => item.id === topicMatch[1]);
      if (topic === undefined) return send(404, { error: 'nao encontrada' });
      return send(200, { topic });
    }

    if (path === '/api/forum/votes' && method === 'PUT') {
      if (!db.signedIn) return send(401, { error: 'nao autenticado' });
      const input = body();
      const value = Number(input['value']);
      const target =
        input['targetType'] === 'reply'
          ? [...db.replies.values()].flat().find((item) => item.id === input['targetId'])
          : db.topics.find((item) => item.id === input['targetId']);
      if (target === undefined) return send(404, { error: 'alvo nao encontrado' });
      target.score += value - target.myVote;
      if (value !== target.myVote) target.voteCount += value === 0 ? -1 : target.myVote === 0 ? 1 : 0;
      target.myVote = value;
      return send(200, {
        ok: true,
        vote: { voteCount: target.voteCount, score: target.score, myVote: target.myVote },
      });
    }

    if (path === '/api/forum/reports' && method === 'POST') {
      if (!db.signedIn) return send(401, { error: 'nao autenticado' });
      db.reports.push(body());
      return send(201, { ok: true, report: { id: 'report-1', status: 'pending' } });
    }

    return send(404, { error: 'rota nao mockada: ' + method + ' ' + path });
  };
}

async function novaPagina(db, viewport = { width: 1440, height: 900 }) {
  const page = await browser.newPage({ viewport });
  await page.addInitScript(() => localStorage.setItem('maphra-lang-v2', 'pt'));
  await page.route('**/api/**', mockApi(db));
  return page;
}

async function abrirForum(page) {
  await page.goto('http://127.0.0.1:' + server.address().port + '/app/forum/', { waitUntil: 'domcontentloaded' });
  await page.locator('h1').first().waitFor();
}

before(async () => {
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      // rota do cliente: qualquer /app/... sem extensao recebe o shell React
      if (pathname === '/app' || (pathname.startsWith('/app/') && extname(pathname) === '')) {
        const html = await readFile(join(root, 'app', 'index.html'));
        res.writeHead(200, { 'content-type': types['.html'] });
        res.end(html);
        return;
      }
      const file = resolve(root, '.' + pathname);
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      const conteudo = await readFile(file);
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
      res.end(conteudo);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  await new Promise((resolveClose) => server?.close(resolveClose));
});

test('lista: tipografia, categorias, busca, ordenação e paginação', async (t) => {
  const db = createDb({ signedIn: false });
  const page = await novaPagina(db);
  t.after(() => page.close());
  await abrirForum(page);

  await page.getByRole('heading', { name: 'Fórum' }).waitFor();

  // tipografia padrão do app: Supernova nos títulos, Expletus Sans no texto
  const h1Font = await page.locator('.community-page__hero h1').evaluate((node) => getComputedStyle(node).fontFamily);
  const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  assert.match(h1Font, /Supernova/i);
  assert.match(bodyFont, /Expletus Sans/i);

  // 25 no total, 20 na primeira página
  await page.getByText('25 discussão(ões) encontradas.').waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 20);
  assert.equal(await page.getByText('Página 1 / 2').isVisible(), true);
  assert.equal(await page.getByRole('button', { name: 'Anterior' }).isDisabled(), true);

  // paginação
  await page.getByRole('button', { name: 'Próxima' }).click();
  await page.getByText('Página 2 / 2').waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 5);
  assert.equal(await page.getByRole('button', { name: 'Próxima' }).isDisabled(), true);
  await page.getByRole('button', { name: 'Anterior' }).click();
  await page.getByText('Página 1 / 2').waitFor();

  // categorias: só música (13 itens)
  await page.locator('.forum-filters select').first().selectOption('music');
  await page.getByText('13 discussão(ões) encontradas.').waitFor();
  const categorias = (await page.locator('.forum-topic .community-card__eyebrow').allInnerTexts()).map((item) =>
    item.toLowerCase(),
  );
  assert.deepEqual([...new Set(categorias)], ['música e covers']);

  // busca com resultado
  await page.getByPlaceholder('Buscar discussões…').fill('Tópico 07');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByText('1 discussão(ões) encontradas.').waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 1);

  // busca sem resultado
  await page.getByPlaceholder('Buscar discussões…').fill('nada-por-aqui');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByText(/Nenhuma discussão encontrada/).waitFor();
  assert.equal(await page.locator('.forum-topic').count(), 0);

  // ordenação (limpa busca e categoria)
  await page.getByPlaceholder('Buscar discussões…').fill('');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.locator('.forum-filters select').first().selectOption('');
  await page.getByText('25 discussão(ões) encontradas.').waitFor();
  await page.locator('.forum-filters select').last().selectOption('oldest');
  await page.getByText('Tópico 01').waitFor();
  assert.equal(await page.locator('.forum-topic h2').first().innerText(), 'Tópico 01');

  // idioma: a tela inteira troca para inglês e volta
  await page.getByRole('button', { name: 'English' }).first().click();
  await page.getByRole('heading', { name: 'Forum' }).waitFor();
  await page.getByPlaceholder('Search discussions…').waitFor();
  await page.getByText('25 discussion(s) found.').waitFor();
  await page.getByRole('button', { name: 'Português' }).first().click();
  await page.getByRole('heading', { name: 'Fórum' }).waitFor();

  // deslogado: sem formulário de publicação, com convite para entrar
  assert.equal(await page.locator('.forum-create-form').count(), 0);
  await page.getByText('Entre na sua conta para publicar ou votar.').waitFor();
});

test('discussão: abrir, votar, responder, denunciar e voltar', async (t) => {
  const db = createDb({ signedIn: true });
  db.replies.set(topicId(25), [
    {
      id: '77777777-7777-4777-8777-777777777777',
      topicId: topicId(25),
      parentId: null,
      depth: 0,
      body: 'Essa versão ficou excelente.',
      author: { id: '33333333-3333-4333-8333-333333333333', name: 'Ouvinte', nick: 'listener' },
      status: 'published',
      voteCount: 0,
      score: 0,
      myVote: 0,
      createdAt: '2026-12-04T13:00:00.000Z',
      updatedAt: null,
      replies: [],
    },
  ]);
  db.topics[24].replyCount = 1;

  const page = await novaPagina(db);
  t.after(() => page.close());
  await abrirForum(page);

  await page.getByRole('link', { name: 'Tópico 25' }).click();
  await page.getByRole('heading', { name: 'Tópico 25' }).waitFor();
  assert.match(page.url(), /\?topic=/);
  await page.getByText('Essa versão ficou excelente.').waitFor();

  // voto a favor: 1 -> 2
  const primeiroScore = page.locator('.forum-votes__score').first();
  assert.equal(await primeiroScore.innerText(), '1');
  await page.getByRole('button', { name: 'Votar a favor' }).first().click();
  await page.waitForFunction(() => document.querySelector('.forum-votes__score')?.textContent === '2');
  assert.equal(await primeiroScore.innerText(), '2');
  // repetir o mesmo voto remove (2 -> 1)
  await page.getByRole('button', { name: 'Votar a favor' }).first().click();
  await page.waitForFunction(() => document.querySelector('.forum-votes__score')?.textContent === '1');

  // voto contra: 1 -> 0
  await page.getByRole('button', { name: 'Votar contra' }).first().click();
  await page.waitForFunction(() => document.querySelector('.forum-votes__score')?.textContent === '0');

  // resposta
  await page.locator('.forum-reply-form textarea').fill('Concordo, a segunda metade é ótima.');
  await page.getByRole('button', { name: 'Enviar resposta' }).click();
  await page.getByText('Resposta publicada.').waitFor();
  await page.getByText('Concordo, a segunda metade é ótima.').waitFor();
  assert.equal(await page.locator('.forum-reply').count(), 2);

  // denúncia do tópico
  await page.getByRole('button', { name: 'Denunciar conteúdo' }).first().click();
  await page.getByText('Denunciar para a moderação').waitFor();
  await page.locator('.forum-report__form select').selectOption('spam');
  await page.locator('.forum-report__form input[name="details"]').fill('teste automatizado');
  await page.getByRole('button', { name: 'Enviar denúncia' }).click();
  await page.getByText('Denúncia enviada para análise da moderação.').waitFor();
  assert.equal(db.reports.length, 1);
  assert.equal(db.reports[0]['reason'], 'spam');
  assert.equal(db.reports[0]['details'], 'teste automatizado');

  // voltar: some a query e a lista reaparece
  await page.getByRole('button', { name: /Voltar ao fórum/ }).click();
  await page.getByPlaceholder('Buscar discussões…').waitFor();
  assert.equal(new URL(page.url()).searchParams.get('topic'), null);
  assert.ok((await page.locator('.forum-topic').count()) > 0);
});

test('criação de discussão entra no tópico novo e aparece na lista', async (t) => {
  const db = createDb({ signedIn: true });
  const page = await novaPagina(db);
  t.after(() => page.close());
  await abrirForum(page);

  await page.locator('.forum-create-form select[name="categoryId"]').selectOption('music');
  await page.locator('.forum-create-form input[name="title"]').fill('Discussão criada no teste');
  await page.locator('.forum-create-form textarea[name="body"]').fill('Corpo da discussão criada.');
  await page.getByRole('button', { name: 'Publicar discussão' }).click();

  await page.getByRole('heading', { name: 'Discussão criada no teste' }).waitFor();
  await page.getByText('Corpo da discussão criada.').waitFor();
  assert.match(page.url(), /\?topic=99999999-9999-4999-8999-999999999999/);
  await page.getByText('Discussão publicada.').waitFor();
  assert.equal(db.topics.length, 26);

  // voltando, o tópico novo é o primeiro (mais recente)
  await page.getByRole('button', { name: /Voltar ao fórum/ }).click();
  await page.getByText('26 discussão(ões) encontradas.').waitFor();
  assert.equal(await page.locator('.forum-topic h2').first().innerText(), 'Discussão criada no teste');
});

test('deslogado: avisos de sessão e 401 nas ações', async (t) => {
  const db = createDb({ signedIn: false });
  const page = await novaPagina(db);
  t.after(() => page.close());
  await abrirForum(page);

  await page.getByText('Entre na sua conta para publicar ou votar.').waitFor();

  await page.getByRole('button', { name: 'Votar a favor' }).first().click();
  await page.getByText('Entre na sua conta para votar.').waitFor();

  await page.getByRole('button', { name: 'Denunciar conteúdo' }).first().click();
  await page.getByRole('button', { name: 'Enviar denúncia' }).click();
  await page.getByText('Entre na sua conta para denunciar.').waitFor();

  // abrir uma discussão também mostra o convite para responder
  await page.getByRole('link', { name: 'Tópico 25' }).click();
  await page.getByText('Entre na sua conta para responder.').waitFor();
});

test('erro da API mostra a mensagem e o layout mobile não transborda', async (t) => {
  const db = createDb({ signedIn: false, failTopics: true });
  const page = await novaPagina(db, { width: 390, height: 844 });
  t.after(() => page.close());
  await abrirForum(page);

  await page.getByText('Não foi possível carregar o fórum. Tente novamente.').waitFor();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, 'sem rolagem horizontal no mobile');
});
