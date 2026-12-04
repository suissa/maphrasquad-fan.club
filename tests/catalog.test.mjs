import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogSummary, canonicalVideoUrl, validateCatalog } from '../scripts/lib/catalog.mjs';

const load = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));
const base = () => ({
  site: structuredClone(load('site.json')),
  videos: structuredClone(load('videos.json')),
  reactions: structuredClone(load('reactions-by-song.json'))
});

test('catalogo versionado e consistente e os totais fecham', () => {
  const data = base();
  const result = validateCatalog(data);
  assert.deepEqual(result.errors, []);
  assert.equal(result.ok, true);
  assert.equal(result.expectedTotals.songs, data.site.songs.length);
  assert.equal(data.site.totals.views, result.expectedTotals.views);
  assert.equal(data.site.totals.reactions, result.expectedTotals.reactions);
});

test('divergencia nos totais e detectada', () => {
  const data = base();
  data.site.totals.views += 1;
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.startsWith('totals.views')));
});

test('key duplicada e detectada', () => {
  const data = base();
  data.site.songs[1].key = data.site.songs[0].key;
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('key duplicada')));
});

test('id invalido e url nao canonica sao detectados', () => {
  const data = base();
  data.site.songs[0].id = 'curto';
  data.site.songs[1].url = 'https://youtu.be/' + data.site.songs[1].id;
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('id de video invalido')));
  assert.ok(result.errors.some((error) => error.includes('url deve ser a canonica')));
});

test('proveniencia divergente entre site.json e videos.json e detectada', () => {
  const data = base();
  const id = data.site.songs[0].id;
  data.videos[id].views += 10;
  data.videos[id].publish = '2020-01-01T00:00:00-03:00';
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('views diverge')));
  assert.ok(result.errors.some((error) => error.includes('publish diverge')));
});

test('contagem de reactions precisa bater com a lista do site', () => {
  const data = base();
  data.site.songs[0].reactions.pop();
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('difere da lista do site')));
});

test('reaction nao pode ser o proprio cover nem repetir id entre musicas', () => {
  const data = base();
  const [first, second] = data.site.songs;
  first.reactions[0].id = first.id;
  second.reactions[0].id = first.reactions[1].id;
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('nao pode ser o proprio cover')));
  assert.ok(result.errors.some((error) => error.includes('reaction duplicada')));
});

test('registros fora do catalogo sao detectados nos dois sentidos', () => {
  const data = base();
  data.reactions['musica-fantasma'] = { song: 'Fantasma', reactions: [] };
  data.videos['ZZZZZZZZZZZ'] = { id: 'ZZZZZZZZZZZ', title: 'fantasma', channel: 'MAPHRA', views: 0, publish: '2026-01-01T00:00:00-03:00' };
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('key fora do catalogo')));
  assert.ok(result.errors.some((error) => error.includes('id fora do catalogo')));
});

test('originalId divergente entre os arquivos e detectado', () => {
  const data = base();
  const key = data.site.songs[0].key;
  data.reactions[key].song.originalId = 'AAAAAAAAAAA';
  const result = validateCatalog(data);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('originalId diverge')));
});

test('resumo por musica traz views, reactions e url canonica', () => {
  const data = base();
  const rows = catalogSummary(data);
  assert.equal(rows.length, data.site.songs.length);
  for (const row of rows) {
    assert.equal(row.id, data.videos[row.id].id);
    assert.equal(row.reactions, data.site.songs.find((song) => song.key === row.key).reactions.length);
    assert.equal(canonicalVideoUrl(row.id), 'https://www.youtube.com/watch?v=' + row.id);
  }
});
