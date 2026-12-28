/**
 * O que o app React sabe renderizar (`RouteView` em `app.tsx`).
 *
 * O roteador intercepta cliques em links internos e troca a rota sem recarregar.
 * Isso só pode acontecer quando o app tem uma tela para o caminho. Blog,
 * busca, novidades, o manual do MaphraGrowthz e as páginas de detalhe também
 * são rotas do app agora, então entram na lista.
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
  '/music-videos/',
  '/best-music-videos/',
  '/clipes/',
  '/channel/',
  '/reactions/',
  '/account/',
  '/compilations/',
  '/challenges/',
  '/duels/',
  '/my-dream/',
  '/invites/',
  '/official-likes/',
  '/forum/',
  '/admin/',
  '/timeline/',
  '/search/',
  '/novidades/',
  '/blog/',
  // o servidor aceita a rota em qualquer caixa (`/MaphraGrowthz/`)
  '/maphragrowthz/',
]);

/** Rotas com parâmetro que o app renderiza (cover do app e perfil público). */
const PADROES: readonly RegExp[] = [
  /^\/covers?\/[^/]+\/$/,
  /^\/gallery\/[^/]+\/$/,
  /^\/profile\/[a-z0-9_-]{2,32}\/$/,
  /^\/profile\/[a-z0-9_-]{2,32}\/(?:my-dream|dream)\/$/,
  /^\/blog\/(?:en\/)?[^/]+\/$/,
  /^\/analysis\/[^/]+\/$/,
  /^\/reactions\/[^/]+\/$/,
  /^\/reactions\/[^/]+\/[^/]+\/$/,
  /^\/suggestions\/[^/]+\/$/,
];

/** Mesma limpeza do roteador, replicada aqui para não criar import circular. */
function limpar(path: string): string {
  const semQuery = path.split('?')[0]?.split('#')[0] ?? '/';
  const semBase = semQuery === '/app' || semQuery === '/app/' ? '/' : semQuery.startsWith('/app/') ? semQuery.slice(4) : semQuery;
  const comBarra = semBase === '/' || semBase === '' ? '/' : semBase.endsWith('/') ? semBase : `${semBase}/`;
  if (comBarra === '/pt/') return '/';
  if (comBarra.startsWith('/pt/')) return comBarra.slice(3);
  return comBarra;
}

/** `true` só quando o app React tem uma tela para o caminho. */
export function appRenderiza(path: string): boolean {
  const limpo = limpar(path);
  if (EXATAS.has(limpo) || EXATAS.has(limpo.toLowerCase())) return true;
  return PADROES.some((padrao) => padrao.test(limpo));
}
