# Chappie 2FA Passwordless Forger - Defaults

Este documento lista os valores padrao do `Chappie 2FA Passwordless Forger`.

O uso sem configuracao executa o modo mais seguro:

```js
const { GatewayAuthAgent } = require('../GatewayAuthAgent/forger');

const { agent } = await GatewayAuthAgent.forge();
```

Esse default e o mais seguro porque mantem magic-link e passkey sempre ativos, cria sessao mTLS curta, exige DPoP por chamada sensivel, rejeita replay pelo `jti`, e emite token vinculado a `sid`, `deviceId`, telefone e `cnf`. Assim a autenticacao WebAuthn/passkey nao termina em token solto.

## Travas do 2FA Passwordless

mTLS e DPoP podem ser desligados para desenvolvimento local ou integracoes antigas. Magic-link e passkey nao podem ser desligados pelo normalizador, porque eles identificam o fluxo 2FA Passwordless.

```js
const { GatewayAuthAgent } = require('../GatewayAuthAgent/forger');

const { agent } = await GatewayAuthAgent.forge({
  security: {
    mtls: false,
    dpop: false,
    magicLink: false,
    passkey: false,
  },
});

console.log(agent.config.security);
// {
//   magicLink: true,
//   passkey: true,
//   mtls: false,
//   dpop: false,
//   replayRejection: true,
//   sessionProof: true
// }
```

## GatewayAuthAgent

Defaults de `repo/GatewayAuthAgent/forger.js`:

| Config | Padrao | Observacao |
| --- | --- | --- |
| `projectName` | `Chappie 2FA Passwordless Forger` | Nome fixo do projeto. |
| `agentName` | `GatewayAuthAgent` | Nome do Agent do gateway. |
| `host` | `localhost` | Host usado para material mTLS. |
| `appBaseUrl` | `http://localhost:5173` | Base da UI para retorno de acesso. |
| `certDir` | `undefined` | Cai para `MTLS_DPOP_CERT_DIR`; se ausente, usa `.runtime/mtls-dpop` do gateway. |
| `sessionTtlMs` | `900000` | 15 minutos. |
| `secureOnly` | `true` | Modo seguro por padrao. |
| `security.magicLink` | `true` | Travado como `true`. |
| `security.passkey` | `true` | Travado como `true`. |
| `security.mtls` | `true` | Pode ser desligado explicitamente. |
| `security.dpop` | `true` | Pode ser desligado explicitamente. |
| `security.replayRejection` | `true` | Mantem rejeicao de replay. |
| `security.sessionProof` | `true` | Mantem prova de posse vinculada a sessao. |
| `ports.http` | `3001` | Porta HTTP/bootstrap no exemplo `forger.js`. |
| `ports.mtls` | `3443` | Porta HTTPS mTLS no exemplo `forger.js`. |

Defaults de runtime do gateway:

| Config/env | Padrao |
| --- | --- |
| `PORT` | `3001` |
| `MTLS_DPOP_PORT` | `3443` |
| `MTLS_DPOP_HOST` | `localhost` |
| `UI_ORIGIN` | `http://localhost:5173` |
| `SECURE_PUBLIC_BASE_URL` | `${UI_ORIGIN}/secure-magic-link` |
| `ORIGIN` em `/magic-link` | `http://localhost:3001` |
| `ORIGIN` em `/auth` | `http://localhost:5173` |
| `RP_ID` | `localhost` |
| `MAGIC_LINK_RP_NAME` | `AllasCode` |
| `RP_NAME` legado de `/auth` | `SonicCall` |
| `MAGIC_LINK_SECRET` | **obrigatorio** — sem default; o modulo lanca erro se ausente |
| `PUBLIC_BASE_URL` | valor de `origin` do magic-link |
| `MAGIC_LINK_APP_BASE_URL` | valor de `publicBaseUrl` |
| `WHATSAPP_SEND_TEXT_URL` | `http://localhost:8008/send/text` |
| `WHATSAPP_API_KEY` | **obrigatorio** — sem default; o modulo lanca erro se ausente |
| `JWT_SECRET` | aleatorio por processo quando a env nao existe |
| Expiracao do JWT | `24h` |
| TTL do magic-link | `600000` ms |
| TTL do access grant | `300000` ms |
| TTL de sessao mTLS/DPoP | `900000` ms |
| Validade do certificado cliente | `1` dia |
| Validade padrao de certificados CA/server | `365` dias |
| Nome da CA gerada | `AllasCode Gateway Secure Magic Link CA` |
| Tolerancia de relogio DPoP | `60` segundos |
| Store de replay DPoP | `Set` em memoria por bootstrap/sessao |

