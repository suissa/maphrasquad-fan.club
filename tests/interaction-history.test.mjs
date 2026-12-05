/**
 * Historico imutavel de interacoes: cadeia de hash, append-only e privacidade.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  asHistoryIdentity,
  createInteractionHistory,
  sha256Hex
} from '../server/dist/interaction-history.js';

function setup() {
  const db = new Database(':memory:');
  return { db, history: createInteractionHistory(db) };
}

const anna = asHistoryIdentity('u:anna-1');
const bruno = asHistoryIdentity('u:bruno-2');

test('cada interacao entra na cadeia e a verificacao fecha', () => {
  const { history } = setup();
  const first = history.append({ who: anna, method: 'POST', path: '/api/favorites', status: 200, body: { videoId: 'doomed' } });
  const second = history.append({ who: anna, method: 'DELETE', path: '/api/timeline/abc', status: 200 });

  assert.equal(first.seq, 1);
  assert.equal(second.prevHash, first.hash, 'a segunda aponta para o hash da primeira');
  assert.match(String(first.hash), /^[0-9a-f]{64}$/);
  assert.deepEqual(history.verify(), { ok: true, entries: 2, brokenAtSeq: null });
});

test('historico e por identidade e vem do mais recente', () => {
  const { history } = setup();
  history.append({ who: anna, method: 'POST', path: '/api/comments', status: 201 });
  history.append({ who: anna, method: 'POST', path: '/api/hearts', status: 200 });
  history.append({ who: bruno, method: 'POST', path: '/api/comments', status: 201 });

  assert.equal(history.count(anna), 2);
  assert.equal(history.count(bruno), 1);
  const mine = history.list(anna);
  assert.deepEqual(mine.map((e) => e.path), ['/api/hearts', '/api/comments']);
  assert.equal(history.list(anna, 1).length, 1);
  assert.deepEqual(history.list(asHistoryIdentity('u:ninguem-0')), []);
});

test('UPDATE e DELETE sao bloqueados pelo proprio banco', () => {
  const { db, history } = setup();
  history.append({ who: anna, method: 'POST', path: '/api/favorites', status: 200 });

  assert.throws(() => db.prepare("UPDATE interaction_log SET path = '/api/trapaca'").run(), /imutavel/);
  assert.throws(() => db.prepare('DELETE FROM interaction_log').run(), /imutavel/);
  assert.equal(history.count(anna), 1);
});

test('adulteracao forcada (gatilho removido) quebra a cadeia', () => {
  const { db, history } = setup();
  history.append({ who: anna, method: 'POST', path: '/api/favorites', status: 200 });
  history.append({ who: anna, method: 'POST', path: '/api/hearts', status: 200 });

  db.exec('DROP TRIGGER interaction_log_no_update');
  db.prepare("UPDATE interaction_log SET path = '/api/outra-coisa' WHERE seq = 1").run();

  const report = history.verify();
  assert.equal(report.ok, false);
  assert.equal(report.brokenAtSeq, 1);
});

test('corpo de credencial nunca e guardado', () => {
  const { db, history } = setup();
  history.append({
    who: asHistoryIdentity('v:visitante-1'),
    method: 'POST',
    path: '/api/auth/login',
    status: 200,
    body: { email: 'anna@example.com', password: 'segredo-super-secreto' }
  });
  const row = db.prepare('SELECT body_hash, meta FROM interaction_log').get();
  assert.equal(row.meta, '{}', 'nenhum campo de login vai para o meta');
  assert.equal(row.body_hash, sha256Hex('[redacted]'), 'hash do corpo e o do marcador, nao do payload');
  assert.ok(!JSON.stringify(history.list(asHistoryIdentity('v:visitante-1'))).includes('segredo'));
});

test('meta guarda apenas identificadores da lista segura', () => {
  const { db, history } = setup();
  history.append({
    who: anna,
    method: 'POST',
    path: '/api/comments',
    status: 201,
    body: { scope: 'song', target: 'doomed', body: 'texto livre que nao deve ser guardado', email: 'x@y.com' }
  });
  const meta = JSON.parse(db.prepare('SELECT meta FROM interaction_log').get().meta);
  assert.deepEqual(meta, { target: 'doomed', scope: 'song' });
});

test('o hash muda quando o conteudo muda', () => {
  const { history } = setup();
  const a = history.append({ who: anna, method: 'POST', path: '/api/comments', status: 201, body: { target: 'doomed' } });
  const b = history.append({ who: anna, method: 'POST', path: '/api/comments', status: 201, body: { target: 'silence' } });
  assert.notEqual(a.bodyHash, b.bodyHash);
});

test('identidade do historico e validada', () => {
  assert.equal(asHistoryIdentity('u:abc-123'), 'u:abc-123');
  assert.equal(asHistoryIdentity('v:visitante-9'), 'v:visitante-9');
  assert.equal(asHistoryIdentity('abc'), null);
  assert.equal(asHistoryIdentity('u:'), null);
  assert.equal(asHistoryIdentity(null), null);
});
