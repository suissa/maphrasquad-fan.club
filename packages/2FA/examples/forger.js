const { GatewayAuthAgent } = require('../GatewayAuthAgent/forger');

function listen(server, port, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve(server.address());
    });
  });
}

function enabledByDefault(envName) {
  return !['0', 'false', 'off'].includes(String(process.env[envName] || '').toLowerCase());
}

async function main() {
  const { agent, gateway: forged } = await GatewayAuthAgent.forge({
    certDir: process.env.MTLS_DPOP_CERT_DIR,
    host: process.env.MTLS_DPOP_HOST || 'localhost',
    appBaseUrl: process.env.UI_ORIGIN || 'http://localhost:5173',
    security: {
      mtls: enabledByDefault('CHAPPIE_MTLS'),
      dpop: enabledByDefault('CHAPPIE_DPOP'),
    },
    ports: {
      http: Number(process.env.PORT || 3001),
      mtls: Number(process.env.MTLS_DPOP_PORT || 3443),
    },
  });

  const express = require('express');
  const path = require('path');
  forged.app.use(express.static(path.join(__dirname, 'public')));

  const httpAddress = await listen(forged.server, agent.config.ports.http);

  console.log(`${agent.projectName} / ${agent.name}`);
  console.log(`Modo: ${forged.mode}`);
  console.log(`Login Page: http://localhost:${httpAddress.port}/`);
  console.log(`Bootstrap HTTP: http://localhost:${httpAddress.port}/secure-magic-link/session`);

  if (forged.mtlsServer) {
    const mtlsAddress = await listen(
      forged.mtlsServer,
      agent.config.ports.mtls,
      agent.config.host,
    );
    console.log(`Gateway mTLS: https://${agent.config.host}:${mtlsAddress.port}`);
  } else {
    console.log('Gateway mTLS desligado por configuracao explicita; magic-link e passkey continuam ativos.');
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { main };
