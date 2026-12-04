import { parseCompilationTitle } from '../lib/compilations.mjs';

const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

export function reactionCompilationsPage({ head, header, footer, videos }) {
  const items = videos
    .map((v) => { const parsed = parseCompilationTitle(v.title); return parsed ? { ...v, ...parsed } : null; })
    .filter(Boolean);
  const cards = items.map((v, i) => {
    const label = 'MAPHRA\'s "' + v.song + ' (' + v.band + ' Vocal Cover)"';
    const embed = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?rel=0';
    const thumb = 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg';
    return '<article class="compilation-card reveal" style="--d:' + (Math.min(i,8)*.06) + 's">' +
      '<button class="rx__media compilation-card__media" type="button" data-embed="' + esc(embed) + '" aria-label="Play ' + esc(label) + '">' +
      '<img src="' + thumb + '" alt="' + esc(v.title) + '" loading="lazy" width="480" height="270"><span class="rx__play"></span></button>' +
      '<div class="compilation-card__body"><p class="compilation-card__eyebrow">REACTION COMPILATION · ' + String(i+1).padStart(2,'0') + '</p>' +
      '<h2>' + esc(label) + '</h2><p class="compilation-card__source">' + esc(v.title) + '</p>' +
      '<a href="' + esc(v.url) + '" target="_blank" rel="noopener noreferrer">Assistir no YouTube ↗</a></div></article>';
  }).join('\n');
  return head('Reaction Compilations — maphrasquad','Reaction compilations from Steve Bollocks featuring MAPHRA vocal covers.') +
    header('compilations', null, null, { search: false }) +
    '<main class="compilations-page"><section class="compilations-hero"><p class="compilations-kicker">MAPHRA SQUAD · COMMUNITY ARCHIVE</p>' +
    '<h1>Reaction Compilations</h1><p>Compilações de criadores reagindo aos covers vocais da MAPHRA, reunidas em um só lugar.</p>' +
    '<div class="compilations-count"><strong>' + items.length + '</strong><span>vídeos encontrados</span></div></section>' +
    '<section class="compilations-grid" aria-label="Reaction compilations">' + (cards || '<p class="compilations-empty">Nenhuma compilação corresponde ao padrão definido.</p>') + '</section>' +
    '<p class="compilations-attribution">Vídeos publicados por <a href="https://www.youtube.com/@stevebollocks" target="_blank" rel="noopener noreferrer">Steve Bollocks</a>. Todo o conteúdo permanece hospedado no YouTube e pertence aos respectivos criadores.</p></main>' +
    footer() + '<script src="assets/app.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}