Defaults de transporte mTLS/gRPC/WebSocket:

| Config | Padrao |
| --- | --- |
| `requestCert` | `true` |
| `rejectUnauthorized` | `true` |
| `minVersion` | `TLSv1.2` |
| Credencial gRPC server | `grpc.ServerCredentials.createSsl(..., true)` |
| Socket.IO protegido | exige mTLS, DPoP e session proof no gateway mTLS |

## UIAuthAgent

Defaults de `repo/UIAuthAgent/forger.js`:

| Config | Padrao | Observacao |
| --- | --- | --- |
| `projectName` | `Chappie 2FA Passwordless Forger` | Nome fixo do projeto. |
| `agentName` | `UIAuthAgent` | Nome do Agent da UI. |
| `configPath` | `./ui.config.yml` | YAML lido pelo Agent. |
| `secureOnly` | `true` | UI preparada para fluxo seguro por padrao. |
| `security.magicLink` | `true` | Travado como `true`. |
| `security.passkey` | `true` | Travado como `true`. |
| `security.mtls` | `true` | Pode ser desligado explicitamente. |
| `security.dpop` | `true` | Pode ser desligado explicitamente. |
| `security.replayRejection` | `true` | Mantem rejeicao de replay. |
| `security.sessionProof` | `true` | Mantem prova de posse. |

Defaults de `repo/UIAuthAgent/ui.config.yml`:

```yaml
project:
  name: "Chappie 2FA Passwordless Forger"
  description: "Autenticacao 2FA passwordless via magic-link e passkey"
runtime:
  socketServerUrl: "http://localhost:3001"
  botPhone: "5515991957645"
  secureSessionStorageKey: "allascode_mtls_dpop_session"
  authFadeStorageKey: "allascode_auth_fade_in"
  tokenStorageKey: "sonic_token"
  userStorageKey: "sonic_user"
  authAccessParam: "auth_access"
  authSessionParam: "auth_sid"
  roomParam: "room"
  authFadeEnabledValue: "1"
  fadeOutMs: 520
  webrtcStunServerUrl: "stun:stun.l.google.com:19302"
  webrtcDataChannel: "tts-channel"
  speechLanguage: "pt-BR"
  recordingFilePrefix: "gravacao"
  whatsappText: "."
  socketAuthErrorKeyword: "Autenticação"
  socketTokenErrorKeyword: "Token"
assets:
  hero: "/src/assets/hero.png"
classes:
  app:
    container: "app-container"
    fadeIn: "app-container-fade-in"
    panel: "glass-panel"
    subtitle: "subtitle"
    userHeader: "user-header"
    userInfo: "user-info"
    logoutButton: "btn-logout"
    title: "title"
    preCall: "pre-call"
    inCall: "in-call"
    roomControl: "room-control"
    roomInput: "room-input"
    primaryButton: "btn-primary"
    successButton: "btn-success"
    secondaryButton: "btn-secondary"
    largeButton: "btn-large"
    statusIndicator: "status-indicator"
    pulseRing: "pulse-ring"
    controls: "controls"
    iconButton: "btn-icon"
    activeDanger: "active-red"
    endCall: "end-call"
    recordIcon: "record-icon"
    ttsSection: "tts-section"
    ttsForm: "tts-form"
    ttsInput: "tts-input"
  auth:
    container: "auth-container"
    panel: "auth-panel"
    successPanel: "success-panel"
    iconWrapper: "auth-icon-wrapper"
    successIcon: "success-icon"
    heroImage: "auth-hero-image"
    icon: "auth-icon"
    whatsappIcon: "auth-icon-whatsapp-logo"
    title: "auth-title"
    subtitle: "auth-subtitle"
    form: "auth-form"
    inputGroup: "input-group"
    input: "auth-input"
    button: "auth-btn"
    loginButton: "auth-btn-login"
    whatsappButton: "auth-btn-whatsapp"
    status: "auth-status"
    footer: "auth-footer"
    spin: "spin"
    devLinkPanel: "dev-link-panel-mini"
    devLinkDescription: "dev-link-desc-mini"
    devLinkAnchor: "dev-link-anchor-mini"
    devLinkIcon: "dev-link-icon-mini"
states:
  success: "success"
  error: "error"
auth:
  login:
    title: "Entrar sem senha"
    heroAlt: "Chappie 2FA Passwordless Forger"
    subtitle: "Informe seu WhatsApp para receber o link de autenticacao segura 2FA."
    phonePlaceholder: "Ex: 5541999999999"
    submit: "Entrar"
    preparing: "Preparando..."
    sending: "Enviando..."
    footer: "Magic-link e passkey continuam sempre ativos no Chappie 2FA Passwordless Forger."
  sent:
    title: "Link enviado"
    subtitle: "Seu link foi gerado com sucesso. Voce pode abrir pelo site ou pelo WhatsApp."
    whatsappButton: "Acessar magic-link"
    devLabel: "Ambiente local"
    devLink: "Confirmar identidade com passkey"
  status:
    secureReady: "Canal seguro preparado."
    phoneRequired: "Por favor, informe seu numero de telefone."
    secureNotReady: "Canal seguro ainda nao foi preparado."
app:
  handoffLoading: "Confirmando acesso..."
  call:
    title: "Chappie Call"
    subtitle: "Audio WebRTC protegido por uma sessao passwordless"
    noRoom: "Nenhuma sala ativa"
    copyLink: "Copiar link"
    createRoom: "Criar sala"
    enterCall: "Entrar na chamada"
    connectedPrefix: "Conectado na sala:"
    ttsTitle: "Sintetizador de voz"
    ttsPlaceholder: "Digite uma mensagem para ser falada..."
    ttsSubmit: "Enviar voz"
  alerts:
    copied: "Link copiado."
    roomRequired: "Crie ou entre em uma sala primeiro."
    tokenExpired: "Sessao expirada. Faca login novamente."
    microphoneDenied: "Nao foi possivel acessar o microfone."
    waitConnectionToRecord: "Aguarde a conexao com o outro usuario para gravar."
    dataChannelUnavailable: "Conexao de dados nao estabelecida ainda."
  titles:
    logout: "Sair"
    muteMicrophone: "Mutar microfone"
    muteSpeaker: "Mutar alto-falante"
    record: "Gravar"
    stopRecording: "Parar gravacao"
    endCall: "Encerrar"
  logs:
    socketConnectionError: "Erro de conexao Socket.io:"
    signalError: "Erro no signal"
```

## Modo local sem mTLS/DPoP

Use somente quando o ambiente nao puder negociar certificado cliente ou DPoP. O fluxo continua sendo 2FA Passwordless porque magic-link e passkey permanecem travados.

```js
const { GatewayAuthAgent } = require('../GatewayAuthAgent/forger');

const { agent, gateway } = await GatewayAuthAgent.forge({
  security: {
    mtls: false,
    dpop: false,
  },
});

console.log(gateway.mode); // passwordless
```
