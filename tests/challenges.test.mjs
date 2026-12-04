import test from 'node:test';
import assert from 'node:assert/strict';
import Database from 'better-sqlite3';
import {
  ChallengeError,
  challengeIdentity,
  cleanEntryUrl,
  createChallengeStore,
  isChallengeKind
} from '../server/dist/challenges.js';

function setup() {
  const db = new Database(':memory:');
  const store = createChallengeStore(db);
  const challenge = store.create({
    kind: 'vocal',
    title: 'Vocal Challenge: Doomed',
    brief: 'Interprete o cover de Doomed com sua voz e envie o link do video.',
    rules: 'Uma inscricao por pessoa; video proprio; sem edicoes vocais.',
    songKey: 'doomed',
    createdBy: 'u:admin'
  });
  return { db, store, challenge };
}

const entryInput = (who, overrides = {}) => ({
  who,
  title: 'Minha interpretacao',
  url: 'https://example.com/vocal-' + who.replace(/\W/g, ''),
  rights: true,
  ...overrides
});

test('desafio nasce em rascunho e so aceita inscricao quando aberto', () => {
  const { store, challenge } = setup();
  assert.equal(challenge.status, 'draft');
  assert.equal(challenge.acceptsEntries, false);
  assert.equal(challenge.acceptsVotes, false);
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana')), (error) => error.status === 409);
  const open = store.setStatus(challenge.id, 'open', 'u:admin');
  assert.equal(open.status, 'open');
  assert.equal(open.acceptsEntries, true);
  assert.equal(store.submitEntry(challenge.id, entryInput('v:ana')).status, 'pending');
});

test('tipos de desafio sao explicitos', () => {
  const { store } = setup();
  assert.equal(isChallengeKind('visual'), true);
  assert.equal(isChallengeKind('podcast'), false);
  assert.throws(() => store.create({ kind: 'podcast', title: 'Desafio podcast', brief: 'Descricao suficientemente longa para passar.', createdBy: 'u:admin' }), /tipo de desafio invalido/);
});

test('criacao valida titulo, descricao, identidade e janela', () => {
  const { store } = setup();
  const base = { kind: 'visual', title: 'Visual Challenge', brief: 'Crie uma arte inspirada no cover de Doomed.', createdBy: 'u:admin' };
  assert.throws(() => store.create({ ...base, title: 'abc' }), /5 caracteres/);
  assert.throws(() => store.create({ ...base, brief: 'curta' }), /20 caracteres/);
  assert.throws(() => store.create({ ...base, createdBy: '' }), /identidade/);
  assert.throws(() => store.create({ ...base, opensAt: '2026-05-02T00:00:00Z', closesAt: '2026-05-01T00:00:00Z' }), /depois da abertura/);
  assert.throws(() => store.create({ ...base, opensAt: 'nao-e-data' }), /data invalida/);
});

test('inscricao exige direitos, https e e unica por identidade', () => {
  const { store, challenge } = setup();
  store.setStatus(challenge.id, 'open', 'u:admin');
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana', { rights: false })), /direitos de uso/);
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana', { url: 'http://example.com/x' })), /https/);
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana', { url: 'nao-e-url' })), /invalida/);
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana', { title: 'ab' })), /3 caracteres/);
  store.submitEntry(challenge.id, entryInput('v:ana'));
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana')), /ja enviou/);
  assert.equal(store.submitEntry(challenge.id, entryInput('v:bruno')).status, 'pending');
});

test('janela do desafio e respeitada no envio e no voto', () => {
  const { store } = setup();
  const challenge = store.create({
    kind: 'vocal',
    title: 'Vocal Challenge: Silence',
    brief: 'Interprete Silence e envie o link do seu video publicado.',
    opensAt: '2026-01-10T00:00:00Z',
    closesAt: '2026-01-20T00:00:00Z',
    createdBy: 'u:admin'
  });
  store.setStatus(challenge.id, 'open', 'u:admin');
  const before = new Date('2026-01-05T00:00:00Z');
  assert.throws(() => store.submitEntry(challenge.id, entryInput('v:ana'), before), /fora da janela/);
  const during = new Date('2026-01-15T00:00:00Z');
  const entry = store.submitEntry(challenge.id, entryInput('v:ana'), during);
  const after = new Date('2026-01-25T00:00:00Z');
  assert.throws(() => store.vote(entry.id, 'v:bruno', 5, after), /fora da janela/);
});

