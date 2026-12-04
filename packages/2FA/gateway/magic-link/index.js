const crypto = require('crypto');
const { createRouter } = require('../router');
const { useLinearMaterial } = require('../mTLS/linearAutoDestroy');
const { verifyAccessGrantBinding } = require('../sessionProof');
const { createEvolutionGoSender } = require('../api');
const { createMemoryStore } = require('../db');
const { createMagicLinkRateLimiter } = require('../rateLimiter');
const { generateId } = require('../../../Tools/one-eventsourcing-4-all/dist/index.js');

const DEFAULT_TOKEN_TTL_MS = 10 * 60 * 1000;
const DEFAULT_ACCESS_TTL_MS = 5 * 60 * 1000;
const DEFAULT_RP_NAME = process.env.MAGIC_LINK_RP_NAME || 'AllasCode';
const DEFAULT_RP_ID = process.env.RP_ID || 'localhost';
const DEFAULT_ORIGIN = process.env.ORIGIN || 'http://localhost:3001';

let webauthnServer = null;

async function getWebAuthnServer() {
  if (!webauthnServer) {
    webauthnServer = await import('@simplewebauthn/server');
  }
  return webauthnServer;
}

function normalizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');

  if (digits.length < 10 || digits.length > 15) {
    throw new Error('Telefone inválido.');
  }

  return digits;
}

// evolution-go entrega eventos no formato
//   { event: "Message", data: { Info: {...}, Message: {...} }, instanceToken, ... }
// enquanto o gateway historicamente recebe { phone|number, text }. As funcoes abaixo
// traduzem o payload do evolution-go sem quebrar o formato simples.
function extractMessageText(message) {
  if (!message || typeof message !== 'object') return '';

  const conversation = message.conversation ?? message.Conversation;
  if (typeof conversation === 'string') return conversation;

  const extended = message.extendedTextMessage || message.ExtendedTextMessage;
  if (extended && typeof extended === 'object') {
    const text = extended.text ?? extended.Text;
    if (typeof text === 'string') return text;
  }

  const buttons = message.buttonsResponseMessage || message.ButtonsResponseMessage;
  if (buttons && typeof buttons === 'object') {
    const text = buttons.selectedDisplayText ?? buttons.SelectedDisplayText;
    if (typeof text === 'string') return text;
  }

  const list = message.listResponseMessage || message.ListResponseMessage;
  if (list && typeof list === 'object') {
    const text = list.title ?? list.Title;
    if (typeof text === 'string') return text;
  }

  return '';
}

function jidToPhone(value) {
  const match = String(value || '').match(/^(\d{8,15})(?::\d+)?@/);
  if (match) return match[1];
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15 ? digits : '';
}

// Retorna { phone, text, fromMe } quando o body vem do evolution-go; senao null.
function normalizeEvolutionGoWebhook(body = {}) {
  const data = body && (body.data || body.Data);
  if (!data || typeof data !== 'object') return null;

  const info = data.Info || data.info;
  if (!info || typeof info !== 'object') return null;

  const event = String(body.event || body.Event || '').toLowerCase();
  if (event && event !== 'message') return null;

  const fromMe = info.IsFromMe === true || info.FromMe === true || info.fromMe === true;
  const jids = [info.Sender, info.Chat, info.SenderAlt, info.sender, info.chat, info.senderAlt];
  const whatsappJid = jids.find((jid) => String(jid || '').includes('@s.whatsapp.net'));
  const phone = jidToPhone(whatsappJid || jids.find(Boolean));
  const text = extractMessageText(data.Message || data.message);

  return { phone, text, fromMe };
}

function base64url(input) {
  return useLinearMaterial(
    input,
    { label: 'base64url input material' },
    (material) => material.toString('base64url'),
  );
}

function safeCompare(a, b) {
  return useLinearMaterial(a, { label: 'constant-time compare left side' }, (left) => (
    useLinearMaterial(b, { label: 'constant-time compare right side' }, (right) => (
      left.length === right.length && crypto.timingSafeEqual(left, right)
    ))
  ));
}

