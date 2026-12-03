import * as https from 'node:https';
import * as grpc from '@grpc/grpc-js';
import * as WebSocket from 'ws';
import { useLinearMaterial } from './linearAutoDestroy';

export function normalizePem(value: any, label: string): string {
  if (!value || typeof value !== 'string') {
    throw new TypeError(`${label} PEM is required`);
  }
  return value.trimEnd() + '\n';
}

export function readCa(material: any): string {
  return normalizePem(material?.ca?.cert || material?.ca, 'ca');
}

export function readNamedMaterial(material: any, name: string) {
  const named = material?.[name];
  const cert = named?.cert || (name === 'server' ? material?.cert : undefined);
  const key = named?.key || (name === 'server' ? material?.key : undefined);

  return {
    cert: normalizePem(cert, `${name}.cert`),
    key: normalizePem(key, `${name}.key`),
  };
}

export function createMtlsServerOptions(material: any, options: any = {}) {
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

export function createMtlsClientOptions(material: any, options: any = {}) {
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

export function createMtlsOptions(material: any, options: any = {}) {
  return createMtlsServerOptions(material, options);
}

export function withLinearServerOptions(material: any, options: any, consumer: any) {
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

export function withLinearClientOptions(material: any, options: any, consumer: any) {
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

export function createHttpsMtlsServer(requestListener: any, material: any, options: any = {}) {
  return withLinearServerOptions(
    material,
    options,
    (tlsOptions: any) => https.createServer(tlsOptions, requestListener),
  );
}

export function createWebSocketMtlsServer(options: any = {}) {
  const server = options.server || createHttpsMtlsServer(
    options.requestListener || ((req: any, res: any) => {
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

export function createGrpcServerCredentials(material: any) {
  const server = readNamedMaterial(material, 'server');

  return useLinearMaterial(readCa(material), { label: 'gRPC CA PEM' }, (ca) => (
    useLinearMaterial(server.cert, { label: 'gRPC server certificate PEM' }, (cert) => (
      useLinearMaterial(server.key, { label: 'gRPC server private key PEM' }, (key) => (
        grpc.ServerCredentials.createSsl(
          Buffer.from(ca),
          [{
            cert_chain: Buffer.from(cert),
            private_key: Buffer.from(key),
          }],
          true,
        )
      ))
    ))
  ));
}

export function createGrpcClientCredentials(material: any) {
  const client = readNamedMaterial({ ...material, server: material?.client }, 'server');

  return useLinearMaterial(readCa(material), { label: 'gRPC client CA PEM' }, (ca) => (
    useLinearMaterial(client.key, { label: 'gRPC client private key PEM' }, (key) => (
      useLinearMaterial(client.cert, { label: 'gRPC client certificate PEM' }, (cert) => (
        grpc.credentials.createSsl(Buffer.from(ca), Buffer.from(key), Buffer.from(cert))
      ))
    ))
  ));
}

export function forge(config: any = {}) {
  const security = {
    minVersion: config.minVersion || 'TLSv1.2',
    requestCert: config.requestCert ?? true,
    rejectUnauthorized: config.rejectUnauthorized ?? true,
  };

  return {
    security,
    createGrpcClientCredentials,
    createGrpcServerCredentials,
    createHttpsMtlsServer(requestListener: any, material: any, options: any = {}) {
      return createHttpsMtlsServer(requestListener, material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createMtlsClientOptions(material: any, options: any = {}) {
      return createMtlsClientOptions(material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createMtlsServerOptions(material: any, options: any = {}) {
      return createMtlsServerOptions(material, {
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
    createWebSocketMtlsServer(options: any = {}) {
      return createWebSocketMtlsServer({
        ...options,
        minVersion: options.minVersion || security.minVersion,
        requestCert: options.requestCert ?? security.requestCert,
        rejectUnauthorized: options.rejectUnauthorized ?? security.rejectUnauthorized,
      });
    },
  };
}

(createHttpsMtlsServer as any).forge = forge;
(createWebSocketMtlsServer as any).forge = forge;
(createGrpcServerCredentials as any).forge = forge;
(createGrpcClientCredentials as any).forge = forge;
