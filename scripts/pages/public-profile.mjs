import * as shared from './shared.mjs';
const { ROOT, OUT, V, covers, readFileSync, writeFileSync, join } = shared;
export function generatePublicProfilePage() {
// pagina publica do perfil — servida na rota /{nick} pela API
const perfilPublicTemplate = readFileSync(join(ROOT, 'src', 'assets', 'perfil-public.html'), 'utf8');
writeFileSync(join(OUT, 'perfil-public.html'), perfilPublicTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/perfil.css', 'assets/perfil.css?v=' + V.perfilCss)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/share.js', 'assets/share.js?v=' + V.shareJs)
  .replace('assets/perfil-public.js', 'assets/perfil-public.js?v=' + V.perfilPublicJs));
}
