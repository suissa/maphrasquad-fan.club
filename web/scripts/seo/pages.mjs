/**
 * Paginas do site estatico gerado.
 *
 * Cada funcao devolve `{ path, html }`. O conteudo e escrito no HTML — nao ha
 * "carregando..." esperando JS — para que Google, Bing, ChatGPT, Perplexity e
 * afins leiam tudo.
 */
import { SEO, absolute, compact, coverPath, datePt, duration, esc, isoDate, num } from './config.mjs';
import { breadcrumbs, renderHead, renderPage, relatedLinks } from './html.mjs';

const reactionPath = (songKey, id) => `/reactions/${songKey}/${id}/`;
const songReactionsPath = (songKey) => `/reactions/${songKey}/`;
const analysisPath = (id) => `/analysis/${id}/`;
const suggestionPath = (id) => `/suggestions/${id}/`;
const articlePath = (article) => (article.language === 'en' ? `/blog/en/${article.slug}/` : `/blog/${article.slug}/`);

/** Ordena reacoes por views, igual ao site atual. */
function sortedReactions(song) {
  return [...(song.reactions ?? [])].sort((a, b) => b.views - a.views);
}

function imageOf(entry) {
  return entry.thumb ?? entry.thumbnail ?? entry.thumbFallback ?? null;
}

/* --------------------------------- HOME ---------------------------------- */

