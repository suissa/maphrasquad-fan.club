import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  canonicalUrl,
  canonicalVideoId,
  dedupeCompilations,
  normalizeCompilation,
  parseCompilationTitle,
  sortCompilations,
  validateCatalog
} from '../scripts/lib/compilations.mjs';

const catalog = JSON.parse(readFileSync(new URL('../data/reaction-compilations.json', import.meta.url), 'utf8'));

test('regra estrita aceita o padrao MAPHRA\'s "{musica} ({banda} Vocal Cover)"', () => {
  assert.deepEqual(
    parseCompilationTitle('Superhypercut of Youtubers reacting to MAPHRA\'s "Kill Or Be Killed (Jutes Vocal Cover)"'),
    { song: 'Kill Or Be Killed', band: 'Jutes' }
  );
  assert.deepEqual(
    parseCompilationTitle('MAPHRA\u2019s "Doomed (Bring Me The Horizon Vocal Cover)"'),
    { song: 'Doomed', band: 'Bring Me The Horizon' }
  );
});

test('regra estrita recusa variacoes fora do padrao', () => {
  const rejected = [
    'Youtubers reacting to MAPHRA covering Doomed',
    'MAPHRA\'s "Doomed (Bring Me The Horizon)"',
    'MAPHRA\'s "Doomed Bring Me The Horizon Vocal Cover"',
    'MAPHRA "Doomed (Bring Me The Horizon Vocal Cover)"',
    'MAPHRA\'s Doomed (Bring Me The Horizon Vocal Cover)',
    'someone else\'s "Doomed (Bring Me The Horizon Vocal Cover)"',
    ''
  ];
  for (const title of rejected) assert.equal(parseCompilationTitle(title), null, title);
});

test('id canonico sai de qualquer formato de URL do YouTube', () => {
  assert.equal(canonicalVideoId('_83gmya1rYw'), '_83gmya1rYw');
  assert.equal(canonicalVideoId('https://www.youtube.com/watch?v=_83gmya1rYw&t=42s'), '_83gmya1rYw');
  assert.equal(canonicalVideoId('https://youtu.be/dg1B9kRd2lc?si=abc'), 'dg1B9kRd2lc');
  assert.equal(canonicalVideoId('https://www.youtube.com/shorts/f1_9k1PL4D0'), 'f1_9k1PL4D0');
  assert.equal(canonicalVideoId('https://www.youtube.com/embed/hU897jKyi4Q'), 'hU897jKyi4Q');
  assert.equal(canonicalVideoId('nao-e-um-video'), null);
  assert.equal(canonicalVideoId(''), null);
});

test('normalizacao deriva url, embed, thumb e a regra a partir do titulo', () => {
  const record = normalizeCompilation({
    id: 'https://youtu.be/dg1B9kRd2lc',
    title: 'Superhypercut of Youtubers reacting to MAPHRA\'s "Circle With Me (Spiritbox Vocal Cover)"',
    channel: 'What a load of bollocks',
    channelUrl: 'https://www.youtube.com/@stevebollocks',
    publishedAt: '2026-09-15T19:00:23-07:00'
  });
  assert.ok(record);
  assert.equal(record.id, 'dg1B9kRd2lc');
  assert.equal(record.song, 'Circle With Me');
  assert.equal(record.band, 'Spiritbox');
  assert.equal(record.url, canonicalUrl('dg1B9kRd2lc'));
  assert.match(record.embed, /youtube-nocookie\.com\/embed\/dg1B9kRd2lc/);
  assert.match(record.thumbnail, /i\.ytimg\.com\/vi\/dg1B9kRd2lc\//);
  assert.equal(record.rule, 'MAPHRA\'s "Circle With Me (Spiritbox Vocal Cover)"');
});

test('canal oficial da MAPHRA e titulo fora do padrao nunca entram no catalogo', () => {
  const title = 'MAPHRA\'s "Doomed (Bring Me The Horizon Vocal Cover)"';
  assert.equal(normalizeCompilation({ id: 'f1_9k1PL4D0', title, channel: 'MAPHRA' }), null);
  assert.equal(normalizeCompilation({ id: 'f1_9k1PL4D0', title, channel: 'Maphra - Topic' }), null);
  assert.equal(normalizeCompilation({ id: 'f1_9k1PL4D0', title: 'reagindo a MAPHRA', channel: 'Canal' }), null);
  assert.equal(normalizeCompilation({ id: 'curto', title, channel: 'Canal' }), null);
});

test('deduplicacao mantem o primeiro registro de cada id', () => {
  const first = normalizeCompilation({ id: 'f1_9k1PL4D0', title: 'MAPHRA\'s "Doomed (Bring Me The Horizon Vocal Cover)"', channel: 'A' });
  const second = { ...first, channel: 'B' };
  const result = dedupeCompilations([first, second]);
  assert.equal(result.length, 1);
  assert.equal(result[0].channel, 'A');
});

test('ordenacao e determinística: data desc, sem data no fim, empate pelo id', () => {
  const sorted = sortCompilations([
    { id: 'ccccccccccc', publishedAt: '2026-01-01T00:00:00Z' },
    { id: 'bbbbbbbbbbb', publishedAt: '' },
    { id: 'aaaaaaaaaaa', publishedAt: '2026-09-15T00:00:00Z' },
    { id: 'ddddddddddd', publishedAt: '2026-01-01T00:00:00Z' }
  ]);
  assert.deepEqual(sorted.map((item) => item.id), ['aaaaaaaaaaa', 'ccccccccccc', 'ddddddddddd', 'bbbbbbbbbbb']);
});

test('catalogo versionado respeita a regra, a URL canonica e os metadados', () => {
  const validation = validateCatalog(catalog);
  assert.deepEqual(validation.errors, []);
  assert.ok(catalog.length > 0);
  for (const item of catalog) {
    assert.equal(item.url, canonicalUrl(item.id));
    assert.ok(item.channel, item.id + ' precisa de canal');
    assert.ok(item.publishedAt, item.id + ' precisa de data de publicacao');
    if (item.manual === true) {
      assert.ok(item.song, item.id + ' manual precisa de song');
      assert.ok(item.band, item.id + ' manual precisa de band');
    } else {
      assert.equal(parseCompilationTitle(item.title).song, item.song);
    }
  }
});

test('validacao pega adulteracao, duplicidade e url nao canonica', () => {
  const base = catalog.find((item) => item.manual !== true);
  const tampered = [
    [{ ...base, song: 'Outra Musica' }],
    [{ ...base, url: 'https://youtu.be/' + base.id }],
    [base, { ...base }],
    [{ ...base, channel: 'MAPHRA' }]
  ];
  for (const list of tampered) assert.equal(validateCatalog(list).ok, false);
  assert.equal(validateCatalog(catalog).ok, true);
});
