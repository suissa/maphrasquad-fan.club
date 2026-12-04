import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createReactionMetrics, parseViewCount } from '../server/dist/reaction-metrics.js';

test('parses public view counters and marks rendered text as approximate', () => {
  assert.deepEqual(parseViewCount('1,234 views'), { views: 1234, precision: 'approximate' });
  assert.deepEqual(parseViewCount('1.5M views'), { views: 1500000, precision: 'approximate' });
  assert.equal(parseViewCount('no counter here'), null);
});

test('reaction metrics are scoped to known catalog IDs and expose provenance fields', () => {
  const db = new Database(':memory:');
  const metrics = createReactionMetrics(db, [
    { reactions: [{ id: 'abcdefghijk' }, { id: 'bad-id' }, { id: 'abcdefghijk' }] }
  ]);
  assert.equal(metrics.status().catalogVideos, 1);
  assert.deepEqual(metrics.list(['not-in-catalog']), []);
  assert.deepEqual(metrics.list(), []);
  db.close();
});
