import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createKarmaStore } from '../server/dist/karma.js';

function setup() {
  const db = new Database(':memory:');
  return { db, karma: createKarmaStore(db) };
}

test('reaction discovery canonicalizes URLs and rejects duplicates across tracking parameters', () => {
  const { db, karma } = setup();
  const first = karma.submitReaction('fan-a', {
    url: 'https://www.youtube.com/watch?v=abcDEF12345&utm_source=share',
    title: 'Reação ao cover'
  });
  assert.equal(first.status, 'pending');
  assert.equal(first.platform, 'youtube');
  assert.throws(() => karma.submitReaction('fan-b', {
    url: 'https://youtu.be/abcDEF12345?si=tracking',
    title: 'Mesmo vídeo'
  }), /já foi enviado/);
  db.close();
});

test('reaction submissions accept only supported public HTTPS video URLs', () => {
  const { db, karma } = setup();
  assert.throws(() => karma.submitReaction('fan-a', { url: 'http://youtube.com/watch?v=abcDEF12345', title: 'x' }), /HTTPS/);
  assert.throws(() => karma.submitReaction('fan-a', { url: 'https://example.com/video', title: 'x' }), /não suportada/);
  db.close();
});

test('approved reaction gives discovery points and blocks self-rating', () => {
  const { db, karma } = setup();
  const reaction = karma.submitReaction('fan-a', {
    url: 'https://www.youtube.com/watch?v=abcDEF12345',
    title: 'Reação genuína'
  });
  karma.reviewReaction(reaction.id, 'admin-1', true, 'Reação inédita');
  assert.equal(karma.userSummary('fan-a').total, 10);
  assert.throws(() => karma.rateReaction(reaction.id, 'fan-a', 5), /própria reação/);
  assert.equal(karma.listReactions().length, 1);
  db.close();
});

test('positive rating milestones are unique and award +5 at five and +10 at ten', () => {
  const { db, karma } = setup();
  const reaction = karma.submitReaction('fan-a', {
    url: 'https://www.youtube.com/watch?v=abcDEF12345',
    title: 'Reação da comunidade'
  });
  karma.reviewReaction(reaction.id, 'admin-1', true);
  for (let i = 1; i <= 5; i += 1) karma.rateReaction(reaction.id, 'fan-' + i, 5);
  assert.equal(karma.userSummary('fan-a').total, 15);
  karma.rateReaction(reaction.id, 'fan-1', 2);
  karma.rateReaction(reaction.id, 'fan-1', 5);
  assert.equal(karma.userSummary('fan-a').total, 15);
  for (let i = 6; i <= 10; i += 1) karma.rateReaction(reaction.id, 'fan-' + i, 4);
  assert.equal(karma.userSummary('fan-a').total, 25);
  db.close();
});

test('featured reactions receive a one-time bonus', () => {
  const { db, karma } = setup();
  const reaction = karma.submitReaction('fan-a', {
    url: 'https://www.youtube.com/watch?v=abcDEF12345',
    title: 'Reação em destaque'
  });
  karma.reviewReaction(reaction.id, 'admin-1', true);
  assert.deepEqual(karma.featureReaction(reaction.id), { featured: true });
  assert.deepEqual(karma.featureReaction(reaction.id), { featured: false });
  assert.equal(karma.userSummary('fan-a').total, 30);
  db.close();
});
