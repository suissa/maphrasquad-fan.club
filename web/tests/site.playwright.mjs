/**
 * Testes Playwright do site novo (`web/`): do conteudo gerado as interacoes.
 *
 * Padrao do repo (tests/*.playwright.mjs): `node:test` + servidor proprio.
 * Aqui o servidor e o mesmo de producao (`web/scripts/serve.mjs`), subido numa
 * porta livre, e as chamadas de API sao interceptadas com `page.route` para o
 * teste nao depender de SQLite nem de rede.
 *
 * Rodar: `cd web && node tests/site.playwright.mjs`
 * Requer `npm run build` antes (o teste le `web/dist`).
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(HERE, '..');
const DIST = join(WEB_ROOT, 'dist');
const PORT = 4799;
const BASE = `http://127.0.0.1:${PORT}`;
/** API Node/SQLite real (server/dist/index.js). Testes de API batem direto nela. */
const API_BASE = process.env['MAPHRA_API'] ?? 'http://127.0.0.1:8118';

let server;
let browser;

/* ------------------------------ infraestrutura --------------------------- */

async function startServer() {
  assert.ok(existsSync(join(DIST, 'index.html')), 'rode `npm run build` em web/ antes dos testes');
  server = spawn(process.execPath, [join(WEB_ROOT, 'scripts', 'serve.mjs')], {
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: 'ignore',
  });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/`);
      if (response.ok) return;
    } catch {
      /* servidor ainda subindo */
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 200));
  }
  throw new Error('servidor nao respondeu em ' + BASE);
}

/** Mock deterministico da comunidade: sempre 2 coracoes e nota 4. */
async function mockApi(page) {
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

    if (url.pathname === '/api/hearts') return json({ hearts: { count: 2, mine: true } });
    if (url.pathname === '/api/ratings') return json({ rating: { avg: 4.5, count: 2, mine: 4 } });
    if (url.pathname === '/api/gallery') return json({ hearts: {}, ratings: {} });
    if (url.pathname === '/api/community') return json({ hearts: { count: 0, mine: false }, ratings: { avg: 0, count: 0, mine: 0 }, comments: [] });
    if (url.pathname === '/api/search/posts') return json({ posts: [] });
    if (url.pathname === '/api/auth/me') return json({ user: null });
    if (url.pathname === '/api/favorites') return json({ state: { favoriteId: null, votes: {} } });
    return json({ error: 'nao mockado: ' + url.pathname }, 404);
  });
}

before(async () => {
  await startServer();
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  server?.kill('SIGTERM');
});

/* -------------------------------- HTML gerado ---------------------------- */

test('home gerada traz catalogo, canonical e dados estruturados', async () => {
  const page = await browser.newPage();
  await page.goto(`${BASE}/`);
  await page.waitForSelector('.carousel__dot', { timeout: 20_000 });

  assert.equal(await page.getAttribute('link[rel="icon"]', 'href'), '/favicon-192.png');
  for (const href of await page.$$eval('link[rel="icon"], link[rel="apple-touch-icon"]', (links) => links.map((link) => link.getAttribute('href')))) {
    const icone = await page.request.get(`${BASE}${href}`);
    assert.equal(icone.status(), 200, `${href} deveria existir`);
    assert.match(icone.headers()['content-type'] ?? '', /^image\//, `${href} deveria ser imagem`);
  }

  const slides = await page.locator('.carousel__dot').count();
  assert.ok(slides >= 10, `esperava pelo menos 10 covers no carrossel, achei ${slides}`);

  const canonical = await page.getAttribute('link[rel=canonical]', 'href');
  assert.ok(canonical?.endsWith('/'), 'canonical deve terminar em /');

  const ld = await page.locator('script[type="application/ld+json"]').count();
  assert.ok(ld >= 2, 'home deve ter JSON-LD (WebSite + ItemList)');

  const h1 = await page.textContent('h1');
  assert.match(h1 ?? '', /maphrasquad/i);
  await page.close();
});

test('pagina de cover lista as reacoes e tem VideoObject', async () => {
  const page = await browser.newPage();
  await page.goto(`${BASE}/cover/sleep_token-take_me_back_to_eden/`);

  const h1 = await page.textContent('h1');
  assert.match(h1 ?? '', /Take Me Back To Eden/);

  const reactions = await page.locator('.rx').count();
  assert.ok(reactions > 100, `esperava muitas reacoes, achei ${reactions}`);

  const html = await page.content();
  assert.match(html, /"@type":\["VideoObject","MusicRecording"\]/);
  assert.match(html, /<iframe[^>]+youtube/);
  await page.close();
});

test('rota sem barra e .html redirecionam para a rota canonica', async () => {
  const page = await browser.newPage();

  await page.goto(`${BASE}/cover/bring_me_the_horizon-doomed`);
  assert.equal(new URL(page.url()).pathname, '/cover/bring_me_the_horizon-doomed/');

  await page.goto(`${BASE}/cover/bring_me_the_horizon-doomed.html`);
  assert.equal(new URL(page.url()).pathname, '/cover/bring_me_the_horizon-doomed/');
  await page.close();
});

test('rota inexistente responde 404 de verdade', async () => {
  const page = await browser.newPage();
  const response = await page.goto(`${BASE}/nao-existe-esta-rota/`);
  assert.equal(response?.status(), 404);
  assert.match((await page.textContent('h1')) ?? '', /404/);
  await page.close();
});

/* ------------------------- arquivos de descoberta ------------------------ */

test('sitemap, robots e llms.txt descrevem o site', async () => {
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  assert.match(sitemap, /<urlset/);
  const urls = sitemap.match(/<loc>/g) ?? [];
  assert.ok(urls.length > 1000, `sitemap pequeno demais: ${urls.length}`);

  const robots = await (await fetch(`${BASE}/robots.txt`)).text();
  assert.match(robots, /Sitemap:/);
  assert.match(robots, /GPTBot/);

  const llms = await (await fetch(`${BASE}/llms.txt`)).text();
  assert.match(llms, /^# maphrasquad/);
  assert.match(llms, /## Covers/);

  const index = JSON.parse(readFileSync(join(DIST, 'data', 'index.json'), 'utf8'));
  assert.ok(index.count > 1000);
});

/* ------------------------------ app React -------------------------------- */

test('app: capas, biografia e manifesto carregam do content.json', async () => {
  const page = await browser.newPage();
  await mockApi(page);

  await page.goto(`${BASE}/app/`);
  // o app passa a escrever o titulo da rota: a casca do Vite e so o ponto de partida
  assert.equal(await page.title(), "MAPHRASQUAD - Maphra's fan club");
  assert.equal(await page.getAttribute('link[rel="icon"]', 'href'), '/favicon-192.png');
  // carrossel 3D: o conteudo vive no canvas (porte do carousel.js original),
  // nao em cards no DOM. O que se verifica sao os pontos montados.
  await page.waitForSelector('.carousel.is-ready', { timeout: 30_000 });
  assert.equal(await page.locator('.carousel__dot').count(), 10);
  assert.equal(await page.locator('.carousel__index').textContent(), '01 / 10');

  await page.locator('header.site-header > nav.nav summary', { hasText: 'Maphra' }).first().click();
  await page.locator('header.site-header > nav.nav a[href="/biography/"]').click();
  await page.waitForURL(/\/biography\/$/);
  // a transicao de pagina mantem a pagina antiga como camada por ~600ms:
  // espera o conteudo novo assumir antes de ler o titulo
  await page.waitForFunction(
    () => (document.querySelector('h1')?.textContent ?? '').includes('MAPHRA'),
    undefined,
    { timeout: 10_000 },
  );
  assert.match((await page.textContent('h1')) ?? '', /MAPHRA/);
  assert.ok((await page.locator('#referencias li').count()) > 0, 'biografia deve listar referencias');

  await page.goto(`${BASE}/app/vision/`);
  await page.waitForURL(/\/vision\/$/);
  // o site abre em ingles; o titulo vem do content.json em PT so na versao PT
  assert.match((await page.textContent('h1')) ?? '', /vision/i);
  await page.close();
});

test('app: remove vela decorativa e mantém as setas junto ao carrossel', async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await mockApi(page);
  await page.goto(`${BASE}/app/`);
  await page.waitForSelector('.carousel.is-ready', { timeout: 30_000 });

  assert.equal(await page.locator('.carousel .candle').count(), 0);

  const desktop = await page.evaluate(() => {
    const carousel = document.querySelector('.carousel');
    const previous = document.querySelector('.carousel__arrow--prev');
    const next = document.querySelector('.carousel__arrow--next');
    if (carousel === null || previous === null || next === null) return null;
    const bounds = carousel.getBoundingClientRect();
    return {
      expected: bounds.width / 2 - 360,
      previous: previous.getBoundingClientRect().left - bounds.left,
      next: bounds.right - next.getBoundingClientRect().right,
    };
  });
  assert.ok(desktop !== null);
  assert.ok(Math.abs(desktop.previous - desktop.expected) < 2);
  assert.ok(Math.abs(desktop.next - desktop.expected) < 2);

  await page.setViewportSize({ width: 800, height: 900 });
  const mobile = await page.evaluate(() => {
    const carousel = document.querySelector('.carousel');
    const previous = document.querySelector('.carousel__arrow--prev');
    const next = document.querySelector('.carousel__arrow--next');
    if (carousel === null || previous === null || next === null) return null;
    const bounds = carousel.getBoundingClientRect();
    return {
      previous: previous.getBoundingClientRect().left - bounds.left,
      next: bounds.right - next.getBoundingClientRect().right,
    };
  });
  assert.ok(mobile !== null);
  assert.ok(Math.abs(mobile.previous - 40) < 2);
  assert.ok(Math.abs(mobile.next - 40) < 2);
  await page.close();
});

test('app: galeria lista fotos, filtra por album e abre o lightbox', async () => {
  const page = await browser.newPage();
  await mockApi(page);

  await page.goto(`${BASE}/app/gallery/`);
  await page.waitForSelector('.photo');

  const total = await page.locator('.photo').count();
  assert.ok(total > 10, `esperava fotos, achei ${total}`);

  // filtro por album
  const albumButton = page.locator('.album-tabs button').nth(1);
  const albumName = (await albumButton.textContent())?.trim() ?? '';
  await albumButton.click();
  await page.waitForTimeout(300);
  const filtered = await page.locator('.photo').count();
  assert.ok(filtered > 0 && filtered <= total, 'filtro deve reduzir a lista');
  assert.match((await page.textContent('h2')) ?? '', new RegExp(albumName.slice(0, 8)));

  // lightbox
  await page.locator('.photo').first().click();
  await page.waitForSelector('.lightbox');
  const imageSrc = await page.getAttribute('.lightbox img', 'src');
  assert.ok(imageSrc?.includes('/images/gallery/'), 'lightbox deve mostrar a foto real');

  await page.keyboard.press('Escape');
  await page.waitForSelector('.lightbox', { state: 'detached' });
  await page.close();
});

test('app: busca universal encontra cover no indice gerado', async () => {
  const page = await browser.newPage();
  await mockApi(page);
  await page.goto(`${BASE}/app/`);
  await page.waitForSelector('.carousel.is-ready', { timeout: 30_000 });

  // a busca monta o indice A-Z a partir do indice gerado
  await page.goto(`${BASE}/search/`);
  await page.waitForSelector('.search-atoz a', { timeout: 10_000 });
  const links = await page.locator('.search-atoz a').count();
  assert.ok(links >= 10, 'indice A-Z deve listar os covers');
  await page.close();
});

/* ------------------- interacoes contra a API real ----------------------- */

test('API: coracao e nota persistem (servidor real)', async (t) => {
  const health = await fetch(`${API_BASE}/api/health`).catch(() => null);
  if (health === null || !health.ok) {
    t.skip(`API real nao esta em ${API_BASE} — suba com \`npm start\` na raiz do repo`);
    return;
  }

  const visitor = 'playwright-' + Date.now();

  const heart = await fetch(`${API_BASE}/api/hearts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope: 'gallery', target: 'e2e-photo', on: true, visitorId: visitor }),
  });
  assert.equal(heart.status, 200);
  const heartBody = await heart.json();
  assert.equal(heartBody.hearts.mine, true);

  const rating = await fetch(`${API_BASE}/api/ratings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope: 'gallery', target: 'e2e-photo', rating: 5, visitorId: visitor }),
  });
  const ratingBody = await rating.json();
  assert.equal(ratingBody.rating.mine, 5);
});

