import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateSuggestionsPage() {
function suggestionsPage() {
  const artists = new Set(suggestions.map((s) => s.artist)).size;
  const genres = new Set(suggestions.flatMap((s) => s.tags || [])).size;
  return head('Músicas para cover — maphrasquad', 'Uma curadoria de músicas que combinam com a voz da MAPHRA: metalcore, alt rock e nu-metal com vocal clean e raspy no lugar certo.') + `
${header('suggest', 'sug-grid', 'nav.searchPhSug')}
<main class="sug-page">
  <section class="sug-hero">
    <h1 class="sug-hero__title fade-up" style="--d:.06s" data-i18n="sug.title">Melhores músicas para ela fazer cover</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="sug-hero__lead fade-up" style="--d:.18s" data-i18n="sug.lead">Uma curadoria de músicas que combinam com a voz da MAPHRA — do metalcore ao alt rock, com o vocal clean e o raspy no lugar certo, e faixas que ainda não foram cobertas.</p>
    <div class="sug-hero__stats fade-up" style="--d:.22s">
      <div class="stat"><b data-count-to="${suggestions.length}">${suggestions.length}</b><span data-i18n="sug.stat.songs">Músicas</span></div>
      <div class="stat"><b data-count-to="${artists}">${artists}</b><span data-i18n="sug.stat.artists">Artistas</span></div>
      <div class="stat"><b data-count-to="${genres}">${genres}</b><span data-i18n="sug.stat.genres">Tags</span></div>
    </div>
  </section>

  <section class="section" id="sugestoes">
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="sug.listTitle">Curadoria</span><span class="st-sub" data-i18n="sug.listSub">Músicas sugeridas para a MAPHRA cantar</span></h2>
      <div class="section__aside"><span class="pill pill--accent" data-i18n="sug.pill">Por onde começar</span></div>
    </div>
    <div class="sug-grid" id="sug-grid">
      ${suggestions.map(suggestionCard).join('\n      ')}
    </div>
    <p class="empty" id="sug-empty" style="display:none" data-empty-for="sug-grid" data-i18n="rx.empty">Nenhuma reação encontrada para este filtro.</p>
  </section>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- pagina: biografia (wikipedia + tabela de covers + marcos) ---------- */
writePage('musicas-para-cover.html', suggestionsPage());
}
