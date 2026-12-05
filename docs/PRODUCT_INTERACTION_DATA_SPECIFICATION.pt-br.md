# MAPHRA SQUAD — Product Interaction, Frontend, Backend & Data Specification

**Tipo:** Especificação funcional e técnica  
**Projeto:** `suissa/maphrasquad-fan.club`  
**Público:** agentes de desenvolvimento, frontend, backend e QA  
**Idioma canônico:** inglês para identificadores técnicos; português para esta especificação  
**Status:** contrato-alvo para implementação e validação

---

## 1. Objetivo e regra de uso

Este documento define, para cada funcionalidade, o que o usuário pode fazer, como a interface deve reagir, quais operações o backend deve executar, quais dados devem ser persistidos, como os registros se correlacionam e como comprovar o funcionamento por testes.

O agente deve ler este documento junto com `AGENTS.md`, a documentação específica em `docs/` e o código existente. A especificação descreve o comportamento esperado; ela **não afirma que todos os recursos já estejam implementados**.

Antes de criar qualquer tabela, rota ou componente, o agente deve mapear a implementação atual e reutilizar o que já existe. Não criar uma segunda versão de funcionalidades existentes.

### 1.1 Arquitetura real que deve ser respeitada

Conforme `AGENTS.md`:

- Site estático gerado em `dist/` a partir de `data/site.json`.
- Frontend em `src/assets/`, atualmente JavaScript ES5 dentro de IIFEs, sem módulos.
- API TypeScript em `server/`, compilada para `server/dist/`, com Node.js 24 e ESM.
- Persistência SQLite, atualmente distribuída entre bancos como `data/favorites.db`, `data/interactions.db` e `data/community.db`.
- `dist/` é artefato gerado e não deve ser versionado.
- `data/site.json` é gerado; não editar manualmente.
- O tema gótico monocromático é a base visual e deve ser preservado.
- O projeto não deve assumir que Playwright ou uma suíte automatizada já estejam configurados. Verificar `package.json` e workflows antes de propor comandos ou afirmar cobertura.

A especificação lógica abaixo não exige consolidar os bancos SQLite. O agente deve manter a separação atual, salvo decisão técnica documentada e aprovada.

### 1.2 Missão do produto

MAPHRA SQUAD é uma plataforma independente para centralizar, organizar e ampliar a descoberta de conteúdos públicos relacionados à MAPHRA: covers, músicas autorais, reactions, análises, remixes, mashups, playlists, publicações, desafios e conversas da comunidade.

A artista não precisa ter conta nem participar da operação do site. O produto não deve depender de contato direto, aprovação ou administração da MAPHRA.

### 1.3 Princípios obrigatórios

1. Covers e músicas autorais possuem o mesmo valor como conteúdo.
2. Conteúdo, interação, contribuição, evidência, pontuação e popularidade são conceitos distintos.
3. Um clique não comprova uma ação externa.
4. O frontend nunca é a fonte da verdade para pontos, médias, contagens, permissões ou autoria.
5. Toda escrita deve ser validada e persistida pelo backend.
6. A privacidade deve ser aplicada na API, não somente escondida na interface.
7. Histórico auditável não deve ser apagado para corrigir erros: usar reversão ou exclusão lógica.
8. Não inventar valores de MaphraGrowthz. Só conceder pontos por regras explícitas, ativas e versionadas.
9. Toda interação relevante precisa de estado de carregamento, sucesso, vazio e erro.
10. Cada funcionalidade deve ter critérios de aceitação verificáveis.

---

## 2. Modelo conceitual e correlação dos dados

Os nomes abaixo são conceitos de domínio, não uma ordem para criar tabelas com esses nomes. O agente deve mapear cada conceito ao schema existente.

