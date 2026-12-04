import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createForumStore, ForumError } from '../server/dist/forum.js';

function setup() {
  const db = new Database(':memory:');
  const store = createForumStore(db);
  const author = { id: 'user-a', name: 'Pessoa A', nick: 'pessoa-a' };
  return { db, store, author };
}

test('seeds active categories idempotently', () => {
  const db = new Database(':memory:');
  createForumStore(db);
  createForumStore(db);
  const rows = db.prepare('SELECT id FROM forum_categories ORDER BY sort_order').all();
  assert.deepEqual(rows.map((row) => row.id), ['general', 'music', 'lyrics', 'fan-art', 'news']);
  db.close();
});

test('creates and publicly lists a topic with server-provided author', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({
    categoryId: 'music',
    title: 'Minha primeira discussão',
    body: 'Vamos conversar sobre este cover.'
  }, author);
  assert.equal(topic.author.id, author.id);
  assert.equal(topic.author.nick, author.nick);
  assert.equal(topic.category.id, 'music');
  assert.equal(store.listTopics({ q: 'primeira' }).total, 1);
  assert.equal(store.getTopic(topic.id).id, topic.id);
  db.close();
});

test('validates required fields, length and category', () => {
  const { db, store, author } = setup();
  assert.throws(() => store.createTopic({ categoryId: '', title: 'abc', body: 'texto' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'missing', title: 'Título válido', body: 'texto' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'Título válido', body: '' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  db.close();
});

test('paginates and filters topics on the database', () => {
  const { db, store, author } = setup();
  for (let i = 0; i < 3; i += 1) {
    store.createTopic({ categoryId: 'general', title: 'Discussão ' + i, body: 'Conteúdo ' + i }, author);
  }
  const page = store.listTopics({ category: 'general', page: 2, limit: 2, sort: 'oldest' });
  assert.equal(page.total, 3);
  assert.equal(page.page, 2);
  assert.equal(page.topics.length, 1);
  assert.equal(store.listTopics({ category: 'music' }).total, 0);
  db.close();
});

test('only the owner or an admin can edit and delete', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão original', body: 'Texto original' }, author);
  assert.throws(() => store.updateTopic(topic.id, 'user-b', false, { title: 'Título alterado' }),
    (err) => err instanceof ForumError && err.status === 403);
  const updated = store.updateTopic(topic.id, 'user-b', true, { title: 'Título alterado' });
  assert.equal(updated.title, 'Título alterado');
  assert.throws(() => store.deleteTopic(topic.id, 'user-b', false),
    (err) => err instanceof ForumError && err.status === 403);
  assert.equal(store.deleteTopic(topic.id, author.id, false), true);
  assert.equal(store.getTopic(topic.id), null);
  assert.equal(store.listTopics().total, 0);
  db.close();
});

test('keeps hidden topics out of public reads', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão moderada', body: 'Texto' }, author);
  db.prepare("UPDATE forum_topics SET status = 'hidden' WHERE id = ?").run(topic.id);
  assert.equal(store.getTopic(topic.id), null);
  assert.equal(store.getTopic(topic.id, true).id, topic.id);
  assert.equal(store.listTopics().total, 0);
  assert.equal(store.listTopics({ includeHidden: true }).total, 1);
  db.close();
});
