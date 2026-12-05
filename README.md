# maphrasquad

Site gótico de fã-clube da MAPHRA com a galeria dos 8 covers vocais e, para cada cover, a lista
completa das **reações encontradas no YouTube** — do mais visto para o menos visto,
com o total de reações no topo da lista.

Há também a página **Minha visão** (`visao.html`): um manifesto pessoal do autor sobre
a voz da MAPHRA e o seu top 3 de bandas (Linkin Park, System of a Down, Korn).

E a página **Análise vocal** (`analise-vocal.html`): os vídeos do professor de canto
**Bruno Padovani** analisando a voz da MAPHRA cover a cover, ordenados por
visualizações. Dados em `data/analysis.json`, coletados por `scripts/fetch-analysis.mjs`.

E a página **Músicas para cover** (`musicas-para-cover.html`): curadoria de músicas que
combinam com a voz da MAPHRA (metalcore, alt rock, nu-metal, com vocal clean e raspy),
cada uma com o vídeo oficial, as tags de estilo e o motivo da indicação. Dados em
`data/suggestions.json`, coletados por `scripts/fetch-suggestions.mjs` (a curadoria
está no próprio script; o matcher exige que o **nome da música apareça no título** do
vídeo, senão o vídeo errado entra na lista).

A galeria inicial é um **carousel 3D (three.js)** em página cheia, sem barra de rolagem:
o cover atual fica na frente, os laterais entram rotacionados com luz deslizando,
e o mouse wheel / swipe no celular movem a faixa.

Todos os dados são **reais**, extraídos do YouTube por script (busca + página de watch).
Cada reaction tem link, canal, visualizações, data e embed.

### Visualizações ao vivo (`src/assets/live-views.js`)

O site é hospedado em object storage **estático** — não há backend nem cron. Então o
JSON do build congela o número de visualizações. Para não ficar defasado, o navegador
busca as views em tempo de execução, sem chave de API:

1. **Invidious** — lista pública em `api.invidious.io/instances.json`, filtrada por
   `api=true` + `cors=true`; `/api/v1/videos/{id}` devolve `viewCount` e `published`.
2. **Fallback** — `r.jina.ai` devolve o markdown da página `/watch?v={id}`, onde as views
   são extraídas por regex (usado só se o Invidious falhar).

Cache em `localStorage` (10 min para as views, 24 h para a lista de instâncias) e
requisições em paralelo (5 por vez). Cada elemento com views recebe `data-yt-id`;
somas de totais usam `data-live-sum="id1,id2"`. O carousel 3D escuta o evento
`maphra:liveviews` e se atualiza junto.

## Estrutura

    data/site.json              dataset final (gerado)
    data/analysis.json          videos de analise vocal (gerado)
    data/suggestions.json       musicas sugeridas para cover (gerado)
    data/favorites.db           SQLite dos votos de "Minha favorita"
    data/interactions.db        SQLite das interacoes do site (visitas, buscas, plays...)
    scripts/fetch-youtube.mjs   coleta os 7 covers (views, data, duração)
    scripts/fetch-reactions.mjs busca as reactions por cover + views exatas
    scripts/prepare-data.mjs    filtra, ordena e busca avatares de canal
    scripts/check-thumbs.mjs    checa thumbnails maxresdefault (fallback mqdefault)
    scripts/fetch-analysis.mjs   coleta os videos de analise vocal (Bruno Padovani)
    scripts/fetch-suggestions.mjs curadoria + coleta dos videos oficiais das musicas
    scripts/download-covers.mjs baixa as thumbnails dos covers para src/assets/covers
    scripts/build-site.mjs      gera o site estático em dist/
    server/index.ts             API (TypeScript) + servidor estático
    server/db.ts                SQLite: schema, prepared statements, consultas
    server/auth.ts              senha (scrypt), sessão, cookie, rate limit
    server/cli.ts               CLI: stats, users, export, create-admin...
    server/types.ts             tipos compartilhados da API
    tsconfig.json               build da API (tsc -> server/dist)
    src/assets/conta.html       tela de conta do visitante (login/cadastro)
    src/assets/conta.js         login, cadastro, preferencias da conta
    src/assets/styles.css       tema gótico (violeta noturno + prata)
    src/assets/fonts/           BLACEB__.ttf (blackletter do autor)
    src/assets/app.js           i18n PT/EN, reveal-on-scroll, count-up, embeds, filtro
    src/assets/carousel.js      carousel 3D (three.js)
    src/assets/embers.js        atmosfera de vela (luzes fairy em bokeh + pocos de luz)
    src/assets/favorites.js     botão "Minha favorita" (API + localStorage)
    src/assets/vendor/          three.js vendorizado (r160)
    src/assets/covers/          thumbnails locais dos 7 covers

## MaphraGrowthz — reconhecimento de contribuições da comunidade

### O que é e por que existe

O MaphraGrowthz é o mecanismo de reconhecimento da comunidade do MAPHRA Fan Club. Ele registra e reconhece contribuições reais dos fãs que ajudam a descobrir, divulgar, interpretar, organizar e manter viva a música da MAPHRA.

A intenção não é criar apenas mais um contador de pontos, um placar de popularidade ou uma competição para ver quem acumula mais. O MaphraGrowthz deve tornar visível o trabalho coletivo que acontece em torno da artista: quem apresenta uma música a alguém, quem encontra uma reação interessante, quem cria uma playlist, quem escreve uma análise, quem participa de um desafio, quem produz conteúdo e quem ajuda outro fã a descobrir algo novo.

Em outras palavras: **o MaphraGrowthz transforma participação útil em reconhecimento verificável**. Cada ponto precisa representar uma contribuição identificável. O sistema deve conseguir responder, sem depender da memória de ninguém: quem fez a ação, qual foi a ação, quando aconteceu, qual regra se aplicou, quantos pontos foram concedidos, quem ou o que confirmou o evento e qual evidência sustenta o crédito.

### Nosso intuito de longo prazo

O Fan Club não deve ser somente um catálogo de covers e reações. Ele deve se tornar a base de uma comunidade que acompanha a trajetória da MAPHRA e que esteja preparada para receber e impulsionar seus próximos trabalhos autorais.

Quando a MAPHRA lançar uma música própria, queremos que já exista:

- Uma comunidade que conhece sua voz, suas referências e sua identidade artística.
- Fãs que criam playlists, reviews, interpretações, artes, vídeos e conversas relacionadas à música.
- Um acervo organizado de conteúdo que ajude novos ouvintes a entender e descobrir o trabalho.
- Pessoas que compartilham os lançamentos em seus próprios espaços e atraem novos ouvintes.
- Um histórico de participação que permita reconhecer quem contribui continuamente, sem confundir contribuição com alcance ou popularidade.
- Uma estrutura de desafios e experiências que dê aos fãs motivos para voltar, criar e participar entre um lançamento e outro.

O objetivo final não é premiar plays artificialmente. É desenvolver **relacionamento, descoberta, memória coletiva e mobilização orgânica**. O MaphraGrowthz é uma das ferramentas para construir esse ambiente ao longo do tempo.

### O que o MaphraGrowthz reconhece

