import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t, useLang, type Lang } from '../lib/i18n.js';
import { visitorId } from '../lib/storage.js';
import type { OfficialLike } from '../types/domain.js';
import { CountUpNumber } from '../components/CountUpNumber.js';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly likes: readonly OfficialLike[] }
  | { readonly kind: 'error'; readonly message: string };

const ACCOUNTS: readonly OfficialLike['account'][] = ['instagram', 'x', 'youtube', 'tiktok'];
const TARGETS: readonly OfficialLike['targetType'][] = ['post', 'comment', 'reaction', 'topic', 'ranking', 'gallery'];
const ACCOUNT_SET = new Set<string>(ACCOUNTS);
const TARGET_SET = new Set<string>(TARGETS);

function isAccount(value: unknown): value is OfficialLike['account'] {
  return typeof value === 'string' && ACCOUNT_SET.has(value);
}

function isTarget(value: unknown): value is OfficialLike['targetType'] {
  return typeof value === 'string' && TARGET_SET.has(value);
}

function dateLabel(value: string, lang: Lang): string {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp)
    ? '—'
    : new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', { dateStyle: 'medium' }).format(timestamp);
}

export function OfficialLikesPage(): ReactElement {
  const lang = useLang();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void api.officialLikes(visitorId(), controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setState(
        result.ok
          ? { kind: 'ready', likes: result.value.likes }
          : { kind: 'error', message: `${t('officialLikes.loadError', lang)} ${result.error.message}` },
      );
    });
    return () => controller.abort();
  }, [lang, reload]);

  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const account = data.get('account');
    const targetType = data.get('targetType');
    if (!isAccount(account) || !isTarget(targetType)) {
      setNotice(t('officialLikes.invalidSelection', lang));
      return;
    }
    setBusy(true);
    setNotice(null);
    const result = await api.submitOfficialLike({
      account,
      targetType,
      targetId: String(data.get('targetId') ?? '').trim(),
      proofUrl: String(data.get('proofUrl') ?? '').trim(),
      visitorId: visitorId(),
    });
    setBusy(false);
    if (!result.ok) {
      setNotice(`${t('officialLikes.submitError', lang)} ${result.error.message}`);
      return;
    }
    form.reset();
    setNotice(t('officialLikes.submitted', lang));
    setReload((value) => value + 1);
  }

  return (
    <article className="community-page official-likes-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">{t('officialLikes.kicker', lang)}</p>
        <h1>{t('officialLikes.title', lang)}</h1>
        <p className="lead">{t('officialLikes.lead', lang)}</p>
      </header>

      <p className="community-page__notice">{t('officialLikes.reviewNote', lang)}</p>
      {notice === null ? null : <p className="community-page__status" role="status">{notice}</p>}

      <section className="community-card">
        <h2>{t('officialLikes.formTitle', lang)}</h2>
        <form className="community-form" onSubmit={(event) => void submit(event)}>
          <label>
            <span>{t('officialLikes.account', lang)}</span>
            <select name="account" required defaultValue="instagram">
              {ACCOUNTS.map((account) => <option key={account} value={account}>{t(`officialLikes.account.${account}`, lang)}</option>)}
            </select>
          </label>
          <label>
            <span>{t('officialLikes.targetType', lang)}</span>
            <select name="targetType" required defaultValue="post">
              {TARGETS.map((target) => <option key={target} value={target}>{t(`officialLikes.target.${target}`, lang)}</option>)}
            </select>
          </label>
          <label>
            <span>{t('officialLikes.targetId', lang)}</span>
            <input name="targetId" type="text" required maxLength={120} />
          </label>
          <label>
            <span>{t('officialLikes.proofUrl', lang)}</span>
            <input name="proofUrl" type="url" required maxLength={400} placeholder="https://" />
          </label>
          <button type="submit" disabled={busy}>{busy ? t('officialLikes.sending', lang) : t('officialLikes.send', lang)}</button>
        </form>
      </section>

      <section className="community-section" aria-labelledby="official-likes-list-heading">
        <h2 id="official-likes-list-heading">{t('officialLikes.mineTitle', lang)}</h2>
        <p className="community-card__description">{t('officialLikes.mineNote', lang)}</p>
        {state.kind === 'loading' ? <p className="empty">{t('officialLikes.loading', lang)}</p> : null}
        {state.kind === 'error' ? <p className="community-page__notice" role="alert">{state.message}</p> : null}
        {state.kind === 'ready' ? (
          state.likes.length === 0 ? (
            <p className="empty" data-official-likes-empty>{t('officialLikes.empty', lang)}</p>
          ) : (
            <ul className="community-entries" data-official-likes>
              {state.likes.map((like) => (
                <li className="community-entry" key={like.id} data-official-like={like.id}>
                  <div className="community-entry__body">
                    <p className="community-entry__title">
                      {t(`officialLikes.account.${like.account}`, lang)} · {t(`officialLikes.target.${like.targetType}`, lang)}
                    </p>
                    <p className="community-entry__meta">
                      <a href={like.proofUrl} target="_blank" rel="noopener noreferrer external">{t('officialLikes.openProof', lang)}</a>
                      {' · '}{t('officialLikes.sentAt', lang)} {dateLabel(like.createdAt, lang)}
                      {like.reviewedAt !== null ? ` · ${t('officialLikes.reviewedAt', lang)} ${dateLabel(like.reviewedAt, lang)}` : ''}
                      {like.status === 'approved' && like.rewardPoints > 0 ? (<> · +<CountUpNumber value={like.rewardPoints} /> {t('officialLikes.points', lang)}</>) : null}
                    </p>
                    {like.note.length > 0 ? <p className="community-entry__meta">{like.note}</p> : null}
                  </div>
                  <span className={`community-page__badge community-page__badge--${like.status}`}>
                    {t(`officialLikes.status.${like.status}`, lang)}
                  </span>
                </li>
              ))}
            </ul>
          )
        ) : null}
      </section>
    </article>
  );
}
