/**
 * Entrada 2FA passwordless (WhatsApp -> magic link -> passkey -> alias).
 *
 * Aceita token tanto de `?token=` (gateway) quanto de `#link=` (nativo),
 * guarda apenas o token em memoria e limpa a URL via `history.replaceState`.
 *
 * A tela segue o layout aprovado: cartao unico com o wordmark MAPHRASQUAD,
 * caixas de aviso e um botao grande CONFIRM na fonte Road Rage. Os textos
 * ficam em ingles em todos os passos (a tela e a mesma para qualquer idioma).
 */
import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t } from '../lib/i18n.js';
import { PageLoader } from '../components/PageLoader.js';
import { useDisplayFontReady } from '../features/display-font.js';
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

/** Idioma fixo desta tela: o login e sempre em ingles. */
const LANG = 'en' as const;

/** A tela e sempre em ingles: mensagem do servidor em pt-BR vira aviso generico. */
function englishFallback(message: string): string {
  return /[\u00c0-\u017f]/.test(message) ? t('common.error', LANG) : message;
}

function errorTextFor(code: TwoFaErrorCode, fallback: string): string {
  switch (code) {
    case 'no_token':
      return t('account.err.noToken', LANG);
    case 'link_expired':
      return t('account.err.linkExpired', LANG);
    case 'link_used':
      return t('account.err.linkUsed', LANG);
    case 'link_invalid':
      return t('account.err.linkInvalid', LANG);
    case 'passkey_cancelled':
      return t('account.err.passkeyCancelled', LANG);
    case 'passkey_unsupported':
      return t('account.err.passkeyUnsupported', LANG);
    case 'unknown':
      return englishFallback(fallback);
  }
}

