import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import { visitorId } from '../lib/storage.js';
import type { Challenge, ChallengeEntry } from '../types/domain.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly challenges: readonly Challenge[] }
  | { readonly kind: 'error'; readonly message: string };

type SessionState = 'checking' | 'guest' | 'signed-in' | 'error';

const STARS = [1, 2, 3, 4, 5] as const;

function dateLabel(value: string | null, lang: Lang): string | null {
  if (value === null) return null;
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) return null;
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', { dateStyle: 'medium' }).format(timestamp);
}

function challengeOrder(challenge: Challenge): number {
  return { open: 0, judging: 1, closed: 2, draft: 3 }[challenge.status];
}

function ChallengeEntryRow({
  challenge,
  entry,
  lang,
  onVote,
  busy,
}: {
  readonly challenge: Challenge;
  readonly entry: ChallengeEntry;
  readonly lang: Lang;
  readonly onVote: (entry: ChallengeEntry, stars: number) => void;
  readonly busy: boolean;
}): ReactElement {

  const winner = challenge.winnerEntryId === entry.id;

  return (
    <li className="community-entry" data-challenge-entry={entry.id}>
      <div className="community-entry__body">
        <p className="community-entry__title">
          <a href={entry.url} target="_blank" rel="noopener noreferrer external">{entry.title}</a>
          {entry.isMine ? <span className="community-page__badge">{t('challenge.mine', lang)}</span> : null}
          {winner ? <span className="community-page__badge">{t('challenge.winner', lang)}</span> : null}
        </p>
        <p className="community-entry__meta">
          {entry.votes > 0 ? (
            <>
              <CountUpNumber value={entry.average} decimalPlaces={1} /> ★ · <CountUpNumber value={entry.votes} />{' '}
              {t(entry.votes === 1 ? 'challenge.vote.one' : 'challenge.vote.many', lang)}
            </>
          ) : (
            t('challenge.noVotes', lang)
          )}
          {entry.status !== 'approved' ? ` · ${t(`challenge.entry.${entry.status}`, lang)}` : ''}
        </p>
      </div>
      {challenge.acceptsVotes && !entry.isMine ? (
        <div className="community-stars" role="group" aria-label={t('challenge.rate', lang)}>
          {STARS.map((star) => (
            <button
              key={star}
              type="button"
              data-challenge-vote={entry.id}
              data-stars={star}
              aria-label={t('challenge.starLabel', lang).replace('{n}', String(star))}
              aria-pressed={entry.myStars >= star}
              disabled={busy}
              onClick={() => onVote(entry, star)}
            >
              ★
            </button>
          ))}
        </div>
      ) : null}
    </li>
  );
}

