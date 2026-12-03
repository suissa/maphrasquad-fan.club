import * as crypto from 'node:crypto';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

import {
  createCertificateAuthority,
  createHttpsMtlsServer,
  issueCertificate,
  loadCertificateBundle,
  saveCertificateBundle,
} from '../mTLS';
import { resolveRequestUrl, verifyDpopProof, verifyDpopRequest } from '../dpop';
import { useLinearMaterial } from '../mTLS/linearAutoDestroy';
import { bindSecureSessionToUser } from '../sessionProof';

const DEFAULT_SESSION_TTL_MS = 15 * 60 * 1000;

export function hasServerMaterial(bundle: any): boolean {
  return Boolean(
    bundle?.ca?.cert &&
    bundle?.ca?.key &&
    bundle?.server?.cert &&
    bundle?.server?.key
  );
}

export function sessionCommonName(sessionId: string): string {
  return `mtls-dpop-session-${sessionId}`;
}

export function getSessionId(req: any): string {
  return String(
    req.get('x-mtls-dpop-session') ||
    req.query.sid ||
    req.body?.sessionId ||
    '',
  );
}

export function getPeerCommonName(req: any): string {
  const certificate = req.socket?.getPeerCertificate?.();
  return certificate?.subject?.CN || '';
}

export function publicCertificateMaterial(session: any, material: any): any {
  return {
    sessionId: session.id,
    expiresAt: session.expiresAt,
    ca: {
      cert: material.ca.cert,
    },
    client: {
      commonName: session.clientCommonName,
      type: 'client',
      cert: session.client.cert,
      key: session.client.key,
    },
  };
}

export function forgetIssuedClientPrivateMaterial(session: any): void {
  if (!session?.client) {
    return;
  }

  delete session.client.key;
  delete session.client.keys;
}

export async function ensureSecureMtlsMaterial(options: any = {}): Promise<any> {
  const host = options.host || 'localhost';
  const certDir = options.certDir || path.join(__dirname, '..', '.runtime', 'mtls-dpop');

  await fs.mkdir(certDir, { recursive: true });
  const loaded = await loadCertificateBundle(certDir);
  if (hasServerMaterial(loaded)) {
    return loaded;
  }

  const ca = await createCertificateAuthority({
    commonName: options.caCommonName || 'AllasCode Gateway Secure Magic Link CA',
    validDays: options.validDays,
  });
  const server = await issueCertificate(ca, {
    commonName: host,
    type: 'server',
    dnsNames: [host],
    ipAddresses: host === 'localhost' ? ['127.0.0.1'] : [],
    validDays: options.validDays,
  });
  const material = { ca, server };

  await saveCertificateBundle(certDir, material);
  delete material.ca.keys;
  delete material.server.keys;
  return material;
}

