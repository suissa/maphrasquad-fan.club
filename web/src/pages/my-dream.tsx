/**
 * Página dedicada "MY DREAM" de cada usuário (`/profile/<nick>/my-dream/`).
 *
 * Exibe o roteiro cinematográfico, o elenco dos sonhos (feat principal + bônus)
 * e o vídeo de referência (embed preguiçoso em youtube-nocookie.com). O dono do
 * perfil pode editar ou remover o próprio sonho ali mesmo.
 */
import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { PageLoader } from '../components/PageLoader.js';
import { useSession } from '../components/SessionBox.js';
import { api } from '../lib/api.js';
import { t, useLang } from '../lib/i18n.js';
import { useRouter } from '../lib/router.js';
import type { ProfileDream, ProfileDreamPayload } from '../types/domain.js';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ok'; readonly data: ProfileDreamPayload }
  | { readonly kind: 'error'; readonly message: string };

interface DraftState {
  headline: string;
  story: string;
  dreamFeatText: string;
  bonusFeatText: string;
  referenceUrl: string;
  referenceTitle: string;
}

function toDraft(dream: ProfileDream | null): DraftState {
  return {
    headline: dream?.headline ?? '',
    story: dream?.story ?? '',
    dreamFeatText: dream?.dreamFeat.join('\n') ?? '',
    bonusFeatText: dream?.bonusFeat.join('\n') ?? '',
    referenceUrl: dream?.referenceUrl ?? '',
    referenceTitle: dream?.referenceTitle ?? '',
  };
}

