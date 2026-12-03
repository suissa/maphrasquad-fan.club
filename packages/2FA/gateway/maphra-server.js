/**
 * maphrasquad-br — runner do gateway 2FA no modo passwordless.
 *
 * O index.js original sobe o runtime seguro (mTLS + DPoP), que carrega
 * @peculiar/x509 e estoura (segfault) no WSL. O site usa apenas o fluxo
 * passwordless: WhatsApp -> magic link -> passkey.
 *
 * Env: PORT, PUBLIC_BASE_URL (origem do site), RP_ID, MAGIC_LINK_RP_NAME,
 * EVOLUTION_GO_URL, EVOLUTION_GO_API_KEY, SQLITE_FILE, JWT_SECRET,
 * MAGIC_LINK_SECRET.
 */
require('dotenv').config({ quiet: true });

const http = require('node:http');
const jwt = require('jsonwebtoken');

const { createRouter } = require('./router');
const { router: authRouter, JWT_SECRET } = require('./auth');
const { createMagicLinkRouter } = require('./magic-link');
const { createChannelRouter } = require('./api');
const { createDatabaseStore } = require('./db');

const DEFAULT_PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL || 'http://localhost:8338';

function issueJwtForMagicLinkUser(user) {
  const username = user.displayName || user.phone;
  return jwt.sign({
    sub: user.id,
    tenantId: process.env.AUTH_BOOTSTRAP_TENANT_ID || 'default',
    roles: ['owner'],
    username,
    userId: user.id
  }, JWT_SECRET, { expiresIn: '24h' });
}

async function main() {
  const store = await createDatabaseStore();
  const app = createRouter();
  const state = {
    users: new Map(),
    links: new Map(),
    challenges: new Map(),
    accessGrants: new Map()
  };

  const magicLinkRouter = createMagicLinkRouter({
    ...state,
    store,
    appBaseUrl: DEFAULT_PUBLIC_BASE_URL,
    issueAccessToken: issueJwtForMagicLinkUser,
    origin: process.env.ORIGIN || DEFAULT_PUBLIC_BASE_URL,
    rpId: process.env.RP_ID || 'localhost',
    rpName: process.env.MAGIC_LINK_RP_NAME || 'maphrasquad-br',
    buildMagicLink: ({ token }) => (
      DEFAULT_PUBLIC_BASE_URL.replace(/\/$/, '') + '/conta.html#link=' + encodeURIComponent(token)
    )
  });

  const channelRouter = createChannelRouter();

  app.use('/auth', authRouter);
  app.use('/api', channelRouter);
  app.use('/magic-link', magicLinkRouter);

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      driver: store.driver || 'sqlite',
      uptime: Math.floor(process.uptime())
    });
  });

  const port = Number(process.env.PORT || 3001);
  http.createServer(app).listen(port, () => {
    console.log('gateway 2FA (passwordless) na porta ' + port);
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