test('voto e 1-5, unico por identidade, editavel e sem autoavaliacao', () => {
  const { store, challenge } = setup();
  store.setStatus(challenge.id, 'open', 'u:admin');
  const entry = store.submitEntry(challenge.id, entryInput('v:ana'));
  assert.throws(() => store.vote(entry.id, 'v:ana', 5), /propria inscricao/);
  assert.throws(() => store.vote(entry.id, 'v:bruno', 0), /1 a 5/);
  assert.throws(() => store.vote(entry.id, 'v:bruno', 6), /1 a 5/);
  const first = store.vote(entry.id, 'v:bruno', 4);
  assert.equal(first.votes, 1);
  assert.equal(first.average, 4);
  const updated = store.vote(entry.id, 'v:bruno', 5);
  assert.equal(updated.votes, 1);
  assert.equal(updated.average, 5);
});

test('moderacao aprova/rejeita/oculta e so aprovadas entram na apuracao', () => {
  const { store, challenge } = setup();
  store.setStatus(challenge.id, 'open', 'u:admin');
  const ana = store.submitEntry(challenge.id, entryInput('v:ana'));
  const bruno = store.submitEntry(challenge.id, entryInput('v:bruno'));
  store.moderateEntry(ana.id, 'approve', 'u:admin');
  store.moderateEntry(bruno.id, 'reject', 'u:admin', 'sem direitos');
  store.vote(ana.id, 'v:bruno', 4);
  const closed = store.close(challenge.id, 'u:admin');
  assert.equal(closed.status, 'closed');
  assert.equal(closed.winnerEntryId, ana.id);
  assert.equal(closed.acceptsEntries, false);
  assert.equal(closed.acceptsVotes, false);
});

test('encerramento escolhe media, depois votos, e registra auditoria', () => {
  const { store, challenge } = setup();
  store.setStatus(challenge.id, 'open', 'u:admin');
  const ana = store.submitEntry(challenge.id, entryInput('v:ana'));
  const bruno = store.submitEntry(challenge.id, entryInput('v:bruno'));
  const caio = store.submitEntry(challenge.id, entryInput('v:caio'));
  for (const entry of [ana, bruno, caio]) store.moderateEntry(entry.id, 'approve', 'u:admin');
  store.vote(ana.id, 'v:x', 4); store.vote(ana.id, 'v:y', 4);
  store.vote(bruno.id, 'v:x', 5);
  store.vote(caio.id, 'v:x', 2);
  const closed = store.close(challenge.id, 'u:admin');
  assert.equal(closed.winnerEntryId, bruno.id);
  assert.throws(() => store.close(challenge.id, 'u:admin'), /ja encerrado/);
  const actions = store.events(challenge.id, 50).map((event) => event.action);
  for (const expected of ['created', 'status', 'entry_submitted', 'entry_approve', 'closed']) {
    assert.ok(actions.includes(expected), expected);
  }
});

test('inscricao oculta nao recebe voto e nao aparece para estranhos', () => {
  const { store, challenge } = setup();
  store.setStatus(challenge.id, 'open', 'u:admin');
  const ana = store.submitEntry(challenge.id, entryInput('v:ana'));
  store.moderateEntry(ana.id, 'hide', 'u:admin');
  assert.throws(() => store.vote(ana.id, 'v:bruno', 5), /nao encontrada/);
  const view = store.get(challenge.id, 'v:bruno');
  assert.equal(view.entries.length, 0);
});

test('identidade e url sao normalizadas', () => {
  assert.equal(challengeIdentity('u:abc'), 'u:abc');
  assert.equal(challengeIdentity('v:abc'), 'v:abc');
  assert.equal(challengeIdentity('abc'), '');
  assert.equal(cleanEntryUrl('https://example.com/x#hash'), 'https://example.com/x');
  assert.throws(() => cleanEntryUrl('ftp://example.com/x'), /https/);
  assert.equal(ChallengeError.name, 'ChallengeError');
});
