import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { loadGeneratedJson } from '../lib/api.js';
import { t, useLang } from '../lib/i18n.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';
import type { ReactionCompilation } from '../types/domain.js';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly items: readonly ReactionCompilation[] }
  | { readonly kind: 'error'; readonly message: string };

function publishedDate(value: string, locale: string): string {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? '—' : new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(timestamp);
}

export function CompilationsPage(): ReactElement {
  const lang = useLang();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    void loadGeneratedJson<readonly ReactionCompilation[]>('/data/reaction-compilations.json', controller.signal).then(
      (result) => {
        if (controller.signal.aborted) return;
        setState(
          result.ok
            ? { kind: 'ready', items: result.value }
            : { kind: 'error', message: `${t('compilations.error', lang)} ${result.error.message}` },
        );
      },
    );
    return () => controller.abort();
  }, [lang]);

  const filtered = useMemo(() => {
    if (state.kind !== 'ready') return [];
    const needle = query.trim().toLocaleLowerCase();
    if (needle.length === 0) return state.items;
    return state.items.filter((item) =>
      [item.title, item.song, item.band, item.channel].some((value) => value.toLocaleLowerCase().includes(needle)),
    );
  }, [query, state]);

  return (
    <article className="community-page compilations-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">{t('compilations.kicker', lang)}</p>
        <h1>{t('compilations.title', lang)}</h1>
        <p className="lead">{t('compilations.lead', lang)}</p>
      </header>

      <label className="community-page__search">
        <span>{t('compilations.filterLabel', lang)}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder={t('compilations.filterPlaceholder', lang)}
        />
      </label>

      {state.kind === 'loading' ? <PageLoader /> : null}
      {state.kind === 'error' ? <p className="community-page__notice" role="alert">{state.message}</p> : null}
      {state.kind === 'ready' ? (
        <>
          <p className="community-page__count" aria-live="polite">
            <><CountUpNumber value={filtered.length} /> {t('compilations.count', lang).replace('{n}', '').trim()}</>
          </p>
          {filtered.length === 0 ? (
            <p className="empty">{t(query.trim() ? 'compilations.noMatches' : 'compilations.empty', lang)}</p>
          ) : (
            <ul className="community-cards" data-compilations>
              {filtered.map((item, index) => (
                <li className="community-card" key={item.id} data-compilation-id={item.id}>
                  <p className="community-card__eyebrow">
                    {t('compilations.item', lang)} · {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2>{item.song} <span>({item.band})</span></h2>
                  <p className="community-card__description">{item.title}</p>
                  <dl className="community-card__meta">
                    <div><dt>{t('compilations.channel', lang)}</dt><dd>{item.channel}</dd></div>
                    <div><dt>{t('compilations.published', lang)}</dt><dd>{publishedDate(item.publishedAt, lang === 'en' ? 'en-US' : 'pt-BR')}</dd></div>
                  </dl>
                  <a
                    className="community-page__button"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer external"
                    aria-label={`${t('compilations.watch', lang)}: ${item.title}`}
                  >
                    {t('compilations.watch', lang)} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}

      <p className="community-page__attribution">
        {t('compilations.attribution', lang)}{' '}
        <a href="https://www.youtube.com/@stevebollocks" target="_blank" rel="noopener noreferrer external">
          Steve Bollocks
        </a>
        . {t('compilations.hosted', lang)}
      </p>
    </article>
  );
}
