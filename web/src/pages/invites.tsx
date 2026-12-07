import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t, useLang } from '../lib/i18n.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';
import { visitorId } from '../lib/storage.js';
import type { Invite, InviteSummary } from '../types/domain.js';

type SessionState = 'loading' | 'guest' | 'signed-in' | 'error';

export function InvitesPage(): ReactElement {
  const lang = useLang();
  const [session, setSession] = useState<SessionState>('loading');
  const [summary, setSummary] = useState<InviteSummary | null>(null);
  const [invite, setInvite] = useState<Invite | null>(null);
  const [claimCode, setClaimCode] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function loadMine(signal?: AbortSignal): Promise<void> {
    const me = await api.authMe(signal);
    if (signal?.aborted) return;
    if (!me.ok) {
      setSession('error');
      setSummary(null);
      return;
    }
    if (me.value.user === null) {
      setSession('guest');
      setSummary(null);
      return;
    }
    setSession('signed-in');
    const result = await api.inviteSummary(signal);
    if (signal?.aborted) return;
    if (!result.ok) {
      setNotice(`${t('invites.summaryError', lang)} ${result.error.message}`);
      setSummary(null);
      return;
    }
    setSummary(result.value.summary);
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadMine(controller.signal);
    const params = new URLSearchParams(window.location.search);
    const code = (params.get('convite') ?? params.get('code') ?? '').trim().toUpperCase();
    if (code.length > 0) {
      setClaimCode(code);
      setNotice(t('invites.prefilled', lang));
    }
    return () => controller.abort();
  }, [lang]);

  async function createInvite(): Promise<void> {
    setBusy(true);
    setNotice(null);
    const result = await api.createInvite();
    setBusy(false);
    if (!result.ok) {
      setNotice(`${t('invites.createError', lang)} ${result.error.message}`);
      setBusy(false);
      return;
    }
    const created = result.value.invite;
    const url = new URL('/app/invites/', window.location.origin);
    url.searchParams.set('convite', created.code);
    setInvite(created);
    setShareUrl(url.toString());
    setNotice(t('invites.created', lang));
    await loadMine();
    setBusy(false);
  }

  async function claim(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setBusy(true);
    setNotice(null);
    const result = await api.claimInvite({ code: claimCode.trim().toUpperCase(), visitorId: visitorId() });
    setBusy(false);
    if (!result.ok) {
      setNotice(`${t('invites.claimError', lang)} ${result.error.message}`);
      return;
    }
    setClaimCode('');
    setNotice(t('invites.claimed', lang));
  }

  async function copyLink(): Promise<void> {
    if (shareUrl.length === 0) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setNotice(t('invites.copied', lang));
    } catch {
      setNotice(t('invites.copyFallback', lang));
    }
  }

  return (
    <article className="community-page invites-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">{t('invites.kicker', lang)}</p>
        <h1>{t('invites.title', lang)}</h1>
        <p className="lead">{t('invites.lead', lang)}</p>
      </header>

      {notice === null ? null : <p className="community-page__status" role="status">{notice}</p>}

      <section className="community-card">
        <h2>{t('invites.claimTitle', lang)}</h2>
        <p className="community-card__description">{t('invites.claimLead', lang)}</p>
        <form className="community-form community-form--inline" onSubmit={(event) => void claim(event)}>
          <label>
            <span>{t('invites.codeLabel', lang)}</span>
            <input
              name="code"
              type="text"
              value={claimCode}
              onChange={(event) => setClaimCode(event.currentTarget.value.toUpperCase())}
              autoComplete="off"
              required
              minLength={4}
              maxLength={16}
            />
          </label>
          <button type="submit" disabled={busy}>{t('invites.claim', lang)}</button>
        </form>
      </section>

      {session === 'loading' ? <PageLoader /> : null}
      {session === 'error' ? (
        <p className="community-page__notice" role="alert">{t('invites.sessionError', lang)}</p>
      ) : null}
      {session === 'guest' ? (
        <section className="community-card community-card--gate">
          <h2>{t('invites.memberTitle', lang)}</h2>
          <p>{t('invites.memberGate', lang)}</p>
          <a className="community-page__button" href="/conta.html">{t('invites.login', lang)}</a>
        </section>
      ) : null}
      {session === 'signed-in' ? (
        <section className="community-card">
          <h2>{t('invites.mineTitle', lang)}</h2>
          {summary === null ? <p className="community-page__notice">{t('invites.summaryUnavailable', lang)}</p> : (
            <dl className="community-summary">
              <div><dt>{t('invites.countInvites', lang)}</dt><dd><CountUpNumber value={summary.invites} /></dd></div>
              <div><dt>{t('invites.countUsers', lang)}</dt><dd><CountUpNumber value={summary.users} /></dd></div>
              <div><dt>{t('invites.pending', lang)}</dt><dd><CountUpNumber value={summary.claims.pending} /></dd></div>
              <div><dt>{t('invites.approved', lang)}</dt><dd><CountUpNumber value={summary.claims.approved} /></dd></div>
              <div><dt>{t('invites.rejected', lang)}</dt><dd><CountUpNumber value={summary.claims.rejected} /></dd></div>
            </dl>
          )}
          <p className="community-card__description">{t('invites.approvalNote', lang)}</p>
          <button type="button" onClick={() => void createInvite()} disabled={busy}>
            {busy ? t('invites.creating', lang) : t('invites.create', lang)}
          </button>
          {invite !== null ? (
            <div className="community-invite" data-own-invite>
              <p>{t('invites.ownCode', lang)}</p>
              <code>{invite.code}</code>
              <p>{t('invites.expires', lang)} {new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', { dateStyle: 'medium' }).format(new Date(invite.expiresAt))}</p>
              <label>
                <span>{t('invites.shareLink', lang)}</span>
                <input type="url" readOnly value={shareUrl} />
              </label>
              <button type="button" onClick={() => void copyLink()}>{t('invites.copy', lang)}</button>
            </div>
          ) : null}
        </section>
      ) : null}
    </article>
  );
}
