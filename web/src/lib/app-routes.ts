/**
 * O que o app React sabe renderizar (`RouteView` em `app.tsx`).
 *
 * O roteador intercepta cliques em links internos e troca a rota sem recarregar.
 * Isso só pode acontecer quando o app tem uma tela para o caminho: `/blog/`,
 * `/search/`, `/MaphraGrowthz/` e as páginas de detalhe são HTML escrito pelo
 * servidor, e interceptá-las caía no `NotFound` do app (o "Page not found" que
 * o dono do site viu ao clicar em Blog no menu).
 */

const EXATAS: ReadonlySet<string> = new Set([
  '/',
  '/covers/',
  '/desktop/',
  '/biography/',
  '/vision/',
  '/gallery/',
  '/analysis/',
  '/mcp/',
  '/suggestions/',
  '/rankings/',
  '/remixes/',
  '/mashups/',
  '/reactions/',
  '/account/',
  '/compilations/',
  '/challenges/',
  '/invites/',
  '/official-likes/',
  '/forum/',
  '/timeline/',
]);

/** Rotas com parâmetro que o app renderiza (cover do app e perfil público). */
const PADROES: readonly RegExp[] = [/^\/covers?\/[^/]+\/$/, /^\/profile\/[a-z0-9_-]{2,32}\/$/];

/** Mesma limpeza do roteador, replicada aqui para não criar import circular. */
function limpar(path: string): string {
  const semQuery = path.split('?')[0]?.split('#')[0] ?? '/';
  const semBase = semQuery === '/app' || semQuery === '/app/' ? '/' : semQuery.startsWith('/app/') ? semQuery.slice(4) : semQuery;
  if (semBase === '/' || semBase === '') return '/';
  return semBase.endsWith('/') ? semBase : `${semBase}/`;
}

/** `true` só quando o app React tem uma tela para o caminho. */
export function appRenderiza(path: string): boolean {
  const limpo = limpar(path);
  if (EXATAS.has(limpo)) return true;
  return PADROES.some((padrao) => padrao.test(limpo));
}
