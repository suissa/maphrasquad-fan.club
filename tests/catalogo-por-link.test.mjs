/**
 * Cadastro de mashup/remix por link do YouTube (`server/youtube.ts`).
 *
 * O que precisa continuar verdadeiro:
 *  - qualquer forma de link do YouTube vira o id do vídeo (watch, youtu.be,
 *    shorts, embed), e link que não é YouTube é recusado;
 *  - o título decide: sem MAPHRA nem música dela, não entra;
 *  - a categoria decide: um remix não passa como mashup e vice-versa;
 *  - os títulos que já estão no catálogo continuam aceitos (nada de regra que
 *    rejeita os vídeos reais que cadastramos).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VideoRejection,
  categoryMarker,
  matchSong,
  normalizeTitle,
  parseYouTubeLink,
  validateVideoTitle,
  videoDescription,
} from '../server/dist/youtube.js';

const SONGS = [
  { key: 'take-me-back-to-eden', title: 'Sleep Token - Take Me Back To Eden' },
  { key: 'kill-or-be-killed', title: 'Jutes - Kill or be Killed' },
  { key: 'unethical', title: 'Faouzia - Unethical' },
  { key: 'silence', title: 'The Plot In You - Silence' },
  { key: 'doomed', title: 'Bring Me The Horizon - Doomed' },
  { key: 'circle-with-me', title: 'Spiritbox - Circle With Me' },
  { key: 'emptiness-machine', title: 'Linkin Park - The Emptiness Machine' },
  { key: 'impose', title: 'Bad Omens - Impose' },
];

/** Títulos reais cadastrados em `scripts/seed-catalog.mjs`. */
const REAL_MASHUPS = [
  "The Maphra + Faouzia Mashup You Didn't Know You Needed!",
  'Faouzia & MAPHRA - Unethical (Switching Vocals) | Mashup',
  'Sleep Token x MAPHRA - Take Me Back To Eden (Epic Duet Remix)',
  'Take Me Back To Eden Mashup - Sleep Token x Maphra',
  'Courtney LaPlante & MAPHRA - Circle With Me (Dual Vocal Edit)',
  'Bring Me The Horizon & MAPHRA - Doomed (Switching Vocals) | A Side',
  'They NEED to Collab! MAPHRA & Jutes "Kill or be Killed" Vocal Overlay',
  'Sleep Token x Maphra - Take Me Back To Eden (Epic Mix) | REMASTERED',
  'Maphra x The Plot In You - Silence (FULL MASHUP)',
  'Jutes and MAPHRA - Kill or Be Killed (Switching Vocals) | Mashup',
];

const REAL_REMIXES = [
  'Bring Me The Horizon - Doomed (slowed + reverb)',
  'Doomed (LeBek Remix)',
  'Unethical (slowed + reverb)',
  'Doomed 【Nightcore】',
  'Doomed (KRISTO Remix) [DnB]',
  'Silence (Lazarus Electrocore Remix)',
  'Doomed (Psytrance Remix)',
  'Kill or be Killed (Nightcore)',
];

function rejection(fn) {
  try {
    fn();
  } catch (error) {
    assert.ok(error instanceof VideoRejection, 'deveria ser uma VideoRejection');
    return error;
  }
  assert.fail('esperava uma recusa');
}

test('toda forma de link do YouTube vira o id do vídeo', () => {
  const expected = 'https://www.youtube.com/watch?v=kVww4E4_8Lc';
  const links = [
    'https://www.youtube.com/watch?v=kVww4E4_8Lc',
    'https://www.youtube.com/watch?v=kVww4E4_8Lc&t=30s',
    'https://m.youtube.com/watch?v=kVww4E4_8Lc&feature=share',
    'https://youtu.be/kVww4E4_8Lc?si=abc',
    'https://www.youtube.com/shorts/kVww4E4_8Lc',
    'https://www.youtube.com/embed/kVww4E4_8Lc',
    'https://www.youtube.com/live/kVww4E4_8Lc',
    'youtube.com/watch?v=kVww4E4_8Lc',
  ];
  for (const link of links) {
    const parsed = parseYouTubeLink(link);
    assert.equal(parsed.canonicalUrl, expected, link);
    assert.equal(parsed.id, 'kVww4E4_8Lc');
  }
});

