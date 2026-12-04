# Blog

Os artigos são arquivos Markdown em `blog/`. O gerador do site lê os metadados YAML simplificados no início do arquivo e cria a página `blog.html`.

Cada idioma deve ter seu próprio arquivo:

```md
---
title: "Título do artigo"
date: "2026-12-04"
lang: "pt"
slug: "slug-do-artigo"
excerpt: "Resumo curto."
tags: ["MAPHRA", "Musica", "Covers"]
---
# Título

Conteúdo do artigo. Use **negrito**, *itálico*, links e listas.

#MAPHRA #Musica #Covers
```

Use o mesmo `slug` nos arquivos `.pt.md` e `.en.md`. O site exibe apenas o idioma selecionado pelo visitante. As hashtags do front matter alimentam a busca universal; os marcadores no corpo também são pesquisáveis.

As interações de demonstração do blog (curtidas, avaliações e comentários) ficam salvas no navegador que as criou. Posts públicos da timeline são pesquisados pela API e respeitam a visibilidade configurada pelo autor.
