/**
 * `/search/` — busca universal em React.
 *
 * Antes era `buscar.html` desenhado por `universal-search.js`; agora a mesma
 * regra (`features/search.ts`) alimenta um componente. O indice continua em
 * `/assets/search-index.json`, entao busca e estatica e funciona offline.
 */
import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { loadGeneratedJsonOr } from '../lib/api.js';
import { norm } from '../lib/escape.js';
import { t, useLang } from '../lib/i18n.js';
import { SEARCH_INDEX_PATH, dedupe, matches, type SearchResult } from '../features/search.js';
import { PageLoader } from '../components/PageLoader.js';

function initialQuery(): string {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get('q') ?? '';
}

export function SearchPage({
  initialIndex,
}: {
  readonly initialIndex?: readonly SearchResult[] | undefined;
} = {}): ReactElement {
  const lang = useLang();
  const [indice, setIndice] = useState<readonly SearchResult[] | null>(initialIndex ?? null);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    // prerender: o indice ja veio do disco
    if (initialIndex !== undefined) return;
    let vivo = true;
    void loadGeneratedJsonOr<readonly SearchResult[]>(SEARCH_INDEX_PATH, []).then((itens) => {
      if (vivo) setIndice(itens);
    });
    return () => {
      vivo = false;
    };
  }, [initialIndex]);

  // mantem a URL compartilhavel (?q=...) sem recarregar a pagina
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (query.trim().length === 0) url.searchParams.delete('q');
    else url.searchParams.set('q', query);
    window.history.replaceState({}, '', `${url.pathname}${url.search}`);
  }, [query]);

  const resultados = useMemo(() => {
    if (indice === null) return [];
    const limpo = query.trim();
    if (limpo.length === 0) return [];
    const needle = norm(limpo.replace(/^#/, ''));
    return dedupe(indice.filter((item) => matches(item, limpo, needle)));
  }, [indice, query]);

  const buscando = query.trim().length > 0;

  /** Indice A-Z dos covers: e o que a pagina antiga mostrava antes da busca. */
  const indiceAz = useMemo(() => {
    if (indice === null) return [];
    const grupos = new Map<string, SearchResult[]>();
    for (const item of indice) {
      if (item.type !== 'Cover') continue;
      const letra = (norm(item.title).charAt(0) || '#').toUpperCase();
      const atual = grupos.get(letra);
      if (atual === undefined) grupos.set(letra, [item]);
      else atual.push(item);
    }
    return [...grupos.entries()]
      .sort(([a], [b]) => a.localeCompare(b, 'pt-BR'))
      .map(([letra, itens]) => [letra, itens.sort((a, b) => norm(a.title).localeCompare(norm(b.title), 'pt-BR'))] as const);
  }, [indice]);

  return (
    <article className="community-page search-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">MAPHRA SQUAD</p>
        <h1>{t('searchPage.title', lang)}</h1>
        <p className="lead">{t('searchPage.lead', lang)}</p>
      </header>

      <label className="community-page__search">
        <span>{t('searchPage.field', lang)}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder={t('searchPage.placeholder', lang)}
          autoComplete="off"
          autoFocus
        />
      </label>

      {indice === null ? <PageLoader /> : null}

      {indice !== null && buscando && resultados.length === 0 ? (
        <p className="empty">{t('searchPage.empty', lang).replace('{q}', query)}</p>
      ) : null}

      {!buscando && indiceAz.length > 0 ? (
        <section className="search-atoz">
          <h2>{t('searchPage.atoz', lang)}</h2>
          <div className="search-atoz__groups">
            {indiceAz.map(([letra, itens]) => (
              <div className="search-atoz__group" key={letra}>
                <h3>{letra}</h3>
                <ul>
                  {itens.map((item) => (
                    <li key={item.url}>
                      <a href={item.url}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {resultados.length > 0 ? (
        <>
          <p className="community-page__count" aria-live="polite">
            {t('searchPage.count', lang).replace('{n}', String(resultados.length))}
          </p>
          <ul className="search-results">
            {resultados.map((item) => (
              <li key={`${item.url}-${item.title}`} className="search-result">
                <p className="search-result__type">{item.type}</p>
                <a className="search-result__title" href={item.url}>{item.title}</a>
                {item.description.length > 0 ? <p className="search-result__text">{item.description}</p> : null}
                {(item.tags ?? []).length > 0 ? (
                  <p className="search-result__tags">
                    {(item.tags ?? []).slice(0, 6).map((tag) => `#${tag}`).join(' ')}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </article>
  );
}