| Conceito | Responsabilidade | Relações principais |
|---|---|---|
| User | Identidade autenticada | Profile, conteúdos, interações |
| Profile | Alias, país, preferências e privacidade | User, PersonalRanking |
| Track | Música do catálogo | Covers, reactions, análises |
| Cover | Interpretação/capa associada a uma música | Track, PersonalRankingItem |
| Content | Conteúdo comunitário tipado | Autor, Track, Rating, Comment |
| Reaction | Reaction externa | Plataforma, criador, Track |
| Rating | Nota de 1 a 5 | User + conteúdo |
| Favorite | Preferência de um usuário | User + alvo |
| PersonalRanking | Ordem pessoal dos covers | User, itens |
| Playlist | Lista criada por usuário | User, PlaylistItem |
| ListeningEvent | Atividade de reprodução | User, Track/Cover, sessão |
| Challenge | Desafio comunitário | Submissions |
| ChallengeSubmission | Participação/resposta | Challenge, User |
| Referral | Convite e atribuição | Indicador, convidado |
| ExternalContent | Conteúdo descoberto em plataforma externa | Plataforma, URL, Track |
| ExternalShare | Tentativa/evidência de compartilhamento | User, conteúdo |
| MaphraGrowthzRule | Regra de pontos versionada | Ledger |
| MaphraGrowthzLedger | Crédito/débito auditável | User, Rule, evidência |
| AuditEvent | Trilha de operações relevantes | Ator, alvo, correlação |
| ForumTopic/Reply | Discussões e respostas | Autor, votos, denúncias |
| ModerationAction | Ação administrativa | Moderador, alvo, denúncia |
| GalleryAlbum/Item | Organização de mídia | Álbum, mídia |

### 2.1 Identificadores e relacionamentos

- Usar o padrão de IDs já adotado; não misturar formatos sem necessidade.
- Relações devem apontar para IDs estáveis, nunca para títulos ou posições visuais.
- Datas persistidas em UTC; interface converte para o fuso local.
- Usar foreign keys e índices quando compatíveis com o banco e schema atual.
- Aplicar unicidade no banco para relações que não podem se repetir.
- Não guardar listas de IDs em JSON dentro de perfil quando uma tabela de relação for adequada.
- Não duplicar metadados de uma entidade em cada recurso relacionado sem motivo.

### 2.2 Correlação de operações

Quando uma ação gerar múltiplos registros relacionados, manter uma correlação rastreável. Conforme o domínio, utilizar:

- `event_id`: ID único do evento.
- `correlation_id`: identifica a operação de negócio completa.
- `causation_id`: evento que originou outro evento.
- `actor_user_id`: usuário responsável.
- `target_type` e `target_id`: entidade afetada.
- `created_at`: data/hora UTC.
- `schema_version`: versão do formato, quando houver eventos persistidos.

Exemplo: publicar uma análise pode criar o conteúdo, associá-lo a uma música, registrar auditoria e, se uma regra válida permitir, criar um lançamento MaphraGrowthz. Esses registros devem referenciar a mesma operação por IDs/correlação.

Não adicionar esses campos indiscriminadamente a todas as tabelas; usar onde houver benefício real de rastreabilidade.

---

## 3. Autenticação e perfil

### 3.1 Login e sessão

A interface deve permitir iniciar o fluxo passwordless existente, acompanhar o envio do magic link, concluir autenticação, lidar com link expirado/inválido, recuperar a sessão e sair.

O frontend deve obter o perfil e as permissões a partir da sessão confirmada. Nunca aceitar `user_id`, papel administrativo ou autoria definidos pelo cliente como prova de identidade.

Testar: login válido, link inválido, link expirado, sessão expirada, logout, requisição sem sessão e acesso a recurso de outro usuário.

### 3.2 Perfil

O perfil deve contemplar, conforme campos existentes:

- Alias público único.
- País de origem obrigatório.
- Avatar e biografia, se suportados.
- Preferências de privacidade.
- Visibilidade da lista de amigos.
- Visibilidade do ranking pessoal de covers.
- Estado de conclusão.

O alias segue as regras de `AGENTS.md`: mínimo de três letras, minúsculo, sem números e único. A disponibilidade pode ser consultada enquanto o usuário digita, mas o backend deve validar novamente no salvamento.

A rota pública do perfil deve respeitar `profiles.is_private`; a API não pode revelar dados privados por acesso direto.

### 3.3 Conclusão do perfil

Ordenar todos os covers do catálogo por gosto pessoal é requisito obrigatório para concluir o perfil. O usuário pode escolher deixar o ranking privado; privacidade não pode bloquear a conclusão.

A interface deve exibir progresso, quantidade posicionada, quantidade pendente, estado completo/incompleto e visibilidade. Não declarar perfil completo com covers obrigatórios faltantes.

---

## 4. My Cover Ranking — ranking pessoal obrigatório

### Objetivo e interface

