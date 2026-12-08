/**
 * `/novidades/` — feed das publicações oficiais em React.
 *
 * Antes era `novidades.html` + `official-updates.js`; o endpoint e o mesmo
 * (`/api/official-updates`), agora consumido pelo cliente tipado do app.
 */
import { useEffect, useState, type ReactElement } from 'react';
import { api, type OfficialUpdate } from '../lib/api.js';
import { datePt } from '../lib/format.js';
import { t, useLang } from '../lib/i18n.js';
import { PageLoader } from '../components/PageLoader.js';

type Estado =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly items: readonly OfficialUpdate[] }
  | { readonly kind: 'error' };

export function OfficialUpdatesPage(): ReactElement {
  const lang = useLang();
  const [estado, setEstado] = useState<Estado>({ kind: 'loading' });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setEstado({ kind: 'loading' });
    void api.officialUpdates(60, controller.signal).then((resultado) => {
      if (controller.signal.aborted) return;
      setEstado(resultado.ok ? { kind: 'ready', items: resultado.value.items } : { kind: 'error' });
    });
    return () => controller.abort();
  }, [tentativa]);

  return (
    <article className="community-page updates-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">MAPHRA SQUAD</p>
        <h1>{t('updates.title', lang)}</h1>
        <p className="lead">{t('updates.lead', lang)}</p>
      </header>

      {estado.kind === 'loading' ? (
        <>
          <p className="community-page__status" role="status" aria-live="polite">{t('updates.loading', lang)}</p>
          <PageLoader />
        </>
      ) : null}

      {estado.kind === 'error' ? (
        <>
          <p className="community-page__notice" role="alert">{t('updates.error', lang)}</p>
          <button className="community-page__button" type="button" onClick={() => setTentativa((n) => n + 1)}>
            {t('updates.retry', lang)}
          </button>
        </>
      ) : null}

      {estado.kind === 'ready' ? (
        estado.items.length === 0 ? (
          <p className="empty">{t('updates.empty', lang)}</p>
        ) : (
          <>
            <p className="community-page__status" aria-live="polite">{t('updates.source', lang)}</p>
            <ul className="updates-feed">
              {estado.items.map((item) => (
                <li key={item.id} className="updates-card">
                  {item.thumbnail !== null ? (
                    <a className="updates-card__thumb" href={item.url} target="_blank" rel="noopener noreferrer">
                      <img src={item.thumbnail} alt="" loading="lazy" />
                    </a>
                  ) : null}
                  <div>
                    <p className="community-card__eyebrow">{datePt(item.published)}</p>
                    <a className="updates-card__title" href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )
      ) : null}
    </article>
  );
}
