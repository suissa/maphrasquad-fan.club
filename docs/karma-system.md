# Sistema de MaphraGrowthz — MAPHRA Fan Club

> Terminologia pública oficial: **MaphraGrowthz** e **pontos MaphraGrowthz**. O nome deste arquivo, as tabelas `karma_*`, os identificadores internos e as rotas `/api/karma/*` são legado técnico temporário e não devem aparecer como nome do produto na interface.

## Objetivo

O MaphraGrowthz reconhece contribuições que ajudam a construir uma comunidade ativa em torno da MAPHRA. Ele não é uma contagem de popularidade nem substitui métricas como reproduções, visualizações, salvamentos e comentários. É um histórico auditável de participação.

O propósito de longo prazo é preparar um ambiente propício para os próximos trabalhos autorais da MAPHRA: quando uma música nova for lançada, a comunidade já terá pessoas conectadas, playlists para descobri-la, conteúdo para contextualizá-la, conversas para interpretá-la e canais de divulgação para fazê-la chegar a novos ouvintes.

## Princípios

1. Uma ação só gera pontos uma vez por evento elegível.
2. A pontuação é calculada no servidor; o navegador não pode enviar um total de pontos.
3. Ações externas ou sujeitas a avaliação entram como solicitação pendente até validação.
4. O histórico de atividades é separado do saldo de MaphraGrowthz. Alterar regras futuras não apaga reproduções ou interações históricas.
5. Cada regra possui tipo de validação, status e origem rastreável.
6. O sistema evita autorreferência, duplicidade, avaliações combinadas, spam e automação.
7. O MaphraGrowthz deve incentivar contribuição real, não competição vazia ou volume artificial.

## Tabela de pontuação

Os valores abaixo são os valores já propostos durante a definição do produto. Regras marcadas como “a definir” ficam desativadas até que a administração aprove uma quantidade.

| Categoria | Evento | Pontos | Validação inicial |
|---|---|---:|---|
| Música | Reprodução válida, áudio ou vídeo | +10 | Evento confiável do player |
| Música | Curtir música | +2 | Ação autenticada, uma vez por usuário/música |
| Música | Adicionar aos favoritos | +3 | Ação autenticada, uma vez por usuário/música |
| Playlists | Criar playlist pública válida | +5 | Revisão/checagem de conteúdo |
| Playlists | Receber salvamento válido | A definir | Evento de salvamento único |
| Playlists | Compartilhar playlist | A definir | Link e origem rastreáveis |
| Criação | Publicação original aprovada | +10 | Revisão |
| Criação | Review/análise musical aprovada | +10 | Revisão |
| Divulgação | Cadastrar conteúdo externo válido | +8 | Revisão do link e associação |
| Divulgação | Comentário externo com #MaphraSquad | A definir | API autorizada ou comprovação |
| Interação | Curtida recebida | +1 | Evento único por autor/alvo |
| Interação | Avaliação recebida | +1 | Avaliação válida, sem autorreferência |
| Vocal Challenge | Enviar interpretação vocal válida | A definir | Revisão/critério do desafio |
| Visual Challenge | Publicar imagem válida | +10 | Revisão de regras e resposta secreta |
| Visual Challenge | Acertar a música representada | A definir | Comparação com a resposta oculta |
| Desafios | Receber destaque | A definir | Atribuição oficial |
| Comunidade | Participação relevante em discussão | A definir | Moderação/qualidade |
| Indicações | Cadastro válido por convite | +100 | Atribuição única no cadastro |
| Indicações | Percentual do MaphraGrowthz elegível do convidado direto | 5% proposto | Regra de referral, um nível |

**Importante:** +1 por curtida/avaliação recebida é uma proposta anterior. A implementação deve garantir que cada usuário só conte uma vez por publicação e que limites contra abuso possam ser aplicados antes da ativação em produção.

## Blog and Editorial Engagement — Participação editorial

Os artigos são arquivos Markdown em `blog/`, com um arquivo por idioma e o mesmo `slug` no frontmatter. O site gera o catálogo automaticamente e exibe somente o idioma selecionado. Comentários, gostei e avaliações são registrados como eventos internos associados ao slug do artigo.

| Ação no blog | MaphraGrowthz | Regra de validação |
|---|---:|---|
| Comentar um artigo | +1 | Comentário aceito pelo servidor, com limite antispam e crédito único por comentário |
| Curtir um artigo | +1 | Primeira curtida do usuário naquele artigo; idempotência por usuário/artigo |
| Avaliar um artigo | +1 | Primeira avaliação do usuário naquele artigo; alterações posteriores não repetem a recompensa |
| Compartilhar um artigo | +5 | Comprovante HTTPS de publicação externa; pendente até revisão administrativa |

