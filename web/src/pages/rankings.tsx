/**
 * Rankings da comunidade (#38) — análise técnica, remix e mashup.
 *
 * Cada tipo é um ranking próprio: o filtro é do servidor
 * (`GET /api/rankings/<kind>`), então nada se mistura na tela. O top vem
 * ordenado por média, depois quantidade de avaliações, com desempate
 * determinístico no servidor — a página só ordena o que recebeu.
 *
 * Regras que a tela NÃO tenta adivinhar (vêm do servidor):
 *  - autoavaliação é recusada (`isMine` desabilita as estrelas);
 *  - média com menos de 3 avaliações sai marcada como "poucas avaliações"
 *    (`hasConsensus === false`);
 *  - conteúdo moderado/oculto não aparece.
 */
import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { BestReactionNotice } from '../components/BestReactionNotice.js';
import { PageLoader } from '../components/PageLoader.js';
import { useSession } from '../components/SessionBox.js';
import { api } from '../lib/api.js';
import { visitorId } from '../lib/storage.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import type { CommunityRankingEntry, CommunityRankingKind } from '../types/domain.js';

const KINDS: readonly CommunityRankingKind[] = ['technical_analysis', 'remix', 'mashup', 'reaction', 'music_video'];
const STARS: readonly number[] = [1, 2, 3, 4, 5];

function readRankingDeepLink(): { readonly kind: CommunityRankingKind; readonly id: string | null; readonly song: string | null } {
  const params = new URLSearchParams(typeof window === "undefined" ? undefined : window.location.search);
  const requestedKind = params.get('kind');
  const kind = KINDS.find((item) => item === requestedKind) ?? 'technical_analysis';
  const id = params.get('id')?.trim() || null;
  const song = params.get('song')?.trim() || null;
  return {
    kind,
    id,
    song,
  };
}

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly entries: readonly CommunityRankingEntry[] }
  | { readonly kind: 'error'; readonly message: string };

function kindLabel(kind: CommunityRankingKind, lang: Lang): string {
  return t(`rankings.kind.${kind}`, lang);
}

function Stars({
  entry,
  lang,
  onRate,
}: {
  readonly entry: CommunityRankingEntry;
  readonly lang: Lang;
  readonly onRate: (entry: CommunityRankingEntry, stars: number) => void;
}): ReactElement {
  return (
    <div className="ranking__stars" role="group" aria-label={t('rankings.rate', lang)}>
      {STARS.map((star) => {
        const active = entry.myStars >= star;
        return (
          <button
            key={star}
            type="button"
            className={`ranking__star${active ? ' is-active' : ''}`}
            data-rank-star={star}
            data-rank-id={entry.id}
            aria-label={t('rankings.starLabel', lang).replace('{n}', String(star))}
            aria-pressed={active}
            disabled={entry.isMine}
            onClick={() => onRate(entry, star)}
          >
            ★
          </button>
        );
      })}
      {entry.isMine ? <span className="ranking__own">{t('rankings.own', lang)}</span> : null}
    </div>
  );
}

