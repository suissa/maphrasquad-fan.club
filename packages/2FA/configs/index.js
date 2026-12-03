const path = require('node:path');
const oneConfig = require('./one-config-4-all');

// Sobe 1 pasta em relação a repo/config para atingir a raiz do repo e varrer todos os .env e .yml (menos docker-compose)
const projectRoot = path.resolve(__dirname, '..');
const loaded = oneConfig.loadProjectConfig({
  rootDir: projectRoot,
  asGlobal: true,
});

const coreConfig = loaded.all || {};

// Sobrescritas dinâmicas adicionais por variáveis de ambiente se presentes
if (process.env.PORT && coreConfig.server) {
  coreConfig.server.port = Number(process.env.PORT);
}
if (process.env.UI_ORIGIN && coreConfig.server) {
  coreConfig.server.uiOrigin = process.env.UI_ORIGIN;
  if (coreConfig.magicLink?.routes) {
    coreConfig.magicLink.routes.appBaseUrl = process.env.UI_ORIGIN;
    coreConfig.magicLink.routes.securePublicBaseUrl = `${process.env.UI_ORIGIN.replace(/\/$/, '')}/secure-magic-link`;
  }
}
if (process.env.ORIGIN && coreConfig.server) {
  coreConfig.server.gatewayOrigin = process.env.ORIGIN;
  if (coreConfig.magicLink?.routes) {
    coreConfig.magicLink.routes.publicBaseUrl = process.env.ORIGIN;
  }
}
if (process.env.MTLS_DPOP_PORT && coreConfig.mtls) {
  coreConfig.mtls.port = Number(process.env.MTLS_DPOP_PORT);
}
if (process.env.MTLS_DPOP_HOST && coreConfig.mtls) {
  coreConfig.mtls.host = process.env.MTLS_DPOP_HOST;
  if (coreConfig.server) coreConfig.server.host = process.env.MTLS_DPOP_HOST;
}
if (process.env.MTLS_DPOP_CERT_DIR && coreConfig.mtls) {
  coreConfig.mtls.certDir = process.env.MTLS_DPOP_CERT_DIR;
}
if (process.env.RP_ID && coreConfig.magicLink?.rp) {
  coreConfig.magicLink.rp.id = process.env.RP_ID;
}
if (process.env.MAGIC_LINK_RP_NAME && coreConfig.magicLink?.rp) {
  coreConfig.magicLink.rp.name = process.env.MAGIC_LINK_RP_NAME;
}
if (process.env.MAGIC_LINK_SECRET && coreConfig.magicLink) {
  coreConfig.magicLink.secret = process.env.MAGIC_LINK_SECRET;
}
if (process.env.MAGIC_LINK_PASSKEY_PAGE && coreConfig.magicLink) {
  coreConfig.magicLink.passkeyPage = process.env.MAGIC_LINK_PASSKEY_PAGE;
}
if (process.env.EVOLUTION_GO_URL && coreConfig.channels?.whatsapp) {
  coreConfig.channels.whatsapp.url = process.env.EVOLUTION_GO_URL;
}
if (process.env.EVOLUTION_GO_API_KEY && coreConfig.channels?.whatsapp) {
  coreConfig.channels.whatsapp.apiKey = process.env.EVOLUTION_GO_API_KEY;
}

function getConfig(pathStr, defaultValue) {
  return oneConfig.getConfig(pathStr, defaultValue, coreConfig);
}

module.exports = {
  config: coreConfig,
  coreConfig,
  getConfig,
  oneConfig,
  configify: oneConfig,
  loadConfig: oneConfig.loadConfig,
  loadProjectConfig: oneConfig.loadProjectConfig,
  loadYaml: oneConfig.loadYaml,
  loadJson: oneConfig.loadJson,
  parseYaml: oneConfig.parseYaml,
};