O sistema organiza as contribuições em categorias. Os valores abaixo representam as regras iniciais definidas para o produto; regras desativadas ou ainda dependentes de integração e critérios adicionais não devem ser tratadas como recompensas disponíveis em produção.

| Categoria | Ação reconhecida | Pontos definidos | Condição |
|---|---|---:|---|
| Música | Reprodução válida de uma música, em áudio ou vídeo | +10 | Evento de reprodução confirmado pelo servidor e critério mínimo de escuta |
| Música | Curtir uma música | +2 | Ação autenticada e única por usuário/música |
| Música | Adicionar uma música aos favoritos | +3 | Ação autenticada e única por usuário/música |
| Playlists | Criar uma playlist pública válida | +5 | Playlist real, pública e elegível |
| Criação | Publicação original aprovada | +10 | Conteúdo autoral revisado |
| Criação | Review ou análise musical aprovada | +10 | Conteúdo relevante e aprovado |
| Divulgação | Cadastrar conteúdo externo válido | +8 | Link válido, relacionado à MAPHRA e aprovado |
| Reações | Descobrir e cadastrar uma reação inédita aprovada | +10 | Conteúdo público, elegível e ainda não catalogado |
| Reações | Alcançar cinco avaliações positivas na reação descoberta | +5 | Marco de avaliações únicas e válidas |
| Reações | Alcançar dez avaliações positivas na reação descoberta | +10 | Segundo marco, creditado uma única vez |
| Reações | Ter uma reação selecionada como destaque | +20 | Seleção administrativa |
| Comunidade | Receber curtida válida | +1 | Interação interna, única e elegível |
| Comunidade | Receber avaliação válida | +1 | Avaliação interna, sem autorreferência |
| Desafios | Publicar imagem válida no Visual Challenge | +10 | Submissão dentro das regras do desafio |
| Indicações | Trazer um novo membro por convite válido | +100 | Cadastro atribuído uma única vez |

Há outras ideias definidas, mas que permanecem desativadas até que seus critérios sejam aprovados: salvamentos e compartilhamentos de playlists, comentários externos com #MaphraSquad, Vocal Challenge, acertos no Visual Challenge, destaque em desafios, participação relevante em discussões e participação sobre o MaphraGrowthz elegível de convidados diretos. Não concedemos pontos por uma regra apenas porque ela aparece no planejamento.

Os valores são parâmetros do produto e podem evoluir. Quando uma regra mudar, o histórico antigo deve preservar o valor que foi aplicado no momento da ação. Uma alteração futura não pode reescrever a história de quem participou antes.

### Como uma contribuição vira MaphraGrowthz

O fluxo é deliberadamente controlado:

1. **Acontece uma ação.** Um fã reproduz uma música, curte, favorita, publica algo, cadastra uma reação ou participa de outra atividade elegível.
2. **A origem é identificada.** O sistema associa a ação ao usuário, ao conteúdo e ao evento de origem. Exemplos: identificador da música, ID da publicação, sessão do player, URL canônica de um vídeo ou ID de uma submissão.
3. **A evidência é verificada.** Eventos internos confiáveis podem ser confirmados pelo servidor. Ações que exigem análise entram como solicitações pendentes para revisão. O navegador nunca decide quantos pontos alguém recebe.
4. **A regra é aplicada.** O servidor consulta a regra vigente, verifica os critérios e calcula o valor. O cliente não pode enviar ou escolher o total de pontos.
5. **O crédito é registrado.** Um lançamento individual é gravado no ledger, com chave de idempotência para impedir que a mesma ação gere pontos duplicados.
6. **A auditoria é preservada.** A concessão registra a ação, o valor aplicado, a regra, a data, a confirmação, o método de validação, o responsável e a referência da evidência.
7. **O fã acompanha o resultado.** O perfil apresenta saldo, categorias e histórico detalhado para que cada pessoa entenda de onde vieram seus pontos.

Ações que dependem de revisão têm estados claros: **pendente**, **aprovado** ou **rejeitado**. Uma solicitação pendente não altera o saldo. Se um crédito aprovado precisar ser corrigido por fraude ou erro, o sistema deve criar um lançamento compensatório negativo ligado ao original. O crédito anterior não é apagado nem editado.

### Auditoria: nenhum ponto sem uma ação comprovável

A confiança no MaphraGrowthz depende da rastreabilidade. Cada lançamento deve responder a estas perguntas:

- **Quem:** qual conta realizou a contribuição e qual conta recebeu o crédito?
- **O quê:** qual ação aconteceu e a qual conteúdo ou entidade ela está ligada?
- **Quanto:** quantos pontos foram efetivamente concedidos e qual era o valor da regra naquele momento?
- **Quando:** quando a ação ocorreu e quando foi confirmada?
- **Como foi confirmado:** evento confiável do servidor, validação automática ou revisão administrativa?
- **Quem confirmou:** qual serviço ou administrador validou a contribuição?
- **Qual é a prova:** qual referência e quais dados estruturados demonstram que a ação aconteceu?

O ledger é a fonte da verdade do saldo. A trilha de auditoria deve ser append-only: registros de auditoria não podem ser silenciosamente alterados ou apagados. A chave de idempotência evita créditos duplicados. Uma reversão preserva o lançamento original e acrescenta o ajuste correspondente.

Créditos antigos que não possuam evidências suficientes devem ser identificados como legados não verificados. Não fabricamos provas retroativas. Da mesma forma, um evento enviado apenas pelo navegador, sem confirmação confiável do servidor, não é prova suficiente para conceder pontos.

### Regras contra abuso e competição artificial

O MaphraGrowthz só tem valor se for difícil manipulá-lo. Por isso, o desenho do sistema prevê:

- Uma única recompensa por evento elegível, com idempotência no servidor.
- Nenhum crédito por autoplay, sessões artificiais, spam ou eventos forjados pelo navegador.
- Nenhuma recompensa por autoavaliação, autointeração ou ciclos combinados de curtidas.
- Avaliações únicas por pessoa e conteúdo, com histórico de alterações.
- Limites e critérios de qualidade para ações repetíveis.
- Revisão humana para conteúdo que exige julgamento editorial.
- Evidências e responsáveis registrados para cada concessão ou reversão.
- Separação entre métricas de alcance (views, impressões e plays) e contribuição reconhecida.

Visualizações e popularidade podem ser indicadores de alcance, mas não provam, por si só, uma contribuição de qualidade. O MaphraGrowthz deve reconhecer ações úteis e legítimas, não incentivar números vazios.

### O papel das reações e dos criadores

As reações aos covers da MAPHRA são uma forma importante de descoberta. O Reaction Discovery permite que a comunidade encontre vídeos públicos de pessoas reagindo à música, envie esses links e ajude a construir um catálogo pesquisável.

O envio não gera recompensa automaticamente. A reação precisa ser inédita, pública, pertinente e aprovada. Depois de aprovada, a comunidade pode avaliá-la. Os marcos de avaliações positivas reconhecem descobertas que realmente despertaram interesse. Um destaque administrativo reconhece uma reação especialmente relevante.

