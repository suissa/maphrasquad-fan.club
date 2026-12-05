import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateAnalysisPage() {
function analysisPage() {
  const bySong = new Map();
  for (const v of analysis) {
    const k = v.songKey || 'other';
    if (!bySong.has(k)) bySong.set(k, []);
    bySong.get(k).push(v);
  }
  const groups = [];
  for (const s of data.songs) {
    const items = (bySong.get(s.key) || []).sort((a, b) => (b.views || 0) - (a.views || 0));
    if (items.length) groups.push({ song: s, items });
  }
  const all = groups.flatMap((g) => g.items);
  const sortedAll = [...all].sort((a, b) => (b.views || 0) - (a.views || 0));
  const totalViews = all.reduce((sum, v) => sum + (v.views || 0), 0);

  const tocHtml = groups.map((g) =>
    `<a class="analysis__toc-link" href="#song-${esc(g.song.key)}"><span>${esc(g.song.song)}</span><span class="analysis__toc-count">${g.items.length}</span></a>`
  ).join('\n      ');

  const groupsHtml = groups.map((g) => `<section class="section analysis-group" id="song-${esc(g.song.key)}" data-group>
    <div class="section__head reveal">
      <div class="analysis-group__title">
        <img class="analysis-group__thumb" src="assets/covers/${esc(g.song.id)}.jpg" alt="" loading="lazy" width="64" height="36" />
        <h2 class="section__title"><span class="st-main">${esc(g.song.song)}</span><span class="st-sub">${esc(g.song.artist)}</span></h2>
      </div>
      <div class="section__aside">
        <a class="analysis-group__link" href="${esc(g.song.key)}.html" data-i18n="analysis.coverLink">Ver cover e reações</a>
        <span class="pill pill--accent">${g.items.length} ${g.items.length === 1 ? 'análise' : 'análises'}</span>
      </div>
    </div>
    <div class="rx-grid">
      ${g.items.map((v, i) => analysisItem(v, i, g.song)).join('\n      ')}
    </div>
  </section>`).join('\n\n  ');

  return head('Análise vocal — maphrasquad', 'Análises vocais e técnicas dos covers da MAPHRA agrupadas por música: professores de canto, cantores de ópera e vocal coaches destrinchando cada técnica.') + `
${header('analysis', 'analises-list', 'nav.searchPhTech')}
<main class="analysis">
  <section class="analysis__hero">
    <h1 class="analysis__title fade-up" style="--d:.06s" data-i18n="analysis.title">Análise vocal</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="analysis__lead fade-up" style="--d:.18s" data-i18n="analysis.lead">Professores de canto, cantores de ópera e vocal coaches destrincham as técnicas vocais da MAPHRA música por música — drive, fry, belting, mix, ressonância e controle em cada cover.</p>
    <div class="analysis__stats fade-up" style="--d:.22s">
      <div class="stat"><b data-count-to="${all.length}">${all.length}</b><span data-i18n="analysis.stat.videos">Análises</span></div>
      <div class="stat"><b data-count-to="${groups.length}">${groups.length}</b><span data-i18n="analysis.stat.songs">Músicas</span></div>
      <div class="stat"><b data-live-sum="${all.map(v => v.id).join(',')}">${exactPt(totalViews)}</b><span data-i18n="analysis.stat.views">Visualizações</span></div>
      <div class="stat"><b data-yt-id="${sortedAll[0] ? sortedAll[0].id : ''}" data-views="${sortedAll[0] ? sortedAll[0].views : 0}" data-views-mode="exact">${exactPt(sortedAll[0] ? sortedAll[0].views : 0)}</b><span data-i18n="analysis.stat.top">Mais visto</span></div>
    </div>
    <nav class="analysis__toc fade-up" style="--d:.26s" aria-label="Músicas">
      ${tocHtml}
    </nav>
  </section>

  <div id="analises-list">
  ${groupsHtml}
  </div>
  <p class="empty" id="rx-empty" style="display:none" data-empty-for="analises-list" data-i18n="analysis.empty">Nenhuma análise encontrada para este filtro.</p>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/community.js?v=${V.community}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- reaction compilations: page module isolated from the main builder ---------- */
writePage('analise-vocal.html', analysisPage());
}
