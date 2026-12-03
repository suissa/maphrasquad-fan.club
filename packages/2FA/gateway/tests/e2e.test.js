const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const { spawn } = require('node:child_process');

test('E2E: generates magic-link and sends to WhatsApp via evolution-go', async () => {
  // 1. Create a mock evolution-go server (POST /send/text)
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

  await new Promise(resolve => mockWhatsAppServer.listen(0, resolve));
  const mockPort = mockWhatsAppServer.address().port;

  // 2. Start the main service
  const serverProcess = spawn('node', ['index.js'], {
    stdio: 'pipe',
    cwd: path.join(__dirname, '..'),
    env: {
      ...process.env,
      PORT: '0',
      MTLS_DPOP_PORT: '0',
      EVOLUTION_GO_URL: `http://localhost:${mockPort}`,
      EVOLUTION_GO_API_KEY: 'test-evolution-go-key',
    }
  });

  // Wait for the server to start by checking stdout
  let gatewayBaseUrl = '';
  await new Promise((resolve, reject) => {
    let started = false;
    const timeout = setTimeout(() => {
      if (!started) {
        reject(new Error('Gateway nao iniciou em ate 30 segundos.'));
      }
    }, 30_000);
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

    assert.ok(receivedPayload, 'O payload deveria ter sido recebido pelo evolution-go mockado');
    assert.equal(receivedPayload.number, '554195404193', 'O número do telefone deve estar formatado apenas com dígitos');
    assert.match(receivedPayload.text, /^http:\/\/localhost:5173\/\?token=/, 'O texto deve conter a URL correta do magic link (UI, modo frontend)');
    assert.equal(receivedHeaders.apikey, 'test-evolution-go-key', 'A apikey correta deve ser enviada nos headers');

    console.log('✅ Teste E2E concluído com sucesso!');
    console.log('Payload recebido no WhatsApp:', receivedPayload);
  } finally {
    // Clean up
    serverProcess.kill();
    await new Promise(resolve => mockWhatsAppServer.close(resolve));
  }
});