O compartilhamento não é validado pelo clique no botão. O fã informa a URL pública da publicação; o sistema registra uma solicitação pendente e credita MaphraGrowthz somente após aprovação. Uma URL repetida pelo mesmo usuário para o mesmo artigo não cria uma segunda recompensa.

## Como cada ação funciona

### 1. Consumo musical

A mesma música pode ser reproduzida em áudio (arquivo autorizado no player próprio) ou vídeo (player oficial incorporado do YouTube). Ambos contam para o mesmo identificador de música e recebem a mesma pontuação. O evento guarda a modalidade para estatísticas, sem criar dois catálogos.

Uma reprodução válida deve cumprir um critério mínimo de escuta definido pelo produto. Replays simultâneos, autoplay sem interação, sessões automatizadas e eventos duplicados não pontuam. A métrica de plays pode continuar contando reproduções não pontuáveis para fins analíticos, mas só eventos elegíveis entram no ledger.

### 2. Playlists

O fã cria uma playlist pública com nome, descrição, capa e músicas. Pode compartilhá-la no perfil e em redes externas. Outros fãs podem abrir, ouvir, salvar na biblioteca e compartilhar.

A criação tem valor proposto de +5. Salvamentos e compartilhamentos podem ser recompensados depois de definir limites e valores. O criador não recebe pontos por salvar a própria playlist; o mesmo usuário não pode gerar recompensas repetidas salvando e removendo a mesma playlist.

### 3. Posts, reviews e reações

Publicações originais e análises musicais têm valor proposto de +10 após validação. Conteúdo pode ser associado a uma música para aparecer no perfil do autor e na página daquela música.

Vídeos de reação e reviews podem permanecer hospedados no YouTube, TikTok ou Instagram. O Fan Club armazena a URL e os metadados permitidos, sem copiar mídia protegida. Cadastrar conteúdo externo válido tem valor proposto de +8.

### Creator Reaction Engagement — Reações de criadores aos covers da MAPHRA

Criadores podem compartilhar suas reações aos covers da MAPHRA no Fan Club, associando cada publicação ao cover correspondente. O objetivo é reconhecer o conteúdo e a conversa que ele provoca na comunidade.

O criador poderá receber MaphraGrowthz points por avaliações e gostei recebidos, conforme as regras de interação já existentes (+1 proposto por avaliação válida e +1 proposto por curtida válida), além de comentários válidos recebidos dentro da plataforma. A recompensa por comentário permanece **a definir** até aprovação de um valor e de critérios de qualidade.

**Visualizações, impressões, plays e alcance não geram MaphraGrowthz points.** Também não pontuam curtidas, avaliações ou comentários realizados no YouTube, TikTok, Instagram ou em qualquer serviço externo. Somente eventos registrados e verificáveis dentro do MAPHRA Fan Club são elegíveis.

Cada interação deve ser única por usuário, conteúdo e tipo de evento. Autointerações, spam, contas relacionadas suspeitas e atividade artificial não pontuam. Comentários devem respeitar a moderação. Toda concessão precisa registrar o autor da interação, criador beneficiado, conteúdo de origem, tipo de evento, regra/valor aplicado, data, estado e evidência interna no ledger. Alterações de avaliação e reversões devem preservar o histórico e impedir créditos duplicados.

### 4. Descoberta de reações (Reaction Discovery)

O fã pode cadastrar um vídeo público de reação do YouTube, TikTok ou Instagram. O sistema normaliza o endereço por identificador do vídeo/publicação para impedir que o mesmo conteúdo seja enviado novamente com parâmetros de rastreamento diferentes. Cada URL canônica só pode existir uma vez no catálogo.

A submissão fica pendente até a equipe confirmar que o vídeo é público, realmente mostra uma reação facial à música da MAPHRA, é relevante e ainda não está no acervo. A aprovação credita +10 MaphraGrowthz ao descobridor. O autor do vídeo não pode avaliar a própria descoberta; cada membro possui uma avaliação ativa por vídeo, de 1 a 5 estrelas. Avaliações 4 ou 5 contam como positivas: ao alcançar 5 avaliadores positivos, o descobridor recebe +5; ao alcançar 10, recebe mais +10. Cada marco é creditado uma única vez, mesmo se avaliações forem alteradas depois.

A equipe pode marcar uma reação aprovada como destaque, concedendo +20 uma única vez. O sistema guarda apenas URL e metadados textuais; não baixa nem replica mídia protegida. A pontuação depende da avaliação humana e não é concedida apenas pelo envio.

### 5. Comentários externos com #MaphraSquad

