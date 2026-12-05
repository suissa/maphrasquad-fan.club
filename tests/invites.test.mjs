import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  InviteError,
  cleanInviteCode,
  createInviteStore,
  inviteIdentity,
  newInviteCode
} from '../server/dist/invites.js';

function setup() {
  const db = new Database(':memory:');
  const store = createInviteStore(db);
  return { db, store };
}

test('codigo de convite e unico, legivel e normalizado', () => {
  const codes = new Set();
  for (let i = 0; i < 200; i += 1) codes.add(newInviteCode());
  assert.equal(codes.size, 200);
  for (const code of codes) {
    assert.match(code, /^[A-Z2-9]{8}$/);
    assert.equal(code.includes('0'), false);
    assert.equal(code.includes('O'), false);
  }
  assert.equal(cleanInviteCode(' ab12-cd34 '), 'AB12CD34');
  assert.equal(inviteIdentity('u:abc'), 'u:abc');
  assert.equal(inviteIdentity('abc'), '');
});

test('convite nasce ativo com validade, limite de usos e auditoria', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 3, ttlDays: 7 });
  assert.equal(invite.status, 'active');
  assert.equal(invite.maxUses, 3);
  assert.equal(invite.uses, 0);
  assert.match(invite.code, /^[A-Z2-9]{8}$/);
  const days = (Date.parse(invite.expiresAt) - Date.parse(invite.createdAt)) / 86400000;
  assert.ok(days > 6.9 && days < 7.1);
  assert.equal(store.events().some((event) => event.action === 'invite_created'), true);
});

test('limites de uso e validade sao aplicados no servidor', () => {
  const { store } = setup();
  assert.equal(store.create('u:ana', { maxUses: 999 }).maxUses, 50);
  assert.equal(store.create('u:ana', { maxUses: 0 }).maxUses, 1);
  const invite = store.create('u:ana', { maxUses: 1, ttlDays: 1 });
  store.claim(invite.code, 'v:bruno');
  assert.throws(() => store.claim(invite.code, 'v:caio'), /esgotado/);
  const expired = store.create('u:ana', { ttlDays: 1 });
  assert.throws(() => store.claim(expired.code, 'v:caio', new Date(Date.now() + 2 * 86400000)), /expirado/);
});

test('ninguem usa o proprio convite e cada pessoa so tem uma indicacao', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 5 });
  assert.throws(() => store.claim(invite.code, 'u:ana'), /proprio convite/);
  store.claim(invite.code, 'v:bruno');
  const other = store.create('u:ana', { maxUses: 5 });
  assert.throws(() => store.claim(other.code, 'v:bruno'), /ja tem uma indicacao/);
});

test('revogar so funciona para quem criou e bloqueia novas indicacoes', () => {
  const { store } = setup();
  const invite = store.create('u:ana');
  assert.throws(() => store.revoke(invite.code, 'u:outra'), /somente quem criou/);
  const revoked = store.revoke(invite.code, 'u:ana');
  assert.equal(revoked.status, 'revoked');
  assert.throws(() => store.claim(invite.code, 'v:bruno'), /revogado/);
  assert.throws(() => store.revoke(invite.code, 'u:ana'), /ja revogado/);
});

test('indicacao fica pending e so a aprovacao libera o vinculo', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 5 });
  const claim = store.claim(invite.code, 'u:bruno');
  assert.equal(claim.status, 'pending');
  assert.equal(claim.approvedAt, null);
  const approved = store.approve(claim.id, 'u:admin');
  assert.equal(approved.status, 'approved');
  assert.ok(approved.approvedAt);
  assert.equal(approved.approvedBy, 'u:admin');
  assert.throws(() => store.approve(claim.id, 'u:admin'), /ja processada/);
});

test('rejeicao registra motivo e nao conta como indicacao valida', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 5 });
  const claim = store.claim(invite.code, 'u:bruno');
  const rejected = store.reject(claim.id, 'u:admin', 'conta duplicada');
  assert.equal(rejected.status, 'rejected');
  const summary = store.summary('u:ana');
  assert.equal(summary.claims.rejected, 1);
  assert.equal(summary.users, 0);
  assert.equal(store.events().some((event) => event.note === 'conta duplicada'), true);
});

test('resumo do convidante e agregado e nao expoe quem entrou', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 5 });
  const a = store.claim(invite.code, 'u:bruno');
  store.claim(invite.code, 'u:caio');
  store.approve(a.id, 'u:admin');
  const summary = store.summary('u:ana');
  assert.deepEqual(summary, { inviterId: 'u:ana', invites: 1, users: 1, claims: { pending: 1, approved: 1, rejected: 0 } });
  assert.equal(JSON.stringify(summary).includes('bruno'), false);
  assert.equal(JSON.stringify(summary).includes('caio'), false);
});

test('fila administrativa filtra por status e valida identidade', () => {
  const { store } = setup();
  const invite = store.create('u:ana', { maxUses: 5 });
  const a = store.claim(invite.code, 'u:bruno');
  store.claim(invite.code, 'u:caio');
  store.approve(a.id, 'u:admin');
  assert.equal(store.listClaims('pending').length, 1);
  assert.equal(store.listClaims('approved').length, 1);
  assert.equal(store.listClaims(null).length, 2);
  assert.throws(() => store.approve('00000000-0000-0000-0000-000000000000', 'u:admin'), (error) => error instanceof InviteError && error.status === 404);
  assert.throws(() => store.approve(a.id, ''), /identidade/);
});
