# Explainable MaphraGrowthz

## Propósito

MaphraGrowthz é o sistema de reconhecimento de contribuições verificáveis da comunidade MAPHRA. Ele transforma ações úteis em um histórico explicável: cada crédito deve indicar quem contribuiu, o que fez, quando aconteceu, qual regra foi aplicada, quantos pontos recebeu e qual evidência sustenta o lançamento.

Não é uma medida de popularidade, audiência ou qualidade artística. O objetivo é fortalecer descoberta musical, criação comunitária, memória coletiva e mobilização orgânica para os futuros lançamentos autorais da MAPHRA.

## Duas dimensões que não devem ser confundidas

O produto possui dois mecanismos complementares e independentes:

- **MaphraGrowthz (pontos):** reconhece contribuições elegíveis e comprovadas, segundo regras versionadas, validação, idempotência e auditoria.
- **Rankings comunitários:** organizam conteúdos por avaliação da comunidade. Uma posição, nota, visualização ou quantidade de plays não concede pontos automaticamente.

Uma pessoa pode estar bem posicionada em um ranking sem receber MaphraGrowthz; da mesma forma, alguém pode acumular pontos por contribuições verificáveis sem liderar qualquer ranking.

## Rankings de conteúdo

Além do ranking de melhores reactions, haverá três rankings independentes:

### 1. Best Technical Analyses — melhores análises técnicas

Destaca análises fundamentadas de performances, covers e produções relacionadas à MAPHRA. A avaliação deve considerar qualidade da observação, clareza, fundamentação técnica e pertinência. O ranking não deve confundir análise técnica com elogio genérico ou popularidade do autor.

### 2. Best Remixes — melhores remixes

Destaca versões remixadas de músicas relacionadas à MAPHRA. Cada entrada deve preservar autoria, origem, URL canônica e metadados disponíveis, sem copiar ou hospedar mídia de terceiros sem autorização.

### 3. Best Mashups — melhores mashups

Destaca criações que combinam duas ou mais músicas, gravações ou partes musicais. Quando possível, cada mashup deve indicar as obras relacionadas e manter os créditos e links das fontes.

### Ranking existente: Best Reactions

O ranking de reactions permanece independente e não deve ser substituído ou misturado aos novos rankings. Sua agregação por música continua seguindo a implementação própria já existente.

## Regras comuns de avaliação

Os quatro rankings devem seguir um contrato consistente:

- Avaliação comunitária de 1 a 5 estrelas.
- Uma avaliação ativa por usuário e conteúdo; o usuário pode atualizar sua nota.
- Impedir autoavaliação e validar a identidade no servidor.
- Preservar histórico de alterações e aplicar idempotência.
- Exibir média e quantidade de avaliações lado a lado.
- Ordenar por média decrescente, quantidade de avaliações decrescente e desempate determinístico (por exemplo, data de publicação e identificador).
- Oferecer Top 10 e paginação quando necessário.
- Filtrar por música somente quando a associação estiver comprovada.
- Conteúdo pendente, rejeitado, oculto ou removido não aparece em rankings públicos.
- Aplicar rate limit, controles antifraude e moderação.
- Integrar conteúdos e hashtags à busca universal, respeitando visibilidade e permissões.

Uma amostra pequena deve ser apresentada com seu número de avaliações; a interface não pode sugerir que uma nota baseada em um único voto represente consenso. A fórmula de ordenação deve ser documentada e testada, sem alterar silenciosamente o resultado histórico.

## Independência do MaphraGrowthz

Avaliações e posições nos rankings não geram pontos automaticamente. Visualizações, impressões, plays, curtidas externas, audiência e popularidade também não são prova de contribuição recompensável.

Se uma ação associada a esses conteúdos vier a receber pontos no futuro — por exemplo, publicação original aprovada ou análise musical aprovada — ela deverá possuir uma regra MaphraGrowthz própria, com valor explícito, critérios de qualidade, estado de ativação, evidência, chave de idempotência e auditoria. A recompensa reconhece a ação elegível, nunca a posição no ranking.

## Explicabilidade de cada ponto

Cada lançamento deve permitir responder:

- **Quem:** conta que realizou a ação e conta beneficiada.
- **O quê:** tipo de contribuição e conteúdo de origem.
- **Quando:** data da ação e data da confirmação.
- **Quanto:** pontos concedidos e fotografia do valor da regra vigente.
- **Por quê:** critério que tornou a ação elegível.
- **Como:** método de validação, responsável e evidência.
- **Estado:** pendente, aprovado, rejeitado ou revertido.

O ledger é a fonte da verdade do saldo. A auditoria é append-only. Correções são lançamentos compensatórios vinculados ao crédito original; nunca se apaga silenciosamente um lançamento. Créditos legados sem evidência permanecem identificados como não verificados.

## Identidade visual e símbolo

O símbolo MaphraGrowthz deve acompanhar a pontuação em perfis, cards, comentários e históricos. A marca deve funcionar tanto junto ao wordmark quanto isolada em tamanhos pequenos.

Direção visual do símbolo:
- Emblema circular/ascendente que combine uma nota musical com uma seta de evolução.
- Barras ascendentes integradas ao desenho para representar crescimento e contribuição.
- Contraste escuro com acentos dourado/âmbar e teal, preservando legibilidade em fundos claros e escuros.
- Silhueta simples e reconhecível em 16–24 px; detalhes e brilhos são secundários.
- A versão compacta deve conter somente o emblema, sem texto, para uso ao lado do saldo.

O ícone é uma identificação visual do sistema, não um indicador de nível, verificação ou status. A pontuação numérica continua sendo o dado principal e deve ter texto acessível, por exemplo: “MaphraGrowthz: 125 pontos”.

## Estado de implementação

O ranking Best Reactions já possui implementação própria. Os rankings de análises técnicas, remixes e mashups foram especificados na issue #38 e ainda precisam ser implementados e validados. A especificação não deve ser apresentada como funcionalidade ativa até que API, interface, persistência, moderação e testes estejam concluídos.

A base de pontos, ledger e auditoria possui documentação técnica em [karma-system.md](karma-system.md). O nome público do mecanismo é **MaphraGrowthz**; referências legadas a Karma devem ser tratadas como nomenclatura técnica histórica e migradas na interface e documentação quando estiverem no escopo.
