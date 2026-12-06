import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateIndexPage() {
const indexHtml = head('maphrasquad', 'Fã-clube da MAPHRA: os covers vocais e as reações mais acessadas do YouTube.', 'page-fixed', 'no-scroll') + `
${header('', 'carousel', 'nav.searchPh')}
<main class="index">
  <section class="hero hero--compact">
    <h1 class="hero__title fade-up">
      <picture class="hero__logo">
        <source media="(max-width: 1200px)" srcset="assets/logo-mark-thrash-flat.png?v=${V.logoMark}" />
        <img src="assets/logo-desktop-thrash-flat.png?v=${V.logoDesktop}" alt="maphrasquad" width="1952" height="806" />
      </picture>
      <span class="hero__wordmark" data-i18n-html="hero.title">maphra<em>squad</em>-br</span>
    </h1>
    <div class="hero__rule fade-up" style="--d:.16s">${FLOURISH}</div>
    <div class="hero__stats fade-up" style="--d:.18s">
      <div class="stat"><b data-count-to="${totals.songs}">${totals.songs}</b><span data-i18n="hero.stat.covers">Covers</span></div>
      <div class="stat"><b data-live-sum="${covers.map(c => c.id).join(',')}">${exactPt(totalViews)}</b><span data-i18n="hero.stat.views">Visualizações</span></div>
      <div class="stat"><b data-count-to="${totals.reactions}">${totals.reactions}</b><span data-i18n="hero.stat.reactions">Reações</span></div>
    </div>
  </section>

  <section class="carousel" id="carousel">
    <canvas id="carousel-canvas"></canvas>
    <div class="carousel__scrim"></div>
    <div class="candle candle--scene" aria-hidden="true">
      <span class="candle__glow"></span>
      <span class="candle__stick"></span>
      <span class="candle__flame"></span>
    </div>
    <button class="carousel__arrow carousel__arrow--prev" type="button" aria-label="Anterior" data-i18n-aria="carousel.prev">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg>
    </button>
    <button class="carousel__arrow carousel__arrow--next" type="button" aria-label="Próximo" data-i18n-aria="carousel.next">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg>
    </button>
    <div class="carousel__meta">
      <span class="carousel__index" id="carousel-index">01 / ${String(covers.length).padStart(2, '0')}</span>
      <h2 class="carousel__title" id="carousel-title"></h2>
      <p class="carousel__stats" id="carousel-stats"></p>
      <a class="carousel__cta" id="carousel-cta" href="index.html"></a>
    </div>
    <div class="carousel__dots" id="carousel-dots"></div>
    <p class="carousel__hint" data-i18n="carousel.hint">Role o mouse ou deslize para o lado</p>
  </section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
<script type="importmap">{"imports":{"three":"./assets/vendor/three.module.js?v=${V.three}"}}</script>
<script type="application/json" id="covers-data">${JSON.stringify(covers)}</script>
<script type="module" src="assets/carousel.js?v=${V.carousel}"></script>
</body>
</html>`;

/* ---------- paginas de video ---------- */
writePage('index.html', indexHtml);
}
