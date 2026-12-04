# xMaphraSquad Explained — MAPHRA SQUAD

**Documento de produto e justificativa funcional**  
**Repositório:** `suissa/maphrasquad-fan.club`  
**Runtime:** Node.js 24  
**Última revisão:** 2026-12-04  
**Escopo:** explicar por que cada funcionalidade existe, qual contribuição pode gerar para a carreira da MAPHRA, como medir seu resultado e como auditar seu funcionamento.

---

## 1. Propósito do MAPHRA SQUAD

MAPHRA SQUAD é uma plataforma independente, orientada pela comunidade, cuja missão é **ampliar a descoberta, a divulgação e o alcance da música da MAPHRA**.

A plataforma não é um canal de atendimento, uma rede de relacionamento direto com a artista ou um produto que dependa da participação da banda. A MAPHRA não precisa criar conta, publicar, responder, moderar, enviar conteúdo ou operar qualquer funcionalidade para que o sistema cumpra sua missão.

A banda continua publicando normalmente em seus canais. O MAPHRA SQUAD organiza o conteúdo público que já existe, reúne as manifestações da comunidade, facilita a descoberta de reactions e outras criações, incentiva divulgação voluntária e mede as contribuições que podem ajudar novas pessoas a encontrar a música.

A participação eventual da artista — por exemplo, curtir uma publicação de fã — é um acontecimento extraordinário e bem-vindo, não uma dependência operacional nem uma meta que condicione o sucesso do produto.

### 1.1 Missão

> Ajudar a música da MAPHRA a chegar cada vez mais longe, conectando fãs, criadores e conteúdos que ampliem sua descoberta e divulgação.

### 1.2 O que significa gerar valor para a carreira da MAPHRA

O benefício esperado não se limita a visualizações. A plataforma busca construir ativos de descoberta que permaneçam úteis ao longo do tempo:

- Mais pessoas expostas à música e à identidade artística da MAPHRA.
- Mais criadores independentes produzindo reactions, covers, análises e outras manifestações.
- Mais conteúdos públicos e pesquisáveis que apresentem a artista a novos ouvintes.
- Mais compartilhamentos voluntários e menções orgânicas em diferentes comunidades.
- Um arquivo organizado da repercussão de cada música.
- Uma comunidade mobilizada para apoiar a descoberta de lançamentos futuros, especialmente músicas autorais.
- Dados que ajudem a entender quais músicas, conteúdos, criadores e iniciativas despertam interesse.

A plataforma não deve prometer que uma ação individual causará crescimento comercial. Deve registrar contribuições e medir sinais observáveis, distinguindo correlação de causalidade comprovada.

---

## 2. Princípios obrigatórios de produto

Toda funcionalidade, regra de pontuação, integração ou automação deve cumprir estes princípios.

### 2.1 Justificativa de existência

Cada funcionalidade deve explicar:

1. Qual necessidade de descoberta, divulgação, organização ou mobilização ela atende?
2. Como pode contribuir para a carreira da MAPHRA?
3. Qual resultado observável deve produzir?
4. Como esse resultado será medido?
5. Quais eventos, dados e evidências demonstram que funcionou?
6. Quais riscos de abuso, erro, atribuição indevida ou dependência externa existem?

Se não houver uma resposta clara, a funcionalidade não deve ser priorizada.

### 2.2 Rastreabilidade e auditabilidade

Eventos importantes devem registrar, conforme aplicável:

- Identificador único do evento.
- Usuário ou serviço responsável.
- Tipo de ação.
- Conteúdo, música, reaction ou entidade relacionada.
- Origem e plataforma de origem.
- Data e hora.
- Regra aplicada e sua versão.
- Resultado produzido.
- Método e estado da validação.
- Evidência ou referência verificável.
- Motivo de rejeição, correção ou reversão.

Não se deve criar evidência retroativa nem apresentar estimativas como fatos confirmados.

### 2.3 Separação entre atividade, contribuição e resultado

São coisas diferentes:

- **Atividade:** alguém clicou, publicou, avaliou ou compartilhou.
- **Contribuição:** a ação cumpriu critérios e ajudou a organizar, divulgar ou tornar algo descobrível.
- **Resultado observado:** houve visualizações, visitas, novos conteúdos, novos membros ou outras respostas mensuráveis.
- **Impacto incremental:** parcela do resultado que pode ser atribuída à ação ou campanha com evidência suficiente.

Uma visualização não prova, isoladamente, que o MAPHRA SQUAD causou a descoberta. Um clique em compartilhar não prova que houve publicação externa. Uma reaction cadastrada não prova que o criador ganhou audiência. As métricas devem preservar essas distinções.

### 2.4 Participação independente da banda

O sistema deve operar com automações, fontes públicas permitidas e contribuições da comunidade. Nenhuma funcionalidade central pode depender de login ou participação da MAPHRA.

### 2.5 Respeito às plataformas e aos criadores

O catálogo deve priorizar links, embeds e metadados permitidos. Não deve copiar, baixar ou republicar mídia protegida sem autorização. Integrações externas devem respeitar APIs, permissões, limites e termos de cada serviço.

---

## 3. Modelo funcional: como a plataforma amplifica

O ciclo principal é:

1. A MAPHRA publica uma novidade em seus canais.
2. O coletor identifica e registra o conteúdo, quando a integração e as permissões permitirem.
3. O conteúdo aparece centralizado no MAPHRA SQUAD com sua origem identificada.
4. Os membros descobrem a novidade e podem divulgá-la voluntariamente.
5. Criadores publicam reactions, covers, análises e outros conteúdos em suas próprias plataformas.
6. A comunidade encontra, cadastra, organiza e avalia essas manifestações.
7. Rankings, compilações, hashtags e busca tornam os conteúdos mais fáceis de encontrar.
8. O MaphraGrowthz reconhece contribuições elegíveis e verificadas.
9. Métricas mostram a atividade e os resultados observados.
10. O acervo e a comunidade ficam mais preparados para os próximos lançamentos.

A plataforma é uma infraestrutura de descoberta e amplificação. Não é necessário que a banda opere esse ciclo.

---

## 4. Inventário de funcionalidades e sua justificativa

Os estados abaixo descrevem a situação identificável no repositório e nas decisões de produto até a data deste documento:

- **Implementado:** há código, rota, interface ou teste correspondente.
- **Parcial:** existe uma parte funcional, mas há limitações ou etapas pendentes.
- **Planejado:** foi definido como objetivo, mas não há implementação completa confirmada.
- **Dependente de integração:** exige API, permissão ou mecanismo externo ainda não comprovado.

### 4.1 Catálogo de músicas e covers da MAPHRA

