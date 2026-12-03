# Fluxo ponta-a-ponta

`UI (pede WhatsApp) → API (envia magic link) → abre o link → UI (botão "Entrar")
→ UI (passkey) → API (valida)`

| # | Passo | Módulo dono | Chamada |
| --- | --- | --- | --- |
| 1 | Usuário informa o número de WhatsApp | `ui/` — `AuthScreen.jsx` | — |
| 2 | Pede o magic link | `ui/` → `gateway/` | `POST /magic-link/request { phone }` |
| 3 | Gera o token assinado e envia pelo WhatsApp (ou devolve o link de dev) | `gateway/magic-link/` → `gateway/api/` (evolution-go) | `POST /send/text { number, text }` |
| 4 | Usuário abre o link | — | `frontend`: `ui/?token=…` · `backend`: `GET /magic-link/confirm?token=…` |
| 5 | Mostra o botão **Entrar** | `ui/` — `ConfirmScreen.jsx` (modo `frontend`) | — |
| 6 | Pede o desafio da passkey | `ui/` → `gateway/` | `POST /magic-link/passkey/options { token }` → `{ mode, options }` |
| 7 | Executa a passkey no navegador | `ui/` — `@simplewebauthn/browser` | `startRegistration` (1ª vez) ou `startAuthentication` |
| 8 | Valida a passkey e emite o acesso | `ui/` → `gateway/` | `POST /magic-link/passkey/verify { token, mode, credential }` → `{ accessUrl }` |
| 9 | Troca o acesso de uso único pelo JWT | `ui/` → `gateway/` | `POST /magic-link/access/consume { access }` → `{ token, username }` |
| 10 | Sessão autenticada | `ui/` — `App.jsx` | `GET /auth/me` com `Authorization: Bearer` |

## Modo `backend`

Com `MAGIC_LINK_PASSKEY_PAGE=backend`, os passos 5–8 acontecem numa página HTML
servida por `GET /magic-link/confirm` (`renderConfirmPage` /
`renderSecurePasskeyPage` no zero-trust). A UI React não participa até o redirect
final para `?auth_access=…`.

## Modo zero-trust (mTLS + DPoP)

`VITE_MTLS_DPOP=1` / `npm run start:zerotrust:2fa:passwordless`: a UI primeiro
cria a sessão (`POST /secure-magic-link/session`), o proxy do Vite
(`ui/mtlsDpopProxy.js`) faz o mTLS real e cada `POST` sensível leva uma prova
DPoP assinada no navegador. Os endpoints passam a ser `/secure-magic-link/*`.
