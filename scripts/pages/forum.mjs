import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateForumPage() {
function forumPage() {
  return head('Fórum — MAPHRA SQUAD', 'Discussões da comunidade MAPHRA SQUAD.')
    .replace('</head>', '<link rel="stylesheet" href="assets/forum.css?v=' + V.forumCss + '" /></head>') + `
${header('forum', '', '', { search: false })}
<main class="forum-page">
  <p class="bio__tag">MAPHRA SQUAD</p>
  <h1 class="blog-heading" data-i18n="forum.title">Fórum</h1>
  <p class="forum-page__intro" data-i18n="forum.intro">Um espaço para conversar sobre músicas, reações, novidades e a comunidade.</p>
  <p id="forum-status" class="forum-status" role="status" aria-live="polite" data-i18n="forum.loading">Carregando…</p>
  <section id="forum-filters" class="forum-filters" role="search" data-i18n-aria="forum.filtersAria" aria-label="Filtrar discussões">
    <select id="forum-category-filter" data-i18n-aria="forum.categoryAria" aria-label="Categoria"><option value="" data-i18n="forum.allCategories">Todas as categorias</option></select>
    <input id="forum-query" type="search" maxlength="100" data-i18n-placeholder="forum.searchPlaceholder" data-i18n-aria="forum.searchAria" placeholder="Buscar discussões…" aria-label="Buscar discussões" />
    <select id="forum-sort" data-i18n-aria="forum.sortAria" aria-label="Ordenar">
      <option value="newest" data-i18n="forum.sortNewest">Mais recentes</option>
      <option value="active" data-i18n="forum.sortActive">Ativas</option>
      <option value="popular" data-i18n="forum.sortPopular">Populares</option>
      <option value="oldest" data-i18n="forum.sortOldest">Mais antigas</option>
    </select>
    <button id="forum-search" type="button" data-i18n="forum.searchButton">Buscar</button>
  </section>
  <section id="forum-topics" class="forum-topics" data-i18n-aria="forum.topicsAria" aria-label="Discussões"></section>
  <section id="forum-detail" hidden></section>
  <nav id="forum-pagination" class="forum-pagination" data-i18n-aria="forum.paginationAria" aria-label="Paginação do fórum">
    <button id="forum-prev" type="button" disabled data-i18n="forum.previous">Anterior</button>
    <span id="forum-page-label" data-i18n="forum.pageLabel">Página 1 / 1</span>
    <button id="forum-next" type="button" disabled data-i18n="forum.next">Próxima</button>
  </nav>
  <form id="forum-create-form" class="forum-create-form">
    <h2 data-i18n="forum.createTitle">Iniciar discussão</h2>
    <label for="forum-category" data-i18n="forum.categoryLabel">Categoria</label>
    <select id="forum-category" name="categoryId" required><option value="" data-i18n="forum.selectCategory">Selecione</option></select>
    <label for="forum-title" data-i18n="forum.titleLabel">Título</label>
    <input id="forum-title" name="title" minlength="5" maxlength="120" required />
    <label for="forum-body" data-i18n="forum.messageLabel">Mensagem</label>
    <textarea id="forum-body" name="body" rows="5" maxlength="12000" required></textarea>
    <button class="forum-submit" type="submit" data-i18n="forum.publish">Publicar discussão</button>
    <p><a href="conta.html" data-i18n="forum.signIn">Entre na sua conta para publicar ou votar</a></p>
  </form>
  <button id="forum-retry" type="button" hidden data-i18n="forum.retry">Tentar novamente</button>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/forum.js?v=${V.forumJs}"></script>
</body></html>`;
}

writePage('forum.html', forumPage());
}
