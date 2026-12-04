# Sistema de Cultivo — MAPHRA Fan Club

## Objetivo

O Cultivo reconhece contribuições que ajudam a construir uma comunidade ativa em torno da MAPHRA. Os **Pontos de Cultivo** não são uma contagem de popularidade nem substituem métricas como reproduções, visualizações, salvamentos e comentários. São um histórico auditável de participação. Visualizações, impressões e alcance, por si só, nunca geram pontos.

O propósito de longo prazo é preparar um ambiente propício para os próximos trabalhos autorais da MAPHRA: quando uma música nova for lançada, a comunidade já terá pessoas conectadas, playlists para descobri-la, conteúdo para contextualizá-la, conversas para interpretá-la e canais de divulgação para fazê-la chegar a novos ouvintes.

## Princípios

1. Uma ação só gera pontos uma vez por evento elegível.
2. A pontuação é calculada no servidor; o navegador não pode enviar um total de pontos.
3. Ações externas ou sujeitas a avaliação entram como solicitação pendente até validação.
4. O histórico de atividades é separado do saldo de Cultivo. Alterar regras futuras não apaga reproduções ou interações históricas.
5. Cada regra possui tipo de validação, status e origem rastreável.
6. O sistema evita autorreferência, duplicidade, avaliações combinadas, spam e automação.
7. O Cultivo deve incentivar contribuição real, não competição vazia ou volume artificial.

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
| Reações de criadores | Comentário válido recebido em reação a cover da MAPHRA | A definir | Comentário interno aprovado/moderado |
| Divulgação | Comentário externo com #MaphraSquad | A definir | API autorizada ou comprovação |
| Interação | Curtida recebida | +1 | Evento único por autor/alvo |
| Interação | Avaliação recebida | +1 | Avaliação válida, sem autorreferência |
| Vocal Challenge | Enviar interpretação vocal válida | A definir | Revisão/critério do desafio |
| Visual Challenge | Publicar imagem válida | +10 | Revisão de regras e resposta secreta |
| Visual Challenge | Acertar a música representada | A definir | Comparação com a resposta oculta |
| Desafios | Receber destaque | A definir | Atribuição oficial |
| Comunidade | Participação relevante em discussão | A definir | Moderação/qualidade |
| Indicações | Cadastro válido por convite | +100 | Atribuição única no cadastro |
| Indicações | Percentual do Cultivo elegível do convidado direto | 5% proposto | Regra de referral, um nível |

**Importante:** +1 por curtida/avaliação recebida é uma proposta anterior. A implementação deve garantir que cada usuário só conte uma vez por publicação e que limites contra abuso possam ser aplicados antes da ativação em produção.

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

#### Reações de criadores aos covers da MAPHRA

Criadores podem compartilhar suas reações aos covers da MAPHRA no Fan Club, associando cada publicação ao cover correspondente. O objetivo é reconhecer o conteúdo e a conversa que ele provoca na comunidade.

O criador poderá receber Pontos de Cultivo por avaliações e gostei recebidos, conforme as regras de interação já existentes (+1 proposto por avaliação válida e +1 proposto por curtida válida), além de comentários válidos recebidos dentro da plataforma. A recompensa por comentário permanece **a definir** até aprovação de um valor e de critérios de qualidade.

**Visualizações, impressões, plays e alcance não geram Pontos de Cultivo.** Também não pontuam curtidas, avaliações ou comentários realizados no YouTube, TikTok, Instagram ou em qualquer serviço externo. Somente eventos registrados e verificáveis dentro do MAPHRA Fan Club são elegíveis.

Cada interação deve ser única por usuário, conteúdo e tipo de evento. Autointerações, spam, contas relacionadas suspeitas e atividade artificial não pontuam. Comentários devem respeitar a moderação. Toda concessão precisa registrar o autor da interação, criador beneficiado, conteúdo de origem, tipo de evento, regra/valor aplicado, data, estado e evidência interna no ledger. Alterações de avaliação e reversões devem preservar o histórico e impedir créditos duplicados.

### 4. Comentários externos com #MaphraSquad

O fã cadastra um link de vídeo/post. Outros fãs visitam a publicação externa e comentam com a hashtag #MaphraSquad. A validação deve confirmar que o comentário existe, pertence ao conteúdo cadastrado, tem autor identificável e não é duplicado.

A consulta depende das APIs, permissões e políticas da plataforma externa. Não se deve prometer leitura automática de comentários em toda rede. Se não houver API autorizada, a interação fica pendente ou requer mecanismo de comprovação. A pontuação permanece desativada até ser definida.

### 5. Avaliações da comunidade

Posts, imagens, vídeos, reviews, covers, conteúdo externo e submissões de desafios podem receber uma avaliação de 1 a 5 estrelas. Cada usuário tem uma avaliação ativa por conteúdo e pode alterá-la. O histórico de mudanças deve ser preservado.

O autor pode receber +1 por avaliação válida conforme proposta existente. Não se deve premiar a própria avaliação, contas relacionadas ou ciclos artificiais. Média, quantidade de avaliações e número de avaliadores devem ser métricas distintas; uma média alta com amostra pequena não deve dominar rankings.

### 6. Vocal Challenge

O desafio é específico: o fã tenta reproduzir um trecho vocal interpretado pela MAPHRA. A plataforma associa o envio à música e ao trecho de referência; a comunidade escuta, comenta e avalia. A pontuação de envio e eventuais bônus ainda precisam de definição. A qualidade não deve ser decidida apenas por popularidade.

### 7. Visual Challenge

O participante escolhe a música e cria uma imagem com IA que traduza a emoção, narrativa e atmosfera transmitidas pela interpretação. A música correta fica armazenada como resposta secreta; não aparece para quem avalia ou tenta adivinhar. A imagem não deve conter título, nome da banda ou pistas textuais que entreguem a resposta.

Outros fãs enviam palpites. Acertar deve gerar Pontos de Cultivo quando o valor for aprovado. Cada usuário deve ter um palpite pontuável por imagem (ou uma regra explícita de tentativas), para evitar tentativa e erro ilimitados. A imagem pode ser avaliada em fidelidade emocional e qualidade artística. Publicação válida tem valor proposto de +10; demais bônus ainda serão definidos.

### 8. Indicações

Cada conta terá um código/link exclusivo. O cadastro atribui o convidado a um único indicador e a atribuição não pode ser trocada depois. O valor proposto é +100 por cadastro válido. Também foi proposta uma participação de 5% do Cultivo elegível gerado pelo convidado direto. Esse percentual ainda precisa ser confirmado antes de ativação.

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
- `karma_ledger`: lançamentos de pontos, com chave de evento/solicitação única.
- `karma_referrals`: atribuição única de indicador para convidado.
- `server/karma.ts`: regras de domínio, idempotência, aprovação e resumo.
- `tests/karma.test.mjs`: testes de regras, duplicidade, revisão e indicações.

O ledger é a fonte da verdade para o saldo. Não aceite do cliente um campo `points`; a pontuação sempre vem da regra do servidor.

## Rotas da API

- `GET /api/karma/rules`: regras públicas e valores atualmente configurados.
- `GET /api/karma/me`: saldo, categorias, lançamentos recentes e solicitações pendentes do usuário autenticado.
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

O resultado esperado não é apenas aumentar plays. É construir contexto, vínculo, memória coletiva, conteúdo produzido por fãs e caminhos de descoberta para que cada novo trabalho autoral tenha uma comunidade preparada para recebê-lo. Os primeiros fãs cultivam esse ambiente: cada contribuição legítima ajuda a preparar o terreno para os próximos fãs.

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
