const https = require('node:https');
const grpc = require('@grpc/grpc-js');
const WebSocket = require('ws');
const { useLinearMaterial } = require('./linearAutoDestroy');

function normalizePem(value, label) {
  if (!value || typeof value !== 'string') {
    throw new TypeError(`${label} PEM is required`);
  }

  return value.trimEnd() + '\n';
}

function readCa(material) {
  return normalizePem(material?.ca?.cert || material?.ca, 'ca');
}

function readNamedMaterial(material, name) {
  const named = material?.[name];
  const cert = named?.cert || (name === 'server' ? material?.cert : undefined);
  const key = named?.key || (name === 'server' ? material?.key : undefined);

  return {
    cert: normalizePem(cert, `${name}.cert`),
    key: normalizePem(key, `${name}.key`),
  };
}

function createMtlsServerOptions(material, options = {}) {
  const server = readNamedMaterial(material, 'server');

  return {
    ca: readCa(material),
    cert: server.cert,
    key: server.key,
    requestCert: options.requestCert ?? true,
    rejectUnauthorized: options.rejectUnauthorized ?? true,
    minVersion: options.minVersion || 'TLSv1.2',
    ...options.tls,
  };
}

function createMtlsClientOptions(material, options = {}) {
  const client = material?.client;
  const clientOptions = client
    ? {
        cert: normalizePem(client.cert, 'client.cert'),
        key: normalizePem(client.key, 'client.key'),
      }
    : {};

  return {
    ca: readCa(material),
    rejectUnauthorized: options.rejectUnauthorized ?? true,
    minVersion: options.minVersion || 'TLSv1.2',
    servername: material?.servername || options.servername,
    ...clientOptions,
    ...options.tls,
  };
}

function createMtlsOptions(material, options = {}) {
  return createMtlsServerOptions(material, options);
}

function withLinearServerOptions(material, options, consumer) {
  const server = readNamedMaterial(material, 'server');
  const tlsOptions = {
    requestCert: options.requestCert ?? true,
    rejectUnauthorized: options.rejectUnauthorized ?? true,
    minVersion: options.minVersion || 'TLSv1.2',
    ...options.tls,
  };

  return useLinearMaterial(readCa(material), { label: 'mTLS CA PEM' }, (ca) => (
    useLinearMaterial(server.cert, { label: 'mTLS server certificate PEM' }, (cert) => (
      useLinearMaterial(server.key, { label: 'mTLS server private key PEM' }, (key) => (
        consumer({
          ...tlsOptions,
          ca,
          cert,
          key,
        })
      ))
    ))
  ));
}

function withLinearClientOptions(material, options, consumer) {
  const client = material?.client;
  const tlsOptions = {
    rejectUnauthorized: options.rejectUnauthorized ?? true,
    minVersion: options.minVersion || 'TLSv1.2',
    servername: material?.servername || options.servername,
    ...options.tls,
  };

  return useLinearMaterial(readCa(material), { label: 'mTLS client CA PEM' }, (ca) => {
    if (!client) {
      return consumer({
        ...tlsOptions,
        ca,
      });
    }

    return useLinearMaterial(
      normalizePem(client.cert, 'client.cert'),
      { label: 'mTLS client certificate PEM' },
      (cert) => useLinearMaterial(
        normalizePem(client.key, 'client.key'),
        { label: 'mTLS client private key PEM' },
        (key) => consumer({
          ...tlsOptions,
          ca,
          cert,
          key,
        }),
      ),
    );
  });
}

function createHttpsMtlsServer(requestListener, material, options = {}) {
  return withLinearServerOptions(
    material,
    options,
    (tlsOptions) => https.createServer(tlsOptions, requestListener),
  );
}

function createWebSocketMtlsServer(options = {}) {
  const server = options.server || createHttpsMtlsServer(
    options.requestListener || ((req, res) => {
      res.writeHead(404);
      res.end();
    }),
    options.material,
    options,
  );
  const webSocketServer = new WebSocket.Server({
    server,
    ...(options.webSocket || {}),
  });

  return { server, webSocketServer };
}

function createGrpcServerCredentials(material) {
  const server = readNamedMaterial(material, 'server');

  return useLinearMaterial(readCa(material), { label: 'gRPC CA PEM' }, (ca) => (
    useLinearMaterial(server.cert, { label: 'gRPC server certificate PEM' }, (cert) => (
      useLinearMaterial(server.key, { label: 'gRPC server private key PEM' }, (key) => (
        grpc.ServerCredentials.createSsl(
          ca,
          [{
            cert_chain: cert,
            private_key: key,
          }],
          true,
        )
      ))
    ))
  ));
}

function createGrpcClientCredentials(material) {
  const client = readNamedMaterial({ ...material, server: material?.client }, 'server');

  return useLinearMaterial(readCa(material), { label: 'gRPC client CA PEM' }, (ca) => (
    useLinearMaterial(client.key, { label: 'gRPC client private key PEM' }, (key) => (
      useLinearMaterial(client.cert, { label: 'gRPC client certificate PEM' }, (cert) => (
        grpc.credentials.createSsl(ca, key, cert)
      ))
    ))
  ));
}

function forge(config = {}) {
  const security = {
    minVersion: config.minVersion || 'TLSv1.2',
    requestCert: config.requestCert ?? true,
    rejectUnauthorized: config.rejectUnauthorized ?? true,
  };

  return {
    security,
    createGrpcClientCredentials,
    createGrpcServerCredentials,
    createHttpsMtlsServer(requestListener, material, options = {}) {
      return createHttpsMtlsServer(requestListener, material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createMtlsClientOptions(material, options = {}) {
      return createMtlsClientOptions(material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createMtlsServerOptions(material, options = {}) {
      return createMtlsServerOptions(material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createWebSocketMtlsServer(options = {}) {
      return createWebSocketMtlsServer({
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
  };
}

createHttpsMtlsServer.forge = forge;
createWebSocketMtlsServer.forge = forge;
createGrpcServerCredentials.forge = forge;
createGrpcClientCredentials.forge = forge;

module.exports = {
  createGrpcClientCredentials,
  createGrpcServerCredentials,
  createHttpsMtlsServer,
  createMtlsClientOptions,
  createMtlsOptions,
  createMtlsServerOptions,
  createWebSocketMtlsServer,
  forge,
  withLinearClientOptions,
  withLinearServerOptions,
};
