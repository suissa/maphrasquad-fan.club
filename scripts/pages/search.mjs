import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateSearchPage() {
function searchPage() {
  return head('Universal Search — MAPHRA SQUAD', 'Search posts, photos, covers, reactions, and blog articles by text or hashtag.') + `
${header('', '', '', { search: true })}
<main class="blog-page"><p class="bio__tag">MAPHRA SQUAD</p><h1 class="blog-heading">Universal Search</h1><p>Search by text or hashtag, for example <b>#MAPHRA</b>, <b>#Doomed</b>, or <b>#VocalCover</b>.</p><div id="search-page-results"></div></main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script></body></html>`;
}

writePage('buscar.html', searchPage());
writePage('assets/search-index.json', JSON.stringify(universalSearchIndex).replace(/</g, '\\u003c'));
}
