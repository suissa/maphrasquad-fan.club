import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  cleanFavoriteIdentity,
  cleanFavoriteTarget,
  createFavoriteStore,
  isFavoriteScope
} from '../server/dist/favorites.js';

function setup() {
  const db = new Database(':memory:');
  return { db, favorites: createFavoriteStore(db) };
}

test('favorito e unico por identidade e alvo, e alterna sem duplicar', () => {
  const { favorites } = setup();
  const first = favorites.toggle('v:abc', 'song', 'doomed');
  assert.deepEqual(first, { count: 1, mine: true, signal: 'internal' });
  const again = favorites.toggle('v:abc', 'song', 'doomed');
  assert.deepEqual(again, { count: 0, mine: false, signal: 'internal' });
  const explicit = favorites.toggle('v:abc', 'song', 'doomed', true);
  assert.equal(explicit.mine, true);
  assert.equal(favorites.toggle('v:abc', 'song', 'doomed', true).count, 1);
});

test('cada identidade conta uma vez e o mesmo alvo soma entre identidades', () => {
  const { favorites } = setup();
  favorites.toggle('v:abc', 'song', 'doomed', true);
  favorites.toggle('v:abc', 'song', 'doomed', true);
  favorites.toggle('u:user-1', 'song', 'doomed', true);
  const state = favorites.state('u:user-1', 'song', 'doomed');
  assert.equal(state.count, 2);
  assert.equal(state.mine, true);
  assert.equal(favorites.state('v:zzz', 'song', 'doomed').mine, false);
});

test('escopos distintos nao se misturam', () => {
  const { favorites } = setup();
  favorites.toggle('v:abc', 'song', 'doomed', true);
  favorites.toggle('v:abc', 'reaction', 'XyZ12345678', true);
  assert.equal(favorites.state('v:abc', 'song', 'doomed').count, 1);
  assert.equal(favorites.state('v:abc', 'reaction', 'doomed').count, 0);
  assert.equal(favorites.state('v:abc', 'reaction', 'XyZ12345678').count, 1);
});

test('contagens em lote devolvem zero para alvos sem favorito', () => {
  const { favorites } = setup();
  favorites.toggle('v:abc', 'song', 'doomed', true);
  const counts = favorites.countsFor('song', ['doomed', 'silence']);
  assert.deepEqual(counts, { doomed: 1, silence: 0 });
});

test('lista pessoal vem ordenada da mais recente e limitada', () => {
  const { favorites } = setup();
  favorites.toggle('v:abc', 'song', 'doomed', true);
  favorites.toggle('v:abc', 'song', 'silence', true);
  favorites.toggle('v:other', 'song', 'unethical', true);
  const items = favorites.listFor('v:abc');
  assert.equal(items.length, 2);
  assert.deepEqual(new Set(items.map((item) => item.targetId)), new Set(['doomed', 'silence']));
  assert.equal(favorites.listFor('v:abc', 1).length, 1);
  assert.deepEqual(favorites.listFor('', 10), []);
});

test('identidade e alvo sao validados e normalizados', () => {
  assert.equal(cleanFavoriteIdentity('u:abc'), 'u:abc');
  assert.equal(cleanFavoriteIdentity('v:abc'), 'v:abc');
  assert.equal(cleanFavoriteIdentity('abc'), '');
  assert.equal(cleanFavoriteIdentity('u:'), '');
  assert.equal(cleanFavoriteIdentity(undefined), '');
  assert.equal(cleanFavoriteTarget('  doomed   x  '), 'doomed x');
  assert.equal(cleanFavoriteTarget('x'.repeat(300)).length, 120);
  assert.equal(isFavoriteScope('song'), true);
  assert.equal(isFavoriteScope('gallery'), false);
});

test('alternar sem identidade falha em vez de gravar lixo', () => {
  const { favorites } = setup();
  assert.throws(() => favorites.toggle('', 'song', 'doomed'), /identidade obrigatoria/);
});
