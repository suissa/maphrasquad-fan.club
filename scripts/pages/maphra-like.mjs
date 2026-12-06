export function officialLikesPage({ head, header, footer, hubCss }) {
  return head(
    'MAPHRA LIKE — maphrasquad',
    'Registre a interação feita nos perfis oficiais da MAPHRA e acompanhe a revisão da prova.',
    '', '',
    `<link rel="stylesheet" href="assets/hub.css?v=${hubCss}" />`
  ) +
    header('maphra-like', null, null, { search: false }) +
    `<main class="hub">
  <section class="hub__hero">
    <p class="hub__kicker">MAPHRA SQUAD · GROWTH</p>
    <h1 class="hub__title">MAPHRA LIKE</h1>
    <p class="hub__lead">Reconhecimento de interação oficial verificada: curta, comente ou reaja no perfil oficial da MAPHRA na plataforma que você usa e registre o link aqui. Nada é creditado automaticamente — uma pessoa confere a prova antes de liberar qualquer recompensa.</p>
    <p class="hub__lead hub-muted">Uma interação por alvo. A prova precisa ser um link <b>https</b> do próprio perfil da plataforma escolhida.</p>
  </section>

  <section class="hub__section">
    <h2>Registrar interação</h2>
    <form class="hub-form" id="like-form">
      <div class="hub-form__row">
        <div>
          <label for="like-account">Plataforma oficial</label>
          <select id="like-account" name="account">
            <option value="instagram">Instagram</option>
            <option value="x">X / Twitter</option>
            <option value="youtube">YouTube</option>
            <option value="tiktok">TikTok</option>
          </select>
        </div>
        <div>
          <label for="like-target">O que você interagiu no site</label>
          <select id="like-target" name="targetType">
            <option value="post">Publicação</option>
            <option value="comment">Comentário</option>
            <option value="reaction">Reaction</option>
            <option value="topic">Tópico do fórum</option>
            <option value="ranking">Conteúdo do ranking</option>
            <option value="gallery">Foto da galeria</option>
          </select>
        </div>
      </div>
      <div>
        <label for="like-target-id">Identificador do alvo</label>
        <input id="like-target-id" name="targetId" maxlength="120" required placeholder="Ex.: doomed, tópico do fórum, id da foto…" />
      </div>
      <div>
        <label for="like-proof">Link da prova</label>
        <input id="like-proof" name="proofUrl" type="url" maxlength="400" required placeholder="https://www.instagram.com/p/…" />
      </div>
      <button class="hub-btn" type="submit">Registrar interação</button>
    </form>
    <p class="hub-status" id="like-status" role="status" aria-live="polite"></p>
  </section>

  <section class="hub__section">
    <h2>Meus envios</h2>
    <ul class="hub-entries" id="like-list">
      <li class="hub-empty">Carregando…</li>
    </ul>
    <p class="hub-muted">A recompensa em MaphraGrowthz só aparece depois da aprovação; o valor é definido na revisão.</p>
  </section>
</main>` +
    footer() +
    '<script src="assets/app.js"></script><script src="assets/maphra-like.js"></script><script src="assets/track.js"></script><script src="assets/embers.js"></script></body></html>';
}
