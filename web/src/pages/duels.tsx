/**
 * Pagina "Qual e a melhor para voce?" (`/duels/`).
 *
 * Coluna esquerda: vocalistas de nu metal, metal moderno, sinfonico, metalcore e rock/metal.
 * Coluna direita: SEMPRE a MAPHRA.
 * Usuarios logados registram suas escolhas no servidor e elas aparecem no perfil publico.
 */
import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { PageLoader } from '../components/PageLoader.js';
import { useSession } from '../components/SessionBox.js';
import { api } from '../lib/api.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import type {
  DuelCategory,
  DuelChoice,
  VocalDuelSummary,
  VocalDuelView,
} from '../types/domain.js';
import '../styles/vocal-duels.css';

type FilterValue = 'all' | DuelCategory;

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly summary: VocalDuelSummary; readonly duels: readonly VocalDuelView[] }
  | { readonly kind: 'error'; readonly message: string };

const FILTERS: readonly FilterValue[] = [
  'all',
  'nu-metal',
  'modern-metal',
  'metalcore',
  'symphonic-metal',
  'rock-metal',
];

function categoryLabel(category: FilterValue, lang: Lang): string {
  return t(`duels.filter.${category}`, lang);
}

function formatVotes(count: number, lang: Lang): string {
  return `${new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(count)} ${
    count === 1 ? t('duels.voteOne', lang) : t('duels.voteMany', lang)
  }`;
}