O Fan Club armazena links e metadados necessários para organizar a descoberta; não precisa copiar nem hospedar novamente vídeos de terceiros. A autoria e a mídia continuam pertencendo aos seus respectivos criadores e plataformas.

No futuro, a mesma lógica poderá reconhecer criadores que publicam reações e recebem interações legítimas dentro do próprio Fan Club. Curtidas, avaliações e comentários externos não devem ser presumidos nem pontuados sem integração autorizada e evidência verificável.

### Como isso ajuda a MAPHRA quando chegarem as músicas autorais

O MaphraGrowthz deve apoiar um ciclo contínuo, e não uma campanha isolada:

**Antes de um lançamento:** os fãs descobrem referências, montam playlists, compartilham reações, escrevem análises e criam conteúdo. Isso constrói contexto e mantém a comunidade ativa.

**Quando uma música é anunciada:** ela se torna o ponto central para reunir posts, playlists, reviews, artes, desafios e conversas. O público encontra mais do que um link para ouvir: encontra diferentes maneiras de conhecer aquela obra.

**Na estreia:** os membros podem ouvir, assistir, favoritar, adicionar a playlists e compartilhar a música. Cada ação elegível é registrada de forma verificável, sem transformar reproduções artificiais em recompensa.

**Depois da estreia:** reviews, reações, desafios vocais e visuais e discussões prolongam a descoberta. Os fãs podem interpretar a música de maneiras diferentes e produzir novos conteúdos relacionados a ela.

**Com a chegada de novos ouvintes:** convites e publicações externas conduzem pessoas ao Fan Club. Elas encontram uma comunidade, um acervo e caminhos para participar, em vez de chegar a uma página vazia.

Assim, o MaphraGrowthz ajuda a transformar a audiência em comunidade participante e a comunidade em uma rede de descoberta para os trabalhos da MAPHRA. Ele não compra apoio nem garante sucesso comercial: cria mecanismos transparentes para reconhecer quem ajuda a construir esse ecossistema.

### Como saber se o sistema está cumprindo seu papel

O saldo total de MaphraGrowthz não deve ser a principal medida de sucesso. O que importa é observar se a comunidade está produzindo valor real para a trajetória artística:

- Quantas pessoas contribuem de forma recorrente, e não apenas acumulam pontos?
- Quantas músicas possuem playlists, reviews, reações e conteúdo criado por fãs?
- Quantas descobertas aprovadas geram avaliações e novas visitas?
- Quantos membros chegam por convites e passam a participar?
- Quanto conteúdo útil permanece encontrável depois de semanas ou meses?
- Quando uma música autoral é lançada, quantos membros já estão conectados e participam de sua descoberta?
- As ações reconhecidas geram participação genuína ou estão sendo exploradas para acumular pontos?

O sistema deve permitir que a equipe entenda quais experiências mobilizam a comunidade e quais regras precisam ser ajustadas, sempre preservando a transparência do histórico.

### Estado e evolução do mecanismo

A fundação do MaphraGrowthz contempla regras configuráveis, solicitações de validação, ledger de pontos, prevenção de duplicidade, indicações, reações e estrutura de auditoria. A experiência deve evoluir gradualmente: primeiro garantir que cada crédito seja correto e explicável; depois conectar novas ações internas; por último habilitar integrações externas somente quando houver meios autorizados e confiáveis de comprovação.

A existência de uma regra planejada não significa que a integração correspondente já esteja ativa. Reproduções, curtidas, favoritos, playlists, desafios e interações externas só devem conceder pontos quando o evento de origem estiver realmente conectado, validado e coberto por testes.

A especificação funcional, os valores, os estados, as rotas e os critérios técnicos estão detalhados em [docs/karma-system.md](docs/karma-system.md).

### Runtime

O projeto utiliza **Node.js 24**. A instalação, os scripts de build e os testes devem ser executados nesse runtime para manter o ambiente local alinhado ao CI.

## Rankings da comunidade (análise técnica, remix, mashup)

Três rankings **independentes** em `data/interactions.db` (`server/rankings.ts`), sem misturar
resultados e sem gerar MaphraGrowthz: posição, média e estrelas são só leitura.

| Categoria (`kind`) | O que entra |
| --- | --- |
| `technical_analysis` | análise técnica de performance, cover ou produção |
| `remix` | versão remixada de uma música |
| `mashup` | combinação de duas ou mais músicas/partes |

Regras verificadas no servidor:

- 1 avaliação (1–5 estrelas) por identidade e conteúdo, **editável** (upsert), sem duplicar contagem.
- Autor não avalia o próprio envio (`403`).
- Ordem determinística: média desc → nº de avaliações desc → envio mais antigo → `id`.
- Média com menos de 3 avaliações vem com `hasConsensus: false` (não é consenso).
- Conteúdo oculto sai do ranking e não aceita novas avaliações; restaurar volta ao Top.
- Envio: título 3–140, autoria obrigatória, URL **https** válida, no máximo 5 envios por hora por identidade.
- Mesmo link na mesma categoria não entra duas vezes (`409`). `songKey` precisa existir no catálogo.

Rotas:

- `GET /api/rankings/{kind}?limit=10&song={key}&visitorId=…` — Top 10 (com filtro opcional por música).
- `POST /api/rankings/{kind}` — `{ title, author, url, songKey?, visitorId }` (ou sessão).
- `POST /api/rankings/content/{id}/rating` — `{ stars, visitorId }`.
- `GET /api/songs/{key}/rankings` — as três categorias daquela música.
- `POST /api/admin/rankings/moderate` — `{ id, action: "hide" | "restore" }` (admin).

Toda resposta carrega `signal: "internal"`: ranking é engajamento interno e nunca se soma a
views/plays do YouTube. Testes: `tests/rankings.test.mjs` (ordenação, empates, média, consenso,
autoavaliação, duplicidade, moderação, limite por hora e validações).

## Desafios da comunidade (Visual Challenge e Vocal Challenge)

`server/challenges.ts` guarda os desafios em `data/interactions.db` com dois tipos explícitos:
`visual` (criação visual) e `vocal` (interpretação vocal).

Ciclo: `draft → open → judging → closed`.

- Inscrição só com status `open` **e** dentro da janela `opens_at`/`closes_at`.
- **Uma inscrição por identidade** e desafio; exige confirmação de direitos de uso e link **https**.
- Voto de 1 a 5, único por identidade/inscrição e editável; ninguém vota na própria inscrição.
- Votação vale em `open` e `judging`; só inscrições `approved` entram na apuração.
- Encerrar (`closed`) congela o vencedor: média desc → nº de votos desc → id.
- Toda ação relevante (criação, mudança de status, inscrição, moderação, encerramento)
vira evento auditável em `challenge_events`, com ator e nota.

Rotas:

- `GET /api/challenges?status=` — lista; `GET /api/challenges/{id}?visitorId=` — detalhe com inscrições.
- `POST /api/challenges/{id}/entries` — `{ title, url, rights: true, visitorId }` (ou sessão).
- `POST /api/challenges/entries/{id}/vote` — `{ stars, visitorId }`.
- `GET /api/challenges/{id}/events` — auditoria (admin).
- Admin: `POST /api/admin/challenges` (criar), `POST /api/admin/challenges/{id}/status`
  (`open`/`judging`/`closed`), `POST /api/admin/challenges/entries/{id}/moderate`
  (`approve`/`reject`/`hide`/`restore`).