export function homePage(data) {
  const { site } = data;
  const songs = site.songs ?? [];
  const totals = songs.reduce(
    (acc, song) => ({
      reactions: acc.reactions + (song.totalReactions ?? 0),
      views: acc.views + (song.totalViewsReactions ?? 0),
    }),
    { reactions: 0, views: 0 },
  );

  const breadcrumb = breadcrumbs([{ name: 'Início', path: '/' }]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SEO.siteName,
      url: absolute('/'),
      inLanguage: SEO.locale,
      description: `Arquivo não oficial de fãs sobre os covers vocais de ${SEO.artist} no YouTube: ${songs.length} covers, ${num(totals.reactions)} reações catalogadas e ${num(totals.views)} visualizações somadas.`,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${absolute('/search/')}?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Covers vocais da MAPHRA',
      numberOfItems: songs.length,
      itemListElement: songs.map((song, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: song.title,
        url: absolute(coverPath(song)),
      })),
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>MAPHRA: todos os covers vocais e as reações do YouTube</h1>
      <p class="lead">
        O arquivo mais completo das reações aos <strong>covers vocais da ${esc(SEO.artist)}</strong>.
        São <strong>${songs.length} covers</strong>, <strong>${num(totals.reactions)} reações</strong>
        catalogadas (com canal, visualizações, data e link direto) somando
        <strong>${num(totals.views)} visualizações</strong>.
      </p>
      <ul class="stats">
        <li><b>${songs.length}</b> covers</li>
        <li><b>${num(totals.reactions)}</b> reações</li>
        <li><b>${compact(totals.views)}</b> views somadas</li>
        <li><b>${data.analysis.length}</b> análises vocais</li>
      </ul>

      <h2>Os covers, do mais recente ao mais antigo</h2>
      <div class="grid">
        ${songs
          .map(
            (song) => `<article class="card">
          <a href="${coverPath(song)}"><img src="${esc(imageOf(song) ?? '')}" alt="${esc(song.title)}" width="480" height="270" loading="lazy" decoding="async" /></a>
          <h3><a href="${coverPath(song)}">${esc(song.title)}</a></h3>
          <p>${esc(song.artist)} · ${esc(compact(song.views))} views · ${song.totalReactions ?? 0} reações</p>
        </article>`,
          )
          .join('\n        ')}
      </div>

      <h2>Sobre o que você encontra aqui</h2>
      <p>
        Cada cover tem uma página própria com todas as reações do YouTube ordenadas por
        visualizações — o vídeo original, a duração e o total somado. Cada reação tem sua
        própria página com canal, data, duração, contagem de visualizações e o player
        incorporado. Também há as <a href="/analysis/">análises vocais</a> feitas por
        professores e canais de canto e uma lista de <a href="/suggestions/">músicas que
        combinam com a voz da ${esc(SEO.artist)}</a>.
      </p>

      ${relatedLinks('Navegar', [
        { href: '/covers/', label: 'Todos os covers' },
        { href: '/reactions/', label: 'Todas as reações' },
        { href: '/analysis/', label: 'Análises vocais' },
        { href: '/suggestions/', label: 'Músicas para cover' },
        { href: '/blog/', label: 'Blog' },
      ])}`;

  return {
    path: '/',
    html: renderPage({
      lang: SEO.locale,
      headerActive: 'home',
      head: renderHead({
        title: `MAPHRA — todos os covers vocais e reações do YouTube | ${SEO.siteName}`,
        description: `Arquivo completo dos covers vocais da MAPHRA: ${songs.length} covers, ${num(totals.reactions)} reações do YouTube com canal, views e link direto, análises vocais e músicas para cover.`,
        path: '/',
        type: 'website',
        jsonLd,
        alternates: [{ hreflang: 'pt-BR', href: '/' }],
      }),
      body,
    }),
  };
}

/* -------------------------------- COVERS --------------------------------- */

export function coversIndexPage(data) {
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Covers', path: '/covers/' },
  ]);
  const songs = data.site.songs ?? [];

  const body = `
      ${breadcrumb.html}
      <h1>Covers vocais da MAPHRA</h1>
      <p class="lead">Todos os ${songs.length} covers catalogados, com o número de reações
      encontradas no YouTube em cada um.</p>
      <table>
        <thead><tr><th>Cover</th><th>Artista original</th><th>Views</th><th>Reações</th></tr></thead>
        <tbody>
          ${songs
            .map(
              (song) => `<tr>
            <td><a href="${coverPath(song)}">${esc(song.song ?? song.title)}</a></td>
            <td>${esc(song.artist)}</td>
            <td>${esc(compact(song.views))}</td>
            <td>${song.totalReactions ?? 0}</td>
          </tr>`,
            )
            .join('\n          ')}
        </tbody>
      </table>
      ${relatedLinks('Veja também', [
        { href: '/reactions/', label: 'Todas as reações' },
        { href: '/analysis/', label: 'Análises vocais' },
      ])}`;

  return {
    path: '/covers/',
    html: renderPage({
      head: renderHead({
        title: `Covers vocais da MAPHRA (${songs.length} covers) | ${SEO.siteName}`,
        description: `Lista completa dos ${songs.length} covers vocais da MAPHRA com artista original, visualizações e número de reações no YouTube.`,
        path: '/covers/',
        jsonLd: [
          breadcrumb.jsonLd,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Covers vocais da MAPHRA',
            url: absolute('/covers/'),
            inLanguage: SEO.locale,
          },
        ],
      }),
      body,
    }),
  };
}

export function coverPage(data, song) {
  const reactions = sortedReactions(song);
  const analysis = data.analysis.filter((entry) => entry.songKey === song.key);
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Covers', path: '/covers/' },
    { name: song.song ?? song.title, path: coverPath(song) },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': ['VideoObject', 'MusicRecording'],
      name: `MAPHRA — ${song.song ?? song.title} (${song.artist} cover)`,
      headline: song.title,
      description: `Cover vocal de "${song.song ?? song.title}" (${song.artist}) feito por ${SEO.artist}, com ${song.totalReactions ?? 0} reações do YouTube catalogadas e ${num(song.totalViewsReactions ?? 0)} visualizações somadas nas reações.`,
      thumbnailUrl: [imageOf(song)].filter(Boolean),
      uploadDate: isoDate(song.publish),
      duration: `PT${Math.floor((song.lengthSeconds ?? 0) / 60)}M${(song.lengthSeconds ?? 0) % 60}S`,
      embedUrl: song.embed ?? undefined,
      contentUrl: song.url ?? undefined,
      url: absolute(coverPath(song)),
      inLanguage: SEO.locale,
      interactionStatistic: [
        {
          '@type': 'InteractionCounter',
          interactionType: { '@type': 'WatchAction' },
          userInteractionCount: song.views ?? 0,
        },
        {
          '@type': 'InteractionCounter',
          interactionType: { '@type': 'CommentAction' },
          userInteractionCount: song.totalReactions ?? 0,
        },
      ],
      creator: { '@type': 'Person', name: SEO.artist, url: SEO.channelUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Reações ao cover de ${song.song ?? song.title} pela MAPHRA`,
      numberOfItems: reactions.length,
      itemListElement: reactions.slice(0, 50).map((reaction, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: reaction.title,
        url: absolute(reactionPath(song.key, reaction.id)),
      })),
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>${esc(song.title)} — cover da MAPHRA</h1>
      <p class="meta">${esc(song.artist)} · ${esc(datePt(song.publish))} · ${esc(duration(song.lengthSeconds))}</p>
      <p class="lead">
        A ${esc(SEO.artist)} cobriu <strong>${esc(song.song ?? song.title)}</strong>, da banda
        <strong>${esc(song.artist)}</strong>. O vídeo tem ${esc(compact(song.views))} visualizações e
        já gerou <strong>${song.totalReactions ?? 0} reações</strong> no YouTube, que somam
        ${num(song.totalViewsReactions ?? 0)} visualizações.
      </p>
      <ul class="stats">
        <li><b>${esc(compact(song.views))}</b> views do cover</li>
        <li><b>${song.totalReactions ?? 0}</b> reações</li>
        <li><b>${esc(compact(song.totalViewsReactions ?? 0))}</b> views nas reações</li>
        <li><b>${esc(duration(song.lengthSeconds))}</b> de duração</li>
      </ul>

      <h2>Assistir ao cover de ${esc(song.song ?? song.title)}</h2>
      <p><a href="${esc(song.url)}" rel="noopener">Ver o vídeo original no YouTube</a> — canal
      <a href="${esc(SEO.channelUrl)}" rel="noopener">${esc(song.channel ?? SEO.artist)}</a>.</p>
      ${song.embed ? `<iframe width="100%" height="380" src="${esc(song.embed)}" title="${esc(song.title)}" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}

      <h2>${reactions.length} reações a este cover, da mais vista para a menos vista</h2>
      <div>
        ${reactions
          .map(
            (reaction, index) => `<article class="card">
          <p class="meta">#${index + 1} · ${esc(reaction.channel)} · ${esc(datePt(reaction.published))} · ${esc(compact(reaction.views))} views</p>
          <h3><a href="${reactionPath(song.key, reaction.id)}">${esc(reaction.title)}</a></h3>
          <p><a href="${esc(reaction.url)}" rel="noopener">Assistir no YouTube</a></p>
        </article>`,
          )
          .join('\n        ')}
      </div>

      ${
        analysis.length > 0
          ? `<h2>Análises vocais deste cover</h2>
      <div>
        ${analysis
          .map(
            (entry) => `<article class="card">
          <p class="meta">${esc(entry.channel)} · ${esc(compact(entry.views))} views</p>
          <h3><a href="${analysisPath(entry.id)}">${esc(entry.title)}</a></h3>
        </article>`,
          )
          .join('\n        ')}
      </div>`
          : ''
      }

      ${relatedLinks('Outros covers', (data.site.songs ?? [])
        .filter((other) => other.key !== song.key)
        .slice(0, 8)
        .map((other) => ({ href: coverPath(other), label: other.song ?? other.title })))}`;

  return {
    path: coverPath(song),
    html: renderPage({
      head: renderHead({
        title: `${song.title} — cover da MAPHRA e ${reactions.length} reações | ${SEO.siteName}`,
        description: `Cover vocal de ${song.song ?? song.title} (${song.artist}) pela MAPHRA: ${esc(compact(song.views))} views e ${song.totalReactions ?? 0} reações do YouTube com canal, data e link.`,
        path: coverPath(song),
        type: 'video.other',
        image: imageOf(song) ? absolute(imageOf(song)) : undefined,
        jsonLd,
      }),
      body,
    }),
  };
}