/* --------------------- dados do repo no dev server ----------------------- */

test('dev: /data/* vem JSON do repositorio e /app/* serve o shell', async () => {
  // Regressao: com o `root` do Vite em web/, /data/site.json caia no fallback do
  // SPA e voltava app.html — a UI renderizava "0 covers catalogados".
  const site = await fetch(`${BASE}/data/site.json`);
  assert.equal(site.status, 200);
  assert.match(site.headers.get('content-type') ?? '', /application\/json/);
  const raw = await site.text();
  assert.ok(!raw.trimStart().startsWith('<!doctype html>'), 'voltou HTML no lugar do JSON');
  const catalog = JSON.parse(raw);
  assert.ok(Array.isArray(catalog.songs) && catalog.songs.length >= 10, 'catalogo vazio');

  const analysis = await fetch(`${BASE}/data/analysis.json`);
  assert.match(analysis.headers.get('content-type') ?? '', /application\/json/);
});

/* ------------- galeria: coração, nota e setas (React) -------------------- */

test('app: galeria tem coração, nota 1-5 e setas no lightbox', async () => {
  const page = await browser.newPage();
  await mockApi(page);

  await page.goto(`${BASE}/app/gallery/`);
  await page.waitForSelector('.photo-card', { timeout: 20_000 });

  const cards = await page.locator('.photo-card').count();
  assert.ok(cards > 10, `esperava cards, achei ${cards}`);
  assert.equal(await page.locator('.photo-card .heart-like').count(), cards, 'toda foto precisa de coração');
  assert.equal(
    await page.locator('.photo-card [data-rate]').count(),
    cards * 5,
    'toda foto precisa das 5 estrelas',
  );

  // nota: clicar em 4 estrelas marca exatamente uma e mostra a média
  const primeiroCard = page.locator('.photo-card').first();
  await primeiroCard.locator('[data-rate="4"]').click();
  await page.waitForTimeout(400);
  assert.equal(await primeiroCard.locator('[data-rate][aria-pressed="true"]').count(), 1);

  // lightbox com navegação
  await primeiroCard.locator('.photo').click();
  await page.waitForSelector('.lightbox');
  assert.match((await page.textContent('.lightbox__count')) ?? '', /1 de \d+/);
  assert.equal(await page.locator('.lightbox .heart-like').count(), 1, 'o lightbox também tem coração');
  assert.equal(await page.locator('.lightbox [data-rate]').count(), 5);

  const antes = await page.getAttribute('.lightbox img', 'src');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);
  const depois = await page.getAttribute('.lightbox img', 'src');
  assert.notEqual(antes, depois, 'seta direita muda a foto');
  assert.match((await page.textContent('.lightbox__count')) ?? '', /2 de \d+/);

  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(300);
  assert.equal(await page.getAttribute('.lightbox img', 'src'), antes, 'seta esquerda volta');

  await page.keyboard.press('Escape');
  await page.waitForSelector('.lightbox', { state: 'detached' });
  await page.close();
});

