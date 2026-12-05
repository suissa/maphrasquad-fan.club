/**
 * i18n PT-BR / EN — mesma semantica do app.js antigo (`data-i18n` no HTML,
 * dicionario em memoria, `maphra-lang` no localStorage).
 */
import { KEYS, readString, writeString } from './storage.js';

export type Lang = 'pt' | 'en';

export type Dict = {
  readonly [key: string]: string;
};

export const PT: Dict = {
  'nav.gallery': 'Galeria',
  'nav.bio': 'Biografia',
  'nav.reactions': 'Reações',
  'nav.analysis': 'Análise',
  'nav.blog': 'Blog',
  'nav.forum': 'Fórum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilações',
  'nav.news': 'Novidades / Updates',
  'nav.account': 'Conta',
  'search.placeholder': 'Buscar tudo ou #hashtag...',
  'search.empty': 'Nenhum conteúdo encontrado.',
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
  'nav.gallery': 'Gallery',
  'nav.bio': 'Biography',
  'nav.reactions': 'Reactions',
  'nav.analysis': 'Analysis',
  'nav.blog': 'Blog',
  'nav.forum': 'Forum',
  'nav.rankings': 'Rankings',
  'nav.compilations': 'Compilations',
  'nav.news': 'Updates',
  'nav.account': 'Account',
  'search.placeholder': 'Search everything or #hashtag...',
  'search.empty': 'Nothing found.',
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

let current: Lang = detectLang();

function detectLang(): Lang {
  const stored = readString(KEYS.lang);
  if (stored === 'pt' || stored === 'en') return stored;
  const fromHtml = document.documentElement.lang;
  return fromHtml.startsWith('en') ? 'en' : 'pt';
}

export function lang(): Lang {
  return current;
}

/** Traduz uma chave; chave desconhecida devolve o proprio id (nunca texto vazio). */
export function t(key: string): string {
  const dict: Dict = DICTS[current];
  const value = dict[key];
  return value === undefined ? key : value;
}

export function setLang(next: Lang): void {
  current = next;
  writeString(KEYS.lang, next);
  document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
  applyStatic();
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
export function formatNumber(value: number): string {
  return value.toLocaleString(current === 'en' ? 'en-US' : 'pt-BR');
}
