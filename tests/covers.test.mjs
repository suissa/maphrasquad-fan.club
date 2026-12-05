/**
 * Identidade dos covers: o id e o do catalogo; o link do YouTube e so um campo.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { asCoverId, coverView, findCover } from '../server/dist/covers.js';
import { getSiteSongs } from '../server/dist/db.js';

const catalog = getSiteSongs();

test('o id do cover e a chave do catalogo', () => {
  const first = catalog[0];
  assert.ok(asCoverId(first.key));
  assert.equal(findCover(first.key)?.title, first.title);
});

test('id de video do YouTube nao e id de cover', () => {
  const first = catalog[0];
  assert.equal(asCoverId(first.id), null, 'o id do YouTube nao identifica o cover');
  assert.equal(findCover(first.id), null);
});

test('id desconhecido, vazio e de outro tipo sao recusados', () => {
  assert.equal(asCoverId('nao-existe'), null);
  assert.equal(asCoverId(''), null);
  assert.equal(asCoverId('   '), null);
  assert.equal(asCoverId(undefined), null);
  assert.equal(asCoverId(42), null);
});

test('a visao do cover traz pagina, link do YouTube e imagem, sem id de video como identificador', () => {
  const first = catalog[0];
  const view = coverView(first);
  assert.equal(view.id, first.key);
  assert.equal(view.page, '/' + first.key + '.html');
  assert.match(view.youtubeUrl, /^https:\/\/www\.youtube\.com\/watch\?v=/);
  assert.equal(view.youtubeUrl, first.url);
  assert.equal(view.image, '/assets/covers/' + first.id + '.jpg');
  assert.equal(Object.prototype.hasOwnProperty.call(view, 'videoId'), false);
});

test('todo cover do catalogo tem id unico e link', () => {
  const ids = catalog.map((cover) => cover.key);
  assert.equal(new Set(ids).size, ids.length, 'ids de cover sao unicos');
  for (const cover of catalog) {
    const view = coverView(cover);
    assert.ok(view.youtubeUrl.startsWith('https://'), 'link do video presente em ' + cover.key);
    assert.ok(view.id.length > 2);
  }
});