Criar a seção **My Cover Ranking**, contendo todos os covers cadastrados. Cada item apresenta thumbnail, título, artista original quando disponível e posição pessoal.

O usuário pode:

- Arrastar e soltar itens.
- Usar controles alternativos de subir/descer (obrigatórios em mobile e acessibilidade).
- Visualizar a ordem completa.
- Salvar e retomar posteriormente.
- Alternar entre público e privado.

A interface deve deixar claro que é uma preferência pessoal, não uma avaliação técnica nem o ranking comunitário de reactions.

### Backend e dados

Modelo conceitual:

**PersonalRanking**
- `id`, `user_id`, `is_public`, `status`, `catalog_version`
- `created_at`, `updated_at`, `completed_at`

**PersonalRankingItem**
- `id`, `ranking_id`, `cover_id`, `position`, `updated_at`

O salvamento deve ser atômico. Validar propriedade, covers existentes, ausência de IDs duplicados, posições válidas e presença de todos os covers obrigatórios para conclusão. Garantir unicidade de cover e posição dentro do ranking.

Se o catálogo receber novos covers, identificar o ranking desatualizado e solicitar atualização. Nunca apagar silenciosamente a ordenação anterior.

A API deve negar a leitura de ranking privado a qualquer pessoa que não seja o dono ou administrador autorizado.

### Testes de aceitação

- Criar ranking inicial.
- Reordenar poucos e muitos itens.
- Salvar, recarregar e confirmar a mesma ordem.
- Rejeitar IDs duplicados, inexistentes e posições inválidas.
- Impedir conclusão com itens faltantes.
- Tornar público/privado.
- Acessar ranking privado por outra conta e receber bloqueio.
- Confirmar acesso permitido ao ranking público.
- Adicionar cover ao catálogo e detectar ranking incompleto/desatualizado.

---

## 5. Catálogo e reprodução musical

### Interface

O catálogo deve exibir músicas e covers com título, imagem, tipo (cover/original), links e conteúdos relacionados. Covers e originais devem ter tratamento equivalente.

A reprodução deve oferecer play/pause, carregamento, erro e indicação da origem. Utilizar embed oficial ou mídia autorizada. Não baixar nem hospedar conteúdo protegido sem autorização.

### Dados

Um evento de reprodução pode conter:

- `id`, `user_id` (nullable somente se o produto permitir visitante)
- `track_id` ou `cover_id`
- `source_type`, `source_reference`
- `started_at`, `ended_at`
- `duration_seconds`, `completion_ratio`
- `session_id`, `correlation_id`

Um play não equivale automaticamente a uma audição completa. Não conceder pontos por reprodução sem regra antifraude e critério verificável.

### Testes

Iniciar, pausar e retomar; tratar fonte indisponível; registrar eventos apenas quando suportados; evitar duplicidade em retry; não marcar como completa uma reprodução que não atingiu o critério; testar mobile.

---

## 6. Favorites

O usuário pode favoritar e desfavoritar músicas, covers, reactions e outros tipos explicitamente suportados.

O controle deve apresentar estado ativo/inativo e feedback de salvamento. A API autentica, autoriza, cria/remove a relação e retorna o estado confirmado.

Modelo conceitual: `Favorite(id, user_id, target_type, target_id, created_at)`.

Criar unicidade para impedir duplicidade do mesmo usuário/alvo. Não armazenar a lista inteira no perfil.

Testar inclusão, remoção, duplo clique, retry, recarga e isolamento entre usuários.

---

## 7. Reactions externas

### Interface

Cada reaction deve aparecer em card com thumbnail, título, criador, plataforma, música associada, data, link, média e quantidade de avaliações. Permitir abrir, assistir por embed/modal quando autorizado, favoritar, avaliar de 1 a 5, compartilhar e consultar outras reactions da mesma música ou criador.

Não mostrar player se a plataforma não permitir embed.

### Cadastro e deduplicação

Reactions podem ser descobertas por coleta autorizada ou contribuição comunitária. Normalizar URL, identificar plataforma e usar URL canônica/ID externo para deduplicação.

Dados conceituais: ID interno, URL canônica, ID externo, plataforma, criador, título, thumbnail, data externa, origem, estado de validação e publicação.

Uma reaction pode se relacionar a uma ou mais músicas quando a associação estiver comprovada. Associação incerta fica pendente; não inferir apenas por similaridade textual.

