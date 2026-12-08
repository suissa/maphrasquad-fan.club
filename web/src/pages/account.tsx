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
import { useEffect, useRef, useState, type FormEvent, type ReactElement } from 'react';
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
import type { Country, MagicLinkToken, SessionUser, TwoFaPasskeyMode, TwoFaPasskeyVerifyResponse, WebAuthnCreationOptionsJSON, WebAuthnRequestOptionsJSON } from '../types/domain.js';

type Step = 'phone' | 'code' | 'passkey' | 'alias';

/** Desafio WebAuthn já buscado, para o clique no CONFIRM abrir o prompt na hora. */
interface PrefetchedOptions {
  readonly mode: TwoFaPasskeyMode;
  readonly options: WebAuthnCreationOptionsJSON | WebAuthnRequestOptionsJSON;
  readonly at: number;
}

/**
 * O navegador exige ativação do usuário para abrir o prompt da passkey. Buscar
 * as options dentro do clique gasta essa janela na rede: com rede lenta o
 * prompt nunca aparece (o erro chega como "cancelada"). Prefetch curto resolve.
 */
const PREFETCH_TTL_MS = 2 * 60 * 1000;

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
  const [prefetched, setPrefetched] = useState<PrefetchedOptions | null>(null);
  const [codeSent, setCodeSent] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  /** Codigo do login sem link: chega no WhatsApp do telefone digitado. */
  const [smsCode, setSmsCode] = useState('');
  /** Cerimônia em andamento: trocar para o código aborta o prompt pendurado. */
  const cerimonia = useRef<AbortController | null>(null);

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (token === null) {
      setPrefetched(null);
      return;
    }
    let cancelled = false;
    void api.twoFaPasskeyOptions(token).then((res) => {
      if (cancelled || !res.ok) return;
      setPrefetched({ mode: res.value.mode, options: res.value.options, at: Date.now() });
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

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

  /** Login padrao: so o codigo de 6 digitos vai para o WhatsApp do numero. */
  const handleSendCode = async (event: FormEvent): Promise<void> => {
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
    const res = await api.twoFaCodeSend({ phone, country });
    setBusy(false);

    if (!res.ok) {
      if (res.error.status === 400) setErrorMsg(t('account.err.phoneWhatsapp', LANG));
      else setErrorMsg(res.error.status === 502 ? t('account.err.sendFailed', LANG) : englishFallback(res.error.message));
      return;
    }

    setSmsCode('');
    setStatusMsg(t('account.code.sent', LANG));
    setStep('code');
  };

  const handleEnterCode = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setErrorMsg(null);
    const country = parseCountryCode(countryRaw);
    const phone = parsePhoneNumber(phoneRaw);
    if (country === null || phone === null) {
      setErrorMsg('Enter your WhatsApp number with the country code, digits only.');
      return;
    }
    const digits = smsCode.replace(/\D/g, '');
    if (digits.length !== 6) {
      setErrorMsg(t('account.code.shape', LANG));
      return;
    }
    setBusy(true);
    const res = await api.twoFaCodeEnter({ phone, country, code: digits });
    if (!res.ok) {
      setBusy(false);
      if (res.error.status === 429) setErrorMsg(t('account.code.tooMany', LANG));
      else if (res.error.status === 410) setErrorMsg(t('account.err.linkUsed', LANG));
      else setErrorMsg(t('account.code.wrong', LANG));
      return;
    }
    await finishLogin(res.value);
  };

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

  /** Passos comuns depois de um login por passkey ou por código. */
  const finishLogin = async (payload: TwoFaPasskeyVerifyResponse): Promise<void> => {
    if (payload.country !== undefined) {
      setCountryRaw(payload.country);
    }
    if (payload.needsAlias) {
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

  const activeTokenNow = (): MagicLinkToken | null => token ?? extractMagicToken(tokenInput);

  const handleConfirmPasskey = async (): Promise<void> => {
    // o aviso "Link confirmed..." continua visivel junto do erro (layout aprovado)
    setErrorMsg(null);

    const activeToken = activeTokenNow();
    if (activeToken === null) {
      setErrorMsg(t('account.err.noToken', LANG));
      return;
    }
    if (token === null) setToken(activeToken);

    setBusy(true);
    let chosen = prefetched !== null && Date.now() - prefetched.at < PREFETCH_TTL_MS ? prefetched : null;
    if (chosen === null) {
      const optsRes = await api.twoFaPasskeyOptions(activeToken);
      if (!optsRes.ok) {
        setBusy(false);
        const code = classifyApiTwoFaError(optsRes.error.status, optsRes.error.message);
        setErrorMsg(errorTextFor(code, optsRes.error.message));
        return;
      }
      chosen = { mode: optsRes.value.mode, options: optsRes.value.options, at: Date.now() };
      setPrefetched(chosen);
    }

    const controller = new AbortController();
    cerimonia.current = controller;
    let credential;
    try {
      credential = await runPasskeyCeremony(chosen.mode, chosen.options, controller.signal);
    } catch (cause) {
      setBusy(false);
      // o desafio pode ter sido consumido: o próximo clique busca outro
      setPrefetched(null);
      if (controller.signal.aborted) {
        // a pessoa trocou para o código de propósito: sem mensagem de erro
        return;
      }
      if (cause instanceof PasskeyCeremonyError) {
        setErrorMsg(errorTextFor(cause.code, cause.message));
      } else {
        setErrorMsg(t('common.error', LANG));
      }
      return;
    } finally {
      cerimonia.current = null;
    }

    const verifyRes = await api.twoFaPasskeyVerify({ token: activeToken, credential });
    if (!verifyRes.ok) {
      setBusy(false);
      setPrefetched(null);
      const code = classifyApiTwoFaError(verifyRes.error.status, verifyRes.error.message);
      setErrorMsg(errorTextFor(code, verifyRes.error.message));
      return;
    }

    await finishLogin(verifyRes.value);
  };

  /** Alternativa à passkey: código de 6 dígitos na mesma conversa do WhatsApp. */
  const handleRequestCode = async (): Promise<void> => {
    setErrorMsg(null);
    // se a passkey ficou pendurada (prompt que nunca abre), libera a tela
    cerimonia.current?.abort();
    cerimonia.current = null;
    const activeToken = activeTokenNow();
    if (activeToken === null) {
      setErrorMsg(t('account.err.noToken', LANG));
      return;
    }
    setBusy(true);
    const res = await api.twoFaCodeRequest(activeToken);
    setBusy(false);
    if (!res.ok) {
      const code = classifyApiTwoFaError(res.error.status, res.error.message);
      setErrorMsg(errorTextFor(code, res.error.message));
      return;
    }
    setToken(activeToken);
    setCodeSent(true);
    setStatusMsg(t('account.code.sent', LANG));
  };

  const handleVerifyCode = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setErrorMsg(null);
    const activeToken = activeTokenNow();
    if (activeToken === null) {
      setErrorMsg(t('account.err.noToken', LANG));
      return;
    }
    const digits = codeInput.replace(/\D/g, '');
    if (digits.length !== 6) {
      setErrorMsg(t('account.code.shape', LANG));
      return;
    }
    setBusy(true);
    const res = await api.twoFaCodeVerify({ token: activeToken, code: digits });
    if (!res.ok) {
      setBusy(false);
      const linkCode = classifyApiTwoFaError(res.error.status, res.error.message);
      if (res.error.status === 429) {
        setErrorMsg(t('account.code.tooMany', LANG));
      } else if (linkCode !== 'unknown') {
        setErrorMsg(errorTextFor(linkCode, res.error.message));
      } else {
        setErrorMsg(t('account.code.wrong', LANG));
      }
      return;
    }
    await finishLogin(res.value);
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
    setSmsCode('');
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
              <form className="login__form" onSubmit={(e) => void handleSendCode(e)}>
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
                <p className="login__hint">With the country code, digits only. You get a 6-digit code on WhatsApp.</p>

                <button type="submit" className="login__primary" data-testid="account-send-link" disabled={busy}>
                  <span className="login__label">{busy ? 'Sending…' : 'Send code'}</span>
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

            {step === 'code' ? (
              <form className="login__form" onSubmit={(e) => void handleEnterCode(e)}>
                <label className="login__field">
                  <span>Code from WhatsApp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    data-testid="account-sms-code"
                    placeholder="000000"
                    value={smsCode}
                    onChange={(e) => setSmsCode(e.target.value)}
                    required
                  />
                </label>
                <button type="submit" className="login__primary" data-testid="account-enter-code" disabled={busy}>
                  <span className="login__label">{busy ? 'Checking…' : 'Sign in'}</span>
                </button>
                <button
                  type="button"
                  className="login__secondary"
                  data-testid="account-resend-code"
                  disabled={busy}
                  onClick={(e) => void handleSendCode(e)}
                >
                  Send a new code
                </button>
                <button
                  type="button"
                  className="login__secondary"
                  onClick={() => {
                    setErrorMsg(null);
                    setStatusMsg(null);
                    setStep('phone');
                  }}
                >
                  Change number
                </button>
                <p className="login__hint">
                  The code is valid for 10 minutes. Prefer your passkey? Ask for a link by WhatsApp instead.
                </p>
                <button
                  type="button"
                  className="login__secondary"
                  onClick={() => void handleRequestLink(new Event('submit') as unknown as FormEvent)}
                >
                  Use a passkey with a link instead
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
                  <>
                    <button
                      type="button"
                      className="login__primary"
                      data-testid="account-confirm-passkey"
                      disabled={busy}
                      onClick={() => void handleConfirmPasskey()}
                    >
                      <span className="login__label">{busy ? 'Waiting…' : 'Confirm'}</span>
                    </button>
                    {!codeSent ? (
                      <button
                        type="button"
                        className="login__secondary"
                        data-testid="account-request-code"
                        onClick={() => void handleRequestCode()}
                      >
                        {busy ? 'Sending code…' : 'Use a 6-digit code on WhatsApp'}
                      </button>
                    ) : (
                      <form className="login__form" onSubmit={(e) => void handleVerifyCode(e)}>
                        <label className="login__field">
                          <span>Code from WhatsApp</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            data-testid="account-code-input"
                            placeholder="000000"
                            value={codeInput}
                            onChange={(e) => setCodeInput(e.target.value)}
                          />
                        </label>
                        <button
                          type="submit"
                          className="login__primary"
                          data-testid="account-verify-code"
                          disabled={busy}
                        >
                          <span className="login__label">{busy ? 'Checking…' : 'Sign in with code'}</span>
                        </button>
                      </form>
                    )}
                  </>
                ) : null}

                <p className="login__hint">
                  Open the link on WhatsApp and confirm with your passkey. If no prompt appears — or it stays on
                  {' '}“Waiting…” — use the 6-digit code on the same WhatsApp. First time here creates your account and
                  asks for your alias.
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