/* -------------------------------- REAÇÕES -------------------------------- */

export function reactionsIndexPage(data) {
  const rows = [];
  for (const song of data.site.songs ?? []) {
    for (const reaction of sortedReactions(song)) rows.push({ song, reaction });
  }
  rows.sort((a, b) => b.reaction.views - a.reaction.views);

  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Reações', path: '/reactions/' },
  ]);

  const body = `
      ${breadcrumb.html}
      <h1>Todas as reações aos covers da MAPHRA</h1>
      <p class="lead">${rows.length} reações catalogadas do YouTube, ordenadas por visualizações.
      Cada linha leva à página da reação, com canal, data e player.</p>
      <table>
        <thead><tr><th>#</th><th>Reação</th><th>Canal</th><th>Cover</th><th>Views</th></tr></thead>
        <tbody>
          ${rows
            .slice(0, 400)
            .map(
              (row, index) => `<tr>
            <td>${index + 1}</td>
            <td><a href="${reactionPath(row.song.key, row.reaction.id)}">${esc(row.reaction.title)}</a></td>
            <td>${esc(row.reaction.channel)}</td>
            <td><a href="${coverPath(row.song)}">${esc(row.song.song ?? row.song.title)}</a></td>
            <td>${esc(compact(row.reaction.views))}</td>
          </tr>`,
            )
            .join('\n          ')}
        </tbody>
      </table>`;

  return {
    path: '/reactions/',
    html: renderPage({
      head: renderHead({
        title: `Todas as reações aos covers da MAPHRA (${rows.length}) | ${SEO.siteName}`,
        description: `Lista completa das ${rows.length} reações do YouTube aos covers vocais da MAPHRA, ordenadas por visualizações, com canal e link direto.`,
        path: '/reactions/',
        jsonLd: [
          breadcrumb.jsonLd,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Reações aos covers da MAPHRA',
            url: absolute('/reactions/'),
            inLanguage: SEO.locale,
          },
        ],
      }),
      body,
    }),
  };
}

