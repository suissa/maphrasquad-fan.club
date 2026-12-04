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


test('creates nested replies with a five-level maximum and server-side counts', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão com respostas', body: 'Texto inicial' }, author);
  const root = store.createReply(topic.id, null, 'Resposta raiz', author);
  let parent = root;
  for (let depth = 1; depth < 5; depth += 1) {
    parent = store.createReply(topic.id, parent.id, 'Resposta nível ' + (depth + 1), author);
  }
  assert.equal(parent.depth, 4);
  assert.throws(() => store.createReply(topic.id, parent.id, 'Nível excedente', author),
    (err) => err instanceof ForumError && err.status === 400);
  const tree = store.getReplies(topic.id);
  assert.equal(tree.length, 1);
  let node = tree[0];
  for (let depth = 0; depth < 5; depth += 1) {
    assert.equal(node.depth, depth);
    if (depth < 4) { assert.equal(node.replies.length, 1); node = node.replies[0]; }
  }
  assert.equal(store.getTopic(topic.id).replyCount, 5);
  db.close();
});

test('reply edits and deletion enforce author/admin permissions', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão de permissões', body: 'Texto' }, author);
  const reply = store.createReply(topic.id, null, 'Resposta original', author);
  assert.throws(() => store.updateReply(reply.id, 'user-b', false, 'Alteração indevida'),
    (err) => err instanceof ForumError && err.status === 403);
  store.updateReply(reply.id, 'user-b', true, 'Resposta moderada');
  assert.equal(store.getReplies(topic.id)[0].body, 'Resposta moderada');
  assert.throws(() => store.deleteReply(reply.id, 'user-b', false),
    (err) => err instanceof ForumError && err.status === 403);
  assert.equal(store.deleteReply(reply.id, author.id, false), true);
  assert.equal(store.getReplies(topic.id)[0].body, '[resposta removida]');
  assert.equal(store.getTopic(topic.id).replyCount, 0);
  db.close();
});

test('votes are unique per user and target, changeable and removable', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão sobre votos', body: 'Texto' }, author);
  const reply = store.createReply(topic.id, null, 'Resposta votável', author);
  assert.deepEqual(store.setVote('topic', topic.id, 'user-a', 1), { voteCount: 1, score: 1, myVote: 1 });
  assert.deepEqual(store.setVote('topic', topic.id, 'user-a', 1), { voteCount: 1, score: 1, myVote: 1 });
  store.setVote('topic', topic.id, 'user-a', 1);
  assert.deepEqual(store.setVote('topic', topic.id, 'user-a', -1), { voteCount: 1, score: -1, myVote: -1 });
  assert.deepEqual(store.setVote('topic', topic.id, 'user-a', 0), { voteCount: 0, score: 0, myVote: 0 });
  assert.deepEqual(store.setVote('reply', reply.id, 'user-a', 1), { voteCount: 1, score: 1, myVote: 1 });
  assert.equal(store.getTopic(topic.id, false, 'user-a').myVote, 0);
  assert.equal(store.getReplies(topic.id, { viewerId: 'user-a' })[0].myVote, 1);
  db.close();
});

test('vote transactions preserve aggregate scores under many updates', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão concorrente', body: 'Texto' }, author);
  for (let i = 0; i < 40; i += 1) store.setVote('topic', topic.id, 'voter-' + i, i % 2 ? -1 : 1);
  assert.equal(store.getTopic(topic.id).voteCount, 40);
  assert.equal(store.getTopic(topic.id).score, 0);
  for (let i = 0; i < 40; i += 1) store.setVote('topic', topic.id, 'voter-' + i, 1);
  assert.equal(store.getTopic(topic.id).voteCount, 40);
  assert.equal(store.getTopic(topic.id).score, 40);
  assert.equal(store.setVote('topic', topic.id, 'voter-0', 0).voteCount, 39);
  assert.equal(store.getTopic(topic.id).score, 39);
  db.close();
});

test('rejects votes for missing targets and invalid vote values', () => {
  const { db, store } = setup();
  assert.throws(() => store.setVote('topic', 'missing', 'user-a', 1),
    (err) => err instanceof ForumError && err.status === 404);
  assert.throws(() => store.setVote('other', 'missing', 'user-a', 1),
    (err) => err instanceof ForumError && err.status === 400);
  db.close();
});

test('supports explicit popularity and recent-activity ordering with stable pagination', () => {
  const { db, store, author } = setup();
  const older = store.createTopic({ categoryId: 'general', title: 'Discussão antiga', body: 'Tema comum para busca' }, author);
  const newer = store.createTopic({ categoryId: 'general', title: 'Discussão recente', body: 'Tema comum para busca' }, author);
  const popular = store.createTopic({ categoryId: 'general', title: 'Discussão popular', body: 'Tema comum para busca' }, author);
  store.setVote('topic', popular.id, 'voter-1', 1);
  store.setVote('topic', popular.id, 'voter-2', 1);
  store.createReply(older.id, null, 'Resposta que atualiza atividade', author);
  db.prepare('UPDATE forum_topics SET updated_at = ? WHERE id = ?').run('2099-01-01T00:00:00.000Z', older.id);
  const popularFeed = store.listTopics({ category: 'general', q: '  Tema   comum ', sort: 'popular', limit: 1 });
  assert.equal(popularFeed.total, 3);
  assert.equal(popularFeed.topics[0].id, popular.id);
  const activeFeed = store.listTopics({ sort: 'active', limit: 3 });
  assert.equal(activeFeed.topics[0].id, older.id);
  const page1 = store.listTopics({ q: 'Tema comum', sort: 'newest', page: 1, limit: 2 });
  const page2 = store.listTopics({ q: 'Tema comum', sort: 'newest', page: 2, limit: 2 });
  assert.equal(page1.topics.length, 2);
  assert.equal(page2.topics.length, 1);
  assert.equal(new Set([...page1.topics, ...page2.topics].map((topic) => topic.id)).size, 3);
  assert.notEqual(older.id, newer.id);
  db.close();
});

