/**
 * Guarda de segurança do login: o WhatsApp recebe só o código de 6 dígitos.
 *
 * O dono do site recebeu três mensagens com link — uma delas apontando para
 * `http://127.0.0.1:8338/account/#link=...`, porque o link era montado a partir
 * do Host da requisição. Este teste trava a regressão em duas frentes:
 *
 *  1. `codeMessage` (o texto que vai para o WhatsApp) não tem URL nem token;
 *  2. a fonte do servidor e do app não voltou a oferecer link mágico.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');

async function ler(caminho) {
  return readFile(resolve(raiz, caminho), 'utf8');
}

const codigo = await import('../server/dist/twofa-code.js');

test('a mensagem do WhatsApp tem o código e nada mais', () => {
  const texto = codigo.codeMessage('123456');
  assert.match(texto, /\b123456\b/);
  assert.equal(/https?:\/\//i.test(texto), false, 'mensagem não pode ter URL');
  assert.equal(texto.includes('maphrasquad-fan.club'), false, 'mensagem não pode ter domínio');
  assert.equal(/[#?](link|token)=/i.test(texto), false, 'mensagem não pode ter token');
});

test('o servidor não tem mais rota de link mágico', async () => {
  const fonte = await ler('server/index.ts');
  for (const proibido of [
    '/api/2fa/request',
    '/api/2fa/passkey/options',
    '/api/2fa/passkey/verify',
    '/api/2fa/code/request',
    '/api/2fa/code/verify',
    'magicLinkFor',
    'devLinkFor',
    'stmtLinkInsert',
  ]) {
    assert.equal(fonte.includes(proibido), false, `${proibido} não deve existir no servidor`);
  }
  assert.equal(fonte.includes("from './magic-link.js'"), false, 'o servidor não importa mais magic-link');
});

test('o cadastro de passkey usa a sessão, não um token de link', async () => {
  const fonte = await ler('server/index.ts');
  for (const rota of [
    '/api/2fa/passkey/register/options',
    '/api/2fa/passkey/register/verify',
    '/api/2fa/passkey/login/options',
    '/api/2fa/passkey/login/verify',
  ]) {
    assert.equal(fonte.includes(rota), true, `${rota} precisa existir`);
  }
  assert.equal(fonte.includes('devLink'), false, 'nenhuma resposta pode devolver devLink');
});

test('a tela /account/ não menciona link nem token', async () => {
  const tela = await ler('web/src/pages/account.tsx');
  for (const proibido of ['Magic link', 'magic link', '#link=', 'devLink', 'extractMagicToken', 'Paste the link']) {
    assert.equal(tela.includes(proibido), false, `a tela não pode mencionar ${proibido}`);
  }
});
