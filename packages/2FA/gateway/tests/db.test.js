const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const {
  createDatabaseStore,
  createSqliteStore,
  createMemoryStore,
} = require('../db');

function runStoreTestSuite(storeName, createStoreFn) {
  test(`${storeName}: User and Credential lifecycle`, async () => {
    const store = await createStoreFn();
    const phone = '5511999998888';
    const userId = crypto.randomUUID();

    // 1. User not found initially
    const initialUser = await store.getUserByPhone(phone);
    assert.equal(initialUser, null);

    // 2. Create user
    const created = await store.createUser({
      id: userId,
      phone,
      displayName: 'Dev User',
      encryptionKeyId: 'test-key-1',
    });
    assert.equal(created.phone, phone);
    assert.equal(created.id, userId);
    assert.equal(created.displayName, 'Dev User');
    assert.equal(created.credentials.length, 0);

    // 3. Add credential (passkey)
    await store.addCredential(userId, {
      id: 'cred-123',
      publicKey: Buffer.from('public-key-bytes').toString('base64url'),
      counter: 0,
      transports: ['internal', 'hybrid'],
    });

    // 4. Retrieve user with credentials
    const userWithCreds = await store.getUserByPhone(phone);
    assert.equal(userWithCreds.credentials.length, 1);
    assert.equal(userWithCreds.credentials[0].id, 'cred-123');
    assert.equal(userWithCreds.credentials[0].counter, 0);
    assert.deepEqual(userWithCreds.credentials[0].transports, ['internal', 'hybrid']);

    // 5. Update credential counter
    await store.updateCredentialCounter('cred-123', 5);
    const updatedUser = await store.getUserByPhone(phone);
    assert.equal(updatedUser.credentials[0].counter, 5);

    // 6. Update user metadata
    await store.updateUser(phone, { displayName: 'Updated Name', onboarded: true });
    const userUpdated = await store.getUserById(userId);
    assert.equal(userUpdated.displayName, 'Updated Name');
    assert.equal(userUpdated.onboarded, true);

    await store.close?.();
  });

  test(`${storeName}: Magic Link lifecycle`, async () => {
    const store = await createStoreFn();
    const jti = 'magic-link-token-123';
    const phone = '5511999997777';
    const expiresAt = Date.now() + 60000;

    await store.createMagicLink({
      jti,
      phone,
      expiresAt,
      chappiePass: { sessionId: 'sess-1' },
    });

    const link = await store.getMagicLink(jti);
    assert.ok(link);
    assert.equal(link.jti, jti);
    assert.equal(link.phone, phone);
    assert.equal(link.used, false);
    assert.equal(link.chappiePass.sessionId, 'sess-1');

    await store.markMagicLinkUsed(jti);
    const usedLink = await store.getMagicLink(jti);
    assert.equal(usedLink.used, true);

    await store.close?.();
  });

  test(`${storeName}: Challenge lifecycle and expiration`, async () => {
    const store = await createStoreFn();
    const phone = '5511999996666';

    await store.setChallenge(phone, {
      mode: 'register',
      challenge: 'challenge-str-xyz',
      jti: 'jti-abc',
      expiresAt: Date.now() + 60000,
    });

    const ch = await store.getChallenge(phone);
    assert.ok(ch);
    assert.equal(ch.mode, 'register');
    assert.equal(ch.challenge, 'challenge-str-xyz');

    await store.deleteChallenge(phone);
    const deletedCh = await store.getChallenge(phone);
    assert.equal(deletedCh, null);

    // Expired challenge
    await store.setChallenge(phone, {
      mode: 'login',
      challenge: 'old-challenge',
      jti: 'jti-old',
      expiresAt: Date.now() - 1000,
    });
    const expiredCh = await store.getChallenge(phone);
    assert.equal(expiredCh, null);

    await store.close?.();
  });

  test(`${storeName}: Access Grant lifecycle`, async () => {
    const store = await createStoreFn();
    const access = 'grant-code-789';

    await store.createAccessGrant({
      access,
      token: 'jwt.token.here',
      username: 'User 789',
      userId: 'user-789',
      phone: '5511999995555',
      expiresAt: Date.now() + 60000,
      sessionBinding: { deviceId: 'dev-1' },
    });

    const grant = await store.getAccessGrant(access);
    assert.ok(grant);
    assert.equal(grant.username, 'User 789');
    assert.equal(grant.consumed, false);
    assert.equal(grant.sessionBinding?.deviceId, 'dev-1');

    const consumed = await store.consumeAccessGrant(access);
    assert.ok(consumed);
    assert.equal(consumed.token, 'jwt.token.here');

    const afterConsume = await store.getAccessGrant(access);
    assert.equal(afterConsume, null);

    await store.close?.();
  });
}

runStoreTestSuite('SQLite Store (:memory:)', () => createSqliteStore({ filename: ':memory:' }));
runStoreTestSuite('Memory Store', () => createMemoryStore());

test('createDatabaseStore factory selects default SQLite driver', async () => {
  const store = await createDatabaseStore({ driver: 'sqlite', sqlite: { filename: ':memory:' } });
  assert.equal(store.driver, 'sqlite');
  await store.close();
});

test('createDatabaseStore factory selects Memory driver', async () => {
  const store = await createDatabaseStore({ driver: 'memory' });
  assert.equal(store.driver, 'memory');
  await store.close();
});
