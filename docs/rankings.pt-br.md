# Rankings da comunidade — contrato e regras

Documentação em português. Versão canônica em inglês: [`rankings.md`](rankings.md).

Escopo original: issue **#38**. As lacunas restantes foram divididas em **#66–#74**; este
documento descreve o comportamento realmente implementado, não o plano.

## Categorias

Três rankings independentes. Nunca se misturam — um conteúdo pertence a exatamente um.

| Tipo | Significado | Músicas | Notas |
|---|---|---|---|
| `technical_analysis` | análise de performance/produção de um cover | 0–4 | 1–5 estrelas |
| `remix` | versão remixada de uma música da MAPHRA | 0–3 | 1–5 estrelas |
| `mashup` | um vídeo que combina duas ou mais músicas/partes | 0–6 (opcional) | 1–5 estrelas |

`SONG_LIMITS`, em `server/rankings.ts`, é a única fonte desses limites.

**O conteúdo é sempre um único vídeo.** As músicas são metadado opcional: um mashup pode
citar várias faixas, mas nada é obrigatório para enviar — o vídeo é o conteúdo.

## Modelo do conteúdo

Cada conteúdo carrega: `title`, `author`, `url`, `canonicalUrl`, `platform`, `externalId`,
`description`, `credits`, `thumbnail`, `songs[]` (`songKey` é a primeira música, mantido por
compatibilidade), `status`, `createdAt`, `updatedAt`, `deletedAt` e o agregado de avaliações
(`reviews`, `average`, `hasConsensus`, `myStars`, `isMine`).

Limites: título 3–140, autoria 1–60, descrição 20–1000 quando enviada (vazia é aceita para
não quebrar o formulário antigo do site), créditos ≤ 300, miniatura ≤ 600 e **somente
https**, url ≤ 300.

## Normalização de URL e duplicidade

Todo link é reduzido a uma forma canônica mais o id externo:

| Plataforma | Aceita | Canônica |
|---|---|---|
| YouTube | `youtu.be/<id>`, `watch?v=`, `/shorts/`, `/embed/`, `/live/` | `https://www.youtube.com/watch?v=<id>` |
| TikTok | `/@user/video/<id>` | `https://www.tiktok.com/@user/video/<id>` |
| Instagram | `/reel/`, `/reels/`, `/p/`, `/tv/<id>` | `https://www.instagram.com/<tipo>/<id>` |
| X | `x.com`/`twitter.com/<user>/status/<id>` | `https://x.com/<user>/status/<id>` |
| Spotify | `/track/`, `/album/`, `/episode/<id>` | `https://open.spotify.com/<tipo>/<id>` |
| Vimeo | id numérico | `https://vimeo.com/<id>` |
| SoundCloud, Bandcamp | só o caminho | host + caminho, sem query/hash |
| outras | `other` | host + caminho, sem query/hash |

A duplicidade é decidida dentro da categoria: por `(kind, platform, externalId)` quando
existe id, senão por `(kind, canonicalUrl)`. Ou seja, `youtu.be/x`, `watch?v=x&t=30` e
`/shorts/x` são o **mesmo** conteúdo e o segundo envio falha com `duplicate`.

O **mesmo link pode existir em categorias diferentes** — um vídeo pode ser objeto de uma
análise técnica e de um remix. Isso é intencional.

## Ciclo de vida

| Ação | Quem | Rota | Efeito |
|---|---|---|---|
| detalhe | qualquer pessoa | `GET /api/rankings/content/:id` | 404 quando oculto ou excluído |
| editar | só o autor | `PATCH /api/rankings/content/:id` | preserva avaliações, tipo é imutável |
| excluir (lógico) | só o autor | `DELETE /api/rankings/content/:id` | `deletedAt` preenchido, avaliações preservadas |
| restaurar o próprio | só o autor | `POST /api/rankings/content/:id/restore` | volta ao público |
| ocultar / restaurar | admin | `POST /api/admin/rankings/moderate` | `{ id, action, reason }` |
| lista de moderação | admin | `GET /api/admin/rankings?status=published\|hidden\|deleted` | inclui indisponíveis |
| auditoria | admin | `GET /api/admin/rankings/events` | responsável, ação, motivo, conteúdo, data |
| meus envios | autor | `GET /api/rankings/mine` | inclui ocultos e excluídos |

