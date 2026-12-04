import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { getReachMetrics } from '../server/dist/reach.js';

test('reach metrics aggregate anonymous traffic and outbound clicks without exposing visitor IDs', () => {
  const db = new Database(':memory:');
  db.exec(`CREATE TABLE events (
    id INTEGER PRIMARY KEY, ts TEXT NOT NULL, visitor_id TEXT, type TEXT NOT NULL,
    page TEXT, target TEXT, meta TEXT
  )`);
  const insert = db.prepare('INSERT INTO events (ts,visitor_id,type,page,target,meta) VALUES (?,?,?,?,?,?)');
  insert.run(new Date().toISOString(), 'visitor-a', 'pageview', '/', '/', JSON.stringify({ utm_source: 'instagram' }));
  insert.run(new Date().toISOString(), 'visitor-a', 'outbound_click', '/', 'https://youtube.com/@maphra', JSON.stringify({ platform: 'youtube', utm_source: 'instagram' }));
  insert.run(new Date().toISOString(), 'visitor-b', 'pageview', '/', '/', '{}');
  const result = getReachMetrics(db, 30);
  assert.equal(result.totals.events, 3);
  assert.equal(result.totals.uniqueVisitors, 2);
  assert.equal(result.totals.outboundClicks, 1);
  assert.equal(result.outbound[0].key, 'https://youtube.com/@maphra');
  assert.equal(result.sources[0].key, 'instagram');
  assert.equal(JSON.stringify(result).includes('visitor-a'), false);
  db.close();
});
