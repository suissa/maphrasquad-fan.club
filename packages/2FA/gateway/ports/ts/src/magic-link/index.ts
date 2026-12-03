import { generateId } from '../../../../../../../shared/utils/id';
import * as crypto from 'crypto';
import * as express from 'express';
import { useLinearMaterial } from '../mTLS/linearAutoDestroy';
import { verifyAccessGrantBinding } from '../sessionProof';

const DEFAULT_WHATSAPP_URL = 'http://localhost:8008/send/text';
const DEFAULT_WHATSAPP_API_KEY = 'iphone_token_123';
const DEFAULT_TOKEN_TTL_MS = 10 * 60 * 1000;
const DEFAULT_ACCESS_TTL_MS = 5 * 60 * 1000;
const DEFAULT_RP_NAME = process.env.MAGIC_LINK_RP_NAME || 'AllasCode';
const DEFAULT_RP_ID = process.env.RP_ID || 'localhost';
const DEFAULT_ORIGIN = process.env.ORIGIN || 'http://localhost:3001';

let webauthnServer: any = null;

export async function getWebAuthnServer() {
  if (!webauthnServer) {
    webauthnServer = await import('@simplewebauthn/server');
  }
  return webauthnServer;
}

export function normalizePhone(phone: any): string {
  const digits = String(phone || '').replace(/\D/g, '');

  if (digits.length < 10 || digits.length > 15) {
    throw new Error('Telefone inválido.');
  }

  return digits;
}

export function base64url(input: Buffer | string): string {
  return useLinearMaterial(
    input,
    { label: 'base64url input material' },
    (material) => material.toString('base64url'),
  );
}

export function safeCompare(a: Buffer | string, b: Buffer | string): boolean {
  return useLinearMaterial(a, { label: 'constant-time compare left side' }, (left) => (
    useLinearMaterial(b, { label: 'constant-time compare right side' }, (right) => (
      left.length === right.length && crypto.timingSafeEqual(left as any, right as any)
    ))
  ));
}

export function isChappieSessionId(value: any): boolean {
  return /^[A-Za-z0-9]{16,256}$/.test(String(value || ''));
}

export function isChappieWebhookEndpoint(value: any): boolean {
  return /^\/(?!\/)[A-Za-z0-9._~:/{}-]+$/.test(String(value || '')) && !/\s/.test(String(value || ''));
}

export function normalizeChappiePassRequest(body: any = {}): any {
  const sessionId = String(body.session_id || body.sessionId || '').trim();
  const webhook = String(body.webhook || '').trim();
  const siteUrlValue = String(body.site_url || body.siteUrl || '').trim();

  if (!sessionId && !webhook && !siteUrlValue) {
    return undefined;
  }

  if (!isChappieSessionId(sessionId)) {
    throw new Error('session_id Chappie Pass inválido.');
  }

  if (!isChappieWebhookEndpoint(webhook)) {
    throw new Error('webhook Chappie Pass inválido.');
  }

  const siteUrl = new URL(siteUrlValue);
  if (!['http:', 'https:'].includes(siteUrl.protocol)) {
    throw new Error('site_url Chappie Pass deve usar HTTP ou HTTPS.');
  }

  const siteOrigin = siteUrl.origin;
  const webhookUrl = new URL(webhook, siteOrigin).toString();
  const listenUrl = String(body.listen_url || body.listenUrl || new URL(
    `${webhook.replace(/\/$/, '')}/${encodeURIComponent(sessionId)}`,
    siteOrigin,
  ).toString());

  return {
    siteUrl: siteOrigin,
    webhook,
    webhookUrl,
    listenUrl,
    sessionId,
  };
}

export function createChappiePassCallbackPayload({ sessionId, phone, authenticated }: any): any {
  return {
    session_id: sessionId,
    phone,
    authenticated: Boolean(authenticated),
  };
}

