/**
 * Título da aba enquanto se navega dentro do app.
 *
 * O site publicado é HTML prerenderizado, então cada página já chega com o
 * `<title>` certo. Só a navegação do cliente não mexia nele: quem abria a
 * timeline e clicava em "Meu perfil" via o perfil na tela com a aba ainda
 * escrita "Novidades". Um `document.title` por rota resolve sem tocar no
 * prerender.
 *
 * O formato segue o que o prerender usa nas páginas do site:
 * `<tela> — MAPHRA SQUAD`, `@<nick> — MAPHRA SQUAD` no perfil e
 * `<artista> - <música> (cover de MAPHRA) | MAPHRA SQUAD` na capa.
 */
import { appRenderiza } from './app-routes.js';
import { t, type Lang } from './i18n.js';

const NOME = 'MAPHRA SQUAD';

/** Rota do app -> chave de i18n que nomeia a tela. */
const CHAVES: Readonly<Record<string, string>> = {
  '/covers/': 'nav.covers',
  '/desktop/': 'nav.covers',
  '/biography/': 'nav.bio',
  '/vision/': 'nav.vision',
  '/gallery/': 'nav.gallery',
  '/analysis/': 'nav.analysis',
  '/mcp/': 'nav.mcp',
  '/suggestions/': 'nav.suggestions',
  '/rankings/': 'nav.rankings',
  '/remixes/': 'nav.remixes',
  '/mashups/': 'nav.mashups',
  '/channel/': 'nav.channel',
  '/analytics/': 'nav.analytics',
  '/reactions/': 'nav.reactions',
  '/compilations/': 'nav.compilations',
  '/challenges/': 'nav.challenges',
  '/duels/': 'nav.duels',
  '/my-dream/': 'nav.myDream',
  '/invites/': 'nav.invites',
  '/official-likes/': 'nav.officialLikes',
  '/forum/': 'nav.forum',
  '/timeline/': 'page.updates',
  '/search/': 'page.search',
  '/blog/': 'page.blog',
  '/novidades/': 'page.news',
  '/account/': 'nav.account',
};

/** `/app/x`, `/pt/x` e `/x` são a mesma tela: o app é servido nos dois idiomas. */
function semPrefixoApp(path: string): string {
  const limpo = path.split('?')[0]?.split('#')[0] ?? '/';
  const semApp = limpo === '/app' || limpo === '/app/' ? '/' : limpo.startsWith('/app/') ? limpo.slice(4) : limpo;
  if (semApp === '/pt' || semApp === '/pt/') return '/';
  if (semApp.startsWith('/pt/')) return semApp.slice(3);
  return semApp === '' ? '/' : semApp;
}

function comBarraFinal(path: string): string {
  return path === '/' || path.endsWith('/') ? path : `${path}/`;
}

/** `bring_me_the_horizon-doomed` -> `Bring Me The Horizon - Doomed`. */
function tituloDoSlug(slug: string): string {
  const [artista = '', ...resto] = slug.split('-');
  const palavras = (texto: string): string =>
    texto
      .split(/[_-]+/)
      .filter(Boolean)
      .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1))
      .join(' ');
  const musica = palavras(resto.join('-'));
  const banda = palavras(artista);
  return musica === '' ? banda : `${banda} - ${musica}`;
}

/**
 * Título da aba para um caminho do app.
 *
 * Devolve `null` para as páginas que são HTML do servidor (`/blog/`, `/search/`,
 * `/novidades/`, o manual do MaphraGrowthz e as páginas de detalhe): elas já
 * chegam com o título certo no HTML, e escrever por cima trocava "Busca
 * universal — MAPHRA SQUAD" por um título genérico depois da hidratação.
 */
export function pageTitle(path: string, lang: Lang): string | null {
  if (!appRenderiza(path)) return null;
  const rota = comBarraFinal(semPrefixoApp(path));

  if (rota === '/') return t('page.home', lang);

  const dream = /^\/profile\/([a-z0-9_-]{2,32})\/(?:my-dream|dream)\/$/.exec(rota);
  if (dream !== null) return `My Dream — @${dream[1] ?? ''} — ${NOME}`;

  const perfil = /^\/profile\/([a-z0-9_-]{2,32})\/$/.exec(rota);
  if (perfil !== null) return `@${perfil[1] ?? ''} — ${NOME}`;

  const capa = /^\/covers?\/([^/]+)\/$/.exec(rota);
  if (capa !== null) return `${tituloDoSlug(capa[1] ?? '')} (cover de MAPHRA) | ${NOME}`;

  const galeria = /^\/gallery\/([^/]+)\/$/.exec(rota);
  if (galeria !== null) return `${decodeURIComponent(galeria[1] ?? '')} — ${t('nav.gallery', lang)} — ${NOME}`;

  const chave = CHAVES[rota];
  return chave === undefined ? NOME : `${t(chave, lang)} — ${NOME}`;
}
