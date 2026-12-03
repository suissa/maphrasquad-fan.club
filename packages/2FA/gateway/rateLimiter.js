// Rate limiter e cooldown para o endpoint de solicitação de Magic Link
// Protege contra flood de WhatsApp, enumeração de telefones e ataques de negação de serviço.

const DEFAULT_COOLDOWN_MS = 30 * 1000; // 30 segundos entre solicitações para o mesmo telefone
const DEFAULT_WINDOW_MS = 15 * 60 * 1000; // Janela de 15 minutos
const DEFAULT_MAX_PER_PHONE = 5; // Máximo de 5 envios por telefone em 15 minutos
const DEFAULT_MAX_PER_IP = 20; // Máximo de 20 envios por IP em 15 minutos

function createMagicLinkRateLimiter(options = {}) {
  const isTest = process.env.NODE_ENV === 'test';
  const cooldownMs = Number(options.cooldownMs ?? process.env.RATE_LIMIT_COOLDOWN_MS ?? (isTest ? 0 : DEFAULT_COOLDOWN_MS));
  const windowMs = Number(options.windowMs ?? process.env.RATE_LIMIT_WINDOW_MS ?? DEFAULT_WINDOW_MS);
  const maxPerPhone = Number(options.maxPerPhone ?? process.env.RATE_LIMIT_MAX_PER_PHONE ?? (isTest ? 1000 : DEFAULT_MAX_PER_PHONE));
  const maxPerIp = Number(options.maxPerIp ?? process.env.RATE_LIMIT_MAX_PER_IP ?? (isTest ? 1000 : DEFAULT_MAX_PER_IP));
  const enabled = options.enabled ?? (process.env.RATE_LIMIT_ENABLED !== 'false');

  // Armazenamento em memória com timestamps
  const ipHits = new Map();
  const phoneHits = new Map();
  const phoneLastRequest = new Map();

  function prune(map, now, windowSize) {
    for (const [key, timestamps] of map.entries()) {
      const valid = timestamps.filter((ts) => now - ts < windowSize);
      if (valid.length === 0) {
        map.delete(key);
      } else {
        map.set(key, valid);
      }
    }
  }

  function getClientIp(req) {
    return req.ip || req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || '127.0.0.1';
  }

  function middleware(req, res, next) {
    if (!enabled) {
      return next();
    }

    const now = Date.now();
    const ip = getClientIp(req);
    const rawPhone = req.body?.phone || req.body?.number;
    const phone = rawPhone ? String(rawPhone).replace(/\D/g, '') : null;

    // 1. Limpar entradas expiradas periodicamente
    if (Math.random() < 0.05) {
      prune(ipHits, now, windowMs);
      prune(phoneHits, now, windowMs);
    }

    // 2. Verificar Rate Limit por IP
    const currentIpHits = (ipHits.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (currentIpHits.length >= maxPerIp) {
      const oldest = currentIpHits[0];
      const retryAfterSeconds = Math.ceil((oldest + windowMs - now) / 1000);
      res.setHeader('Retry-After', retryAfterSeconds);
      res.setHeader('RateLimit-Limit', maxPerIp);
      res.setHeader('RateLimit-Remaining', 0);
      return res.status(429).json({
        error: 'Muitas tentativas a partir deste endereço IP. Por favor, aguarde antes de tentar novamente.',
        retryAfter: retryAfterSeconds,
      });
    }

    if (phone) {
      // 3. Verificar Cooldown por Telefone (evita cliques rápidos consecutivos)
      const lastReqTime = phoneLastRequest.get(phone);
      if (lastReqTime && (now - lastReqTime) < cooldownMs) {
        const remainingSeconds = Math.ceil((lastReqTime + cooldownMs - now) / 1000);
        res.setHeader('Retry-After', remainingSeconds);
        return res.status(429).json({
          error: `Aguarde ${remainingSeconds} segundo(s) antes de solicitar um novo link.`,
          retryAfter: remainingSeconds,
        });
      }

      // 4. Verificar Rate Limit por Telefone
      const currentPhoneHits = (phoneHits.get(phone) || []).filter((ts) => now - ts < windowMs);
      if (currentPhoneHits.length >= maxPerPhone) {
        const oldestPhoneReq = currentPhoneHits[0];
        const retryAfterSeconds = Math.ceil((oldestPhoneReq + windowMs - now) / 1000);
        res.setHeader('Retry-After', retryAfterSeconds);
        res.setHeader('RateLimit-Limit', maxPerPhone);
        res.setHeader('RateLimit-Remaining', 0);
        return res.status(429).json({
          error: 'Limite de solicitações para este número atingido. Aguarde antes de tentar novamente.',
          retryAfter: retryAfterSeconds,
        });
      }

      // Registrar hit para o telefone
      currentPhoneHits.push(now);
      phoneHits.set(phone, currentPhoneHits);
      phoneLastRequest.set(phone, now);
    }

    // Registrar hit para o IP
    currentIpHits.push(now);
    ipHits.set(ip, currentIpHits);

    res.setHeader('RateLimit-Limit', maxPerIp);
    res.setHeader('RateLimit-Remaining', Math.max(0, maxPerIp - currentIpHits.length));

    return next();
  }

  middleware.reset = () => {
    ipHits.clear();
    phoneHits.clear();
    phoneLastRequest.clear();
  };

  middleware.config = {
    cooldownMs,
    windowMs,
    maxPerPhone,
    maxPerIp,
    enabled,
  };

  return middleware;
}

module.exports = {
  createMagicLinkRateLimiter,
  DEFAULT_COOLDOWN_MS,
  DEFAULT_WINDOW_MS,
  DEFAULT_MAX_PER_PHONE,
  DEFAULT_MAX_PER_IP,
};
