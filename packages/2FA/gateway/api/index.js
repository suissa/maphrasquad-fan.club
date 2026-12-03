const { createRouter } = require('../router');

// evolution-go local (Manager em http://localhost:24000/manager). Contrato confirmado:
//   POST {baseUrl}/send/text
//   headers: { apikey }
//   body: { number, text }
const DEFAULT_EVOLUTION_GO_URL = 'http://localhost:24000';
const SUPPORTED_CHANNELS = ['whatsapp'];

function normalizePhone(id) {
  const digits = String(id || '').replace(/\D/g, '');

  if (digits.length < 10 || digits.length > 15) {
    throw new Error('id (telefone) inválido.');
  }

  return digits;
}

// Traduz o envelope genérico { id, message } para o JSON que o evolution-go espera.
function buildEvolutionGoPayload({ id, message }) {
  if (!message || !String(message).trim()) {
    throw new Error('message é obrigatória.');
  }

  return {
    number: normalizePhone(id),
    text: String(message),
  };
}

function createEvolutionGoSender(options = {}) {
  const baseUrl = options.evolutionGoUrl || process.env.EVOLUTION_GO_URL || DEFAULT_EVOLUTION_GO_URL;
  const apiKey = options.evolutionGoApiKey || process.env.EVOLUTION_GO_API_KEY || process.env.EVOLUTION_GO_APIKEY || '';
  const fetchImpl = options.fetchImpl || fetch;

  return async function sendWhatsAppMessage({ id, message }) {
    const payload = buildEvolutionGoPayload({ id, message });
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) {
      headers.apikey = apiKey;
    }

    const response = await fetchImpl(`${baseUrl.replace(/\/$/, '')}/send/text`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(Number(process.env.EVOLUTION_GO_TIMEOUT_MS || 10000)),
    });

    if (!response.ok) {
      throw new Error(`Falha ao enviar mensagem via evolution-go: HTTP ${response.status}`);
    }

    return response.json().catch(() => ({ ok: true }));
  };
}

// Router HTTP: recebe { id, message, channel } e despacha para o sender do canal.
function createChannelRouter(options = {}) {
  const router = createRouter();
  const senders = {
    whatsapp: options.sendWhatsAppMessage || createEvolutionGoSender(options),
    ...options.senders,
  };

  router.post('/send', async (req, res) => {
    try {
      const { id, message, channel } = req.body || {};

      if (!id || !message) {
        return res.status(400).json({ error: 'id e message são obrigatórios.' });
      }

      if (!SUPPORTED_CHANNELS.includes(channel)) {
        return res.status(400).json({ error: `Canal "${channel}" não suportado.` });
      }

      const result = await senders[channel]({ id, message });

      return res.json({ sent: true, channel, result });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  });

  return router;
}

module.exports = {
  buildEvolutionGoPayload,
  createChannelRouter,
  createEvolutionGoSender,
  normalizePhone,
  SUPPORTED_CHANNELS,
};
