import * as shared from './shared.mjs';
const { ROOT, OUT, data, sugPath, suggestions, analysisPath, analysis, compilationPath, compilations, BLOG_DIR, blogFiles, blogArticles, MONTHS_PT, esc, pad, dur, compactPt, exactPt, agoPt, datePt, HEART_ICON, SEARCH_ICON, FLOURISH, CREST, FAVICON, header, footer, head, ASSETS_DIR, hashOf, V, totals, totalViews, analysisBySong, covers, rxItem, analysisItem, suggestionCard, GALLERY_SRC_DIR, galleryAlbums, galleryPhotos, galleryTagMapPath, galleryTagMap, blogSearchPosts, gallerySearchPosts, songSearchPosts, demoSearchPath, demoSearch, universalSearchIndex, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync, join, dirname, createHash, reactionCompilationsPage, prepareOutput, writePage } = shared;
export function generateBiographyPage() {
function bioPage() {
  const chronoSongs = [...data.songs].sort((a, b) => new Date(a.publish || 0) - new Date(b.publish || 0));
  const songRows = chronoSongs.map((s, idx) => {
    const thumb = 'assets/covers/' + esc(s.id) + '.jpg';
    return `        <tr>
          <td class="bio-table__num">${String(idx + 1).padStart(2, '0')}</td>
          <td>
            <a class="bio-table__song" href="${esc(s.key)}.html">
              <img src="${thumb}" alt="" loading="lazy" width="72" height="40" />
              <span><b>${esc(s.song)}</b><small>${esc(s.artist)}</small></span>
            </a>
          </td>
          <td><span data-date="${esc(s.publish || '')}">${esc(datePt(s.publish))}</span></td>
          <td class="bio-table__views"><span data-views="${s.views}" data-yt-id="${esc(s.id)}" data-views-mode="exact">${exactPt(s.views)}</span></td>
          <td class="bio-table__rx"><a href="${esc(s.key)}.html#reacoes">${exactPt(s.totalReactions)}</a></td>
        </tr>`;
  }).join('\n');

  const coverSumIds = chronoSongs.map((s) => s.id).join(',');

  return head('Biografia — maphrasquad', 'Biografia completa da MAPHRA baseada na Wikipédia, marcos históricos com 9 covers, tabela de lançamentos e visualizações, Kill or be Killed e o fim do Capítulo 1.') + `
${header('bio', '', '', { search: false })}
<main class="bio">
  <section class="bio__hero">
    <p class="bio__eyebrow fade-up" data-i18n="bio.eyebrow">Biografia · Wikipédia &amp; Marcos Históricos</p>
    <h1 class="bio__title fade-up" style="--d:.06s">MAPHRA</h1>
    <div class="hero__rule fade-up" style="--d:.12s">${FLOURISH}</div>
    <p class="bio__lead fade-up" style="--d:.16s" data-i18n="bio.lead">A trajetória sem precedentes da vocalista que redefiniu o impacto de covers na era digital — da estreia silenciosa em 2025 ao topo da Billboard e aos maiores festivais do rock mundial.</p>

    <div class="bio__stats fade-up" style="--d:.22s">
      <div class="stat"><b>9</b><span data-i18n="hero.stat.covers">Covers</span></div>
      <div class="stat"><b>107.538.526</b><span data-i18n="hero.stat.views">Visualizações</span></div>
      <div class="stat"><b>1.704</b><span data-i18n="hero.stat.reactions">Reações</span></div>
    </div>
  </section>

  <article class="bio__body">
    <section class="bio__card bio__card--milestone reveal" id="patamar">
      <h2 class="bio__h2" data-i18n="bio.milestone.title">Um patamar nunca visto anteriormente</h2>
      <p data-i18n="bio.milestone.p1" data-i18n-html="1">Com apenas <b>9 covers</b> publicados, <b>107.538.526 visualizações</b> somadas nessas faixas (ultrapassando <b>111 milhões de views totais</b> em seu canal no YouTube) e <b>1.704 vídeos de reação</b> catalogados em nossa base, os números de MAPHRA levantam uma pergunta inevitável: algum outro artista já havia alcançado esse conjunto de marcas apenas com covers?</p>
      <p data-i18n="bio.milestone.p2" data-i18n-html="1">Na história da indústria musical, bandas já consagradas chegaram às paradas com regravações isoladas — como <em>The Sound of Silence</em> (Disturbed) ou <em>Zombie</em> (Bad Wolves) — e criadores veteranos do YouTube acumularam grandes audiências após dezenas ou centenas de envios ao longo de muitos anos. Contudo, <b>nenhum artista independente com discografia exclusivamente baseada em apenas 9 covers</b> e zero álbuns autorais havia combinado mais de 107,5 milhões de visualizações, mais de 1.700 reações registradas, semanas consecutivas no <b>#1 da Billboard Hot Hard Rock Songs</b> e estreia ao vivo em grandes festivais dividindo o palco com nomes como Bring Me the Horizon e Ice Nine Kills. Diante de todos esses indicadores reunidos, <b>ela chegou a um patamar nunca visto anteriormente</b>.</p>
    </section>

    <section class="bio__wiki reveal" id="wikipedia">
      <div class="bio__wiki-head">
        <div>
          <span class="bio__tag" data-i18n="bio.wiki.badge">Enciclopédia</span>
          <h2 class="bio__h2" data-i18n="bio.wiki.title">Conteúdo da Wikipédia (en.wikipedia.org/wiki/Maphra)</h2>
        </div>
        <a class="pill pill--accent" href="https://en.wikipedia.org/wiki/Maphra" target="_blank" rel="noopener noreferrer" data-i18n="bio.wiki.sourceBtn">Ver artigo original ↗</a>
      </div>

      <div class="bio__wiki-grid">
        <div class="bio__wiki-main">
          <p data-i18n="bio.wiki.intro" data-i18n-html="1"><b>Maphra</b> (estilizada como <b>MAPHRA</b>) é uma cantora de música metal e pop. Contralto, destaca-se pela capacidade de transicionar rapidamente entre vocais limpos e agressivos (<em>harsh vocals</em>). É mais conhecida por sua versão cover de <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon. É representada pela <b>United Talent Agency (UTA)</b>. Seu nome completo e suas origens permanecem em sigilo e não foram revelados ao público.</p>

          <h3 class="bio__h3" data-i18n="bio.wiki.histTitle">História</h3>
          <p data-i18n="bio.wiki.hist1" data-i18n-html="1">A primeira música publicada por Maphra foi um cover de <em>&ldquo;Lovely&rdquo;</em>, de Billie Eilish e Khalid, lançado em fevereiro de 2025 (<em>lovely (re-imagined)</em>).</p>
          <p data-i18n="bio.wiki.hist2" data-i18n-html="1">Maphra alcançou seu grande rompimento com um vídeo no YouTube interpretando <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon. Sua versão ultrapassou 38 milhões de visualizações no YouTube (chegando a mais de 41 milhões nas medições mais recentes) e atraiu a atenção de criadores como <b>The Charismatic Voice</b> e <b>Anthony Vincent</b>. A faixa permaneceu em <b>1º ou 2º lugar na parada Billboard Hot Hard Rock Songs por nove semanas consecutivas</b>, um feito incomum para um cover de rock. Sua interpretação de <em>&ldquo;Circle with Me&rdquo;</em>, do Spiritbox, também entrou nas paradas (#5).</p>
          <p data-i18n="bio.wiki.hist3" data-i18n-html="1">Após publicar seu cover de <em>&ldquo;Silence&rdquo;</em>, do The Plot in You, o vocalista da banda, <b>Landon Tewers</b>, elogiou sua capacidade vocal comentando que nem ele mesmo conseguia alcançar as notas agudas tão bem quanto Maphra.</p>
          <p data-i18n="bio.wiki.hist4" data-i18n-html="1">Sua estreia nos palcos aconteceu em maio de 2026 no festival <b>Welcome to Rockville</b>, onde se apresentou com o <b>Ice Nine Kills</b> assumindo as partes de Mckenna Grace na estreia ao vivo de <em>&ldquo;Twisting The Knife&rdquo;</em>. Uma semana depois, Maphra cantou <em>&ldquo;Doomed&rdquo;</em> ao vivo ao lado do <b>Bring Me the Horizon</b> no festival <b>Sonic Temple</b>.</p>
          <p data-i18n="bio.wiki.hist5" data-i18n-html="1">Em novembro de 2026, seu canal no YouTube já superava <b>111.000.000 de visualizações totais</b>. Em maio de 2026, sua versão cover de <em>&ldquo;Doomed&rdquo;</em> já contabilizava mais de <b>19 milhões de reproduções no Spotify</b>.</p>

          <h3 class="bio__h3" data-i18n="bio.wiki.discTitle">Discografia — Singles (Wikipédia)</h3>
          <div class="bio-table-wrap">
            <table class="bio-table bio-table--compact">
              <thead>
                <tr>
                  <th data-i18n="bio.wiki.colTitle">Título</th>
                  <th data-i18n="bio.wiki.colYear">Ano</th>
                  <th data-i18n="bio.wiki.colPeak">US Hard Rock (Billboard)</th>
                  <th data-i18n="bio.wiki.colAlbum">Álbum</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>&ldquo;Lovely&rdquo;</b> <small>(re-imagined)</small></td>
                  <td>2025</td>
                  <td>—</td>
                  <td rowspan="3" data-i18n="bio.wiki.nonAlbum">Singles avulsos (sem álbum)</td>
                </tr>
                <tr>
                  <td><b>&ldquo;Doomed&rdquo;</b></td>
                  <td>2026</td>
                  <td class="bio-peak">#1</td>
                </tr>
                <tr>
                  <td><b>&ldquo;Circle with Me&rdquo;</b></td>
                  <td>2026</td>
                  <td class="bio-peak">#5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <aside class="bio__infobox" aria-label="Resumo enciclopédico">
          <div class="bio__infobox-head">
            <strong>MAPHRA</strong>
            <span data-i18n="bio.info.sub">Vocalista de Metal &amp; Pop</span>
          </div>
          <p class="bio__infobox-cap" data-i18n="bio.info.cap">Maphra ao vivo com Bring Me the Horizon no Sonic Temple 2026 (registro citado na Wikipédia).</p>
          <dl class="bio__dl">
            <div><dt data-i18n="bio.info.kGenres">Gêneros</dt><dd data-i18n="bio.info.vGenres">Metal, Pop</dd></div>
            <div><dt data-i18n="bio.info.kVoice">Registro vocal</dt><dd data-i18n="bio.info.vVoice">Contralto (clean &amp; harsh vocals)</dd></div>
            <div><dt data-i18n="bio.info.kInstr">Instrumento</dt><dd data-i18n="bio.info.vInstr">Vocais</dd></div>
            <div><dt data-i18n="bio.info.kYears">Atividade</dt><dd data-i18n="bio.info.vYears">2025–presente</dd></div>
            <div><dt data-i18n="bio.info.kAgency">Representação</dt><dd>United Talent Agency (UTA)</dd></div>
            <div><dt data-i18n="bio.info.kIdentity">Identidade</dt><dd data-i18n="bio.info.vIdentity">Nome civil e origem mantidos em sigilo</dd></div>
          </dl>
          <div class="bio__infobox-links">
            <a href="https://www.youtube.com/@MaphraMusic" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://www.instagram.com/maphramusic" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://en.wikipedia.org/wiki/Maphra" target="_blank" rel="noopener noreferrer">Wikipedia</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="bio__covers reveal" id="covers">
      <div class="bio__wiki-head">
        <div>
          <span class="bio__tag" data-i18n="bio.covers.badge">Catálogo Completo</span>
          <h2 class="bio__h2" data-i18n="bio.covers.title">Todos os Covers — Lançamento e Visualizações</h2>
          <p class="bio__sub" data-i18n="bio.covers.sub">Dados oficiais coletados pelo sistema (os mesmos exibidos nas páginas de reações e de cada cover), em ordem cronológica de lançamento.</p>
        </div>
      </div>

      <div class="bio-table-wrap">
        <table class="bio-table">
          <thead>
            <tr>
              <th>#</th>
              <th data-i18n="bio.covers.colCover">Cover</th>
              <th data-i18n="bio.covers.colDate">Data de lançamento</th>
              <th class="bio-table__views" data-i18n="bio.covers.colViews">Visualizações</th>
              <th class="bio-table__rx" data-i18n="bio.covers.colRx">Reações</th>
            </tr>
          </thead>
          <tbody>
${songRows}
          </tbody>
          <tfoot>
            <tr>
              <td>—</td>
              <td><b data-i18n="bio.covers.totalLabel">Total nos 9 covers</b></td>
              <td data-i18n="bio.covers.period">Set 2025 — Nov 2026</td>
              <td class="bio-table__views"><b data-live-sum="${coverSumIds}">${exactPt(totalViews)}</b></td>
              <td class="bio-table__rx"><b>${exactPt(totals.reactions)}</b></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>

    <section class="bio__card reveal" id="kill-or-be-killed">
      <span class="bio__tag" data-i18n="bio.jutes.badge">Penúltimo Cover</span>
      <h2 class="bio__h2" data-i18n="bio.jutes.title">Jutes - Kill or be Killed (MAPHRA Vocal Cover)</h2>
      <p data-i18n="bio.jutes.p1" data-i18n-html="1">O penúltimo cover lançado pela artista — <a href="kill-or-be-killed.html"><b>Jutes - Kill or be Killed (MAPHRA Vocal Cover)</b></a> — alcançou cerca de <b>8,8 milhões de visualizações</b>, superando em mais de cinco vezes o <a href="https://www.youtube.com/watch?v=Pov20hzD6v4" target="_blank" rel="noopener noreferrer"><b>vídeo original oficial de Jutes</b></a>, lançado há aproximadamente 1 ano e que soma cerca de <b>1,7 milhão de visualizações</b>.</p>
      <p data-i18n="bio.jutes.p2" data-i18n-html="1">O impacto foi tão grande que o próprio <b>Jutes comentou em uma rede social da MAPHRA afirmando que agora aquela música era dela</b> — um reconhecimento raro vindo diretamente do autor da faixa original.</p>
    </section>

    <section class="bio__card reveal" id="chapter-1">
      <span class="bio__tag" data-i18n="bio.last.badge">Último Cover &amp; Horizonte 2027</span>
      <h2 class="bio__h2" data-i18n="bio.last.title">Take Me Back To Eden — O Fim do Capítulo 1</h2>
      <p data-i18n="bio.last.p1" data-i18n-html="1">Em seu último lançamento até aqui, o cover de <a href="https://www.youtube.com/watch?v=ILR4LQiLDE4" target="_blank" rel="noopener noreferrer"><b>Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)</b></a> (<a href="take-me-back-to-eden.html">ver página do cover e reações</a>), uma mensagem exibida ao final do vídeo anuncia o <b>encerramento do Capítulo 1</b>.</p>
      <p data-i18n="bio.last.p2" data-i18n-html="1">Tudo indica que esse desfecho do Capítulo 1 deve decretar o fim do ciclo exclusivo de lançamentos de covers e abrir caminho para que, em <b>2027</b>, sejam finalmente atendidas as preces da maioria dos criadores de conteúdo que reagiram aos seus vídeos e desejaram ouvir <b>algo autoral dela</b>.</p>
    </section>

    <blockquote class="vision__quote bio__closing-quote reveal" data-i18n="bio.closingQuote">Estamos testemunhando a jornada e ascenção de uma futura estrela da música</blockquote>

    <section class="bio__refs reveal" id="referencias">
      <h3 class="bio__h3" data-i18n="bio.refs.title">Referências citadas na Wikipédia</h3>
      <ol class="bio__ref-list">
        <li><a href="https://kulturnews.de/youtube-phaenomen-maphra-mischt-die-metal-szene-auf/" target="_blank" rel="noopener noreferrer">Schumacher, Louisa (30 abr. 2026). &ldquo;YouTube-Phänomen Maphra mischt die Metal-Szene auf&rdquo;. <em>kulturnews.de</em>.</a></li>
        <li><a href="https://www.unitedtalent.com/talent/music/maphra" target="_blank" rel="noopener noreferrer">United Talent Agency — Roster: &ldquo;Maphra&rdquo;.</a></li>
        <li><a href="https://web.de/magazine/unterhaltung/internet/hype-metal-saengerin-ki-42039092" target="_blank" rel="noopener noreferrer">Stüwe, Christian (3 abr. 2026). &ldquo;Hype um Metal-Sängerin: Gibt es sie wirklich oder ist es eine KI?&rdquo;. <em>web.de magazine</em>.</a></li>
        <li><a href="https://www.allmusic.com/artist/maphra-mn0005010370" target="_blank" rel="noopener noreferrer">Monger, James Christopher. &ldquo;Maphra Songs, Albums, Reviews, Bio &amp; More&rdquo;. <em>AllMusic</em>.</a></li>
        <li><a href="https://www.kerrang.com/bring-me-the-horizon-doomed-maphra-vocal-cover-billboard-hot-hard-rock-songs-chart-number-one" target="_blank" rel="noopener noreferrer">Garner, Emily (25 mar. 2026). &ldquo;Maphra's viral BMTH cover is Number One in Billboard's Hot Hard Rock...&rdquo;. <em>Kerrang!</em>.</a></li>
        <li><a href="https://www.billboard.com/pro/maphra-bring-me-the-horizon-cover-hot-hard-rock-songs-chart/" target="_blank" rel="noopener noreferrer">Rutherford, Kevin (26 mar. 2026). &ldquo;Maphra's Bring Me the Horizon Cover Rules Hot Hard Rock Songs Chart&rdquo;. <em>Billboard</em>.</a></li>
        <li><a href="https://bluntmag.com.au/music/ice-nine-kills-twisting-the-knife-live-maphra/" target="_blank" rel="noopener noreferrer">Tepper, Ned (12 mai. 2026). &ldquo;Ice Nine Kills Bring Viral Newcomer Maphra Onstage For Live Debut Of 'Twisting The Knife'&rdquo;. <em>Blunt Magazine</em>.</a></li>
        <li><a href="https://rocksound.tv/news/watch-bring-me-the-horizon-bring-out-maphra-for-doomed-at-sonic-temple" target="_blank" rel="noopener noreferrer">Rogers, Jack (18 mai. 2026). &ldquo;Watch: Bring Me The Horizon Bring Out Maphra For 'Doomed' At Sonic Temple&rdquo;. <em>Rock Sound</em>.</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Maphra" target="_blank" rel="noopener noreferrer">Wikipedia contributors. &ldquo;Maphra&rdquo;. <em>Wikipedia, The Free Encyclopedia</em>.</a></li>
      </ol>
    </section>
  </article>
</main>
${footer()}
<script src="assets/app.js?v=${V.app}"></script>
<script src="assets/live-views.js?v=${V.live}"></script>
<script src="assets/track.js?v=${V.track}"></script>
<script src="assets/embers.js?v=${V.embers}"></script>
</body>
</html>`;
}

/* ---------- photo gallery albums (images/gallery/<album-name>) ---------- */
writePage('biografia.html', bioPage());
}
