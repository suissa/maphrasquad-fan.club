export function challengesPage({ head, header, footer, hubCss }) {
  return head(
    'Desafios da comunidade — maphrasquad',
    'Visual Challenge e Vocal Challenge: inscreva sua criação, vote nas aprovadas e acompanhe o resultado.',
    '', '',
    `<link rel="stylesheet" href="assets/hub.css?v=${hubCss}" />`
  ) +
    header('challenges', null, null, { search: false }) +
    `<main class="hub">
  <section class="hub__hero">
    <p class="hub__kicker">MAPHRA SQUAD · COMMUNITY CHALLENGES</p>
    <h1 class="hub__title">Desafios da comunidade</h1>
    <p class="hub__lead">Duas categorias que nunca se misturam: <b>Visual Challenge</b> para artes, maquiagem e edição, e <b>Vocal Challenge</b> para covers cantados. Cada pessoa inscreve uma criação por desafio e vota de 1 a 5 nas aprovadas — sem votar na própria.</p>
  </section>

  <section class="hub__section">
    <h2>Desafios</h2>
    <div id="ch-list" data-challenges-list>
      <p class="hub-empty">Carregando desafios…</p>
    </div>
    <p class="hub-status" id="ch-status" role="status" aria-live="polite"></p>
  </section>
</main>` +
    footer() +
    '<script src="assets/app.js"></script><script src="assets/challenges.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}
