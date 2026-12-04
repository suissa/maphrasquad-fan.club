import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createKarmaStore } from '../server/dist/karma.js';

function setup() {
  const db = new Database(':memory:');
  return { db, karma: createKarmaStore(db) };
}

test('seeds the agreed karma rules without overwriting existing configuration', () => {
  const { db, karma } = setup();
  const rules = karma.rules();
  assert.equal(rules.find((r) => r.event_type === 'valid_play').points, 10);
  assert.equal(rules.find((r) => r.event_type === 'song_like').points, 2);
  assert.equal(rules.find((r) => r.event_type === 'visual_guess_correct').enabled, 0);
  db.prepare("UPDATE karma_rules SET points = 17 WHERE event_type = 'valid_play'").run();
  createKarmaStore(db);
  assert.equal(karma.rules().find((r) => r.event_type === 'valid_play').points, 17);
  db.close();
});

test('claims are idempotent and do not award points before review', () => {
  const { db, karma } = setup();
  const input = { eventType: 'external_content_share', sourceId: 'video-1', idempotencyKey: 'share-1',
    details: { url: 'https://youtube.com/watch?v=example' } };
  const first = karma.submitClaim('user-a', input);
  const second = karma.submitClaim('user-a', input);
  assert.equal(first.id, second.id);
  assert.equal(first.status, 'pending');
  assert.equal(karma.userSummary('user-a').total, 0);
  assert.equal(karma.userSummary('user-a').pendingClaims, 1);
  db.close();
});

test('admin approval credits the ledger exactly once; rejection never credits', () => {
  const { db, karma } = setup();
  const claim = karma.submitClaim('user-a', {
    eventType: 'music_review', sourceId: 'post-1', idempotencyKey: 'review-1'
  });
  karma.reviewClaim(claim.id, 'admin-1', true, 'Conteúdo revisado');
  assert.equal(karma.userSummary('user-a').total, 10);
  assert.throws(() => karma.reviewClaim(claim.id, 'admin-1', true), /já foi analisada/);
  const rejected = karma.submitClaim('user-b', {
    eventType: 'post_create', sourceId: 'post-2', idempotencyKey: 'post-2'
  });
  karma.reviewClaim(rejected.id, 'admin-1', false, 'Conteúdo duplicado');
  assert.equal(karma.userSummary('user-b').total, 0);
  db.close();
});

test('public claims cannot forge server-only events', () => {
  const { db, karma } = setup();
  assert.throws(() => karma.submitClaim('user-a', {
    eventType: 'valid_play', idempotencyKey: 'fake-play'
  }), /evento confiável do servidor/);
  db.close();
});

test('trusted server awards are idempotent and reject disabled rules', () => {
  const { db, karma } = setup();
  const awardInput = {
    userId: 'user-a', eventType: 'valid_play', sourceId: 'song-1', eventKey: 'play-1',
    metadata: { evidenceRef: 'player-session-1', verificationMethod: 'trusted_player_completion',
      verifiedBy: 'player-service', evidence: { songId: 'song-1', listenedSeconds: 90 } }
  };
  assert.deepEqual(karma.award(awardInput), { awarded: true, points: 10 });
  assert.deepEqual(karma.award(awardInput), { awarded: false, points: 0 });
  assert.throws(() => karma.award({ userId: 'user-a', eventType: 'visual_guess_correct', eventKey: 'guess-1' }),
    /regra sem pontuação ativa/);
  db.close();
});

test('referral attribution is one-level, unique and rejects self-referral', () => {
  const { db, karma } = setup();
  assert.equal(karma.attributeReferral('user-a', 'user-b'), true);
  assert.equal(karma.attributeReferral('user-c', 'user-b'), false);
  assert.throws(() => karma.attributeReferral('user-a', 'user-a'), /indicação inválida/);
  db.close();
});