### Ratings e ranking

Um usuário mantém uma avaliação ativa por conteúdo e pode alterá-la. A API calcula média e quantidade; o navegador nunca envia agregados oficiais.

O **Top 10 Reactions por música** deve usar média das avaliações comunitárias, exibir quantidade de votos e aplicar desempate determinístico. Não ordenar por pontos MaphraGrowthz nem por views externas.

Testar URL duplicada, associação pendente, notas 1–5, alteração de nota, conteúdo oculto, desempates e falha externa.

---

## 8. Technical Analyses, Remixes e Mashups

São categorias próprias, com rankings independentes.

### Technical Analyses

Permitir criar título, descrição, associação a uma música, referências e links; editar conteúdo próprio; consultar avaliações e compartilhar.

### Remixes

Registrar título, autor, URL canônica, plataforma, música(s), descrição e créditos. Preservar atribuição de autoria.

### Mashups

Permitir selecionar duas ou mais músicas do catálogo. O backend valida mínimo de associações e impede relações duplicadas.

### Rankings e dados

Cada conteúdo possui ID estável, tipo, autor, estado de publicação e relações explícitas com músicas. Ratings de 1 a 5 referenciam o ID do conteúdo.

Criar rankings separados: **Best Technical Analyses**, **Best Remixes** e **Best Mashups**. Mostrar média e quantidade de avaliações; não usar MaphraGrowthz como critério.

Testar criação, validação, associação, edição, avaliação, publicação e exclusão lógica.

---

## 9. Playlists

### Interface

Permitir criar playlist com título, descrição e visibilidade; adicionar músicas e outros conteúdos suportados; reordenar, remover, editar e compartilhar. Exibir autor, quantidade de itens e visibilidade.

Oferecer drag-and-drop e controles acessíveis alternativos. O usuário deve saber quem pode ver a playlist antes de salvar.

### Dados

**Playlist:** `id`, `user_id`, `title`, `description`, `visibility`, timestamps.

**PlaylistItem:** `id`, `playlist_id`, `target_type`, `target_id`, `position`, `added_at`.

A ordem deve ser atualizada atomicamente. Excluir playlist não exclui músicas/reactions originais.

Testar criação, inclusão, remoção, reordenação, persistência, visibilidade e exclusão sem cascata indevida.

---

## 10. MaphraGrowthz — pontuação explicável

### Objetivo e interface

MaphraGrowthz reconhece contribuições verificáveis da comunidade. Não é popularidade nem nome alternativo para karma.

A tela deve mostrar saldo, histórico, data, descrição da ação, pontos, estado de validação, regra aplicada e evidência/referência.

### Ledger

Modelo conceitual:

- `id`, `user_id`
- `rule_id`, `rule_version`
- `action_type`, `source_type`, `source_id`
- `points`, `status`
- `evidence_reference`
- `idempotency_key`
- `correlation_id`, `causation_id`
- `created_at`, `validated_at`, `validated_by`
- `reversal_of` (nullable)

Cada regra deve conter ID, nome, descrição, valor, versão, estado, elegibilidade, método de validação, evidência exigida e limites de frequência. O valor aplicado deve ficar registrado no lançamento para preservar o histórico quando a regra mudar.

Não inventar valores. Não conceder pontos porque o frontend informou que uma ação ocorreu. Não pontuar clique, intenção de compartilhamento ou play sem regra definida.

### Idempotência e reversão

Uma contribuição não pode pontuar duas vezes por duplo clique, retry, refresh, reprocessamento ou concorrência. Usar chave de idempotência estável.

Nunca apagar lançamento histórico. Corrigir por lançamento compensatório referenciando o original, com motivo e responsável.

O ledger deve responder: quem fez, o quê, quando, em qual conteúdo, qual regra, quantos pontos, qual evidência, quem validou e se houve reversão.

Testar duplicidade, retry, concorrência, regra versionada, crédito, rejeição, reversão, saldo reconciliado e tentativa de manipulação pelo cliente.

---

## 11. Referrals

### Interface

Exibir link pessoal, copiar, opções de compartilhamento, quantidade de convites, convidados qualificados e pontos reconhecidos, sem expor informações privadas dos convidados.

### Dados e regras

`Referral` relaciona `inviter_user_id`, `referred_user_id`, `referral_code`, origem, estado e timestamps.