/* ----------------- busca universal no app (React) ----------------------- */

test('app: busca universal no cabeçalho encontra e navega', async () => {
  // `.site-header .search` é escondida pelo CSS original entre 721px e 1400px;
  // abrimos numa largura em que o campo existe de verdade.
  const page = await browser.newPage({ viewport: { width: 1441, height: 900 } });
  await mockApi(page);

  await page.goto(`${BASE}/app/covers/`);
  await page.waitForSelector('#q', { timeout: 20_000 });

  await page.fill('#q', 'sleep token');
  await page.waitForSelector('[data-search-results] li', { timeout: 20_000 });
  const itens = await page.locator('[data-search-results] li').count();
  assert.ok(itens > 0, 'busca precisa retornar resultados');

  // Enter abre o primeiro. Resultado de blog vai para a página gerada de
  // propósito (o app não tem tela de blog), então qualquer destino do site vale.
  const antesEnter = new URL(page.url()).pathname;
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  const depoisEnter = new URL(page.url()).pathname;
  assert.notEqual(depoisEnter, antesEnter, 'Enter precisa abrir o primeiro resultado');
  assert.match(depoisEnter, /^\/(app|blog|covers|reacoes)\/?/, `destino inesperado: ${depoisEnter}`);

  // Esc limpa
  await page.fill('#q', 'doomed');
  await page.waitForTimeout(400);
  await page.keyboard.press('Escape');
  assert.equal(await page.inputValue('#q'), '');
  await page.close();
});

