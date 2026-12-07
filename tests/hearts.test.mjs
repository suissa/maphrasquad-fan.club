/**
 * Corações (curtidas) por alvo.
 *
 * Regra do produto: no escopo `song` (cover) o coração é uma escolha **única**
 * por visitante — curtir outro cover move a curtida e o anterior perde 1. Nos
 * demais escopos a curtida continua por alvo (várias).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import { createHeartStore } from '../server/dist/hearts.js';

function setup() {
  const db = new Database(':memory:');
  return { db, hearts: createHeartStore(db) };
}

test('cover: curtir outro cover move a curtida e o anterior perde 1', () => {
  const { db, hearts } = setup();
  const primeira = hearts.toggle('v:ana', 'song', 'doomed', true);
  assert.deepEqual(primeira, { count: 1, mine: true });

  const segunda = hearts.toggle('v:ana', 'song', 'silence', true);
  assert.equal(segunda.mine, true);
  assert.equal(segunda.count, 1, 'o cover novo tem o voto do visitante');
  assert.equal(hearts.count('song', 'doomed'), 0, 'o cover anterior perde a curtida');
  assert.equal(hearts.mine('v:ana', 'song', 'doomed'), false);
  assert.deepEqual(hearts.mineAll('v:ana', 'song'), ['silence']);
  db.close();
});

test('cover: clicar de novo remove a curtida (deslike)', () => {
  const { db, hearts } = setup();
  hearts.toggle('v:ana', 'song', 'doomed', true);
  const off = hearts.toggle('v:ana', 'song', 'doomed', false);
  assert.deepEqual(off, { count: 0, mine: false });
  assert.equal(hearts.mine('v:ana', 'song', 'doomed'), false, 'descurtir precisa apagar a linha');
  assert.deepEqual(hearts.toggle('v:ana', 'song', 'doomed', false), { count: 0, mine: false }, 'descurtir duas vezes e inofensivo');
  db.close();
});

test('cover: sem `on` o toggle alterna a partir do banco', () => {
  const { db, hearts } = setup();
  assert.equal(hearts.toggle('v:ana', 'song', 'doomed').mine, true);
  assert.equal(hearts.toggle('v:ana', 'song', 'doomed').mine, false);
  hearts.toggle('v:ana', 'song', 'doomed');
  const muda = hearts.toggle('v:ana', 'song', 'silence');
  assert.equal(muda.mine, true, 'toggle em outro cover vira a curtida');
  assert.equal(hearts.count('song', 'doomed'), 0);
  db.close();
});

test('cover: cada visitante tem o proprio coracao e a contagem soma', () => {
  const { db, hearts } = setup();
  hearts.toggle('v:ana', 'song', 'doomed', true);
  hearts.toggle('v:bruno', 'song', 'doomed', true);
  hearts.toggle('v:bruno', 'song', 'silence', true);

  assert.equal(hearts.count('song', 'doomed'), 1, 'só a ana continua no cover');
  assert.equal(hearts.count('song', 'silence'), 1, 'o bruno migrou para o outro cover');
  assert.equal(hearts.mine('v:ana', 'song', 'doomed'), true, 'a escolha da ana não foi afetada');
  db.close();
});

test('outros escopos continuam aceitando varias curtidas', () => {
  const { db, hearts } = setup();
  hearts.toggle('v:ana', 'gallery', 'foto-1', true);
  hearts.toggle('v:ana', 'gallery', 'foto-2', true);
  assert.equal(hearts.count('gallery', 'foto-1'), 1);
  assert.equal(hearts.count('gallery', 'foto-2'), 1);
  assert.deepEqual(hearts.mineAll('v:ana', 'gallery').sort(), ['foto-1', 'foto-2']);
  db.close();
});

test('pruneExclusive mantem so o coracao mais recente de cada visitante', () => {
  const { db, hearts } = setup();
  const agora = Date.now();
  const inserir = db.prepare('INSERT INTO hearts (who, scope, target_id, created_at) VALUES (?, ?, ?, ?)');
  inserir.run('v:ana', 'song', 'doomed', new Date(agora - 3000).toISOString());
  inserir.run('v:ana', 'song', 'silence', new Date(agora - 1000).toISOString());
  inserir.run('v:ana', 'song', 'end-of-you', new Date(agora - 2000).toISOString());
  inserir.run('v:bruno', 'song', 'doomed', new Date(agora - 5000).toISOString());
  inserir.run('v:ana', 'gallery', 'foto-1', new Date(agora - 9000).toISOString());

  assert.equal(hearts.pruneExclusive(), 2, 'duas linhas antigas de cover saem');
  assert.deepEqual(hearts.mineAll('v:ana', 'song'), ['silence']);
  assert.deepEqual(hearts.mineAll('v:bruno', 'song'), ['doomed']);
  assert.deepEqual(hearts.mineAll('v:ana', 'gallery'), ['foto-1'], 'galeria não é tocada');
  db.close();
});

test('identidade vazia nao grava nada e responde o estado publico', () => {
  const { db, hearts } = setup();
  hearts.toggle('v:ana', 'song', 'doomed', true);
  assert.deepEqual(hearts.toggle('', 'song', 'doomed', true), { count: 1, mine: false });
  assert.equal(hearts.mineAll('', 'song').length, 0);
  db.close();
});
