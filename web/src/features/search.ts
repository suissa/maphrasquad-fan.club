/**
 * Busca universal do cabecalho — port do universal-search.js antigo.
 *
 * Este modulo guarda apenas a REGRA (indice, filtro, elementos da pagina e
 * posts da comunidade). A interface vive em `components/UniversalSearch.tsx`,
 * que consome `matches`, `localResults`, `dedupe` e `SEARCH_INDEX_PATH` — assim
 * a regra é uma só, sem duplicar entre site gerado e app.
 */
import { norm } from '../lib/escape.js';

/** Índice gerado servido pelo app (mesmo arquivo do site estático). */
export const SEARCH_INDEX_PATH = '/assets/search-index.json';
import type { SearchIndexItem } from '../types/domain.js';

export interface SearchResult extends SearchIndexItem {
  readonly content?: string;
}

export const MAX_RESULTS = 40;

export function matches(item: SearchResult, rawQuery: string, needle: string): boolean {
  const tags = (item.tags ?? []).map(norm);
  const text = norm([item.title, item.description, item.content ?? ''].join(' '));
  if (rawQuery.startsWith('#')) {
    return tags.some((tag) => tag === needle || tag.startsWith(needle));
  }
  return text.includes(needle) || tags.some((tag) => tag.includes(needle));
}

export function localResults(): SearchResult[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-searchable]')).map((node) => {
    const text = node.dataset['searchable'] ?? node.textContent ?? '';
    const tags = (text.match(/#[A-Za-z0-9_-]+/g) ?? []).map((tag) => tag.slice(1));
    const article = node.closest('article');
    const url = article?.id !== undefined && article.id.length > 0 ? `#${article.id}` : location.pathname;
    const heading = node.querySelector('h1,h2,h3');
    return {
      type: 'Nesta página',
      title: heading?.textContent ?? 'Conteúdo',
      description: text.slice(0, 140),
      content: text,
      tags,
      url,
    };
  });
}

export function dedupe(results: readonly SearchResult[]): SearchResult[] {
  const seen = new Set<string>();
  const out: SearchResult[] = [];
  for (const item of results) {
    const key = `${item.url}|${item.title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length >= MAX_RESULTS) break;
  }
  return out;
}
