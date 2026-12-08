/**
 * Arquivos que buscadores e agentes de IA leem antes de qualquer pagina:
 * sitemap.xml (com sitemap de imagens), sitemaps pequenos por tipo, RSS,
 * robots.txt, llms.txt, llms-full.txt e um indice JSON completo.
 */
import { SEO, absolute, compact, coverPath, esc, isoDate, num } from './config.mjs';

export { route } from './config.mjs';

/** URL de capa/thumbnail usada no image:image do sitemap. */
function imageOf(entry) {
  return entry.thumb ?? entry.thumbnail ?? null;
}

/**
 * @param {Array<{path:string,lastmod:string,priority:number,changefreq:string,images?:string[]}>} urls
 */
export function renderSitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((url) => {
    const images = (url.images ?? [])
      .filter(Boolean)
      .slice(0, 5)
      .map((image) => `    <image:image><image:loc>${esc(image)}</image:loc></image:image>`)
      .join('\n');
    return `  <url>
    <loc>${esc(absolute(url.path))}</loc>
${url.lastmod ? `    <lastmod>${esc(url.lastmod)}</lastmod>\n` : ''}    <changefreq>${esc(url.changefreq)}</changefreq>
    <priority>${url.priority.toFixed(2)}</priority>
${images}
  </url>`;
  })
  .join('\n')}
</urlset>
`;
}

export function renderSitemapIndex(children) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children
  .map(
    (child) => `  <sitemap>
    <loc>${esc(absolute(child.path))}</loc>
    <lastmod>${esc(child.lastmod)}</lastmod>
  </sitemap>`,
  )
  .join('\n')}
</sitemapindex>
`;
}

export function renderRobots() {
  return `# robots.txt — ${SEO.siteName}
User-agent: *
Allow: /
Disallow: /account
Disallow: /perfil
Disallow: /api/
Disallow: /admin

# Agentes de IA: leitura permitida, com o guia em texto puro
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-Web
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /
User-agent: Bingbot
Allow: /

Sitemap: ${absolute('/sitemap.xml')}
Sitemap: ${absolute('/sitemaps/covers.xml')}
Sitemap: ${absolute('/sitemaps/reacoes.xml')}
`;
}

export function renderRss(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SEO.siteName)} — MAPHRA covers, reações e análises</title>
    <link>${absolute('/')}</link>
    <description>Arquivo dos covers vocais da MAPHRA e das reações do YouTube.</description>
    <language>pt-BR</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${absolute('/feed.xml')}" rel="self" type="application/rss+xml" />
