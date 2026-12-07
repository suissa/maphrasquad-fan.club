/**
 * Modo dev do link mágico do 2FA.
 *
 * O link é a credencial de entrada daquele telefone: devolvê-lo no corpo da
 * resposta entrega o acesso a quem só sabe o número. Por isso só vale em
 * desenvolvimento explícito (`MAGIC_LINK_DEV=1` e `NODE_ENV !== 'production'`).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { devLinkAllowed, devLinkFor, magicLinkFor } from '../server/dist/magic-link.js';

const LINK = 'https://maphrasquad-fan.club/conta.html#link=abc123';

test('link do WhatsApp abre o app em /account/ com o token no hash', () => {
  assert.equal(
    magicLinkFor('https://maphrasquad-fan.club', 'abc123'),
    'https://maphrasquad-fan.club/account/#link=abc123',
  );
});

test('link do WhatsApp nao duplica barra quando a origem termina em /', () => {
  assert.equal(
    magicLinkFor('https://maphrasquad-fan.club/', 'abc123'),
    'https://maphrasquad-fan.club/account/#link=abc123',
  );
});

test('producao nunca devolve o link, mesmo com MAGIC_LINK_DEV=1', () => {
  const env = { MAGIC_LINK_DEV: '1', NODE_ENV: 'production' };
  assert.equal(devLinkAllowed(env), false);
  assert.equal(devLinkFor(LINK, env), undefined);
});

test('producao sem flag continua sem link (padrao do servidor)', () => {
  assert.equal(devLinkAllowed({ NODE_ENV: 'production' }), false);
  assert.equal(devLinkFor(LINK, { NODE_ENV: 'production' }), undefined);
  assert.equal(devLinkFor(LINK, {}), undefined, 'ambiente sem NODE_ENV tambem nao entrega o link');
});

test('dev com a flag recebe o link para o botao de teste', () => {
  const env = { MAGIC_LINK_DEV: '1', NODE_ENV: 'development' };
  assert.equal(devLinkAllowed(env), true);
  assert.equal(devLinkFor(LINK, env), LINK);
});

test('dev sem a flag nao entrega o link (o envio pelo WhatsApp precisa funcionar)', () => {
  const env = { NODE_ENV: 'development' };
  assert.equal(devLinkAllowed(env), false);
  assert.equal(devLinkFor(LINK, env), undefined);
});

test('so o valor exato "1" liga o modo dev', () => {
  for (const value of ['true', '0', 'yes', ' 1', '']) {
    assert.equal(devLinkAllowed({ MAGIC_LINK_DEV: value, NODE_ENV: 'development' }), false, `valor ${JSON.stringify(value)}`);
  }
});