export function reactionPage(data, song, reaction) {
  const siblings = sortedReactions(song).filter((other) => other.id !== reaction.id).slice(0, 6);
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Reações', path: '/reactions/' },
    { name: song.song ?? song.title, path: songReactionsPath(song.key) },
    { name: reaction.channel, path: reactionPath(song.key, reaction.id) },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: reaction.title,
      headline: reaction.title,
      description: `Reação de ${reaction.channel} ao cover de ${song.song ?? song.title} (${song.artist}) feito pela MAPHRA. ${num(reaction.views)} visualizações no YouTube.`,
      thumbnailUrl: [imageOf(reaction)].filter(Boolean),
      uploadDate: isoDate(reaction.published),
      duration: `PT${Math.floor((reaction.lengthSeconds ?? 0) / 60)}M${(reaction.lengthSeconds ?? 0) % 60}S`,
      embedUrl: reaction.embed ?? undefined,
      contentUrl: reaction.url ?? undefined,
      url: absolute(reactionPath(song.key, reaction.id)),
      inLanguage: SEO.locale,
      publisher: { '@type': 'Organization', name: reaction.channel, url: `https://www.youtube.com/channel/${reaction.channelId}` },
      about: { '@type': 'MusicRecording', name: song.song ?? song.title, byArtist: { '@type': 'Person', name: SEO.artist } },
      interactionStatistic: {
        '@type': 'InteractionCounter',
        interactionType: { '@type': 'WatchAction' },
        userInteractionCount: reaction.views ?? 0,
      },
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>${esc(reaction.title)}</h1>
      <p class="meta">${esc(reaction.channel)} · ${esc(datePt(reaction.published))} · ${esc(duration(reaction.lengthSeconds))} · ${esc(compact(reaction.views))} views</p>
      <p class="lead">
        Reação de <strong>${esc(reaction.channel)}</strong> ao cover de
        <strong>${esc(song.song ?? song.title)}</strong> (${esc(song.artist)}) feito pela ${esc(SEO.artist)}.
        É uma das ${song.totalReactions ?? 0} reações catalogadas a este cover.
      </p>
      <ul class="stats">
        <li><b>${esc(compact(reaction.views))}</b> views</li>
        <li><b>${esc(duration(reaction.lengthSeconds))}</b> de vídeo</li>
        <li><b>${esc(datePt(reaction.published))}</b></li>
      </ul>
      <p><a href="${esc(reaction.url)}" rel="noopener">Assistir no YouTube</a> · <a href="${coverPath(song)}">Ver o cover completo e as ${song.totalReactions ?? 0} reações</a></p>
      ${reaction.embed ? `<iframe width="100%" height="380" src="${esc(reaction.embed)}" title="${esc(reaction.title)}" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}
      ${relatedLinks(
        'Outras reações a este cover',
        siblings.map((other) => ({ href: reactionPath(song.key, other.id), label: other.channel })),
      )}
      <p><a href="${songReactionsPath(song.key)}">Ver a página com todas as ${song.totalReactions ?? 0} reações a este cover</a></p>`;

  return {
    path: reactionPath(song.key, reaction.id),
    html: renderPage({
      head: renderHead({
        title: `${reaction.title} — reação ao cover da MAPHRA | ${SEO.siteName}`,
        description: `${reaction.channel} reagiu ao cover de ${song.song ?? song.title} (${song.artist}) da MAPHRA: ${esc(compact(reaction.views))} views, ${esc(duration(reaction.lengthSeconds))} de vídeo.`,
        path: reactionPath(song.key, reaction.id),
        type: 'video.other',
        image: imageOf(reaction) ? absolute(imageOf(reaction)) : undefined,
        jsonLd,
      }),
      body,
    }),
  };
}

/* -------------------------------- ANÁLISES -------------------------------- */

export function analysesIndexPage(data) {
  const entries = [...data.analysis].sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Análises vocais', path: '/analysis/' },
  ]);

  const body = `
      ${breadcrumb.html}
      <h1>Análises vocais da MAPHRA</h1>
      <p class="lead">${entries.length} vídeos de professores de canto e canais de análise que
      estudaram a voz da ${esc(SEO.artist)} cover a cover, ordenados por visualizações.</p>
      <div class="grid">
        ${entries
          .map(
            (entry) => `<article class="card">
          ${imageOf(entry) !== null ? `<a href="${analysisPath(entry.id)}"><img src="${esc(imageOf(entry))}" alt="${esc(entry.title)}" width="480" height="270" loading="lazy" decoding="async" /></a>` : ''}
          <h3><a href="${analysisPath(entry.id)}">${esc(entry.title)}</a></h3>
          <p>${esc(entry.channel)} · ${esc(compact(entry.views ?? 0))} views</p>
        </article>`,
          )
          .join('\n        ')}
      </div>`;

  return {
    path: '/analysis/',
    html: renderPage({
      head: renderHead({
        title: `Análises vocais da MAPHRA (${entries.length} vídeos) | ${SEO.siteName}`,
        description: `${entries.length} análises da voz da MAPHRA feitas por professores de canto e canais de canto, ordenadas por visualizações.`,
        path: '/analysis/',
        jsonLd: [breadcrumb.jsonLd],
      }),
      body,
    }),
  };
}

