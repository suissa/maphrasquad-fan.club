/**
 * i18n PT-BR / EN — mesma semantica do app.js antigo (`data-i18n` no HTML,
 * dicionario em memoria, `maphra-lang` no localStorage) + hook `useLang()`
 * para componentes React re-renderizarem ao trocar o idioma e evento
 * `langchange` no `document` para o carrossel 3D.
 */
import { useSyncExternalStore } from 'react';
import { KEYS, readString, writeString } from './storage.js';

export type Lang = 'pt' | 'en';

export type Dict = {
  readonly [key: string]: string;
};

export const PT: Dict = {
  'nav.home': 'Início',
  'nav.covers': 'Covers',
  'nav.gallery': 'Galeria',
  'nav.bio': 'Biografia',
  'nav.vision': 'Minha visão',
  'nav.reactions': 'Reações',
  'nav.analysis': 'Análises',
  'nav.suggestions': 'Sugestões',
  'nav.posts': 'Posts',
  'nav.mcp': 'MCP',
  'nav.blog': 'Blog',
  'nav.forum': 'Fórum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilações',
  'nav.news': 'Novidades / Updates',
  'nav.account': 'Conta',
  'lang.label': 'Alternar idioma',
  'menu.open': 'Abrir menu',
  'menu.close': 'Fechar menu',
  'stats.covers': 'Covers',
  'stats.views': 'Visualizações',
  'stats.reactions': 'Reações',
  'carousel.prev': 'Anterior',
  'carousel.next': 'Próximo',
  'carousel.ctaFallback': 'Ver as reações →',
  'carousel.hint': 'Role o mouse ou deslize para o lado',
  'search.label': 'Busca universal',
  'search.placeholder': 'Buscar covers, reações, análises, posts…',
  'search.empty': 'Nada encontrado para',
  'cover.notFound': 'Cover não encontrado',
  'cover.allCovers': 'Ver todos os covers',
  'cover.favorite': 'Minha favorita',
  'cover.favHintActive': 'Esta é a sua favorita. Salvar outra troca o voto.',
  'cover.favHintInactive': 'Só dá para ter uma favorita por vez.',
  'cover.favError': 'não foi possível salvar a favorita agora',
  'cover.published': 'Publicado em',
  'cover.views': 'views',
  'cover.reactions': 'reações',
  'cover.reactionsHeading': 'Reações',
  'cover.noReactions': 'Sem reações registradas para este cover.',
  'cover.staticPage': 'Abrir a página estática completa',
  'footer.legal': 'arquivo não oficial de fãs.',
  'fav.on': 'favorita agora',
  'fav.off': 'cliques',
  'fav.toastOn': 'Agora esta e a sua favorita.',
  'fav.toastOff': 'Voto transferido.',
  'community.commentPlaceholder': 'Escreva um comentário...',
  'community.commentSend': 'Comentar',
  'community.ratingLabel': 'Sua nota',
  'community.loading': 'Carregando...',
  'community.offline': 'Sem conexão com o servidor — votos salvos neste navegador.',
  'common.retry': 'Tentar de novo',
  'common.error': 'Algo deu errado.',
} as const;

export const EN: Dict = {
  'nav.home': 'Home',
  'nav.covers': 'Covers',
  'nav.gallery': 'Gallery',
  'nav.bio': 'Biography',
  'nav.vision': 'My Vision',
  'nav.reactions': 'Reactions',
  'nav.analysis': 'Analyses',
  'nav.suggestions': 'Suggestions',
  'nav.posts': 'Posts',
  'nav.mcp': 'MCP',
  'nav.blog': 'Blog',
  'nav.forum': 'Forum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilations',
  'nav.news': 'Updates',
  'nav.account': 'Account',
  'lang.label': 'Switch language',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'stats.covers': 'Covers',
  'stats.views': 'Views',
  'stats.reactions': 'Reactions',
  'carousel.prev': 'Previous',
  'carousel.next': 'Next',
  'carousel.ctaFallback': 'See reactions →',
  'carousel.hint': 'Scroll or swipe sideways',
  'search.label': 'Universal search',
  'search.placeholder': 'Search covers, reactions, analyses, posts…',
  'search.empty': 'Nothing found for',
  'cover.notFound': 'Cover not found',
  'cover.allCovers': 'See all covers',
  'cover.favorite': 'My favorite',
  'cover.favHintActive': 'This is your favorite. Saving another moves your vote.',
  'cover.favHintInactive': 'You can only have one favorite at a time.',
  'cover.favError': 'could not save your favorite right now',
  'cover.published': 'Published on',
  'cover.views': 'views',
  'cover.reactions': 'reactions',
  'cover.reactionsHeading': 'Reactions',
  'cover.noReactions': 'No reactions recorded for this cover.',
  'cover.staticPage': 'Open full static page',
  'footer.legal': 'unofficial fan archive.',
  'fav.on': 'your favorite now',
  'fav.off': 'clicks',
  'fav.toastOn': 'This is now your favorite.',
  'fav.toastOff': 'Vote moved.',
  'community.commentPlaceholder': 'Write a comment...',
  'community.commentSend': 'Comment',
  'community.ratingLabel': 'Your rating',
  'community.loading': 'Loading...',
  'community.offline': 'No server connection — votes saved in this browser.',
  'common.retry': 'Try again',
  'common.error': 'Something went wrong.',
} as const;

const DICTS: Readonly<Record<Lang, Dict>> = { pt: PT, en: EN };

const listeners = new Set<() => void>();

function detectLang(): Lang {
  const stored = readString(KEYS.lang);
  if (stored === 'pt' || stored === 'en') return stored;
  const fromHtml = typeof document !== 'undefined' ? document.documentElement.lang : 'pt-BR';
  return fromHtml.startsWith('en') ? 'en' : 'pt';
}

let current: Lang = detectLang();
if (typeof document !== 'undefined') {
  document.documentElement.lang = current === 'en' ? 'en' : 'pt-BR';
}

export function lang(): Lang {
  return current;
}

export function subscribeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Hook React reativo ao idioma atual. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, lang, () => 'pt');
}

/** Traduz uma chave; chave desconhecida devolve o proprio id (nunca texto vazio). */
export function t(key: string, active: Lang = current): string {
  const dict: Dict = DICTS[active];
  const value = dict[key];
  return value === undefined ? key : value;
}

export function setLang(next: Lang): void {
  if (next === current) {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
    }
    return;
  }
  current = next;
  writeString(KEYS.lang, next);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
    applyStatic();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  }
  for (const listener of listeners) listener();
}

/** Aplica `data-i18n` / `data-i18n-placeholder` em toda a pagina. */
export function applyStatic(root: ParentNode = document): void {
  for (const node of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const key = node.dataset['i18n'];
    if (key !== undefined) node.textContent = t(key);
  }
  for (const node of root.querySelectorAll<HTMLElement>('[data-i18n-placeholder]')) {
    const key = node.dataset['i18nPlaceholder'];
    if (key !== undefined) node.setAttribute('placeholder', t(key));
  }
}

/** Formata numero no idioma ativo (pt-BR usa ponto de milhar e virgula decimal). */
export function formatNumber(value: number, active: Lang = current): string {
  return value.toLocaleString(active === 'en' ? 'en-US' : 'pt-BR');
}
