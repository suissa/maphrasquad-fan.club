import * as shared from './shared.mjs';
const { ROOT, OUT, data, suggestions, analysis, compilations, blogArticles, V, totals, covers, galleryAlbums, GALLERY_SRC_DIR, perfilCss, contaCss, accountCss, countrySelectJs, aliasJs, shareJs, timelineJs, socialJs, perfilJs, perfilPublicJs, blogCss, app, searchJs, forumCss, forumJs, officialUpdatesCss, officialUpdatesJs, galleryJs, live, track, embers, three, logoDesktop, logoMark, brazilFlag, euaFlag, readFileSync, copyFileSync, join, mkdirSync, readdirSync, writePage } = shared;
export function generateAssets() {
copyFileSync(join(ROOT, 'src', 'assets', 'styles.css'), join(OUT, 'assets', 'styles.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'reaction-compilations.css'), join(OUT, 'assets', 'reaction-compilations.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'blog.js'), join(OUT, 'assets', 'blog.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'blog.css'), join(OUT, 'assets', 'blog.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'universal-search.js'), join(OUT, 'assets', 'universal-search.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'official-updates.js'), join(OUT, 'assets', 'official-updates.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'official-updates.css'), join(OUT, 'assets', 'official-updates.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'forum.js'), join(OUT, 'assets', 'forum.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'forum.css'), join(OUT, 'assets', 'forum.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'app.js'), join(OUT, 'assets', 'app.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'carousel.js'), join(OUT, 'assets', 'carousel.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'embers.js'), join(OUT, 'assets', 'embers.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'favorites.js'), join(OUT, 'assets', 'favorites.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'community.js'), join(OUT, 'assets', 'community.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'live-views.js'), join(OUT, 'assets', 'live-views.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'track.js'), join(OUT, 'assets', 'track.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'conta.js'), join(OUT, 'assets', 'conta.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'conta.css'), join(OUT, 'assets', 'conta.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil.js'), join(OUT, 'assets', 'perfil.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil.css'), join(OUT, 'assets', 'perfil.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'perfil-public.js'), join(OUT, 'assets', 'perfil-public.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'account.css'), join(OUT, 'assets', 'account.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'country-select.js'), join(OUT, 'assets', 'country-select.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'alias.js'), join(OUT, 'assets', 'alias.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'timeline.js'), join(OUT, 'assets', 'timeline.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'social.js'), join(OUT, 'assets', 'social.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'share.js'), join(OUT, 'assets', 'share.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'gallery.js'), join(OUT, 'assets', 'gallery.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'brazil-flag.png'), join(OUT, 'assets', 'brazil-flag.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'eua-flag.png'), join(OUT, 'assets', 'eua-flag.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'logo-desktop-thrash-flat.png'), join(OUT, 'assets', 'logo-desktop-thrash-flat.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'logo-mark-thrash-flat.png'), join(OUT, 'assets', 'logo-mark-thrash-flat.png'));
copyFileSync(join(ROOT, 'src', 'assets', 'vendor', 'three.module.js'), join(OUT, 'assets', 'vendor', 'three.module.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'rankings.js'), join(OUT, 'assets', 'rankings.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'rankings.css'), join(OUT, 'assets', 'rankings.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'hub.css'), join(OUT, 'assets', 'hub.css'));
copyFileSync(join(ROOT, 'src', 'assets', 'challenges.js'), join(OUT, 'assets', 'challenges.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'invites.js'), join(OUT, 'assets', 'invites.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'maphra-like.js'), join(OUT, 'assets', 'maphra-like.js'));
copyFileSync(join(ROOT, 'src', 'assets', 'maphra-sonic-temple.jpg'), join(OUT, 'assets', 'maphra-sonic-temple.jpg'));
mkdirSync(join(OUT, 'assets', 'fonts'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'src', 'assets', 'fonts'))) {
  copyFileSync(join(ROOT, 'src', 'assets', 'fonts', f), join(OUT, 'assets', 'fonts', f));
}
for (const f of readdirSync(join(ROOT, 'src', 'assets', 'covers'))) {
  copyFileSync(join(ROOT, 'src', 'assets', 'covers', f), join(OUT, 'assets', 'covers', f));
}
for (const album of galleryAlbums) {
  const targetDir = join(OUT, 'assets', 'gallery', album.id);
  mkdirSync(targetDir, { recursive: true });
  for (const photo of album.photos) {
    const filename = photo.id.slice(album.id.length + 1);
    copyFileSync(join(GALLERY_SRC_DIR, album.id, filename), join(targetDir, filename));
  }
}
}