/* --------------------- cabecalho no mobile (hamburger) ------------------- */

test('app: no mobile o cabecalho esconde o logo e abre os links pelo hamburger', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mockApi(page);

  await page.goto(`${BASE}/app/covers/`);
  await page.waitForSelector('.menu-toggle', { timeout: 20_000 });

  // na home mobile o logo aparece na esquerda e idioma + hamburger na direita
  assert.equal(await page.locator('.site-header .brand').isVisible(), true, 'logo deve aparecer na home mobile');
  assert.equal(await page.locator('.site-header > nav.nav').isVisible(), false, 'menu horizontal deve sumir no mobile');
  assert.equal(await page.locator('.site-header .search').isVisible(), false, 'busca deve sumir no mobile');
  assert.equal(await page.locator('.lang-toggle').isVisible(), true, 'seletor de idioma deve continuar visivel');

  const posicoes = await page.evaluate(() => {
    const header = document.querySelector('.site-header')?.getBoundingClientRect();
    const lang = document.querySelector('.lang-toggle')?.getBoundingClientRect();
    const menu = document.querySelector('.menu-toggle')?.getBoundingClientRect();
    if (!header || !lang || !menu) return null;
    return {
      headerRight: header.right,
      headerWidth: header.width,
      langLeft: lang.left,
      langRight: lang.right,
      menuLeft: menu.left,
      menuRight: menu.right,
    };
  });
  assert.ok(posicoes !== null, 'precisa medir header, lang-toggle e menu-toggle');
  assert.ok(
    posicoes.headerRight - posicoes.menuRight <= 24,
    `hamburger deve ficar colado a direita (gap=${posicoes.headerRight - posicoes.menuRight})`,
  );
  assert.ok(
    posicoes.langRight <= posicoes.menuLeft + 2,
    'seletor de idioma deve ficar imediatamente a esquerda do hamburger',
  );
  assert.ok(
    posicoes.langLeft > posicoes.headerWidth * 0.45,
    `seletor de idioma + hamburger devem ficar no lado direito (langLeft=${posicoes.langLeft}, w=${posicoes.headerWidth})`,
  );

  // fechado por padrao
  assert.equal(await page.locator('.menu-drawer').isVisible(), false, 'gaveta comeca fechada');

  // abre com todos os links
  await page.click('.menu-toggle');
  await page.waitForSelector('.menu-drawer .nav a', { state: 'visible' });
  assert.equal(await page.getAttribute('.menu-toggle', 'aria-expanded'), 'true');
  const links = await page.locator('.menu-drawer .nav a').count();
  assert.ok(links >= 9, `esperava todos os links no menu mobile, achei ${links}`);

  // a gaveta cobre a pagina: o link nao pode dividir pixel com o conteudo
  const coberto = await page.evaluate(() => {
    const drawer = document.querySelector('.menu-drawer');
    if (drawer === null) return false;
    const box = drawer.getBoundingClientRect();
    const el = document.elementFromPoint(box.left + 20, box.top + 40);
    return drawer.contains(el);
  });
  assert.equal(coberto, true, 'gaveta precisa ficar acima do conteudo');

  // Esc fecha
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.menu-drawer').isVisible(), false, 'Esc fecha a gaveta');

  // navegar pelo menu fecha a gaveta
  await page.click('.menu-toggle');
  await page.waitForSelector('.menu-drawer .nav a', { state: 'visible' });
  await page.click('.menu-drawer .nav a[href="/compilations/"]');
  await page.waitForURL(/\/compilations\/$/);
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.menu-drawer').isVisible(), false, 'rota nova fecha a gaveta');
  await page.close();
});

