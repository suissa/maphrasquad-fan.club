import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  VOCAL_DUELS,
  asDuelUserId,
  createVocalDuelStore,
  findDuel,
  isDuelChoice,
} from '../server/dist/vocal-duels.js';

test('vocal duels catalog starts with Chester Bennington and Emily Armstrong and covers 10+ nu metal vocalists', () => {
  assert.ok(VOCAL_DUELS.length >= 20, `expected >= 20 duels, got ${VOCAL_DUELS.length}`);
  assert.equal(VOCAL_DUELS[0]?.id, 'chester-bennington');
  assert.equal(VOCAL_DUELS[1]?.id, 'emily-armstrong');

  const ids = new Set(VOCAL_DUELS.map((d) => d.id));
  for (const required of [
    'nene-royal',
    'courtney-laplante',
    'tatiana-shmayluk',
    'floor-jansen',
    'lena-scissorhands',
    'corey-taylor',
    'serj-tankian',
    'jonathan-davis',
    'chad-gray',
    'chino-moreno',
    'fred-durst',
    'amy-lee',
    'jacoby-shaddix',
    'david-draiman',
  ]) {
    assert.ok(ids.has(required), `missing vocalist duel: ${required}`);
  }

  const nuMetalCount = VOCAL_DUELS.filter((d) => d.category === 'nu-metal').length;
  assert.ok(nuMetalCount >= 10, `expected >= 10 nu-metal duels, got ${nuMetalCount}`);
});

test('vocal duel store persists, updates, clears votes and exposes profile picks', () => {
  const db = new Database(':memory:');
  const store = createVocalDuelStore(db);

  const userA = asDuelUserId('user-a');
  const userB = asDuelUserId('user-b');
  const chester = findDuel('chester-bennington');
  const emily = findDuel('emily-armstrong');
  assert.ok(chester && emily);
  assert.equal(isDuelChoice('maphra'), true);
  assert.equal(isDuelChoice('rival'), true);
  assert.equal(isDuelChoice('other'), false);
  assert.equal(findDuel('nao-existe'), null);

  const v1 = store.vote(userA, chester, 'maphra');
  assert.equal(v1.duel.maphraVotes, 1);
  assert.equal(v1.duel.rivalVotes, 0);
  assert.equal(v1.duel.maphraPercent, 100);
  assert.equal(v1.duel.myChoice, 'maphra');
  assert.equal(v1.summary.myVotes, 1);

  const v2 = store.vote(userB, chester, 'rival');
  assert.equal(v2.duel.maphraVotes, 1);
  assert.equal(v2.duel.rivalVotes, 1);
  assert.equal(v2.duel.maphraPercent, 50);
  assert.equal(v2.duel.rivalPercent, 50);

  // Atualizar escolha de userA para rival
  const v3 = store.vote(userA, chester, 'rival');
  assert.equal(v3.duel.maphraVotes, 0);
  assert.equal(v3.duel.rivalVotes, 2);
  assert.equal(v3.duel.rivalPercent, 100);

  store.vote(userA, emily, 'maphra');
  const picksA = store.profilePicks(userA);
  assert.equal(picksA.total, 2);
  assert.equal(picksA.maphraCount, 1);
  assert.equal(picksA.rivalCount, 1);
  assert.equal(picksA.items[0]?.duelId, 'chester-bennington');
  assert.equal(picksA.items[0]?.choice, 'rival');
  assert.equal(picksA.items[1]?.duelId, 'emily-armstrong');
  assert.equal(picksA.items[1]?.choice, 'maphra');

  // Limpar voto
  const cleared = store.clearVote(userA, emily);
  assert.equal(cleared.duel.myChoice, null);
  assert.equal(store.profilePicks(userA).total, 1);
});