Testes: `tests/challenges.test.mjs` (janela, direitos, duplicidade, votação, apuração, moderação, auditoria).

## Convites e indicações

`server/invites.ts` guarda convites em `data/interactions.db`:

- Código de 8 caracteres (sem `0`/`O`/`1`/`I`), **único**, com validade (padrão 30 dias) e limite de usos (1–50).
- Uso do convite cria uma indicação `pending`; **nada de pontos** antes da aprovação.
- **1 indicação por pessoa**, imutável; ninguém usa o próprio convite; convite revogado/expirado/esgotado não aceita uso.
- Aprovação (admin) cria o vínculo único de referral no MaphraGrowthz e credita `referral_signup`
  com `eventKey: referral:{claimId}` (idempotente). Rejeição guarda o motivo.
- O resumo do convidante é **agregado** (convites, indicados aprovados, pendentes/rejeitadas) e não expõe quem entrou.
- Todas as ações viram evento em `invite_events`.

Rotas:

- `POST /api/invites` (sessão) — cria convite; `GET /api/invites/{code}` — validade/uso, sem identidade.
- `POST /api/invites/claim` — `{ code, visitorId }` (ou sessão).
- `GET /api/invites/summary` (sessão) — agregado do convidante.
- Admin: `GET /api/admin/invites/claims?status=`, `POST /api/admin/invites/claims/{id}`
  (`{ action: "approve" | "reject", reason? }`), `GET /api/admin/invites/events`.

Testes: `tests/invites.test.mjs` (unicidade, limites, autoindicação, atribuição única, privacidade, auditoria).

## MAPHRA LIKE — interação oficial verificada

`server/official-likes.ts` registra o caso excepcional em que uma conta **oficial** da MAPHRA
interagiu com uma contribuição da comunidade (like/coração/comentário).

- Plataformas aceitas: `instagram`, `x`, `youtube`, `tiktok` — e a prova precisa ser um link
  **https no host daquela plataforma** (`instagram.com`, `x.com`/`twitter.com`, `youtube.com`, `tiktok.com`).
- **Idempotência**: uma interação por `(plataforma, tipo de alvo, alvo)` — reenviar dá `409`.
- Todo registro nasce `pending` e **só admin** aprova/rejeita (revisão humana obrigatória).
- Recompensa é **configurável por revisão**, entre 0 e 1000, e o padrão é **0**: os +1.000 pontos
  são proposta, não regra ativa. Sem recompensa configurada, o reconhecimento não gera pontos.
- Com recompensa > 0, a aprovação credita `official_like` com `eventKey: official-like:{id}`
  (idempotente) e evidência da prova.
- Trilha completa em `official_like_events`.

Rotas: `POST /api/official-likes` (`{ account, targetType, targetId, proofUrl, visitorId }`),
admin `GET /api/admin/official-likes?status=`, `POST /api/admin/official-likes/{id}`
(`{ action: "approve" | "reject", rewardPoints?, note? }`) e `GET /api/admin/official-likes/events`.

Testes: `tests/official-likes.test.mjs` (prova por plataforma, idempotência, revisão, recompensa, auditoria).

## Galeria: autoria, direitos e tags

A galeria vem de `images/gallery/<album>/<arquivo>` (o build copia para `dist/assets/gallery/`).
Dois arquivos opcionais completam o acervo:

- `data/gallery-tags.json` — tags por álbum ou por foto (`album/arquivo`). Tag: 2–24 caracteres
  `[A-Za-z0-9_]`, sem repetição (ignorando caixa), no máximo 12 por alvo. `MAPHRA` e `Gallery` entram sempre.
- `data/gallery.json` — `author`, `license`, `description`, `source` e `hidden` por álbum ou foto.
  Licenças aceitas: `own-work`, `permission`, `cc0`, `cc-by`, `cc-by-sa`, `cc-by-nd`, `unknown`.
  `unknown` **não** comprova direito: aparece como aviso. `hidden: true` tira do site sem apagar o arquivo.

    npm run check:gallery   # valida pastas, tags, metadados e os arquivos publicados em dist/

O build aplica os metadados (herança do álbum para a foto), remove fotos ocultas e leva autoria,
licença e descrição para o JSON da galeria e para a busca universal. Testes: `tests/gallery.test.mjs`.

## Timeline: visibilidade auditada

`canSeePost` é a regra única: dono sempre vê; `public` para todos; `friends` só para amizade
aceita; `private` só para o dono; bloqueio sempre esconde. O feed só consulta `public`/`friends`
de amizades aceitas e a busca pública reaplica `canSeePost`. A autoria vem de `session.user.id`
no servidor — o corpo da requisição nunca escolhe o autor. Testes: `tests/social-visibility.test.mjs`.

## Rodar localmente (com SQLite)

    npm install
    npm run build       # site estático em dist/
    npm start          # compila a API (tsc) e sobe em http://localhost:8338

## Atualizar os dados

    npm run collect && npm run build

### Compilações de reactions (regra estrita)

A página `reaction-compilations.html` só lista vídeos cujo **título** siga exatamente
`MAPHRA's "{música} ({banda} Vocal Cover)"` (aceita apóstrofo curvo e não diferencia
maiúsculas). A regra vive em `scripts/lib/compilations.mjs` e é usada tanto pelo
coletor quanto pelo gerador do site, então página e catálogo não divergem.

    npm run compilations         # coleta título, canal e data de cada candidato e regrava data/reaction-compilations.json
    npm run check:compilations   # valida o catálogo versionado (sem rede, sem escrita)

- Candidatos ficam em `data/compilation-candidates.json` (id ou URL do YouTube).
- O coletor usa o oEmbed do YouTube para título/canal e a página do vídeo para a data;
  se a coleta falhar, mantém o registro anterior do catálogo.
- Regras de inclusão/exclusão: id de 11 caracteres, título no padrão acima, canal
  diferente dos oficiais da MAPHRA (`MAPHRA`, `Maphra - Topic`, `Maphra Music`).
- O catálogo sai **deduplicado por id**, ordenado por data (mais recente primeiro) e
  com `url` canônica (`youtube.com/watch?v=…`), `embed`, `thumbnail` e `publishedAt`.
- Testes: `node --test tests/reaction-compilations.test.mjs` (ou `npm test`), cobrindo
  o padrão, URL canônica, dedupe, ordenação, exclusão de canal oficial e adulteração.
- Nada de mídia é copiado: o site apenas embute o player do YouTube, e o crédito ao
  criador fica visível na página.

### Catálogo canônico (músicas e covers)

O catálogo é descrito por três arquivos que precisam concordar entre si:
`data/site.json` (fonte do site, com a lista filtrada de reactions), `data/videos.json`
(proveniência coletada do YouTube: id, canal, `channelId`, data, views) e
`data/reactions-by-song.json` (lista bruta coletada, antes do filtro).

    npm run check:catalog      # audita os três arquivos + páginas e capas em dist/