export async function defaultPostChappiePassCallback({ url, payload }: any): Promise<any> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Falha ao chamar webhook Chappie Pass: HTTP ${response.status}`);
  }

  return response.json().catch(() => ({ ok: true }));
}

export function renderEntryPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Entrar</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: Arial, sans-serif; background: #f7f7f4; color: #161616; }
    main { width: min(100% - 32px, 360px); }
    form { display: grid; gap: 12px; }
    input, button { height: 48px; border-radius: 8px; font-size: 16px; }
    input { border: 1px solid #b9b9b2; padding: 0 14px; background: #fff; }
    button { border: 0; background: #151515; color: #fff; cursor: pointer; }
  </style>
</head>
<body>
  <main>
    <form method="post" action="/magic-link/request">
      <input name="phone" inputmode="tel" autocomplete="tel" placeholder="Telefone" required autofocus>
      <button type="submit">Entrar</button>
    </form>
  </main>
</body>
</html>`;
}

export function renderSentPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Link enviado</title>
</head>
<body>Link enviado.</body>
</html>`;
}

export function renderConfirmPage(token: string): string {
  const escapedToken = JSON.stringify(token);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <title>Confirmar Acesso</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    main {
      width: 100%;
      height: 100%;
    }
    button {
      width: 100%;
      height: 100%;
      border: none;
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #1e293b, #0f172a);
      color: #f8fafc;
      font-size: 28px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      transition: all 0.3s ease;
      user-select: none;
    }
    button:hover {
      background: linear-gradient(135deg, #334155, #1e293b);
    }
    button:active {
      background: #0f172a;
    }
    .icon {
      font-size: 64px;
      margin-bottom: 8px;
      animation: bounce 2s infinite alternate;
    }
    @keyframes bounce {
      from { transform: translateY(0); }
      to { transform: translateY(-10px); }
    }
    p {
      position: absolute;
      bottom: 40px;
      left: 20px;
      right: 20px;
      margin: 0;
      text-align: center;
      color: #94a3b8;
      font-size: 16px;
      font-weight: 500;
      pointer-events: none;
      line-height: 1.5;
    }
    button:disabled {
      opacity: 0.8;
      cursor: not-allowed;
      background: #0f172a;
    }
  </style>
  <script src="https://unpkg.com/@simplewebauthn/browser/dist/bundle/index.umd.min.js"></script>
</head>
<body>
  <main>
    <button id="confirm" type="button">
      <span class="icon">🛡️</span>
      Toque para Confirmar
    </button>
    <p id="status" role="status">Toque em qualquer lugar da tela para autenticar com biometria / Passkey.</p>
  </main>
  <script>
    const token = ${escapedToken};
    const statusEl = document.getElementById('status');
    const button = document.getElementById('confirm');

    async function postJson(url, body) {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha na confirmação.');
      return payload;
    }

    button.addEventListener('click', async () => {
      button.disabled = true;
      statusEl.textContent = 'Confirmando...';

      try {
        const challenge = await postJson('/magic-link/passkey/options', { token });
        const webauthn = window.SimpleWebAuthnBrowser;
        const credential = challenge.mode === 'register'
          ? await webauthn.startRegistration({ optionsJSON: challenge.options })
          : await webauthn.startAuthentication({ optionsJSON: challenge.options });

        await postJson('/magic-link/passkey/verify', { token, mode: challenge.mode, credential });
        statusEl.textContent = 'Acesso Confirmado com Sucesso!';
        button.innerHTML = '<span class="icon">✅</span> Autenticado!';
      } catch (error) {
        statusEl.textContent = error.message;
        button.disabled = false;
        button.innerHTML = '<span class="icon">❌</span> Tentar Novamente';
      }
    });
  </script>
</body>
</html>`;
}

export function requireForgedSecureSession(req: any, res: any, next: any) {
  if (!req.secureSession || !req.dpop) {
    return res.status(401).json({ error: 'Sessao mTLS e prova DPoP obrigatorias no forge seguro.' });
  }

  return next();
}

