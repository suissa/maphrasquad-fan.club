const { createRouter } = require('./router');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { useLinearMaterial } = require('./mTLS/linearAutoDestroy');
const { isSessionBoundClaims } = require('./sessionProof');

const router = createRouter();

// ─── Configuração ──────────────────────────────────────────────
const JWT_SECRET = process.env.JWT_SECRET || process.env.AUTH_SECRET || useLinearMaterial(
  crypto.randomBytes(32),
  { label: 'JWT secret seed material' },
  (material) => material.toString('hex'),
);
const RP_NAME = 'SonicCall';
const RP_ID = process.env.RP_ID || 'localhost';
const ORIGIN = process.env.ORIGIN || 'http://localhost:5173';

// ─── Armazenamento em memória ──────────────────────────────────
// Em produção, substitua por um banco de dados
const users = new Map();            // username -> { id, username, credentials: [] }
const challenges = new Map();       // username -> currentChallenge

// ─── Lazy-load do @simplewebauthn/server (ESM) ────────────────
let _webauthn = null;
let _helpers = null;

async function getWebAuthn() {
  if (!_webauthn) {
    _webauthn = await import('@simplewebauthn/server');
  }
  return _webauthn;
}

async function getHelpers() {
  if (!_helpers) {
    _helpers = await import('@simplewebauthn/server/helpers');
  }
  return _helpers;
}

// ─── REGISTRO: Gerar opções ────────────────────────────────────
router.post('/register/options', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || typeof username !== 'string' || username.trim().length < 2) {
      return res.status(400).json({ error: 'Username inválido (mínimo 2 caracteres).' });
    }

    const trimmedUsername = username.trim().toLowerCase();
    const { generateRegistrationOptions } = await getWebAuthn();

    // Criar ou reutilizar o usuário
    let user = users.get(trimmedUsername);
    if (!user) {
      user = {
        id: generateId(),
        username: trimmedUsername,
        credentials: [],
      };
      users.set(trimmedUsername, user);
    }

    const options = await generateRegistrationOptions({
      rpName: RP_NAME,
      rpID: RP_ID,
      userID: new TextEncoder().encode(user.id),
      userName: user.username,
      attestationType: 'none',
      excludeCredentials: user.credentials.map(cred => ({
        id: cred.id,
        transports: cred.transports,
      })),
      authenticatorSelection: {
        residentKey: 'preferred',
        userVerification: 'preferred',
      },
    });

    // Guardar challenge para verificação posterior
    challenges.set(trimmedUsername, options.challenge);

    res.json(options);
  } catch (err) {
    console.error('Erro em register/options:', err);
    res.status(500).json({ error: 'Erro interno ao gerar opções de registro.' });
  }
});

// ─── REGISTRO: Verificar resposta ──────────────────────────────
router.post('/register/verify', async (req, res) => {
  try {
    const { username, attestation } = req.body;
    if (!username || !attestation) {
      return res.status(400).json({ error: 'Dados incompletos.' });
    }

    const trimmedUsername = username.trim().toLowerCase();
    const user = users.get(trimmedUsername);
    const expectedChallenge = challenges.get(trimmedUsername);

    if (!user || !expectedChallenge) {
      return res.status(400).json({ error: 'Sessão de registro não encontrada. Tente novamente.' });
    }

    const { verifyRegistrationResponse } = await getWebAuthn();

    const verification = await verifyRegistrationResponse({
      response: attestation,
      expectedChallenge,
      expectedOrigin: ORIGIN,
      expectedRPID: RP_ID,
    });

    if (!verification.verified || !verification.registrationInfo) {
      return res.status(400).json({ error: 'Falha na verificação do registro.' });
    }

    const { credential } = verification.registrationInfo;

    // Salvar a credencial no usuário
    user.credentials.push({
      id: credential.id,
      publicKey: credential.publicKey,
      counter: credential.counter,
      transports: attestation.response?.transports || [],
    });

    // Limpar challenge
    challenges.delete(trimmedUsername);

    res.json({ verified: true, username: user.username });
  } catch (err) {
    console.error('Erro em register/verify:', err);
    res.status(500).json({ error: 'Erro interno ao verificar registro.' });
  }
});

// ─── LOGIN: Gerar opções ───────────────────────────────────────
router.post('/login/options', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ error: 'Username é obrigatório.' });
    }

    const trimmedUsername = username.trim().toLowerCase();
    const user = users.get(trimmedUsername);

    if (!user || user.credentials.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado ou sem passkey registrada.' });
    }

    const { generateAuthenticationOptions } = await getWebAuthn();

    const options = await generateAuthenticationOptions({
      rpID: RP_ID,
      allowCredentials: user.credentials.map(cred => ({
        id: cred.id,
        transports: cred.transports,
      })),
      userVerification: 'preferred',
    });

    challenges.set(trimmedUsername, options.challenge);

    res.json(options);
  } catch (err) {
    console.error('Erro em login/options:', err);
    res.status(500).json({ error: 'Erro interno ao gerar opções de login.' });
  }
});

// ─── LOGIN: Verificar asserção ─────────────────────────────────
router.post('/login/verify', async (req, res) => {
  try {
    const { username, assertion } = req.body;
    if (!username || !assertion) {
      return res.status(400).json({ error: 'Dados incompletos.' });
    }

    const trimmedUsername = username.trim().toLowerCase();
    const user = users.get(trimmedUsername);
    const expectedChallenge = challenges.get(trimmedUsername);

    if (!user || !expectedChallenge) {
      return res.status(400).json({ error: 'Sessão de login não encontrada.' });
    }

    // Encontrar a credencial que corresponde à asserção
    const credential = user.credentials.find(
      cred => cred.id === assertion.id
    );

    if (!credential) {
      return res.status(400).json({ error: 'Credencial não reconhecida.' });
    }

    const { verifyAuthenticationResponse } = await getWebAuthn();

    const verification = await verifyAuthenticationResponse({
      response: assertion,
      expectedChallenge,
      expectedOrigin: ORIGIN,
      expectedRPID: RP_ID,
      credential: {
        id: credential.id,
        publicKey: credential.publicKey,
        counter: credential.counter,
        transports: credential.transports,
      },
    });

    if (!verification.verified) {
      return res.status(400).json({ error: 'Falha na autenticação.' });
    }

    // Atualizar o counter para prevenir replay attacks
    credential.counter = verification.authenticationInfo.newCounter;

    // Limpar challenge
    challenges.delete(trimmedUsername);

    // Gerar JWT
    const token = jwt.sign(
      { username: user.username, userId: user.id },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ verified: true, token, username: user.username });
  } catch (err) {
    console.error('Erro em login/verify:', err);
    res.status(500).json({ error: 'Erro interno ao verificar login.' });
  }
});

// ─── Obter usuário atual ───────────────────────────────────────
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    if (isSessionBoundClaims(decoded)) {
      return res.status(401).json({ error: 'Token exige sessao mTLS e prova DPoP no gateway seguro.' });
    }
    res.json({ username: decoded.username, userId: decoded.userId });
  } catch {
    res.status(401).json({ error: 'Token inválido ou expirado.' });
  }
});

// Exportar o router e o JWT_SECRET para uso no middleware do Socket.io
module.exports = { router, JWT_SECRET };
const { generateId } = require('../../Tools/one-eventsourcing-4-all/dist/index.js');