export function analysisPage(data, entry) {
  const song = (data.site.songs ?? []).find((candidate) => candidate.key === entry.songKey);
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Análises vocais', path: '/analysis/' },
    { name: entry.channel, path: analysisPath(entry.id) },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: entry.title,
      headline: entry.title,
      description: `Análise vocal de ${entry.channel} sobre o cover de ${song?.song ?? entry.songKey} (${song?.artist ?? ''}) feito pela MAPHRA.`,
      thumbnailUrl: [imageOf(entry)].filter(Boolean),
      uploadDate: isoDate(entry.publish),
      embedUrl: entry.embed ?? undefined,
      contentUrl: entry.url ?? undefined,
      url: absolute(analysisPath(entry.id)),
      inLanguage: SEO.locale,
      publisher: { '@type': 'Organization', name: entry.channel },
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>${esc(entry.title)}</h1>
      <p class="meta">${esc(entry.channel)} · ${esc(datePt(entry.publish))} · ${esc(duration(entry.lengthSeconds))} · ${esc(compact(entry.views ?? 0))} views</p>
      <p class="lead">Análise vocal do cover de <strong>${esc(song?.song ?? entry.songKey)}</strong>
      (${esc(song?.artist ?? '')}) feito pela ${esc(SEO.artist)}.</p>
      <p><a href="${esc(entry.url)}" rel="noopener">Assistir no YouTube</a>${song ? ` · <a href="${coverPath(song)}">Ver o cover e as reações</a>` : ''}</p>
      ${entry.embed ? `<iframe width="100%" height="380" src="${esc(entry.embed)}" title="${esc(entry.title)}" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}
      ${relatedLinks(
        'Outras análises',
        data.analysis
          .filter((other) => other.id !== entry.id)
          .slice(0, 8)
          .map((other) => ({ href: analysisPath(other.id), label: other.channel })),
      )}`;

  return {
    path: analysisPath(entry.id),
    html: renderPage({
      head: renderHead({
        title: `${entry.title} — análise vocal da MAPHRA | ${SEO.siteName}`,
        description: `${entry.channel} analisa o cover de ${song?.song ?? entry.songKey} da MAPHRA: ${esc(compact(entry.views ?? 0))} views.`,
        path: analysisPath(entry.id),
        type: 'video.other',
        image: imageOf(entry) ? absolute(imageOf(entry)) : undefined,
        jsonLd,
      }),
      body,
    }),
  };
}

/* -------------------------------- SUGESTÕES ------------------------------ */

export function suggestionsIndexPage(data) {
  const items = data.suggestions ?? [];
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Músicas para cover', path: '/suggestions/' },
  ]);

  const body = `
      ${breadcrumb.html}
      <h1>Músicas para a MAPHRA cover</h1>
      <p class="lead">${items.length} músicas que combinam com a voz da ${esc(SEO.artist)}
      (metalcore, alt rock, nu-metal), cada uma com o motivo da indicação.</p>
      <div class="grid">
        ${items
          .map(
            (item) => `<article class="card">
          <h3><a href="${suggestionPath(item.id)}">${esc(item.title)}</a></h3>
          <p>${esc(item.artist)} · ${esc(String(item.year ?? ''))}</p>
          <p>${esc(item.why ?? '')}</p>
        </article>`,
          )
          .join('\n        ')}
      </div>`;

  return {
    path: '/suggestions/',
    html: renderPage({
      head: renderHead({
        title: `Músicas para a MAPHRA cover (${items.length} sugestões) | ${SEO.siteName}`,
        description: `${items.length} músicas sugeridas para a MAPHRA cover, com o vídeo oficial, tags de estilo e o motivo de cada indicação.`,
        path: '/suggestions/',
        jsonLd: [breadcrumb.jsonLd],
      }),
      body,
    }),
  };
}

