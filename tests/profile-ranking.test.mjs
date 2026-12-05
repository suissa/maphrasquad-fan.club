import test from 'node:test';
import assert from 'node:assert/strict';
import { countMatchingTopThree, normalizeCompleteRanking } from '../server/dist/profile-ranking.js';

test('accepts only a complete unique ranking of every cover', () => {
  assert.deepEqual(normalizeCompleteRanking(['b', 'a', 'c'], ['a', 'b', 'c']), ['b', 'a', 'c']);
  assert.equal(normalizeCompleteRanking(['b', 'a'], ['a', 'b', 'c']), null);
  assert.equal(normalizeCompleteRanking(['b', 'a', 'a'], ['a', 'b', 'c']), null);
  assert.equal(normalizeCompleteRanking(['b', 'a', 'x'], ['a', 'b', 'c']), null);
  assert.equal(normalizeCompleteRanking(null, ['a']), null);
});

test('counts only other users with the same ordered top three', () => {
  const rows = [
    { user_id: 'self', cover_id: 'a', position: 1 },
    { user_id: 'self', cover_id: 'b', position: 2 },
    { user_id: 'self', cover_id: 'c', position: 3 },
    { user_id: 'same', cover_id: 'a', position: 1 },
    { user_id: 'same', cover_id: 'b', position: 2 },
    { user_id: 'same', cover_id: 'c', position: 3 },
    { user_id: 'reversed', cover_id: 'b', position: 1 },
    { user_id: 'reversed', cover_id: 'a', position: 2 },
    { user_id: 'reversed', cover_id: 'c', position: 3 },
    { user_id: 'partial', cover_id: 'a', position: 1 },
    { user_id: 'partial', cover_id: 'b', position: 2 }
  ];
  assert.equal(countMatchingTopThree(['a', 'b', 'c'], rows, 'self'), 1);
  assert.equal(countMatchingTopThree(['a', 'b'], rows, 'self'), 0);
});
