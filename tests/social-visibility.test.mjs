import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canSeePost, validFriendsVisibility, validPostVisibility } from '../server/dist/social.js';

const post = (visibility) => ({
  id: 'p1',
  userId: 'owner-1',
  body: 'texto',
  songId: 'doomed',
  artId: null,
  momentId: null,
  visibility,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: null
});

test('visibilidade aceita apenas public, friends e private', () => {
  assert.equal(validPostVisibility('public'), 'public');
  assert.equal(validPostVisibility('friends'), 'friends');
  assert.equal(validPostVisibility('private'), 'private');
  for (const invalid of ['unlisted', 'PUBLIC', '', null, undefined, 1]) {
    assert.equal(validPostVisibility(invalid), null, String(invalid));
  }
  assert.equal(validFriendsVisibility('public'), 'public');
  assert.equal(validFriendsVisibility('private'), 'private');
  assert.equal(validFriendsVisibility('friends-only'), null);
});

test('post publico aparece para visitante anonimo e para estranho', () => {
  assert.equal(canSeePost(post('public'), 'owner-1', null), true);
  assert.equal(canSeePost(post('public'), 'owner-1', 'stranger-9'), true);
});

test('post de amigos exige vinculo aceito (estranho nao ve)', () => {
  assert.equal(canSeePost(post('friends'), 'owner-1', 'stranger-9'), false);
  assert.equal(canSeePost(post('friends'), 'owner-1', null), false);
});

test('post privado e so do dono', () => {
  assert.equal(canSeePost(post('private'), 'owner-1', 'stranger-9'), false);
  assert.equal(canSeePost(post('private'), 'owner-1', null), false);
  assert.equal(canSeePost(post('private'), 'owner-1', 'owner-1'), true);
});

test('dono sempre ve o proprio post, inclusive de amigos', () => {
  assert.equal(canSeePost(post('friends'), 'owner-1', 'owner-1'), true);
  assert.equal(canSeePost(post('public'), 'owner-2', 'owner-2'), true);
  assert.equal(canSeePost(post('friends'), 'owner-1', 'owner-2'), false);
});

test('autoria do post vem da sessao, nunca do corpo da requisicao', () => {
  const source = readFileSync(new URL('../server/index.ts', import.meta.url), 'utf8');
  const marker = source.indexOf("/* ---------- timeline ---------- */");
  assert.ok(marker > 0, 'bloco da timeline encontrado');
  const block = source.slice(marker, marker + 3000);
  assert.match(block, /const me = session\.user\.id/);
  assert.match(block, /createPost\(me,/);
  assert.doesNotMatch(block, /createPost\(body\.userId/);
  assert.doesNotMatch(block, /createPost\(String\(body\./);
});

test('feed e busca publica so expoem publico e amigos (SQL auditavel)', () => {
  const source = readFileSync(new URL('../server/social.ts', import.meta.url), 'utf8');
  const feed = source.slice(source.indexOf('export function listFeed'), source.indexOf('export function searchPublicPosts'));
  assert.match(feed, /JOIN friendships/);
  assert.match(feed, /p\.visibility IN \('public', 'friends'\)/);
  assert.match(feed, /canSeePost/);
  const search = source.slice(source.indexOf('export function searchPublicPosts'));
  assert.match(search, /canSeePost/);
});
