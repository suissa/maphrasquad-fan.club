/**
 * Entrada 2FA passwordless (WhatsApp -> magic link -> passkey -> alias).
 *
 * Aceita token tanto de `?token=` (gateway) quanto de `#link=` (nativo),
 * guarda apenas o token em memoria e limpa a URL via `history.replaceState`.
 */
import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t, useLang } from '../lib/i18n.js';
import { PageLoader } from '../components/PageLoader.js';
import { useRouter } from '../lib/router.js';
import {
  classifyApiTwoFaError,
  consumeTokenFromLocation,
  extractMagicToken,
  parseCountryCode,
  parsePhoneNumber,
  parseUserAlias,
  PasskeyCeremonyError,
  runPasskeyCeremony,
  type TwoFaErrorCode,
} from '../features/twofa.js';
import type { Country, MagicLinkToken, SessionUser } from '../types/domain.js';

type Step = 'phone' | 'passkey' | 'alias';

function errorTextFor(code: TwoFaErrorCode, fallback: string, activeLang: 'pt' | 'en'): string {
  switch (code) {
    case 'no_token':
      return t('account.err.noToken', activeLang);
    case 'link_expired':
      return t('account.err.linkExpired', activeLang);
    case 'link_used':
      return t('account.err.linkUsed', activeLang);
    case 'link_invalid':
      return t('account.err.linkInvalid', activeLang);
    case 'passkey_cancelled':
      return t('account.err.passkeyCancelled', activeLang);
    case 'passkey_unsupported':
      return t('account.err.passkeyUnsupported', activeLang);
    case 'unknown':
      return fallback;
  }
}