export function renderSecurePasskeyPage(token: string): string {
  const escapedToken = JSON.stringify(token);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <title>Confirmar acesso</title>
  <style>
    html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #f8fafc; }
    body { opacity: 0; animation: fadeIn 260ms ease-out forwards; }
    body.fade-out { animation: fadeOut 360ms ease-in forwards; }
    main { width: 100%; height: 100%; }
    button { width: 100%; height: 100%; border: 0; color: #f8fafc; background: linear-gradient(135deg, #164e63, #0f172a); font-size: 28px; font-weight: 700; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
    button:disabled { cursor: wait; opacity: 0.82; }
    .mark { font-size: 54px; letter-spacing: 0; }
    p { position: absolute; left: 20px; right: 20px; bottom: 40px; margin: 0; text-align: center; color: #cbd5e1; font-size: 16px; line-height: 1.5; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
  </style>
  <script src="https://unpkg.com/@simplewebauthn/browser/dist/bundle/index.umd.min.js"></script>
</head>
<body>
  <main>
    <button id="confirm" type="button">
      <span class="mark">mTLS + DPoP</span>
      Toque para confirmar com passkey
    </button>
    <p id="status" role="status">A passkey sera enviada com uma nova prova DPoP, reutilizando o certificado mTLS desta sessao.</p>
  </main>
  <script type="module">
    import { dpopFetchJson } from '/src/auth/dpopClient.js';

    const token = ${escapedToken};
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('sid') || sessionStorage.getItem('allascode_mtls_dpop_session') || '';
    const statusEl = document.getElementById('status');
    const button = document.getElementById('confirm');

    function sessionHeaders() {
      return { 'X-MTLS-DPOP-Session': sessionId };
    }

    async function postSecure(path, body) {
      return dpopFetchJson(path, body, { headers: sessionHeaders() });
    }

    button.addEventListener('click', async () => {
      button.disabled = true;
      statusEl.textContent = 'Validando passkey com mTLS + DPoP...';

      try {
        const challenge = await postSecure('/secure-magic-link/passkey/options', { token });
        const webauthn = window.SimpleWebAuthnBrowser;
        const credential = challenge.mode === 'register'
          ? await webauthn.startRegistration({ optionsJSON: challenge.options })
          : await webauthn.startAuthentication({ optionsJSON: challenge.options });

        const result = await postSecure('/secure-magic-link/passkey/verify', {
          token,
          mode: challenge.mode,
          credential,
        });
        statusEl.textContent = 'Autenticado. Redirecionando para o sistema...';
        button.innerHTML = '<span class="mark">OK</span> Acesso confirmado';
        sessionStorage.setItem('allascode_auth_fade_in', '1');
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = result.accessUrl;
        }, 360);
      } catch (error) {
        statusEl.textContent = error.message;
        button.disabled = false;
        button.innerHTML = '<span class="mark">mTLS + DPoP</span> Tentar novamente';
      }
    });
  </script>
</body>
</html>`;
}

export async function createSecureMagicLinkRuntime(options: any = {}): Promise<any> {
  const host = options.host || 'localhost';
  const material = await ensureSecureMtlsMaterial(options);
  const sessions = options.sessions || new Map();
  const bootstrapReplayStore = options.bootstrapReplayStore || new Set();
  const sessionTtlMs = options.sessionTtlMs || DEFAULT_SESSION_TTL_MS;

  function pruneSessions() {
    const now = Date.now();
    for (const [sessionId, session] of sessions) {
      if (session.expiresAt < now) {
        sessions.delete(sessionId);
      }
    }
  }

  async function createSession(dpop: any) {
    pruneSessions();
    const id = useLinearMaterial(
      crypto.randomBytes(18),
      { label: 'mTLS DPoP session id material' },
      (material) => material.toString('base64url'),
    );
    const clientCommonName = sessionCommonName(id);
    const client = await issueCertificate(material.ca, {
      commonName: clientCommonName,
      type: 'client',
      validDays: options.clientValidDays || 1,
    });
    const session = {
      id,
      client,
      clientCommonName,
      dpopThumbprint: dpop.thumbprint,
      replayStore: new Set(),
      createdAt: Date.now(),
      expiresAt: Date.now() + sessionTtlMs,
    };

    sessions.set(id, session);
    return session;
  }

  async function sessionHandler(req: any, res: any) {
    try {
      const dpop = verifyDpopRequest(req, {
        trustProxyDpopUrl: true,
        replayStore: bootstrapReplayStore,
      });
      const session = await createSession(dpop);
      const payload = publicCertificateMaterial(session, material);
      forgetIssuedClientPrivateMaterial(session);

      return res.json(payload);
    } catch (error: any) {
      return res.status(401).json({ error: error.message });
    }
  }

  function requireMtlsSession(routeOptions: any = {}) {
    const shouldRequireDpop = routeOptions.requireDpop || ((req: any) => req.method !== 'GET');

    return (req: any, res: any, next: any) => {
      try {
        const proof = verifyTransportSession({
          clientAuthorized: req.client?.authorized,
          peerCommonName: getPeerCommonName(req),
          sessionId: getSessionId(req),
          requireDpop: shouldRequireDpop(req),
          dpopProof: req.get('dpop'),
          method: req.method,
          url: resolveRequestUrl(req, { trustProxyDpopUrl: true }),
        });

        req.secureSession = proof.session;
        req.dpop = proof.dpop;
        return next();
      } catch (error: any) {
        return res.status(401).json({ error: error.message });
      }
    };
  }

  function verifyTransportSession({
    clientAuthorized,
    peerCommonName,
    sessionId,
    dpopProof,
    method,
    url,
    requireDpop = true,
    now,
  }: any) {
    pruneSessions();

    if (!clientAuthorized) {
      throw new Error('mTLS client certificate required.');
    }

    const session = sessions.get(String(sessionId || ''));
    if (!session) {
      throw new Error('Sessao mTLS nao encontrada ou expirada.');
    }

    if (peerCommonName !== session.clientCommonName) {
      throw new Error('Certificado mTLS nao pertence a esta sessao.');
    }

    let dpop = null;
    if (requireDpop) {
      dpop = verifyDpopProof({
        proof: dpopProof,
        method,
        url,
        replayStore: session.replayStore,
        now,
      });

      if (dpop.thumbprint !== session.dpopThumbprint) {
        throw new Error('DPoP nao pertence a esta sessao mTLS.');
      }
    }

    return { session, dpop };
  }

  function buildMagicLink({ publicBaseUrl, token, req }: any) {
    const sessionId = getSessionId(req);
    const url = new URL(`${publicBaseUrl.replace(/\/$/, '')}/confirm`);

    url.searchParams.set('token', token);
    if (sessionId) {
      url.searchParams.set('sid', sessionId);
    }

    return url.toString();
  }

  function buildAccessUrl({ access, req }: any) {
    const appBaseUrl = options.appBaseUrl || 'http://localhost:5173/';
    const url = new URL(appBaseUrl);
    const sessionId = getSessionId(req);

    url.searchParams.set('auth_access', access);
    if (sessionId) {
      url.searchParams.set('auth_sid', sessionId);
    }

    return url.toString();
  }

  function createMtlsServer(app: any) {
    return createHttpsMtlsServer(
      app,
      { ca: material.ca, server: material.server },
      { requestCert: true, rejectUnauthorized: true },
    );
  }

  return {
    buildAccessUrl,
    buildMagicLink,
    createMtlsServer,
    bindSessionIdentity: (session: any, identity: any) => bindSecureSessionToUser({ session, ...identity }),
    material,
    renderSecurePasskeyPage,
    requireMtlsSession,
    sessionHandler,
    sessions,
    verifyTransportSession,
  };
}

export async function forge(config: any = {}) {
  const runtime = await createSecureMagicLinkRuntime({
    ...config,
    host: config.host || config.mtlsHost || 'localhost',
  });

  (runtime as any).forgeConfig = {
    mode: 'secure',
    security: {
      dpop: true,
      mtls: true,
      replayRejection: true,
      sessionBinding: true,
    },
  };

  return runtime;
}

(createSecureMagicLinkRuntime as any).forge = forge;
