const { describe, it } = require('node:test');
const assert = require('node:assert');
const { config, getConfig } = require('./index');

describe('repo/config - core.yml + auto-discovery com one-config-4-all', () => {
  it('deve carregar informações do projeto', () => {
    assert.strictEqual(config.project.name, 'Chappie 2FA Passwordless Forger');
    assert.strictEqual(config.project.agentName, 'GatewayAuthAgent');
  });

  it('deve carregar configurações do servidor', () => {
    assert.strictEqual(config.server.host, 'localhost');
    assert.strictEqual(config.server.port, 3001);
    assert.strictEqual(config.server.uiOrigin, 'http://localhost:5173');
    assert.strictEqual(config.server.gatewayOrigin, 'http://localhost:3001');
    assert.deepStrictEqual(config.server.cors.methods, ['GET', 'POST']);
  });

  it('deve carregar configurações de segurança e mTLS', () => {
    assert.strictEqual(config.security.mode, 'secure');
    assert.strictEqual(config.security.secureOnly, true);
    assert.strictEqual(config.security.sessionTtlMs, 900000);
    assert.strictEqual(config.security.flags.magicLink, true);
    assert.strictEqual(config.security.flags.passkey, true);
    assert.strictEqual(config.security.flags.mtls, true);
    assert.strictEqual(config.security.flags.dpop, true);

    assert.strictEqual(config.mtls.port, 3443);
    assert.strictEqual(config.mtls.minVersion, 'TLSv1.2');
    assert.strictEqual(config.mtls.dpop.clockToleranceSeconds, 60);
  });

  it('deve carregar configurações de magic-link e WebAuthn', () => {
    assert.strictEqual(config.magicLink.passkeyPage, 'frontend');
    assert.strictEqual(config.magicLink.tokenTtlMs, 600000);
    assert.strictEqual(config.magicLink.accessTtlMs, 300000);
    assert.strictEqual(config.magicLink.rp.name, 'AllasCode');
    assert.strictEqual(config.magicLink.rp.id, 'localhost');
    assert.strictEqual(config.jwt.expiresIn, '24h');
  });

  it('deve carregar configurações de canais e WhatsApp com .env do gateway automaticamente', () => {
    assert.strictEqual(config.channels.whatsapp.driver, 'evolution-go');
    assert.strictEqual(config.channels.whatsapp.url, 'http://localhost:24000');
    // Carregado automaticamente do repo/gateway/.env
    assert.strictEqual(config.channels.whatsapp.apiKey, '999666');
    assert.strictEqual(process.env.EVOLUTION_GO_API_KEY, '999666');
    assert.strictEqual(config.channels.whatsapp.testPhone, '5515991957645');
  });

  it('deve carregar configurações do ui.config.yml via varredura automática', () => {
    assert.ok(config.runtime, 'Runtime da UI deve ser carregado via auto-discovery');
    assert.strictEqual(config.runtime.socketServerUrl, 'http://localhost:3001');
    assert.strictEqual(config.runtime.botPhone, '5515991957645');
  });

  it('deve permitir buscar propriedades via getConfig com dot notation', () => {
    assert.strictEqual(getConfig('server.port'), 3001);
    assert.strictEqual(getConfig('channels.whatsapp.driver'), 'evolution-go');
    assert.strictEqual(getConfig('channels.whatsapp.apiKey'), '999666');
    assert.strictEqual(getConfig('runtime.socketServerUrl'), 'http://localhost:3001');
    assert.strictEqual(getConfig('inexistente.chave', 'default_val'), 'default_val');
  });
});
