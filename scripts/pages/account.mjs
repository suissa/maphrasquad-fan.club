import * as shared from './shared.mjs';
const { ROOT, OUT, V, covers, readFileSync, writeFileSync, join } = shared;
export function generateAccountPage() {
// pagina de conta (login do visitante) — template com hash de cache
const contaTemplate = readFileSync(join(ROOT, 'src', 'assets', 'conta.html'), 'utf8');
writeFileSync(join(OUT, 'conta.html'), contaTemplate
  .replace('assets/conta.css', 'assets/conta.css?v=' + V.contaCss)
  .replace('assets/account.css', 'assets/account.css?v=' + V.accountCss)
  .replace('assets/conta.js', 'assets/conta.js?v=' + V.contaJs)
  .replace('assets/country-select.js', 'assets/country-select.js?v=' + V.countrySelectJs)
  .replace('assets/alias.js', 'assets/alias.js?v=' + V.aliasJs));
}
