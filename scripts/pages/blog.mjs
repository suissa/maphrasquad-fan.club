import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateBlogPage() {
function blogPage() {
  return readFileSync(join(ROOT, 'src', 'assets', 'blog.html'), 'utf8')
    .replace('assets/styles.css', 'assets/styles.css?v=' + V.css)
    .replace('assets/blog.css', 'assets/blog.css?v=' + V.blogCss)
    .replace('assets/app.js', 'assets/app.js?v=' + V.app)
    .replace('assets/blog.js', 'assets/blog.js?v=' + V.blogJs);
}

writePage('blog.html', blogPage());
writePage('blog-articles.json', JSON.stringify(blogArticles));
}
