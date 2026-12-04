# Operacao e moderacao do forum

## Persistencia e configuracao

O servidor usa SQLite em `MAPHRA_DATA_DIR`. Sem essa variavel, o diretorio padrao e `./data`. Os bancos persistentes sao `forum.db`, `community.db`, `interactions.db` e `favorites.db`; os arquivos `site.json` e `countries.json` tambem podem ficar nesse diretorio. `SITE_JSON` e `COUNTRIES_JSON` permitem apontar para fontes externas ao diretorio de dados.

Defina `MAPHRA_DATA_DIR` como um caminho persistente e com permissao de escrita no ambiente de producao. O diretorio temporario e usado pelos testes de integracao e nao deve ser usado em deploy.

## Limites contra abuso

- Topicos: padrao de 3 criacoes a cada 5 minutos por usuario ou IP.
- Respostas: padrao de 5 criacoes por minuto por usuario ou IP.
- Denuncias: padrao de 5 por hora por usuario ou IP.
- Limite diario padrao: 20 acoes de cada tipo.
- Uma pessoa pode denunciar o mesmo alvo uma vez.
- Titulos nao aceitam links; corpo de topicos e respostas aceitam ate 2 links.
- Tags de script/iframe/object/embed/style, protocolo `javascript:` e `data:text/html` sao rejeitados.

Os limites usam a infraestrutura compartilhada `rateCheck`/`comment_rate` do modulo de comunidade, com buckets independentes para comentarios, topicos, respostas e denuncias. Assim, a politica de rate limit permanece centralizada sem misturar os contadores de cada acao. Sao configuraveis por `MAPHRA_FORUM_TOPIC_RATE_WINDOW_MS`, `MAPHRA_FORUM_TOPIC_RATE_MAX`, `MAPHRA_FORUM_REPLY_RATE_WINDOW_MS`, `MAPHRA_FORUM_REPLY_RATE_MAX`, `MAPHRA_FORUM_REPORT_RATE_WINDOW_MS`, `MAPHRA_FORUM_REPORT_RATE_MAX` e `MAPHRA_FORUM_DAILY_ACTION_MAX`.

## Denuncias e moderacao

- `POST /api/forum/reports` (sessao obrigatoria): recebe `targetType` (`topic` ou `reply`), `targetId`, `reason` (`spam`, `harassment`, `hate`, `copyright`, `personal_data`, `other`) e `details`.
- `GET /api/admin/forum/reports?status=pending&limit=50`: fila administrativa autenticada.
- `POST /api/admin/forum/reports/:id`: recebe `action` (`hide`, `restore`, `remove`, `dismiss`) e `note`.
- `GET /api/admin/forum/moderation-history?targetType=topic&targetId=...`: historico append-only.

Ocultar altera o estado para `hidden`; restaurar republica somente conteudo oculto. Remover altera para `deleted` e substitui o corpo da resposta por um marcador. Conteudo oculto/removido deixa de aparecer no feed, busca, detalhe publico e contadores. O historico de moderacao possui triggers SQLite que impedem UPDATE e DELETE.

## Comandos operacionais

```bash
npm ci
npm run build
npm run build:api
npm start
```

Administracao de contas:

```bash
npm run cli -- create-admin --email admin@example.com --senha 'uma-senha-forte' --nome 'Administrador'
npm run cli -- admins
npm run cli -- reset-password --email admin@example.com --senha 'uma-nova-senha-forte'
```

Validacao:

```bash
npm test
npx playwright install chromium
npm run test:e2e
```

## Backup e restauracao

1. Pare o processo da API para fechar as conexoes SQLite e garantir que os arquivos WAL/SHM sejam consolidados.
2. Copie o diretorio completo definido por `MAPHRA_DATA_DIR` (ou `./data` quando nao configurado) para um destino de backup com acesso restrito.
3. Mantenha backups versionados e criptografados, com retencao definida pela operacao.
4. Para restaurar, pare a API, preserve uma copia do diretorio atual, substitua o diretorio de dados pelo backup e reinicie o servico.
5. Valide login, leitura de topicos, respostas, historico de moderacao e integridade dos bancos antes de reabrir o acesso.

Os backups contem contas, sessoes e conteudo da comunidade. Controle o acesso e aplique a politica de retencao/LGPD do projeto.