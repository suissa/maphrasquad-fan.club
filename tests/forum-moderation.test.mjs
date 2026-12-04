import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createForumStore, ForumError } from '../server/dist/forum.js';

function setup() {
  const db = new Database(':memory:');
  const store = createForumStore(db);
  const alice = { id: 'alice', name: 'Alice', nick: 'alice' };
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão para moderação', body: 'Conteúdo seguro e válido.' }, alice);
  const reply = store.createReply(topic.id, null, 'Resposta para moderação.', alice);
  return { db, store, alice, topic, reply };
}

test('reports are private, validated, deduplicated and auditable', () => {
  const { db, store, topic } = setup();
  const report = store.createReport('topic', topic.id, 'reporter', 'spam', 'Link repetido');
  assert.equal(report.status, 'pending');
  assert.equal(store.listReports().length, 1);
  assert.equal(store.listReports()[0].targetId, topic.id);
  assert.throws(() => store.createReport('topic', topic.id, 'reporter', 'spam', ''),
    (error) => error instanceof ForumError && error.status === 409);
  assert.throws(() => store.createReport('topic', topic.id, 'other', 'invalid', ''),
    (error) => error instanceof ForumError && error.status === 400);
  db.close();
});

test('moderators can resolve reports and preserve reviewer attribution', () => {
  const { db, store, topic } = setup();
  const report = store.createReport('topic', topic.id, 'reporter', 'other', 'Revisar');
  assert.deepEqual(store.resolveReport(report.id, 'review', 'admin'), { ok: true, status: 'reviewed' });
  assert.equal(store.listReports({ status: 'pending' }).length, 0);
  assert.equal(store.listReports({ status: 'reviewed' })[0].reviewedBy, 'admin');
  assert.throws(() => store.resolveReport(report.id, 'dismiss', 'admin'),
    (error) => error instanceof ForumError && error.status === 409);
  assert.equal(store.listModerationEvents().some((event) => event.action === 'reviewed'), true);
  db.close();
});

test('moderators can hide and restore content without deleting its history', () => {
  const { db, store, topic, reply } = setup();
  store.moderateContent('topic', topic.id, 'hide', 'admin', 'Revisão necessária');
  assert.equal(store.getTopic(topic.id), null);
  assert.equal(store.getTopic(topic.id, true).status, 'hidden');
  assert.equal(store.listTopics().total, 0);
  store.moderateContent('topic', topic.id, 'restore', 'admin');
  assert.equal(store.getTopic(topic.id).id, topic.id);

  store.moderateContent('reply', reply.id, 'hide', 'admin');
  assert.equal(store.getReplies(topic.id).length, 0);
  assert.equal(store.getReplies(topic.id, { includeHidden: true })[0].status, 'hidden');
  store.moderateContent('reply', reply.id, 'restore', 'admin');
  assert.equal(store.getReplies(topic.id).length, 1);
  assert.equal(store.listModerationEvents().length, 4);
  db.close();
});

test('remove action is a soft delete and reply counters exclude hidden/deleted replies', () => {
  const { db, store, topic, reply } = setup();
  assert.equal(store.getTopic(topic.id).replyCount, 1);
  store.moderateContent('reply', reply.id, 'hide', 'admin');
  assert.equal(store.getTopic(topic.id).replyCount, 0);
  store.moderateContent('reply', reply.id, 'restore', 'admin');
  assert.equal(store.getTopic(topic.id).replyCount, 1);
  store.moderateContent('reply', reply.id, 'remove', 'admin');
  assert.equal(store.getReplies(topic.id)[0].body, '[resposta removida]');
  assert.equal(store.getTopic(topic.id).replyCount, 0);
  assert.throws(() => store.moderateContent('reply', reply.id, 'restore', 'admin'),
    (error) => error instanceof ForumError && error.status === 409);
  db.close();
});

test('rate limits are separated by action and actor/IP pair', () => {
  const { db, store } = setup();
  for (let i = 0; i < 5; i += 1) assert.equal(store.consumeRateLimit('alice', '127.0.0.1', 'topic').ok, true);
  assert.equal(store.consumeRateLimit('alice', '127.0.0.1', 'topic').ok, false);
  assert.equal(store.consumeRateLimit('alice', '127.0.0.1', 'reply').ok, true);
  assert.equal(store.consumeRateLimit('bob', '127.0.0.1', 'topic').ok, true);
  db.close();
});

test('content validation rejects unsafe URL protocols and excessive links', () => {
  const { db, store, alice } = setup();
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'Conteúdo perigoso', body: 'javascript:alert(1)' }, alice),
    (error) => error instanceof ForumError && error.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'Muitos links aqui', body: 'https://a.test https://b.test https://c.test https://d.test' }, alice),
    (error) => error instanceof ForumError && error.status === 400);
  db.close();
});
