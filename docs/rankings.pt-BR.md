# Rankings da comunidade

Os rankings têm três categorias independentes: `technical_analysis`, `remix` e `mashup`. Os resultados públicos incluem apenas envios aprovados, publicados e não excluídos. Cada categoria ordena por média das avaliações, quantidade de avaliações, data de criação (mais antigo primeiro) e ID. Menos de três avaliações são indicadas como ausência de consenso.

## Envios

`POST /api/rankings/{kind}` aceita título, autoria, URL HTTPS, descrição (20–1.000 caracteres), créditos e imagem de apresentação opcionais, chaves de músicas relacionadas e metadados opcionais. Mashups precisam relacionar pelo menos duas músicas do catálogo. O servidor normaliza URLs de plataformas compatíveis e impede conteúdo canônico duplicado na mesma categoria. Envios novos ou editados ficam privados até aprovação da moderação.

Os metadados de plataforma incluem YouTube, Spotify, SoundCloud, TikTok, Instagram, Vimeo, Bandcamp e outras fontes HTTPS. `platform` e `externalId` são derivados da URL; `metadata` guarda detalhes específicos da categoria, como software, tipo de remix ou estilo do mashup.

## Navegação e busca

`GET /api/rankings/{kind}` aceita `song`, `songs` (lista separada por vírgulas), `q`, `limit` (máximo 50) e `offset`. A resposta contém a página ordenada em `top` e metadados de paginação (`total`, `offset`, `limit`, `hasMore`). `GET /api/rankings/search?q=...` busca em títulos públicos, autoria, descrições, créditos, plataforma e músicas relacionadas. `GET /api/songs/{songKey}/rankings` retorna contribuições aprovadas separadas por categoria para a página da música.

## Propriedade e revisão

Cada pessoa acompanha os próprios envios por `GET /api/rankings/mine`, com paginação por `limit` e `offset`. A autoria pode editar, excluir logicamente ou restaurar um envio em `/api/rankings/content/{id}`. Edição e restauração reenviam o conteúdo para moderação; a exclusão lógica preserva avaliações e histórico de auditoria. Ações de moderação e mudanças de ciclo de vida registram responsável, motivo quando informado, horário e cópia dos dados relevantes.

Avaliações exigem conta autenticada. Cada pessoa pode atualizar sua avaliação, não pode avaliar o próprio envio e tem uma avaliação por conteúdo. Avaliações não concedem pontos MaphraGrowthz.
