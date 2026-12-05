/**
 * Favorita por identidade ("Minha favorita").
 * Regra do produto: cada pessoa escolhe UMA favorita, e ela vai para o perfil.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  asFavoriteIdentity,
  createFavoritePicker,
  favoriteIdentityOfUser
} from '../server/dist/db.js';

function setup() {
  const db = new Database(':memory:');
  return { db, picker: createFavoritePicker(db) };
}

const anna = asFavoriteIdentity('v:anna-1');
const bruno = asFavoriteIdentity('v:bruno-2');

test('cada identidade tem a propria favorita, e so uma', () => {
  const { picker } = setup();
  assert.equal(picker.setFavorite(anna, 'doomed', true).favoriteId, 'doomed');
  const brunoState = picker.setFavorite(bruno, 'silence', true);
  assert.equal(brunoState.favoriteId, 'silence');
  assert.equal(brunoState.votes.doomed, 1, 'a escolha de anna continua contando');
  assert.equal(picker.readState(anna).favoriteId, 'doomed', 'anna nao foi afetada pelo bruno');
});

test('trocar de favorita move o voto e nunca duplica', () => {
  const { picker } = setup();
  picker.setFavorite(anna, 'doomed', true);
  const moved = picker.setFavorite(anna, 'silence', true);
  assert.equal(moved.favoriteId, 'silence');
  assert.equal(moved.votes.doomed, undefined, 'o cover anterior sai da contagem');
  assert.equal(moved.votes.silence, 1);
  const again = picker.setFavorite(anna, 'silence', true);
  assert.equal(again.votes.silence, 1, 'marcar de novo nao soma outro voto');
});

test('clicar na favorita atual desmarca', () => {
  const { picker } = setup();
  picker.setFavorite(anna, 'doomed', true);
  const toggled = picker.setFavorite(anna, 'doomed');
  assert.equal(toggled.favoriteId, null);
  assert.equal(toggled.votes.doomed, undefined);
  assert.equal(picker.readFavoritePick(anna), null);
});

test('on:false desmarca sem somar voto', () => {
  const { picker } = setup();
  picker.setFavorite(anna, 'doomed', true);
  const off = picker.setFavorite(anna, 'doomed', false);
  assert.equal(off.favoriteId, null);
  assert.equal(off.votes.doomed, undefined);
  assert.equal(picker.setFavorite(anna, 'doomed', false).favoriteId, null, 'desmarcar duas vezes e inofensivo');
});

test('quem nunca escolheu ve a contagem do site mas nao tem favorita', () => {
  const { picker } = setup();
  picker.setFavorite(anna, 'doomed', true);
  const anon = picker.readState(null);
  assert.equal(anon.favoriteId, null);
  assert.equal(anon.votes.doomed, 1);
});

test('identidade e normalizada e validada', () => {
  assert.equal(asFavoriteIdentity('u:abc-123'), 'u:abc-123');
  assert.equal(asFavoriteIdentity('v:visitor-1'), 'v:visitor-1');
  assert.equal(asFavoriteIdentity('abc'), null);
  assert.equal(asFavoriteIdentity('u:'), null);
  assert.equal(asFavoriteIdentity(undefined), null);
  assert.equal(favoriteIdentityOfUser('6f1c2b40-1111-2222-3333-444455556666'), 'u:6f1c2b40-1111-2222-3333-444455556666');
});

test('a favorita e do usuario e vai para o perfil', () => {
  const { db, picker } = setup();
  const identity = favoriteIdentityOfUser('user-42');
  assert.ok(identity);
  picker.setFavorite(identity, 'unethical', true);
  const row = db.prepare('SELECT who, video_id FROM picks').all();
  assert.deepEqual(row, [{ who: 'u:user-42', video_id: 'unethical' }]);
});
