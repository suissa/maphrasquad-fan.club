import * as shared from './shared.mjs';
const { ROOT, OUT, data, suggestions, analysis, compilations, blogArticles, V, totals, covers, galleryAlbums, GALLERY_SRC_DIR, perfilCss, contaCss, accountCss, countrySelectJs, aliasJs, shareJs, timelineJs, socialJs, perfilJs, perfilPublicJs, blogCss, app, searchJs, forumCss, forumJs, officialUpdatesCss, officialUpdatesJs, galleryJs, live, track, embers, three, logoDesktop, logoMark, brazilFlag, euaFlag, readFileSync, copyFileSync, join, mkdirSync, readdirSync, writePage, writeFileSync } = shared;
export function generateAccountPages() {
// pagina de conta (login do visitante) — template com hash de cache
const contaTemplate = readFileSync(join(ROOT, 'src', 'assets', 'conta.html'), 'utf8');
writeFileSync(join(OUT, 'conta.html'), contaTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/account.css', 'assets/account.css?v=' + V.accountCss)
  .replace('assets/conta.js', 'assets/conta.js?v=' + V.contaJs)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/alias.js', 'assets/alias.js?v=' + V.aliasJs));

// pagina de perfil (ranking, artes, momentos) — template + catalogo de covers
const perfilTemplate = readFileSync(join(ROOT, 'src', 'assets', 'perfil.html'), 'utf8');
const perfilSongs = JSON.stringify(covers.map((c) => ({
  id: c.id, key: c.key, title: c.title, artist: c.artist, song: c.song
})));
writeFileSync(join(OUT, 'perfil.html'), perfilTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/account.css', 'assets/account.css?v=' + V.accountCss)
  .replace('assets/perfil.css', 'assets/perfil.css?v=' + V.perfilCss)
  .replace('assets/perfil.js', 'assets/perfil.js?v=' + V.perfilJs)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/alias.js', 'assets/alias.js?v=' + V.aliasJs)
  .replace('assets/share.js', 'assets/share.js?v=' + V.shareJs)
  .replace('assets/timeline.js', 'assets/timeline.js?v=' + V.timelineJs)
  .replace('assets/social.js', 'assets/social.js?v=' + V.socialJs)
  .replace('<script type="application/json" id="covers-data">[]</script>',
    '<script type="application/json" id="covers-data">' + perfilSongs + '</script>'));

// pagina publica do perfil — servida na rota /{nick} pela API
const perfilPublicTemplate = readFileSync(join(ROOT, 'src', 'assets', 'perfil-public.html'), 'utf8');
writeFileSync(join(OUT, 'perfil-public.html'), perfilPublicTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/perfil.css', 'assets/perfil.css?v=' + V.perfilCss)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/share.js', 'assets/share.js?v=' + V.shareJs)
  .replace('assets/perfil-public.js', 'assets/perfil-public.js?v=' + V.perfilPublicJs));
}