export function suggestionPage(data, item) {
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Músicas para cover', path: '/suggestions/' },
    { name: item.song, path: suggestionPath(item.id) },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'MusicRecording',
      name: item.song,
      byArtist: { '@type': 'MusicGroup', name: item.artist },
      datePublished: item.publish ? isoDate(item.publish) : undefined,
      url: absolute(suggestionPath(item.id)),
      description: item.why ?? undefined,
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>${esc(item.title)}</h1>
      <p class="meta">${esc(item.artist)} · ${esc(String(item.year ?? ''))} ${item.lengthSeconds ? `· ${esc(duration(item.lengthSeconds))}` : ''}</p>
      <p class="lead">${esc(item.why ?? '')}</p>
      ${(item.tags ?? []).length > 0 ? `<ul class="stats">${item.tags.map((tag) => `<li>#${esc(tag)}</li>`).join('')}</ul>` : ''}
      <p><a href="${esc(item.url)}" rel="noopener">Ouvir no YouTube</a></p>
      ${item.embed ? `<iframe width="100%" height="380" src="${esc(item.embed)}" title="${esc(item.title)}" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}
      ${relatedLinks(
        'Outras sugestões',
        (data.suggestions ?? [])
          .filter((other) => other.id !== item.id)
          .slice(0, 8)
          .map((other) => ({ href: suggestionPath(other.id), label: other.song })),
      )}`;

  return {
    path: suggestionPath(item.id),
    html: renderPage({
      head: renderHead({
        title: `${item.title} — música sugerida para a MAPHRA | ${SEO.siteName}`,
        description: `${item.artist} — ${item.song}: por que essa música combina com a voz da MAPHRA. Tags, ano e vídeo oficial.`,
        path: suggestionPath(item.id),
        jsonLd,
      }),
      body,
    }),
  };
}

/* ---------------------------------- BLOG --------------------------------- */

/** Converte o markdown simples dos artigos em HTML. */
function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  let inList = false;

  const inline = (text) =>
    esc(text)
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^[-*]\s+/.test(trimmed)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${inline(trimmed.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }
    if (inList) {
      out.push('</ul>');
      inList = false;
    }

    if (trimmed.length === 0) continue;
    if (trimmed.startsWith('### ')) out.push(`<h3>${inline(trimmed.slice(4))}</h3>`);
    else if (trimmed.startsWith('## ')) out.push(`<h2>${inline(trimmed.slice(3))}</h2>`);
    else if (trimmed.startsWith('# ')) out.push(`<h2>${inline(trimmed.slice(2))}</h2>`);
    else if (trimmed.startsWith('> ')) out.push(`<blockquote><p>${inline(trimmed.slice(2))}</p></blockquote>`);
    else out.push(`<p>${inline(trimmed)}</p>`);
  }
  if (inList) out.push('</ul>');

  return out.join('\n      ');
}

export function blogIndexPage(data) {
  const articles = [...data.articles].sort((a, b) => b.date.localeCompare(a.date));
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog/' },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `Blog do ${SEO.siteName}`,
      url: absolute('/blog/'),
      inLanguage: SEO.locale,
      blogPost: articles.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        url: absolute(articlePath(article)),
        datePublished: article.date,
        inLanguage: article.language,
        description: article.excerpt,
      })),
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>Blog</h1>
      <p class="lead">Textos sobre os covers, a voz e a trajetória da ${esc(SEO.artist)}.</p>
      <div>
        ${articles
          .map(
            (article) => `<article class="card">
          <p class="meta">${esc(datePt(article.date))} · ${esc(article.language)}</p>
          <h3><a href="${articlePath(article)}">${esc(article.title)}</a></h3>
          <p>${esc(article.excerpt)}</p>
        </article>`,
          )
          .join('\n        ')}
      </div>`;

  return {
    path: '/blog/',
    html: renderPage({
      head: renderHead({
        title: `Blog do ${SEO.siteName} — MAPHRA, covers e voz | ${SEO.siteName}`,
        description: `Artigos sobre os covers e a voz da MAPHRA: lançamentos, análise de repertório e o que vem depois. ${articles.length} textos.`,
        path: '/blog/',
        jsonLd,
      }),
      body,
    }),
  };
}

export function blogArticlePage(data, article) {
  const path = articlePath(article);
  const alternates = data.articles
    .filter((other) => other.slug === article.slug)
    .map((other) => ({ hreflang: other.language, href: articlePath(other) }));
  alternates.push({ hreflang: 'x-default', href: `/blog/${article.slug}/` });

  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: article.title, path },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: article.language,
      url: absolute(path),
      mainEntityOfPage: { '@type': 'WebPage', '@id': absolute(path) },
      author: { '@type': 'Organization', name: SEO.siteName, url: absolute('/') },
      publisher: { '@type': 'Organization', name: SEO.siteName, url: absolute('/') },
      keywords: article.tags.join(', '),
      about: { '@type': 'Person', name: SEO.artist, url: SEO.channelUrl },
    },
  ];

  const body = `
      ${breadcrumb.html}
      <article>
        <h1>${esc(article.title)}</h1>
        <p class="meta">${esc(datePt(article.date))} · ${article.tags.map((tag) => `#${esc(tag)}`).join(' ')}</p>
        <p class="lead">${esc(article.excerpt)}</p>
        ${markdownToHtml(article.body)}
      </article>
      ${relatedLinks(
        'Continue lendo',
        data.articles
          .filter((other) => other.file !== article.file)
          .slice(0, 6)
          .map((other) => ({ href: articlePath(other), label: other.title })),
      )}`;

  return {
    path,
    html: renderPage({
      lang: article.language,
      head: renderHead({
        title: `${article.title} | ${SEO.siteName}`,
        description: article.excerpt || article.title,
        path,
        type: 'article',
        locale: article.language,
        alternates,
        jsonLd,
      }),
      body,
    }),
  };
}

/* --------------------------------- BUSCA --------------------------------- */

/**
 * /search/ e a unica pagina estatica que o visitante ve nos dois idiomas na
 * mesma URL: sai em ingles (padrao do site) com o portugues no atributo
 * `data-pt`, e um script curto troca tudo quando `maphra-lang-v2` e 'pt'.
 * Assim crawler e primeiro acesso (sem JS) veem ingles, como na home.
 */
export function searchPage(data) {
  const songs = data.site.songs ?? [];
  const breadcrumb = breadcrumbs([
    { name: 'Home', path: '/', namePt: 'Início' },
    { name: 'Search', path: '/search/', namePt: 'Buscar' },
  ]);
  const breadcrumbPt = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Buscar', path: '/search/' },
  ]);
  const tituloPt = `Buscar no ${SEO.siteName} | ${SEO.siteName}`;
  const descricaoPt = 'Busque covers da MAPHRA, reações do YouTube, análises vocais, músicas para cover e artigos do blog.';
  const ptPayload = JSON.stringify({
    title: tituloPt,
    description: descricaoPt,
    jsonld: JSON.stringify([breadcrumbPt.jsonLd]),
  }).replace(/</g, '\\u003c');

  const body = `
      ${breadcrumb.html}
      <h1 data-pt="Buscar no ${esc(SEO.siteName)}">Search ${esc(SEO.siteName)}</h1>
      <p class="lead" data-pt="Índice completo de covers, reações, análises, sugestões e artigos.">Complete index of covers, reactions, analyses, suggestions and articles.</p>
      <form action="/search/" method="get" role="search">
        <label for="q" data-pt="O que você procura?">What are you looking for?</label>
        <input id="q" name="q" type="search" autocomplete="off" />
        <button type="submit" data-pt="Buscar">Search</button>
      </form>
      <h2 data-pt="Índice A–Z">A–Z index</h2>
      <ul>
        ${[...songs.map((song) => ({ label: song.title, href: coverPath(song) }))]
          .sort((a, b) => a.label.localeCompare(b.label, 'en'))
          .map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`)
          .join('\n        ')}
      </ul>
      ${relatedLinks('Shortcuts', [
        { href: '/reactions/', label: 'All reactions', labelPt: 'Todas as reações' },
        { href: '/analysis/', label: 'Vocal analyses', labelPt: 'Análises vocais' },
        { href: '/suggestions/', label: 'Songs to cover', labelPt: 'Músicas para cover' },
        { href: '/blog/', label: 'Blog', labelPt: 'Blog' },
      ], 'Atalhos')}
      <script type="application/json" id="i18n-search-pt">${ptPayload}</script>
      <script>
        (function () {
          function aplicar() {
            var lang = null;
            try { lang = localStorage.getItem('maphra-lang-v2'); } catch (e) {}
            if (lang === 'pt') {
              document.documentElement.setAttribute('lang', 'pt-BR');
              var dic = {};
              try { dic = JSON.parse(document.getElementById('i18n-search-pt').textContent); } catch (e) {}
              document.querySelectorAll('[data-pt]').forEach(function (el) {
                el.textContent = el.getAttribute('data-pt');
              });
              document.querySelectorAll('[data-pt-aria]').forEach(function (el) {
                el.setAttribute('aria-label', el.getAttribute('data-pt-aria'));
              });
              function meta(seletor, valor) {
                var el = document.querySelector(seletor);
                if (el && valor) el.setAttribute('content', valor);
              }
              if (dic.title) {
                document.title = dic.title;
              }
              meta('meta[name="description"]', dic.description);
              meta('meta[property="og:description"]', dic.description);
              meta('meta[name="twitter:description"]', dic.description);
              meta('meta[property="og:title"]', dic.title);
              meta('meta[name="twitter:title"]', dic.title);
              meta('meta[property="og:locale"]', 'pt_BR');
              var ld = document.getElementById('jsonld-pagina');
              if (ld && dic.jsonld) ld.textContent = dic.jsonld;
            }
            var q = new URLSearchParams(location.search).get('q');
            var input = document.getElementById('q');
            if (q && input) input.value = q;
          }
          // O rodape e escrito depois do <script> no documento: espera o DOM.
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar);
          else aplicar();
        })();
      </script>`;

  return {
    path: '/search/',
    html: renderPage({
      lang: 'en',
      bilingual: true,
      head: renderHead({
        title: `Search ${SEO.siteName} | ${SEO.siteName}`,
        description: 'Search MAPHRA covers, YouTube reactions, vocal analyses, songs to cover and blog articles.',
        path: '/search/',
        locale: 'en',
        jsonLd: [breadcrumb.jsonLd],
        jsonLdId: 'jsonld-pagina',
      }),
      body,
    }),
  };
}

