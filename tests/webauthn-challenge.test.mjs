/**
 * Desafio assinado pelo navegador (clientDataJSON).
 *
 * O mesmo link pode pedir `options` mais de uma vez (a tela pré-carrega e o
 * usuário clica antes da resposta). Verificar contra "o último desafio salvo"
 * invalidava a passkey recém-criada; o servidor agora procura o desafio que o
 * navegador de fato assinou.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { challengeFromClientData } from '../server/dist/webauthn.js';

const credential = (clientDataJSON) => ({ id: 'abc', response: { clientDataJSON } });

function clientData(payload) {
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

test('le o desafio que veio dentro do clientDataJSON', () => {
  const raw = clientData({ type: 'webauthn.create', challenge: 'C13UpP9HPzShTmKigvYy4XVnd04', origin: 'https://maphrasquad-fan.club' });
  assert.equal(challengeFromClientData(credential(raw)), 'C13UpP9HPzShTmKigvYy4XVnd04');
});

test('desafio antigo e novo no mesmo link: cada credencial aponta o seu', () => {
  const primeiro = clientData({ type: 'webauthn.create', challenge: 'antigo-123' });
  const segundo = clientData({ type: 'webauthn.get', challenge: 'novo-456' });
  assert.equal(challengeFromClientData(credential(primeiro)), 'antigo-123');
  assert.equal(challengeFromClientData(credential(segundo)), 'novo-456');
});

test('corpo invalido nao derruba o servidor', () => {
  assert.equal(challengeFromClientData(null), null);
  assert.equal(challengeFromClientData({}), null);
  assert.equal(challengeFromClientData({ response: {} }), null);
  assert.equal(challengeFromClientData(credential('nao-e-base64-json')), null);
  assert.equal(challengeFromClientData(credential(clientData({ semDesafio: true }))), null);
  assert.equal(challengeFromClientData(credential(clientData({ challenge: 42 }))), null);
  assert.equal(challengeFromClientData(credential(clientData({ challenge: '' }))), null);
});

test('clientDataJSON gigante e recusado sem decodificar', () => {
  assert.equal(challengeFromClientData(credential('a'.repeat(5000))), null);
});
