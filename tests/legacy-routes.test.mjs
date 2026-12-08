/**
 * Rotas antigas em portugues -> rotas canonicas em ingles.
 *
 * A troca de nome nao pode quebrar link antigo, bookmark nem o que ja esta
 * indexado: `/conta/`, `/biografia/`, `/perfil/{nick}/` e as demais respondem
 * 301 para a rota nova. O mapa vive em `web/scripts/seo/feeds.mjs` e alimenta
 * `_redirects` (Netlify/Cloudflare), `vercel.json` e o servidor Node — este
 * teste garante que os tres continuam coerentes.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { LEGACY_ROUTES, PAGINAS_REMOVIDAS, renderNetlifyRedirects, renderVercelRoutes } from '../web/scripts/seo/feeds.mjs';

const ESPERADO = {
  biografia: 'biography',
  galeria: 'gallery',
  analises: 'analysis',
  sugestoes: 'suggestions',
  reacoes: 'reactions',
  conta: 'account',
  perfil: 'profile',
  buscar: 'search',
};

test('o mapa cobre todas as rotas que existiam em portugues', () => {
  assert.deepEqual(LEGACY_ROUTES, ESPERADO);
});

test('_redirects manda as rotas antigas para as novas com 301', () => {
  const texto = renderNetlifyRedirects(['/covers/', '/reactions/doomed/abc/']);

  for (const [pt, en] of Object.entries(ESPERADO)) {
    assert.match(texto, new RegExp(`^/${pt}/\\*  /${en}/:splat  301$`, 'm'), `${pt} com subcaminho`);
    assert.match(texto, new RegExp(`^/${pt}  /${en}/  301$`, 'm'), `${pt} sem barra`);
  }

  // as rotas novas continuam com rewrite interno para o arquivo gerado
  assert.match(texto, /^\/covers\/  \/covers\.html  200$/m);
  assert.ok(
    !/^\/(biografia|galeria|analises|reacoes|sugestoes|conta|perfil|buscar)\/  /m.test(texto),
    'rota antiga nao pode continuar servindo arquivo (tem que redirecionar)',
  );

  // paginas que sairam do site: 301 para a home, inclusive o `.html` antigo
  for (const removida of ['vision', 'visao']) {
    assert.match(texto, new RegExp(`^/${removida}\\/\\*  /  301$`, 'm'), `${removida} com subcaminho`);
    assert.match(texto, new RegExp(`^/${removida}  /  301$`, 'm'), `${removida} sem barra`);
    assert.match(texto, new RegExp(`^/${removida}\\.html  /  301$`, 'm'), `${removida}.html`);
  }
});

test('a pagina /vision/ foi removida do site', () => {
  assert.deepEqual(PAGINAS_REMOVIDAS, ['vision', 'visao']);
  assert.equal('visao' in LEGACY_ROUTES, false, 'visao nao aponta mais para uma pagina que existe');
});

test('vercel.json repete os mesmos redirects, marcados como permanentes', () => {
  const json = JSON.parse(renderVercelRoutes(['/covers/']));
  const redirects = json.redirects ?? [];

  for (const [pt, en] of Object.entries(ESPERADO)) {
    const comSubcaminho = redirects.find((r) => r.source === `/${pt}/:path*`);
    const semBarra = redirects.find((r) => r.source === `/${pt}`);
    assert.equal(comSubcaminho?.destination, `/${en}/:path*`, `${pt} com subcaminho`);
    assert.equal(semBarra?.destination, `/${en}/`, `${pt} sem barra`);
    assert.equal(comSubcaminho?.permanent, true, `${pt} deve ser 301/308 permanente`);
  }

  assert.ok(Array.isArray(json.rewrites) && json.rewrites.length > 0, 'os rewrites das rotas novas continuam');
});

test('nenhuma rota canonica nasce com o nome antigo', () => {
  const json = JSON.parse(renderVercelRoutes(['/analysis/-99QlCCyl5s/', '/profile/ana/']));
  const destinos = (json.rewrites ?? []).map((r) => r.source).join(' ');
  assert.match(destinos, /\/analysis\//);
  assert.match(destinos, /\/profile\//);
  assert.ok(!/\/analises\//.test(destinos), 'a rota gerada nao pode ser /analises/');
});
