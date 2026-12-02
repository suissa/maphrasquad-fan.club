const express = require('express');
const http = require('node:http');
const { Server } = require('socket.io');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const { router: authRouter, JWT_SECRET } = require('./auth');
const { createMagicLinkRouter } = require('./magic-link');
const { authMiddleware, verifySocketToken } = require('./authMiddleware');
const { createSecureMagicLinkRuntime } = require('./secure-magic-link');
const { createSessionBoundClaims } = require('./sessionProof');

const DEFAULT_UI_ORIGIN = process.env.UI_ORIGIN || 'http://localhost:5173';
const DEFAULT_SECURE_PUBLIC_BASE_URL = `${DEFAULT_UI_ORIGIN.replace(/\/$/, '')}/secure-magic-link`;

function issueJwtForMagicLinkUser(user, context = {}) {
  const username = user.displayName || user.phone;
  const payload = context.secureSession?.deviceId
    ? createSessionBoundClaims({ user, session: context.secureSession })
    : { username, userId: user.id };

  return jwt.sign(
    payload,
    JWT_SECRET,
    { expiresIn: '24h' },
  );
}

function createSharedMagicLinkState() {
  return {
    users: new Map(),
    links: new Map(),
    challenges: new Map(),
    accessGrants: new Map(),
  };
}

function createGatewayApp({ magicLinkState, secureRuntime } = {}) {
  const app = express();
  const state = magicLinkState || createSharedMagicLinkState();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.post('/secure-magic-link/session', secureRuntime.sessionHandler);

  app.use('/auth', authRouter);
  app.use('/magic-link', createMagicLinkRouter({
    ...state,
    appBaseUrl: DEFAULT_UI_ORIGIN,
    issueAccessToken: issueJwtForMagicLinkUser,
    origin: process.env.ORIGIN || 'http://localhost:3001',
  }));

  return { app, magicLinkState: state };
}

function createSecureMagicLinkApp({ magicLinkState, secureRuntime } = {}) {
  const app = express();
  const state = magicLinkState || createSharedMagicLinkState();

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.get(
    '/auth/me',
    secureRuntime.requireMtlsSession({ requireDpop: () => true }),
    authMiddleware(JWT_SECRET, { requireSessionProof: true }),
    (req, res) => res.json({
      username: req.user.username,
      userId: req.user.userId,
      phone: req.user.phone,
      sessionId: req.user.sid,
      deviceId: req.user.deviceId,
    }),
  );
  app.use('/magic-link', secureRuntime.requireMtlsSession(), createMagicLinkRouter({
    ...state,
    publicBaseUrl: process.env.SECURE_PUBLIC_BASE_URL || DEFAULT_SECURE_PUBLIC_BASE_URL,
    appBaseUrl: DEFAULT_UI_ORIGIN,
    buildAccessUrl: secureRuntime.buildAccessUrl,
    buildMagicLink: secureRuntime.buildMagicLink,
    bindSecureSession: ({ req, user }) => secureRuntime.bindSessionIdentity(req.secureSession, { user }),
    issueAccessToken: issueJwtForMagicLinkUser,
    origin: DEFAULT_UI_ORIGIN,
    rpId: process.env.RP_ID || 'localhost',
    renderConfirmPage: secureRuntime.renderSecurePasskeyPage,
  }));

  return app;
}

function getSocketPeerCommonName(socket) {
  const certificate = socket.request?.socket?.getPeerCertificate?.();
  return certificate?.subject?.CN || '';
}

function getSocketDpopUrl(socket) {
  const forwarded = socket.handshake.auth?.dpopHtu ||
    socket.handshake.headers?.['x-dpop-htu'];

  if (forwarded) {
    return String(forwarded);
  }

  const protocol = socket.request?.socket?.encrypted ? 'https' : 'http';
  const host = socket.request?.headers?.host || 'localhost';
  const path = String(socket.request?.url || '/socket.io/').split('?')[0];

  return `${protocol}://${host}${path}`;
}

function attachSignaling(server, options = {}) {
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error('Autenticação necessária'));
    }

    let proof = {};
    if (options.requireSessionProof) {
      try {
        proof = options.secureRuntime.verifyTransportSession({
          clientAuthorized: socket.request?.client?.authorized,
          peerCommonName: getSocketPeerCommonName(socket),
          sessionId: socket.handshake.auth?.sessionId || socket.handshake.query?.sid,
          dpopProof: socket.handshake.auth?.dpop || socket.handshake.headers?.dpop,
          method: 'GET',
          url: getSocketDpopUrl(socket),
        });
      } catch (error) {
        return next(new Error(error.message));
      }
    }

    const user = verifySocketToken(token, JWT_SECRET, {
      requireSessionProof: options.requireSessionProof,
      session: proof.session,
      dpop: proof.dpop,
    });
    if (!user) {
      return next(new Error('Token inválido'));
    }

    socket.user = user;
    socket.secureSession = proof.session;
    return next();
  });

  io.on('connection', (socket) => {
    console.log(`Usuário conectado: ${socket.user.username} (${socket.id})`);

    socket.on('join-room', (roomId, userId) => {
      socket.join(roomId);
      console.log(`Usuário ${socket.user.username} (${socket.id}) entrou na sala ${roomId}`);
      socket.to(roomId).emit('user-connected', userId);

      socket.on('disconnect', () => {
        console.log(`Usuário ${socket.user.username} (${socket.id}) desconectado da sala ${roomId}`);
        socket.to(roomId).emit('user-disconnected', userId);
      });
    });

    socket.on('signal', (data) => {
      socket.to(data.to).emit('signal', {
        from: data.from,
        signal: data.signal,
      });
    });
  });

  return io;
}