test('app: idioma usa bandeiras oficiais e traduz a interface de verdade', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mockApi(page);

  await page.goto(`${BASE}/app/covers/`);
  await page.waitForSelector('.mobile-home__cta', { timeout: 30_000 });

  // bandeiras oficiais carregadas (brazil-flag.png e eua-flag.png)
  const flags = await page.evaluate(() => {
    const pt = document.querySelector('.lang-toggle button[data-lang="pt"] img');
    const en = document.querySelector('.lang-toggle button[data-lang="en"] img');
    return {
      ptSrc: pt?.getAttribute('src') ?? '',
      ptW: pt instanceof HTMLImageElement ? pt.naturalWidth : 0,
      enSrc: en?.getAttribute('src') ?? '',
      enW: en instanceof HTMLImageElement ? en.naturalWidth : 0,
    };
  });
  assert.match(flags.ptSrc, /brazil-flag\.png$/, `esperava brazil-flag.png, veio ${flags.ptSrc}`);
  assert.match(flags.enSrc, /eua-flag\.png$/, `esperava eua-flag.png, veio ${flags.enSrc}`);
  assert.ok(flags.ptW > 0, `brazil-flag.png nao carregou (naturalWidth=${flags.ptW})`);
  assert.ok(flags.enW > 0, `eua-flag.png nao carregou (naturalWidth=${flags.enW})`);

  // estado inicial EN: o site abre em ingles por padrao
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  assert.match((await page.textContent('.mobile-home__stats')) ?? '', /Views/i);
  assert.match((await page.textContent('.mobile-home__cta')) ?? '', /see the \d+ reactions/i);

  // clicar na bandeira do Brasil traduz a UI inteira para PT
  await page.click('.lang-toggle button[data-lang="pt"]');
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'pt-BR');
  assert.equal(await page.evaluate(() => localStorage.getItem('maphra-lang-v2')), 'pt');
  assert.equal(await page.locator('.lang-toggle button[data-lang="pt"]').getAttribute('aria-pressed'), 'true');
  assert.match((await page.textContent('.mobile-home__stats')) ?? '', /Visualiza/i, 'stats deve traduzir para Visualizacoes');
  assert.match((await page.textContent('.mobile-home__cta')) ?? '', /ver as \d+ reações/i, 'CTA mobile deve traduzir');
  assert.match((await page.getAttribute('#q', 'placeholder')) ?? '', /Buscar/i, 'placeholder da busca deve traduzir');

  // clicar na bandeira dos EUA volta para EN
  await page.click('.lang-toggle button[data-lang="en"]');
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  assert.equal(await page.evaluate(() => localStorage.getItem('maphra-lang-v2')), 'en');
  assert.match((await page.textContent('.hero__stats')) ?? '', /Views/i, 'hero stats deve voltar para Views');
  assert.match((await page.textContent('#carousel-cta')) ?? '', /See all \d+ reactions/i, 'CTA deve voltar para EN');
  await page.close();
});