export function DuelsPage(): ReactElement {
  const lang = useLang();
  const { user } = useSession();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [filter, setFilter] = useState<FilterValue>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });
    void api.duels(controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setState({ kind: 'error', message: t('duels.loadError', lang) });
        return;
      }
      setState({
        kind: 'ready',
        summary: result.value.summary,
        duels: result.value.duels,
      });
    });
    return () => controller.abort();
  }, [lang, user?.id]);

  const visibleDuels = useMemo(() => {
    if (state.kind !== 'ready') return [];
    if (filter === 'all') return state.duels;
    return state.duels.filter((duel) => duel.category === filter);
  }, [state, filter]);

  async function handleVote(duel: VocalDuelView, choice: DuelChoice): Promise<void> {
    if (busyId !== null) return;
    if (!user) {
      setStatus(t('duels.loginRequired', lang));
      return;
    }
    setBusyId(duel.id);
    setStatus(null);
    const result = await api.voteDuel({ duelId: duel.id, choice });
    setBusyId(null);
    if (!result.ok) {
      setStatus(result.error.status === 401 ? t('duels.loginRequired', lang) : result.error.message);
      return;
    }
    const { duel: updated, summary } = result.value;
    setState((prev) => {
      if (prev.kind !== 'ready') return prev;
      return {
        kind: 'ready',
        summary,
        duels: prev.duels.map((item) => (item.id === updated.id ? updated : item)),
      };
    });
    const pickedName = choice === 'maphra' ? 'MAPHRA' : duel.rivalName;
    setStatus(t('duels.saved', lang).replace('{name}', pickedName));
  }

  async function handleClear(duel: VocalDuelView): Promise<void> {
    if (!user || busyId !== null) return;
    setBusyId(duel.id);
    setStatus(null);
    const result = await api.clearDuelVote(duel.id);
    setBusyId(null);
    if (!result.ok) {
      setStatus(result.error.message);
      return;
    }
    const { duel: updated, summary } = result.value;
    setState((prev) => {
      if (prev.kind !== 'ready') return prev;
      return {
        kind: 'ready',
        summary,
        duels: prev.duels.map((item) => (item.id === updated.id ? updated : item)),
      };
    });
    setStatus(t('duels.cleared', lang));
  }

  return (
    <article className="duels-page" data-duels-page="">
      <header className="duels-hero">
        <p className="duels-hero__kicker">{t('duels.kicker', lang)}</p>
        <h1>{t('duels.title', lang)}</h1>
        <p className="duels-hero__lead">{t('duels.lead', lang)}</p>

        {state.kind === 'ready' ? (
          <div className="duels-stats">
            <div className="duels-stat">
              <span className="duels-stat__value">{state.summary.totalDuels}</span>
              <span className="duels-stat__label">{t('duels.statMatchups', lang)}</span>
            </div>
            <div className="duels-stat">
              <span className="duels-stat__value">{state.summary.totalVotes}</span>
              <span className="duels-stat__label">{t('duels.statVotes', lang)}</span>
            </div>
            <div className="duels-stat">
              <span className="duels-stat__value">{state.summary.maphraVotes}</span>
              <span className="duels-stat__label">{t('duels.statMaphra', lang)}</span>
            </div>
            <div className="duels-stat">
              <span className="duels-stat__value">
                {state.summary.myVotes}/{state.summary.totalDuels}
              </span>
              <span className="duels-stat__label">{t('duels.statMine', lang)}</span>
            </div>
          </div>
        ) : null}
      </header>

      {!user ? (
        <aside className="duels-banner" role="note">
          <p>{t('duels.guestBanner', lang)}</p>
          <a className="duels-banner__cta" href="/account/">
            {t('duels.signIn', lang)}
          </a>
        </aside>
      ) : (
        <aside className="duels-banner" role="note">
          <p>{t('duels.memberBanner', lang)}</p>
          {user.nick ? (
            <a className="duels-banner__cta" href={`/profile/${encodeURIComponent(user.nick)}/`}>
              {t('duels.viewProfile', lang)}
            </a>
          ) : null}
        </aside>
      )}

      {status !== null ? (
        <p className="duels-status" role="status" data-duels-status="">
          {status}
        </p>
      ) : null}

      <nav className="duels-filters" aria-label={t('duels.filterAria', lang)}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={`duels-filter${filter === item ? ' is-active' : ''}`}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            data-duel-filter={item}
          >
            {categoryLabel(item, lang)}
          </button>
        ))}
      </nav>

      {state.kind === 'loading' ? <PageLoader /> : null}
      {state.kind === 'error' ? <p className="empty">{state.message}</p> : null}

      {state.kind === 'ready' ? (
        <ol className="duels-list" data-duels-list="">
          {visibleDuels.map((duel) => {
            const busy = busyId === duel.id;
            const styleText = lang === 'en' ? duel.styleEn : duel.stylePt;
            const rivalPicked = duel.myChoice === 'rival';
            const maphraPicked = duel.myChoice === 'maphra';
            return (
              <li key={duel.id} className="duel-card" data-duel-id={duel.id}>
                <div className="duel-card__head">
                  <span className="duel-card__num">#{String(duel.order).padStart(2, '0')}</span>
                  <span className="duel-card__badge">{categoryLabel(duel.category, lang)}</span>
                </div>

                <div className="duel-card__arena">
                  <button
                    type="button"
                    className={`duel-option duel-option--rival${rivalPicked ? ' is-picked' : ''}`}
                    aria-pressed={rivalPicked}
                    disabled={busy}
                    onClick={() => void handleVote(duel, 'rival')}
                    data-duel-choice="rival"
                  >
                    <span className="duel-option__name">{duel.rivalName}</span>
                    <span className="duel-option__sub">
                      {duel.band} · {styleText}
                    </span>
                    <span className="duel-option__pct">
                      {duel.rivalPercent}% ({duel.rivalVotes})
                    </span>
                    {rivalPicked ? (
                      <span className="duel-option__picked">✓ {t('duels.yourPick', lang)}</span>
                    ) : null}
                  </button>

                  <span className="duel-vs" aria-hidden="true">
                    VS
                  </span>

                  <button
                    type="button"
                    className={`duel-option duel-option--maphra${maphraPicked ? ' is-picked' : ''}`}
                    aria-pressed={maphraPicked}
                    disabled={busy}
                    onClick={() => void handleVote(duel, 'maphra')}
                    data-duel-choice="maphra"
                  >
                    <span className="duel-option__name">MAPHRA</span>
                    <span className="duel-option__sub">{t('duels.maphraSub', lang)}</span>
                    <span className="duel-option__pct">
                      {duel.maphraPercent}% ({duel.maphraVotes})
                    </span>
                    {maphraPicked ? (
                      <span className="duel-option__picked">✓ {t('duels.yourPick', lang)}</span>
                    ) : null}
                  </button>
                </div>

                <div className="duel-bar" aria-hidden="true">
                  <span className="duel-bar__rival" style={{ width: `${duel.rivalPercent}%` }} />
                  <span className="duel-bar__maphra" style={{ width: `${duel.maphraPercent}%` }} />
                </div>

                <div className="duel-card__foot">
                  <span>{formatVotes(duel.totalVotes, lang)}</span>
                  {duel.myChoice !== null && user ? (
                    <button
                      type="button"
                      className="duel-clear"
                      disabled={busy}
                      onClick={() => void handleClear(duel)}
                    >
                      {t('duels.clearPick', lang)}
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      ) : null}
    </article>
  );
}