Atribuição é confirmada no backend. Impedir autoindicação, múltiplos indicadores para a mesma conta, reatribuição oportunista, contas falsas e pontuação duplicada.

Qualquer percentual de recompensa deve ser calculado no backend sobre contribuições elegíveis e efetivamente reconhecidas do convidado. Não aplicar sobre ações inválidas, pontos revertidos ou atividades não elegíveis.

Testar criação do link, atribuição, autoindicação, duplicidade, cálculo, retry e reversão.

---

## 12. Challenges

### Vocal Challenge — Same Vocal

Exibir música, descrição, regras, referência, botão de participação, envio de link/mídia permitida, estado, participações e ratings. Preservar créditos e origem. Não permitir upload ou redistribuição sem autorização.

### AI Image Guessing Challenge

Exibir imagem, campo de resposta, envio e feedback. A imagem não deve revelar o título. A resposta correta fica exclusivamente no backend e não pode ser enviada junto com os dados públicos do desafio.

### Dados e testes

`Challenge`: tipo, título, descrição, estado, início/fim e criação.

`ChallengeSubmission`: challenge, user, referência/payload de resposta, estado, resultado, envio e validação.

Testar participação dentro/fora do período, resposta correta/incorreta, segredo não exposto, duplicidade conforme regra, desafio encerrado e autorização.

---

## 13. Blog

Os artigos são arquivos Markdown no diretório `blog`, com versões PT-BR/EN conforme a estrutura existente. A interface oferece listagem, busca, tags/categorias, leitura individual e compartilhamento.

Comentários, likes e ratings são dados de interação persistidos na base, relacionados a um identificador estável do artigo. Não gravar interação de usuário diretamente no arquivo Markdown.

Testar listagem, idioma, página individual, comentário, like/unlike, avaliação e persistência sem modificar o conteúdo editorial.

---

## 14. Gallery

A galeria deve ser organizada por álbuns, não por uma lista plana.

A página apresenta capa, título, descrição e quantidade. Dentro do álbum, apresentar grid, visualização ampliada e navegação entre itens.

Modelo conceitual:

- `GalleryAlbum(id, title, description, cover_reference, visibility, created_at)`
- `GalleryItem(id, album_id, media_reference, caption, position, created_at)`

Arquivos são referenciados por caminho/URL de mídia; não duplicar binários no SQLite sem justificativa.

Testar listagem, abertura, navegação, referência ausente, ordenação e visibilidade.

---

## 15. Forum

Seguir a documentação e API existentes, especialmente `docs/forum-api.md`. Não criar uma implementação paralela.

### Discussões e respostas

Usuários podem consultar categorias, listar, buscar, filtrar, ordenar, criar e editar suas próprias discussões. A criação solicita categoria, título e corpo, com limites visíveis.

Permitir respostas e respostas encadeadas respeitando a profundidade máxima definida pelo backend. Remoção lógica deve preservar a estrutura quando necessário.

### Votos

Permitir voto positivo, negativo e remoção do próprio voto. A API calcula agregados; nunca aceitar score/count enviado pelo navegador.

### Denúncia e moderação

Denúncia solicita motivo e detalhe opcional, é privada e não revela a fila a outros usuários. Moderadores autorizados podem consultar, ocultar, restaurar ou remover logicamente, registrando motivo e auditoria.

Testar autoria, permissões, profundidade, votos, alteração/remoção de voto, denúncia duplicada, conteúdo oculto, restauração, rate limit, XSS e URLs perigosas.

---

## 16. Timeline, amizades e bloqueios

Respeitar `server/social.ts` e as rotas descritas em `AGENTS.md`.

### Timeline

Post contém texto, anexo opcional (música/capa, arte ou momento) e visibilidade `public | friends | private`. A interface deve mostrar claramente a visibilidade antes da publicação.

### Amizades

Fluxo: pedido enviado → pendente → aceito ou recusado. Ao aceitar, amizade fica ativa para ambos. Exibir estados de pedido enviado/recebido e amizade confirmada.

### Bloqueios

Bloquear encerra amizade existente e esconde perfil/posts conforme regras do produto. Aplicar a regra em todas as rotas, não somente na timeline.

