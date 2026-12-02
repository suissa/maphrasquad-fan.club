const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { spawn } = require('node:child_process');

test('E2E: generates magic-link and sends to WhatsApp route', async () => {
  // 1. Create a mock WhatsApp server on port 8008
  let receivedPayload = null;
  let receivedHeaders = null;

  const mockWhatsAppServer = http.createServer((req, res) => {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      if (req.url === '/send/text' && req.method === 'POST') {
        receivedHeaders = req.headers;
        try {
          receivedPayload = JSON.parse(body);
        } catch (e) {
          console.error("Error parsing body", e);
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } else {
        res.writeHead(404);
        res.end();
      }
    });
  });

  await new Promise(resolve => mockWhatsAppServer.listen(8009, resolve));

  // 2. Start the main service
  const serverProcess = spawn('node', ['index.js'], {
    stdio: 'pipe',
    cwd: __dirname,
    env: {
      ...process.env,
      PORT: '0',
      MTLS_DPOP_PORT: '0',
      WHATSAPP_SEND_TEXT_URL: 'http://localhost:8009/send/text',
      MAGIC_LINK_SECRET: process.env.MAGIC_LINK_SECRET || 'e2e-magic-link-secret',
      WHATSAPP_API_KEY: process.env.WHATSAPP_API_KEY || 'e2e-whatsapp-api-key'
    }
  });

  // Wait for the server to start by checking stdout
  let gatewayBaseUrl = '';
  await new Promise((resolve, reject) => {
    let started = false;
    const timeout = setTimeout(() => {
      if (!started) {
        reject(new Error('Gateway nao iniciou em ate 15 segundos.'));
      }
    }, 15_000);
    serverProcess.stdout.on('data', (data) => {
      const output = data.toString();
      const match = output.match(/Servidor de sinalização rodando na porta (\d+)/);
      if (!started && match) {
        gatewayBaseUrl = `http://localhost:${match[1]}`;
        started = true;
        clearTimeout(timeout);
        resolve();
      }
    });
    serverProcess.stderr.on('data', (data) => {
      if (!started) {
        clearTimeout(timeout);
        reject(new Error(data.toString()));
      }
    });
  });

  try {
    // 3. Trigger the magic-link request
    const response = await fetch(`${gatewayBaseUrl}/magic-link/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '+55 41 9540-4193' })
    });

    const responseData = await response.json();

    // 4. Assertions
    assert.equal(response.status, 200);
    assert.equal(responseData.sent, true);

    // Allow a small delay for the async HTTP request to the mock WhatsApp server to complete
    await new Promise(resolve => setTimeout(resolve, 500));

    assert.ok(receivedPayload, 'O payload deveria ter sido recebido pelo servidor WhatsApp mockado na porta 8008');
    assert.equal(receivedPayload.number, '554195404193', 'O número do telefone deve estar formatado apenas com dígitos');
    assert.match(receivedPayload.text, /^http:\/\/localhost:3001\/magic-link\/confirm\?token=/, 'O texto deve conter a URL correta do magic link');
    assert.equal(receivedHeaders.apikey, 'e2e-whatsapp-api-key', 'A apikey correta deve ser enviada nos headers');

    console.log('✅ Teste E2E concluído com sucesso!');
    console.log('Payload recebido no WhatsApp:', receivedPayload);
  } finally {
    // Clean up
    serverProcess.kill();
    await new Promise(resolve => mockWhatsAppServer.close(resolve));
  }
});
