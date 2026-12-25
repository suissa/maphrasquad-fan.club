import { test } from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  asDreamUserId,
  createDreamStore,
  DreamValidationError,
  parseDreamInput,
} from '../server/dist/dream.js';

test('parseDreamInput normaliza elenco, link do YouTube e remove duplicatas', () => {
  const parsed = parseDreamInput({
    headline: '  Maphra + Amy Lee + Serj + Jonathan Davis  ',
    story: 'Primeiro acorde caindo como um meteoro sobre uma catedral.\n\nAto I: o silêncio antes do estrondo.',
    referenceUrl: 'https://www.youtube.com/watch?v=Tk9TM7-eTmw&t=12s',
    referenceTitle: 'Falling In Reverse - "Joseph" (feat. Corey Taylor and Serj Tankian)',
    dreamFeat: ['Maphra', 'Amy Lee', 'maphra', 'Serj Tankian', 'Jonathan Davis'],
    bonusFeat: 'Corey Taylor (Slipknot)\nCorey Taylor (Slipknot)',
  });

  assert.equal(parsed.headline, 'Maphra + Amy Lee + Serj + Jonathan Davis');
  assert.equal(parsed.referenceUrl, 'https://www.youtube.com/watch?v=Tk9TM7-eTmw');
  assert.deepEqual(parsed.dreamFeat, ['Maphra', 'Amy Lee', 'Serj Tankian', 'Jonathan Davis']);
  assert.deepEqual(parsed.bonusFeat, ['Corey Taylor (Slipknot)']);
});

test('parseDreamInput rejeita título curto, descrição curta e link fora do YouTube', () => {
  assert.throws(
    () => parseDreamInput({ headline: 'ab', story: 'texto longo o suficiente para validar.' }),
    DreamValidationError,
  );
  assert.throws(
    () => parseDreamInput({ headline: 'Meu sonho', story: 'curto' }),
    DreamValidationError,
  );
  assert.throws(
    () =>
      parseDreamInput({
        headline: 'Meu sonho épico',
        story: 'texto longo o suficiente para validar o link.',
        referenceUrl: 'https://example.com/not-youtube',
      }),
    DreamValidationError,
  );
});

test('createDreamStore persiste, resume e remove o sonho por usuário', () => {
  const db = new Database(':memory:');
  const store = createDreamStore(db);
  const userId = asDreamUserId('user-suissa');

  assert.equal(store.get(userId), null);
  assert.equal(store.getSummary(userId), null);

  const saved = store.save(
    userId,
    parseDreamInput({
      headline: 'O Apocalipse Vocal Definitivo',
      story: 'Imagine quatro lendas no mesmo palco cinematográfico.',
      referenceUrl: 'https://youtu.be/Tk9TM7-eTmw',
      referenceTitle: 'Falling In Reverse - "Joseph"',
      dreamFeat: ['Maphra', 'Amy Lee', 'Serj Tankian', 'Jonathan Davis'],
      bonusFeat: ['Corey Taylor'],
    }),
    () => '2026-12-25T08:00:00.000Z',
  );

  assert.equal(saved.referenceVideoId, 'Tk9TM7-eTmw');
  assert.equal(saved.updatedAt, '2026-12-25T08:00:00.000Z');

  const summary = store.getSummary(userId);
  assert.ok(summary !== null);
  assert.equal(summary.headline, 'O Apocalipse Vocal Definitivo');
  assert.equal(summary.referenceVideoId, 'Tk9TM7-eTmw');
  assert.deepEqual(summary.dreamFeat, ['Maphra', 'Amy Lee', 'Serj Tankian', 'Jonathan Davis']);
  assert.deepEqual(summary.bonusFeat, ['Corey Taylor']);

  assert.equal(store.remove(userId), true);
  assert.equal(store.remove(userId), false);
  assert.equal(store.get(userId), null);
  db.close();
});
