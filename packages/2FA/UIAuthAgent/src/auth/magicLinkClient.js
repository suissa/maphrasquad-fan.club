const viteEnv = import.meta.env || {};

export const DEFAULT_MAGIC_LINK_API_URL = viteEnv.VITE_MAGIC_LINK_API_URL || 'http://localhost:3001/magic-link';

async function buildHeaders({
  url,
  method,
  sessionId,
  dpopProofFactory,
  headers = {},
}) {
  const nextHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (sessionId) {
    nextHeaders['X-MTLS-DPOP-Session'] = sessionId;
  }

  if (dpopProofFactory) {
    nextHeaders.DPoP = await dpopProofFactory(url, method);
  }

  return nextHeaders;
}

function readJson(response) {
  return response.json().catch(() => ({}));
}

export function isSecureMagicLinkApi(apiUrl = DEFAULT_MAGIC_LINK_API_URL) {
  return apiUrl.includes('/secure-magic-link');
}

export async function createSecureMagicLinkSession({
  apiUrl = DEFAULT_MAGIC_LINK_API_URL,
  dpopProofFactory,
  fetchImpl = fetch,
}) {
  const url = `${apiUrl.replace(/\/$/, '')}/session`;
  const method = 'POST';
  const response = await fetchImpl(url, {
    method,
    headers: await buildHeaders({ url, method, dpopProofFactory }),
  });
  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data.error || 'Erro ao preparar canal mTLS + DPoP.');
  }

  return data;
}

export async function requestMagicLink({
  apiUrl = DEFAULT_MAGIC_LINK_API_URL,
  phone,
  sessionId,
  dpopProofFactory,
  fetchImpl = fetch,
}) {
  const url = `${apiUrl.replace(/\/$/, '')}/request`;
  const method = 'POST';
  const response = await fetchImpl(url, {
    method,
    headers: await buildHeaders({ url, method, sessionId, dpopProofFactory }),
    body: JSON.stringify({ phone }),
  });
  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data.error || 'Erro ao solicitar o link de acesso.');
  }

  return data;
}

export async function consumeMagicLinkAccess({
  apiUrl = DEFAULT_MAGIC_LINK_API_URL,
  access,
  sessionId,
  dpopProofFactory,
  fetchImpl = fetch,
}) {
  const url = `${apiUrl.replace(/\/$/, '')}/access/consume`;
  const method = 'POST';
  const response = await fetchImpl(url, {
    method,
    headers: await buildHeaders({ url, method, sessionId, dpopProofFactory }),
    body: JSON.stringify({ access }),
  });
  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data.error || 'Erro ao consumir a URL de acesso.');
  }

  return data;
}
