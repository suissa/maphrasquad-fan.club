/**
 * Código de 6 dígitos como alternativa à passkey.
 *
 * O link do WhatsApp prova a posse do telefone; quando o navegador onde ele foi
 * aberto não abre o prompt de passkey (webview de WhatsApp/Instagram), o mesmo
 * telefone recebe um código curto. O código vale 10 minutos, aceita 5 tentativas
 * e só serve no link que o pediu.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE_LENGTH,
  CODE_TTL_MS,
  MAX_CODE_ATTEMPTS,
  cleanCodeInput,
  codeMessage,
  generateCode,
  hashCode,
  isValidCodeShape,
  phoneKey,
} from '../server/dist/twofa-code.js';

test('codigo tem 6 digitos e preserva o zero a esquerda', () => {
  assert.equal(generateCode(() => 42), '000042');
  assert.equal(generateCode(() => 999999), '999999');
  assert.equal(generateCode().length, CODE_LENGTH);
});

test('codigo gerado e sempre 6 digitos, mesmo sorteando 0', () => {
  assert.equal(generateCode(() => 0), '000000');
  assert.match(generateCode(), /^\d{6}$/);
});

test('colar o codigo com espaco ou hifen passa', () => {
  assert.equal(cleanCodeInput(' 123 456 '), '123456');
  assert.equal(cleanCodeInput('123-456'), '123456');
  assert.equal(cleanCodeInput('12a34b56'), '123456');
});

test('formato exige exatamente 6 digitos', () => {
  assert.equal(isValidCodeShape('123456'), true);
  assert.equal(isValidCodeShape('12345'), false);
  assert.equal(isValidCodeShape('1234567'), false);
  assert.equal(isValidCodeShape('12345a'), false);
  assert.equal(isValidCodeShape(''), false);
});

test('hash amarra o codigo ao token do link', () => {
  const tokenA = 'a'.repeat(64);
  const tokenB = 'b'.repeat(64);
  assert.equal(hashCode('123456', tokenA), hashCode('123456', tokenA));
  assert.notEqual(hashCode('123456', tokenA), hashCode('123456', tokenB));
  assert.notEqual(hashCode('123456', tokenA), hashCode('654321', tokenA));
});

test('o hash nao guarda o codigo em claro', () => {
  const hash = hashCode('123456', 'a'.repeat(64));
  assert.equal(hash.length, 64);
  assert.equal(hash.includes('123456'), false);
});

test('mensagem do WhatsApp leva o codigo e o prazo', () => {
  const text = codeMessage('123456');
  assert.match(text, /123456/);
  assert.match(text, /10 minutos/);
});

test('login sem link amarra o codigo ao telefone, nao a um token', () => {
  assert.equal(phoneKey('5515991957645'), 'tel:5515991957645');
  assert.notEqual(
    hashCode('123456', phoneKey('5515991957645')),
    hashCode('123456', phoneKey('5515991957646')),
  );
});

test('prazo e tentativas do codigo sao os documentados', () => {
  assert.equal(CODE_TTL_MS, 10 * 60 * 1000);
  assert.equal(MAX_CODE_ATTEMPTS, 5);
});
