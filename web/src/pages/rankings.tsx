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
 *  - somente envios aprovados aparecem publicamente; cada pessoa acompanha os próprios pendentes.
 */
import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { visitorId } from '../lib/storage.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import type { CommunityRankingEntry, CommunityRankingKind, Song } from '../types/domain.js';
import { useSession } from '../components/SessionBox.js';

const KINDS: readonly CommunityRankingKind[] = ['technical_analysis', 'remix', 'mashup'];
const STARS: readonly number[] = [1, 2, 3, 4, 5];

type LoadState =
  | { readonly kind: 'loading' }
  | {
      readonly kind: 'ready';
      readonly entries: readonly CommunityRankingEntry[];
      readonly page: { readonly total: number; readonly offset: number; readonly limit: number; readonly hasMore: boolean };
    }
  | { readonly kind: 'error'; readonly message: string };

function kindLabel(kind: CommunityRankingKind, lang: Lang): string {
  return t(`rankings.kind.${kind}`, lang);
}

function youtubeThumbnail(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') {
      id = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
      id =
        parsed.searchParams.get('v') ??
        parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ??
        null;
    }
    return id !== null && /^[\w-]{11}$/.test(id) ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

function songLabel(song: Song): string {
  return `${song.artist} — ${song.song || song.title}`;
}

function RankingThumbnail({
  entry,
  song,
}: {
  readonly entry: CommunityRankingEntry;
  readonly song: Song | undefined;
}): ReactElement {
  const videoImage = youtubeThumbnail(entry.url);
  const [imageIndex, setImageIndex] = useState(0);
  const images = [
    ...new Set(
      [entry.presentationImage, videoImage, song?.thumb, song?.thumbFallback].filter(
        (image): image is string => Boolean(image),
      ),
    ),
  ];
  const image = images[imageIndex] ?? null;

  return (
    <span className="ranking__media">
      {image === null ? (
        <span className="ranking__placeholder" aria-hidden="true">
          M
        </span>
      ) : (
        <img
          src={image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            setImageIndex((current) => current + 1);
          }}
        />
      )}
    </span>
  );
}