function splitLines(text: string): string[] {
  return text
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

/** Detecta parágrafos que representam um ato/cena para destaque visual. */
function isBeatParagraph(paragraph: string): boolean {
  return /^(Ato|Cena|Act|Scene)\b/i.test(paragraph.trim());
}

/** Rota `/my-dream/`: leva o usuário logado ao próprio `/profile/<nick>/my-dream/`. */
export function MyDreamRedirectPage(): ReactElement {
  const atual = useLang();
  const { user, loading } = useSession();
  const { navigate } = useRouter();

  useEffect(() => {
    if (loading) return;
    if (user?.nick) {
      navigate(`/profile/${encodeURIComponent(user.nick)}/my-dream/`);
    }
  }, [loading, user, navigate]);

  if (loading || (user !== null && user.nick)) return <PageLoader />;

  return (
    <article className="dream-page">
      <section className="dream-empty">
        <p className="dream-hero__eyebrow">{t('dream.eyebrow', atual)}</p>
        <h1 className="dream-hero__title">{t('dream.redirectTitle', atual)}</h1>
        <p className="dream-story__p">{t('dream.redirectBody', atual)}</p>
        <a href="/account/" className="dream-btn">
          {t('dream.redirectLogin', atual)}
        </a>
      </section>
    </article>
  );
}

export function MyDreamPage({ nick }: { readonly nick: string }): ReactElement {
  const atual = useLang();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [editing, setEditing] = useState(false);
  const [playingRef, setPlayingRef] = useState(false);
  const [draft, setDraft] = useState<DraftState>(() => toDraft(null));
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });
    setEditing(false);
    setPlayingRef(false);
    setFeedback(null);
    setErrorMsg(null);

    void api.publicProfileDream(nick, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setState({
          kind: 'error',
          message:
            result.error.status === 404
              ? t('dream.notFound', atual)
              : t('dream.loadError', atual),
        });
        return;
      }
      setDraft(toDraft(result.value.dream));
      setState({ kind: 'ok', data: result.value });
    });

    return () => controller.abort();
  }, [nick, atual]);

  const handleSave = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    if (state.kind !== 'ok') return;
    setSaving(true);
    setFeedback(null);
    setErrorMsg(null);

    const res = await api.saveMyDream({
      headline: draft.headline.trim(),
      story: draft.story.trim(),
      dreamFeat: splitLines(draft.dreamFeatText),
      bonusFeat: splitLines(draft.bonusFeatText),
      referenceUrl: draft.referenceUrl.trim() || null,
      referenceTitle: draft.referenceTitle.trim() || null,
    });
    setSaving(false);

    if (!res.ok) {
      setErrorMsg(res.error.message || t('dream.saveError', atual));
      return;
    }

    setState({ kind: 'ok', data: { ...state.data, dream: res.value.dream } });
    setDraft(toDraft(res.value.dream));
    setPlayingRef(false);
    setEditing(false);
    setFeedback(t('dream.saved', atual));
  };

  const handleDelete = async (): Promise<void> => {
    if (state.kind !== 'ok') return;
    setSaving(true);
    setFeedback(null);
    setErrorMsg(null);

    const res = await api.deleteMyDream();
    setSaving(false);

    if (!res.ok) {
      setErrorMsg(res.error.message || t('dream.deleteError', atual));
      return;
    }

    setState({ kind: 'ok', data: { ...state.data, dream: null } });
    setDraft(toDraft(null));
    setPlayingRef(false);
    setEditing(false);
    setFeedback(t('dream.deleted', atual));
  };

  if (state.kind === 'loading') return <PageLoader />;
  if (state.kind === 'error') {
    return (
      <article className="dream-page">
        <a href={`/profile/${encodeURIComponent(nick)}/`} className="dream-page__back">
          ← {t('dream.backToProfile', atual)} @{nick}
        </a>
        <section className="dream-empty">
          <p data-dream-error>{state.message}</p>
        </section>
      </article>
    );
  }

  const { profile, dream } = state.data;
  const displayName = profile.displayName || `@${profile.nick}`;
  const paragraphs = dream
    ? dream.story
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
    : [];

  return (
    <article className="dream-page" data-dream-page={profile.nick}>
      <a href={`/profile/${encodeURIComponent(profile.nick)}/`} className="dream-page__back">
        ← {t('dream.backToProfile', atual)} @{profile.nick}
      </a>

      {dream === null ? (
        <section className="dream-empty" data-dream-empty>
          <p className="dream-hero__eyebrow">{t('dream.eyebrow', atual)}</p>
          <h1 className="dream-hero__title">
            {profile.owner ? t('dream.ownerEmptyTitle', atual) : `${displayName} — ${t('dream.emptyTitle', atual)}`}
          </h1>
          <p className="dream-story__p">
            {profile.owner ? t('dream.ownerEmptyBody', atual) : t('dream.emptyBody', atual)}
          </p>
          {profile.owner ? (
            <button type="button" className="dream-btn" onClick={() => setEditing((v) => !v)}>
              {editing ? t('dream.cancel', atual) : t('dream.writeBtn', atual)}
            </button>
          ) : null}
        </section>
      ) : (
        <>
          <header className="dream-hero">
            <div className="dream-hero__top">
              <p className="dream-hero__eyebrow">{t('dream.eyebrow', atual)}</p>
              <p className="dream-hero__author">
                {displayName} <span className="meta">@{profile.nick}</span>
              </p>
            </div>
            <h1 className="dream-hero__title" data-dream-headline>
              {dream.headline}
            </h1>
            {profile.owner ? (
              <div className="dream-hero__actions">
                <button type="button" className="dream-btn" onClick={() => setEditing((v) => !v)}>
                  {editing ? t('dream.cancel', atual) : t('dream.editBtn', atual)}
                </button>
              </div>
            ) : null}
          </header>

          {dream.dreamFeat.length === 0 && dream.bonusFeat.length === 0 ? null : (
            <section className="dream-section" aria-label={t('dream.lineupTitle', atual)}>
              <h2 className="dream-section__title">{t('dream.lineupTitle', atual)}</h2>
              {dream.dreamFeat.length === 0 ? null : (
                <ul className="dream-cast" data-dream-cast>
                  {dream.dreamFeat.map((artist, idx) => (
                    <li key={artist} className="dream-cast__item">
                      <span className="dream-cast__index">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="dream-cast__name">{artist}</span>
                    </li>
                  ))}
                </ul>
              )}
              {dream.bonusFeat.length === 0 ? null : (
                <ul className="dream-cast--bonus" data-dream-bonus>
                  {dream.bonusFeat.map((artist) => (
                    <li key={artist} className="dream-bonus-pill">
                      <span className="dream-bonus-pill__tag">{t('dream.bonusTag', atual)}</span>
                      <span>{artist}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          <section className="dream-section" aria-label={t('dream.storyTitle', atual)}>
            <h2 className="dream-section__title">{t('dream.storyTitle', atual)}</h2>
            <div className="dream-story" data-dream-story>
              {paragraphs.map((paragraph, idx) =>
                isBeatParagraph(paragraph) ? (
                  <p key={idx} className="dream-story__beat">
                    {paragraph}
                  </p>
                ) : (
                  <p key={idx} className="dream-story__p">
                    {paragraph}
                  </p>
                ),
              )}
            </div>
          </section>

          {dream.referenceUrl === null || dream.referenceVideoId === null ? null : (
            <section className="dream-section" aria-label={t('dream.refTitle', atual)}>
              <h2 className="dream-section__title">{t('dream.refTitle', atual)}</h2>
              <div className="dream-ref" data-dream-ref={dream.referenceVideoId}>
                <div className="dream-ref__media">
                  {playingRef ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(dream.referenceVideoId)}?autoplay=1&rel=0`}
                      title={dream.referenceTitle ?? t('dream.refTitle', atual)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <img
                        src={`https://i.ytimg.com/vi/${encodeURIComponent(dream.referenceVideoId)}/hqdefault.jpg`}
                        alt={dream.referenceTitle ?? t('dream.refTitle', atual)}
                        loading="lazy"
                      />
                      <button
                        type="button"
                        className="dream-ref__play"
                        onClick={() => setPlayingRef(true)}
                        aria-label={t('dream.playRef', atual)}
                      >
                        <span className="dream-ref__play-badge">▶ {t('dream.playRef', atual)}</span>
                      </button>
                    </>
                  )}
                </div>
                <div className="dream-ref__meta">
                  <p className="dream-ref__title">{dream.referenceTitle ?? dream.referenceUrl}</p>
                  <div className="dream-ref__links">
                    <a href={dream.referenceUrl} target="_blank" rel="noopener noreferrer">
                      {t('dream.openYouTube', atual)}
                    </a>
                    <a href="/music-videos/">{t('nav.musicVideos', atual)}</a>
                  </div>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {feedback === null ? null : <p className="dream-msg">{feedback}</p>}
      {errorMsg === null ? null : <p className="dream-msg dream-msg--err">{errorMsg}</p>}

      {profile.owner && editing ? (
        <form className="dream-editor" onSubmit={(e) => void handleSave(e)} data-dream-editor>
          <h2 className="dream-section__title">{t('dream.editorTitle', atual)}</h2>

          <div className="dream-editor__field">
            <label htmlFor="dream-headline">{t('dream.fieldHeadline', atual)}</label>
            <input
              id="dream-headline"
              type="text"
              maxLength={160}
              required
              value={draft.headline}
              onChange={(e) => setDraft((prev) => ({ ...prev, headline: e.target.value }))}
            />
          </div>

          <div className="dream-editor__field">
            <label htmlFor="dream-story">{t('dream.fieldStory', atual)}</label>
            <textarea
              id="dream-story"
              maxLength={4000}
              required
              value={draft.story}
              onChange={(e) => setDraft((prev) => ({ ...prev, story: e.target.value }))}
            />
          </div>

          <div className="dream-editor__row">
            <div className="dream-editor__field">
              <label htmlFor="dream-feat">{t('dream.fieldFeat', atual)}</label>
              <textarea
                id="dream-feat"
                rows={4}
                style={{ minHeight: '100px' }}
                value={draft.dreamFeatText}
                onChange={(e) => setDraft((prev) => ({ ...prev, dreamFeatText: e.target.value }))}
              />
            </div>

            <div className="dream-editor__field">
              <label htmlFor="dream-bonus">{t('dream.fieldBonus', atual)}</label>
              <textarea
                id="dream-bonus"
                rows={4}
                style={{ minHeight: '100px' }}
                value={draft.bonusFeatText}
                onChange={(e) => setDraft((prev) => ({ ...prev, bonusFeatText: e.target.value }))}
              />
            </div>
          </div>

          <div className="dream-editor__row">
            <div className="dream-editor__field">
              <label htmlFor="dream-ref-url">{t('dream.fieldRefUrl', atual)}</label>
              <input
                id="dream-ref-url"
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={draft.referenceUrl}
                onChange={(e) => setDraft((prev) => ({ ...prev, referenceUrl: e.target.value }))}
              />
            </div>

            <div className="dream-editor__field">
              <label htmlFor="dream-ref-title">{t('dream.fieldRefTitle', atual)}</label>
              <input
                id="dream-ref-title"
                type="text"
                maxLength={180}
                value={draft.referenceTitle}
                onChange={(e) => setDraft((prev) => ({ ...prev, referenceTitle: e.target.value }))}
              />
            </div>
          </div>

          <div className="dream-editor__actions">
            <button type="submit" className="dream-btn" disabled={saving}>
              {saving ? t('dream.saving', atual) : t('dream.saveBtn', atual)}
            </button>
            <button
              type="button"
              className="dream-btn dream-btn--ghost"
              disabled={saving}
              onClick={() => setEditing(false)}
            >
              {t('dream.cancel', atual)}
            </button>
            {dream === null ? null : (
              <button
                type="button"
                className="dream-btn dream-btn--ghost"
                disabled={saving}
                onClick={() => void handleDelete()}
              >
                {t('dream.deleteBtn', atual)}
              </button>
            )}
          </div>
        </form>
      ) : null}
    </article>
  );
}