${entries
  .map(
    (entry) => `    <item>
      <title>${esc(entry.title)}</title>
      <link>${esc(absolute(entry.path))}</link>
      <guid isPermaLink="true">${esc(absolute(entry.path))}</guid>
      <pubDate>${new Date(entry.date || Date.now()).toUTCString()}</pubDate>
      <description>${esc(entry.description)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
}

/**
 * llms.txt — indice curto em markdown, no formato que agentes de IA procuram.
 * Referencia: https://llmstxt.org
 */
export function renderLlmsTxt(data) {
  const songs = data.site.songs ?? [];
  const totals = songs.reduce(
    (acc, song) => ({
      reactions: acc.reactions + (song.totalReactions ?? 0),
      views: acc.views + (song.totalViewsReactions ?? 0),
    }),
    { reactions: 0, views: 0 },
  );

  const lines = [];
  lines.push(`# ${SEO.siteName} — arquivo dos covers vocais da ${SEO.artist}`);
  lines.push('');
  lines.push(
    `> Site não oficial de fãs que cataloga os covers vocais da ${SEO.artist} no YouTube e todas as reações a eles. ` +
      `São ${songs.length} covers, ${num(totals.reactions)} reações (com canal, visualizações e data) e ${num(totals.views)} ` +
      `visualizações somadas nas reações. Também reúne análises vocais e sugestões de músicas para cover.`,
  );
  lines.push('');
  lines.push('## Fatos principais');
  lines.push('');
  lines.push(`- Artista: ${SEO.artist} (canal ${SEO.channelUrl})`);
  lines.push(`- Covers catalogados: ${songs.length}`);
  lines.push(`- Reações catalogadas: ${num(totals.reactions)}`);
  lines.push(`- Visualizações somadas dos covers: ${num(songs.reduce((acc, song) => acc + (song.views ?? 0), 0))}`);
  lines.push(`- Visualizações somadas nas reações: ${num(totals.views)}`);
  lines.push(`- Análises vocais: ${data.analysis.length}`);
  lines.push(`- Sugestões de músicas para cover: ${(data.suggestions ?? []).length}`);
  lines.push(`- Idiomas: português (pt-BR) e inglês (en)`);
  lines.push('');
  lines.push('## Covers');
  lines.push('');
  for (const song of songs) {
    lines.push(
      `- [${song.title}](${absolute(coverPath(song))}): ${song.artist}, ${compact(song.views)} views, ${song.totalReactions ?? 0} reações, ${song.reactions?.length ?? 0} páginas de reação.`,
    );
  }
  lines.push('');
  lines.push('## Seções');
  lines.push('');
  lines.push(`- [Todos os covers](${absolute('/covers/')})`);
  lines.push(`- [Todas as reações](${absolute('/reactions/')}) — ordenadas por visualizações`);
  lines.push(`- [Análises vocais](${absolute('/analysis/')})`);
  lines.push(`- [Músicas para cover](${absolute('/suggestions/')})`);
  lines.push(`- [Blog](${absolute('/blog/')})`);
  lines.push('');
  lines.push('## Dados estruturados');
  lines.push('');
  lines.push(`- [Catálogo JSON](${absolute('/data/site.json')}): todos os covers, reações, canais, views e datas em JSON.`);
  lines.push(`- [Índice completo](${absolute('/data/index.json')}): todas as URLs públicas com título e descrição.`);
  lines.push(`- [llms-full.txt](${absolute('/llms-full.txt')}): o mesmo conteúdo acima expandido, com todas as reações.`);
  lines.push('');
  lines.push('## Opcional');
  lines.push('');
  lines.push(`- [Sitemap XML](${absolute('/sitemap.xml')})`);
  lines.push(`- [Feed RSS](${absolute('/feed.xml')})`);
  lines.push('');
  return lines.join('\n');
}

/** Versao longa: todas as reações, analises e sugestoes, para leitura de agentes. */
export function renderLlmsFullTxt(data) {
  const head = renderLlmsTxt(data);
  const lines = [head, '# Conteúdo completo', ''];

  for (const song of data.site.songs ?? []) {
    lines.push(`## ${song.title}`);
    lines.push('');
    lines.push(`- Artista original: ${song.artist}`);
    lines.push(`- Publicado: ${isoDate(song.publish)}`);
    lines.push(`- Duração: ${song.lengthSeconds}s`);
    lines.push(`- Views: ${num(song.views ?? 0)}`);
    lines.push(`- Reações: ${song.totalReactions ?? 0}`);
    lines.push(`- YouTube: ${song.url}`);
    lines.push(`- Página: ${absolute(coverPath(song))}`);
    lines.push('');
    lines.push('### Reações');
    lines.push('');
    for (const reaction of [...(song.reactions ?? [])].sort((a, b) => b.views - a.views)) {
      lines.push(
        `- ${reaction.title} — ${reaction.channel}, ${compact(reaction.views)} views, ${isoDate(reaction.published)} (${absolute(`/reactions/${song.key}/${reaction.id}/`)})`,
      );
    }
    lines.push('');
  }

  lines.push('## Análises vocais');
  lines.push('');
  for (const entry of data.analysis) {
    lines.push(`- ${entry.title} — ${entry.channel}, ${compact(entry.views ?? 0)} views (${absolute(`/analysis/${entry.id}/`)})`);
  }
  lines.push('');

  lines.push('## Músicas para cover');
  lines.push('');
  for (const item of data.suggestions ?? []) {
    lines.push(`- ${item.title} (${item.year}) — ${item.why} (${absolute(`/suggestions/${item.id}/`)})`);
  }
  lines.push('');

  return lines.join('\n');
}

/** Indice JSON: lista plana de tudo que e publico. */
export function renderIndexJson(entries) {
  return `${JSON.stringify(
    {
      site: SEO.siteName,
      origin: SEO.origin,
      artist: SEO.artist,
      generatedAt: new Date().toISOString(),
      count: entries.length,
      entries: entries.map((entry) => ({
        url: absolute(entry.path),
        title: entry.title,
        description: entry.description,
        type: entry.type,
        updated: entry.lastmod,
      })),
    },
    null,
    2,
  )}\n`;
}

/**
 * Rotas antigas em portugues -> rota canonica em ingles.
 *
 * Fica em um lugar so para `_redirects`, `vercel.json` e o servidor Node
 * responderem igual: link antigo, bookmark e o que ja esta indexado continuam
 * chegando no conteudo (301), em vez de 404.
 */
/**
 * Paginas que sairam do site. A URL antiga responde 301 para a home: quem tem
 * bookmark, link no WhatsApp ou resultado no Google nao cai em 404, e o
 * conteudo nao aparece mais em lugar nenhum.
 */
export const PAGINAS_REMOVIDAS = ['vision', 'visao'];

export const LEGACY_ROUTES = {
  biografia: 'biography',
  galeria: 'gallery',
  analises: 'analysis',
  sugestoes: 'suggestions',
  reacoes: 'reactions',
  conta: 'account',
  perfil: 'profile',
  buscar: 'search',
};

/**
 * `_redirects` (Netlify, Cloudflare Pages, Surge): reescreve a URL limpa para o
 * arquivo da rota. Rewrite interno (200), nao redirect — o buscador continua
 * vendo `/covers/doomed/` como URL final. As rotas em portugues saem antes,
 * como redirect permanente.
 */
export function renderNetlifyRedirects(paths) {
  const lines = ['# paginas removidas do site -> home: redirect permanente', ''];
  for (const removida of PAGINAS_REMOVIDAS) {
    lines.push(`/${removida}/*  /  301`);
    lines.push(`/${removida}  /  301`);
    lines.push(`/${removida}.html  /  301`);
  }
  lines.push('');
  lines.push('# rotas antigas (portugues) -> ingles: redirect permanente', '');
  for (const [pt, en] of Object.entries(LEGACY_ROUTES)) {
    lines.push(`/${pt}/*  /${en}/:splat  301`);
    lines.push(`/${pt}  /${en}/  301`);
  }
  lines.push('');
  lines.push('# rotas limpas -> arquivo gerado (rewrite interno)', '');
  for (const path of paths) {
    if (path === '/') continue;
    const file = `${path.replace(/^\/+|\/+$/g, '')}.html`;
    lines.push(`/${path.replace(/^\/+|\/+$/g, '')}/  /${file}  200`);
    lines.push(`/${path.replace(/^\/+|\/+$/g, '')}   /${file}  200`);
  }
  lines.push('');
  lines.push('/404  /404.html  404');
  return `${lines.join('\n')}\n`;
}

/**
 * `vercel.json`: rewrites equivalentes para deploy na Vercel. Headers de cache
 * e de seguranca entram junto.
 */
export function renderVercelRoutes(paths) {
  const rewrites = [];
  for (const path of paths) {
    if (path === '/') continue;
    const clean = path.replace(/^\/+|\/+$/g, '');
    rewrites.push({ source: `/${clean}`, destination: `/${clean}.html` });
    rewrites.push({ source: `/${clean}/`, destination: `/${clean}.html` });
  }

  /** Redirects das paginas que sairam do site (ver PAGINAS_REMOVIDAS). */
  const removidas = PAGINAS_REMOVIDAS.flatMap((rota) => [
    { source: `/${rota}/:path*`, destination: '/', permanent: true },
    { source: `/${rota}`, destination: '/', permanent: true },
  ]);

  /** Redirects permanentes das rotas em portugues (ver LEGACY_ROUTES). */
  const redirects = [...removidas, ...Object.entries(LEGACY_ROUTES).flatMap(([pt, en]) => [
    { source: `/${pt}/:path*`, destination: `/${en}/:path*`, permanent: true },
    { source: `/${pt}`, destination: `/${en}/`, permanent: true },
  ])];

  return `${JSON.stringify(
    {
      $schema: 'https://openapi.vercel.sh/vercel.json',
      cleanUrls: false,
      trailingSlash: true,
      redirects,
      rewrites,
      headers: [
        {
          source: '/assets/(.*)',
          headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
        },
        {
          source: '/(.*)',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ],
    },
    null,
    2,
  )}\n`;
}
