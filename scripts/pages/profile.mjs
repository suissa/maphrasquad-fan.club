import * as shared from './shared.mjs';
const { ROOT, OUT, V, covers, readFileSync, writeFileSync, join } = shared;
export function generateProfilePage() {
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
}
