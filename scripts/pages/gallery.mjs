import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateGalleryPage() {
function galleryPage() {
  return head('Galeria — maphrasquad', 'Galeria de fotos da MAPHRA.') + `
${header('gallery', '', '', { search: true })}
<main class="gal-page">
  <div class="gal-albums" id="gal-albums"></div>
  <div class="gal-album-view" id="gal-album-view" hidden>
    <button class="gal-back" id="gal-back" type="button">← <span data-i18n="gallery.back">All albums</span></button>
    <h1 class="gal-album-title" id="gal-album-title"></h1>
    <div class="gal-grid" id="gal-grid"></div>
  </div>
</main>
<div class="gal-lightbox" id="gal-lightbox" hidden role="dialog" aria-modal="true" aria-label="Galeria">
  <button type="button" class="gal-lb__close" data-gal-close aria-label="Fechar">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
  </button>
  <button type="button" class="gal-lb__nav gal-lb__nav--prev" data-gal-prev aria-label="Anterior">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 5l-7 7 7 7"/></svg>
  </button>
  <figure class="gal-lb__frame">
    <img id="gal-lb-img" alt="" />
    <div class="gal-lb__foot" id="gal-lb-foot"></div>
  </figure>
  <button type="button" class="gal-lb__nav gal-lb__nav--next" data-gal-next aria-label="Próxima">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5l7 7-7 7"/></svg>
  </button>
</div>
${footer()}
<script type="application/json" id="gallery-data">${JSON.stringify({ albums: galleryAlbums })}</script>
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/gallery.js?v=${V.galleryJs}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

writePage('galeria.html', galleryPage());
}
