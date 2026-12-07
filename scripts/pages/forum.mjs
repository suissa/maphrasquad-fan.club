import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateForumPage() {
function forumPage() {
  // O fórum agora é React (`/app/forum/`). Este arquivo só existe para os
  // links antigos (`forum.html`) não quebrarem: redireciona para a rota do app.
  return `<!DOCTYPE html>
<html lang="pt-BR" data-theme="thrash">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>Fórum — MAPHRA SQUAD</title>
<meta name="robots" content="noindex, follow" />
<meta http-equiv="refresh" content="0; url=/app/forum/" />
<link rel="canonical" href="/app/forum/" />
<link rel="stylesheet" href="assets/styles.css?v=${V.css}" />
<script>location.replace('/app/forum/' + location.search + location.hash);</script>
</head>
<body>
<main class="blog-page">
<p class="bio__tag">MAPHRA SQUAD</p>
<h1 class="blog-heading">Fórum</h1>
<p>O fórum agora faz parte do app: <a href="/app/forum/">abrir o fórum</a>.</p>
</main>
</body>
</html>`;
}

writePage('forum.html', forumPage());
}
