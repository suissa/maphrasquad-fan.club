/**
 * Regras de rotas bilíngues (Opção B):
 *  - Inglês (default): na raiz (`/`, `/biography/`, `/covers/`, ...)
 *  - Português (pt-BR): prefixo `/pt/` (`/pt/`, `/pt/biography/`, `/pt/covers/`, ...)
 *  - Artigos de blog pareados 1:1: `/blog/<slug>/` (PT) <-> `/blog/<slug>-en/` (EN)
 *
 * Sem redirecionamento automático por IP ou Accept-Language.
 */
import type { Lang } from './i18n.js';

export type CanonicalRoutePath = string & { readonly __brand: 'CanonicalRoutePath' };

export const BILINGUAL_EXACT_ROUTES: ReadonlySet<string> = new Set([
  '/',
  '/covers/',
  '/biography/',
  '/vision/',
  '/gallery/',
  '/analysis/',
  '/suggestions/',
  '/blog/',
  '/reactions/',
  '/compilations/',
  '/remixes/',
  '/mashups/',
  '/music-videos/',
  '/channel/',
  '/analytics/',
  '/rankings/',
  '/challenges/',
  '/duels/',
  '/invites/',
  '/official-likes/',
  '/timeline/',
  '/search/',
  '/novidades/',
  '/forum/',
  '/maphragrowthz/',
]);

const BILINGUAL_PATTERNS: readonly RegExp[] = [
  /^\/cover\/[^/]+\/$/,
  /^\/reactions\/[^/]+\/$/,
];

function cleanPath(path: string): string {
  const withoutQuery = path.split('?')[0]?.split('#')[0] ?? '/';
  const withoutApp =
    withoutQuery === '/app' || withoutQuery === '/app/'
      ? '/'
      : withoutQuery.startsWith('/app/')
        ? withoutQuery.slice(4)
        : withoutQuery;
  if (withoutApp === '' || withoutApp === '/') return '/';
  return withoutApp.endsWith('/') ? withoutApp : `${withoutApp}/`;
}

export function isPtPath(path: string): boolean {
  const clean = cleanPath(path);
  return clean === '/pt/' || clean.startsWith('/pt/');
}

export function stripLangPrefix(path: string): CanonicalRoutePath {
  const clean = cleanPath(path);
  if (clean === '/pt/') return '/' as CanonicalRoutePath;
  if (clean.startsWith('/pt/')) return clean.slice(3) as CanonicalRoutePath;
  return clean as CanonicalRoutePath;
}

export function langFromPath(path: string): Lang | null {
  const clean = cleanPath(path);
  if (clean === '/pt/' || clean.startsWith('/pt/')) return 'pt';
  if (/^\/blog\/[^/]+-en\/$/.test(clean)) return 'en';
  if (/^\/blog\/[^/]+\/$/.test(clean) && clean !== '/blog/') return 'pt';
  return null;
}

export function isBilingualBaseRoute(path: string): boolean {
  const inner = stripLangPrefix(path);
  if (BILINGUAL_EXACT_ROUTES.has(inner) || BILINGUAL_EXACT_ROUTES.has(inner.toLowerCase())) return true;
  return BILINGUAL_PATTERNS.some((pattern) => pattern.test(inner));
}

/**
 * Converte uma rota para o equivalente 1:1 no idioma alvo.
 * Devolve `null` quando a rota não possui versão pareada no idioma destino.
 */
export function toLangPath(
  path: string,
  target: Lang,
  pairedBlogSlugs?: ReadonlySet<string>,
): string | null {
  const clean = cleanPath(path);
  const inner = stripLangPrefix(clean);

  const blogMatch = /^\/blog\/([^/]+)\/$/.exec(inner);
  if (blogMatch !== null && blogMatch[1] !== undefined) {
    const rawSlug = blogMatch[1];
    const isEnArticle = rawSlug.endsWith('-en');
    const baseSlug = isEnArticle ? rawSlug.slice(0, -3) : rawSlug;
    if (pairedBlogSlugs !== undefined && !pairedBlogSlugs.has(baseSlug)) return null;
    return target === 'en' ? `/blog/${baseSlug}-en/` : `/blog/${baseSlug}/`;
  }

  if (!isBilingualBaseRoute(inner)) return null;
  if (target === 'en') return inner;
  return inner === '/' ? '/pt/' : `/pt${inner}`;
}

/**
 * Prefixa um link interno para manter navegação no idioma ativo (ex.: ao navegar em /pt/).
 * Mantém inalterado quando o link não tem versão bilíngue.
 */
export function localizeHref(href: string, lang: Lang): string {
  if (lang === 'en') return href;
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  return toLangPath(href, 'pt') ?? href;
}
