/**
 * Entrada de SSR do prerender (`npm run prerender`).
 *
 * Renderiza a mesma arvore React que o navegador monta, com o caminho e os
 * dados lidos do disco pelo script. O HTML que sai daqui e o site publicado:
 * nao existe mais template HTML escrito a mao.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { PrerenderApp, type Loaded } from './app.js';
import type { BlogArticle } from './features/blog.js';
import { setLang } from './lib/i18n.js';

// O shell do app nasce em ingles, mas as paginas publicadas sempre foram pt-BR.
// Fixar o idioma aqui evita o HTML sair em ingles e trocar na hidratacao.
setLang('pt');

export function render(path: string, initial: Loaded, articles?: readonly BlogArticle[]): string {
  return renderToStaticMarkup(<PrerenderApp path={path} initial={initial} articles={articles} />);
}

export type { Loaded };
