import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createForumStore, ForumError } from '../server/dist/forum.js';
import { seedForumMockData } from './fixtures/forum-mock-data.mjs';

function setup() {
  const db = new Database(':memory:');
  const store = createForumStore(db);
  const data = seedForumMockData(store, db);
  return { db, store, data };
}

test('mock dataset covers categories, public visibility, search and category filters', () => {
  const { db, store, data } = setup();
  assert.deepEqual(store.listCategories().map((category) => category.id),
    ['general', 'music', 'lyrics', 'fan-art', 'news']);

  const publicFeed = store.listTopics({ limit: 50 });
  assert.equal(publicFeed.total, 4);
  assert.equal(publicFeed.topics.some((topic) => topic.id === data.topics.hidden.id), false);
  assert.equal(publicFeed.topics.some((topic) => topic.id === data.topics.deleted.id), false);
  assert.equal(store.getTopic(data.topics.hidden.id), null);
  assert.equal(store.getTopic(data.topics.deleted.id), null);

  const musicFeed = store.listTopics({ category: 'music', limit: 50 });
  assert.equal(musicFeed.total, 1);
  assert.equal(musicFeed.topics[0].id, data.topics.music.id);
  assert.equal(store.listTopics({ q: 'tecnicamente', limit: 50 }).total, 1);
  assert.equal(store.listTopics({ q: 'termo que não existe', limit: 50 }).total, 0);

  const adminFeed = store.listTopics({ includeHidden: true, limit: 50 });
  assert.equal(adminFeed.total, 5);
  assert.equal(adminFeed.topics.some((topic) => topic.id === data.topics.hidden.id), true);
  db.close();
});

test('mock dataset validates newest, oldest, popular, active and stable pagination', () => {
  const { db, store, data } = setup();
  const newest = store.listTopics({ sort: 'newest', limit: 50 }).topics;
  assert.equal(newest[0].id, data.topics.art.id);
  assert.equal(newest.at(-1).id, data.topics.music.id);

  const oldest = store.listTopics({ sort: 'oldest', limit: 50 }).topics;
  assert.equal(oldest[0].id, data.topics.music.id);

  const popular = store.listTopics({ sort: 'popular', limit: 50 }).topics;
  assert.equal(popular[0].id, data.topics.popular.id);
  assert.equal(popular[0].score, 5);
  assert.equal(popular[0].voteCount, 5);
  assert.equal(popular[0].replyCount, 2);

  const active = store.listTopics({ sort: 'active', limit: 50 }).topics;
  assert.equal(active[0].id, data.topics.activity.id);

  const first = store.listTopics({ sort: 'newest', page: 1, limit: 2 });
  const second = store.listTopics({ sort: 'newest', page: 2, limit: 2 });
  assert.equal(first.total, 4);
  assert.equal(first.pages, 2);
  assert.equal(first.topics.length, 2);
  assert.equal(second.topics.length, 2);
  assert.equal(new Set([...first.topics, ...second.topics].map((topic) => topic.id)).size, 4);
  db.close();
});

test('mock dataset validates nested replies, hidden replies and per-viewer vote state', () => {
  const { db, store, data } = setup();
  const tree = store.getReplies(data.topics.music.id, { viewerId: data.users.alice.id });
  assert.equal(tree.length, 2);
  const root = tree.find((reply) => reply.id === data.replies.musicRoot.id);
  assert.equal(root.depth, 0);
  assert.equal(root.voteCount, 2);
  assert.equal(root.score, 2);
  assert.equal(root.myVote, 1);
  assert.equal(root.replies[0].depth, 1);
  assert.equal(root.replies[0].replies[0].depth, 2);
  assert.equal(tree.some((reply) => reply.id === data.replies.hiddenReply.id), false);

  const adminTree = store.getReplies(data.topics.music.id, {
    includeHidden: true,
    viewerId: data.users.admin.id
  });
  assert.equal(adminTree.some((reply) => reply.id === data.replies.hiddenReply.id), true);

  const popularTree = store.getReplies(data.topics.popular.id, { viewerId: data.users.clara.id });
  assert.equal(popularTree[0].myVote, -1);
  assert.equal(popularTree[0].score, -1);
  db.close();
});

