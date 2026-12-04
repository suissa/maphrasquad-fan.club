import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createOfficialIntegrations, normalizeOfficialUrl } from '../server/dist/integrations.js';

test('official post URLs accept only HTTPS links from the expected platform', () => {
  assert.equal(normalizeOfficialUrl('youtube', 'https://www.youtube.com/watch?v=abc'), 'https://www.youtube.com/watch?v=abc');
  assert.equal(normalizeOfficialUrl('instagram', 'https://www.instagram.com/p/abc/'), 'https://www.instagram.com/p/abc/');
  assert.equal(normalizeOfficialUrl('tiktok', 'https://www.tiktok.com/@maphra/video/123'), 'https://www.tiktok.com/@maphra/video/123');
  assert.equal(normalizeOfficialUrl('youtube', 'http://www.youtube.com/watch?v=abc'), null);
  assert.equal(normalizeOfficialUrl('youtube', 'https://youtube.com.evil.example/watch?v=abc'), null);
  assert.equal(normalizeOfficialUrl('instagram', 'https://example.com/post/abc'), null);
});

test('integration status is observable without exposing credentials and feed starts empty', () => {
  const db = new Database(':memory:');
  const integrations = createOfficialIntegrations(db);
  assert.deepEqual(integrations.feed(), []);
  const status = integrations.status();
  assert.deepEqual(status.map((entry) => entry.platform), ['youtube', 'instagram', 'tiktok']);
  assert.ok(status.every((entry) => typeof entry.configured === 'boolean'));
  assert.ok(status.every((entry) => !Object.hasOwn(entry, 'token')));
  db.close();
});
