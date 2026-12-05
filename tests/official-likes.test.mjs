import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  DEFAULT_REWARD,
  MAX_REWARD,
  OfficialLikeError,
  cleanProofUrl,
  cleanReward,
  createOfficialLikeStore,
  isOfficialAccount,
  isOfficialTarget,
  officialIdentity
} from '../server/dist/official-likes.js';

function setup() {
  const db = new Database(':memory:');
  const store = createOfficialLikeStore(db);
  return { db, store };
}

const input = (overrides = {}) => ({
  account: 'instagram',
  targetType: 'post',
  targetId: 'post-123',
  proofUrl: 'https://www.instagram.com/p/ABC123/',
  submittedBy: 'u:ana',
  ...overrides
});

test('registro nasce pending com recompensa zero (a proposta de 1.000 nao e regra ativa)', () => {
  const { store } = setup();
  const like = store.submit(input());
  assert.equal(like.status, 'pending');
  assert.equal(like.rewardPoints, DEFAULT_REWARD);
  assert.equal(DEFAULT_REWARD, 0);
  assert.equal(like.reviewedAt, null);
});

test('prova precisa vir da plataforma oficial declarada e em https', () => {
  const { store } = setup();
  assert.throws(() => store.submit(input({ account: 'youtube', proofUrl: 'https://www.instagram.com/p/ABC123/' })), /plataforma youtube/);
  assert.throws(() => store.submit(input({ proofUrl: 'http://www.instagram.com/p/ABC123/' })), /https/);
  assert.throws(() => store.submit(input({ proofUrl: 'nao-e-url' })), /URL do post oficial/);
  assert.throws(() => store.submit(input({ proofUrl: 'https://insta.example.com/p/ABC' })), /plataforma instagram/);
  assert.equal(cleanProofUrl('https://www.instagram.com/p/ABC123/#comments', 'instagram'), 'https://www.instagram.com/p/ABC123/');
  assert.equal(cleanProofUrl('https://x.com/maphra/status/1', 'x'), 'https://x.com/maphra/status/1');
});

test('plataforma, alvo e identidade sao validados', () => {
  const { store } = setup();
  assert.equal(isOfficialAccount('tiktok'), true);
  assert.equal(isOfficialAccount('facebook'), false);
  assert.equal(isOfficialTarget('ranking'), true);
  assert.equal(isOfficialTarget('profile'), false);
  assert.equal(officialIdentity('u:abc'), 'u:abc');
  assert.equal(officialIdentity('abc'), '');
  assert.throws(() => store.submit(input({ account: 'facebook' })), /plataforma oficial invalida/);
  assert.throws(() => store.submit(input({ targetType: 'profile' })), /tipo de alvo invalido/);
  assert.throws(() => store.submit(input({ submittedBy: '' })), /identidade/);
  assert.throws(() => store.submit(input({ targetId: '' })), /alvo obrigatorio/);
});

test('idempotencia: a mesma interacao oficial nao entra duas vezes', () => {
  const { store } = setup();
  store.submit(input());
  assert.throws(() => store.submit(input({ submittedBy: 'u:bruno' })), (error) => error instanceof OfficialLikeError && error.status === 409);
  // mesma prova em alvo diferente e permitida
  assert.equal(store.submit(input({ targetId: 'post-456' })).status, 'pending');
});

test('revisao exige admin, aceita recompensa configuravel dentro do limite', () => {
  const { store } = setup();
  const like = store.submit(input());
  assert.throws(() => store.review(like.id, 'approve', ''), /identidade/);
  assert.throws(() => store.review(like.id, 'promote', 'u:admin'), /acao invalida/);
  assert.throws(() => store.review(like.id, 'approve', 'u:admin', { rewardPoints: MAX_REWARD + 1 }), /entre 0 e 1000/);
  assert.throws(() => store.review(like.id, 'approve', 'u:admin', { rewardPoints: -1 }), /entre 0 e 1000/);
  assert.throws(() => store.review(like.id, 'approve', 'u:admin', { rewardPoints: 1.5 }), /inteiro/);
  const approved = store.review(like.id, 'approve', 'u:admin', { rewardPoints: 300, note: 'print confere' });
  assert.equal(approved.status, 'approved');
  assert.equal(approved.rewardPoints, 300);
  assert.equal(approved.reviewedBy, 'u:admin');
  assert.throws(() => store.review(like.id, 'approve', 'u:admin'), /ja revisado/);
});

test('rejeicao zera a recompensa e guarda o motivo', () => {
  const { store } = setup();
  const like = store.submit(input());
  const rejected = store.review(like.id, 'reject', 'u:admin', { rewardPoints: 500, note: 'conta nao e oficial' });
  assert.equal(rejected.status, 'rejected');
  assert.equal(rejected.rewardPoints, 0);
  assert.equal(rejected.note, 'conta nao e oficial');
  assert.equal(store.list('pending').length, 0);
  assert.equal(store.list('rejected').length, 1);
});

test('recompensa ausente na aprovacao continua zero', () => {
  const { store } = setup();
  const like = store.submit(input());
  assert.equal(store.review(like.id, 'approve', 'u:admin').rewardPoints, 0);
  assert.equal(cleanReward(undefined), 0);
  assert.equal(cleanReward('250'), 250);
});

test('auditoria registra envio, aprovacao e rejeicao', () => {
  const { store } = setup();
  const a = store.submit(input({ targetId: 'post-a' }));
  const b = store.submit(input({ targetId: 'post-b' }));
  store.review(a.id, 'approve', 'u:admin');
  store.review(b.id, 'reject', 'u:admin', { note: 'sem prova' });
  const actions = store.events().map((event) => event.action);
  for (const expected of ['like_submitted', 'like_approved', 'like_rejected']) {
    assert.ok(actions.includes(expected), expected);
  }
});

test('listByUser devolve apenas os envios da propria identidade', () => {
  const { store } = setup();
  const mine = store.submit(input({ targetId: 'post-mine' }));
  store.submit(input({ targetId: 'post-other', submittedBy: 'u:bruno' }));

  const list = store.listByUser('u:ana');
  assert.equal(list.length, 1);
  assert.equal(list[0].id, mine.id);
  assert.equal(list[0].status, 'pending');

  assert.deepEqual(store.listByUser('sem-identidade'), []);
  assert.deepEqual(store.listByUser(''), []);
});
