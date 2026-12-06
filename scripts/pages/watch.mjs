import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateWatchPages() {
function watchPage(s) {
  const songAnalyses = analysisBySong.get(s.key) || [];
  const analysesHtml = songAnalyses.length ? `
  <section class="section" id="analises" data-group>
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="watch.analysisTitle">Análises vocais</span><span class="st-sub" data-i18n="watch.analysisSub">Professores de canto e vocal coaches analisando este cover</span></h2>
      <div class="section__aside">
        <a class="analysis-group__link" href="analise-vocal.html#song-${esc(s.key)}" data-i18n="watch.analysisAll">Todas as análises</a>
        <span class="pill pill--accent">${songAnalyses.length} ${songAnalyses.length === 1 ? 'análise' : 'análises'}</span>
      </div>
    </div>
    <div class="rx-grid" id="analysis-grid">
      ${songAnalyses.map((v, i) => analysisItem(v, i, s)).join('\n      ')}
    </div>
  </section>` : '';

  return head(s.title + ' — maphrasquad', 'Todas as reações e análises do YouTube para ' + s.title + ', em ordem de visualizações.') + `
${header('reactions', 'watch-collections', 'nav.searchPhRx')}
<main>
  <section class="watch">
    <p class="fade-up" style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--silver-dim);margin:0 0 14px">
      <a href="index.html" data-i18n="watch.breadcrumb">Galeria</a> <span style="opacity:.5">/</span> ${esc(s.artist)} — ${esc(s.song)}
    </p>
    <div class="watch__stage fade-up" style="--d:.06s">
      <aside class="watch__aside">
        <div class="watch__emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle class="emblem__disc" cx="50" cy="50" r="47"></circle>
            <circle class="emblem__ring" cx="50" cy="50" r="39"></circle>
            <text class="emblem__m" x="50" y="73">M</text>
          </svg>
        </div>
        <div class="candle" aria-hidden="true">
          <span class="candle__glow"></span>
          <span class="candle__stick"></span>
          <span class="candle__flame"></span>
        </div>
        <div class="chan">
          ${s.avatar ? '<img class="chan__avatar" src="' + esc(s.avatar) + '" alt="" />' : '<span class="chan__avatar" style="display:grid;place-items:center;font-family:var(--font-display);color:var(--violet-soft)">M</span>'}
          <div>
            <div class="chan__name">${esc(s.channel)}</div>
            <div class="chan__meta">${esc(s.artist)}</div>
          </div>
        </div>

        <button class="fav" id="fav-btn" type="button" data-cover-id="${esc(s.key)}" aria-pressed="false" data-i18n-aria="fav.aria">
          <span class="fav__star" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 6.9 7.4.5-5.7 4.8 1.9 7.3L12 17.6 5.8 21.5l1.9-7.3L2 9.4l7.4-.5z"/></svg>
          </span>
          <span class="fav__text">
            <span class="fav__label" data-i18n="fav.label">Minha favorita</span>
            <span class="fav__state" id="fav-state">0 cliques</span>
          </span>
          <span class="fav__count" id="fav-count">0</span>
        </button>

        <section class="community" data-community data-scope="song" data-target="${esc(s.key)}"></section>

        <div class="watch__stats">
          <span class="pill" data-views="${s.views}" data-yt-id="${esc(s.id)}" data-poll="1" data-views-mode="exact" data-views-unit="watch.views">${exactPt(s.views)} visualizações</span>
          <span class="pill" data-ago="${esc(s.publish || '')}">${esc(agoPt(s.publish))}</span>
          <span class="pill"><span data-i18n="watch.duration">Duração</span>: ${esc(dur(s.lengthSeconds))}</span>
          ${songAnalyses.length ? `<a class="pill" href="#analises" data-i18n="watch.jumpAnalyses">${songAnalyses.length} análises</a>` : ''}
          <a class="pill pill--accent" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-i18n="watch.openYt">Abrir no YouTube</a>
        </div>
      </aside>

      <div class="watch__player">
        <div class="player">
          <iframe src="${esc(s.embed)}" title="${esc(s.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
        </div>
      </div>
    </div>
    <h1 class="watch__title fade-up" style="--d:.1s">${esc(s.title)}</h1>
    <p class="blurb fade-up" style="--d:.18s" data-i18n="watch.blurb" data-i18n-html="1" data-i18n-vars='{"song":"${esc(s.song)}","artist":"${esc(s.artist)}"}'>Cover vocal.</p>
  </section>

  <div id="watch-collections">
  ${analysesHtml}

  <section class="section" id="reacoes" data-group>
    <div class="count-hero reveal">
      <div class="count-hero__num" data-count-to="${s.totalReactions}">${s.totalReactions}</div>
      <div class="count-hero__label">
        <span data-i18n="count.label">Reações</span>
        <small data-i18n="count.sub">Encontradas no YouTube</small>
      </div>
      <div class="count-hero__spark">${CREST}</div>
    </div>

    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main" data-i18n="count.label">Reações</span><span class="st-sub" data-i18n="count.sub">Encontradas no YouTube · do mais visto para o menos visto</span></h2>
      <div class="section__aside"><span class="pill pill--accent" data-i18n="rx.sort">Mais vistos primeiro</span></div>
    </div>

    <div class="rx-grid" id="rx-grid">
      ${s.reactions.map(rxItem).join('\n      ')}
    </div>
    <p class="empty" id="rx-empty" style="display:none" data-empty-for="watch-collections" data-i18n="rx.empty">Nenhuma reação encontrada para este filtro.</p>
  </section>
  <section class="section creator-ranking" data-creator-ranking data-song-key="${esc(s.key)}">
    <div class="section__head reveal">
      <h2 class="section__title"><span class="st-main">Top 10 Reaction Creators</span><span class="st-sub">Melhores avaliações da comunidade para esta música</span></h2>
      <span class="pill pill--accent">Ranking por música</span>
    </div>
    <div class="creator-ranking__list" data-ranking-list aria-live="polite"><p class="creator-ranking__empty">Carregando ranking...</p></div>
    <p class="creator-ranking__note">A média considera todas as avaliações recebidas nas reações deste criador para esta música. Empates são decididos pela quantidade de avaliações.</p>
  </section>
  </section>
  </div>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/favorites.js?v=${V.favorites}"></script>
<script src="assets/community.js?v=${V.community}"></script>
</body>
</html>`;
}

/* ---------- pagina: minha visao ---------- */
for (const song of data.songs) writePage(song.key + '.html', watchPage(song));
}
