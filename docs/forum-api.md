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
