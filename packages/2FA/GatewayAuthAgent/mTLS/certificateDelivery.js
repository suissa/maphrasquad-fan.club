function stripRuntimeKeys(material, { includePrivateKey = false } = {}) {
  if (!material) {
    return undefined;
  }

  const publicMaterial = {
    commonName: material.commonName,
    type: material.type,
    cert: material.cert,
  };

  if (includePrivateKey) {
    publicMaterial.key = material.key;
  }

  return publicMaterial;
}

function send(res, statusCode, headers, body) {
  res.statusCode = statusCode;
  Object.entries(headers).forEach(([name, value]) => res.setHeader(name, value));
  res.end(body);
}

function createCertificateDeliveryPayload(bundle) {
  return {
    ca: stripRuntimeKeys(bundle.ca),
    server: stripRuntimeKeys(bundle.server),
    client: stripRuntimeKeys(bundle.client, { includePrivateKey: true }),
    usage: {
      note: 'Importe o certificado cliente no sistema/browser antes de acessar o endpoint HTTPS mTLS.',
      curl: 'curl --cert client.crt --key client.key --cacert ca.crt https://localhost:3443/magic-link',
    },
  };
}

function createCertificateDeliveryHandler(bundle) {
  if (!bundle?.ca?.cert || !bundle?.client?.cert || !bundle?.client?.key) {
    throw new TypeError('bundle with ca.cert, client.cert and client.key is required');
  }

  return (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const headers = {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    };

    if (url.pathname === '/client-bundle.json') {
      return send(res, 200, {
        ...headers,
        'Content-Type': 'application/json; charset=utf-8',
      }, JSON.stringify(createCertificateDeliveryPayload(bundle), null, 2));
    }

    if (url.pathname === '/ca.crt') {
      return send(res, 200, {
        ...headers,
        'Content-Type': 'application/x-pem-file; charset=utf-8',
        'Content-Disposition': 'attachment; filename="ca.crt"',
      }, bundle.ca.cert);
    }

    if (url.pathname === '/client.crt') {
      return send(res, 200, {
        ...headers,
        'Content-Type': 'application/x-pem-file; charset=utf-8',
        'Content-Disposition': 'attachment; filename="client.crt"',
      }, bundle.client.cert);
    }

    if (url.pathname === '/client.key') {
      return send(res, 200, {
        ...headers,
        'Content-Type': 'application/x-pem-file; charset=utf-8',
        'Content-Disposition': 'attachment; filename="client.key"',
      }, bundle.client.key);
    }

    return send(res, 404, {
      ...headers,
      'Content-Type': 'text/plain; charset=utf-8',
    }, 'Not found');
  };
}

module.exports = {
  createCertificateDeliveryHandler,
  createCertificateDeliveryPayload,
};