**Issue rastreável:** [#23](https://github.com/suissa/maphrasquad-fan.club/issues/23)

**Estado:** implementado.

O catálogo organiza as músicas/covers que servem de referência para as reactions, páginas de música, avaliações e rankings.

**Por que existe:** a música é a unidade central de descoberta. Organizar tudo por música permite que alguém que encontrou uma reaction chegue ao cover correspondente e conheça outras manifestações daquela mesma interpretação.

**Ganho esperado para a carreira:** facilitar a descoberta do repertório, contextualizar a interpretação vocal da MAPHRA e manter um acervo navegável que também possa receber os futuros lançamentos autorais.

**Como medir:** visitas por música, abertura de reactions, plays externos/internos quando verificáveis, compartilhamentos registrados, quantidade de conteúdos associados e retorno dos visitantes.

**Auditoria:** ID estável da música, URL de referência, metadados, origem da coleta, data da última atualização e associação dos conteúdos.

### 4.2 Catálogo de reactions do YouTube

**Issue rastreável:** [#24](https://github.com/suissa/maphrasquad-fan.club/issues/24)

**Estado:** implementado para o conjunto de dados coletado; atualização e cobertura dependem dos scripts e das fontes disponíveis.

O projeto coleta e organiza vídeos de reação encontrados no YouTube, incluindo informações como URL, canal, visualizações, data e embed, conforme os dados disponíveis.

**Por que existe:** reactions são prova pública de que a música está sendo descoberta e interpretada por outras pessoas. Reunir esses vídeos reduz a dispersão e cria um caminho para que novos ouvintes encontrem a MAPHRA por meio de criadores que já acompanham.

**Ganho esperado:** ampliar os caminhos de descoberta, reconhecer criadores que dedicaram conteúdo à música e formar um arquivo da repercussão de cada cover.

**Como medir:** reactions únicas por música, número de canais distintos, crescimento de novas reactions, visualizações observadas na origem, acessos às páginas de reaction e compartilhamentos internos.

**Auditoria:** ID/URL canônica, plataforma, canal/criador, música associada, data de publicação, data de coleta, origem dos metadados e histórico de atualização.

Visualizações externas devem ser identificadas como dados fornecidos pela plataforma ou pelo mecanismo de consulta, com horário de coleta. Não devem ser confundidas com visualizações geradas pelo MAPHRA SQUAD.

### 4.3 Filtro de reactions compilations

**Issue rastreável:** [#24](https://github.com/suissa/maphrasquad-fan.club/issues/24)

**Estado:** definido na conversa; implementação deve ser verificada antes de ser considerada concluída.

A página de compilações deve listar vídeos do canal indicado pelo projeto e aceitar somente títulos que sigam o padrão:

`MAPHRA's "{music} ({band} Vocal Cover)"`

**Por que existe:** compilações reúnem várias manifestações em um formato de consumo fácil e podem apresentar a voz e o repertório da MAPHRA a pessoas que ainda não conhecem a artista.

**Ganho esperado:** criar uma peça de descoberta compartilhável, facilitar a navegação entre músicas e aumentar as oportunidades de exposição do trabalho.

**Como medir:** compilações catalogadas, acessos, cliques para o YouTube, compartilhamentos e consumo observado na plataforma de origem quando disponível.

**Auditoria:** URL/ID do vídeo, título original, regra de correspondência aplicada, música e banda extraídas, data da coleta e motivo de inclusão ou exclusão.

O filtro não deve aceitar vídeos apenas por conterem a palavra MAPHRA; o padrão completo precisa ser validado para reduzir falsos positivos.

### 4.4 Avaliação de reactions pela comunidade

**Issue rastreável:** [#25](https://github.com/suissa/maphrasquad-fan.club/issues/25)

**Estado:** implementado no sistema de descoberta de reactions; critérios e regras devem ser respeitados.

Membros podem avaliar reactions em escala de 1 a 5 estrelas, com uma avaliação ativa por usuário e reaction. O sistema registra alterações e impede autorreferência.

**Por que existe:** a comunidade ajuda a identificar reactions que merecem ser descobertas por mais pessoas. A avaliação é um sinal editorial comunitário, não uma medida absoluta da qualidade do criador.

**Ganho esperado:** destacar manifestações que despertam interesse, orientar novos visitantes e alimentar rankings por música.

**Como medir:** quantidade de avaliadores únicos, distribuição de notas, média, avaliações recentes e taxa de participação.

**Auditoria:** avaliador, reaction, nota, data, histórico de alterações, regra de elegibilidade e detecção de autorreferência ou abuso.

Médias devem sempre ser acompanhadas do tamanho da amostra. Uma reaction com uma nota não deve ser tratada como equivalente a outra avaliada por dezenas de pessoas.

### 4.5 Ranking dos dez melhores criadores por música

**Issue rastreável:** [#25](https://github.com/suissa/maphrasquad-fan.club/issues/25)

**Estado:** especificado na conversa; a implementação deve ser verificada antes de ser considerada concluída.

Cada música possui seu próprio ranking, limitado aos dez criadores com melhor média de avaliação nas reactions associadas àquela música. Não é um ranking global por quantidade total de vídeos.

**Por que existe:** mostrar quais criadores produziram reactions mais bem avaliadas para cada música, incentivando a descoberta de novos canais e o reconhecimento de criadores.

**Ganho esperado:** dar visibilidade aos criadores que ajudam a apresentar cada música a novas audiências, além de orientar visitantes sobre quais reactions explorar.

**Como medir:** criadores únicos por música, quantidade de avaliações válidas, estabilidade do ranking, cliques para os canais e reactions e novos conteúdos associados à música.

**Auditoria:** música, criador, reactions incluídas, notas válidas, quantidade de avaliadores, média calculada, período e versão da regra de ordenação.

O ranking deve ter proteção contra manipulação, critérios mínimos de amostra e tratamento de empates. Não deve confundir maior média com maior alcance. São dimensões diferentes.

### 4.6 Hashtags universais

**Issue rastreável:** [#30](https://github.com/suissa/maphrasquad-fan.club/issues/30)

**Estado:** definido na conversa; implementação deve ser conferida em posts, galeria e blog.

Hashtags devem poder ser utilizadas em qualquer tipo de post de usuário, nas fotos da galeria e nos artigos do blog. A busca no topo deve evoluir para busca universal, incluindo as reactions já pesquisáveis.

**Por que existe:** a hashtag conecta conteúdos que nasceram em lugares e formatos diferentes. Ela cria um índice temático para que pessoas encontrem manifestações relacionadas à MAPHRA sem conhecer previamente a página ou o autor.

**Ganho esperado:** ampliar a descoberta interna, organizar campanhas e facilitar que conteúdos produzidos por fãs sejam encontrados e compartilhados.

**Como medir:** uso de hashtags, buscas, resultados abertos, cliques em conteúdos, termos que geram descoberta e conteúdos novos associados a cada tag.

**Auditoria:** texto original, hashtags normalizadas, entidade de origem, autor, data, versão do parser e histórico de edição.

A hashtag `#MaphraSquad` tem relevância especial porque já é utilizada organicamente por fãs em comentários de reactions. A plataforma deve aproveitar essa identidade existente, sem presumir que toda ocorrência externa possa ser capturada automaticamente.

### 4.7 Busca universal

**Issue rastreável:** [#30](https://github.com/suissa/maphrasquad-fan.club/issues/30)

**Estado:** planejado/implementação em evolução conforme a conversa recente.

A busca deve unificar reactions, publicações, galeria e blog, com resultados identificando claramente o tipo de conteúdo e sua origem.

**Por que existe:** descoberta não deve depender de saber em qual seção um conteúdo foi publicado. Uma pessoa deve conseguir encontrar uma reaction, uma imagem, um artigo ou um post usando o mesmo ponto de entrada.

**Ganho esperado:** reduzir a distância entre interesse e descoberta, aumentar o consumo de conteúdos existentes e prolongar a vida útil de publicações antigas.

**Como medir:** consultas, taxa de clique, buscas sem resultado, tempo até encontrar conteúdo, páginas visitadas após uma busca e buscas que levam a uma música.

**Auditoria:** termo consultado (com política de privacidade), filtros, tipos de resultado, IDs exibidos e clique resultante. Não registrar dados sensíveis desnecessários.

### 4.8 Blog editorial

**Issue rastreável:** [#26](https://github.com/suissa/maphrasquad-fan.club/issues/26)

**Estado:** estrutura de artigos Markdown e apresentação do blog identificadas no repositório; criação e interações devem ser avaliadas separadamente.

O blog permite publicar textos editoriais sobre a MAPHRA, música, interpretações, referências, reactions e temas que ajudem a contextualizar a artista.

**Por que existe:** nem toda descoberta acontece por vídeo. Textos bem organizados podem responder dúvidas, contextualizar uma música e continuar sendo encontrados por busca muito tempo depois da publicação.

**Ganho esperado:** criar conteúdo durável e indexável que apresente a MAPHRA a novos públicos, além de dar contexto às músicas e à comunidade.

**Como medir:** artigos publicados, visitas, origem do tráfego, tempo de leitura quando disponível, compartilhamentos, buscas orgânicas e cliques para músicas/reactions.

**Auditoria:** slug, idioma, autor, data de publicação e atualização, hashtags, status editorial e eventos de interação.

### 4.9 Publicações dos membros e timeline

**Issue rastreável:** [#27](https://github.com/suissa/maphrasquad-fan.club/issues/27)

**Estado:** implementado na API social e no front correspondente.

Membros podem publicar textos e anexos associados a músicas, capas, artes ou momentos, com visibilidade pública, amigos ou privada. A timeline reúne conteúdos próprios, públicos e de amizades aceitas conforme as permissões.

**Por que existe:** fãs e criadores precisam de um espaço para compartilhar descobertas, comentários, artes e conteúdos que ajudem outras pessoas a conhecer a música.

**Ganho esperado:** aumentar a produção de conteúdo derivado, criar caminhos de descoberta entre membros e gerar materiais compartilháveis que levem pessoas às músicas e reactions.

**Como medir:** posts públicos, posts associados a músicas, interações válidas, compartilhamentos externos declarados, visitas originadas por posts e novos conteúdos decorrentes.

**Auditoria:** autor, conteúdo, anexos, música associada, visibilidade, data, edições e exclusões conforme política de retenção.

A timeline é um meio para amplificação, não o objetivo final da plataforma. Recursos sociais que não gerem descoberta ou contribuição útil devem ser avaliados criticamente.

### 4.10 Galeria de fotos e álbuns

**Issue rastreável:** [#28](https://github.com/suissa/maphrasquad-fan.club/issues/28)

**Estado:** galeria e gerenciamento de imagens identificados no projeto; hashtags universais na galeria foram solicitadas e precisam ser verificadas.

A galeria organiza imagens e álbuns enviados pela comunidade.

**Por que existe:** imagens de shows, artes, registros e criações dos fãs podem ser descobertas e compartilhadas, fortalecendo a presença visual da MAPHRA.

**Ganho esperado:** formar um acervo visual pesquisável e fornecer peças de divulgação que possam circular fora da plataforma.

**Como medir:** imagens e álbuns publicados, visualizações, downloads/compartilhamentos quando permitidos, hashtags mais usadas e acessos que levam a páginas de música.

**Auditoria:** autor, arquivo, hash do arquivo, álbum, legenda, hashtags, data, status de moderação e histórico de remoção.

### 4.11 Perfis públicos dos membros

**Issue rastreável:** [#27](https://github.com/suissa/maphrasquad-fan.club/issues/27)

**Estado:** implementado.

Os perfis podem apresentar identidade pública, alias, biografia, país, preferências de privacidade, ranking de músicas, artes e momentos associados aos covers.

**Por que existe:** dar autoria e contexto às contribuições. Um visitante pode reconhecer quem criou uma publicação, encontrou uma reaction ou mantém um acervo útil.

**Ganho esperado:** incentivar autoria, permitir que criadores sejam descobertos e conectar conteúdos a pessoas reais da comunidade.

**Como medir:** perfis públicos visitados, conteúdos abertos a partir do perfil, contribuições por membro e cliques externos em conteúdos autorais.

**Auditoria:** alterações de perfil, alias, preferências de visibilidade e autoria dos conteúdos. Dados privados não devem ser expostos em páginas públicas.

### 4.12 Comentários e corações em músicas e reactions

**Issue rastreável:** [#29](https://github.com/suissa/maphrasquad-fan.club/issues/29)

**Estado:** implementado conforme a especificação social do repositório.

Visitantes podem comentar e deixar corações em músicas e reactions. A identidade pode ser um apelido local ou uma conta autenticada. Há limites de frequência, filtros e moderação.

**Por que existe:** permitir que uma pessoa reaja a uma música ou reaction e encontre sinais de interesse de outros ouvintes.

**Ganho esperado:** criar contexto e prova social para novos visitantes, além de estimular conversas sobre as interpretações e os criadores.

**Como medir:** comentários válidos, autores únicos, corações únicos, visitas subsequentes e cliques para a música ou reaction.

**Auditoria:** alvo, autor/identidade, data, moderação, estado de remoção e chave de unicidade das interações.

Comentários e corações não devem ser tratados automaticamente como alcance externo. São sinais de participação dentro do site.

### 4.13 Fórum da comunidade

**Issues rastreáveis:** página pública [#4](https://github.com/suissa/maphrasquad-fan.club/issues/4), modelo/API [#5](https://github.com/suissa/maphrasquad-fan.club/issues/5), respostas/votos [#6](https://github.com/suissa/maphrasquad-fan.club/issues/6), feed/busca/ordenação [#7](https://github.com/suissa/maphrasquad-fan.club/issues/7), moderação e proteção contra abuso [#8](https://github.com/suissa/maphrasquad-fan.club/issues/8)

**Estado:** API e estrutura de fórum identificadas no projeto.

O fórum oferece categorias, tópicos, respostas, pesquisa, ordenação e moderação.

**Por que existe:** permitir discussões mais organizadas e duráveis sobre músicas, reactions, referências e iniciativas de divulgação, sem depender de conversas efêmeras em redes sociais.

**Ganho esperado:** transformar conversas em conhecimento pesquisável e manter discussões úteis acessíveis a novos ouvintes.

**Como medir:** tópicos relevantes, respostas, participantes únicos, visitas recorrentes, conteúdos que geram descoberta e tópicos associados a músicas.

**Auditoria:** autor, categoria, tópico, resposta, data, edição, moderação e visibilidade.

Discussões sem relação com descoberta, divulgação ou cultura musical da comunidade não devem receber prioridade nem recompensas automáticas.

### 4.14 Favoritos de vídeos

**Issue rastreável:** [#29](https://github.com/suissa/maphrasquad-fan.club/issues/29)

**Estado:** implementado no mecanismo de favoritos do projeto.

O visitante pode indicar sua reaction/vídeo favorito. O sistema registra a escolha e permite que o usuário troque seu favorito, evitando contagens negativas.

**Por que existe:** registrar preferência explícita e ajudar a entender quais reactions chamam atenção da audiência.

**Ganho esperado:** identificar conteúdos que merecem destaque editorial e facilitar que visitantes encontrem reactions preferidas.

**Como medir:** favoritos únicos por vídeo, mudanças de preferência e relação entre favoritos, avaliações e acessos.

**Auditoria:** usuário/visitante, vídeo, data, preferência anterior e nova preferência.

Favorito não equivale a avaliação técnica nem deve ser confundido com visualização.

### 4.15 Sistema de MaphraGrowthz / MaphraGrowth

**Issue rastreável:** [#17](https://github.com/suissa/maphrasquad-fan.club/issues/17)

**Estado:** implementado em sua base de regras, claims, ledger, auditoria, reações e testes; algumas categorias dependem de integrações ou ativação adicional.

O MaphraGrowthz reconhece contribuições elegíveis. Não é um placar de popularidade nem uma compra de divulgação.

**Por que existe:** tornar visível e reconhecível o trabalho que ajuda a descobrir, organizar, contextualizar e divulgar a música da MAPHRA.

**Ganho esperado:** incentivar ações úteis e recorrentes, construir memória de contribuição e manter a comunidade mobilizada para os lançamentos futuros.

**Mecanismo:** uma ação é identificada, validada conforme sua regra, creditada no ledger e exibida no histórico do membro. O saldo é derivado do ledger, não de um contador independente.

**Auditoria obrigatória por crédito:** usuário, ação, origem, conteúdo, valor aplicado, fotografia da regra, data, método de validação, responsável, evidência e chave de idempotência.

O documento técnico canônico de regras e rotas é documentação técnica do sistema de pontuação e auditoria. Este documento explica a justificativa de produto; alterações técnicas detalhadas devem manter os dois documentos coerentes.

#### Regras de pontos já documentadas

Os valores a seguir são propostas/regras documentadas no sistema e não significam que todas as origens estejam ativas em produção:

| Ação | Pontos documentados | Benefício pretendido |
|---|---:|---|
| Reprodução musical válida | +10 | Reconhecer escuta legítima; gerar familiaridade com o repertório |
| Curtir música | +2 | Registrar preferência |
| Favoritar música | +3 | Registrar intenção de revisitar |
| Criar playlist pública válida | +5 | Organizar caminhos de descoberta |
| Publicação original aprovada | +10 | Incentivar conteúdo de fã |
| Review/análise aprovada | +10 | Criar contexto pesquisável |
| Cadastrar conteúdo externo válido | +8 | Trazer manifestações públicas para o acervo |
| Descobrir reaction inédita aprovada | +10 | Expandir o catálogo de reactions |
| Reaction descoberta atingir 5 avaliações positivas | +5 | Reconhecer descoberta que despertou interesse |
| Reaction descoberta atingir 10 avaliações positivas | +10 | Reconhecer interesse adicional |
| Reaction selecionada como destaque | +20 | Reconhecer curadoria editorial |
| Curtida interna recebida | +1 proposto | Incentivar interação válida |
| Avaliação interna recebida | +1 proposto | Incentivar feedback |
| Publicar imagem válida no Visual Challenge | +10 | Criar conteúdo visual inspirado na música |
| Indicação válida de novo membro | +100 | Expandir a comunidade |
| Comentar artigo | +1 | Incentivar discussão editorial |
| Curtir artigo | +1 | Registrar interesse editorial |
| Avaliar artigo | +1 | Produzir sinal editorial |
| Compartilhar artigo com prova aprovada | +5 | Reconhecer divulgação externa comprovada |

Valores de salvamento/compartilhamento de playlist, comentários externos com hashtag, Vocal Challenge, acertos em desafios, destaques e outras propostas permanecem a definir ou desativados até aprovação explícita e validação técnica.

**Regra crítica:** nenhum ponto pode ser concedido apenas porque o navegador informou que uma ação aconteceu. Eventos externos exigem integração autorizada ou prova analisável. Regras sem evidência confiável não devem ser ativadas.

### 4.16 Auditoria individual do MaphraGrowthz

**Issue rastreável:** [#17](https://github.com/suissa/maphrasquad-fan.club/issues/17)

**Estado:** implementado na especificação técnica e rotas do MaphraGrowthz; conferir a experiência final no perfil.

Cada ponto precisa ter uma explicação legível: qual ação gerou o crédito, quando aconteceu, quantos pontos foram concedidos e como foi validada.

**Por que existe:** confiança. O usuário deve entender sua pontuação, e a equipe deve conseguir investigar erro, abuso ou divergência sem depender de memória ou interpretação informal.

**Ganho esperado:** preservar credibilidade do sistema de reconhecimento e permitir identificar quais tipos de contribuição mobilizam a comunidade.

**Como medir:** créditos com evidência completa, solicitações pendentes, rejeições, duplicidades bloqueadas, reversões e tempo de revisão.

**Auditoria:** ledger append-only, eventos de auditoria, valor da regra no momento do crédito, responsável e referência de evidência. Correções devem usar lançamentos compensatórios, nunca apagar silenciosamente o original.

### 4.17 Indicações e convites

**Issue rastreável:** [#34](https://github.com/suissa/maphrasquad-fan.club/issues/34)

**Estado:** regras e estrutura documentadas; ativação e validação de ponta a ponta devem ser confirmadas.

Um membro pode convidar outra pessoa por link/código. A atribuição deve ser única e não pode ser trocada livremente após o cadastro.

**Por que existe:** transformar a comunidade em uma rede de descoberta e trazer pessoas que ainda não conhecem a plataforma nem o acervo.

**Ganho esperado:** aumentar a base de participantes que podem descobrir e divulgar a música.

**Como medir:** convites enviados, cadastros atribuídos, convidados ativos, retenção e contribuições dos novos membros.

**Auditoria:** indicador, convidado, código, data, origem, estado de validação e prevenção de autorreferência/duplicidade.

A proposta documentada de +100 por cadastro válido e 5% do MaphraGrowthz elegível do convidado direto deve permanecer sujeita a aprovação, limites e controles antifraude. Não há recompensa em cadeia multinível.

### 4.18 Desafios de criação: Visual Challenge e Vocal Challenge

**Issue rastreável:** [#33](https://github.com/suissa/maphrasquad-fan.club/issues/33)

**Estado:** planejado/documentado; valores e critérios ainda precisam ser fechados para cada modalidade.

- **Visual Challenge:** criar imagem que represente a emoção, narrativa ou atmosfera de uma música, sem revelar o título ou a resposta. Outros membros tentam identificar a música.
- **Vocal Challenge:** publicar uma interpretação vocal de um trecho associado à música de referência.

**Por que existe:** estimular criações originais que traduzam a música em outras linguagens e ofereçam novas formas de descoberta.

**Ganho esperado:** gerar conteúdo compartilhável, apresentar a identidade musical da MAPHRA por interpretações da comunidade e criar campanhas recorrentes.

**Como medir:** submissões válidas, participantes únicos, avaliações, palpites, compartilhamentos e visitas à música associada.

**Auditoria:** desafio, versão das regras, música de referência, submissão, autor, data, moderação, avaliações e resultado. A resposta secreta do desafio visual não pode vazar para avaliadores antes do encerramento.

### 4.19 Métricas e analytics do site

**Issue rastreável:** [#31](https://github.com/suissa/maphrasquad-fan.club/issues/31)

**Estado:** implementado parcialmente por eventos, preferências, estatísticas administrativas e coleta de métricas de visualização.

O sistema registra eventos como pageview, busca, reprodução e interações, além de preferências e estatísticas agregadas.

**Por que existe:** sem medição, não é possível saber se a plataforma está ajudando a descobrir a música ou apenas gerando atividade interna.

**Ganho esperado:** orientar prioridades por evidências, descobrir conteúdos que geram interesse e identificar pontos de abandono.

**Como medir:** visitantes únicos aproximados, páginas visitadas, buscas, plays, favoritos, cliques em links externos, origem de tráfego quando disponível e recorrência.

**Auditoria:** evento, timestamp, identificador de visitante/conta quando aplicável, página, alvo e metadados mínimos. Retenção e privacidade devem ser respeitadas.

### 4.20 Atualização de visualizações das reactions

**Issue rastreável:** [#36](https://github.com/suissa/maphrasquad-fan.club/issues/36)

**Estado:** implementado no front com Invidious e fallback; sujeito à disponibilidade das instâncias e da origem.

O navegador atualiza contagens de visualizações para reduzir a defasagem dos dados congelados no build.

**Por que existe:** mostrar contexto recente sobre a repercussão pública de uma reaction.

**Ganho esperado:** ajudar a identificar conteúdos que já alcançaram público e oferecer informação atualizada para exploração editorial.

**Como medir:** taxa de atualização bem-sucedida, idade do dado, falhas por origem e diferença entre snapshots.

**Auditoria:** vídeo, origem consultada, timestamp, valor retornado, cache e fallback utilizado.

Visualizações são métricas de alcance, não pontos de MaphraGrowthz. Não se deve assumir que a contagem é exata ou em tempo real quando a fonte não garante isso.

### 4.21 Conteúdo oficial centralizado: Instagram, YouTube e TikTok

**Issue rastreável:** [#32](https://github.com/suissa/maphrasquad-fan.club/issues/32)

**Estado:** planejado; depende de integração autorizada, configuração de contas/fontes e validação das APIs.

O sistema deve monitorar diariamente os canais oficiais definidos pela MAPHRA e centralizar as novidades em um hub. O objetivo é entregar à comunidade, em um único lugar, conteúdos que a banda já publicou em seus próprios canais.

Tipos de conteúdo a considerar, conforme as permissões de cada API:

- YouTube: vídeos, Shorts e metadados públicos.
- Instagram: posts e Reels disponíveis pelas permissões aplicáveis; Stories exigem tratamento especial e podem não estar disponíveis para coleta posterior.
- TikTok: vídeos e metadados disponibilizados pelas integrações autorizadas.

**Por que existe:** os fãs não precisam acompanhar três redes separadamente nem depender de o algoritmo de cada rede mostrar todas as novidades.

**Ganho esperado:** reduzir o tempo entre a publicação oficial e a descoberta pela comunidade, facilitar a divulgação das novidades e concentrar os pontos de entrada para o conteúdo da banda.

**Como medir:** fontes monitoradas, verificações realizadas, conteúdos novos identificados, atraso entre publicação e coleta, duplicidades evitadas, falhas de integração, aberturas e cliques para a publicação original.

**Auditoria:** fonte/canal, identificador externo, URL canônica, data de publicação, data de coleta, método de acesso, permissões/escopo, hash dos metadados relevantes, resultado da verificação e histórico de atualização.

O coletor não deve fazer scraping que viole termos, contornar autenticação ou prometer cobertura de formatos não disponibilizados pelas APIs. A verificação diária é a frequência de produto pretendida; a implementação precisa registrar se cada execução realmente ocorreu.

### 4.22 MAPHRA LIKE

**Issue rastreável:** [#35](https://github.com/suissa/maphrasquad-fan.club/issues/35)

**Estado:** ideia definida na conversa; ainda não é uma regra ativa confirmada no sistema.

Uma interação positiva verificada da conta oficial da MAPHRA em uma contribuição da comunidade pode gerar um reconhecimento excepcional chamado **MAPHRA LIKE**. Foi sugerida uma recompensa de +1.000 MaphraGrowthz.

**Por que existe:** reconhecer simbolicamente um acontecimento raro e significativo para a comunidade: a artista encontrou e interagiu espontaneamente com uma contribuição de fã.

**Ganho esperado:** valor cultural e motivacional para os membros, reforçando o sentido de contribuição sem exigir presença da banda.

**Como medir:** quantidade de eventos oficiais verificados, contribuições reconhecidas e histórico de interações.

**Auditoria obrigatória:** publicação de origem, plataforma, conta oficial verificada, tipo de interação, identificador externo, data, método de comprovação, evidência, usuário beneficiado, regra e crédito único.

Os +1.000 pontos são uma proposta, não um crédito automático já implementado. O evento só pode gerar pontos se houver comprovação confiável por API autorizada ou revisão administrativa baseada em evidência. Não contar capturas isoladas sem validação, interações de contas não oficiais ou o mesmo evento duas vezes.

A banda não precisa saber que existe o sistema nem participar dele. O MAPHRA LIKE é um bônus eventual, nunca uma dependência do produto.

---

## 5. Funcionalidades que não representam o objetivo do produto

Não são objetivos do MAPHRA SQUAD:

- Criar um canal de atendimento ou mensagens privadas com a artista.
- Exigir que a MAPHRA tenha conta ou opere o sistema.
- Depender de respostas, comentários, lives ou publicações exclusivas da banda.
- Criar uma plataforma de assinatura ou conteúdo pago da artista.
- Substituir Instagram, YouTube ou TikTok.
- Comprar visualizações, comentários, plays ou seguidores.
- Prometer crescimento garantido ou atribuir todo resultado à plataforma.
- Premiar volume artificial, spam ou interações combinadas.

Uma interação espontânea da banda pode ser celebrada, mas não deve alterar a missão nem a arquitetura principal.

---

## 6. Métricas de impacto: o que realmente importa

O painel de impacto deve separar indicadores de operação, participação, descoberta e resultado.

| Dimensão | Indicadores | O que responde |
|---|---|---|
| Operação | execuções do coletor, fontes disponíveis, falhas, atraso, duplicidades | Estamos mantendo os dados atualizados? |
| Acervo | músicas, reactions, criadores e conteúdos catalogados | Estamos construindo um arquivo de descoberta? |
| Participação | membros ativos, posts, avaliações, contribuições aprovadas | A comunidade está contribuindo? |
| Distribuição | compartilhamentos comprovados, cliques externos, links de origem | O conteúdo está saindo da plataforma? |
| Descoberta | visitantes novos, entradas por conteúdo, buscas e cliques em músicas | Pessoas novas estão encontrando a MAPHRA? |
| Repercussão | reactions novas, criadores distintos, visualizações observadas nas origens | A presença pública da MAPHRA está se expandindo? |
| Preparação de lançamentos | membros recorrentes, playlists, reviews e conteúdos associados | Há uma rede pronta para receber músicas autorais? |

### 6.1 Métricas que não podem ser confundidas

- Membros cadastrados não são necessariamente fãs ativos.
- MaphraGrowthz não é alcance.
- Visualizações não são ouvintes únicos.
- Clique em compartilhar não é compartilhamento comprovado.
- Reaction catalogada não significa que foi causada pelo site.
- Média de avaliação não mede audiência.
- Crescimento simultâneo não prova causalidade.

Quando possível, registrar origem por UTM, links rastreáveis, códigos de campanha e séries temporais. Usar comparações antes/depois e grupos de referência quando houver dados suficientes. Relatórios devem indicar limites de atribuição.

### 6.2 Indicador composto

Pode existir um indicador interno chamado **MAPHRA Reach Impact**, mas ele não deve esconder os componentes nem criar uma pontuação arbitrária sem metodologia publicada.

A primeira versão deve mostrar indicadores separados: descoberta, distribuição, novos criadores, reactions, participação e tráfego encaminhado para fontes oficiais. Um índice composto só deve ser introduzido depois de definir fórmula, pesos, janela temporal, normalização e limitações.

---

## 7. Padrão obrigatório de explicabilidade por funcionalidade

Toda nova funcionalidade deve ser registrada com este modelo:

| Campo | Pergunta obrigatória |
|---|---|
| Nome | Como a funcionalidade é identificada? |
| Estado | Implementada, parcial, planejada ou dependente de integração? |
| Problema | Qual obstáculo de descoberta/divulgação ela resolve? |
| Mecanismo | O que o sistema faz, passo a passo? |
| Benefício para a carreira | Qual ganho futuro plausível ela busca produzir? |
| Métrica | Qual indicador permite avaliar o resultado? |
| Evidência | Que registro comprova que a ação aconteceu? |
| Auditoria | Quem fez, quando, em qual origem e com qual regra? |
| Riscos | Como pode falhar ou ser manipulada? |
| Limitações | O que não pode ser afirmado ou garantido? |
| Critério de sucesso | Que condição demonstra que vale manter/evoluir a função? |

Uma funcionalidade não deve entrar em produção sem justificativa, estado explícito, métricas mínimas e estratégia de auditoria. Para recursos de pontuação, também são obrigatórios regra versionada, idempotência, validação e reversão rastreável.

---

## 8. Governança de mudanças

1. Toda proposta nova deve indicar o benefício esperado para a carreira da MAPHRA.
2. Toda alteração de regra de MaphraGrowthz deve preservar os valores históricos já aplicados.
3. Integrações externas devem documentar permissões, limites, termos, disponibilidade e fallback.
4. Toda coleta deve registrar fonte e horário; dados ausentes não podem ser inventados.
5. Toda recompensa deve ter critérios antifraude e processo de revisão.
6. Métricas de alcance e métricas de contribuição devem permanecer separadas.
7. Funcionalidades que não contribuam para descoberta, divulgação, organização ou mobilização devem ser removidas da prioridade do produto.
8. O documento deve ser atualizado junto com mudanças significativas de produto e arquitetura.
9. Implementação, teste e ativação são estados diferentes. Uma funcionalidade só pode ser anunciada como ativa depois de validada no ambiente correspondente.
10. A participação da MAPHRA nunca pode ser requisito para o funcionamento do sistema.

---

## 9. Roadmap orientado a impacto

### Fundação — organizar o que já existe

- Manter o catálogo de músicas e reactions confiável.
- Consolidar avaliação e ranking por música.
- Unificar hashtags e busca.
- Garantir que posts, blog e galeria tenham autoria, origem e metadados pesquisáveis.
- Preservar auditoria do MaphraGrowthz e corrigir regras ainda sem evidência suficiente.
- Instrumentar cliques externos e eventos de descoberta.

### Amplificação — reduzir a distância entre publicação e fã

- Implementar o coletor oficial diário com integrações autorizadas.
- Centralizar novidades do YouTube, Instagram e TikTok.
- Criar mecanismos de compartilhamento com atribuição rastreável.
- Publicar compilações de reactions com filtros estritos.
- Melhorar descoberta de criadores e conteúdos por música.

### Mobilização — reconhecer contribuição real

- Evoluir MaphraGrowthz com critérios explícitos e antifraude.
- Ativar desafios somente quando houver critérios de qualidade e auditoria.
- Implementar o MAPHRA LIKE apenas com comprovação confiável.
- Melhorar convites e medir a participação dos novos membros.

### Preparação para músicas autorais

- Tratar cada lançamento como entidade central.
- Associar posts, reactions, playlists, reviews, desafios e compilações à música.
- Criar páginas de descoberta por lançamento.
- Medir como a comunidade ajuda a apresentar cada música a novos ouvintes.

---

## 10. Definição final do produto

**MAPHRA SQUAD é uma plataforma independente de descoberta e amplificação musical, movida pela comunidade.**

A MAPHRA publica sua música e suas novidades nos canais que já utiliza. O MAPHRA SQUAD reúne o conteúdo público permitido, organiza reactions e criações, reconhece contribuições legítimas e oferece ferramentas para que a comunidade ajude a música a alcançar novas pessoas.

A banda não precisa entrar na plataforma. A comunidade não existe para obter acesso à artista. A plataforma existe para que mais pessoas descubram a MAPHRA.

**A regra que orienta todo o produto é simples: cada funcionalidade precisa demonstrar por que existe, como pode ajudar a carreira da MAPHRA, como seu resultado será medido e como cada ação poderá ser explicada e auditada.**

---

## Referências internas

- `README.md` — visão geral, estrutura, coleta, execução e operação do projeto.
- documentação técnica do sistema de pontuação e auditoria — regras, valores, estados, ledger, auditoria, rotas e critérios de ativação do MaphraGrowthz.
- `docs/forum-api.md` — comportamento e API do fórum.
- `docs/superpowers/specs/2026-11-27-maphra-fan-club-social-design.md` — especificação da comunidade, comentários e corações.
- implementação do serviço de pontuação no diretório `server/` — regras e armazenamento de MaphraGrowthz.
- `server/community.ts` — comentários, corações, avaliações e moderação.
- `server/social.ts` — timeline, amizades, bloqueios e visibilidade.
- `server/forum.ts` — tópicos, respostas e categorias.
- `server/index.ts` — rotas HTTP e integração dos módulos.
- `src/assets/` — interfaces de blog, comunidade, galeria, perfil, timeline e interações.
- `scripts/fetch-reactions.mjs`, `scripts/fetch-youtube.mjs`, `scripts/prepare-data.mjs` — coleta e preparação do catálogo.
- testes automatizados das regras de pontuação, reações e auditoria — testes de regras, reações e auditoria.
