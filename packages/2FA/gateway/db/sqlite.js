const path = require('node:path');
const fs = require('node:fs');
const Database = require('better-sqlite3');
const { SQLITE_SCHEMA } = require('./schema');

function createSqliteStore(options = {}) {
  const filename = options.filename || ':memory:';

  if (filename !== ':memory:') {
    const dir = path.dirname(path.resolve(filename));
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  const db = new Database(filename);

  db.pragma('foreign_keys = ON');
  if (filename !== ':memory:') {
    try {
      db.pragma('journal_mode = WAL');
    } catch {
      // ignore
    }
  }

  db.exec(SQLITE_SCHEMA);

  function mapUserRow(row) {
    if (!row) return null;
    return {
      id: row.id,
      phone: row.phone,
      displayName: row.display_name,
      awaitingName: Boolean(row.awaiting_name),
      onboarded: Boolean(row.onboarded),
      authenticatedAt: row.authenticated_at,
      encryptionKeyId: row.encryption_key_id,
      pendingRequests: row.pending_requests ? JSON.parse(row.pending_requests) : [],
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      credentials: [], // preenchido via getCredentials
    };
  }

  function mapCredentialRow(row) {
    if (!row) return null;
    return {
      id: row.id,
      publicKey: row.public_key,
      counter: Number(row.counter),
      transports: row.transports ? JSON.parse(row.transports) : [],
      createdAt: row.created_at,
    };
  }

  const stmtGetUserByPhone = db.prepare('SELECT * FROM users WHERE phone = ?');
  const stmtGetUserById = db.prepare('SELECT * FROM users WHERE id = ?');
  const stmtGetCredentialsByUserId = db.prepare('SELECT * FROM passkey_credentials WHERE user_id = ?');
  const stmtInsertUser = db.prepare(`
    INSERT INTO users (id, phone, display_name, awaiting_name, onboarded, authenticated_at, encryption_key_id, pending_requests, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const stmtInsertCredential = db.prepare(`
    INSERT INTO passkey_credentials (id, user_id, public_key, counter, transports, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const stmtUpdateCredentialCounter = db.prepare(`
    UPDATE passkey_credentials SET counter = ? WHERE id = ?
  `);

  const stmtInsertLink = db.prepare(`
    INSERT INTO magic_links (jti, phone, expires_at, used, chappie_pass, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const stmtGetLink = db.prepare('SELECT * FROM magic_links WHERE jti = ?');
  const stmtMarkLinkUsed = db.prepare('UPDATE magic_links SET used = 1 WHERE jti = ?');

  const stmtUpsertChallenge = db.prepare(`
    INSERT INTO challenges (phone, mode, challenge, jti, expires_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(phone) DO UPDATE SET
      mode = excluded.mode,
      challenge = excluded.challenge,
      jti = excluded.jti,
      expires_at = excluded.expires_at
  `);
  const stmtGetChallenge = db.prepare('SELECT * FROM challenges WHERE phone = ?');
  const stmtDeleteChallenge = db.prepare('DELETE FROM challenges WHERE phone = ?');

  const stmtInsertGrant = db.prepare(`
    INSERT INTO access_grants (access, token, username, user_id, phone, expires_at, consumed, session_binding)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const stmtGetGrant = db.prepare('SELECT * FROM access_grants WHERE access = ?');
  const stmtMarkGrantConsumed = db.prepare('UPDATE access_grants SET consumed = 1 WHERE access = ?');
  const stmtDeleteGrant = db.prepare('DELETE FROM access_grants WHERE access = ?');
  const stmtPruneGrants = db.prepare('DELETE FROM access_grants WHERE expires_at < ? OR consumed = 1');
  const stmtPruneChallenges = db.prepare('DELETE FROM challenges WHERE expires_at < ?');

  const store = {
    driver: 'sqlite',
    rawDb: db,

    async getUserByPhone(phone) {
      const row = stmtGetUserByPhone.get(phone);
      if (!row) return null;
      const user = mapUserRow(row);
      const creds = stmtGetCredentialsByUserId.all(user.id);
      user.credentials = creds.map(mapCredentialRow);
      return user;
    },

    async getUserById(id) {
      const row = stmtGetUserById.get(id);
      if (!row) return null;
      const user = mapUserRow(row);
      const creds = stmtGetCredentialsByUserId.all(user.id);
      user.credentials = creds.map(mapCredentialRow);
      return user;
    },

    async createUser(data) {
      const now = Date.now();
      stmtInsertUser.run(
        data.id,
        data.phone,
        data.displayName || null,
        data.awaitingName ? 1 : 0,
        data.onboarded ? 1 : 0,
        data.authenticatedAt || null,
        data.encryptionKeyId || '',
        JSON.stringify(data.pendingRequests || []),
        now,
        now,
      );
      return this.getUserByPhone(data.phone);
    },

    async updateUser(phone, updates = {}) {
      const existing = await this.getUserByPhone(phone);
      if (!existing) throw new Error(`User not found: ${phone}`);

      const merged = { ...existing, ...updates, updatedAt: Date.now() };
      const stmt = db.prepare(`
        UPDATE users SET
          display_name = ?,
          awaiting_name = ?,
          onboarded = ?,
          authenticated_at = ?,
          encryption_key_id = ?,
          pending_requests = ?,
          updated_at = ?
        WHERE phone = ?
      `);

      stmt.run(
        merged.displayName || null,
        merged.awaitingName ? 1 : 0,
        merged.onboarded ? 1 : 0,
        merged.authenticatedAt || null,
        merged.encryptionKeyId || '',
        JSON.stringify(merged.pendingRequests || []),
        merged.updatedAt,
        phone,
      );

      return this.getUserByPhone(phone);
    },

    async addCredential(userId, credential) {
      stmtInsertCredential.run(
        credential.id,
        userId,
        typeof credential.publicKey === 'string'
          ? credential.publicKey
          : Buffer.from(credential.publicKey).toString('base64url'),
        credential.counter || 0,
        JSON.stringify(credential.transports || []),
        Date.now(),
      );
    },

    async updateCredentialCounter(credentialId, newCounter) {
      stmtUpdateCredentialCounter.run(newCounter, credentialId);
    },

    async createMagicLink({ jti, phone, expiresAt, chappiePass }) {
      stmtInsertLink.run(
        jti,
        phone,
        expiresAt,
        0,
        chappiePass ? JSON.stringify(chappiePass) : null,
        Date.now(),
      );
    },

    async getMagicLink(jti) {
      const row = stmtGetLink.get(jti);
      if (!row) return null;
      return {
        jti: row.jti,
        phone: row.phone,
        expiresAt: Number(row.expires_at),
        used: Boolean(row.used),
        chappiePass: row.chappie_pass ? JSON.parse(row.chappie_pass) : undefined,
      };
    },

    async markMagicLinkUsed(jti) {
      stmtMarkLinkUsed.run(jti);
    },

    async setChallenge(phone, { mode, challenge, jti, expiresAt = Date.now() + 5 * 60 * 1000 }) {
      stmtUpsertChallenge.run(phone, mode, challenge, jti, expiresAt);
    },

    async getChallenge(phone) {
      const row = stmtGetChallenge.get(phone);
      if (!row) return null;
      if (row.expires_at < Date.now()) {
        stmtDeleteChallenge.run(phone);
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
      stmtDeleteChallenge.run(phone);
    },

    async createAccessGrant(grant) {
      stmtInsertGrant.run(
        grant.access,
        grant.token,
        grant.username,
        grant.userId,
        grant.phone,
        grant.expiresAt,
        grant.consumed ? 1 : 0,
        grant.sessionBinding ? JSON.stringify(grant.sessionBinding) : null,
      );
    },

    async getAccessGrant(access) {
      const row = stmtGetGrant.get(access);
      if (!row) return null;
      return {
        access: row.access,
        token: row.token,
        username: row.username,
        userId: row.user_id,
        phone: row.phone,
        expiresAt: Number(row.expires_at),
        consumed: Boolean(row.consumed),
        sessionBinding: row.session_binding ? JSON.parse(row.session_binding) : null,
      };
    },

    async consumeAccessGrant(access) {
      const grant = await this.getAccessGrant(access);
      if (!grant) return null;
      stmtMarkGrantConsumed.run(access);
      stmtDeleteGrant.run(access);
      return grant;
    },

    async pruneExpired() {
      const now = Date.now();
      stmtPruneGrants.run(now);
      stmtPruneChallenges.run(now);
    },

    async close() {
      db.close();
    },
  };

  return store;
}

module.exports = {
  createSqliteStore,
};