function isChappieSessionId(value) {
  return /^[A-Za-z0-9]{16,256}$/.test(String(value || ''));
}

function isChappieWebhookEndpoint(value) {
  return /^\/(?!\/)[A-Za-z0-9._~:/{}-]+$/.test(String(value || '')) && !/\s/.test(String(value || ''));
}

function normalizeChappiePassRequest(body = {}) {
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

function createChappiePassCallbackPayload({ sessionId, phone, authenticated }) {
  return {
    session_id: sessionId,
    phone,
    authenticated: Boolean(authenticated),
  };
}

async function defaultPostChappiePassCallback({ url, payload }) {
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

function renderEntryPage() {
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

function renderSentPage() {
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

function renderConfirmPage(token) {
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

// A cerimônia WebAuthn é amarrada à origem da PÁGINA que chama navigator.credentials.*:
//   'backend'  -> a própria API serve a página (renderConfirmPage), origem = origin (gateway)
//   'frontend' -> a UI é quem chama navigator.credentials.*, origem = appBaseUrl (ui)
function inferRpId(originStr, defaultVal = 'localhost') {
  if (!originStr) return defaultVal;
  try {
    const url = new URL(originStr);
    return url.hostname || defaultVal;
  } catch {
    return defaultVal;
  }
}

function resolvePasskeyOrigin({ passkeyPage, origin, appBaseUrl, passkeyOrigin }) {
  return passkeyOrigin || (passkeyPage === 'backend' ? origin : appBaseUrl);
}

function requireForgedSecureSession(req, res, next) {
  if (!req.secureSession || !req.dpop) {
    return res.status(401).json({ error: 'Sessao mTLS e prova DPoP obrigatorias no forge seguro.' });
  }

  return next();
}

function createMagicLinkRouter(options = {}) {
  const router = createRouter();
  const store = options.store || createMemoryStore({
    users: options.users,
    links: options.links,
    challenges: options.challenges,
    accessGrants: options.accessGrants,
  });
  router.store = store;

  const secret = options.secret || process.env.MAGIC_LINK_SECRET || 'allascode_dev_secret_key_987654321';
  const origin = options.origin || DEFAULT_ORIGIN;
  const publicBaseUrl = options.publicBaseUrl || process.env.PUBLIC_BASE_URL || origin;
  const appBaseUrl = options.appBaseUrl || process.env.MAGIC_LINK_APP_BASE_URL || publicBaseUrl;
  const tokenTtlMs = options.tokenTtlMs || DEFAULT_TOKEN_TTL_MS;
  const accessTtlMs = options.accessTtlMs || DEFAULT_ACCESS_TTL_MS;
  const sendText = options.sendText || createWhatsAppSender(options);
  const confirmPageRenderer = options.renderConfirmPage || renderConfirmPage;
  // Onde a tela "Entrar" + passkey é renderizada:
  //   'frontend' (padrão) -> o link abre a UI, que mostra o botão e chama a passkey
  //   'backend'           -> o link abre a página HTML servida pela própria API
  const passkeyPage = options.passkeyPage || process.env.MAGIC_LINK_PASSKEY_PAGE || 'frontend';
  const passkeyOrigin = resolvePasskeyOrigin({ passkeyPage, origin, appBaseUrl, passkeyOrigin: options.passkeyOrigin });
  const rpId = options.rpId || process.env.RP_ID || inferRpId(passkeyOrigin, DEFAULT_RP_ID);
  const rpName = options.rpName || DEFAULT_RP_NAME;
  const rateLimiter = options.rateLimiter || createMagicLinkRateLimiter(options.rateLimit);
  const buildMagicLink = options.buildMagicLink || (({ publicBaseUrl: baseUrl, token }) => (
    passkeyPage === 'backend'
      ? `${baseUrl.replace(/\/$/, '')}/magic-link/confirm?token=${encodeURIComponent(token)}`
      : `${appBaseUrl.replace(/\/$/, '')}/?token=${encodeURIComponent(token)}`
  ));
  const buildAccessUrl = options.buildAccessUrl || (({ access }) => {
    const url = new URL(appBaseUrl);
    url.searchParams.set('auth_access', access);
    return url.toString();
  });
  const issueAccessToken = options.issueAccessToken || ((user) => {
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
  const processWhatsappRequest = options.processWhatsappRequest || (async ({ text }) => (
    `Resultado do pedido: ${text}`
  ));
  const postChappiePassCallback = options.postChappiePassCallback || defaultPostChappiePassCallback;

  function sign(payload) {
    return useLinearMaterial(secret, { label: 'magic-link HMAC secret' }, (secretMaterial) => (
      useLinearMaterial(payload, { label: 'magic-link HMAC payload' }, (payloadMaterial) => (
        crypto.createHmac('sha256', secretMaterial).update(payloadMaterial).digest('base64url')
      ))
    ));
  }

  async function createToken(phone, metadata = {}) {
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

    await store.createMagicLink({
      jti,
      phone,
      expiresAt,
      chappiePass: metadata.chappiePass,
    });

    return `${payload}.${signature}`;
  }

  async function readToken(token, { allowUsed = false } = {}) {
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
    const link = await store.getMagicLink(parsed.jti);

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

  async function getOrCreateUser(phone) {
    let user = await store.getUserByPhone(phone);

    if (!user) {
      user = await store.createUser({
        id: generateId(),
        phone,
        credentials: [],
        displayName: null,
        awaitingName: false,
        onboarded: false,
        authenticatedAt: null,
        pendingRequests: [],
        encryptionKeyId: base64url(crypto.randomBytes(32)),
      });
    }

    return user;
  }

  async function pruneAccessGrants() {
    await store.pruneExpired();
  }

  async function createAccessGrant({ req, user }) {
    await pruneAccessGrants();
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

    await store.createAccessGrant({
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

  async function sendLoginConfirmation({ phone, accessUrl }) {
    try {
      await sendText({
        number: phone,
        text: `Login confirmado. Acesse o sistema por este link unico: ${accessUrl}`,
      });
      return true;
    } catch (error) {
      console.log(`AVISO: Falha ao enviar confirmacao de login por WhatsApp: ${error.message}`);
      return false;
    }
  }

  async function processPendingWhatsappRequests(user) {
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

  async function notifyChappiePassCallback(link) {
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
    } catch (error) {
      console.log(`AVISO: Falha ao chamar webhook Chappie Pass: ${error.message}`);
      return false;
    }
  }

  async function completePasskey(phone) {
    const user = await getOrCreateUser(phone);

    if (!user.onboarded && !user.awaitingName) {
      user.awaitingName = true;
      await store.updateUser(phone, { awaitingName: true });
      try {
        await sendText({
          number: phone,
          text: 'Olá, como você gostaria que eu te chamasse?',
        });
      } catch (error) {
        // falha do WhatsApp nao invalida a passkey
        console.log('AVISO: Falha ao enviar a pergunta de nome por WhatsApp: ' + error.message);
      }
    }

    return { onboarded: user.onboarded, awaitingName: user.awaitingName };
  }

  router.get('/', (_req, res) => {
    res.type('html').send(renderEntryPage());
  });

  router.post('/request', rateLimiter, async (req, res) => {
    try {
      const phone = normalizePhone(req.body.phone || req.body.number);
      const chappiePass = normalizeChappiePassRequest(req.body);
      const token = await createToken(phone, { chappiePass });
      const magicLink = buildMagicLink({ publicBaseUrl, token, req, phone });

      let sentViaWhatsapp = true;
      try {
        await sendText({ number: phone, text: magicLink });
      } catch (wsError) {
        sentViaWhatsapp = false;
        if (process.env.NODE_ENV === 'production') {
          console.error(`[WhatsApp] Falha ao enviar para ${phone}: ${wsError.message}`);
          return res.status(502).json({
            error: 'Não foi possível entregar o link via WhatsApp no momento. Verifique o número e tente novamente.',
          });
        }
        console.log("\n========================================");
        console.log("AVISO: Falha ao enviar por WhatsApp. O evolution-go (http://localhost:24000) pode estar offline.");
        console.log(`TELEFONE: ${phone}`);
        console.log(`MAGIC LINK: ${magicLink}`);
        console.log("========================================\n");
      }

      if (req.is('application/json') || req.headers['content-type']?.includes('application/json')) {
        return res.json({ sent: true, sentViaWhatsapp, link: magicLink });
      }

      return res.type('html').send(renderSentPage() + `<br><br><div style="font-family:sans-serif;padding:20px;background:#eee;border-radius:8px;"><strong>Modo de Desenvolvimento:</strong><br>Como o WhatsApp pode estar offline, use este link para testar:<br><a href="${magicLink}">${magicLink}</a></div>`);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.get('/confirm', async (req, res) => {
    try {
      const token = String(req.query.token || '');
      await readToken(token, { allowUsed: true });
      return res.type('html').send(confirmPageRenderer(token));
    } catch (error) {
      return res.status(400).send(error.message);
    }
  });

  router.post('/passkey/options', async (req, res) => {
    try {
      const link = await readToken(req.body.token);
      const user = await getOrCreateUser(link.phone);
      const webauthn = await getWebAuthnServer();

      if (user.credentials.length === 0) {
        const optionsJSON = await webauthn.generateRegistrationOptions({
          rpName,
          rpID: rpId,
          userID: new TextEncoder().encode(user.id),
          userName: user.phone,
          userDisplayName: user.displayName || user.phone,
          attestationType: 'none',
          excludeCredentials: user.credentials.map((credential) => ({
            id: credential.id,
            transports: credential.transports,
          })),
          authenticatorSelection: {
            residentKey: 'preferred',
            userVerification: 'preferred',
          },
        });

        await store.setChallenge(link.phone, { mode: 'register', challenge: optionsJSON.challenge, jti: link.jti });
        return res.json({ mode: 'register', options: optionsJSON });
      }

      const optionsJSON = await webauthn.generateAuthenticationOptions({
        rpID: rpId,
        allowCredentials: user.credentials.map((credential) => ({
          id: credential.id,
          transports: credential.transports,
        })),
        userVerification: 'preferred',
      });

      await store.setChallenge(link.phone, { mode: 'login', challenge: optionsJSON.challenge, jti: link.jti });
      return res.json({ mode: 'login', options: optionsJSON });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/passkey/verify', async (req, res) => {
    try {
      const link = await readToken(req.body.token);
      const user = await getOrCreateUser(link.phone);
      const challenge = await store.getChallenge(link.phone);

      if (!challenge || challenge.jti !== link.jti || challenge.mode !== req.body.mode) {
        return res.status(400).json({ error: 'Desafio de passkey inválido.' });
      }

      const webauthn = await getWebAuthnServer();

      if (challenge.mode === 'register') {
        const verification = await webauthn.verifyRegistrationResponse({
          response: req.body.credential,
          expectedChallenge: challenge.challenge,
          expectedOrigin: passkeyOrigin,
          expectedRPID: rpId,
        });

        if (!verification.verified || !verification.registrationInfo) {
          return res.status(400).json({ error: 'Falha ao registrar passkey.' });
        }

        const { credential } = verification.registrationInfo;
        const newCred = {
          id: credential.id,
          publicKey: typeof credential.publicKey === 'string'
            ? credential.publicKey
            : Buffer.from(credential.publicKey).toString('base64url'),
          counter: credential.counter,
          transports: req.body.credential.response?.transports || [],
        };
        user.credentials.push(newCred);
        await store.addCredential(user.id, newCred);
      } else {
        const credential = user.credentials.find((item) => item.id === req.body.credential.id);

        if (!credential) {
          return res.status(400).json({ error: 'Credencial não reconhecida.' });
        }

        const verification = await webauthn.verifyAuthenticationResponse({
          response: req.body.credential,
          expectedChallenge: challenge.challenge,
          expectedOrigin: passkeyOrigin,
          expectedRPID: rpId,
          credential: {
            id: credential.id,
            publicKey: typeof credential.publicKey === 'string'
              ? new Uint8Array(Buffer.from(credential.publicKey, 'base64url'))
              : credential.publicKey,
            counter: credential.counter,
            transports: credential.transports,
          },
        });

        if (!verification.verified) {
          return res.status(400).json({ error: 'Falha ao autenticar passkey.' });
        }

        credential.counter = verification.authenticationInfo.newCounter;
        await store.updateCredentialCounter(credential.id, credential.counter);
      }

      await store.markMagicLinkUsed(link.jti);
      await store.deleteChallenge(link.phone);
      const onboarding = await completePasskey(link.phone);
      user.authenticatedAt = Date.now();
      await store.updateUser(link.phone, { authenticatedAt: user.authenticatedAt });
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
    } catch (error) {
      console.error('[magic-link/verify] erro:', error);
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/access/consume', async (req, res) => {
    try {
      await store.pruneExpired();
      const access = String(req.body.access || req.query.access || '');
      const grant = await store.consumeAccessGrant(access);

      if (!grant || grant.expiresAt < Date.now()) {
        return res.status(400).json({ error: 'URL de acesso invalida ou expirada.' });
      }

      const sessionBinding = verifyAccessGrantBinding(grant, {
        session: req.secureSession,
        dpop: req.dpop,
      });

      const payload = {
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
    } catch (error) {
      return res.status(error.statusCode || 400).json({ error: error.message });
    }
  });

  router.post('/passkey/complete', async (req, res) => {
    try {
      const phone = normalizePhone(req.body.phone || req.body.number);
      return res.json(await completePasskey(phone));
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  });

  router.post('/whatsapp/webhook', async (req, res) => {
    try {
      const body = req.body || {};
      const evolution = normalizeEvolutionGoWebhook(body);

      if (evolution && evolution.fromMe) {
        return res.json({ received: true, ignored: 'fromMe' });
      }

      const phone = normalizePhone(evolution ? evolution.phone : (body.phone || body.number));
      const text = String(evolution ? evolution.text : (body.text || '')).trim();
      const user = await getOrCreateUser(phone);

      if (user.awaitingName && text) {
        user.displayName = text.slice(0, 80);
        user.awaitingName = false;
        user.onboarded = true;

        await store.updateUser(phone, {
          displayName: user.displayName,
          awaitingName: false,
          onboarded: true,
        });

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

        await store.updateUser(phone, {
          pendingRequests: user.pendingRequests,
        });

        const token = await createToken(phone);
        const magicLink = buildMagicLink({ publicBaseUrl, token, req, phone });
        await sendText({
          number: phone,
          text: `Confirme sua autenticacao para processar seu pedido: ${magicLink}`,
        });

        return res.json({ received: true, pendingAuth: true });
      }

      if (text) {
        const result = await processWhatsappRequest({
          phone,
          text,
          user,
          request: { id: generateId(), text, createdAt: Date.now() },
        });
        await sendText({ number: phone, text: result });

        return res.json({ received: true, processed: true });
      }

      return res.json({ received: true });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  });

  return router;
}

function forge(config = {}) {
  const requireSecureSession = config.requireSecureSession ?? true;
  const router = createRouter();

  router.forgeConfig = {
    mode: requireSecureSession ? 'secure' : 'legacy',
    security: {
      dpop: requireSecureSession,
      mtls: requireSecureSession,
      sessionProof: requireSecureSession,
    },
  };

  if (requireSecureSession) {
    router.use(requireForgedSecureSession);
  }

  router.use(createMagicLinkRouter(config));
  return router;
}

createMagicLinkRouter.forge = forge;

// Envia pelo WhatsApp via evolution-go (../api). Mantém a assinatura histórica
// sendText({ number, text }) usada em todo este módulo; por baixo, traduz para
// o envelope { id, message } do canal e delega ao adapter do evolution-go.
function createWhatsAppSender(options = {}) {
  const sendWhatsAppMessage = options.sendWhatsAppMessage || createEvolutionGoSender(options);

  return async function sendText({ number, text }) {
    return sendWhatsAppMessage({ id: number, message: text });
  };
}

module.exports = {
  createChappiePassCallbackPayload,
  createMagicLinkRouter,
  forge,
  normalizeChappiePassRequest,
  resolvePasskeyOrigin,
  router: createMagicLinkRouter(),
};