export function createWhatsAppSender(options: any = {}) {
  return async () => {};
}

export function createMagicLinkRouter(options: any = {}) {
  const router = express.Router();
  const users = options.users || new Map();
  const links = options.links || new Map();
  const challenges = options.challenges || new Map();
  const accessGrants = options.accessGrants || new Map();
  const secret = options.secret || process.env.MAGIC_LINK_SECRET || 'allascode_dev_secret_key_987654321';
  const origin = options.origin || DEFAULT_ORIGIN;
  const rpId = options.rpId || DEFAULT_RP_ID;
  const rpName = options.rpName || DEFAULT_RP_NAME;
  const publicBaseUrl = options.publicBaseUrl || process.env.PUBLIC_BASE_URL || origin;
  const appBaseUrl = options.appBaseUrl || process.env.MAGIC_LINK_APP_BASE_URL || publicBaseUrl;
  const tokenTtlMs = options.tokenTtlMs || DEFAULT_TOKEN_TTL_MS;
  const accessTtlMs = options.accessTtlMs || DEFAULT_ACCESS_TTL_MS;
  const sendText = options.sendText || createWhatsAppSender(options);
  const confirmPageRenderer = options.renderConfirmPage || renderConfirmPage;
  const buildMagicLink = options.buildMagicLink || (({ publicBaseUrl: baseUrl, token }: any) => (
    `${baseUrl.replace(/\/$/, '')}/magic-link/confirm?token=${encodeURIComponent(token)}`
  ));
  const buildAccessUrl = options.buildAccessUrl || (({ access }: any) => {
    const url = new URL(appBaseUrl);
    url.searchParams.set('auth_access', access);
    return url.toString();
  });
  const issueAccessToken = options.issueAccessToken || ((user: any) => {
    const issuedAt = Date.now();

    return useLinearMaterial(
      crypto.randomBytes(32),
      { label: 'magic-link access token nonce' },
      (nonce) => useLinearMaterial(
        `${user.id}:${issuedAt}:`,
        { label: 'magic-link access token subject' },
        (subject) => crypto
          .createHash('sha256')
          .update(subject)
          .update(nonce)
          .digest('base64url'),
      ),
    );
  });
  const processWhatsappRequest = options.processWhatsappRequest || (async ({ text }: any) => (
    `Resultado do pedido: ${text}`
  ));
  const postChappiePassCallback = options.postChappiePassCallback || defaultPostChappiePassCallback;

  function sign(payload: string) {
    return useLinearMaterial(secret, { label: 'magic-link HMAC secret' }, (secretMaterial) => (
      useLinearMaterial(payload, { label: 'magic-link HMAC payload' }, (payloadMaterial) => (
        crypto.createHmac('sha256', secretMaterial).update(payloadMaterial).digest('base64url')
      ))
    ));
  }

  function createToken(phone: string, metadata: any = {}) {
    const jti = base64url(crypto.randomBytes(32));
    const expiresAt = Date.now() + tokenTtlMs;
    const phoneHash = useLinearMaterial(
      phone,
      { label: 'magic-link phone hash input' },
      (phoneMaterial) => crypto
        .createHash('sha256')
        .update(phoneMaterial)
        .digest('base64url'),
    );
    const payload = base64url(JSON.stringify({
      jti,
      exp: expiresAt,
      phoneHash,
    }));
    const signature = sign(payload);

    links.set(jti, {
      phone,
      expiresAt,
      used: false,
      chappiePass: metadata.chappiePass,
    });

    return `${payload}.${signature}`;
  }

  function readToken(token: string, { allowUsed = false } = {}) {
    if (!token || typeof token !== 'string' || !token.includes('.')) {
      throw new Error('Link inválido.');
    }

    const [payload, signature] = token.split('.');
    if (!safeCompare(sign(payload), signature)) {
      throw new Error('Link inválido.');
    }

    const parsed = useLinearMaterial(
      Buffer.from(payload, 'base64url'),
      { label: 'magic-link token payload' },
      (material) => JSON.parse(material.toString('utf8')),
    );
    const link = links.get(parsed.jti);

    if (!link || link.expiresAt < Date.now() || (!allowUsed && link.used)) {
      throw new Error('Link expirado.');
    }

    const expectedHash = useLinearMaterial(
      link.phone,
      { label: 'magic-link phone validation input' },
      (phoneMaterial) => crypto
        .createHash('sha256')
        .update(phoneMaterial)
        .digest('base64url'),
    );
    if (parsed.exp !== link.expiresAt || parsed.phoneHash !== expectedHash) {
      throw new Error('Link inválido.');
    }

    return { ...link, jti: parsed.jti };
  }

  function getOrCreateUser(phone: string) {
    let user = users.get(phone);

    if (!user) {
      user = {
        id: generateId(),
        phone,
        credentials: [],
        displayName: null,
        awaitingName: false,
        onboarded: false,
        authenticatedAt: null,
        pendingRequests: [],
        encryptionKeyId: base64url(crypto.randomBytes(32)),
      };
      users.set(phone, user);
    }

    return user;
  }

  function pruneAccessGrants() {
    const now = Date.now();
    for (const [access, grant] of accessGrants) {
      if (grant.expiresAt < now || grant.consumed) {
        accessGrants.delete(access);
      }
    }
  }

  async function createAccessGrant({ req, user }: any) {
    pruneAccessGrants();
    const access = base64url(crypto.randomBytes(32));
    const username = user.displayName || user.phone;
    const sessionBinding = req.secureSession && options.bindSecureSession
      ? options.bindSecureSession({ req, user })
      : null;
    const token = await issueAccessToken(user, {
      req,
      secureSession: req.secureSession,
      sessionBinding,
    });
    const expiresAt = Date.now() + accessTtlMs;
    const accessUrl = buildAccessUrl({ access, expiresAt, req, user });

    accessGrants.set(access, {
      access,
      token,
      username,
      userId: user.id,
      phone: user.phone,
      expiresAt,
      consumed: false,
      sessionBinding,
    });

    return {
      access,
      accessUrl,
      expiresAt,
      username,
      sessionBinding,
    };
  }

  async function sendLoginConfirmation({ phone, accessUrl }: any) {
    try {
      await sendText({
        number: phone,
        text: `Login confirmado. Acesse o sistema por este link unico: ${accessUrl}`,
      });
      return true;
    } catch (error: any) {
      console.log(`AVISO: Falha ao enviar confirmacao de login por WhatsApp: ${error.message}`);
      return false;
    }
  }

  async function processPendingWhatsappRequests(user: any) {
    const pending = user.pendingRequests.splice(0);
    const results = [];

    for (const request of pending) {
      const result = await processWhatsappRequest({
        phone: user.phone,
        text: request.text,
        user,
        request,
      });

      await sendText({
        number: user.phone,
        text: result,
      });
      results.push({ id: request.id, result });
    }

    return results;
  }

  async function notifyChappiePassCallback(link: any) {
    if (!link.chappiePass) {
      return false;
    }

    const payload = createChappiePassCallbackPayload({
      sessionId: link.chappiePass.sessionId,
      phone: link.phone,
      authenticated: true,
    });

    try {
      await postChappiePassCallback({
        url: link.chappiePass.webhookUrl,
        payload,
        link,
      });
      return true;
    } catch (error: any) {
      console.log(`AVISO: Falha ao chamar webhook Chappie Pass: ${error.message}`);
      return false;
    }
  }

  async function completePasskey(phone: string) {
    const user = getOrCreateUser(phone);

    if (!user.onboarded && !user.awaitingName) {
      user.awaitingName = true;
      await sendText({
        number: phone,
        text: 'Olá, como você gostaria que eu te chamasse?',
      });
    }

    return { onboarded: user.onboarded, awaitingName: user.awaitingName };
  }

  router.get('/', (_req: any, res: any) => {
    res.type('html').send(renderEntryPage());
  });

  router.post('/request', async (req: any, res: any) => {
    try {
      const phone = normalizePhone(req.body.phone || req.body.number);
      const chappiePass = normalizeChappiePassRequest(req.body);
      const token = createToken(phone, { chappiePass });
      const magicLink = buildMagicLink({ publicBaseUrl, token, req, phone });

      let sentViaWhatsapp = true;
      try {
        await sendText({ number: phone, text: magicLink });
      } catch (wsError) {
        sentViaWhatsapp = false;
        console.log("\n========================================");
        console.log("AVISO: Falha ao enviar por WhatsApp. A API do WhatsApp (porta 8008) está offline.");
        console.log(`TELEFONE: ${phone}`);
        console.log(`MAGIC LINK: ${magicLink}`);
        console.log("========================================\n");
      }

      if (req.is('application/json') || req.headers['content-type']?.includes('application/json')) {
        return res.json({ sent: true, sentViaWhatsapp, link: magicLink });
      }

      return res.type('html').send(renderSentPage() + `<br><br><div style="font-family:sans-serif;padding:20px;background:#eee;border-radius:8px;"><strong>Modo de Desenvolvimento:</strong><br>Como o WhatsApp pode estar offline, use este link para testar:<br><a href="${magicLink}">${magicLink}</a></div>`);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.get('/confirm', (req: any, res: any) => {
    try {
      const token = String(req.query.token || '');
      readToken(token, { allowUsed: true });
      return res.type('html').send(confirmPageRenderer(token));
    } catch (error: any) {
      return res.status(400).send(error.message);
    }
  });

  router.post('/passkey/options', async (req: any, res: any) => {
    try {
      const link = readToken(req.body.token);
      const user = getOrCreateUser(link.phone);
      const webauthn = await getWebAuthnServer();

      if (user.credentials.length === 0) {
        const optionsJSON = await webauthn.generateRegistrationOptions({
          rpName,
          rpID: rpId,
          userID: new TextEncoder().encode(user.id),
          userName: user.phone,
          userDisplayName: user.displayName || user.phone,
          attestationType: 'none',
          excludeCredentials: user.credentials.map((credential: any) => ({
            id: credential.id,
            transports: credential.transports,
          })),
          authenticatorSelection: {
            residentKey: 'preferred',
            userVerification: 'preferred',
          },
        });

        challenges.set(link.phone, { mode: 'register', challenge: optionsJSON.challenge, jti: link.jti });
        return res.json({ mode: 'register', options: optionsJSON });
      }

      const optionsJSON = await webauthn.generateAuthenticationOptions({
        rpID: rpId,
        allowCredentials: user.credentials.map((credential: any) => ({
          id: credential.id,
          transports: credential.transports,
        })),
        userVerification: 'preferred',
      });

      challenges.set(link.phone, { mode: 'login', challenge: optionsJSON.challenge, jti: link.jti });
      return res.json({ mode: 'login', options: optionsJSON });
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/passkey/verify', async (req: any, res: any) => {
    try {
      const link = readToken(req.body.token);
      const user = getOrCreateUser(link.phone);
      const challenge = challenges.get(link.phone);

      if (!challenge || challenge.jti !== link.jti || challenge.mode !== req.body.mode) {
        return res.status(400).json({ error: 'Desafio de passkey inválido.' });
      }

      const webauthn = await getWebAuthnServer();

      if (challenge.mode === 'register') {
        const verification = await webauthn.verifyRegistrationResponse({
          response: req.body.credential,
          expectedChallenge: challenge.challenge,
          expectedOrigin: origin,
          expectedRPID: rpId,
        });

        if (!verification.verified || !verification.registrationInfo) {
          return res.status(400).json({ error: 'Falha ao registrar passkey.' });
        }

        const { credential } = verification.registrationInfo;
        user.credentials.push({
          id: credential.id,
          publicKey: credential.publicKey,
          counter: credential.counter,
          transports: req.body.credential.response?.transports || [],
        });
      } else {
        const credential = user.credentials.find((item: any) => item.id === req.body.credential.id);

        if (!credential) {
          return res.status(400).json({ error: 'Credencial não reconhecida.' });
        }

        const verification = await webauthn.verifyAuthenticationResponse({
          response: req.body.credential,
          expectedChallenge: challenge.challenge,
          expectedOrigin: origin,
          expectedRPID: rpId,
          credential: {
            id: credential.id,
            publicKey: credential.publicKey,
            counter: credential.counter,
            transports: credential.transports,
          },
        });

        if (!verification.verified) {
          return res.status(400).json({ error: 'Falha ao autenticar passkey.' });
        }

        credential.counter = verification.authenticationInfo.newCounter;
      }

      links.get(link.jti).used = true;
      challenges.delete(link.phone);
      const onboarding = await completePasskey(link.phone);
      user.authenticatedAt = Date.now();
      const access = await createAccessGrant({ req, user });
      const confirmationSent = await sendLoginConfirmation({
        phone: link.phone,
        accessUrl: access.accessUrl,
      });
      const pendingResults = await processPendingWhatsappRequests(user);
      const chappiePassNotified = await notifyChappiePassCallback(link);

      return res.json({
        verified: true,
        ...onboarding,
        accessUrl: access.accessUrl,
        accessExpiresAt: access.expiresAt,
        deviceId: access.sessionBinding?.deviceId,
        sessionId: access.sessionBinding?.sessionId,
        username: access.username,
        loginConfirmationSent: confirmationSent,
        pendingProcessed: pendingResults.length,
        chappiePassNotified,
      });
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/access/consume', async (req: any, res: any) => {
    try {
      pruneAccessGrants();
      const access = String(req.body.access || req.query.access || '');
      const grant = accessGrants.get(access);

      if (!grant || grant.expiresAt < Date.now() || grant.consumed) {
        return res.status(400).json({ error: 'URL de acesso invalida ou expirada.' });
      }

      const sessionBinding = verifyAccessGrantBinding(grant, {
        session: req.secureSession,
        dpop: req.dpop,
      });

      grant.consumed = true;
      accessGrants.delete(access);

      const payload: any = {
        token: grant.token,
        username: grant.username,
        userId: grant.userId,
      };

      if (sessionBinding) {
        payload.phone = grant.phone;
        payload.sessionId = sessionBinding.sessionId;
        payload.deviceId = sessionBinding.deviceId;
      }

      return res.json(payload);
    } catch (error: any) {
      return res.status(error.statusCode || 400).json({ error: error.message });
    }
  });

  router.post('/passkey/complete', async (req: any, res: any) => {
    try {
      const phone = normalizePhone(req.body.phone || req.body.number);
      return res.json(await completePasskey(phone));
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/whatsapp/webhook', async (req: any, res: any) => {
    try {
      const phone = normalizePhone(req.body.phone || req.body.number);
      const text = String(req.body.text || '').trim();
      const user = getOrCreateUser(phone);

      if (user.awaitingName && text) {
        user.displayName = text.slice(0, 80);
        user.awaitingName = false;
        user.onboarded = true;

        await sendText({
          number: phone,
          text: 'Nosso sistema não pede nenhum dado pessoal. Quando pedirmos, é porque 1 serviço externo está requisitando, e todas suas conversas são salvas criptografadas com uma chave que é única sua.',
        });

        return res.json({ received: true, onboarded: true });
      }

      if (text && !user.authenticatedAt) {
        user.pendingRequests.push({
        id: generateId(),
          text,
          createdAt: Date.now(),
        });

        const token = createToken(phone);
        const magicLink = buildMagicLink({ publicBaseUrl, token, req, phone });
        await sendText({
          number: phone,
          text: `Confirme sua autenticacao para processar seu pedido: ${magicLink}`,
        });

        return res.json({ received: true, pendingAuth: true });
      }
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  });

  return router;
}