Editar um conteúdo excluído é recusado (`409`) até restaurar.

## Consulta, paginação e ordenação

`GET /api/rankings/:kind?song=&q=&limit=&offset=&visitorId=` devolve
`{ top, total, limit, offset, hasMore }`. `top` mantém o nome para o cliente antigo.

* `song` casa com **qualquer** música ligada ao conteúdo (tabela de relação), não só a principal.
* `q` busca título, autoria, descrição, plataforma e chaves de música.
* A ordem é `average DESC, reviews DESC, created_at ASC, id ASC` — determinística, então a
  paginação nunca embaralha o Top 10 oficial. O Top 10 público é `offset=0`.
* Ocultos (`status='hidden'`) e excluídos (`deleted_at IS NOT NULL`) são filtrados no SQL em
  toda rota pública: não vazam para listas, detalhe, avaliações nem para o índice de busca.

## Avaliações e identidade

* Uma avaliação ativa por identidade e conteúdo — reavaliar atualiza
  (`PRIMARY KEY (content_id, who)`), então a contagem não infla.
* Autoavaliação é bloqueada **no servidor** (`403`), tanto para `u:` quanto para `v:`.
* Força da identidade: `u:<id>` (sessão) é forte; `v:<visitorId>` (navegador) é fraca. O id do
  navegador só evita voto repetido — não é prova de identidade e a moderação não deve tratá-lo
  como tal. `identityStrength()` expõe isso.
* Envios limitados a `SUBMIT_LIMIT_PER_HOUR` (5) por identidade por hora.
* Menos de `MIN_CONSENSUS` (3) avaliações aparece como "poucas avaliações"; quem define
  `hasConsensus` é o servidor, nunca o cliente.

## Erros

Todo erro dos rankings responde `{ error, code }` com código estável: `validation`,
`identity_required`, `not_found`, `duplicate`, `rate_limit`, `forbidden`, `invalid_rating`,
`payload_too_large` — mapeados de HTTP 400/401/403/404/409/413/429.

## Descoberta

Conteúdo público entra no índice da busca universal no build
(`scripts/lib/rankings-search.mjs`). Cada item aponta para
`rankings.html?kind=<kind>&id=<id>&song=<principal>`, que abre a aba certa, filtra pela música
e destaca o card. Ocultos e excluídos ficam fora pelo próprio SQL, então nunca são publicados.
Sem banco (clone limpo ou CI) o índice simplesmente não tem itens de ranking — o build não quebra.

## Fora do escopo

Rankings **não** geram pontos de MaphraGrowthz nem alteram visualizações do YouTube. Posição e
estrelas são sinais de leitura; qualquer regra de recompensa exige requisito separado e aprovado.

## Comandos e resultados

```
npm run build:api         # tsc — limpo
npm test                  # 182/182 testes da API (24 em tests/rankings.test.mjs)
cd web && npx tsc --noEmit    # limpo
npm run build             # site gerado, índice de busca escrito (1809 itens)
```

Conferências feitas com API real e site gerado:

* deep link `rankings.html?kind=remix&id=<id>&song=doomed` → aba Remix ativa, filtro de música
  em `doomed`, dois cards listados e o conteúdo pedido destacado;
* mobile 390×844 → sem rolagem horizontal e as três abas visíveis;
* extração do índice com banco populado → 3 itens públicos, oculto e excluído ausentes.

A página React (`/app/rankings/`) é escopo de #69, #70 e #73; esta mudança mantém o contrato
que ela consome compatível (`top`, `songKey`, `myStars` inalterados).