test('app: botao do carrossel aponta para /cover/{banda}-{musica} e abre a pagina do cover', async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await mockApi(page);

  await page.goto(`${BASE}/app/`);
  await page.waitForSelector('.carousel.is-ready', { timeout: 30_000 });

  // primeiro cover: Sleep Token - Take Me Back To Eden
  const href0 = await page.getAttribute('#carousel-cta', 'href');
  assert.equal(
    href0,
    '/cover/sleep_token-take_me_back_to_eden/',
    `CTA deve apontar para /cover/{banda}-{musica}/, veio ${href0}`,
  );

  // avancar no carrossel atualiza o href para o proximo cover (Jutes - Kill or be Killed)
  await page.click('.carousel__dot[data-i="1"]');
  await page.waitForFunction(
    () => document.querySelector('#carousel-cta')?.getAttribute('href') === '/cover/jutes-kill_or_be_killed/',
    undefined,
    { timeout: 10_000 },
  );

  // clicar no CTA abre a pagina do cover certo (card abaixo do video, banda/musica e novas fontes)
  await page.click('#carousel-cta');
  await page.waitForURL(/\/cover\/jutes-kill_or_be_killed\/$/);
  await page.waitForSelector('section.watch[data-cover="kill-or-be-killed"]', { timeout: 15_000 });
  assert.match((await page.textContent('section.watch .watch__title')) ?? '', /Kill or be Killed/i);
  assert.equal((await page.textContent('.watch__aside .chan__name'))?.trim(), 'Jutes');
  assert.equal((await page.textContent('.watch__aside .chan__meta'))?.trim(), 'Kill or be Killed');
  assert.equal(await page.locator('.watch__stage .watch__aside .watch__emblem').count(), 0, 'emblema M removido');
  assert.equal(await page.locator('.watch__stage .watch__aside .candle').count(), 0, 'vela removida');
  assert.equal(await page.locator('.watch__stage .watch__aside .watch__head').count(), 1, 'cabecalho banda/musica + favorita precisa existir');
  assert.equal(await page.locator('.watch__stage .watch__aside .blurb').count(), 0, 'texto repetido do blurb removido');
  assert.equal(await page.locator('.watch__stage .watch__player .player iframe').count(), 1, 'player do cover precisa existir');
  const layout = await page.evaluate(() => {
    const player = document.querySelector('.watch__player')?.getBoundingClientRect();
    const aside = document.querySelector('.watch__aside')?.getBoundingClientRect();
    const title = document.querySelector('.watch__title');
    const head = document.querySelector('.watch__head');
    const chan = head?.querySelector('.chan');
    const meta = head?.querySelector('.chan__meta');
    const name = head?.querySelector('.chan__name');
    const fav = head?.querySelector('.fav')?.getBoundingClientRect();
    const chanBox = chan?.getBoundingClientRect();
    return {
      playerBottom: player ? player.top + player.height : 0,
      asideTop: aside ? aside.top : 0,
      titleFont: title ? getComputedStyle(title).fontFamily : '',
      headFont: meta ? getComputedStyle(meta).fontFamily : '',
      headColor: name ? getComputedStyle(name).color : '',
      metaTop: chanBox && meta ? meta.getBoundingClientRect().top - chanBox.top : 0,
      gapRight: chanBox && fav ? fav.left - chanBox.right : 0,
    };
  });
  assert.ok(
    layout.asideTop >= layout.playerBottom - 4,
    `card (.watch__aside) precisa ficar abaixo do video (asideTop=${layout.asideTop}, playerBottom=${layout.playerBottom})`,
  );
  assert.match(layout.titleFont, /Supernova/i, `titulo deve usar Supernova, veio ${layout.titleFont}`);
  assert.match(layout.headFont, /Expletus Sans/i, `texto normal deve usar Expletus Sans, veio ${layout.headFont}`);
  assert.equal(layout.headColor, 'rgb(204, 204, 204)', `texto normal deve usar cor #ccc, veio ${layout.headColor}`);
  assert.ok(layout.metaTop < 24, `nome da musica deve ficar na mesma linha da banda, offset=${layout.metaTop}`);
  assert.ok(layout.gapRight > 100, `favorita deve ficar do outro lado da mesma linha, distancia=${layout.gapRight}`);
  assert.equal(await page.locator('.count-hero__num').count(), 1, 'count-hero de reacoes precisa existir');
  assert.ok((await page.locator('#rx-grid .rx').count()) > 0, 'pagina do cover deve listar cards .rx de reacoes');

  // acesso direto via URL indexavel tambem funciona
  await page.goto(`${BASE}/app/cover/bring_me_the_horizon-doomed/`);
  await page.waitForSelector('section.watch[data-cover="doomed"]', { timeout: 15_000 });
  assert.match((await page.textContent('section.watch .watch__title')) ?? '', /Doomed/i);
  await page.close();
});

