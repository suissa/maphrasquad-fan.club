# Integracoes oficiais de conteudo

O feed de novidades centraliza publicacoes publicas dos canais oficiais configurados da MAPHRA. A coleta e somente de leitura: nao publica, curte, comenta, segue contas nem tenta contornar controles das plataformas.

## Fontes suportadas

| Plataforma | API | Rotas/metodos utilizados | Documentacao oficial |
| --- | --- | --- | --- |
| YouTube | YouTube Data API v3, playlist de uploads do canal | `GET channels.list`; `GET playlistItems.list` | [channels.list](https://developers.google.com/youtube/data/reference/rest/v3/channels/list) · [playlistItems.list](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) |
| Instagram | Meta Graph API, endpoint de midias da conta profissional | `GET /{ig-user-id}/media` | [IG User Media edge (Meta Graph API)](https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/) |
| TikTok | TikTok Display API, lista de videos da conta autorizada | `POST /v2/video/list/` | [Display API - Get Started](https://developers.tiktok.com/docs/en/display-api-get-started) · [List Videos v2](https://developers.tiktok.com/docs/en/tiktok-api-v2-video-list) |

Copie os nomes de variaveis de `.env.example` para o ambiente de execucao. Os valores secretos devem ficar somente no `.env` ou no gerenciador de secrets do deploy. Nunca os adicione ao repositorio, a logs ou ao frontend.

## Referencia das estruturas e requisicoes utilizadas

Os adaptadores em `server/integrations.ts` leem os endpoints oficiais abaixo e convertem as respostas para o modelo interno `ExternalItem`. Os links apontam para a documentacao mantida por cada provedor.

### YouTube Data API v3

- Primeiro consulta `channels.list` com `part=contentDetails` e o ID do canal para obter `contentDetails.relatedPlaylists.uploads`.
- Depois consulta `playlistItems.list` com `part=snippet,contentDetails`, `playlistId` e `maxResults`.
- A normalizacao usa o ID do video, titulo, descricao, data de publicacao, titulo do canal e thumbnails da resposta `snippet`/`contentDetails`.

Referencias: [metodo channels.list](https://developers.google.com/youtube/data/reference/rest/v3/channels/list) · [metodo playlistItems.list](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) · [recurso Channel](https://developers.google.com/youtube/data/reference/rest/v3/channels) · [recurso PlaylistItem](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems).

### Instagram Graph API

- Consulta `GET /{ig-user-id}/media` usando os campos `id,caption,media_type,media_url,thumbnail_url,permalink,timestamp`.
- A normalizacao utiliza ID, legenda, tipo de midia, URL da midia/thumbnail, permalink e timestamp.

Referencia: [IG User Media edge - Meta Graph API](https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/).

### TikTok Display API

- Consulta `POST /v2/video/list/` com o escopo `video.list`, token Bearer e os campos `id,title,video_description,create_time,share_url,cover_image_url`.
- O corpo da requisicao informa `max_count`; a resposta e lida em `data.videos`.
- A normalizacao utiliza ID, titulo, descricao do video, data de criacao, URL de compartilhamento e imagem de capa.

Referencias: [Display API - Get Started](https://developers.tiktok.com/docs/en/display-api-get-started) · [endpoint List Videos v2](https://developers.tiktok.com/docs/en/tiktok-api-v2-video-list) · [visao geral da Display API](https://developers.tiktok.com/docs/en/display-api-overview).

### API normalizada interna

As rotas `/v1/content` e `/v1/analytics` usadas por `server/social-api-client.ts` pertencem a nossa Social Network API, nao aos provedores externos. O contrato e implementado em `server/social-contract.ts` e simulado por `server/social-mock.ts`. A rota de analytics e parte do contrato interno; ela nao significa que os adaptadores atuais consultem diretamente endpoints de analytics de cada rede.

### YouTube

1. Habilite YouTube Data API v3 em um projeto do Google Cloud.
2. Gere uma API key restrita a essa API.
3. Configure o ID do canal oficial em `MAPHRA_YOUTUBE_CHANNEL_ID`.
4. A coleta localiza a playlist de uploads do canal e consulta os videos mais recentes.

### Instagram

1. Use uma conta profissional autorizada no Meta for Developers.
2. Configure o Instagram User ID e um token valido com permissao de leitura de midias da conta.
3. O token precisa permanecer valido e ter sido emitido para a conta correta.
4. O endpoint consulta publicacoes retornadas pela API; Stories, mensagens, conteudo privado e dados indisponiveis para o token nao sao coletados.

### TikTok

1. Configure um app aprovado para o TikTok Display API.
2. Autorize a conta oficial e solicite o escopo `video.list`.
3. Configure o `open_id` e o access token correspondente.
4. A API lista somente videos disponibilizados para aquela autorizacao. Nao e uma API de busca irrestrita por perfis publicos.

A disponibilidade de endpoints, nomes de permissao, revisao do app e validade dos tokens pode mudar. Confirme os requisitos atuais nos portais oficiais antes de habilitar cada fonte.

## Execucao e operacao

- O processo da API agenda uma sincronizacao diaria para as 04:00 UTC.
- A sincronizacao manual pode ser iniciada por um administrador em `POST /api/admin/integrations/sync`.
- O estado de cada conector fica disponivel em `GET /api/admin/integrations`.
- O feed publico e servido em `GET /api/official-updates?limit=30` e exibido em `/novidades.html`.
- Cada fonte pode falhar sem impedir as demais. Falhas registram um codigo HTTP ou `PROVIDER_ERROR`; tokens e respostas completas nao sao persistidos.
- Publicacoes sao deduplicadas por plataforma e ID externo. Uma nova sincronizacao atualiza os metadados da mesma publicacao, sem criar duplicatas.
- O feed preserva o link para a publicacao original. Nao baixa nem replica videos ou imagens; apenas referencia thumbnails HTTPS hospedadas nas CDNs permitidas.
- A tabela `official_integration_runs` registra inicio, fim, estado, quantidade e codigo de falha. `official_content` guarda o conteudo publico normalizado.

A primeira sincronizacao automatica ocorre no proximo horario agendado depois que a API sobe. Para validar uma configuracao imediatamente, use o endpoint administrativo de sincronizacao manual.

## Limitacoes e seguranca

- O sistema nao coleta Instagram Stories, mensagens privadas, rascunhos, conteudo restrito ou publicacoes que a API nao exponha.
- O TikTok Display API nao oferece descoberta geral de qualquer perfil; a conta precisa autorizar o app.
- Tokens expirados, permissao revogada, limites de uso e indisponibilidade da plataforma aparecem como falha da fonte e nao apagam o feed ja coletado.
- A ausencia de uma fonte configurada e registrada como `skipped / NOT_CONFIGURED`, nao como erro.
- URLs de publicacao e thumbnails passam por allowlist HTTPS antes de serem persistidas/exibidas.
- As integracoes nao geram pontos MaphraGrowthz e nao tratam visualizacoes externas como contribuicoes verificadas.
