/**
 * Deterministic, isolated mock dataset for forum tests.
 * The fixture only writes to the database instance supplied by the test.
 */
export function seedForumMockData(store, db) {
  const users = {
    alice: { id: 'mock-alice', name: 'Alice Mock', nick: 'alice' },
    bruno: { id: 'mock-bruno', name: 'Bruno Mock', nick: 'bruno' },
    clara: { id: 'mock-clara', name: 'Clara Mock', nick: 'clara' },
    admin: { id: 'mock-admin', name: 'Admin Mock', nick: 'admin' }
  };

  const topics = {};
  const definitions = [
    ['music', 'music', 'Como analisar tecnicamente um cover vocal', 'Vamos comparar afinação, dinâmica, respiração e interpretação.'],
    ['popular', 'general', 'Qual é o cover favorito da comunidade?', 'Compartilhe seu cover favorito da MAPHRA e explique o motivo.'],
    ['activity', 'lyrics', 'Interpretação da letra e seus significados', 'Uma discussão sobre imagens, metáforas e narrativa.'],
    ['art', 'fan-art', 'Compartilhando uma arte feita por fãs', 'Mostre referências e técnicas usadas na criação.'],
    ['hidden', 'news', 'Discussão temporariamente oculta', 'Conteúdo de teste que não pode aparecer publicamente.'],
    ['deleted', 'general', 'Discussão removida de teste', 'Conteúdo lógico removido para validar filtros.']
  ];

  for (const [key, categoryId, title, body] of definitions) {
    const author = key === 'art' ? users.clara : key === 'popular' ? users.bruno : users.alice;
    topics[key] = store.createTopic({ categoryId, title, body }, author);
  }

  const dates = {
    music: '2026-12-01T10:00:00.000Z',
    popular: '2026-12-02T10:00:00.000Z',
    activity: '2026-12-03T10:00:00.000Z',
    art: '2026-12-04T10:00:00.000Z',
    hidden: '2026-12-04T11:00:00.000Z',
    deleted: '2026-12-04T12:00:00.000Z'
  };
  for (const [key, topic] of Object.entries(topics)) {
    db.prepare('UPDATE forum_topics SET created_at=?, updated_at=? WHERE id=?')
      .run(dates[key], dates[key], topic.id);
  }

  db.prepare("UPDATE forum_topics SET status='hidden' WHERE id=?").run(topics.hidden.id);
  store.deleteTopic(topics.deleted.id, users.alice.id, false);

  const replies = {};
  replies.musicRoot = store.createReply(topics.music.id, null,
    'A interpretação começa com controle de dinâmica.', users.bruno);
  replies.musicChild = store.createReply(topics.music.id, replies.musicRoot.id,
    'Concordo: a respiração sustenta essa dinâmica.', users.clara);
  replies.musicGrandchild = store.createReply(topics.music.id, replies.musicChild.id,
    'E a articulação deixa o fraseado mais claro.', users.alice);
  replies.musicSecondRoot = store.createReply(topics.music.id, null,
    'Também vale observar a estabilidade da afinação.', users.clara);
  replies.popularRoot = store.createReply(topics.popular.id, null,
    'Meu favorito é o que equilibra potência e nuance.', users.alice);
  replies.popularChild = store.createReply(topics.popular.id, replies.popularRoot.id,
    'A nuance faz diferença na repetição do refrão.', users.bruno);
  replies.hiddenReply = store.createReply(topics.music.id, null,
    'Resposta oculta usada somente nos testes.', users.admin);

  db.prepare("UPDATE forum_replies SET status='hidden' WHERE id=?").run(replies.hiddenReply.id);

  const replyDates = [
    [replies.musicRoot, '2026-12-01T11:00:00.000Z'],
    [replies.musicChild, '2026-12-01T11:01:00.000Z'],
    [replies.musicGrandchild, '2026-12-01T11:02:00.000Z'],
    [replies.musicSecondRoot, '2026-12-01T11:03:00.000Z'],
    [replies.popularRoot, '2026-12-02T11:00:00.000Z'],
    [replies.popularChild, '2026-12-02T11:01:00.000Z'],
    [replies.hiddenReply, '2026-12-01T11:04:00.000Z']
  ];
  for (const [reply, date] of replyDates) {
    db.prepare('UPDATE forum_replies SET created_at=?, updated_at=? WHERE id=?')
      .run(date, date, reply.id);
  }

  // Popularity is deliberately deterministic: five positive votes plus two replies.
  for (const voter of ['mock-alice', 'mock-clara', 'mock-admin', 'mock-voter-4', 'mock-voter-5']) {
    store.setVote('topic', topics.popular.id, voter, 1);
  }
  store.setVote('topic', topics.music.id, 'mock-voter-6', 1);
  store.setVote('topic', topics.music.id, 'mock-voter-7', -1);
  store.setVote('reply', replies.musicRoot.id, 'mock-alice', 1);
  store.setVote('reply', replies.musicRoot.id, 'mock-bruno', 1);
  store.setVote('reply', replies.popularRoot.id, 'mock-clara', -1);

  db.prepare('UPDATE forum_topics SET updated_at=? WHERE id=?')
    .run('2099-01-01T00:00:00.000Z', topics.activity.id);

  return { users, topics, replies };
}