Testar cada visibilidade com contas diferentes, pedido, aceite, recusa, bloqueio, desbloqueio e acesso direto por URL. A lista de amigos respeita `profiles.friends_visibility`.

---

## 17. Integrações e descoberta de conteúdo externo

### Coleta

Consultar fontes públicas por APIs e mecanismos permitidos. Identificar novos conteúdos, normalizar metadados, deduplicar, criar/atualizar registros, registrar origem e resultado da sincronização.

Não contornar autenticação, limites ou privacidade de plataformas. Não remover conteúdo por ausência temporária em uma resposta.

### Dados

**ExternalContent:** plataforma, ID externo, URL canônica, título, descrição, thumbnail, publicação externa, primeira/última observação, canal de origem, estado de validação e última sincronização.

**SyncExecution:** plataforma, início/fim, estado, encontrados, criados, atualizados e erros.

Usar chave única de plataforma + identificador externo (ou URL canônica confiável). Registrar erros e permitir retry seguro.

### Testes

Novo conteúdo, conteúdo já existente, metadados alterados, API indisponível, rate limit, dados incompletos, retry, execução simultânea e deduplicação.

---

## 18. External Sharing e hashtag discovery

### Compartilhamento

Usar intents oficiais quando suportados. Para Instagram/TikTok, respeitar o comportamento atual descrito em `AGENTS.md`: copiar legenda quando não houver compartilhamento web direto e avisar o usuário.

Distinguir estados:

- Intent aberto.
- Texto copiado.
- Usuário declarou que compartilhou.
- Publicação externa enviada.
- Publicação verificada.
- Evidência rejeitada.

Não afirmar que foi publicado quando apenas abriu uma tela externa ou copiou texto.

### Hashtag

A busca deve reconhecer `MaphraSquad` e variações normalizadas explicitamente suportadas, consultando apenas conteúdo público acessível. Registrar origem e referência externa.

Testar intents, cópia, estado de evidência, verificação/rejeição, duplicidade, busca e privacidade.

---

## 19. MaphraLike

MaphraLike representa uma interação extraordinária da própria artista com conteúdo da comunidade, somente quando a autenticidade puder ser verificada. Não pressupor que a artista terá conta ou participará do site.

Registrar plataforma, URL/ID externo, data observada, conteúdo relacionado, método e estado de verificação e responsável pela confirmação.

O valor de 1.000 pontos mencionado como possibilidade deve permanecer inativo até existir regra oficial, versionada e validada. Alegação de usuário não é comprovação.

---

## 20. Busca universal

A busca deve localizar conteúdo público dos tipos: músicas, covers, reactions, análises, remixes, mashups, playlists públicas, posts públicos, artigos, discussões e conteúdos externos cadastrados.

Permitir filtros por tipo, música, criador e relevância quando os dados existirem. Resultados devem mostrar tipo, título, origem e contexto.

Respeitar privacidade em todas as consultas; conhecer ID ou URL não autoriza acesso.

Testar filtros, paginação, acentos, caracteres especiais, idiomas, conteúdo removido e acesso privado.

---

## 21. Perfil e similaridade musical

O perfil público pode exibir alias, país, avatar, biografia, ranking pessoal público, playlists públicas, conteúdos publicados e contribuições públicas, respeitando preferências.

A similaridade musical compara rankings pessoais de covers. Uma métrica de ranking (por exemplo Kendall tau ou Spearman) pode ser adotada após avaliar empates e catálogos incompletos.

Comparar somente rankings compatíveis/completos; nunca expor posições de ranking privado. A interface deve explicar que o resultado representa semelhança de preferência musical, não compatibilidade pessoal garantida.

Testar rankings idênticos, invertidos, parciais, catálogo alterado e ranking privado.

---

## 22. Contrato global de frontend

Toda tela com dados deve tratar:

- Loading.
- Success.
- Empty.
- Error.
- Unauthorized.
- Forbidden.
- Not found.
- Offline/indisponível, quando aplicável.

Toda ação deve fornecer feedback específico: salvando, salvo, publicando, publicado, avaliação atualizada, falha, sessão expirada ou ação não permitida.

Atualização otimista é permitida somente com rollback em falha. Após sucesso, utilizar o estado confirmado pela API.

### Responsividade e acessibilidade

- Funcionar em desktop e mobile.
- Não depender somente de hover.
- Oferecer alternativa acessível a drag-and-drop.
- Usar labels e controles navegáveis por teclado.
- Indicar foco e estado dos controles.
- Não depender exclusivamente de cor para comunicar estado.

