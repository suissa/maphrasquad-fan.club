import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateTechnicalRedirect() {
function technicalAnalysisRedirect() {
  return `<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="utf-8" />
<meta http-equiv="refresh" content="0; url=analise-vocal.html" />
<link rel="icon" href="${FAVICON}" />
<link rel="canonical" href="analise-vocal.html" />
<title>Análise vocal — maphrasquad</title>
</head>
<body>
<p>Redirecionando para <a href="analise-vocal.html">Análise vocal</a>...</p>
</body>
</html>`;
}

/* ---------- pagina: musicas para cover ---------- */
writePage('analises-tecnicas.html', technicalAnalysisRedirect());
}
