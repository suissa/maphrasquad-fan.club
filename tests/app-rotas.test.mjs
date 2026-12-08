/**
 * O roteador do app só pode interceptar cliques em rotas que o app renderiza.
 *
 * Regressão medida em produção: clicar em "Blog" (/blog/, página do servidor) e
 * em "MaphraGrowthz" (/MaphraGrowthz/) dentro do app caía no "Page not found",
 * porque o clique era interceptado e o `RouteView` não conhecia essas telas.
 *
 * Depois da migração essas páginas passaram a ser telas React, então entram na
 * lista: o que continua proibido é listar arquivo que nunca é tela (sitemap,
 * feed, robots) — o roteador não pode interceptar esses cliques.
 *
 * O teste lê a fonte do app (sem bundler, sem navegador): garante que a lista de
 * rotas do app não cresce com arquivos e que o roteador consulta a lista antes
 * de `preventDefault`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const rotas = await readFile(resolve(raiz, 'web/src/lib/app-routes.ts'), 'utf8');
const roteador = await readFile(resolve(raiz, 'web/src/lib/router.tsx'), 'utf8');
const app = await readFile(resolve(raiz, 'web/src/app.tsx'), 'utf8');

/** Arquivos e rotas que nunca são tela do app. */
const ARQUIVOS_DO_SERVIDOR = ['/sitemap.xml', '/feed.xml', '/robots.txt', '/llms.txt'];

test('lista do app não inclui arquivos do servidor', () => {
  for (const rota of ARQUIVOS_DO_SERVIDOR) {
    assert.equal(
      rotas.includes(`'${rota}'`),
      false,
      `${rota} é arquivo do servidor: não pode entrar na lista do app`,
    );
  }
});

test('lista do app cobre as telas que o RouteView renderiza', () => {
  for (const rota of [
    '/timeline/',
    '/rankings/',
    '/reactions/',
    '/account/',
    '/forum/',
    '/blog/',
    '/search/',
    '/novidades/',
    '/maphragrowthz/',
  ]) {
    assert.equal(rotas.includes(`'${rota}'`), true, `${rota} é tela do app e precisa da lista`);
  }
});

test('o roteador consulta a lista antes de interceptar o clique', () => {
  const guarda = roteador.indexOf('appRenderiza(href)');
  const prevent = roteador.indexOf('event.preventDefault()');
  assert.ok(guarda > 0, 'o roteador precisa consultar appRenderiza');
  assert.ok(prevent > guarda, 'a checagem de rota precisa vir antes do preventDefault');
});

test('detalhe do servidor não tem mais o placeholder "Generated content"', () => {
  assert.equal(app.includes('Generated content'), false, 'o placeholder de rota de detalhe saiu do app');
});
