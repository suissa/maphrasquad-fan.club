const assert = require('node:assert/strict');
const { test } = require('node:test');

const {
  buildEvolutionGoPayload,
  createEvolutionGoSender,
  normalizePhone,
} = require('./index');

test('normalizePhone strips non-digits and validates length', () => {
  assert.equal(normalizePhone('+55 (15) 99195-7645'), '5515991957645');
  assert.throws(() => normalizePhone('123'), /id \(telefone\) inválido/);
  assert.throws(() => normalizePhone(''), /id \(telefone\) inválido/);
});

test('buildEvolutionGoPayload maps { id, message } to the evolution-go { number, text } shape', () => {
  const payload = buildEvolutionGoPayload({ id: '+55 15 99195-7645', message: 'oi' });
  assert.deepEqual(payload, { number: '5515991957645', text: 'oi' });
});

test('buildEvolutionGoPayload rejects an empty message', () => {
  assert.throws(() => buildEvolutionGoPayload({ id: '5515991957645', message: '' }), /message é obrigatória/);
  assert.throws(() => buildEvolutionGoPayload({ id: '5515991957645' }), /message é obrigatória/);
});

test('createEvolutionGoSender posts { number, text } to {baseUrl}/send/text with the apikey header', async () => {
  const calls = [];
  const sendWhatsAppMessage = createEvolutionGoSender({
    evolutionGoUrl: 'http://evolution-go.test',
    evolutionGoApiKey: 'secret-key',
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ id: 'msg-1' }) };
    },
  });

  const result = await sendWhatsAppMessage({ id: '5515991957645', message: 'oi' });

  assert.deepEqual(result, { id: 'msg-1' });
  assert.equal(calls[0].url, 'http://evolution-go.test/send/text');
  assert.equal(calls[0].options.method, 'POST');
  assert.equal(calls[0].options.headers.apikey, 'secret-key');
  assert.deepEqual(JSON.parse(calls[0].options.body), { number: '5515991957645', text: 'oi' });
});

test('createEvolutionGoSender omits the apikey header when none is configured', async () => {
  const calls = [];
  const sendWhatsAppMessage = createEvolutionGoSender({
    evolutionGoUrl: 'http://evolution-go.test',
    fetchImpl: async (url, options) => {
      calls.push(options);
      return { ok: true, json: async () => ({}) };
    },
  });

  await sendWhatsAppMessage({ id: '5515991957645', message: 'oi' });

  assert.equal('apikey' in calls[0].headers, false);
});

test('createEvolutionGoSender throws when evolution-go responds with a non-2xx status', async () => {
  const sendWhatsAppMessage = createEvolutionGoSender({
    evolutionGoUrl: 'http://evolution-go.test',
    fetchImpl: async () => ({ ok: false, status: 500 }),
  });

  await assert.rejects(
    sendWhatsAppMessage({ id: '5515991957645', message: 'oi' }),
    /Falha ao enviar mensagem via evolution-go: HTTP 500/,
  );
});
