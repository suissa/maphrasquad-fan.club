/**
 * Entrada de SSR do prerender (`npm run prerender`).
 *
 * Renderiza a mesma arvore React que o navegador monta, com o caminho, idioma
 * e dados lidos do disco pelo script.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { PrerenderApp, type Loaded } from './app.js';
import type { BlogArticle } from './features/blog.js';
import type { SearchResult } from './features/search.js';
import type { Lang } from './lib/i18n.js';

export function render(
  path: string,
  initial: Loaded,
  articles?: readonly BlogArticle[],
  search?: readonly SearchResult[],
  lang?: Lang,
): string {
  return renderToStaticMarkup(
    <PrerenderApp path={path} initial={initial} articles={articles} search={search} lang={lang} />,
  );
}

export type { Loaded };
