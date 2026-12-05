export function invitesPage({ head, header, footer, hubCss }) {
  return head(
    'Convites e indicações — maphrasquad',
    'Entre com um código de convite, gere o seu e acompanhe as indicações aprovadas.',
    '', '',
    `<link rel="stylesheet" href="assets/hub.css?v=${hubCss}" />`
  ) +
    header('invites', null, null, { search: false }) +
    `<main class="hub">
  <section class="hub__hero">
    <p class="hub__kicker">MAPHRA SQUAD · INVITES</p>
    <h1 class="hub__title">Convites e indicações</h1>
    <p class="hub__lead">O fã-clube cresce por convite: quem já está dentro gera um código, quem chega pede o convite. A indicação só conta depois da aprovação — assim ninguém infla número com autoindicação.</p>
  </section>

  <section class="hub__section">
    <h2>Tenho um código</h2>
    <form class="hub-form" id="claim-form">
      <div>
        <label for="claim-code">Código do convite</label>
        <input id="claim-code" name="code" maxlength="16" placeholder="EX.: 7KQ4M2XB" autocomplete="off" style="text-transform:uppercase" />
      </div>
      <button class="hub-btn" type="submit">Pedir convite</button>
    </form>
    <p class="hub-status" id="claim-status" role="status" aria-live="polite"></p>
  </section>

  <section class="hub__section">
    <h2>Meus convites</h2>
    <div id="mine-gate" class="hub-gate" hidden>
      <p>Para gerar e acompanhar seus convites, <a href="conta.html">entre na sua conta</a>.</p>
    </div>
    <div id="mine-app" hidden>
      <button class="hub-btn" type="button" id="invite-create">Gerar convite</button>
      <div id="invite-box"></div>
      <div class="hub-summary" id="invite-summary"></div>
      <p class="hub-status" id="invite-status" role="status" aria-live="polite"></p>
    </div>
  </section>
</main>` +
    footer() +
    '<script src="assets/app.js"></script><script src="assets/invites.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}