Regras verificadas (`scripts/lib/catalog.mjs`):

- `id` com 11 caracteres, único, e `url` canônica (`youtube.com/watch?v=…`).
- `key` em slug minúsculo e única — é o nome da página (`{key}.html`), então mudá-la quebra links.
- `publish` em ISO com fuso, idêntico em `site.json` e `videos.json`; `views` também precisa bater.
- Canal do cover é sempre `MAPHRA`; `channelId` ausente vira aviso de proveniência incompleta.
- `totalReactions` = tamanho da lista filtrada em `site.json`; `totals.*` = soma das músicas.
- Nenhuma reaction pode ser o próprio cover nem se repetir entre músicas.
- `reactions-by-song.json` só pode ter keys do catálogo e `song.originalId` igual ao id da música.

Os testes (`tests/catalog.test.mjs`, rodam no `npm test`) provam cada regra adulterando
uma cópia dos dados reais. O comando sai com código 1 quando o catálogo está inconsistente,
então serve para CI e para antes de publicar.

## "Minha favorita"

Cada página de vídeo tem o botão **Minha favorita**, que mostra o total de cliques.

- **SQLite** (fonte da verdade quando o servidor Node está no ar): GET/POST /api/favorites
  — banco em `data/favorites.db`.
- **localStorage** (espelho local, sempre escrito): chave `maphra-favorites`.
  Em hospedagem estática (sem servidor) ele é a única persistência.

Semântica: clicar soma 1 voto no vídeo; clicar em **outro** vídeo tira 1 voto do
favorito anterior (nunca fica negativo).

## Interações no SQLite

Tudo que o visitante faz no site vira linha em **`data/interactions.db`**
(SQLite via `better-sqlite3`). O front é `src/assets/track.js`:

    src/assets/track.js        manda POST api/track e api/prefs
    server/index.mjs            POST /api/track | GET|POST /api/prefs | GET /api/stats
    data/interactions.db        tabelas visitors, events, preferences
    scripts/db-stats.mjs        resumo no terminal (npm run stats)

Eventos gravados: `pageview` (visita), `cover` (cover em foco no carousel),
`search` (busca), `play` (reação tocada), `open_youtube`, `favorite` (voto),
`theme` e `lang`.

O visitante recebe um id anônimo (`maphra-visitor` no localStorage). O tema e o
idioma escolhidos ficam na tabela `preferences` e voltam em qualquer navegador
(`GET /api/prefs`), porque o servidor é a fonte da verdade. Sem API no ar
(hospedagem estática) os eventos ficam na fila do `localStorage` e são reenviados
assim que a API voltar — nada trava o site.

Para ver os dados:

    npm run stats          # resumo no terminal
    curl localhost:8338/api/stats

> O site publicado no object storage é **estático** e não tem API: para gravar de
> verdade no SQLite é preciso servir o `dist/` pelo `npm start` (Node) e apontar
> um domínio para ele. Hoje o domínio **cognitiveai.digital** (túnel Cloudflare)
> aponta para a porta 8338, então é lá que a API, o login e o SQLite funcionam.

### Sinais internos: comentários, corações, avaliações e favoritos

Sinais de engajamento ficam em `data/community.db` (`server/community.ts`, `server/favorites.ts`)
e **nunca** são somados ao alcance externo do YouTube (views, plays, inscritos vêm só da coleta).
Cada resposta carrega `signal: "internal"` quando é um sinal interno.

| Sinal | Escopos | Unicidade | Autoria | Moderação |
| --- | --- | --- | --- | --- |
| Comentário | `song`, `reaction`, `gallery`, `blog` | livre | conta ou apelido | filtro + `/admin` (soft delete) |
| Coração | `song`, `reaction`, `gallery`, `blog` | 1 por identidade/alvo | conta ou visitante (`v:`) | — |
| Avaliação 1–5 | `song`, `reaction` | 1 por identidade/alvo, editável | conta ou visitante | — |
| Favorito | `song`, `reaction` | 1 por identidade/alvo | conta (`u:`) ou visitante (`v:`) | — |

Rotas:

- `GET /api/community?scope=…&target=…&visitorId=…` — comentários, corações, avaliações e (em song/reaction) `favorites: { count, mine, signal }`.
- `GET /api/community?scope=…&targets=a,b,c` — contadores em lote (`counts` + `favorites`).
- `POST /api/comments` — comentário (limite de 3/5 min e 20/dia por identidade **e** por IP).
- `POST /api/hearts` — coração (`on` explícito ou alterna).
- `POST /api/community/favorites` — `{ scope, target, on?, visitorId }`; alterna por padrão.
- `GET /api/community/favorites?visitorId=…` — lista pessoal, mais recente primeiro.

Favorito é uma lista pessoal (“salvar para depois”), distinto de coração e da votação
global **“Minha favorita”** (`/api/favorites`, por vídeo). Favorito exige identidade:
sem conta, o `visitorId` do `localStorage` é a identidade; sem nenhum dos dois, a API
responde 401 em vez de gravar um registro sem dono.

Testes: `tests/favorites.test.mjs` (unicidade, escopos, lote, lista, validação).

## API (TypeScript) e login

