import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateOfficialUpdatesPage() {
function officialUpdatesPage() {
  return head('Novidades oficiais — MAPHRA SQUAD', 'Publicações públicas dos canais oficiais da MAPHRA em um só lugar.')
    .replace('</head>', '<link rel="stylesheet" href="assets/official-updates.css?v=' + V.officialUpdatesCss + '" /></head>') + `
${header('updates', '', '', { search: false })}
<main class="official-page">
  <p class="bio__tag">MAPHRA SQUAD</p>
  <h1 class="blog-heading">Novidades oficiais / Official updates</h1>
  <p class="official-page__intro">Publicações públicas dos canais oficiais da MAPHRA, reunidas em um único feed. / Public posts from MAPHRA's official channels, gathered in one feed.</p>
  <p id="official-updates-status" class="official-page__status" role="status" aria-live="polite">Carregando… / Loading…</p>
  <button id="official-updates-retry" type="button" hidden>Tentar novamente / Try again</button>
  <section id="official-updates-feed" class="official-feed" aria-label="Novidades oficiais / Official updates"></section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/official-updates.js?v=${V.officialUpdatesJs}"></script>
</body></html>`;
}

/* ---------- write ---------- */
// o diretorio de saida e limpo uma unica vez por prepareOutput() em generate-site.mjs
writePage('novidades.html', officialUpdatesPage());
}
