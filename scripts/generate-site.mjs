/**
 * Gerador modular do site: uma pagina por modulo em `scripts/pages/`.
 *
 * Ordem importa: `prepareOutput()` limpa o destino ANTES de qualquer modulo ser
 * importado, porque os modulos escrevem no proprio import. Antes disso, cada
 * gerador apagava o diretorio ao ser chamado e so as ultimas paginas sobreviviam.
 *
 * Destino: `dist/` ou o caminho em `MAPHRA_OUT` (usado pelo verify modular para
 * nao sobrescrever o site publicado).
 */
import { prepareOutput } from './pages/shared.mjs';

prepareOutput();

const PAGES = [
  './pages/assets.mjs',
  './pages/index.mjs',
  './pages/watch.mjs',
  './pages/vision.mjs',
  './pages/analysis.mjs',
  './pages/compilations.mjs',
  './pages/technical-redirect.mjs',
  './pages/suggestions.mjs',
  './pages/biography.mjs',
  './pages/gallery.mjs',
  './pages/blog.mjs',
  './pages/search.mjs',
  './pages/forum.mjs',
  './pages/official-updates.mjs',
  './pages/account.mjs',
  './pages/profile.mjs',
  './pages/public-profile.mjs',
  './pages/maphra-growthz.mjs',
  './pages/rankings.mjs'
];

for (const path of PAGES) {
  const module = await import(path);
  for (const [name, value] of Object.entries(module)) {
    if (typeof value === 'function' && name.startsWith('generate')) value();
  }
}

// paginas de hub: recebem head/header/footer/hubCss e escrevem o proprio arquivo
const { challengesPage } = await import('./pages/challenges.mjs');
const { invitesPage } = await import('./pages/invites.mjs');
const { officialLikesPage } = await import('./pages/maphra-like.mjs');
const { head, header, footer, V, writePage } = await import('./pages/shared.mjs');
const hub = { head, header, footer, hubCss: V.hubCss };
writePage('desafios.html', challengesPage(hub));
writePage('convites.html', invitesPage(hub));
writePage('maphra-like.html', officialLikesPage(hub));

console.log('Site pages generated through individual page generators.');