A API é **TypeScript** (`server/*.ts`, compilado com `tsc` para `server/dist/').
Ela é a ponte entre a interface do site e o SQLite: tudo que o visitante faz vira
linha no banco, e o login liga essas interações a uma conta.

    npm run build:api            # tsc -p tsconfig.json
    npm start                    # sobe a API + o site em http://localhost:8338

### Rotas

| rota | o que faz |
|---|---|
| `GET /api/favorites` | votos de "Minha favorita" |
| `POST /api/favorites` | vota (soma 1 no novo, tira 1 do anterior) |
| `POST /api/track` | registra uma interação (visitante, busca, play, tema...) |
| `GET\|POST /api/prefs` | preferencias do visitante (tema, idioma) |
| `POST /api/auth/register` | cria conta de visitante |
| `POST /api/auth/login` | entra e devolve cookie de sessão |
| `POST /api/auth/logout` | sai |
| `GET /api/auth/me` | quem sou eu + minhas preferencias |
| `GET /api/admin/stats` | resumo dos dados (só admin) |
| `GET /api/admin/users` | contas cadastradas (só admin) |
| `GET /api/admin/events` | eventos com filtros (só admin) |
| `GET /api/admin/export.csv` | exporta os eventos em CSV (só admin) |
| `GET\|PUT /api/profile` | perfil do visitante logado (nome de exibição, bio) |
| `PUT /api/profile/ranking` | salva a ordem do ranking de covers |
| `GET\|POST /api/profile/arts` | lista / sobe uma arte (upload) |
| `GET\|DELETE /api/profile/arts/:id` | apaga uma arte |
| `GET /api/profile/arts/:id/img` | bytes da imagem da arte |
| `GET\|POST /api/profile/moments` | lista / cria um momento |
| `PATCH\|DELETE /api/profile/moments/:id` | troca a música ou apaga o momento |
| `GET /api/profiles/:nick` | perfil **público** por nick (sem login): ranking, artes, momentos |
| `GET /api/profiles/:nick/arts/:id/img` | imagem da arte no perfil público |
| `GET /api/countries` | lista de países (nome no idioma de origem) |
| `GET /api/alias/check?alias=x` | diz se o alias está livre (verde/vermelho no front) |
| `POST /api/profile/onboarding` | primeira entrada: alias + país de origem |
| `POST /api/2fa/request` | pede o magic link (WhatsApp) do login sem senha |
| `POST /api/2fa/passkey/options` | desafio WebAuthn (registro ou autenticação) |
| `POST /api/2fa/passkey/verify` | valida a passkey, cria a conta e abre a sessão |

### Login

- Senha guardada com **scrypt** + salt por usuário (`node:crypto`, sem dependência extra).
- Sessão = token aleatório no SQLite, enviado em cookie `HttpOnly` + `SameSite=Lax`
  (`Secure` quando chega por https, atrás do túnel).
- Limite de tentativas: 12 por e-mail/IP a cada 10 minutos.
- Papéis: `visitor` (padrão) e `admin`. O admin cria conta pela CLI.
- Quando o visitante entra, os eventos dele passam a ser gravados com `user_id`
  e o tema/idioma dele voltam em qualquer navegador.



#### Deploy (Docker)

O `docker-compose.yml` da raiz sobe a API + SQLite (volume `maphra_maphra-data`)
e tem perfis opcionais (`2fa-gateway`, `tunnel`):

```
docker compose build maphra
docker compose up -d maphra
docker compose --profile 2fa-gateway up -d      # gateway 2FA do projeto packages/2FA
```

Depois do deploy, a conta admin do servidor se cria dentro do container (o volume
do servidor é outro, então a conta local não existe lá):

```
docker exec maphra node server/dist/cli.js create-admin \\
  --email suissa@cognitiveai.digital --senha <senha> --alias suissa --pais BR
```

O runtime do projeto é o **Node 24** (Dockerfile em `node:24-bookworm-slim`).

#### WhatsApp: evolution-go

O envio do magic link usa o **evolution-go** (imagem `evoapicloud/evolution-go`).
Requisitos na maquina:

- **versão 0.7.3 ou mais nova** — a 0.7.2 era rejeitada pelo WhatsApp
  (erro `Client outdated (405)`) e toda instância caída ao reconectar.
- A instância do WhatsApp precisa estar **pareada** (QR code pelo manager).
- A chave usada é o **token da instância** (coluna `Instances.token` no
  Postgres da evolution-go), não a `GLOBAL_API_KEY` (que é só admin).

Variáveis (no `.env` da raiz do projeto — a API carrega esse arquivo
sozinha, sem sobrescrever o que já vem do ambiente):

```
EVOLUTION_GO_URL=http://localhost:24000
EVOLUTION_GO_API_KEY=<token da instância>
EVOLUTION_GO_TIMEOUT_MS=5000
```

Dentro do Docker a URL muda de ponto de vista: `localhost` seria o próprio
container. Por isso o `docker-compose.yml` usa uma variável separada:

```
EVOLUTION_GO_DOCKER_URL=http://host.docker.internal:24000   # instância rodando no host
# outra máquina/rede: use a URL publica da instância (ex.: https://wa.seudominio.com)
```

O compose do Maphra **não** sobe a evolution-go: ele só aponta para uma instância
que já exista (no host, em outro compose ou na rede). Para o servidor de produção
o caminho é ter uma instância de evolution-go rodando por perto e apontar
`EVOLUTION_GO_DOCKER_URL` para ela.

Sem a evolution-go no ar a API cai no `devLink` (o link aparece na tela).

#### Testes do fluxo

```
npm run audit:db   # confere se todo stmt* tem a mesma contagem de parametros
npm run test:2fa   # fluxo 2FA inteiro com um autenticador de software
```

O `test:2fa` simula um autenticador WebAuthn (attestation `none`, ECDSA P-256)
e percorre o caminho real: request → options → verify (registro) → onboarding
→ perfil público → verify (autenticação). Serve para validar o
fluxo em máquina sem Windows Hello:

```
node scripts/2fa-e2e.mjs http://localhost:8338 5511990000001 meu-alias
node scripts/2fa-e2e.mjs http://127.0.0.1:3001 5511990000001 x gateway  # direto no gateway
```

### Login 2FA passwordless (WhatsApp → magic link → passkey)

O login/criação de conta em `/conta.html` não usa senha: o fã informa o
**país de origem** (obrigatório) e o **WhatsApp**, recebe um **magic link** por
WhatsApp, abre o link e confirma a identidade com uma **passkey** (WebAuthn).

- `POST /api/2fa/request` — `{ phone, country }` cria o link (10 min) e envia
  a mensagem pelo evolution-go. Sem evolution-go configurado a resposta traz
  `devLink` (o link direto na tela, só para desenvolvimento).
- `POST /api/2fa/passkey/options` — `{ token }` devolve o desafio WebAuthn
  (`registration` na primeira vez, `authentication` depois).
- `POST /api/2fa/passkey/verify` — `{ token, credential }` valida a passkey,
  cria/atualiza a conta, abre a sessão (cookie `HttpOnly`) e devolve
  `needsAlias` na primeira entrada.
- Na primeira entrada o modal de alias pede o apelido (borda verde = livre,
  vermelha = já existe) e o backend grava alias + país, devolvendo a rota
  pública `/{alias}`.
- A cerimônia de passkey só roda a partir de um clique do usuário (o Chrome
  exige gesto do usuário no WebAuthn).
- Variáveis: `EVOLUTION_GO_URL` (padrão `http://localhost:24000`),
  `EVOLUTION_GO_API_KEY`, `EVOLUTION_GO_TIMEOUT_MS` (5000),
  `MAGIC_LINK_DEV=1` (devolve sempre o `devLink`) e `RP_ID` (domínio do
  passkey em produção; local use `localhost`, não `127.0.0.1`, senão o Chrome
  recusa o domínio).

#### Modo gateway (o projeto de packages/2FA)

O fluxo tambem pode ser feito pelo **gateway do proprio projeto 2FA**
(`packages/2FA/gateway`), que roda separado e a API so faz a ponte:

| variavel | padrao | para que |
|---|---|---|
| `TWOFA_MODE` | `native` | `gateway` delega o magic-link/passkey ao gateway |
| `GATEWAY_URL` | `http://127.0.0.1:3001` | endereco do gateway |
| `GATEWAY_TIMEOUT_MS` | `15000` | timeout das chamadas ao gateway |

No modo gateway o front e **o mesmo**: a API traduz `/api/2fa/*` para
`/magic-link/*`, guarda o telefone e o tipo de desafio por token e abre a
sessao do site (cookie `HttpOnly`) no banco local - o alias, o pais e o
perfil continuam no SQLite do Maphra.

**Rodar o gateway localmente (WSL):**

    cd packages/2FA/gateway
    npm install
    node maphra-server.js       # http://localhost:3001/health

O `maphra-server.js` e um runner **passwordless** (so WhatsApp -> magic link ->
passkey). O `index.js` original sobe o runtime seguro de mTLS/DPoP, que carrega
`@peculiar/x509` e **estoura com segfault no WSL** - por isso o runner separado.

**Rodar o gateway no Docker:**

    docker compose --profile 2fa-gateway up -d
    # e na API: TWOFA_MODE=gateway

Ajustes aplicados na copia local do projeto (documentados para nao se perder):

- `packages/2FA/gateway/package.json` - `better-sqlite3` fixado em `^11.7.0`
  (a v13 exige Node 22 e da segfault com Node 20).
- `packages/2FA/gateway/{auth.js,magic-link/index.js,packages/decorators/observability.js}`
  - caminho do `one-eventsourcing-4-all` apontado para `packages/Tools` (no
  monorepo original ele vinha de outro repositorio).
- `packages/Tools/one-eventsourcing-4-all` - copia do modulo usado pelo
  gateway (so o `dist/` compilado).
### CLI

    npm run cli -- stats                       # resumo dos dados
    npm run cli -- users                       # contas
    npm run cli -- events --days 7             # eventos da semana
    npm run cli -- export --days 30 > ev.csv   # CSV
    npm run admin -- --email X --senha Y       # cria admin
    npm run cli -- reset-password --email X --senha Y
    npm run cli -- promote --email X           # vira admin
    npm run cli -- api stats --email X --senha Y   # stats via HTTP (API)

A tela de conta do visitante fica em `/conta.html` (link **Conta** no cabecalho).

## Perfil do visitante (`/perfil.html`) e rota publica (`/{nick}`)

Quem entra na conta ganha um perfil pessoal (sem foto), com quatro abas:

- **Perfil** — nome de exibição, bio e **nick** (o endereco publico do perfil).
  O nick vira a rota `{dominio}/{nick}`: 2 a 32 caracteres, minusculos, so letras,
  numeros, `-` e `_`; unico no site (a API devolve 409 se ja estiver em uso) e
  palavras reservadas (`api`, `assets`, `perfil`, `admin`...) sao bloqueadas.
  Quem cria conta ja recebe um nick derivado do nome.
- **Pagina publica** — `GET /{dominio}/{nick}` mostra o perfil de qualquer pessoa,
  sem login: nome, bio, ranking, artes e momentos. O dono ve o atalho
  *Editar meu perfil*. O servidor serve `dist/perfil-public.html` para qualquer
  caminho de um segmento que case o formato de nick.
- **Ranking** — ordenação dos 8 covers da MAPHRA (▲/▼ + *Salvar ordem*).
  A ordem default é a do site; a API só aceita ids de covers existentes.
- **Artes** — upload de imagens feitas sobre a Maphra. A imagem é **redimensionada
  no navegador** (JPEG, lado maior 1600px, qualidade 0.85) e guardada como **BLOB
  no SQLite** (limite 6 MB), então a galeria é autocontida.
- **Momentos** — rótulo livre (*para dormir*, *para treinar*...) + a música que
  ele ouve nesse momento, escolhida num **select customizado** (`.pselect`) com
  thumb dos covers.

Todas as rotas exigem **sessão** (cookie HttpOnly); sem login a página manda para
`/conta.html`. Tabelas no SQLite: `profiles`, `profile_covers`, `profile_arts`,
`profile_moments` (todas com `user_id`).

    src/assets/perfil.html      editor (o build injeta o catalogo de covers)
    src/assets/perfil.js        abas, ranking, upload e select de musica
    src/assets/perfil.css       estilo do perfil e do select
    src/assets/perfil-public.html  pagina publica (rota /{nick})
    src/assets/perfil-public.js    le o nick da URL e chama /api/profiles/:nick
    scripts/build-site.mjs      gera dist/perfil.html + dist/perfil-public.html

> Detalhe do select: o listener de *clique fora* e registrado no `document` no
> proximo tick (`setTimeout`), senao o mesmo clique que abre a lista a fecha de
> imediato e o select parece quebrado.

## Alias, país de origem e privacidade

- **Alias** — o endereço público do fã: `{dominio}/{alias}`. Regras: 3 a 32
  caracteres, **só letras** (sem números), `-` e `_` permitidos, minúsculo e
  único. A API `GET /api/alias/check?alias=` responde se o nome está livre; no
  front a borda do input fica **verde** enquanto livre e **vermelha** quando já
  existe (ou quando viola as regras).
- **País de origem** — campo obrigatório. A lista vem de `data/countries.json`
  (gerado por `node scripts/countries.mjs`): 246 países com o **nome no idioma
  de origem** (Deutschland, Japan, Brasil, India...), com bandeira. O select
  filtra a cada letra digitada e casa nome nativo, português, inglês e código ISO.
- **Privacidade** — `profiles.is_private`: com o perfil privado, a rota pública
  `/{alias}` responde 404 para todo mundo menos o próprio dono (que continua
  vendo o editor).
- **Primeira entrada** — depois do login, quem ainda não escolheu alias recebe o
  modal (`src/assets/alias.js`) com a verificação ao vivo; ao salvar, o backend
  grava alias + país e devolve a rota pública.

### Perfis de exemplo

    npm run cli -- seed-profiles

Cria 3 fãs de países diferentes com perfil completo (ranking, artes, momentos):
`aurora` (BR), `yuki` (JP) e `sven` (DE, **privado**). Senha: `Maphra#2026`.

## Docker (tudo em um container)

O site, a API e o SQLite cabem em **um** container. O build compila o TypeScript
e gera o `dist/`; em runtime a imagem carrega so `dist/`, `server/dist/` e o
catalogo de covers.

    docker compose up -d --build          # sobe em http://localhost:8338
    docker compose logs -f maphra
    docker compose down                   # para (mantem os dados)

- `Dockerfile` — duas etapas: builder com `python3/make/g++` (compila o
  `better-sqlite3`) e runtime minimo rodando como usuario sem privilegio `maphra`.
- `docker-compose.yml` — servico `maphra` (porta 8338) + perfil opcional `tunnel`.
- `.dockerignore` — nao manda `node_modules`, `dist`, bancos `.db`, `clip/`, `images/`.
- `SITE_JSON=/app/site.json` — o catalogo de covers fica **na imagem** (fora do
  volume), entao atualizar os dados do YouTube e rebuildar nao mexe nos bancos.
- Os bancos (`favorites.db`, `interactions.db`, `community.db`) ficam no volume
  nomeado `maphra-data` (`/app/data`).

**Tunel (opcional):** copie `.env.example` para `.env` e ponha o token do tunel
(Cloudflare > Zero Trust > Tunnels > meu-site > Configurar):

    cp .env.example .env
    docker compose --profile tunnel up -d

**Servico systemd:** removido. A API roda so no container `maphra`, que publica a porta 8338.
O unit antigo esta guardado em `~/maphra-backups/20261205-pre-docker/` e `scripts/maphra-server.service`
ja nao e mais instalavel: religar ele disputa a porta com o Docker.

**Migrar os dados atuais (do servidor local) para o volume do Docker:**

    # 1. snapshot consistente dos bancos atuais
    node -e "const D=require('better-sqlite3');(async()=>{for(const f of ['favorites.db','interactions.db','community.db']){const db=new D('data/'+f,{readonly:true});await db.backup('data/seed-'+f);db.close();}})()"

    # 2. parar o container e trocar os bancos dentro do volume (com a posse certa)
    docker compose stop maphra
    docker run --rm -v maphra_maphra-data:/data alpine sh -c "rm -f /data/*.db /data/*.db-shm /data/*.db-wal"
    docker run --rm -v maphra_maphra-data:/data -v \"$PWD/data:/seed:ro\" alpine sh -c \
      "cp /seed/seed-favorites.db /data/favorites.db && cp /seed/seed-interactions.db /data/interactions.db && cp /seed/seed-community.db /data/community.db && chown -R 999:999 /data"

    # 3. subir de novo
    docker compose up -d

O `chown 999:999` importa: o container roda como usuario `maphra` (uid 999) e o
SQLite recusa escrita em arquivo de root (`attempt to write a readonly database`).

**CLI dentro do container:**

    docker compose exec maphra node server/dist/cli.js users
    docker compose exec maphra node server/dist/cli.js create-admin --email X --senha Y

## Deploy estático

O site é 100% estático em `dist/`. O CDN serve a versão com **localStorage**;
para ter o SQLite no ar é preciso rodar `npm start` em algum lugar com Node.
Os assets levam hash no nome (`styles.css?v=...`), então cache não é problema.

## Logo

O wordmark é o **logo oficial** fornecido pelo usuário (branco sobre fundo transparente).
A troca de variante é feita por `<picture>` com media query em 720px:

    <picture class="brand__logo">
      <source media="(max-width: 720px)" srcset="assets/logo-mobile.png" />
      <img src="assets/logo-desktop-thrash-flat.png" alt="maphrasquad" />
    </picture>

## Direcao visual (violeta noturno)

O layout e a atmosfera vieram do cover **BAD OMENS - Impose**:
preto absoluto, luz de vela com bloom, luzes fairy em bokeh flutuando, rim light frio
a direita, emblema circular com o M, vinheta de camera e push-in lento.

A **paleta**, porem, e violeta noturno (decisao do autor): nada de ambar/marrom.

- Paleta: `--candle #b18cff`, `--candle-deep #6b3fa0`, `--amethyst-deep #3a1d63`,
  `--teal #46d3cb` (accent frio de contorno), tinta #05040a.
- `src/assets/embers.js` desenha as luzes fairy e os pocos de luz (canvas fixo).
- `src/assets/carousel.js` usa key violeta a esquerda + rim teal a direita, brasas
  em 3D (THREE.Points) e push-in lento no cover ativo.
- **Iluminacao do cover (reveal, nao wash):** o cover nao usa `MeshStandardMaterial`.
  Ele usa um `ShaderMaterial` proprio em que a foto comeca escura (`uDark`) e o facho
  da vela apenas **revela** a imagem original (multiplicativo, sem brilho somado por
  cima); o resto do quadro fica escuro. A textura e lida como sRGB crua
  (`NoColorSpace`) para que a area iluminada saia pixel a pixel igual ao arquivo.
- A pagina de video reproduz a composicao do quadro: coluna escura a esquerda
  (emblema + vela + canal + favorita) e player a direita.

### Blackletter

O titulo do video e o texto "Reacoes" usam a fonte **`font/blackletter_ds/BLACEB__.TTF`**
(fonte do autor, familia "Blackletter" no `@font-face`). Ela cobre os acentos
usados em portugues (c-cedilha, a-tilde), entao "Reacoes" renderiza sem fallback.

    src/assets/fonts/BLACEB__.ttf   copia buildada da fonte (build copia a pasta)

## Temas (escolha do visitante)

O `<html>` nasce com `data-theme="gothic"` — o visual atual (violeta noturno) **não muda**.
O visitante escolhe o tema no controle **TEMA** do cabeçalho (`Gótico` | `Cyberpunk`):

    src/assets/styles.css        html[data-theme="cyber"] { ...tokens + ajustes... }
    src/assets/app.js            initTheme()/setTheme(): localStorage + evento "themechange"
    scripts/build-site.mjs       <html data-theme="gothic"> + script anti-flash no <head>
    src/assets/carousel.js       rim light e brasas 3D seguem o tema
    src/assets/embers.js         paleta das luzes fairy/pocos segue o tema

- **Gótico** — violeta noturno (padrao, exatamente como esta hoje).
- **Cyberpunk gótico** — magenta `#ff2d95` + ciano `#22f0ff`, grade + scanlines,
  cantos retos, labels em mono (JetBrains Mono), rim light e brasas recoloridos.
- A escolha fica salva em `localStorage` (`maphra-theme`) e e aplicada **antes do
  primeiro paint** pelo script inline do `<head>` (sem flash de tema).
- No celular (<=560px) o controle mostra so o tema atual e o clique alterna entre os dois.

## Notas

- Os 8 covers são do canal **MAPHRA** (UCaUbhZHASlYW9TlrKt1rLYg), do mais novo para o mais antigo.
- As listas de reacoes continuam ordenadas por mais visualizacoes; a galeria e por data.
- O filtro de reactions mantém só vídeos que **mencionam MAPHRA** no título/canal —
  isso remove MV oficial e reações ao original (ex.: a collab "End of You" da Sumerian).
- Cada reaction é embutida com iframe do YouTube; o clique na thumbnail troca pelo player.
- Site de fã não oficial. Todos os vídeos pertencem aos seus canais no YouTube.


## Integracoes oficiais

O feed de novidades publicas dos canais oficiais do YouTube, Instagram e TikTok fica em `novidades.html`. A configuracao, permissoes, sincronizacao e limitacoes esta em [docs/official-integrations.md](docs/official-integrations.md).


## Metricas de visualizacoes

As contagens externas das reactions possuem fonte, horario de observacao, cache, estado e indicador de precisao. A coleta e independente do MaphraGrowthz; visualizacoes nao geram pontos. Consulte [docs/reaction-view-metrics.md](docs/reaction-view-metrics.md).


## MAPHRA Reach Impact

O painel administrativo agrega eventos first-party, page views, cliques externos, destinos e origens de descoberta. Os indicadores e suas limitações estão documentados em [docs/maphra-reach-impact.md](docs/maphra-reach-impact.md). Cliques e referrers não são tratados como prova de conversão ou causalidade e não geram pontos MaphraGrowthz.


## Fórum da comunidade

O fórum público está disponível em `forum.html`, com categorias, busca, ordenação, paginação, páginas de discussão, respostas encadeadas e votos autenticados. A interface consome a API `/api/forum/*`; criar discussões, responder e votar exige sessão iniciada em `conta.html`. Denúncias de discussões e respostas são encaminhadas à fila privada do painel `/admin`, com ações de ocultar, restaurar e remover logicamente e trilha de auditoria. Rate limits separados para publicações, respostas e denúncias são configuráveis por variáveis `FORUM_*_RATE_*`; conteúdo é validado no servidor e renderizado como texto, sem interpretação de HTML. A operação, rotas, limites, testes e recuperação estão em [docs/forum-api.md](docs/forum-api.md).
