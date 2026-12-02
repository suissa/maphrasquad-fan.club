import { useEffect, useState } from 'react';
import { Phone, ArrowRight, Loader2, MessageSquare, Key } from 'lucide-react';
import {
  DEFAULT_MAGIC_LINK_API_URL,
  createSecureMagicLinkSession,
  isSecureMagicLinkApi,
  requestMagicLink,
} from './auth/magicLinkClient.js';
import { createDpopProof } from './auth/dpopClient.js';
import { uiConfig } from './config/uiConfig.runtime.js';
import './AuthScreen.css';

const API_URL = DEFAULT_MAGIC_LINK_API_URL;
const { assets, auth, classes, runtime, states } = uiConfig;

function AuthScreen() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [secureSessionId, setSecureSessionId] = useState(() => (
    sessionStorage.getItem(runtime.secureSessionStorageKey) || ''
  ));
  const [securePreparing, setSecurePreparing] = useState(isSecureMagicLinkApi(API_URL));

  useEffect(() => {
    let cancelled = false;

    if (!isSecureMagicLinkApi(API_URL)) {
      return () => {
        cancelled = true;
      };
    }

    async function prepareSecureSession() {
      setSecurePreparing(true);
      setStatus('');
      setStatusMsg('');

      try {
        const session = await createSecureMagicLinkSession({
          apiUrl: API_URL,
          dpopProofFactory: createDpopProof,
        });

        if (cancelled) return;
        sessionStorage.setItem(runtime.secureSessionStorageKey, session.sessionId);
        setSecureSessionId(session.sessionId);
        setStatus(states.success);
        setStatusMsg(auth.status.secureReady);
      } catch (err) {
        if (cancelled) return;
        setStatus(states.error);
        setStatusMsg(err.message);
      } finally {
        if (!cancelled) {
          setSecurePreparing(false);
        }
      }
    }

    prepareSecureSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      setStatus(states.error);
      setStatusMsg(auth.status.phoneRequired);
      return;
    }

    if (isSecureMagicLinkApi(API_URL) && !secureSessionId) {
      setStatus(states.error);
      setStatusMsg(auth.status.secureNotReady);
      return;
    }

    setLoading(true);
    setStatus('');
    setGeneratedLink('');

    try {
      const data = await requestMagicLink({
        apiUrl: API_URL,
        phone: phone.trim(),
        sessionId: secureSessionId,
        dpopProofFactory: isSecureMagicLinkApi(API_URL) ? createDpopProof : undefined,
      });

      setGeneratedLink(data.link || '');
      setIsSent(true);
    } catch (err) {
      setStatus(states.error);
      setStatusMsg(err.message);
      setIsSent(false);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsappRedirect = () => {
    const waUrl = `https://wa.me/${runtime.botPhone}?text=${encodeURIComponent(runtime.whatsappText)}`;
    window.open(waUrl, '_blank');
  };

  if (isSent) {
    return (
      <div className={classes.auth.container}>
        <div className={`${classes.auth.panel} ${classes.auth.successPanel}`}>
          <div className={`${classes.auth.iconWrapper} ${classes.auth.successIcon}`}>
            <MessageSquare size={40} className={classes.auth.whatsappIcon} />
          </div>

          <h1 className={classes.auth.title}>{auth.sent.title}</h1>
          <p className={classes.auth.subtitle}>{auth.sent.subtitle}</p>

          <button
            onClick={handleWhatsappRedirect}
            className={classes.auth.whatsappButton}
          >
            {auth.sent.whatsappButton}
          </button>

          {generatedLink && (
            <div className={classes.auth.devLinkPanel}>
              <p className={classes.auth.devLinkDescription}>{auth.sent.devLabel}</p>
              <a
                href={generatedLink}
                target="_blank"
              rel="noopener noreferrer"
              className={classes.auth.devLinkAnchor}
            >
                <Key size={14} className={classes.auth.devLinkIcon} />
                {auth.sent.devLink}
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={classes.auth.container}>
      <div className={classes.auth.panel}>
        <div className={classes.auth.iconWrapper}>
          {assets.hero ? (
            <img src={assets.hero} alt={auth.login.heroAlt} className={classes.auth.heroImage} />
          ) : (
            <Phone size={40} className={classes.auth.icon} />
          )}
        </div>

        <h1 className={classes.auth.title}>{auth.login.title}</h1>
        <p className={classes.auth.subtitle}>{auth.login.subtitle}</p>

        <form onSubmit={handleSubmit} className={classes.auth.form}>
          <div className={classes.auth.inputGroup}>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={auth.login.phonePlaceholder}
              className={classes.auth.input}
              disabled={loading}
              autoFocus
              required
            />
          </div>

          <button
            type="submit"
            className={`${classes.auth.button} ${classes.auth.loginButton}`}
            disabled={loading || securePreparing}
          >
            {loading || securePreparing ? (
              <>
                <Loader2 size={20} className={classes.auth.spin} />
                {securePreparing ? auth.login.preparing : auth.login.sending}
              </>
            ) : (
              <>
                {auth.login.submit}
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        {status && (
          <div className={`${classes.auth.status} ${status}`}>
            <span>{statusMsg}</span>
          </div>
        )}

        <p className={classes.auth.footer}>{auth.login.footer}</p>
      </div>
    </div>
  );
}

export default AuthScreen;
