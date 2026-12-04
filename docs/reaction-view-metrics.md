# Metricas de visualizacoes das reactions

O sistema persiste contagens externas de visualizacoes sem misturar esses numeros com pontos MaphraGrowthz. Visualizacoes sao contexto de repercussao publica, nao prova de contribuicao individual.

## Fontes e precisao

1. **YouTube Data API v3** (`YOUTUBE_DATA_API_KEY`): consulta `videos.list(part=statistics)` em lotes de ate 50 IDs. O valor inteiro retornado e registrado como `youtube_data_api / exact`.
2. **Invidious**: fallback por instancias HTTPS publicas descobertas no indice de instancias ou definidas em `MAPHRA_INVIDIOUS_INSTANCES`. O contador e marcado como `invidious / reported`.
3. **Jina Reader**: ultimo fallback, lendo o contador exibido na pagina publica do YouTube. O valor e marcado como `jina_reader / approximate`, pois e extraido de texto renderizado.

Sem API key, a rotina processa no maximo 100 videos por dia para evitar gerar milhares de requisicoes externas. Com API key, os IDs do catalogo sao consultados em lotes.

## Dados e endpoints

A tabela `reaction_view_metrics` guarda por video: contagem, fonte, precisao, horario da observacao bem-sucedida, ultima tentativa, validade do cache, estado e codigo de falha. Uma falha atualiza o estado da tentativa, mas preserva a ultima contagem bem-sucedida.

A tabela `reaction_view_sync_runs` registra cada execucao agregada.

- `GET /api/reaction-views`: lista metricas persistidas.
- `GET /api/reaction-views?ids=VIDEO_ID,VIDEO_ID`: consulta IDs especificos.
- `GET /api/admin/reaction-views`: estado do catalogo e ultima sincronizacao (admin).
- `POST /api/admin/reaction-views/sync`: solicita sincronizacao manual (admin).

A rotina automatica roda diariamente as 04:30 UTC. O frontend usa primeiro valores persistidos ainda validos e preserva o fallback no navegador quando a API nao esta disponivel. Os elementos que exibem contagens recebem metadados `data-view-source`, `data-view-observed-at` e `data-view-precision`.

## Limites

- Contagens podem atrasar, ser arredondadas ou ficar indisponiveis; a fonte e o horario precisam acompanhar o valor.
- Um video ausente na resposta da API nao e interpretado como zero views.
- Falhas nao apagam a ultima contagem bem-sucedida.
- A rotina nao consulta visualizacoes de forma continua nem garante tempo real.
- Nenhuma contagem, impressao, play ou audiencia gera pontos MaphraGrowthz.