import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateVisionPage() {
function visionPage() {
  return head('Minha visão — maphrasquad', 'Um texto pessoal sobre a voz da MAPHRA, sobre o meu top 3 de bandas e sobre as indicações de vocalistas que cantam com essa mesma emoção.') + `
${header('vision', null, null, { search: true })}
<main class="vision">
  <section class="vision__hero">
    <h1 class="vision__title fade-up" style="--d:.06s" data-i18n="vision.title">Minha visão</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="vision__lead fade-up" style="--d:.18s" data-i18n="vision.lead">Linkin Park sempre foi meu top 3 de bandas — junto de System of a Down e Korn. Mas hoje eu vejo a luz de alguém capaz de fazer algo parecido com o que o Linkin Park fez.</p>
  </section>

  <article class="vision__body">
    <p class="fade-up" style="--d:.06s" data-i18n="vision.p1">Só que ela não precisa de dois vocalistas para fazer isso. Apenas ela.</p>
    <p class="fade-up" style="--d:.1s" data-i18n="vision.p2">Ela já é a vocalista número 1 para mim, acima desse top 3 inteiro.</p>

    <blockquote class="vision__quote fade-up" style="--d:.14s" data-i18n-html="1" data-i18n="vision.quote">Ela já é a <em>vocalista número 1</em> para mim — acima do meu top 3.</blockquote>

    <p class="fade-up" style="--d:.18s" data-i18n="vision.p3">E nunca, em todo esse tempo, eu tinha visto alguém cantar demonstrando tanta emoção.</p>

    <section class="vision__top3 fade-up" style="--d:.22s">
      <h2 class="vision__top3-title" data-i18n="vision.top3.title">Meu top 3 de bandas</h2>
      <ul class="vision__bands">
        <li class="vision__band">
          <span class="vision__band-rank">01</span>
          <b>Linkin Park</b>
          <span data-i18n="vision.top3.lp">Duas vozes que moldaram o meu ouvido.</span>
        </li>
        <li class="vision__band">
          <span class="vision__band-rank">02</span>
          <b>System of a Down</b>
          <span data-i18n="vision.top3.soad">Caos calculado, groove e screaming.</span>
        </li>
        <li class="vision__band">
          <span class="vision__band-rank">03</span>
          <b>Korn</b>
          <span data-i18n="vision.top3.korn">Jonathan Davis — a voz que me fez procurar mais.</span>
        </li>
      </ul>
    </section>

    <p class="fade-up" style="--d:.26s" data-i18n="vision.p4">Se você conhece outras vozes assim, eu gostaria muito de indicação.</p>

    <aside class="vision__ask fade-up" style="--d:.3s">
      <h2 data-i18n="vision.ask.title">Me indique vocalistas assim</h2>
      <p data-i18n="vision.ask.body">Para mim, quem faz isso muito bem é o Jonathan Davis, do Korn. Mas o lugar dela no meu top 3 já está garantido — e ainda assim eu quero ouvir mais vozes assim. Se você tiver indicação, me manda.</p>
    </aside>
  </article>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- pagina: analise vocal (agrupada por musica) ---------- */
writePage('visao.html', visionPage());
}
