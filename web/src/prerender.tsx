/**
 * Entrada de SSR do prerender (`npm run prerender`).
 *
 * Renderiza a mesma arvore React que o navegador monta, com o caminho e os
 * dados lidos do disco pelo script. O HTML que sai daqui e o site publicado:
 * nao existe mais template HTML escrito a mao.
 *
 * O idioma segue a regra do site: sem preferencia salva a pagina sai em ingles,
 * e o portugues entra depois da hidratacao lendo `maphra-lang-v2`, como nas
 * paginas geradas pelo script estatico.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { PrerenderApp, type Loaded } from './app.js';
import type { BlogArticle } from './features/blog.js';
import type { SearchResult } from './features/search.js';

export function render(
  path: string,
  initial: Loaded,
  articles?: readonly BlogArticle[],
  search?: readonly SearchResult[],
): string {
  return renderToStaticMarkup(
    <PrerenderApp path={path} initial={initial} articles={articles} search={search} />,
  );
}

export type { Loaded };