O fã cadastra um link de vídeo/post. Outros fãs visitam a publicação externa e comentam com a hashtag #MaphraSquad. A validação deve confirmar que o comentário existe, pertence ao conteúdo cadastrado, tem autor identificável e não é duplicado.

A consulta depende das APIs, permissões e políticas da plataforma externa. Não se deve prometer leitura automática de comentários em toda rede. Se não houver API autorizada, a interação fica pendente ou requer mecanismo de comprovação. A pontuação permanece desativada até ser definida.

### 6. Avaliações da comunidade

Posts, imagens, vídeos, reviews, covers, conteúdo externo e submissões de desafios podem receber uma avaliação de 1 a 5 estrelas. Cada usuário tem uma avaliação ativa por conteúdo e pode alterá-la. O histórico de mudanças deve ser preservado.

O autor pode receber +1 por avaliação válida conforme proposta existente. Não se deve premiar a própria avaliação, contas relacionadas ou ciclos artificiais. Média, quantidade de avaliações e número de avaliadores devem ser métricas distintas; uma média alta com amostra pequena não deve dominar rankings.

### 7. Vocal Challenge

O desafio é específico: o fã tenta reproduzir um trecho vocal interpretado pela MAPHRA. A plataforma associa o envio à música e ao trecho de referência; a comunidade escuta, comenta e avalia. A pontuação de envio e eventuais bônus ainda precisam de definição. A qualidade não deve ser decidida apenas por popularidade.

### 8. Visual Challenge

O participante escolhe a música e cria uma imagem com IA que traduza a emoção, narrativa e atmosfera transmitidas pela interpretação. A música correta fica armazenada como resposta secreta; não aparece para quem avalia ou tenta adivinhar. A imagem não deve conter título, nome da banda ou pistas textuais que entreguem a resposta.

Outros fãs enviam palpites. Acertar deve gerar MaphraGrowthz quando o valor for aprovado. Cada usuário deve ter um palpite pontuável por imagem (ou uma regra explícita de tentativas), para evitar tentativa e erro ilimitados. A imagem pode ser avaliada em fidelidade emocional e qualidade artística. Publicação válida tem valor proposto de +10; demais bônus ainda serão definidos.

### 9. Indicações

Cada conta terá um código/link exclusivo. O cadastro atribui o convidado a um único indicador e a atribuição não pode ser trocada depois. O valor proposto é +100 por cadastro válido. Também foi proposta uma participação de 5% do MaphraGrowthz elegível gerado pelo convidado direto. Esse percentual ainda precisa ser confirmado antes de ativação.

A indicação é de um nível: A pode receber sobre B; B pode receber sobre C; A não recebe sobre C. Autorreferência, duplicidade e contas suspeitas não pontuam.

## Validação e estados

A implementação inicial usa quatro estados conceituais:

- **Pendente:** o usuário enviou uma solicitação de recompensa; ainda não alterou o saldo.
- **Aprovado:** a ação foi validada e gerou uma entrada no ledger.
- **Rejeitado:** a ação não cumpriu os critérios; não gera pontos.
- **Revertido:** uma recompensa aprovada foi posteriormente invalidada por fraude, erro ou contestação.

A API já modela pendente/aprovado/rejeitado. A reversão deve ser feita por lançamento compensatório no ledger, nunca apagando o histórico original.

O campo de idempotência impede que o mesmo pedido seja submetido várias vezes. A aprovação administrativa é transacional e só pode creditar uma vez.

## Arquitetura implementada

- `karma_rules`: regras, pontos, ativação e modo de validação.
- `karma_claims`: pedidos de recompensa e estado de revisão.
- `karma_ledger`: lançamentos de pontos, com chave de evento/solicitação única e metadados de proveniência/evidência.
- `karma_audit_events`: trilha append-only de concessões e reversões, com confirmação, ator, prova e valor efetivamente aplicado.
- `karma_referrals`: atribuição única de indicador para convidado.
- `karma_reactions` e `karma_reaction_ratings`: catálogo de reações, estado de revisão e avaliação única por membro.
- `server/karma.ts`: regras de domínio, idempotência, aprovação e resumo.
- `tests/karma.test.mjs`: testes de regras, duplicidade, revisão e indicações.

O ledger é a fonte da verdade para o saldo. O perfil autenticado exibe saldo, categorias, histórico e as reações enviadas com situação e avaliações. As ações legadas de reprodução/favoritos ainda não são creditadas automaticamente: seus eventos de navegador não são prova confiável suficiente para conceder pontos. Não aceite do cliente um campo `points`; a pontuação sempre vem da regra do servidor.

### Auditoria de cada ponto

A validação automatizada também cobre pull requests empilhados que dependem de outra entrega do módulo MaphraGrowthz.