test('topic mutations validate ownership, admin override, soft deletion and field validation', () => {
  const { db, store, data } = setup();
  const created = store.createTopic({
    categoryId: 'general',
    title: 'Discussão criada no teste',
    body: 'Conteúdo inicial para validar criação.'
  }, data.users.alice);
  assert.equal(created.author.id, data.users.alice.id);

  assert.throws(() => store.updateTopic(created.id, data.users.bruno.id, false, { title: 'Título indevido' }),
    (error) => error instanceof ForumError && error.status === 403);
  const adminUpdated = store.updateTopic(created.id, data.users.admin.id, true, {
    title: 'Título moderado pelo admin'
  });
  assert.equal(adminUpdated.title, 'Título moderado pelo admin');

  const ownerUpdated = store.updateTopic(created.id, data.users.alice.id, false, {
    body: 'Texto revisado pelo autor.'
  });
  assert.equal(ownerUpdated.body, 'Texto revisado pelo autor.');

  assert.throws(() => store.deleteTopic(created.id, data.users.bruno.id, false),
    (error) => error instanceof ForumError && error.status === 403);
  assert.equal(store.deleteTopic(created.id, data.users.alice.id, false), true);
  assert.equal(store.getTopic(created.id), null);
  assert.equal(store.deleteTopic(created.id, data.users.alice.id, false), false);

  assert.throws(() => store.createTopic({ categoryId: 'missing', title: 'Título válido', body: 'Texto' }, data.users.alice),
    (error) => error instanceof ForumError && error.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'abc', body: 'Texto' }, data.users.alice),
    (error) => error instanceof ForumError && error.status === 400);
  db.close();
});

test('reply mutations validate ownership, admin override, tombstones and reply counters', () => {
  const { db, store, data } = setup();
  const topic = data.topics.art;
  const reply = store.createReply(topic.id, null, 'Resposta original para edição.', data.users.alice);
  assert.equal(store.getTopic(topic.id).replyCount, 1);

  assert.throws(() => store.updateReply(reply.id, data.users.bruno.id, false, 'Edição não autorizada'),
    (error) => error instanceof ForumError && error.status === 403);
  store.updateReply(reply.id, data.users.admin.id, true, 'Resposta revisada pela moderação.');
  assert.equal(store.getReplies(topic.id)[0].body, 'Resposta revisada pela moderação.');

  assert.throws(() => store.deleteReply(reply.id, data.users.bruno.id, false),
    (error) => error instanceof ForumError && error.status === 403);
  assert.equal(store.deleteReply(reply.id, data.users.alice.id, false), true);
  assert.equal(store.getReplies(topic.id)[0].body, '[resposta removida]');
  assert.equal(store.getTopic(topic.id).replyCount, 0);
  db.close();
});

test('votes are idempotent, switchable and removable for topics and replies', () => {
  const { db, store, data } = setup();
  const topic = data.topics.art;
  const first = store.setVote('topic', topic.id, data.users.alice.id, 1);
  assert.deepEqual(first, { voteCount: 1, score: 1, myVote: 1 });
  assert.deepEqual(store.setVote('topic', topic.id, data.users.alice.id, 1), first);
  assert.deepEqual(store.setVote('topic', topic.id, data.users.alice.id, -1),
    { voteCount: 1, score: -1, myVote: -1 });
  assert.deepEqual(store.setVote('topic', topic.id, data.users.alice.id, 0),
    { voteCount: 0, score: 0, myVote: 0 });

  const reply = store.getReplies(data.topics.music.id)[0];
  assert.deepEqual(store.setVote('reply', reply.id, data.users.admin.id, 1),
    { voteCount: 3, score: 3, myVote: 1 });
  assert.equal(store.getReplies(data.topics.music.id, { viewerId: data.users.admin.id })[0].myVote, 1);
  assert.throws(() => store.setVote('topic', topic.id, data.users.alice.id, 2),
    (error) => error instanceof ForumError && error.status === 400);
  assert.throws(() => store.setVote('reply', 'missing-reply', data.users.alice.id, 1),
    (error) => error instanceof ForumError && error.status === 404);
  db.close();
});

test('reply creation enforces same-topic parents and a maximum of five levels', () => {
  const { db, store, data } = setup();
  const otherTopic = store.createTopic({
    categoryId: 'general',
    title: 'Outra discussão para validar vínculo',
    body: 'Uma resposta não pode ser usada em outro tópico.'
  }, data.users.alice);
  const root = store.createReply(data.topics.art.id, null, 'Nível 1', data.users.alice);
  assert.throws(() => store.createReply(otherTopic.id, root.id, 'Pai de outro tópico', data.users.bruno),
    (error) => error instanceof ForumError && error.status === 400);

  let parent = root;
  for (let level = 2; level <= 5; level += 1) {
    parent = store.createReply(data.topics.art.id, parent.id, 'Nível ' + level, data.users.bruno);
  }
  assert.equal(parent.depth, 4);
  assert.throws(() => store.createReply(data.topics.art.id, parent.id, 'Nível 6', data.users.clara),
    (error) => error instanceof ForumError && error.status === 400);
  db.close();
});
