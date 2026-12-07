# 🚀 Delivery Evidence Report - #90

## 💡 O que foi entregue

- Remoção dos botões `←` / `→` do `CoverFlow` na home mobile (`showControls={false}`), eliminando a sobreposição atrás do botão `ver as {n} reações`.
- Exibição da frase `deslize para os lados` / `swipe sideways` centralizada em `95%` da largura logo abaixo do carrossel mobile.
- Correção do ícone de coração (`ElementalHeartLike`) quando o contexto WebGL é perdido ou bloqueado no mobile (ex.: Android/Brave), reduzindo o orçamento de contextos para `6` e ativando o fallback SVG automaticamente em `isContextLost()` e `webglcontextlost`.

## 🛠️ Como foi implementado

- [index.tsx](file:///D:/tmp/maphra-fix-90/web/src/pages/index.tsx): `showControls={false}` no `CoverFlow` mobile e parágrafo `.mobile-home__swipe-hint`.
- [i18n.ts](file:///D:/tmp/maphra-fix-90/web/src/lib/i18n.ts): chave `home.mobileSwipeHint` em PT e EN.
- [site.css](file:///D:/tmp/maphra-fix-90/web/src/styles/site.css): `.mobile-home__carousel` em coluna e `.mobile-home__swipe-hint` com `width: 95%`, fonte `0.78rem` e `text-align: center`.
- [contextBudget.ts](file:///D:/tmp/maphra-fix-90/web/src/components/ElementalHeartLike/contextBudget.ts): `MAX_CONTEXTS` reduzido de `12` para `6`.
- [ElementalHeartLike.tsx](file:///D:/tmp/maphra-fix-90/web/src/components/ElementalHeartLike/ElementalHeartLike.tsx): verificação `renderer.getContext().isContextLost()` e listener `webglcontextlost` para alternar para o SVG fallback.

## 📁 Arquivos alterados

- `web/src/pages/index.tsx`
- `web/src/lib/i18n.ts`
- `web/src/styles/site.css`
- `web/src/components/ElementalHeartLike/contextBudget.ts`
- `web/src/components/ElementalHeartLike/ElementalHeartLike.tsx`

## ✅ Validações executadas

- `npx tsc -p tsconfig.json --noEmit` e `npm run build` em `web/`: sucesso sem erros.
- Playwright em `390×844` (`http://127.0.0.1:5289/`): `carouselButtons: 0`, `hintText: "deslize para os lados"`, `hintAboveCta: true`, `hintFits95: true`.
- Playwright em `390×844` (`http://127.0.0.1:5289/cover/take-me-back-to-eden`): simulação de `webglcontextlost` alternou `.heart-like--cover` para `<svg class="elemental-heart-fallback-svg">` (`42.3×42.3px`).

## 🧠 Cognitive Provenance

- **Agente/modelo:** Antigravity (Gemini)
- **Papel da IA:** Diagnóstico dos prints mobile, correção de layout e WebGL fallback, validação com Playwright e integração GitHub.
- **Prompt base:** Esconder botões do carrossel no mobile, adicionar frase "deslize para os lados" em 95% da largura abaixo da imagem, corrigir ícone do coração no mobile e testar no servidor.
- **Decisões aceitas:** Desabilitar `showControls` no `CoverFlow` mobile, reduzir `MAX_CONTEXTS` para `6` e tratar `webglcontextlost`/`isContextLost()` com fallback SVG.
- **Decisões rejeitadas:** Remover WebGL do `ElementalHeartLike` no desktop; ocultá-lo apenas via CSS sem desativar os botões no componente.
- **Arquivos principais:** `web/src/pages/index.tsx`, `web/src/styles/site.css`, `web/src/components/ElementalHeartLike/ElementalHeartLike.tsx`.
- **Validações executadas:** Typecheck, Vite build e Playwright mobile (`390×844`).
- **Riscos/limitações:** Testado em Chromium headless; comportamento específico do Brave Android validado via simulação de `webglcontextlost`.

## 🔗 Integração

- Issue: #90
- Branch: `fix/#90-mobile-carousel-heart`
- Pull Request: pendente de criação após closure commit