/* -------------------- paridade visual com o site original ---------------- */

/**
 * O app precisa montar a home como o site: 3 stats, carrossel 3D e a marca
 * apenas na barra do topo (o logo grande do hero foi removido a pedido), com o
 * <h1> ainda no DOM para SEO/leitor de tela.
 */
test('app: home monta o hero e o carrossel como o site original', async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await mockApi(page);
  await page.goto(`${BASE}/app/`);

  // marca so no cabecalho: nenhum logo grande no hero
  await page.waitForSelector('header.site-header .brand__logo img');
  assert.equal(await page.locator('.hero__logo').count(), 0, 'o hero nao deve ter logo grande');
  const logoTopo = await page.evaluate(() => {
    const img = document.querySelector('header.site-header .brand__logo img');
    return img === null ? null : img.naturalWidth;
  });
  assert.ok((logoTopo ?? 0) > 0, 'logo do cabecalho precisa carregar');
  // o titulo continua no DOM (oculto), para SEO e leitor de tela
  assert.equal((await page.textContent('.hero__title'))?.trim(), 'maphrasquad');

  // tres stats, com views
  assert.equal(await page.locator('.hero__stats .stat').count(), 3);
  assert.match((await page.textContent('.hero__stats')) ?? '', /Views/i);

  // carrossel 3D: canvas presente e classe is-ready do CSS original
  await page.waitForSelector('.carousel.is-ready', { timeout: 30_000 });
  assert.equal(await page.locator('#carousel-canvas').count(), 1);
  assert.equal(await page.locator('.carousel__dot').count(), 10);

  // tema definido: sem ele as variaveis --font-* e --a* ficam vazias
  assert.notEqual(await page.evaluate(() => document.documentElement.getAttribute('data-theme')), null);
  await page.close();
});