Cada crédito é um lançamento independente, com fotografia do valor da regra no momento da concessão e proveniência própria. O lançamento guarda: identificador, usuário, tipo de ação, referência da ação de origem, chave de idempotência, pontos efetivamente concedidos, valor da regra, data, estado de validação, método de confirmação, responsável pela confirmação, data da confirmação, referência da evidência e metadados/prova estruturada.

A tabela `karma_audit_events` registra a concessão e suas confirmações em uma trilha append-only: atualizações e exclusões são bloqueadas por triggers SQLite. A auditoria do lançamento é gravada na mesma transação lógica da concessão. Uma duplicidade não cria um segundo lançamento nem um segundo evento de crédito.

O perfil mostra a ação, a quantidade exata (+/-), o método e a data da confirmação, o responsável e a referência da evidência. A rota autenticada `GET /api/karma/history?limit=25&offset=0` oferece paginação e só retorna os lançamentos do próprio usuário. O saldo continua sendo a soma do ledger, não um contador independente.

Créditos antigos, anteriores à migração, são marcados como `legacy_unverified`: não inventamos evidências retroativamente. Novos créditos são marcados como verificados apenas quando registrados pelo serviço confiável ou após revisão administrativa, e guardam o método de validação utilizado.

Uma correção posterior nunca edita nem apaga o crédito original. A reversão cria um lançamento compensatório negativo, com referência ao lançamento original, motivo e administrador responsável. Uma chave única impede reverter o mesmo crédito mais de uma vez.

## Rotas da API

- `GET /api/karma/rules`: regras públicas e valores atualmente configurados.
- `GET /api/karma/me`: saldo, categorias, lançamentos recentes e solicitações pendentes do usuário autenticado.
- `GET /api/karma/history?limit=25&offset=0`: auditoria paginada dos próprios lançamentos, com prova, método, responsável e valor aplicado.
- `GET /api/karma/reactions`: reações aprovadas; `?mine=1` lista as reações do usuário autenticado.
- `POST /api/karma/reactions`: cadastra URL/título/nota e cria submissão pendente.
- `POST /api/karma/reactions/:id/rating`: registra ou atualiza avaliação de 1 a 5 estrelas.
- `GET /api/admin/karma/reactions?status=pending`: fila de revisão (admin).
- `POST /api/admin/karma/reactions/:id`: aprova/rejeita; `{ "featured": true }` destaca uma reação aprovada.
- `POST /api/karma/claims`: solicita validação de uma ação. Campos: `eventType`, `sourceId`, `idempotencyKey`, `details`. Não concede pontos imediatamente.
- `GET /api/admin/karma/claims?status=pending`: fila de validação (admin).
- `POST /api/admin/karma/claims/:id`: aprovar/rejeitar com `{ "approve": true, "note": "..." }` (admin).

A função interna `award` é reservada a eventos confirmados pelo servidor, como reprodução válida ou interação registrada internamente. Não deve ser exposta como endpoint público.

## Como isso prepara os lançamentos autorais

O mecanismo cria um ciclo sustentável de descoberta e participação:

1. **Antes do lançamento:** fãs montam playlists, compartilham reviews, publicam reações e discutem referências musicais. A comunidade já possui conteúdo pesquisável e pessoas conectadas por interesses.
2. **No anúncio:** a música é cadastrada como entidade central. Posts, playlists, desafios e conversas podem ser associados a ela, formando uma página viva de descoberta.
3. **Na estreia:** a comunidade tem caminhos para ouvir no modo áudio ou assistir ao vídeo oficial, salvar a música, adicioná-la a playlists e compartilhar o lançamento.
4. **Depois da estreia:** reviews, reações, covers, Vocal Challenges e Visual Challenges ampliam a interpretação da música e criam novas razões para voltar.
5. **Crescimento orgânico:** convites e conteúdo externo levam a descoberta para fora do Fan Club; os novos fãs encontram um arquivo de conteúdo e uma comunidade pronta para recebê-los.

O resultado esperado não é apenas aumentar plays. É construir contexto, vínculo, memória coletiva, conteúdo produzido por fãs e caminhos de descoberta para que cada novo trabalho autoral tenha uma comunidade preparada para recebê-lo.

## Critérios de ativação em produção

Antes de ativar cada recompensa, definir: valor final, limite diário/semanal, janela de validade, evento de origem confiável, critério de qualidade, política de reversão e mecanismo antifraude. Integrações de terceiros só devem ser habilitadas após confirmar acesso autorizado às APIs e compatibilidade com os termos de cada serviço.

## Operação

Compile a API e rode os testes:

```sh
npm run build:api
node --test tests/karma.test.mjs
npm test
```

As tabelas são criadas automaticamente no banco `data/interactions.db`, sem apagar dados existentes.