/** Todas as reacoes de um cover em uma pagina propria. */
export function songReactionsPage(data, song) {
  const reactions = sortedReactions(song);
  const breadcrumb = breadcrumbs([
    { name: 'Início', path: '/' },
    { name: 'Reações', path: '/reactions/' },
    { name: song.song ?? song.title, path: songReactionsPath(song.key) },
  ]);

  const jsonLd = [
    breadcrumb.jsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Reações ao cover de ${song.song ?? song.title} pela MAPHRA`,
      url: absolute(songReactionsPath(song.key)),
      inLanguage: SEO.locale,
      isPartOf: { '@type': 'WebSite', name: SEO.siteName, url: absolute('/') },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: reactions.length,
        itemListElement: reactions.map((reaction, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: reaction.title,
          url: absolute(reactionPath(song.key, reaction.id)),
        })),
      },
    },
  ];

  const body = `
      ${breadcrumb.html}
      <h1>Reações ao cover de ${esc(song.song ?? song.title)} da MAPHRA</h1>
      <p class="lead">${reactions.length} reações do YouTube ao cover de
      <strong>${esc(song.song ?? song.title)}</strong> (${esc(song.artist)}), da mais vista para a menos vista,
      somando ${num(song.totalViewsReactions ?? 0)} visualizações.</p>
      <p><a href="${coverPath(song)}">Ver a página do cover</a></p>
      <div>
        ${reactions
          .map(
            (reaction, index) => `<article class="card">
          <p class="meta">#${index + 1} · ${esc(reaction.channel)} · ${esc(datePt(reaction.published))} · ${esc(compact(reaction.views))} views</p>
          <h3><a href="${reactionPath(song.key, reaction.id)}">${esc(reaction.title)}</a></h3>
          <p><a href="${esc(reaction.url)}" rel="noopener">Assistir no YouTube</a></p>
        </article>`,
          )
          .join('\n        ')}
      </div>`;

  return {
    path: songReactionsPath(song.key),
    html: renderPage({
      head: renderHead({
        title: `${reactions.length} reações ao cover de ${song.song ?? song.title} da MAPHRA | ${SEO.siteName}`,
        description: `Todas as ${reactions.length} reações do YouTube ao cover de ${song.song ?? song.title} (${song.artist}) pela MAPHRA, ordenadas por visualizações.`,
        path: songReactionsPath(song.key),
        jsonLd,
      }),
      body,
    }),
  };
}
