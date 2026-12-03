function createMemoryStore(options = {}) {
  const users = options.users || new Map();
  const links = options.links || new Map();
  const challenges = options.challenges || new Map();
  const accessGrants = options.accessGrants || new Map();

  return {
    driver: 'memory',
    users,
    links,
    challenges,
    accessGrants,

    async getUserByPhone(phone) {
      const user = users.get(phone);
      if (!user) return null;
      return user;
    },

    async getUserById(id) {
      for (const user of users.values()) {
        if (user.id === id) return user;
      }
      return null;
    },

    async createUser(data) {
      const user = {
        id: data.id,
        phone: data.phone,
        credentials: data.credentials || [],
        displayName: data.displayName || null,
        awaitingName: Boolean(data.awaitingName),
        onboarded: Boolean(data.onboarded),
        authenticatedAt: data.authenticatedAt || null,
        pendingRequests: data.pendingRequests || [],
        encryptionKeyId: data.encryptionKeyId || '',
        createdAt: data.createdAt || Date.now(),
        updatedAt: data.updatedAt || Date.now(),
      };
      users.set(data.phone, user);
      return user;
    },

    async updateUser(phone, updates = {}) {
      const user = users.get(phone);
      if (!user) throw new Error(`User not found: ${phone}`);
      Object.assign(user, updates, { updatedAt: Date.now() });
      return user;
    },

    async addCredential(userId, credential) {
      for (const user of users.values()) {
        if (user.id === userId) {
          user.credentials.push(credential);
          return;
        }
      }
    },

    async updateCredentialCounter(credentialId, newCounter) {
      for (const user of users.values()) {
        const cred = user.credentials.find((c) => c.id === credentialId);
        if (cred) {
          cred.counter = newCounter;
          return;
        }
      }
    },

    async createMagicLink({ jti, phone, expiresAt, chappiePass }) {
      links.set(jti, {
        jti,
        phone,
        expiresAt,
        used: false,
        chappiePass,
      });
    },

    async getMagicLink(jti) {
      return links.get(jti) || null;
    },

    async markMagicLinkUsed(jti) {
      const link = links.get(jti);
      if (link) {
        link.used = true;
      }
    },

    async setChallenge(phone, { mode, challenge, jti, expiresAt = Date.now() + 5 * 60 * 1000 }) {
      challenges.set(phone, { mode, challenge, jti, expiresAt });
    },

    async getChallenge(phone) {
      const ch = challenges.get(phone);
      if (!ch) return null;
      if (ch.expiresAt < Date.now()) {
        challenges.delete(phone);
        return null;
      }
      return ch;
    },

    async deleteChallenge(phone) {
      challenges.delete(phone);
    },

    async createAccessGrant(grant) {
      accessGrants.set(grant.access, {
        ...grant,
        consumed: false,
      });
    },

    async getAccessGrant(access) {
      return accessGrants.get(access) || null;
    },

    async consumeAccessGrant(access) {
      const grant = accessGrants.get(access);
      if (!grant) return null;
      grant.consumed = true;
      accessGrants.delete(access);
      return grant;
    },

    async pruneExpired() {
      const now = Date.now();
      for (const [access, grant] of accessGrants) {
        if (grant.expiresAt < now || grant.consumed) {
          accessGrants.delete(access);
        }
      }
      for (const [phone, ch] of challenges) {
        if (ch.expiresAt < now) {
          challenges.delete(phone);
        }
      }
    },

    async close() {
      // noop
    },
  };
}

module.exports = {
  createMemoryStore,
};
