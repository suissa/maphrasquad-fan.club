/**
 * Entrada passwordless: código de 6 dígitos no WhatsApp + passkey.
 *
 * O WhatsApp recebe **só o código** — nenhuma mensagem leva link, token ou
 * endereço. A passkey não depende de link: ela é cadastrada depois de entrar
 * (a sessão do código é a prova de posse do telefone) e o login por passkey
 * descobre a credencial no próprio navegador.
 *
 * A tela segue o layout aprovado: cartão único com o wordmark MAPHRASQUAD,
 * caixas de aviso e um botão grande CONFIRM na fonte Road Rage. Os textos
 * ficam em inglês em todos os passos (a tela é a mesma para qualquer idioma).
 */
import { useEffect, useRef, useState, type FormEvent, type ReactElement } from 'react';
import { api } from '../lib/api.js';
import { t } from '../lib/i18n.js';
import { PageLoader } from '../components/PageLoader.js';
import { useDisplayFontReady } from '../features/display-font.js';
import { useRouter } from '../lib/router.js';
import {
  classifyApiTwoFaError,
  parseCountryCode,
  parsePhoneNumber,
  parseUserAlias,
  PasskeyCeremonyError,
  runPasskeyCeremony,
  type TwoFaErrorCode,
} from '../features/twofa.js';
import type {
  Country,
  SessionUser,
  TwoFaPasskeyVerifyResponse,
  WebAuthnCreationOptionsJSON,
  WebAuthnRequestOptionsJSON,
} from '../types/domain.js';

type Step = 'phone' | 'code' | 'alias';

/** Idioma fixo desta tela: o login e sempre em ingles. */
const LANG = 'en' as const;

/** A tela e sempre em ingles: mensagem do servidor em pt-BR vira aviso generico. */
function englishFallback(message: string): string {
  return /[\u00c0-\u017f]/.test(message) ? t('common.error', LANG) : message;
}

function errorTextFor(code: TwoFaErrorCode, fallback: string): string {
  switch (code) {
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
  const [aliasRaw, setAliasRaw] = useState('');
  /** Codigo que chega no WhatsApp do telefone digitado. */
  const [smsCode, setSmsCode] = useState('');
  /** Aviso do cartao de passkey (o login por codigo tem os avisos proprios). */
  const [passkeyMsg, setPasskeyMsg] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  /** Cerimonia em andamento: sair da tela aborta o prompt pendurado. */
  const cerimonia = useRef<AbortController | null>(null);

  useEffect(() => {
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

  useEffect(() => {
    return () => cerimonia.current?.abort();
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
      else if (res.error.status === 504) setErrorMsg(t('account.err.sendSlow', LANG));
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
      else if (res.error.status === 410) setErrorMsg(t('account.code.used', LANG));
      else setErrorMsg(t('account.code.wrong', LANG));
      return;
    }
    await finishLogin(res.value);
  };

  /** Passos comuns depois de um login por codigo ou por passkey. */
  const finishLogin = async (payload: TwoFaPasskeyVerifyResponse): Promise<void> => {
    if (payload.country !== undefined) {
      setCountryRaw(payload.country);
    }
    if (payload.needsAlias === true) {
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

  /** Login por passkey: o navegador descobre a credencial, sem link e sem token. */
  const handlePasskeyLogin = async (): Promise<void> => {
    setErrorMsg(null);
    setStatusMsg(null);
    setBusy(true);
    const optsRes = await api.passkeyLoginOptions();
    if (!optsRes.ok) {
      setBusy(false);
      setErrorMsg(errorTextFor(classifyApiTwoFaError(optsRes.error.status, optsRes.error.message), optsRes.error.message));
      return;
    }
    const controller = new AbortController();
    cerimonia.current = controller;
    let credential;
    try {
      credential = await runPasskeyCeremony(
        'authentication',
        optsRes.value.options as WebAuthnRequestOptionsJSON,
        controller.signal,
      );
    } catch (cause) {
      setBusy(false);
      if (controller.signal.aborted) return;
      setErrorMsg(
        cause instanceof PasskeyCeremonyError
          ? errorTextFor(cause.code, cause.message)
          : t('common.error', LANG),
      );
      return;
    } finally {
      cerimonia.current = null;
    }

    const verifyRes = await api.passkeyLoginVerify({ credential });
    if (!verifyRes.ok) {
      setBusy(false);
      setErrorMsg(
        errorTextFor(classifyApiTwoFaError(verifyRes.error.status, verifyRes.error.message), verifyRes.error.message),
      );
      return;
    }
    await finishLogin(verifyRes.value);
  };

  /** Cadastro da passkey usa a sessao que o codigo ja criou. */
  const handleAddPasskey = async (): Promise<void> => {
    setErrorMsg(null);
    setPasskeyMsg(null);
    setBusy(true);
    const optsRes = await api.passkeyRegisterOptions();
    if (!optsRes.ok) {
      setBusy(false);
      setErrorMsg(errorTextFor(classifyApiTwoFaError(optsRes.error.status, optsRes.error.message), optsRes.error.message));
      return;
    }
    const controller = new AbortController();
    cerimonia.current = controller;
    let credential;
    try {
      credential = await runPasskeyCeremony(
        'registration',
        optsRes.value.options as WebAuthnCreationOptionsJSON,
        controller.signal,
      );
    } catch (cause) {
      setBusy(false);
      if (controller.signal.aborted) return;
      setErrorMsg(
        cause instanceof PasskeyCeremonyError
          ? errorTextFor(cause.code, cause.message)
          : t('common.error', LANG),
      );
      return;
    } finally {
      cerimonia.current = null;
    }

    const verifyRes = await api.passkeyRegisterVerify({ credential });
    setBusy(false);
    if (!verifyRes.ok) {
      setErrorMsg(
        errorTextFor(classifyApiTwoFaError(verifyRes.error.status, verifyRes.error.message), verifyRes.error.message),
      );
      return;
    }
    setPasskeyMsg(t('account.passkey.saved', LANG));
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
    setStep('phone');
    setSmsCode('');
    setPasskeyMsg(null);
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

            {passkeyMsg !== null ? (
              <p className="login__box" role="status" data-testid="account-passkey-status">
                {passkeyMsg}
              </p>
            ) : null}

            <button
              type="button"
              className="login__secondary"
              data-testid="account-add-passkey"
              disabled={busy}
              onClick={() => void handleAddPasskey()}
            >
              {busy ? 'Waiting for passkey…' : 'Add a passkey'}
            </button>
            <p className="login__hint">
              Optional. A passkey signs you in next time without asking for the WhatsApp code.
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

                <button type="submit" className="login__primary" data-testid="account-send-code" disabled={busy}>
                  <span className="login__label">{busy ? 'Sending…' : 'Send code'}</span>
                </button>
                <button
                  type="button"
                  className="login__secondary"
                  data-testid="account-passkey-login"
                  disabled={busy}
                  onClick={() => void handlePasskeyLogin()}
                >
                  Sign in with a passkey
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
                  The code is valid for 10 minutes and works in this browser. First time here creates your account
                  and asks for your alias.
                </p>
              </form>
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