test('link que não é vídeo do YouTube é recusado com motivo', () => {
  assert.equal(rejection(() => parseYouTubeLink('')).reason, 'empty');
  assert.equal(rejection(() => parseYouTubeLink('https://vimeo.com/12345')).reason, 'not_youtube');
  assert.equal(rejection(() => parseYouTubeLink('https://www.youtube.com/@maphra')).reason, 'no_video_id');
  assert.equal(rejection(() => parseYouTubeLink('https://www.youtube.com/watch?v=curto')).reason, 'no_video_id');
  assert.equal(rejection(() => parseYouTubeLink('javascript:alert(1)')).reason, 'not_youtube');
});

test('título normalizado e música reconhecida', () => {
  assert.equal(normalizeTitle('Doomed 【Nightcore】 — MAPHRA'), 'doomed nightcore maphra');
  assert.equal(matchSong('Bring Me The Horizon - Doomed (slowed)', SONGS)?.key, 'doomed');
  assert.equal(matchSong('Take Me Back To Eden Mashup - Sleep Token x Maphra', SONGS)?.key, 'take-me-back-to-eden');
  assert.equal(matchSong('Uma música qualquer sem relação', SONGS), null);
  // não confunde palavra parecida com o título da música
  assert.equal(matchSong('The band imposed a rule', SONGS), null);
});

test('os mashups reais do catálogo continuam aceitos', () => {
  for (const title of REAL_MASHUPS) {
    const result = validateVideoTitle(title, 'mashup', SONGS);
    assert.ok(result.marker.length > 0, title);
  }
});

test('os remixes reais do catálogo continuam aceitos', () => {
  for (const title of REAL_REMIXES) {
    const result = validateVideoTitle(title, 'remix', SONGS);
    assert.ok(result.marker.length > 0, title);
  }
});

test('vídeo sem relação com a MAPHRA é recusado', () => {
  const error = rejection(() => validateVideoTitle('Rick Astley - Never Gonna Give You Up (Official Video)', 'mashup', SONGS));
  assert.equal(error.reason, 'off_topic');
  assert.match(error.message, /MAPHRA/);
});

test('categoria errada é recusada com o nome da categoria', () => {
  const error = rejection(() => validateVideoTitle('Doomed (slowed + reverb)', 'mashup', SONGS));
  assert.equal(error.reason, 'wrong_category');
  assert.match(error.message, /mashup/);
  assert.equal(rejection(() => validateVideoTitle('Doomed (slowed + reverb)', 'reaction', SONGS)).reason, 'wrong_category');
});

test('reação e análise também são reconhecidas pelo título', () => {
  assert.ok(categoryMarker('MAPHRA Doomed - First time hearing', 'reaction'));
  assert.ok(categoryMarker('Vocal coach analysis: MAPHRA Doomed', 'technical_analysis'));
  assert.equal(categoryMarker('MAPHRA Doomed', 'reaction'), null);
});

test('descrição do cadastro diz de onde veio e tem tamanho mínimo', () => {
  const text = videoDescription({
    id: 'kVww4E4_8Lc',
    canonicalUrl: 'https://www.youtube.com/watch?v=kVww4E4_8Lc',
    title: 'Take Me Back To Eden Mashup - Sleep Token x Maphra',
    channel: 'Echo Ritual',
    thumbnailUrl: 'https://i.ytimg.com/vi/kVww4E4_8Lc/hqdefault.jpg',
    views: 65376,
    songKey: 'take-me-back-to-eden',
  });
  assert.match(text, /Echo Ritual/);
  assert.match(text, /Take Me Back To Eden/);
  assert.ok(text.length >= 20);
});
