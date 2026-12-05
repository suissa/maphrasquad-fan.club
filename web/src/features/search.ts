/**
 * Busca universal do cabecalho — port do universal-search.js antigo.
 *
 * Combina tres fontes: indice gerado (assets/search-index.json), elementos
 * `[data-searchable]` da pagina atual e posts da comunidade (`/api/search/posts`).
 * A ordem de precedencia e a mesma do original; a resposta da API e descartada
 * se o usuario ja digitou outra coisa (guarda por sequencia).
 */
import { el } from '../lib/dom.js';
import { esc, norm } from '../lib/escape.js';
import { t } from '../lib/i18n.js';
import { api, loadGeneratedJsonOr } from '../lib/api.js';
import type { SearchIndexItem } from '../types/domain.js';

export interface SearchResult extends SearchIndexItem {
  readonly content?: string;
}

const MAX_RESULTS = 40;

function matches(item: SearchResult, rawQuery: string, needle: string): boolean {
  const tags = (item.tags ?? []).map(norm);
  const text = norm([item.title, item.description, item.content ?? ''].join(' '));
  if (rawQuery.startsWith('#')) {
    return tags.some((tag) => tag === needle || tag.startsWith(needle));
  }
  return text.includes(needle) || tags.some((tag) => tag.includes(needle));
}

function localResults(): SearchResult[] {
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

function renderResults(panel: HTMLElement, results: readonly SearchResult[]): void {
  if (results.length === 0) {
    panel.innerHTML = `<p class="universal-search-empty">${esc(t('search.empty'))}</p>`;
    panel.hidden = false;
    return;
  }
  panel.innerHTML = results
    .map((item) => {
      const tags = (item.tags ?? []).map((tag) => `#${esc(tag)}`).join(' ');
      return `<a class="universal-search-result" href="${esc(item.url)}"><small>${esc(item.type)}</small><strong>${esc(item.title)}</strong><span>${esc(item.description)}</span><em>${tags}</em></a>`;
    })
    .join('');
  panel.hidden = false;
}

function dedupe(results: readonly SearchResult[]): SearchResult[] {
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

export async function mountUniversalSearch(): Promise<void> {
  const input = el('#q');
  if (!(input instanceof HTMLInputElement)) return;

  input.removeAttribute('data-filter-for');
  input.placeholder = t('search.placeholder');

  const panel = document.createElement('div');
  panel.className = 'universal-search-results';
  panel.hidden = true;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-live', 'polite');
  input.parentNode?.appendChild(panel);

  const index = await loadGeneratedJsonOr<readonly SearchIndexItem[]>('/assets/search-index.json', []);
  let sequence = 0;

  const run = (): void => {
    const raw = input.value.trim();
    if (raw.length === 0) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }
    const needle = norm(raw.replace(/^#/, ''));
    const current = ++sequence;

    const inline = index.filter((item) => matches(item, raw, needle));
    renderResults(panel, dedupe([...inline, ...localResults()]));

    void api.searchPosts(raw).then((result) => {
      if (current !== sequence || !result.ok) return;
      const extra: SearchResult[] = result.value.posts.map((post) => ({
        type: 'Post da comunidade',
        title: post.title,
        description: post.body.slice(0, 160),
        content: post.body,
        tags: post.tags,
        url: `${post.nick !== null ? `/${encodeURIComponent(post.nick)}` : 'perfil.html'}?post=${encodeURIComponent(post.id)}`,
      }));
      renderResults(panel, dedupe([...inline, ...localResults(), ...extra]));
    });
  };

  input.addEventListener('input', run);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      input.value = '';
      run();
      panel.hidden = true;
    }
    if (event.key === 'Enter') {
      const first = panel.querySelector<HTMLAnchorElement>('a');
      if (first !== null) first.click();
    }
  });
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!input.parentNode?.contains(target)) panel.hidden = true;
  });

  const params = new URLSearchParams(location.search);
  const initial = params.get('q');
  if (location.pathname.endsWith('buscar.html') && initial !== null) {
    input.value = initial;
    run();
  }
}