export function AccountPage(): ReactElement {
  const activeLang = useLang();
  const { navigate } = useRouter();

  const [checkingSession, setCheckingSession] = useState(true);
  const [loggedUser, setLoggedUser] = useState<SessionUser | null>(null);
  const [step, setStep] = useState<Step>('phone');

  const [countries, setCountries] = useState<readonly Country[]>([]);
  const [countryRaw, setCountryRaw] = useState('BR');
  const [phoneRaw, setPhoneRaw] = useState('');
  const [token, setToken] = useState<MagicLinkToken | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [devLink, setDevLink] = useState<string | null>(null);
  const [aliasRaw, setAliasRaw] = useState('');

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const initialToken = consumeTokenFromLocation();
    if (initialToken !== null) {
      setToken(initialToken);
      setStep('passkey');
      setStatusMsg(t('account.tokenReady', activeLang));
    }

    const controller = new AbortController();
    void api.countriesList(controller.signal).then((res) => {
      if (res.ok) setCountries(res.value);
    });

    void api.authMe(controller.signal).then((res) => {
      if (res.ok && res.value.user !== null) {
        setLoggedUser(res.value.user);
      }
      setCheckingSession(false);
    });

    return () => controller.abort();
  }, []);

  const handleRequestLink = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const country = parseCountryCode(countryRaw);
    if (country === null) {
      setErrorMsg(t('account.err.country', activeLang));
      return;
    }
    const phone = parsePhoneNumber(phoneRaw);
    if (phone === null) {
      setErrorMsg(t('account.err.phone', activeLang));
      return;
    }

    setBusy(true);
    const res = await api.twoFaRequest({ phone, country });
    setBusy(false);

    if (!res.ok) {
      setErrorMsg(res.error.message);
      return;
    }

    if (!res.value.sent && res.value.devLink === undefined) {
      // produção não devolve link de teste: sem WhatsApp o pedido falhou de verdade
      setErrorMsg(t('account.err.sendFailed', activeLang));
      return;
    }
    setDevLink(res.value.devLink ?? null);
    setStatusMsg(
      res.value.sent ? t('account.sentWhatsapp', activeLang) : t('account.sentDev', activeLang),
    );
    setStep('passkey');
  };

  const handleApplyTokenInput = (): void => {
    setErrorMsg(null);
    const parsed = extractMagicToken(tokenInput);
    if (parsed === null) {
      setErrorMsg(t('account.err.linkInvalid', activeLang));
      return;
    }
    setToken(parsed);
    setStatusMsg(t('account.tokenReady', activeLang));
  };

  const handleUseDevLink = (): void => {
    if (devLink === null) return;
    setErrorMsg(null);
    const parsed = extractMagicToken(devLink);
    if (parsed === null) {
      setErrorMsg(t('account.err.linkInvalid', activeLang));
      return;
    }
    setToken(parsed);
    setTokenInput(devLink);
    setStatusMsg(t('account.tokenReady', activeLang));
  };

  const handleConfirmPasskey = async (): Promise<void> => {
    setErrorMsg(null);
    setStatusMsg(null);

    const activeToken = token ?? extractMagicToken(tokenInput);
    if (activeToken === null) {
      setErrorMsg(t('account.err.noToken', activeLang));
      return;
    }
    if (token === null) setToken(activeToken);

    setBusy(true);
    const optsRes = await api.twoFaPasskeyOptions(activeToken);
    if (!optsRes.ok) {
      setBusy(false);
      const code = classifyApiTwoFaError(optsRes.error.status, optsRes.error.message);
      setErrorMsg(errorTextFor(code, optsRes.error.message, activeLang));
      return;
    }

    let credential;
    try {
      credential = await runPasskeyCeremony(optsRes.value.mode, optsRes.value.options);
    } catch (cause) {
      setBusy(false);
      if (cause instanceof PasskeyCeremonyError) {
        setErrorMsg(errorTextFor(cause.code, cause.message, activeLang));
      } else {
        setErrorMsg(t('common.error', activeLang));
      }
      return;
    }

    const verifyRes = await api.twoFaPasskeyVerify({ token: activeToken, credential });
    if (!verifyRes.ok) {
      setBusy(false);
      const code = classifyApiTwoFaError(verifyRes.error.status, verifyRes.error.message);
      setErrorMsg(errorTextFor(code, verifyRes.error.message, activeLang));
      return;
    }

    if (verifyRes.value.country) {
      setCountryRaw(verifyRes.value.country);
    }

    if (verifyRes.value.needsAlias) {
      setBusy(false);
      setStep('alias');
      return;
    }

    const meRes = await api.authMe();
    setBusy(false);
    if (!meRes.ok || meRes.value.user === null) {
      setErrorMsg(t('account.err.session', activeLang));
      return;
    }
    setLoggedUser(meRes.value.user);
    navigate('/timeline/');
  };

  const handleSaveAlias = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const alias = parseUserAlias(aliasRaw);
    if (alias === null) {
      setErrorMsg(t('account.err.alias', activeLang));
      return;
    }
    const country = parseCountryCode(countryRaw);
    if (country === null) {
      setErrorMsg(t('account.err.country', activeLang));
      return;
    }

    setBusy(true);
    const res = await api.profileOnboarding({ alias, country });
    if (!res.ok) {
      setBusy(false);
      setErrorMsg(res.error.message);
      return;
    }

    const meRes = await api.authMe();
    setBusy(false);
    if (!meRes.ok || meRes.value.user === null) {
      setErrorMsg(t('account.err.session', activeLang));
      return;
    }
    setLoggedUser(meRes.value.user);
    navigate('/timeline/');
  };

  const handleLogout = async (): Promise<void> => {
    setBusy(true);
    await api.logout();
    setBusy(false);
    setLoggedUser(null);
    setToken(null);
    setTokenInput('');
    setDevLink(null);
    setStep('phone');
    setStatusMsg(null);
    setErrorMsg(null);
  };

  return (
    <section className="community-page account-page">
      <header className="community-page__hero">
        <p className="community-page__kicker">{t('account.kicker', activeLang)}</p>
        <h1>{t('account.title', activeLang)}</h1>
        <p className="lead">{t('account.lead', activeLang)}</p>
      </header>

      {checkingSession ? (
        <PageLoader />
      ) : loggedUser !== null ? (
        <article className="community-card account-card" data-account-state="logged">
          <h2>{t('account.loggedTitle', activeLang)}</h2>
          <p className="account-card__user">
            {t('account.loggedUser', activeLang)}{' '}
            <strong>{loggedUser.nick ?? loggedUser.phone ?? loggedUser.email ?? loggedUser.id}</strong>
          </p>
          <div className="account-actions">
            <a className="btn-primary" href="/timeline/">
              {t('account.goTimeline', activeLang)}
            </a>
            {loggedUser.nick ? (
              <a className="btn-secondary" href={`/perfil/${loggedUser.nick}/`}>
                {t('account.goProfile', activeLang)}
              </a>
            ) : null}
            <button
              type="button"
              className="btn-secondary"
              data-testid="account-logout"
              disabled={busy}
              onClick={() => void handleLogout()}
            >
              {t('account.logout', activeLang)}
            </button>
          </div>
        </article>
      ) : (
        <article className="community-card account-card" data-account-step={step}>
          {step === 'phone' ? (
            <form className="account-form" onSubmit={(e) => void handleRequestLink(e)}>
              <h2>{t('account.stepPhone', activeLang)}</h2>
              <label className="account-field">
                <span>{t('account.country', activeLang)}</span>
                <select
                  data-testid="account-country"
                  value={countryRaw}
                  onChange={(e) => setCountryRaw(e.target.value)}
                  required
                >
                  <option value="">{t('account.countryPlaceholder', activeLang)}</option>
                  {countries.length > 0 ? (
                    countries.map((c) => {
                      const label = activeLang === 'en' ? (c.en ?? c.name) : (c.pt ?? c.name);
                      return (
                        <option key={c.code} value={c.code}>
                          {c.flag ? `${c.flag} ` : ''}
                          {label} ({c.code})
                        </option>
                      );
                    })
                  ) : (
                    <option value="BR">🇧🇷 Brasil (BR)</option>
                  )}
                </select>
              </label>

              <label className="account-field">
                <span>{t('account.phone', activeLang)}</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  data-testid="account-phone"
                  placeholder={t('account.phonePlaceholder', activeLang)}
                  value={phoneRaw}
                  onChange={(e) => setPhoneRaw(e.target.value)}
                  required
                />
              </label>

              <div className="account-actions">
                <button
                  type="submit"
                  className="btn-primary"
                  data-testid="account-send-link"
                  disabled={busy}
                >
                  {busy ? t('account.sendingLink', activeLang) : t('account.sendLink', activeLang)}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  data-testid="account-goto-passkey"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep('passkey');
                  }}
                >
                  {t('account.stepPasskey', activeLang)}
                </button>
              </div>
            </form>
          ) : null}

          {step === 'passkey' ? (
            <div className="account-form">
              <h2>{t('account.stepPasskey', activeLang)}</h2>

              <label className="account-field">
                <span>{t('account.tokenLabel', activeLang)}</span>
                <input
                  type="text"
                  data-testid="account-token-input"
                  placeholder={t('account.tokenPlaceholder', activeLang)}
                  value={tokenInput}
                  onChange={(e) => {
                    const next = e.target.value;
                    setTokenInput(next);
                    const extracted = extractMagicToken(next);
                    if (extracted !== null) {
                      setToken(extracted);
                    }
                  }}
                />
              </label>

              <div className="account-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  data-testid="account-apply-token"
                  disabled={busy || tokenInput.trim().length === 0}
                  onClick={handleApplyTokenInput}
                >
                  {t('account.applyToken', activeLang)}
                </button>

                {devLink !== null ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    data-testid="account-use-devlink"
                    disabled={busy}
                    onClick={handleUseDevLink}
                  >
                    {t('account.useDevLink', activeLang)}
                  </button>
                ) : null}

                <button
                  type="button"
                  className="btn-primary"
                  data-testid="account-confirm-passkey"
                  disabled={busy}
                  onClick={() => void handleConfirmPasskey()}
                >
                  {busy
                    ? t('account.confirmingPasskey', activeLang)
                    : t('account.confirmPasskey', activeLang)}
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  disabled={busy}
                  onClick={() => {
                    setErrorMsg(null);
                    setStatusMsg(null);
                    setStep('phone');
                  }}
                >
                  {t('account.backToPhone', activeLang)}
                </button>
              </div>
            </div>
          ) : null}

          {step === 'alias' ? (
            <form className="account-form" onSubmit={(e) => void handleSaveAlias(e)}>
              <h2>{t('account.stepAlias', activeLang)}</h2>
              <p className="community-card__description">{t('account.aliasLead', activeLang)}</p>

              <label className="account-field">
                <span>{t('account.aliasLabel', activeLang)}</span>
                <input
                  type="text"
                  data-testid="account-alias"
                  placeholder={t('account.aliasPlaceholder', activeLang)}
                  value={aliasRaw}
                  onChange={(e) => setAliasRaw(e.target.value)}
                  required
                />
              </label>

              <div className="account-actions">
                <button
                  type="submit"
                  className="btn-primary"
                  data-testid="account-save-alias"
                  disabled={busy}
                >
                  {busy ? t('account.savingAlias', activeLang) : t('account.saveAlias', activeLang)}
                </button>
              </div>
            </form>
          ) : null}

          {statusMsg !== null ? (
            <p className="account-status" role="status" data-testid="account-status">
              {statusMsg}
            </p>
          ) : null}

          {errorMsg !== null ? (
            <p className="account-error" role="alert" data-testid="account-error">
              {errorMsg}
            </p>
          ) : null}
        </article>
      )}
    </section>
  );
}