### Identidade visual

Preservar o tema gótico monocromático como padrão, a fonte e os canais de cor descritos em `AGENTS.md`. Não introduzir âmbar/marrom ou nova identidade visual sem solicitação. Temas alternativos devem respeitar os canais existentes.

---

## 23. Contrato global de backend e persistência

Toda operação de escrita deve:

1. Validar método e payload.
2. Autenticar a sessão.
3. Autorizar a ação e o alvo.
4. Validar estado e regras de negócio.
5. Aplicar limites/rate limits.
6. Executar gravações relacionadas em transação.
7. Registrar evento/auditoria quando necessário.
8. Retornar estado persistido e identificador de correlação.

### Resposta de API

Manter o padrão já utilizado no projeto. Quando aplicável, resposta de sucesso pode seguir este formato conceitual:

```json
{
  "success": true,
  "data": { "id": "entity-id", "status": "saved" },
  "correlationId": "operation-id"
}
```

Erros devem ter códigos estáveis e mensagens seguras. Não retornar stack trace nem detalhes internos.

### Transações e migrações

Operações que envolvem múltiplos registros devem ser atômicas: reordenar ranking/playlist, publicar conteúdo com relações, registrar voto, lançar pontos, moderar conteúdo e confirmar referral.

Migrações devem ser seguras com dados existentes, idempotentes, compatíveis com inicializações concorrentes e sem exigir apagar banco. Considerar explicitamente concorrência de processos ao executar alterações de schema. Criar backup/recuperação quando aplicável.

### Exclusão e projeções

Preferir exclusão lógica quando houver histórico associado. Nunca apagar ledger/auditoria para corrigir estado.

Agregados (média, contagem, saldo, estatísticas) devem ser calculados no servidor. Se armazenados por desempenho, precisam ser reconciliáveis/reconstruíveis a partir dos registros de origem.

### Segurança

Aplicar autenticação, autorização, validação de entrada, limites de payload, rate limit, proteção SQL injection/XSS/CSRF conforme sessão, validação de URLs e controle de acesso a recursos privados. Renderizar conteúdo do usuário como texto, salvo sanitização explícita e segura.

---

## 24. Estratégia de testes

O agente deve primeiro verificar quais ferramentas já estão configuradas. Não afirmar que Playwright, runner ou linter existem sem conferir package scripts e CI. Se testes E2E ainda não estiverem configurados, propor sua introdução em mudança delimitada, sem inventar comandos.

### Unit tests

Regras isoladas: validação de payload, médias, pontuação, similaridade, normalização de URL, visibilidade, posições e idempotência.

### Integration tests

API + SQLite: CRUD, relações, autorização, transações, concorrência, migrações e persistência após reinicialização. Utilizar banco temporário isolado por teste/worker.

### Browser/E2E tests

Quando Playwright ou ferramenta equivalente estiver configurada: abrir página, autenticar, navegar, preencher, executar ação, aguardar resposta, recarregar e confirmar persistência. Testar permissões com duas contas. Um botão renderizado não comprova fluxo funcional.

### Testes negativos obrigatórios

- Sem autenticação.
- Sem permissão.
- ID inexistente.
- Payload inválido.
- Dados duplicados.
- Retry/duplo clique.
- Requisições concorrentes.
- Estado inválido.
- Conteúdo privado/removido.
- Falha de rede ou persistência.

### Regressão entre domínios

- Editar reaction não pode quebrar ranking.
- Excluir playlist não pode excluir conteúdo original.
- Reverter pontos não pode apagar auditoria.
- Bloquear usuário deve afetar todas as superfícies pertinentes.
- Alterar privacidade deve valer também em acesso direto à API.
- Atualizar catálogo não pode corromper rankings existentes.

---

## 25. Matriz de aceitação

