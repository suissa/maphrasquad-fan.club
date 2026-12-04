# API do fórum

O fórum persiste em `data/forum.db`, separado de `data/community.db` (comentários/corações) e `data/interactions.db` (contas/sessões/timeline). As tabelas e categorias iniciais são criadas com DDL idempotente na inicialização da API. Faça backup de `data/forum.db` junto dos demais bancos antes de upgrades ou migrações.

Todas as rotas abaixo usam JSON. A leitura é pública; criação, edição e exclusão exigem a sessão atual (`maphra_session`).

## Categorias

- `GET /api/forum/categories`
- Resposta: `{ "categories": [{ "id", "name", "description", "sortOrder" }] }`

## Discussões

- `GET /api/forum/topics?page=1&limit=20&category=music&q=cover&sort=newest`
  - `page`: começa em 1; `limit`: 1–50 (padrão 20).
  - `category`: slug da categoria; `q`: busca em título e corpo (até 100 caracteres).
  - `sort`: `newest` (padrão), `oldest` ou `active`.
  - Resposta inclui `topics`, `page`, `limit`, `total` e `pages`.
- `GET /api/forum/topics/:id`: detalhe de uma discussão publicada.
- `POST /api/forum/topics`: cria uma discussão autenticada.
  - Corpo: `{ "categoryId": "music", "title": "Título", "body": "Texto" }`.
  - O autor é sempre obtido da sessão e do perfil no servidor; campos de autor enviados pelo cliente são ignorados.
- `PUT /api/forum/topics/:id`: autor ou admin pode alterar `title`, `body` e/ou `categoryId`.
- `DELETE /api/forum/topics/:id`: autor ou admin remove logicamente a discussão.

Limites: título de 5–120 caracteres; corpo de 1–12.000 caracteres; payload de escrita limitado a 16 KB. Discussões removidas ou ocultas não aparecem na leitura pública.

## Códigos HTTP

- `200`: leitura/edição/exclusão concluída.
- `201`: discussão criada.
- `400`: campos ou categoria inválidos.
- `401`: sessão ausente.
- `403`: usuário não é autor nem admin.
- `404`: discussão inexistente ou não publicada.
- `405`: método não permitido.
- `413`: payload acima do limite.


## Respostas encadeadas

- `GET /api/forum/topics/:id/replies`: leitura pública da árvore de respostas; inclui `myVote` para a sessão autenticada.
- `POST /api/forum/topics/:id/replies`: cria resposta autenticada com `{ "body": "Texto", "parentId": null }`. Para responder a outra resposta, informe seu ID em `parentId`.
- `PUT /api/forum/replies/:id`: autor ou admin edita o texto.
- `DELETE /api/forum/replies/:id`: autor ou admin remove logicamente. A resposta removida permanece como marcador para preservar a hierarquia.
- Profundidade máxima: cinco níveis, contando a resposta raiz como nível 1. O contador da discussão é atualizado na mesma transação da criação/exclusão.

## Votos

- `PUT /api/forum/votes`: exige sessão. Corpo: `{ "targetType": "topic", "targetId": "UUID", "value": 1 }`.
- `targetType` aceita `topic` ou `reply`; `value` aceita `1` (positivo), `-1` (negativo) ou `0` (remover).
- Cada usuário possui no máximo um voto por alvo. Repetir o mesmo voto é idempotente; enviar o valor oposto troca o voto e enviar `0` remove o voto.
- `voteCount` é a quantidade de votos ativos; `score` é a soma dos votos positivos e negativos. `myVote` informa o voto da sessão atual (`-1`, `0` ou `1`). Os agregados são atualizados dentro de transações SQLite; o cliente não envia contadores nem score.
- Visitantes leem respostas e contagens; criação, edição, exclusão e votação exigem sessão.


## Denúncias e moderação

- `POST /api/forum/reports` exige sessão. Corpo: `{ "targetType": "topic", "targetId": "UUID", "reason": "spam", "details": "..." }`.
- `targetType` aceita `topic` ou `reply`. Motivos aceitos: `spam`, `harassment`, `hate`, `sexual`, `violence`, `misinformation` e `other`. Detalhes opcionais: até 1.000 caracteres.
- Cada usuário pode denunciar um alvo uma vez. Denúncias ficam privadas e são listadas apenas no painel admin.
- `GET /api/admin/forum/reports?status=pending&limit=50` lista a fila; estados: `pending`, `reviewed` e `dismissed`.
- `POST /api/admin/forum/moderate` recebe `{ "targetType": "topic", "targetId": "UUID", "action": "hide", "note": "..." }`. Ações: `hide`, `restore` e `remove`. Remover é exclusão lógica; ocultar/restaurar preserva o conteúdo e seu histórico.
- `GET /api/admin/forum/events?limit=50` retorna a trilha de auditoria de ações administrativas.
- Conteúdo oculto/removido não aparece em feeds, busca ou leitura pública. Respostas ocultas são removidas da árvore pública e o contador é recalculado; respostas removidas permanecem como marcador de hierarquia.
- O painel em `/admin` contém a fila de denúncias e a auditoria. Conteúdo de usuário é inserido na interface via `textContent`, nunca como HTML executável.

## Proteção contra abuso

Rate limits independentes por ação e por combinação de usuário/IP (janela deslizante persistida em SQLite):

| Variável | Padrão |
|---|---:|
| `FORUM_TOPIC_RATE_MAX` | 5 |
| `FORUM_TOPIC_RATE_WINDOW_MS` | 600000 |
| `FORUM_REPLY_RATE_MAX` | 10 |
| `FORUM_REPLY_RATE_WINDOW_MS` | 600000 |
| `FORUM_REPORT_RATE_MAX` | 5 |
| `FORUM_REPORT_RATE_WINDOW_MS` | 3600000 |

Ao exceder o limite, a API responde `429` e inclui `Retry-After`. Também são recusados protocolos perigosos (`javascript:`, `data:`) e mais de três URLs por conteúdo. Os limites de payload permanecem em 16 KB para publicações/respostas e 8 KB para denúncias. O frontend usa nós de texto, sem interpretar HTML enviado por usuários.

## Testes e operação

- `npm test`: testes unitários e de integração de domínio, incluindo fixture isolada, denúncias, moderação, autorização, rate limit e validação de conteúdo.
- `npm run test:e2e`: smoke tests Playwright das páginas públicas, incluindo o fórum.
- Backup: pare a API ou use o backup consistente do SQLite para copiar `data/forum.db`; mantenha o arquivo junto dos backups de `community.db` e `interactions.db`.
- Recuperação: restaure `data/forum.db` a partir do último snapshot consistente e reinicie a API. As tabelas novas são criadas de forma idempotente na inicialização; não apague o banco para aplicar a atualização.
