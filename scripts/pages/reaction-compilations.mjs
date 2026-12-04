const MATCH = /MAPHRA's\s+"([^"]+\s+\([^)]+ Vocal Cover\))"/i;
const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

export function reactionCompilationsPage({ head, header, footer, videos }) {
  const items = videos.filter((v) => MATCH.test(v.title));
  const cards = items.map((v, i) => {
    const label = 'MAPHRA\'s "' + v.song + ' (' + v.band + ' Vocal Cover)"';
    const embed = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?rel=0';
    const thumb = 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg';
    return '<article class="compilation-card reveal" style="--d:' + (Math.min(i,8)*.06) + 's">' +
      '<button class="rx__media compilation-card__media" type="button" data-embed="' + esc(embed) + '" aria-label="Play ' + esc(label) + '">' +
      '<img src="' + thumb + '" alt="' + esc(v.title) + '" loading="lazy" width="480" height="270"><span class="rx__play"></span></button>' +
      '<div class="compilation-card__body"><p class="compilation-card__eyebrow">REACTION COMPILATION · ' + String(i+1).padStart(2,'0') + '</p>' +
      '<h2>' + esc(label) + '</h2><p class="compilation-card__source">' + esc(v.title) + '</p>' +
      '<a href="' + esc(v.url) + '" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>';
  }).join('\n');
  return head('Reaction Compilations — maphrasquad','Reaction compilations from Steve Bollocks featuring MAPHRA vocal covers.') +
    header('', null, null, { search: false }) +
    '<main class="compilations-page"><section class="compilations-hero"><p class="compilations-kicker">MAPHRA SQUAD · COMMUNITY ARCHIVE</p>' +
    '<h1>Reaction Compilations</h1><p>Creators reacting to MAPHRA vocal covers, gathered in one place.</p>' +
    '<div class="compilations-count"><strong>' + items.length + '</strong><span>videos found</span></div></section>' +
    '<section class="compilations-grid" aria-label="Reaction compilations">' + (cards || '<p class="compilations-empty">No matching compilations found.</p>') + '</section>' +
    '<p class="compilations-attribution">Videos published by <a href="https://www.youtube.com/@stevebollocks" target="_blank" rel="noopener noreferrer">Steve Bollocks</a>. Content remains hosted on YouTube and belongs to its creators.</p></main>' +
    footer() + '<link rel="stylesheet" href="assets/reaction-compilations.css"><script src="assets/app.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}