/**
 * Diz se o conteudo editorial (`data/content.json`) ja chegou.
 *
 * Sem isto as paginas nao distinguiam "ainda carregando" de "build sem
 * conteudo": o JSON tem ~109 KB e chega depois do primeiro render, entao a
 * tela mostrava "rode `npm run content`" por ate ~1,5 s ao abrir /gallery/,
 * /vision/, /biography/ e /analysis/.
 *
 * O valor padrao `true` preserva o comportamento de quem renderiza as paginas
 * fora do app (HTML gerado pelo build estatico), onde o conteudo ja vem no
 * proprio documento.
 */
import { createContext, useContext } from 'react';

export const ContentStatusContext = createContext<boolean>(true);

/** `false` enquanto `data/content.json` nao terminar de carregar. */
export function useContentReady(): boolean {
  return useContext(ContentStatusContext);
}