export function ChallengesPage(): ReactElement {
  const lang = useLang();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [session, setSession] = useState<SessionState>('checking');
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void api.authMe(controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setSession(result.ok ? (result.value.user === null ? 'guest' : 'signed-in') : 'error');
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });
    void api.challenges(controller.signal).then(async (result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setState({ kind: 'error', message: `${t('challenge.loadError', lang)} ${result.error.message}` });
        return;
      }

      const visible = result.value.challenges.filter((challenge) => challenge.status !== 'draft');
      const detailed = await Promise.all(
        visible.map((challenge) => api.challenge(challenge.id, visitorId(), controller.signal)),
      );
      if (controller.signal.aborted) return;
      const failed = detailed.find((item) => !item.ok);
      if (failed !== undefined && !failed.ok) {
        setState({ kind: 'error', message: `${t('challenge.loadError', lang)} ${failed.error.message}` });
        return;
      }
      const challenges = detailed.flatMap((item) => item.ok ? [item.value.challenge] : []);
      challenges.sort((left, right) => challengeOrder(left) - challengeOrder(right));
      setState({ kind: 'ready', challenges });
    });
    return () => controller.abort();
  }, [lang, reload]);

  async function submit(event: FormEvent<HTMLFormElement>, challenge: Challenge): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(challenge.id);
    setNotice(null);
    const result = await api.submitChallengeEntry({
      id: challenge.id,
      title: String(data.get('title') ?? '').trim(),
      url: String(data.get('url') ?? '').trim(),
      rights: data.get('rights') === 'on',
      visitorId: visitorId(),
    });
    setBusy(null);
    if (!result.ok) {
      setNotice(`${t('challenge.submitError', lang)} ${result.error.message}`);
      return;
    }
    form.reset();
    setNotice(t('challenge.submitted', lang));
    setReload((value) => value + 1);
  }

  async function vote(entry: ChallengeEntry, stars: number): Promise<void> {
    setBusy(entry.id);
    setNotice(null);
    const result = await api.voteChallengeEntry({ id: entry.id, stars, visitorId: visitorId() });
    setBusy(null);
    if (!result.ok) {
      setNotice(`${t('challenge.voteError', lang)} ${result.error.message}`);
      return;
    }
    setNotice(t('challenge.voted', lang).replace('{n}', String(stars)));
    setReload((value) => value + 1);
  }

  return (
    <article className="community-page challenges-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">{t('challenge.kicker', lang)}</p>
        <h1>{t('challenge.title', lang)}</h1>
        <p className="lead">{t('challenge.lead', lang)}</p>
      </header>

      {session === 'guest' ? <p className="community-page__notice" data-challenge-guest>{t('challenge.guest', lang)}</p> : null}
      {session === 'signed-in' ? <p className="community-page__notice">{t('challenge.member', lang)}</p> : null}
      {session === 'error' ? <p className="community-page__notice">{t('challenge.sessionError', lang)}</p> : null}

      {notice === null ? null : <p className="community-page__status" role="status">{notice}</p>}
      {state.kind === 'loading' ? <PageLoader /> : null}
      {state.kind === 'error' ? <p className="community-page__notice" role="alert">{state.message}</p> : null}
      {state.kind === 'ready' ? (
        state.challenges.length === 0 ? (
          <p className="empty" data-challenge-empty>{t('challenge.empty', lang)}</p>
        ) : (
          <section className="community-cards" aria-label={t('challenge.title', lang)} data-challenges>
            {state.challenges.map((challenge) => {
              const entries = challenge.entries.filter((entry) => entry.status === 'approved' || entry.isMine);
              const closes = dateLabel(challenge.closesAt, lang);
              const closedByDate = challenge.closesAt !== null && Date.parse(challenge.closesAt) < Date.now();
              const votingMessage = challenge.status === 'closed' || closedByDate
                ? t('challenge.votingClosed', lang)
                : t('challenge.votingUnavailable', lang);
              return (
                <article className="community-card" key={challenge.id} data-challenge-id={challenge.id}>
                  <p className="community-card__eyebrow">
                    {t(`challenge.kind.${challenge.kind}`, lang)} · {t(`challenge.status.${challenge.status}`, lang)}
                  </p>
                  <h2>{challenge.title}</h2>
                  <p className="community-card__description">{challenge.brief}</p>
                  {challenge.rules.length > 0 ? <p className="community-card__rules">{t('challenge.rules', lang)} {challenge.rules}</p> : null}
                  {closes !== null ? <p className="community-card__meta">{t('challenge.closes', lang)} {closes}</p> : null}
                  {challenge.acceptsVotes ? null : <p className="community-page__notice">{votingMessage}</p>}

                  <ul className="community-entries">
                    {entries.length === 0 ? <li className="empty">{t('challenge.noEntries', lang)}</li> : null}
                    {entries.map((entry) => (
                      <ChallengeEntryRow
                        key={entry.id}
                        challenge={challenge}
                        entry={entry}
                        lang={lang}
                        onVote={(selected, stars) => void vote(selected, stars)}
                        busy={busy === entry.id}
                      />
                    ))}
                  </ul>

                  {challenge.acceptsEntries ? (
                    <form className="community-form" onSubmit={(event) => void submit(event, challenge)}>
                      <h3>{t('challenge.submitTitle', lang)}</h3>
                      <label>
                        <span>{t('challenge.formTitle', lang)}</span>
                        <input name="title" type="text" required minLength={2} maxLength={140} />
                      </label>
                      <label>
                        <span>{t('challenge.formUrl', lang)}</span>
                        <input name="url" type="url" required maxLength={300} placeholder="https://…" />
                      </label>
                      <label className="community-form__check">
                        <input name="rights" type="checkbox" required />
                        <span>{t('challenge.rights', lang)}</span>
                      </label>
                      <button type="submit" disabled={busy === challenge.id}>
                        {busy === challenge.id ? t('challenge.sending', lang) : t('challenge.send', lang)}
                      </button>
                    </form>
                  ) : null}
                </article>
              );
            })}
          </section>
        )
      ) : null}
    </article>
  );
}