function Stars({
  entry,
  lang,
  canRate,
  onRate,
}: {
  readonly entry: CommunityRankingEntry;
  readonly lang: Lang;
  readonly canRate: boolean;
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
            disabled={entry.isMine || !canRate}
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

export function RankingsPage({ songs }: { readonly songs: readonly Song[] }): ReactElement {
  const lang = useLang();
  const session = useSession();
  const [kind, setKind] = useState<CommunityRankingKind>('technical_analysis');
  const [songFilter, setSongFilter] = useState(() => new URLSearchParams(window.location.search).get('song') ?? '');
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '');
  const [offset, setOffset] = useState(0);
  const [submissionSongKeys, setSubmissionSongKeys] = useState<string[]>([]);
  const [editing, setEditing] = useState<CommunityRankingEntry | null>(null);
  const [draft, setDraft] = useState({
    title: '',
    author: '',
    url: '',
    description: '',
    credits: '',
    presentationImage: '',
    categoryDetail: '',
  });
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [myEntries, setMyEntries] = useState<readonly CommunityRankingEntry[]>([]);
  const [myPage, setMyPage] = useState({ total: 0, offset: 0, limit: 10, hasMore: false });
  const [myEntriesError, setMyEntriesError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [recarregar, setRecarregar] = useState(0);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });

    void api
      .rankings(
        kind,
        {
          visitorId: visitorId(),
          ...(songFilter.length > 0 ? { song: songFilter } : {}),
          limit: 10,
          offset,
          ...(query.trim().length > 0 ? { query: query.trim() } : {}),
        },
        controller.signal,
      )
      .then((resultado) => {
      if (controller.signal.aborted) return;
      setState(
        resultado.ok
          ? {
              kind: 'ready',
              entries: resultado.value.top,
              page: resultado.value.page ?? { total: resultado.value.top.length, offset: 0, limit: 10, hasMore: false },
            }
          : { kind: 'error', message: t('rankings.error', lang) },
      );
      });

    return () => controller.abort();
  }, [kind, songFilter, query, offset, recarregar, lang]);

  useEffect(() => {
    const controller = new AbortController();
    void api.myRankings(visitorId(), controller.signal, { limit: 10, offset: myPage.offset }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) {
        setMyEntries(result.value.entries);
        setMyPage(result.value.page ?? { total: result.value.entries.length, offset: 0, limit: 10, hasMore: false });
        setMyEntriesError(null);
      } else {
        setMyEntriesError(t('rankings.myError', lang));
      }
    });
    return () => controller.abort();
  }, [recarregar, lang, myPage.offset]);

  useEffect(() => {
    if (editing === null) return;
    const formDetails = document.querySelector<HTMLDetailsElement>('.ranking__submit');
    if (formDetails === null) return;
    formDetails.open = true;
    formDetails.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [editing]);

  async function avaliar(entry: CommunityRankingEntry, stars: number): Promise<void> {
    setAviso(null);
    const resultado = await api.rateRanking({ id: entry.id, stars });
    if (!resultado.ok) {
      setAviso(resultado.error.message);
      return;
    }
    setRecarregar((valor) => valor + 1);
  }

  async function enviar(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const titulo = String(form.get('title') ?? '').trim();
    const autor = String(form.get('author') ?? '').trim();
    const url = String(form.get('url') ?? '').trim();
    const description = String(form.get('description') ?? '').trim();
    const presentationImage = String(form.get('presentationImage') ?? '').trim();
    const credits = String(form.get('credits') ?? '').trim();
    const detailKey = kind === 'technical_analysis' ? 'software'
      : kind === 'remix' ? 'remixType' : 'transitionStyle';
    const categoryDetail = String(form.get('categoryDetail') ?? '').trim();
    if (kind === 'mashup' && submissionSongKeys.length < 2) {
      setAviso(t('rankings.mashupSongsRequired', lang));
      return;
    }
    setEnviando(true);
    setAviso(null);

    const payload = {
      kind,
      title: titulo,
      author: autor,
      url,
      description,
      credits,
      presentationImage: presentationImage || null,
      songKeys: submissionSongKeys,
      metadata: categoryDetail ? { [detailKey]: categoryDetail } : {},
    };
    const resultado = editing
      ? await api.updateRanking({ id: editing.id, visitorId: visitorId(), ...payload })
      : await api.submitRanking({ ...payload, visitorId: visitorId() });
    setEnviando(false);

    if (!resultado.ok) {
      setAviso(resultado.error.message);
      return;
    }
    formElement.reset();
    setSubmissionSongKeys([]);
    setEditing(null);
    setDraft({ title: '', author: '', url: '', description: '', credits: '', presentationImage: '', categoryDetail: '' });
    setAviso(editing ? t('rankings.updated', lang) : t('rankings.sent', lang));
    setRecarregar((valor) => valor + 1);
  }

  function iniciarEdicao(entry: CommunityRankingEntry): void {
    const detailKey = entry.kind === 'technical_analysis' ? 'software'
      : entry.kind === 'remix' ? 'remixType' : 'transitionStyle';
    setEditing(entry);
    setKind(entry.kind);
    setSubmissionSongKeys([...entry.songKeys]);
    setDraft({
      title: entry.title,
      author: entry.author,
      url: entry.url,
      description: entry.description,
      credits: entry.credits,
      presentationImage: entry.presentationImage ?? '',
      categoryDetail: String(entry.metadata[detailKey] ?? ''),
    });
  }

  async function excluir(entry: CommunityRankingEntry): Promise<void> {
    const result = await api.deleteRanking({ id: entry.id, visitorId: visitorId() });
    if (!result.ok) {
      setAviso(result.error.message);
      return;
    }
    setAviso(t('rankings.deleted', lang));
    setRecarregar((value) => value + 1);
  }

  async function restaurar(entry: CommunityRankingEntry): Promise<void> {
    const result = await api.restoreRanking({ id: entry.id, visitorId: visitorId() });
    if (!result.ok) {
      setAviso(result.error.message);
      return;
    }
    setAviso(t('rankings.restored', lang));
    setRecarregar((value) => value + 1);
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
              setOffset(0);
              setAviso(null);
            }}
          >
            {kindLabel(item, lang)}
          </button>
        ))}
      </nav>

      <section className="rankings__guidance" aria-live="polite">
        <h2>{t('rankings.criteriaTitle', lang)}</h2>
        <p>{t(`rankings.criteria.${kind}`, lang)}</p>
      </section>

      <label className="ranking__filter">
        <span>{t('rankings.filterSong', lang)}</span>
        <select
          data-rank-song-filter
          value={songFilter}
          onChange={(event) => {
            setSongFilter(event.currentTarget.value);
            setOffset(0);
          }}
        >
          <option value="">{t('rankings.allSongs', lang)}</option>
          {songs.map((song) => (
            <option key={song.key} value={song.key}>
              {songLabel(song)}
            </option>
          ))}
        </select>
      </label>
      <label className="ranking__filter">
        <span>{t('rankings.search', lang)}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setOffset(0);
          }}
          placeholder={t('rankings.searchPlaceholder', lang)}
        />
      </label>

      {state.kind === 'loading' ? <p className="empty">{t('rankings.loading', lang)}</p> : null}
      {state.kind === 'error' ? <p className="empty">{state.message}</p> : null}

      {state.kind === 'ready' ? (
        state.entries.length === 0 ? (
          <p className="empty" data-rank-empty>
            {t('rankings.empty', lang)}
          </p>
        ) : (
          <ol className="rankings" data-rank-list data-rank-kind={kind}>
            {state.entries.map((entry, index) => {
              const relatedSong = songs.find((candidate) => candidate.key === entry.songKey);
              return (
                <li key={entry.id} className="ranking" data-rank-id={entry.id} data-rank-song={entry.songKey ?? ''}>
                  <span className="ranking__pos">{String(state.page.offset + index + 1).padStart(2, '0')}</span>
                  <a
                    className="ranking__thumbnail-link"
                    href={entry.url}
                    rel="noopener noreferrer external"
                    target="_blank"
                    aria-label={`${t('rankings.watch', lang)}: ${entry.title}`}
                  >
                    <RankingThumbnail entry={entry} song={relatedSong} />
                  </a>
                  <div className="ranking__body">
                    <a className="ranking__title" href={entry.url} rel="noopener noreferrer external" target="_blank">
                      {entry.title}
                    </a>
                    <p className="ranking__meta">
                      <span>{t('rankings.by', lang)} {entry.author}</span>
                      <span className="ranking__score" data-rank-average aria-label={t('rankings.average', lang)}>
                        ★ {entry.average.toFixed(1)}
                      </span>
                      <span data-rank-reviews>
                        {entry.reviews} {t('rankings.reviews', lang)}
                      </span>
                      {entry.hasConsensus ? null : (
                        <span className="ranking__badge" data-rank-few>
                          {t('rankings.fewReviews', lang)}
                        </span>
                      )}
                    </p>
                    <p className="ranking__description">{entry.description}</p>
                    {entry.songKeys.length > 0 ? (
                      <p className="ranking__songs">
                        {entry.songKeys.map((key) => {
                          const related = songs.find((candidate) => candidate.key === key);
                          return (
                            <a className="ranking__song" href={`/covers/${key}/`} key={key}>
                              {t('rankings.relatedSong', lang)}: {related ? songLabel(related) : key}
                            </a>
                          );
                        })}
                      </p>
                    ) : null}
                  </div>
                  <div className="ranking__actions">
                    <a className="ranking__watch" href={entry.url} rel="noopener noreferrer external" target="_blank">
                      {t('rankings.watch', lang)}
                    </a>
                    <Stars
                      entry={entry}
                      lang={lang}
                      canRate={!session.loading && session.user !== null}
                      onRate={(alvo, stars) => void avaliar(alvo, stars)}
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        )
      ) : null}
      {state.kind === 'ready' && state.page.total > 0 ? (
        <nav className="ranking__pagination" aria-label={t('rankings.pagination', lang)}>
          <button type="button" disabled={state.page.offset === 0} onClick={() => setOffset(Math.max(0, offset - state.page.limit))}>
            {t('rankings.previous', lang)}
          </button>
          <span>
            {state.page.offset + 1}–{Math.min(state.page.offset + state.entries.length, state.page.total)} / {state.page.total}
          </span>
          <button type="button" disabled={!state.page.hasMore} onClick={() => setOffset(offset + state.page.limit)}>
            {t('rankings.next', lang)}
          </button>
        </nav>
      ) : null}

      {aviso === null ? null : (
        <p className="ranking__aviso" role="status" data-rank-aviso>
          {aviso}
        </p>
      )}
      {session.loading ? null : session.user === null ? (
        <p className="ranking__note">
          {t('rankings.loginToRate', lang)} <a href="/app/conta/">{t('rankings.login', lang)}</a>
        </p>
      ) : null}

      <details className="ranking__submit">
        <summary>{editing ? t('rankings.editing', lang) : t('rankings.submit', lang)}</summary>
        <form onSubmit={(event) => void enviar(event)}>
          <label className="ranking__field">
            <span>{t('rankings.formTitle', lang)}</span>
            <input name="title" type="text" required minLength={3} maxLength={120} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{t('rankings.formAuthor', lang)}</span>
            <input name="author" type="text" required maxLength={80} value={draft.author} onChange={(event) => setDraft({ ...draft, author: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{t('rankings.formUrl', lang)}</span>
            <input name="url" type="url" required placeholder="https://www.youtube.com/watch?v=..." value={draft.url} onChange={(event) => setDraft({ ...draft, url: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{t('rankings.formDescription', lang)}</span>
            <textarea name="description" required minLength={20} maxLength={1000} rows={4} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{t('rankings.formCredits', lang)}</span>
            <input name="credits" type="text" maxLength={500} value={draft.credits} onChange={(event) => setDraft({ ...draft, credits: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{t('rankings.formImage', lang)}</span>
            <input name="presentationImage" type="url" maxLength={600} placeholder="https://..." value={draft.presentationImage} onChange={(event) => setDraft({ ...draft, presentationImage: event.currentTarget.value })} />
          </label>
          <label className="ranking__field">
            <span>{kind === 'mashup' ? t('rankings.formSongs', lang) : t('rankings.formSong', lang)}</span>
            <select
              name="songKeys"
              multiple
              size={Math.min(6, Math.max(3, songs.length))}
              value={submissionSongKeys}
              onChange={(event) => setSubmissionSongKeys(Array.from(event.currentTarget.selectedOptions, (option) => option.value))}
            >
              {songs.map((song) => (
                <option key={song.key} value={song.key}>
                  {songLabel(song)}
                </option>
              ))}
            </select>
          </label>
          <label className="ranking__field">
            <span>
              {kind === 'technical_analysis'
                ? t('rankings.formSoftware', lang)
                : kind === 'remix'
                  ? t('rankings.formRemixType', lang)
                  : t('rankings.formMashupStyle', lang)}
            </span>
            <input
              name="categoryDetail"
              type="text"
              maxLength={300}
              value={draft.categoryDetail}
              onChange={(event) => setDraft({ ...draft, categoryDetail: event.currentTarget.value })}
            />
          </label>
          <button type="submit" disabled={enviando}>
            {enviando ? t('rankings.sending', lang) : editing ? t('rankings.saveEdit', lang) : t('rankings.send', lang)}
          </button>
          {editing ? <button type="button" onClick={() => { setEditing(null); const details = document.querySelector<HTMLDetailsElement>('.ranking__submit'); if (details) details.open = false; setDraft({ title: '', author: '', url: '', description: '', credits: '', presentationImage: '', categoryDetail: '' }); setSubmissionSongKeys([]); }}>{t('rankings.cancelEdit', lang)}</button> : null}
        </form>
        <p className="ranking__note">{t('rankings.submitNote', lang)}</p>
      </details>

      <section className="ranking__mine" aria-labelledby="rankings-mine-title">
        <h2 id="rankings-mine-title">{t('rankings.mineTitle', lang)}</h2>
        {myEntriesError === null ? null : <p role="status">{myEntriesError}</p>}
        {myEntries.length === 0 && myEntriesError === null ? (
          <p className="ranking__note">{t('rankings.mineEmpty', lang)}</p>
        ) : (
          <ul>
            {myEntries.map((entry) => (
              <li key={entry.id}>
                <a href={entry.url} target="_blank" rel="noopener noreferrer external">
                  {entry.title}
                </a>
                <span className={`ranking__status ranking__status--${entry.reviewStatus}`}>
                  {t(`rankings.status.${entry.reviewStatus}`, lang)}
                </span>
                {entry.deletedAt ? (
                  <button type="button" onClick={() => void restaurar(entry)}>{t('rankings.restore', lang)}</button>
                ) : (
                  <>
                    <button type="button" onClick={() => iniciarEdicao(entry)}>{t('rankings.edit', lang)}</button>
                    <button type="button" onClick={() => void excluir(entry)}>{t('rankings.delete', lang)}</button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
        {myPage.total > 0 ? (
          <nav className="ranking__pagination" aria-label={t('rankings.myPagination', lang)}>
            <button type="button" disabled={myPage.offset === 0} onClick={() => setMyPage((page) => ({ ...page, offset: Math.max(0, page.offset - page.limit) }))}>
              {t('rankings.previous', lang)}
            </button>
            <span>{myPage.offset + 1}–{Math.min(myPage.offset + myEntries.length, myPage.total)} / {myPage.total}</span>
            <button type="button" disabled={!myPage.hasMore} onClick={() => setMyPage((page) => ({ ...page, offset: page.offset + page.limit }))}>
              {t('rankings.next', lang)}
            </button>
          </nav>
        ) : null}
      </section>
    </article>
  );
}
