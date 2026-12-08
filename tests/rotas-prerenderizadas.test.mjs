/**
 * O HTML que o React prerenderizou tem que chegar ao navegador e ao buscador.
 *
 * Regressão medida em produção depois do deploy do site em React: o servidor
 * ainda servia a casca do app (`dist/app/index.html`, 1,9 KB) em `/`, `/gallery/`,
 * `/analysis/` e em `/cover/<slug>/`, mesmo existindo `dist/index.html`,
 * `dist/gallery/index.html` (52 KB) e `dist/cover/<slug>/index.html` (344 KB) no
 * disco. Rota inventada respondia 200 com a home no lugar de 404.
 *
 * O gabarito é o `web/scripts/serve.mjs`, que serve o mesmo `dist/` com rotas de
 * verdade: `<rota>.html`, depois `<rota>/index.html`, depois a casca, e 404.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const fonte = await readFile(resolve(raiz, 'server/index.ts'), 'utf8');

/** Trecho do serveStatic que resolve as rotas do app React. */
const rotaReact = fonte.slice(
  fonte.indexOf('if (isReactRoute) {'),
  fonte.indexOf('// rota publica de perfil'),
);

test('a rota React procura o HTML prerenderizado antes da casca do app', () => {
  assert.ok(rotaReact.length > 0, 'o bloco do isReactRoute deve existir');
  const html = rotaReact.indexOf("cleanRoute + 'index.html'");
  const casca = rotaReact.indexOf("join(PUBLIC, 'app', 'index.html')");
  assert.ok(html > -1, 'deve procurar `<rota>/index.html`');
  assert.ok(casca > -1, 'a casca continua existindo como ultimo recurso');
  assert.ok(html < casca, 'o HTML da rota precisa ser tentado antes da casca');
});

test('a rota React também aceita `<rota>.html`', () => {
  assert.match(rotaReact, /cleanRoute\.slice\(0, -1\) \+ '\.html'/);
});

test('rota inexistente responde 404 com o 404.html do build', () => {
  assert.match(fonte, /resolveArquivo\('\/404\.html'\)/, 'deve procurar o 404.html gerado');
  const bloco = fonte.slice(fonte.indexOf("resolveArquivo('/404.html')"));
  assert.match(bloco.slice(0, 400), /writeHead\(404/, 'o status precisa ser 404');
  assert.match(bloco.slice(0, 600), /X-Robots-Tag/, 'a pagina de erro nao deve ser indexada');
});

test('o fallback que devolvia a home com 200 nao existe mais', () => {
  assert.equal(
    /const fallback = join\(PUBLIC, 'index\.html'\)/.test(fonte),
    false,
    'rota inexistente nao pode mais servir a home com status 200',
  );
});
