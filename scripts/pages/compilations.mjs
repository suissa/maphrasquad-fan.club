import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateCompilationsPage() {
function compilationsPage() {
  return reactionCompilationsPage({ head, header, footer, videos: compilations })
    .replace('</head>', '<link rel="stylesheet" href="assets/reaction-compilations.css?v=' + V.compilationsCss + '" /></head>')
    .replace('<link rel="stylesheet" href="assets/reaction-compilations.css" />', '');
}

/* ---------- redirect legado: analises-tecnicas.html -> analise-vocal.html ---------- */
writePage('reaction-compilations.html', compilationsPage());
}