| Módulo | Ação principal | Persistência/resultado | Prova mínima |
|---|---|---|---|
| Authentication | Entrar/sair | Sessão | válido, expirado, logout |
| Profile | Editar dados | User/Profile | validação e privacidade |
| Personal Ranking | Ordenar todos os covers | Ranking + itens | ordem após reload e conclusão |
| Catalog/Player | Consultar/reproduzir | Track/ListeningEvent | player e eventos válidos |
| Favorites | Favoritar/desfavoritar | Favorite | idempotência |
| Reactions | Avaliar reaction | Reaction/Rating | média, votos e dedupe |
| Analyses | Criar/avaliar | Content/Rating | publicação e ranking |
| Remixes | Cadastrar/avaliar | Content/Relations | créditos e ranking |
| Mashups | Associar faixas | Content/Relations | associações válidas |
| Playlists | Criar/ordenar | Playlist/Items | ordem e visibilidade |
| MaphraGrowthz | Consultar/conceder | Rules/Ledger | evidência, idempotência |
| Referral | Convidar | Referral | atribuição e antifraude |
| Challenges | Participar | Submission | período e validação |
| Blog | Comentar/curtir/avaliar | Interactions | persistência |
| Gallery | Navegar álbuns | Album/Items | navegação e mídia |
| Forum | Discutir/votar/denunciar | Topics/Replies/Votes | permissão e moderação |
| Timeline | Publicar | TimelinePost | visibilidade |
| Friendships | Solicitar/aceitar | Friendship | estados e autorização |
| Blocks | Bloquear | Block | ocultação consistente |
| Integrations | Coletar conteúdo | ExternalContent/Sync | deduplicação |
| External Sharing | Compartilhar | ExternalShare | não confundir intent com publicação |
| MaphraLike | Registrar interação verificada | Evidence | autenticidade |
| Search | Buscar | Resultados filtrados | filtros e privacidade |
| Similarity | Comparar gostos | Rankings | público, completo e comparável |

---

## 26. Definition of Done

Uma funcionalidade só está concluída quando:

1. Fluxo de usuário implementado.
2. Estados de interface cobertos.
3. API valida entrada, identidade e autorização.
4. Dados persistidos e recuperáveis.
5. Relacionamentos íntegros.
6. Escritas críticas transacionais.
7. Auditoria/eventos necessários registrados.
8. Duplicidade e concorrência tratadas.
9. Privacidade aplicada no backend.
10. Testes unitários e de integração relevantes passam.
11. E2E passa quando houver infraestrutura aplicável.
12. Recarregar a página preserva o estado confirmado.
13. Documentação atualizada.
14. Build, typecheck e CI aplicáveis passam.
15. Pendências e limitações são declaradas explicitamente.

Uma tela pronta não significa funcionalidade pronta. Um endpoint funcional não significa experiência concluída. Um teste isolado não prova a integração.

---

## 27. Procedimento obrigatório para o agente

Antes de implementar:

1. Ler `AGENTS.md`.
2. Ler documentação relacionada, especialmente especificações do módulo.
3. Inspecionar frontend, API, schema SQLite, scripts e testes.
4. Mapear o que já existe e o que está incompleto.
5. Identificar banco responsável por cada dado.
6. Mapear rotas, componentes, IDs e relações.
7. Planejar migração compatível e testes.
8. Apresentar lacunas e conflitos entre implementação atual e esta especificação.

Durante a implementação:

- Seguir os padrões de código de `AGENTS.md`.
- Frontend permanece compatível com a estrutura atual (ES5/IIFE) salvo migração aprovada.
- API permanece TypeScript strict e ESM.
- Não editar arquivos gerados manualmente.
- Não versionar `dist/` nem bancos de dados.
- Não duplicar entidades/rotas.
- Não confiar em valores do navegador.
- Não remover histórico.
- Não inventar pontos.
- Não presumir sucesso de integração externa.
- Não alterar a identidade visual sem necessidade.

Ao concluir:

1. Executar `npm run build`.
2. Executar `npm run build:api`.
3. Executar a suíte configurada no projeto e os testes específicos.
4. Executar smoke test aplicável (`npm start` e `/api/stats`, conforme ambiente).
5. Inspecionar logs e persistência.
6. Confirmar migrações e compatibilidade.
7. Atualizar documentação.
8. Informar arquivos alterados, testes executados, resultados reais e pendências.

## Regra final

O objetivo não é apenas criar páginas. É construir um sistema comunitário no qual cada ação tenha significado, cada conteúdo tenha identidade, cada relação seja rastreável, cada contribuição seja verificável e cada dado possa ser recuperado e interpretado.

**Every interaction must have a clear user outcome, a validated backend operation, a persistent data result, and a testable contract.**
