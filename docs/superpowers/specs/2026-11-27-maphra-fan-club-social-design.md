# Maphra — comunidade do fã-clube (comentários, corações e interação)

**Data:** 2026-11-27 · **Status:** implementado e no ar em https://cognitiveai.digital

## Objetivo

Transformar o Maphra (fã-clube da MAPHRA) em um site com interação real entre
visitantes: comentários e corações sobre músicas e reações, com identidade de fã,
proteção contra spam e painel de moderação.

## Decisões

| Tema | Decisão |
|---|---|
| Alvo dos corações/comentários | Música (scope `song`) **e** reação (scope `reaction`) |
| Identidade | Sem login obrigatório: apelido local no navegador. Quem tem conta usa o nome da conta |
| Proteção | Rate limit (3 recados/5 min, 20/dia por identidade+IP) + filtro de palavras/links/e-mail/telefone |
| Servidor | TypeScript (`server/index.ts`) — o canônico do projeto, com auth e papéis |
| Operação | systemd no WSL: app + túnel |

## Arquitetura

```
data/community.db (SQLite)
  comments     id, scope, target_id, author, body, visitor_id, user_id, created_at, deleted_at
  hearts       who, scope, target_id, created_at     (PK who+scope+target_id)
  comment_rate who, ip, ts                           (base do rate limit)
```

- `server/community.ts` — camada de dados da comunidade (create/read/toggle/moderar).
- `server/index.ts` — rotas:
  - `GET /api/community?scope=&target=` → `{comments:{count,items}, hearts:{count,mine}}`
  - `GET /api/community?scope=&targets=a,b,c` → contadores em lote (1 request para N alvos)
  - `POST /api/comments` → 201 / 400 (filtro) / 429 (rate)
  - `POST /api/hearts` → alterna → `{count,mine}`
  - `GET /api/admin/comments`, `POST /api/admin/comments/:id` (delete/restore),
    `GET /api/admin/community` — exigem sessão com papel `admin`
  - `GET /admin` — painel (HTML próprio, fora do `dist/` público)
- `src/assets/community.js` — front: coração, lista de recados, formulário com apelido.
  Espelho em `localStorage`; render por `textContent` (nunca innerHTML com dado de usuário).
- `scripts/build-site.mjs` — injeta o bloco da música na página da faixa e os botões
  de coração/comentários em cada card de reação; copia `community.js` para o `dist/`.
- `src/assets/styles.css` — tema gótico (violeta noturno) + override cyberpunk.

## Identidade

`identityOf(visitorId, userId)` → `u:<id>` se logado, senão `v:<visitorId>`.
O autor do recado é o nome da conta quando há sessão; caso contrário, o apelido local.
Conta nova pela página `conta.html` (agora funcional: o servidor TS expõe
`/api/auth/*`).

## Moderação

`adminListComments` / `adminModerate` com soft delete (`deleted_at`). O painel
(`/admin`) autentica com a conta admin já existente (`admin@maphrasquad.br`) e
mostra resumo (comentários, corações, alvos, 24h) + movimento do site + lista de
comentários com excluir/restaurar.

## Operação

- `maphra-server.service` — `node server/dist/index.js` em 8338, `Restart=always`.
- `cloudflared-meu-site.service` — túnel → `http://localhost:8338`.
- **Build sempre como `suissa`**, nunca via sudo: build como root deixa `dist/` com
  dono root e o próximo build falha com EACCES.

## Verificação executada

- API: GET/POST comentários, toggle de coração, filtro (400), rate limit (429),
  admin sem sessão (401), painel (200), registro/login/sessão (200/401).
- Interface: coração clicado → POST 200 e contador 1; painel de comentários abre
  nos cards de reação; contador e lista de recados renderizam com acento.
- Público: raiz, página da música, `conta.html` e `/admin` respondem 200 pelo domínio.