test('persists private reports, rejects duplicates and moderates hidden topics with an append-only history', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão denunciada', body: 'Conteúdo que será moderado' }, author);
  const report = store.reportContent('topic', topic.id, 'reporter-1', 'spam', 'Publicação repetitiva');
  assert.equal(report.status, 'pending');
  assert.equal(store.listReports({ status: 'pending' }).length, 1);
  assert.throws(() => store.reportContent('topic', topic.id, 'reporter-1', 'spam', ''),
    (err) => err instanceof ForumError && err.status === 409);
  assert.equal(store.listTopics().total, 1);

  assert.equal(store.moderateReport(report.id, 'admin-1', 'hide', 'Revisado pela moderação').action, 'hide');
  assert.equal(store.getTopic(topic.id), null);
  assert.equal(store.listTopics().total, 0);
  const resolved = store.listReports({ status: 'resolved' })[0];
  assert.equal(resolved.targetStatus, 'hidden');

  assert.equal(store.moderateReport(report.id, 'admin-1', 'restore', 'Conteúdo restaurado após revisão').action, 'restore');
  assert.equal(store.getTopic(topic.id).id, topic.id);
  const history = store.moderationHistory('topic', topic.id);
  assert.deepEqual(history.map((event) => event.action), ['restore', 'hide']);
  assert.throws(() => db.prepare('UPDATE forum_moderation_events SET reason=? WHERE id=?').run('alterado', history[0].id));
  assert.throws(() => db.prepare('DELETE FROM forum_moderation_events WHERE id=?').run(history[0].id));
  db.close();
});

test('moderation hides and removes replies without exposing their content or counting them publicly', () => {
  const { db, store, author } = setup();
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão com respostas moderadas', body: 'Texto inicial' }, author);
  const hiddenReply = store.createReply(topic.id, null, 'Resposta que será ocultada', author);
  const report = store.reportContent('reply', hiddenReply.id, 'reporter-2', 'harassment', 'Ataque pessoal');
  store.moderateReport(report.id, 'admin-1', 'hide', 'Ocultada para revisão');
  assert.equal(store.getReplies(topic.id).length, 0);
  assert.equal(store.getTopic(topic.id).replyCount, 0);
  assert.equal(store.getReplies(topic.id, { includeHidden: true })[0].body, 'Resposta que será ocultada');
  store.moderateReport(report.id, 'admin-1', 'restore', 'Revisada e restaurada');
  assert.equal(store.getTopic(topic.id).replyCount, 1);

  const removedReply = store.createReply(topic.id, null, 'Resposta removida', author);
  const removeReport = store.reportContent('reply', removedReply.id, 'reporter-3', 'spam', '');
  store.moderateReport(removeReport.id, 'admin-1', 'remove', 'Spam confirmado');
  assert.equal(store.getTopic(topic.id).replyCount, 1);
  assert.equal(store.getReplies(topic.id).some((reply) => reply.body === 'Resposta removida'), false);
  db.close();
});

test('forum action limits are separate by action and enforce both identity and IP', () => {
  const { db, store } = setup();
  const previous = process.env.MAPHRA_FORUM_TOPIC_RATE_MAX;
  process.env.MAPHRA_FORUM_TOPIC_RATE_MAX = '1';
  try {
    store.consumeRateLimit('topic', 'user-a', '127.0.0.1');
    assert.throws(() => store.consumeRateLimit('topic', 'user-b', '127.0.0.1'),
      (err) => err instanceof ForumError && err.status === 429);
    assert.doesNotThrow(() => store.consumeRateLimit('reply', 'user-a', '127.0.0.1'));
  } finally {
    if (previous === undefined) delete process.env.MAPHRA_FORUM_TOPIC_RATE_MAX;
    else process.env.MAPHRA_FORUM_TOPIC_RATE_MAX = previous;
  }
  db.close();
});

test('rejects dangerous markup, javascript protocols and excessive links on topics and replies', () => {
  const { db, store, author } = setup();
  assert.throws(() => store.createTopic({ categoryId: 'general', title: '<script>alert(1)</script>', body: 'Texto' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'Título seguro', body: 'javascript:alert(1)' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  assert.throws(() => store.createTopic({ categoryId: 'general', title: 'Título seguro', body: 'https://a.test https://b.test https://c.test' }, author),
    (err) => err instanceof ForumError && err.status === 400);
  const topic = store.createTopic({ categoryId: 'general', title: 'Discussão segura', body: 'Texto com https://a.test e https://b.test' }, author);
  assert.throws(() => store.createReply(topic.id, null, '<iframe src=x></iframe>', author),
    (err) => err instanceof ForumError && err.status === 400);
  db.close();
});
