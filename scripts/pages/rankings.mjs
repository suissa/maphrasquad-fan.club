import * as shared from './shared.mjs';
const { data, esc, head, header, footer, V, writePage } = shared;

/** Pagina de rankings de conteudo (analise tecnica, remix, mashup). */
export function generateRankingsPage() {
function rankingsPage() {
  const songOptions = [...data.songs]
    .sort((a, b) => String(a.title).localeCompare(String(b.title)))
    .map((s) => `<option value="${esc(s.key)}">${esc(s.title)}</option>`)
    .join('');
  return head('Rankings — maphrasquad', 'Rankings independentes de analises tecnicas, remixes e mashups da comunidade MAPHRA, avaliados de 1 a 5 estrelas.')
    .replace('</head>', '<link rel="stylesheet" href="assets/rankings.css?v=' + V.rankingsCss + '" /></head>')
    + header('rankings', null, null, { search: false }) + `
<main class="rankings">
  <section class="rankings-hero">
    <h1 data-i18n="rankings.title">Rankings da comunidade</h1>
    <p data-i18n="rankings.lead">Três rankings independentes — análise técnica, remix e mashup — avaliados de 1 a 5 estrelas por quem assiste. Posição e estrelas não somam pontos nem visualizações do YouTube.</p>
  </section>
  <div class="rankings-tabs" role="tablist" data-rankings-tabs>
    <button type="button" role="tab" data-kind="technical_analysis" class="is-active" data-i18n="rankings.tabAnalysis">Análises técnicas</button>
    <button type="button" role="tab" data-kind="remix" data-i18n="rankings.tabRemix">Remixes</button>
    <button type="button" role="tab" data-kind="mashup" data-i18n="rankings.tabMashup">Mashups</button>
  </div>
  <div class="rankings-filter">
    <select data-rankings-song aria-label="Filtrar por música" id="rankings-song">
      <option value="" data-i18n="rankings.allSongs">Todas as músicas</option>
      ${songOptions}
    </select>
  </div>
  <p class="rankings-status" data-rankings-status role="status" aria-live="polite"></p>
  <section class="rankings-list" data-rankings-list aria-live="polite"></section>
  <form class="rankings-form" data-rankings-form>
    <h2 data-i18n="rankings.submitTitle">Indicar um conteúdo</h2>
    <input name="title" maxlength="140" required placeholder="Título" aria-label="Título" data-i18n-placeholder="rankings.fieldTitle" />
    <input name="author" maxlength="60" required placeholder="Autoria / canal" aria-label="Autoria" data-i18n-placeholder="rankings.fieldAuthor" />
    <input name="url" type="url" maxlength="300" required placeholder="https://…" aria-label="Link" />
    <select name="songKeys" multiple size="6" aria-label="Músicas" data-rankings-songs>
      ${songOptions}
    </select>
    <p class="rankings-hint" data-i18n="rankings.songsHint">Opcional: marque as músicas que aparecem no vídeo (um mashup pode ter várias).</p>
    <button type="submit" data-i18n="rankings.submit">Enviar para o ranking</button>
  </form>
</main>` + footer()
    + '<script src="assets/app.js"></script><script src="assets/rankings.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}

writePage('rankings.html', rankingsPage());
}
