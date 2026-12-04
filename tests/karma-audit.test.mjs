import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createKarmaStore } from '../server/dist/karma.js';

function setup() {
  const db = new Database(':memory:');
  return { db, karma: createKarmaStore(db) };
}

test('every credited point has immutable proof, rule snapshot and audit event', () => {
  const { db, karma } = setup();
  assert.throws(() => karma.award({
    userId: 'fan-a', eventType: 'valid_play', eventKey: 'unproven-event'
  }), /prova estruturada/);
  const first = karma.award({
    userId: 'fan-a',
    eventType: 'valid_play',
    sourceId: 'song-123',
    eventKey: 'player-session:session-456:valid-play',
    metadata: {
      evidenceRef: 'player-session:session-456',
      verificationMethod: 'trusted_player_completion',
      verifiedBy: 'player-service',
      evidence: { songId: 'song-123', listenedSeconds: 92, thresholdSeconds: 75 }
    }
  });
  const duplicate = karma.award({
    userId: 'fan-a', eventType: 'valid_play', sourceId: 'song-123',
    eventKey: 'player-session:session-456:valid-play',
    metadata: {
      evidenceRef: 'player-session:session-456',
      verificationMethod: 'trusted_player_completion',
      verifiedBy: 'player-service',
      evidence: { songId: 'song-123', listenedSeconds: 92, thresholdSeconds: 75 }
    }
  });
  assert.equal(first.awarded, true);
  assert.equal(first.points, 10);
  assert.equal(duplicate.awarded, false);
  const [entry] = karma.listHistory('fan-a');
  assert.equal(entry.points, 10);
  assert.equal(entry.rule_points, 10);
  assert.equal(entry.verification_status, 'verified');
  assert.equal(entry.verification_method, 'trusted_player_completion');
  assert.equal(entry.verified_by, 'player-service');
  assert.equal(entry.evidence_ref, 'player-session:session-456');
  assert.deepEqual(JSON.parse(entry.proof_json).evidence, {
    songId: 'song-123', listenedSeconds: 92, thresholdSeconds: 75
  });
  const audit = db.prepare('SELECT * FROM karma_audit_events WHERE ledger_id=?').get(entry.id);
  assert.equal(audit.action, 'points_awarded');
  assert.equal(audit.points, 10);
  assert.equal(audit.evidence_ref, 'player-session:session-456');
  assert.throws(() => db.prepare('UPDATE karma_audit_events SET points=0 WHERE id=?').run(audit.id), /append-only/);
  assert.throws(() => db.prepare('DELETE FROM karma_audit_events WHERE id=?').run(audit.id), /append-only/);
  db.close();
});

test('approved claims record reviewer, source evidence and exact awarded value', () => {
  const { db, karma } = setup();
  const claim = karma.submitClaim('fan-b', {
    eventType: 'external_content_share',
    sourceId: 'external-post-789',
    idempotencyKey: 'share:external-post-789',
    details: { url: 'https://example.com/post/789', platform: 'external' }
  });
  karma.reviewClaim(claim.id, 'admin-42', true, 'Link e conteúdo conferidos');
  const [entry] = karma.listHistory('fan-b');
  assert.equal(entry.points, 8);
  assert.equal(entry.verification_method, 'admin_review');
  assert.equal(entry.verified_by, 'admin-42');
  assert.equal(entry.evidence_ref, 'external-post-789');
  const audit = db.prepare('SELECT * FROM karma_audit_events WHERE ledger_id=?').get(entry.id);
  assert.equal(audit.action, 'claim_approved');
  assert.equal(audit.actor_id, 'admin-42');
  assert.equal(audit.claim_id, claim.id);
  db.close();
});

test('reversal is a compensating ledger entry and never edits the original credit', () => {
  const { db, karma } = setup();
  const claim = karma.submitClaim('fan-c', {
    eventType: 'external_content_share',
    sourceId: 'external-post-99',
    idempotencyKey: 'share:external-post-99',
    details: { url: 'https://example.com/posts/99', platform: 'external' }
  });
  karma.reviewClaim(claim.id, 'admin-9', true, 'Conteúdo validado');
  const [original] = karma.listHistory('fan-c');
  const reversal = karma.reverseAward(original.id, 'admin-9', 'Evento identificado como fraudulento');
  assert.equal(reversal.reversed, true);
  db.prepare('UPDATE karma_ledger SET event_key=? WHERE id=?').run('non-deterministic-reversal-key', reversal.ledgerId);
  assert.deepEqual(karma.reverseAward(original.id, 'admin-9', 'Evento identificado como fraudulento'), {
    reversed: false, ledgerId: reversal.ledgerId
  });
  const history = karma.listHistory('fan-c');
  assert.equal(history.length, 2);
  assert.equal(history.find((row) => row.id === original.id).points, 8);
  assert.equal(history.find((row) => row.id === reversal.ledgerId).points, -8);
  assert.equal(karma.userSummary('fan-c').total, 0);
  const reversalAudit = db.prepare('SELECT * FROM karma_audit_events WHERE ledger_id=?').get(reversal.ledgerId);
  assert.equal(reversalAudit.action, 'points_reversed');
  assert.equal(reversalAudit.points, -8);
  assert.equal(reversalAudit.actor_id, 'admin-9');
  assert.equal(reversalAudit.evidence_ref, original.id);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM karma_audit_events WHERE action='points_reversed'").get().n, 1);
  assert.throws(() => karma.reverseAward(reversal.ledgerId, 'admin-9', 'Não reverter reversão'), /somente créditos positivos originais/);
  db.close();
});
