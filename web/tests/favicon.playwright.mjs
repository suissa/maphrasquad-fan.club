/**
 * Favicon em TODAS as paginas.
 *
 * Historico: o link do icone existia no HTML do app, mas o arquivo
 * `/favicon-bg.png` nao era copiado para `dist/`, entao o pedido caia no
 * fallback do SPA e voltava `text/html` — o navegador ficava com o icone
 * generico na aba (relatado em `/account/`). Este teste garante as duas metades:
 *
 *  1. todo HTML servido (app, SEO, login legado, perfil, admin, links legais)
 *     declara o icone;
 *  2. os arquivos do icone existem e voltam como imagem, nunca como HTML.
 *
 * Rodar: `cd web && node tests/favicon.playwright.mjs` (exige `npm run build`).
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(HERE, '..');
const DIST = join(WEB_ROOT, 'dist');
const PORT = 4797;
const BASE = `http://127.0.0.1:${PORT}`;

/** Arquivos do icone e o tamanho de cada um (px), conferido no PNG. */
const ICONS = [
  { path: '/favicon.ico', type: 'image/x-icon', nome: 'favicon.ico' },
  { path: '/favicon-32.png', type: 'image/png', nome: 'favicon-32.png', tamanho: 32 },
  { path: '/favicon-192.png', type: 'image/png', nome: 'favicon-192.png', tamanho: 192 },
  { path: '/favicon-bg.png', type: 'image/png', nome: 'favicon-bg.png' },
  { path: '/apple-touch-icon.png', type: 'image/png', nome: 'apple-touch-icon.png', tamanho: 180 },
];

let server;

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
    await new Promise((wait) => setTimeout(wait, 200));
  }
  throw new Error('servidor nao respondeu em ' + BASE);
}

before(startServer);
after(() => server?.kill('SIGTERM'));

/** Largura e altura de um PNG, lidas do cabecalho IHDR. */
function tamanhoPng(buffer) {
  const assinatura = buffer.subarray(0, 8).toString('hex');
  assert.equal(assinatura, '89504e470d0a1a0a', 'arquivo nao e um PNG valido');
  return { largura: buffer.readUInt32BE(16), altura: buffer.readUInt32BE(20) };
}

function listarHtml(dir) {
  const encontrados = [];
  for (const entrada of readdirSync(dir)) {
    const caminho = join(dir, entrada);
    const info = statSync(caminho);
    if (info.isDirectory()) {
      encontrados.push(...listarHtml(caminho));
      continue;
    }
    if (entrada.endsWith('.html')) encontrados.push(caminho);
  }
  return encontrados;
}

/* ------------------------------- arquivos -------------------------------- */

test('os arquivos do favicon existem em web/dist e voltam como imagem', async () => {
  for (const icon of ICONS) {
    assert.ok(existsSync(join(DIST, icon.nome)), `web/dist/${icon.nome} nao foi gerado pelo build`);

    const resposta = await fetch(`${BASE}${icon.path}`);
    assert.equal(resposta.status, 200, `${icon.path} deveria responder 200`);
    assert.equal(
      resposta.headers.get('content-type'),
      icon.type,
      `${icon.path} deveria ser ${icon.type} (HTML aqui e o fallback do SPA)`,
    );

    const corpo = Buffer.from(await resposta.arrayBuffer());
    if (icon.type === 'image/png') {
      const { largura, altura } = tamanhoPng(corpo);
      if (icon.tamanho !== undefined) {
        assert.equal(largura, icon.tamanho, `${icon.nome} deveria ter ${icon.tamanho}px de largura`);
        assert.equal(altura, icon.tamanho, `${icon.nome} deveria ter ${icon.tamanho}px de altura`);
      }
    } else {
      // ICO comeca com 00 00 01 00
      assert.equal(corpo.subarray(0, 4).toString('hex'), '00000100', `${icon.nome} nao parece um .ico`);
    }
  }
});

/* --------------------------------- HTML ---------------------------------- */

test('todas as rotas HTML geradas em web/dist declaram o favicon', () => {
  const arquivos = listarHtml(DIST);
  assert.ok(arquivos.length > 100, `esperava muitas paginas geradas, achei ${arquivos.length}`);

  const semIcone = arquivos.filter((arquivo) => {
    const html = readFileSync(arquivo, 'utf8');
    return !/rel=["'](?:icon|apple-touch-icon)["']/.test(html);
  });

  assert.deepEqual(
    semIcone.map((arquivo) => arquivo.slice(DIST.length + 1)),
    [],
    'estas paginas ficaram sem link de favicon',
  );
});

test('paginas legadas (login, perfil, blog, admin) declaram o favicon', () => {
  // Fonte, nao artefato: `dist/` e versionado mas costuma estar defasado; o que
  // importa e o template de onde o build copia cada pagina.
  const templates = [
    'src/assets/conta.html',
    'src/assets/perfil.html',
    'src/assets/perfil-public.html',
    'src/assets/blog.html',
    'src/MaphraGrowthz/Index.html',
    'server/admin.html',
    'web/privacy-policy.html',
    'web/terms-of-service.html',
  ];

  const faltando = templates.filter((rel) => !existsSync(join(WEB_ROOT, '..', rel)));
  assert.deepEqual(faltando, [], 'template legado sumiu do repositorio');

  for (const rel of templates) {
    const html = readFileSync(join(WEB_ROOT, '..', rel), 'utf8');
    assert.match(html, /<link[^>]+rel="(?:icon|apple-touch-icon)"/, `${rel} sem link de favicon`);
    assert.match(
      html,
      /href="\/favicon-(?:32|192)\.png"|href="\/favicon\.ico"|data:image\/svg/,
      `${rel} aponta para um icone inexistente`,
    );
  }
});

test('o shell do app (/account/, /rankings/, /cover/*) aponta para icones que existem', async () => {
  // `/account/` nao tem HTML proprio: o server entrega `dist/app/index.html`
  // (mountPage em web/scripts/seo/app-pages.mjs). Era aqui que o link existia
  // mas o PNG nao vinha, e a aba ficava com o icone generico.
  const shell = readFileSync(join(DIST, 'app', 'index.html'), 'utf8');
  const hrefs = [...shell.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]*>/g)]
    .map((m) => /href="([^"]+)"/.exec(m[0])?.[1])
    .filter((href) => typeof href === 'string' && href.startsWith('/'));

  assert.ok(hrefs.length >= 3, `esperava os links de icone no shell do app, achei ${hrefs.length}`);
  assert.ok(hrefs.includes('/favicon.ico'), 'shell do app deve declarar /favicon.ico');

  for (const href of hrefs) {
    const resposta = await fetch(`${BASE}${href}`);
    assert.equal(resposta.status, 200, `${href} respondeu ${resposta.status}`);
    assert.match(resposta.headers.get('content-type') ?? '', /^image\//, `${href} nao voltou como imagem`);
  }
});