async function createGateway(options = {}) {
  const secureRuntime = options.secureRuntime || await createSecureMagicLinkRuntime({
    certDir: options.certDir || process.env.MTLS_DPOP_CERT_DIR,
    host: options.mtlsHost || process.env.MTLS_DPOP_HOST || 'localhost',
    appBaseUrl: DEFAULT_UI_ORIGIN,
  });
  const magicLinkState = options.magicLinkState || createSharedMagicLinkState();
  const { app } = createGatewayApp({ magicLinkState, secureRuntime });
  const server = http.createServer(app);
  const io = attachSignaling(server);
  const secureApp = createSecureMagicLinkApp({ magicLinkState, secureRuntime });
  const mtlsServer = secureRuntime.createMtlsServer(secureApp);
  const secureIo = attachSignaling(mtlsServer, {
    requireSessionProof: true,
    secureRuntime,
  });

  return {
    app,
    io,
    magicLinkState,
    mtlsServer,
    secureApp,
    secureIo,
    secureRuntime,
    server,
  };
}

async function forge(config = {}) {
  const security = {
    magicLink: true,
    passkey: true,
    mtls: config.security?.mtls ?? true,
    dpop: config.security?.dpop ?? true,
    replayRejection: config.security?.replayRejection ?? true,
    sessionProof: config.security?.sessionProof ?? true,
  };
  const secureOnly = config.secureOnly ?? (security.mtls && security.dpop);
  const magicLinkState = config.magicLinkState || createSharedMagicLinkState();

  if (!security.mtls || !security.dpop) {
    const { app } = createGatewayApp({
      magicLinkState,
      secureRuntime: config.secureRuntime || {
        sessionHandler: (_req, res) => res.status(404).json({ error: 'mTLS/DPoP desabilitado neste Agent.' }),
      },
    });
    const server = http.createServer(app);
    const io = attachSignaling(server);

    return {
      app,
      io,
      magicLinkState,
      mode: 'passwordless',
      secureOnly: false,
      security,
      server,
    };
  }

  const secureRuntime = config.secureRuntime || await createSecureMagicLinkRuntime.forge({
    certDir: config.certDir || process.env.MTLS_DPOP_CERT_DIR,
    host: config.mtlsHost || config.host || process.env.MTLS_DPOP_HOST || 'localhost',
    appBaseUrl: config.appBaseUrl || DEFAULT_UI_ORIGIN,
    sessionTtlMs: config.sessionTtlMs,
  });

  if (!secureOnly) {
    const hybridGateway = await createGateway({
      ...config,
      magicLinkState,
      secureRuntime,
    });

    return {
      ...hybridGateway,
      mode: 'hybrid',
      secureOnly: false,
      security,
    };
  }

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.post('/secure-magic-link/session', secureRuntime.sessionHandler);

  const server = http.createServer(app);
  const secureApp = createSecureMagicLinkApp({ magicLinkState, secureRuntime });
  const mtlsServer = secureRuntime.createMtlsServer(secureApp);
  const secureIo = attachSignaling(mtlsServer, {
    requireSessionProof: true,
    secureRuntime,
  });

  return {
    app,
    magicLinkState,
    mode: 'secure',
    mtlsServer,
    secureApp,
    secureIo,
    secureOnly: true,
    secureRuntime,
    security,
    server,
  };
}

createGateway.forge = forge;

function listen(server, port, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve();
    });
  });
}

async function start() {
  const PORT = Number(process.env.PORT || 3001);
  const MTLS_PORT = Number(process.env.MTLS_DPOP_PORT || 3443);
  const MTLS_HOST = process.env.MTLS_DPOP_HOST || 'localhost';
  const gateway = await createGateway();

  await listen(gateway.server, PORT);
  const actualPort = gateway.server.address().port;
  console.log(`Servidor de sinalização rodando na porta ${actualPort}`);

  try {
    await listen(gateway.mtlsServer, MTLS_PORT, MTLS_HOST);
    const actualMtlsPort = gateway.mtlsServer.address().port;
    console.log(`Servidor magic-link mTLS + DPoP rodando em https://${MTLS_HOST}:${actualMtlsPort}`);
  } catch (error) {
    console.error(`Falha ao iniciar mTLS + DPoP em ${MTLS_HOST}:${MTLS_PORT}: ${error.message}`);
  }

  return gateway;
}

if (require.main === module) {
  start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = {
  createGateway,
  createGatewayApp,
  createSecureMagicLinkApp,
  createSharedMagicLinkState,
  forge,
  start,
};
