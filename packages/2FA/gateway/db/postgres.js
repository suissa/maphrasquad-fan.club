const { Pool } = require('pg');
const { POSTGRES_SCHEMA } = require('./schema');

function createPostgresStore(options = {}) {
  const poolConfig = options.connectionString
    ? { connectionString: options.connectionString }
    : {
        host: options.host || 'localhost',
        port: Number(options.port || 5432),
        user: options.user || 'postgres',
        password: options.password || 'postgres',
        database: options.database || 'chappiepass',
      };

  const pool = new Pool(poolConfig);
  let initialized = false;

  async function ensureInitialized() {
    if (!initialized) {
      await pool.query(POSTGRES_SCHEMA);
      initialized = true;
    }
  }

  function mapUserRow(row) {
    if (!row) return null;
    return {
      id: row.id,
      phone: row.phone,
      displayName: row.display_name,
      awaitingName: Boolean(row.awaiting_name),
      onboarded: Boolean(row.onboarded),
      authenticatedAt: row.authenticated_at ? Number(row.authenticated_at) : null,
      encryptionKeyId: row.encryption_key_id,
      pendingRequests: Array.isArray(row.pending_requests) ? row.pending_requests : [],
      createdAt: Number(row.created_at),
      updatedAt: Number(row.updated_at),
      credentials: [],
    };
  }

  function mapCredentialRow(row) {
    if (!row) return null;
    return {
      id: row.id,
      publicKey: row.public_key,
      counter: Number(row.counter),
      transports: Array.isArray(row.transports) ? row.transports : [],
      createdAt: Number(row.created_at),
    };
  }

  const store = {
    driver: 'postgres',
    rawPool: pool,

    async init() {
      await ensureInitialized();
    },

    async getUserByPhone(phone) {
      await ensureInitialized();
      const res = await pool.query('SELECT * FROM users WHERE phone = $1', [phone]);
      if (res.rows.length === 0) return null;

      const user = mapUserRow(res.rows[0]);
      const credsRes = await pool.query('SELECT * FROM passkey_credentials WHERE user_id = $1', [user.id]);
      user.credentials = credsRes.rows.map(mapCredentialRow);
      return user;
    },

    async getUserById(id) {
      await ensureInitialized();
      const res = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
      if (res.rows.length === 0) return null;

      const user = mapUserRow(res.rows[0]);
      const credsRes = await pool.query('SELECT * FROM passkey_credentials WHERE user_id = $1', [user.id]);
      user.credentials = credsRes.rows.map(mapCredentialRow);
      return user;
    },

    async createUser(data) {
      await ensureInitialized();
      const now = Date.now();
      await pool.query(`
        INSERT INTO users (id, phone, display_name, awaiting_name, onboarded, authenticated_at, encryption_key_id, pending_requests, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      `, [
        data.id,
        data.phone,
        data.displayName || null,
        Boolean(data.awaitingName),
        Boolean(data.onboarded),
        data.authenticatedAt || null,
        data.encryptionKeyId || '',
        JSON.stringify(data.pendingRequests || []),
        now,
        now,
      ]);
      return this.getUserByPhone(data.phone);
    },

    async updateUser(phone, updates = {}) {
      await ensureInitialized();
      const existing = await this.getUserByPhone(phone);
      if (!existing) throw new Error(`User not found: ${phone}`);

      const merged = { ...existing, ...updates, updatedAt: Date.now() };
      await pool.query(`
        UPDATE users SET
          display_name = $1,
          awaiting_name = $2,
          onboarded = $3,
          authenticated_at = $4,
          encryption_key_id = $5,
          pending_requests = $6,
          updated_at = $7
        WHERE phone = $8
      `, [
        merged.displayName || null,
        Boolean(merged.awaitingName),
        Boolean(merged.onboarded),
        merged.authenticatedAt || null,
        merged.encryptionKeyId || '',
        JSON.stringify(merged.pendingRequests || []),
        merged.updatedAt,
        phone,
      ]);

      return this.getUserByPhone(phone);
    },

    async addCredential(userId, credential) {
      await ensureInitialized();
      await pool.query(`
        INSERT INTO passkey_credentials (id, user_id, public_key, counter, transports, created_at)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [
        credential.id,
        userId,
        typeof credential.publicKey === 'string'
          ? credential.publicKey
          : Buffer.from(credential.publicKey).toString('base64url'),
        Number(credential.counter || 0),
        JSON.stringify(credential.transports || []),
        Date.now(),
      ]);
    },

    async updateCredentialCounter(credentialId, newCounter) {
      await ensureInitialized();
      await pool.query(`
        UPDATE passkey_credentials SET counter = $1 WHERE id = $2
      `, [Number(newCounter), credentialId]);
    },

    async createMagicLink({ jti, phone, expiresAt, chappiePass }) {
      await ensureInitialized();
      await pool.query(`
        INSERT INTO magic_links (jti, phone, expires_at, used, chappie_pass, created_at)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [
        jti,
        phone,
        expiresAt,
        false,
        chappiePass ? JSON.stringify(chappiePass) : null,
        Date.now(),
      ]);
    },

    async getMagicLink(jti) {
      await ensureInitialized();
      const res = await pool.query('SELECT * FROM magic_links WHERE jti = $1', [jti]);
      if (res.rows.length === 0) return null;

      const row = res.rows[0];
      return {
        jti: row.jti,
        phone: row.phone,
        expiresAt: Number(row.expires_at),
        used: Boolean(row.used),
        chappiePass: row.chappie_pass || undefined,
      };
    },

    async markMagicLinkUsed(jti) {
      await ensureInitialized();
      await pool.query('UPDATE magic_links SET used = TRUE WHERE jti = $1', [jti]);
    },

    async setChallenge(phone, { mode, challenge, jti, expiresAt = Date.now() + 5 * 60 * 1000 }) {
      await ensureInitialized();
      await pool.query(`
        INSERT INTO challenges (phone, mode, challenge, jti, expires_at)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT(phone) DO UPDATE SET
          mode = EXCLUDED.mode,
          challenge = EXCLUDED.challenge,
          jti = EXCLUDED.jti,
          expires_at = EXCLUDED.expires_at
      `, [phone, mode, challenge, jti, expiresAt]);
    },

    async getChallenge(phone) {
      await ensureInitialized();
      const res = await pool.query('SELECT * FROM challenges WHERE phone = $1', [phone]);
      if (res.rows.length === 0) return null;

      const row = res.rows[0];
      if (Number(row.expires_at) < Date.now()) {
        await this.deleteChallenge(phone);
        return null;
      }

      return {
        phone: row.phone,
        mode: row.mode,
        challenge: row.challenge,
        jti: row.jti,
        expiresAt: Number(row.expires_at),
      };
    },

    async deleteChallenge(phone) {
      await ensureInitialized();
      await pool.query('DELETE FROM challenges WHERE phone = $1', [phone]);
    },

    async createAccessGrant(grant) {
      await ensureInitialized();
      await pool.query(`
        INSERT INTO access_grants (access, token, username, user_id, phone, expires_at, consumed, session_binding)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `, [
        grant.access,
        grant.token,
        grant.username,
        grant.userId,
        grant.phone,
        grant.expiresAt,
        Boolean(grant.consumed),
        grant.sessionBinding ? JSON.stringify(grant.sessionBinding) : null,
      ]);
    },

    async getAccessGrant(access) {
      await ensureInitialized();
      const res = await pool.query('SELECT * FROM access_grants WHERE access = $1', [access]);
      if (res.rows.length === 0) return null;

      const row = res.rows[0];
      return {
        access: row.access,
        token: row.token,
        username: row.username,
        userId: row.user_id,
        phone: row.phone,
        expiresAt: Number(row.expires_at),
        consumed: Boolean(row.consumed),
        sessionBinding: row.session_binding || null,
      };
    },

    async consumeAccessGrant(access) {
      await ensureInitialized();
      const grant = await this.getAccessGrant(access);
      if (!grant) return null;
      await pool.query('UPDATE access_grants SET consumed = TRUE WHERE access = $1', [access]);
      await pool.query('DELETE FROM access_grants WHERE access = $1', [access]);
      return grant;
    },

    async pruneExpired() {
      await ensureInitialized();
      const now = Date.now();
      await pool.query('DELETE FROM access_grants WHERE expires_at < $1 OR consumed = TRUE', [now]);
      await pool.query('DELETE FROM challenges WHERE expires_at < $1', [now]);
    },

    async close() {
      await pool.end();
    },
  };

  return store;
}

module.exports = {
  createPostgresStore,
};