export function RankingsPage(): ReactElement {
  const lang = useLang();
  const { user } = useSession();
  const [deepLink] = useState(readRankingDeepLink);
  const [kind, setKind] = useState<CommunityRankingKind>(deepLink.kind);
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [aviso, setAviso] = useState<string | null>(null);
  const [recarregar, setRecarregar] = useState(0);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });

    void (async () => {
      const resultado = await api.rankings(
        kind,
        {
          visitorId: visitorId(),
          limit: 10,
          ...(deepLink.song === null ? {} : { song: deepLink.song }),
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (!resultado.ok) {
        setState({ kind: 'error', message: t('rankings.error', lang) });
        return;
      }

      const entries = [...resultado.value.top];
      if (deepLink.kind === kind && deepLink.id !== null && !entries.some((entry) => entry.id === deepLink.id)) {
        const detalhe = await api.rankingContent(deepLink.id, visitorId(), controller.signal);
        if (controller.signal.aborted) return;
        if (!detalhe.ok) {
          setState({ kind: 'error', message: t('rankings.error', lang) });
          return;
        }
        const entry = detalhe.value.entry;
        const matchesSong = deepLink.song === null || entry.songs.some((song) => song.key === deepLink.song);
        if (entry.kind === kind && matchesSong) entries.push(entry);
      }

      setState({ kind: 'ready', entries });
    })();

    return () => controller.abort();
  }, [kind, recarregar, lang, deepLink]);

  async function avaliar(entry: CommunityRankingEntry, stars: number): Promise<void> {
    setAviso(null);
    const resultado = await api.rateRanking({ id: entry.id, stars, visitorId: visitorId() });
    if (!resultado.ok) {
      setAviso(resultado.error.message);
      return;
    }
    setRecarregar((valor) => valor + 1);
  }

  async function enviar(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const url = String(form.get('url') ?? '').trim();
    if (url === '') return;
    setEnviando(true);
    setAviso(null);

    // So a URL: o servidor busca o video, valida pelo titulo e decide.
    const resultado = await api.submitRankingByUrl({ kind, url });
    setEnviando(false);

    if (!resultado.ok) {
      setAviso(resultado.error.status === 401 ? t('rankings.loginToSubmit', lang) : resultado.error.message);
      return;
    }
    const { video } = resultado.value;
    const views = typeof video.views === 'number'
      ? ` (${new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(video.views)} ${lang === 'pt' ? 'visualizações' : 'views'})`
      : '';
    event.currentTarget.reset();
    setAviso(`${t('rankings.added', lang)} ${video.title} — ${video.channel}${views}`);
    setRecarregar((valor) => valor + 1);
  }

  return (
    <article className="rankings-page">
      <h1>{t('rankings.title', lang)}</h1>
      <p className="lead">{t('rankings.lead', lang)}</p>

      <nav className="rankings__tabs" aria-label={t('rankings.title', lang)}>
        {KINDS.map((item) => (
          <button
            key={item}
            type="button"
            data-rank-kind={item}
            aria-pressed={item === kind}
            onClick={() => {
              setKind(item);
              setAviso(null);
            }}
          >
            {kindLabel(item, lang)}
          </button>
        ))}
      </nav>

      {kind === 'reaction' ? <BestReactionNotice /> : null}

      {state.kind === 'loading' ? <PageLoader /> : null}
      {state.kind === 'error' ? <p className="empty">{state.message}</p> : null}

      {state.kind === 'ready' ? (
        state.entries.length === 0 ? (
          <p className="empty" data-rank-empty>
            {t('rankings.empty', lang)}
          </p>
        ) : (
          <ol className="rankings" data-rank-list data-rank-kind={kind}>
            {state.entries.map((entry, index) => {
              const highlighted = deepLink.kind === kind && entry.id === deepLink.id;
              return (
                <li
                  key={entry.id}
                  className={`ranking${highlighted ? ' is-highlighted' : ''}`}
                  data-rank-id={entry.id}
                  data-rank-highlight={highlighted ? 'true' : undefined}
                >
                  <span className="ranking__pos">{String(index + 1).padStart(2, '0')}</span>
                  <div className="ranking__body">
                    <a className="ranking__title" href={entry.url} rel="noopener noreferrer external" target="_blank">
                      {entry.title}
                    </a>
                    <p className="ranking__meta">
                      <span>{entry.author}</span>
                      <span data-rank-average>{entry.average.toFixed(1)}</span>
                      <span data-rank-reviews>
                        {entry.reviews} {t('rankings.reviews', lang)}
                      </span>
                      {entry.hasConsensus ? null : (
                        <span className="ranking__badge" data-rank-few>
                          {t('rankings.fewReviews', lang)}
                        </span>
                      )}
                    </p>
                  </div>
                  <Stars entry={entry} lang={lang} onRate={(alvo, stars) => void avaliar(alvo, stars)} />
                </li>
              );
            })}
          </ol>
        )
      ) : null}

      {aviso === null ? null : (
        <p className="ranking__aviso" role="status" data-rank-aviso>
          {aviso}
        </p>
      )}

      <details className="ranking__submit" data-rank-submit>
        <summary>{t('rankings.submit', lang)}</summary>
        {user ? (
          <form onSubmit={(event) => void enviar(event)}>
            <label className="ranking__field">
              <span>{t('rankings.formUrl', lang)}</span>
              <input name="url" type="url" required placeholder="https://www.youtube.com/watch?v=..." />
            </label>
            <button type="submit" disabled={enviando}>
              {enviando ? t('rankings.sending', lang) : t('rankings.send', lang)}
            </button>
          </form>
        ) : (
          <p className="ranking__note">
            {t('rankings.loginToSubmit', lang)}{' '}
            <a href="/account/">{lang === 'pt' ? 'Entrar na conta' : 'Sign in'}</a>
          </p>
        )}
        <p className="ranking__note">{t('rankings.submitNote', lang)}</p>
      </details>
    </article>
  );
}
