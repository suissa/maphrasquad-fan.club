const assert = require('node:assert/strict');
const https = require('node:https');
const { once } = require('node:events');
const { test } = require('node:test');
const WebSocket = require('ws');

const {
  createCertificateAuthority,
  createGrpcClientCredentials,
  createGrpcServerCredentials,
  createHttpsMtlsServer,
  createMtlsClientOptions,
  createWebSocketMtlsServer,
  issueCertificate,
} = require('./index');

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve(server.address().port);
    });
  });
}

function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

function requestText(url, options) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function createMaterial() {
  const ca = await createCertificateAuthority({ commonName: 'Transport Test CA' });
  const server = await issueCertificate(ca, {
    commonName: 'localhost',
    type: 'server',
    dnsNames: ['localhost'],
    ipAddresses: ['127.0.0.1'],
  });
  const client = await issueCertificate(ca, {
    commonName: 'transport-client',
    type: 'client',
  });

  return { ca, server, client };
}

test('HTTPS server requires a trusted client certificate', async () => {
  const material = await createMaterial();
  const server = createHttpsMtlsServer((req, res) => {
    assert.equal(req.client.authorized, true);
    res.end('mTLS ok');
  }, { ca: material.ca, server: material.server });
  const port = await listen(server);

  try {
    const response = await requestText(
      `https://127.0.0.1:${port}/`,
      createMtlsClientOptions({ ca: material.ca, client: material.client, servername: 'localhost' }),
    );

    assert.equal(response.statusCode, 200);
    assert.equal(response.body, 'mTLS ok');
    await assert.rejects(
      () => requestText(
        `https://127.0.0.1:${port}/`,
        createMtlsClientOptions({ ca: material.ca, servername: 'localhost' }),
      ),
      /certificate|required|alert/i,
    );
  } finally {
    await close(server);
  }
});

test('WebSocket server runs over the same mTLS transport material', async () => {
  const material = await createMaterial();
  const { server, webSocketServer } = createWebSocketMtlsServer({
    material: { ca: material.ca, server: material.server },
  });

  webSocketServer.on('connection', (socket) => {
    socket.on('message', (message) => socket.send(`echo:${message}`));
  });

  const port = await listen(server);
  const client = new WebSocket(`wss://127.0.0.1:${port}`, createMtlsClientOptions({
    ca: material.ca,
    client: material.client,
    servername: 'localhost',
  }));

  try {
    await once(client, 'open');
    client.send('ping');
    const [message] = await once(client, 'message');

    assert.equal(message.toString(), 'echo:ping');
  } finally {
    client.close();
    await close(server);
  }
});

test('creates gRPC TLS credentials for mutual authentication', async () => {
  const material = await createMaterial();
  const serverCredentials = createGrpcServerCredentials({
    ca: material.ca,
    server: material.server,
  });
  const clientCredentials = createGrpcClientCredentials({
    ca: material.ca,
    client: material.client,
  });

  assert.equal(typeof serverCredentials, 'object');
  assert.equal(typeof clientCredentials, 'object');
});