export function AccountPage(): ReactElement {
  const { navigate } = useRouter();
  // O rotulo dos botoes (Road Rage) so aparece com a fonte carregada.
  useDisplayFontReady();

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
      setStatusMsg(t('account.tokenReady', LANG));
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
      setErrorMsg('Select your country.');
      return;
    }
    const phone = parsePhoneNumber(phoneRaw);
    if (phone === null) {
      setErrorMsg('Enter your WhatsApp number with the country code, digits only.');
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
      // producao nao devolve link de teste: sem WhatsApp o pedido falhou de verdade
      setErrorMsg(t('account.err.sendFailed', LANG));
      return;
    }

    setDevLink(res.value.devLink ?? null);
    setStatusMsg(
      res.value.sent
        ? 'Link sent to your WhatsApp. Open it to confirm your passkey.'
        : 'Link generated for local testing — open it below.',
    );
    setStep('passkey');
  };

  const handleApplyTokenInput = (): void => {
    setErrorMsg(null);
    const parsed = extractMagicToken(tokenInput);
    if (parsed === null) {
      setErrorMsg(t('account.err.linkInvalid', LANG));
      return;
    }
    setToken(parsed);
    setStatusMsg(t('account.tokenReady', LANG));
  };

  const handleUseDevLink = (): void => {
    if (devLink === null) return;
    setErrorMsg(null);
    const parsed = extractMagicToken(devLink);
    if (parsed === null) {
      setErrorMsg(t('account.err.linkInvalid', LANG));
      return;
    }
    setToken(parsed);
    setTokenInput(devLink);
    setStatusMsg(t('account.tokenReady', LANG));
  };

  const handleConfirmPasskey = async (): Promise<void> => {
    // o aviso "Link confirmed..." continua visivel junto do erro (layout aprovado)
    setErrorMsg(null);

    const activeToken = token ?? extractMagicToken(tokenInput);
    if (activeToken === null) {
      setErrorMsg(t('account.err.noToken', LANG));
      return;
    }
    if (token === null) setToken(activeToken);

    setBusy(true);
    const optsRes = await api.twoFaPasskeyOptions(activeToken);
    if (!optsRes.ok) {
      setBusy(false);
      const code = classifyApiTwoFaError(optsRes.error.status, optsRes.error.message);
      setErrorMsg(errorTextFor(code, optsRes.error.message));
      return;
    }

    let credential;
    try {
      credential = await runPasskeyCeremony(optsRes.value.mode, optsRes.value.options);
    } catch (cause) {
      setBusy(false);
      if (cause instanceof PasskeyCeremonyError) {
        setErrorMsg(errorTextFor(cause.code, cause.message));
      } else {
        setErrorMsg(t('common.error', LANG));
      }
      return;
    }

    const verifyRes = await api.twoFaPasskeyVerify({ token: activeToken, credential });
    if (!verifyRes.ok) {
      setBusy(false);
      const code = classifyApiTwoFaError(verifyRes.error.status, verifyRes.error.message);
      setErrorMsg(errorTextFor(code, verifyRes.error.message));
      return;
    }

    if (verifyRes.value.country) {
      setCountryRaw(verifyRes.value.country);
    }

    if (verifyRes.value.needsAlias) {
      setBusy(false);
      setStatusMsg(null);
      setStep('alias');
      return;
    }

    const meRes = await api.authMe();
    setBusy(false);
    if (!meRes.ok || meRes.value.user === null) {
      setErrorMsg(t('account.err.session', LANG));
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
      setErrorMsg(t('account.err.alias', LANG));
      return;
    }
    const country = parseCountryCode(countryRaw);
    if (country === null) {
      setErrorMsg('Select your country.');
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
      setErrorMsg(t('account.err.session', LANG));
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
    <section className="login" data-account-step={loggedUser !== null ? 'logged' : step}>
      <div className="login__card">
        <img
          className="login__logo"
          src="/assets/logo-mark-thrash-flat.png"
          alt="maphrasquad"
          width={1919}
          height={488}
        />
        <h1 className="login__sub">Sign in without a password</h1>

        {checkingSession ? (
          <PageLoader />
        ) : loggedUser !== null ? (
          <div className="login__form">
            <p className="login__box" data-account-state="logged">
              Signed in as{' '}
              <strong>{loggedUser.nick ?? loggedUser.phone ?? loggedUser.email ?? loggedUser.id}</strong>
            </p>
            <a className="login__primary" href="/timeline/">
              <span className="login__label">Timeline</span>
            </a>
            {loggedUser.nick ? (
              <a className="login__secondary" href={`/profile/${loggedUser.nick}/`}>
                Public profile
              </a>
            ) : null}
            <button
              type="button"
              className="login__secondary"
              data-testid="account-logout"
              disabled={busy}
              onClick={() => void handleLogout()}
            >
              Sign out
            </button>
          </div>
        ) : (
          <>
            {errorMsg !== null ? (
              <p className="login__box login__box--error" role="alert" data-testid="account-error">
                {errorMsg}
              </p>
            ) : null}

            {statusMsg !== null ? (
              <p className="login__box" role="status" data-testid="account-status">
                {statusMsg}
              </p>
            ) : null}

            {step === 'phone' ? (
              <form className="login__form" onSubmit={(e) => void handleRequestLink(e)}>
                <label className="login__field">
                  <span>Country</span>
                  <select
                    data-testid="account-country"
                    value={countryRaw}
                    onChange={(e) => setCountryRaw(e.target.value)}
                    required
                  >
                    <option value="">Select your country</option>
                    {countries.length > 0 ? (
                      countries.map((c) => {
                        const label = c.en ?? c.name;
                        return (
                          <option key={c.code} value={c.code}>
                            {c.flag ? `${c.flag} ` : ''}
                            {label} ({c.code})
                          </option>
                        );
                      })
                    ) : (
                      <option value="BR">🇧🇷 Brazil (BR)</option>
                    )}
                  </select>
                </label>
                <p className="login__hint">Required. We use it to know where you are from.</p>

                <label className="login__field">
                  <span>WhatsApp</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    data-testid="account-phone"
                    placeholder="5511999999999"
                    value={phoneRaw}
                    onChange={(e) => setPhoneRaw(e.target.value)}
                    required
                  />
                </label>
                <p className="login__hint">With the country code, digits only. You get an access link.</p>

                <button type="submit" className="login__primary" data-testid="account-send-link" disabled={busy}>
                  <span className="login__label">{busy ? 'Sending…' : 'Send link'}</span>
                </button>
                <button
                  type="button"
                  className="login__secondary"
                  data-testid="account-goto-passkey"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep('passkey');
                  }}
                >
                  I already have a link
                </button>
              </form>
            ) : null}

            {step === 'passkey' ? (
              <div className="login__form">
                {token === null ? (
                  <p className="login__box">
                    Open the access link we sent you on WhatsApp. It signs you in here automatically.
                  </p>
                ) : null}
                {token === null ? (
                  <>
                    <label className="login__field">
                      <span>Magic link</span>
                      <input
                        type="text"
                        data-testid="account-token-input"
                        placeholder="Paste the link you received"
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
                    <button
                      type="button"
                      className="login__secondary"
                      data-testid="account-apply-token"
                      disabled={busy || tokenInput.trim().length === 0}
                      onClick={handleApplyTokenInput}
                    >
                      Use this link
                    </button>
                    {devLink !== null ? (
                      <button
                        type="button"
                        className="login__secondary"
                        data-testid="account-use-devlink"
                        disabled={busy}
                        onClick={handleUseDevLink}
                      >
                        Open the local link
                      </button>
                    ) : null}
                  </>
                ) : null}

                {token !== null ? (
                  <button
                    type="button"
                    className="login__primary"
                    data-testid="account-confirm-passkey"
                    disabled={busy}
                    onClick={() => void handleConfirmPasskey()}
                  >
                    <span className="login__label">{busy ? 'Waiting…' : 'Confirm'}</span>
                  </button>
                ) : null}

                <p className="login__hint">
                  Open the link on WhatsApp and confirm with your passkey. If this is your first time, we create your
                  account and ask for your alias.
                </p>
              </div>
            ) : null}

            {step === 'alias' ? (
              <form className="login__form" onSubmit={(e) => void handleSaveAlias(e)}>
                <p className="login__hint">First time here — choose the alias your profile will use.</p>
                <label className="login__field">
                  <span>Alias</span>
                  <input
                    type="text"
                    data-testid="account-alias"
                    placeholder="your alias"
                    value={aliasRaw}
                    onChange={(e) => setAliasRaw(e.target.value)}
                    required
                  />
                </label>
                <button type="submit" className="login__primary" data-testid="account-save-alias" disabled={busy}>
                  <span className="login__label">{busy ? 'Saving…' : 'Save alias'}</span>
                </button>
              </form>
            ) : null}
          </>
        )}

        <a className="login__back" href="/">
          Back to site
        </a>
      </div>
    </section>
  );
}
