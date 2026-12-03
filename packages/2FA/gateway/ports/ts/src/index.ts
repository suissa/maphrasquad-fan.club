import express from 'express';
import * as http from 'node:http';
import { Server } from 'socket.io';
import cors from 'cors';
import * as jwt from 'jsonwebtoken';

import { router as authRouter, JWT_SECRET } from './auth';
import { createMagicLinkRouter } from './magic-link';
import { authMiddleware, verifySocketToken } from './authMiddleware';
import { createSecureMagicLinkRuntime } from './secure-magic-link';
import { createSessionBoundClaims } from './sessionProof';

export * from './forger';

const DEFAULT_UI_ORIGIN = process.env.UI_ORIGIN || 'http://localhost:5173';
const DEFAULT_SECURE_PUBLIC_BASE_URL = `${DEFAULT_UI_ORIGIN.replace(/\/$/, '')}/secure-magic-link`;

export function issueJwtForMagicLinkUser(user: any, context: any = {}) {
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

export function createSharedMagicLinkState() {
  return {
    users: new Map(),
    links: new Map(),
    challenges: new Map(),
    accessGrants: new Map(),
  };
}

export function createGatewayApp({ magicLinkState, secureRuntime }: any = {}) {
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

export function createSecureMagicLinkApp({ magicLinkState, secureRuntime }: any = {}) {
  const app = express();
  const state = magicLinkState || createSharedMagicLinkState();

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.get(
    '/auth/me',
    secureRuntime.requireMtlsSession({ requireDpop: () => true }),
    authMiddleware(JWT_SECRET, { requireSessionProof: true }),
    (req: any, res: any) => res.json({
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
    bindSecureSession: ({ req, user }: any) => secureRuntime.bindSessionIdentity(req.secureSession, { user }),
    issueAccessToken: issueJwtForMagicLinkUser,
    origin: DEFAULT_UI_ORIGIN,
    rpId: process.env.RP_ID || 'localhost',
    renderConfirmPage: secureRuntime.renderSecurePasskeyPage,
  }));

  return app;
}

export function getSocketPeerCommonName(socket: any): string {
  const certificate = socket.request?.socket?.getPeerCertificate?.();
  return certificate?.subject?.CN || '';
}

export function getSocketDpopUrl(socket: any): string {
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

export function attachSignaling(server: any, options: any = {}) {
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.use((socket: any, next: any) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error('Autenticação necessária'));
    }

    let proof: any = {};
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
      } catch (error: any) {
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

  io.on('connection', (socket: any) => {
    console.log(`Usuário conectado: ${socket.user.username} (${socket.id})`);

    socket.on('join-room', (roomId: string, userId: string) => {
      socket.join(roomId);
      console.log(`Usuário ${socket.user.username} (${socket.id}) entrou na sala ${roomId}`);
      socket.to(roomId).emit('user-connected', userId);

      socket.on('disconnect', () => {
        console.log(`Usuário ${socket.user.username} (${socket.id}) desconectado da sala ${roomId}`);
        socket.to(roomId).emit('user-disconnected', userId);
      });
    });

    socket.on('signal', (data: any) => {
      socket.to(data.to).emit('signal', {
        from: data.from,
        signal: data.signal,
      });
    });
  });

  return io;
}

export async function createGateway(options: any = {}) {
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

export async function forge(config: any = {}) {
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
        sessionHandler: (_req: any, res: any) => res.status(404).json({ error: 'mTLS/DPoP desabilitado neste Agent.' }),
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

  const secureRuntime = config.secureRuntime || await (createSecureMagicLinkRuntime as any).forge({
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

(createGateway as any).forge = forge;

export function listen(server: any, port: number, host?: string): Promise<void> {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve();
    });
  });
}

export async function start() {
  const PORT = Number(process.env.PORT || 3001);
  const MTLS_PORT = Number(process.env.MTLS_DPOP_PORT || 3443);
  const MTLS_HOST = process.env.MTLS_DPOP_HOST || 'localhost';
  const gateway = await createGateway();

  await listen(gateway.server, PORT);
  const actualPort = (gateway.server.address() as any).port;
  console.log(`Servidor de sinalização rodando na porta ${actualPort}`);

  try {
    await listen(gateway.mtlsServer, MTLS_PORT, MTLS_HOST);
    const actualMtlsPort = (gateway.mtlsServer.address() as any).port;
    console.log(`Servidor magic-link mTLS + DPoP rodando em https://${MTLS_HOST}:${actualMtlsPort}`);
  } catch (error: any) {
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
