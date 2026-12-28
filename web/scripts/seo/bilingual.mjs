/**
 * Fonte única das rotas bilíngues (EN na raiz / e PT em /pt/) usada por
 * `generate.mjs` (sitemap.xml) e `prerender.mjs` (HTML + canonical + hreflang).
 */
import { SEO, absolute, coverPath, isoDate } from './config.mjs';

export const CORE_BILINGUAL_ROUTES = [
  {
    path: '/',
    type: 'website',
    priority: 1.0,
    changefreq: 'daily',
    enTitle: "MAPHRASQUAD - Maphra's fan club",
    enDesc:
      'Unofficial MAPHRA fan archive featuring her vocal covers, indexed YouTube reactions, vocal analyses, remixes, mashups, gallery, rankings and bilingual blog.',
    ptTitle: 'MAPHRASQUAD — Fã-clube e arquivo da MAPHRA',
    ptDesc:
      'Arquivo não oficial de fãs da MAPHRA com os covers vocais, reações do YouTube catalogadas, análises vocais, remixes, mashups, galeria, rankings e blog.',
  },
  {
    path: '/covers/',
    type: 'collection',
    priority: 0.9,
    changefreq: 'weekly',
    enTitle: 'Covers — MAPHRA SQUAD',
    enDesc: 'Complete catalog of MAPHRA vocal covers with view counts, YouTube reactions and analyses.',
    ptTitle: 'Covers — MAPHRA SQUAD',
    ptDesc: 'Catálogo completo dos covers vocais da MAPHRA com visualizações, reações do YouTube e análises.',
  },
  {
    path: '/biography/',
    type: 'page',
    priority: 0.9,
    changefreq: 'monthly',
    enTitle: 'Biography — MAPHRA SQUAD',
    enDesc: "Explore MAPHRA's biography, vocal journey, viral covers and rise on YouTube.",
    ptTitle: 'Biografia — MAPHRA SQUAD',
    ptDesc: 'Conheça a biografia da MAPHRA, sua trajetória vocal, covers virais e destaque no YouTube.',
  },
  {
    path: '/vision/',
    type: 'page',
    priority: 0.7,
    changefreq: 'monthly',
    enTitle: 'Vision — MAPHRA SQUAD',
    enDesc: 'The fan-club manifesto and editorial vision behind the maphrasquad archive.',
    ptTitle: 'Visão — MAPHRA SQUAD',
    ptDesc: 'O manifesto e a visão editorial por trás do arquivo de fãs maphrasquad.',
  },
  {
    path: '/gallery/',
    type: 'collection',
    priority: 0.8,
    changefreq: 'weekly',
    enTitle: 'Gallery — MAPHRA SQUAD',
    enDesc: 'Curated community gallery of AI-generated artwork inspired by MAPHRA across themed albums.',
    ptTitle: 'Galeria — MAPHRA SQUAD',
    ptDesc: 'Galeria da comunidade com imagens sobre a MAPHRA geradas por IA organizadas em álbuns.',
  },
  {
    path: '/analysis/',
    type: 'collection',
    priority: 0.8,
    changefreq: 'weekly',
    enTitle: 'Vocal analyses — MAPHRA SQUAD',
    enDesc: 'Vocal coaches and musicians breaking down MAPHRA’s tone, technique and vocal range.',
    ptTitle: 'Análises vocais — MAPHRA SQUAD',
    ptDesc: 'Professores de canto e músicos analisando o timbre, a técnica e a extensão vocal da MAPHRA.',
  },
  {
    path: '/suggestions/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'monthly',
    enTitle: 'Songs to cover — MAPHRA SQUAD',
    enDesc: 'Songs suggested by fans that match MAPHRA’s vocal range and dark emotional style.',
    ptTitle: 'Músicas para cover — MAPHRA SQUAD',
    ptDesc: 'Músicas sugeridas pela comunidade que combinam com a voz e o estilo da MAPHRA.',
  },
  {
    path: '/blog/',
    type: 'collection',
    priority: 0.8,
    changefreq: 'weekly',
    enTitle: 'Blog — MAPHRA SQUAD',
    enDesc: 'Articles, deep dives and vocal essays about MAPHRA in English and Portuguese.',
    ptTitle: 'Blog — MAPHRA SQUAD',
    ptDesc: 'Artigos, histórias e análises sobre a MAPHRA em português e inglês.',
  },
  {
    path: '/reactions/',
    type: 'collection',
    priority: 0.8,
    changefreq: 'weekly',
    enTitle: 'Reactions — MAPHRA SQUAD',
    enDesc: 'All YouTube reaction videos to MAPHRA covers, sorted by song, channel and views.',
    ptTitle: 'Reações — MAPHRA SQUAD',
    ptDesc: 'Todas as reações em vídeo do YouTube aos covers da MAPHRA, por música, canal e visualizações.',
  },
  {
    path: '/compilations/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'weekly',
    enTitle: 'Reaction compilations — MAPHRA SQUAD',
    enDesc: 'Curated compilations of YouTube reactions organized by song, band and creator.',
    ptTitle: 'Compilações — MAPHRA SQUAD',
    ptDesc: 'Compilações de reações organizadas por música, banda e canal.',
  },
  {
    path: '/remixes/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'weekly',
    enTitle: 'Remixes — MAPHRA SQUAD',
    enDesc: 'Community remixes inspired by MAPHRA covers and performances.',
    ptTitle: 'Remixes — MAPHRA SQUAD',
    ptDesc: 'Remixes criados pela comunidade inspirados nos covers e performances da MAPHRA.',
  },
  {
    path: '/mashups/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'weekly',
    enTitle: 'Mashups — MAPHRA SQUAD',
    enDesc: 'Vocal mashups combining MAPHRA covers with iconic rock, metal and pop tracks.',
    ptTitle: 'Mashups — MAPHRA SQUAD',
    ptDesc: 'Mashups feitos pela comunidade combinando os covers vocais da MAPHRA.',
  },
  {
    path: '/music-videos/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'weekly',
    enTitle: 'Best Music Videos — MAPHRA SQUAD',
    enDesc: 'Community ranking and showcase of the best music videos featuring MAPHRA covers.',
    ptTitle: 'Best Music Videos — MAPHRA SQUAD',
    ptDesc: 'Ranking e vitrine da comunidade com os melhores videoclipes dos covers da MAPHRA.',
  },
  {
    path: '/channel/',
    type: 'page',
    priority: 0.7,
    changefreq: 'daily',
    enTitle: 'Channel @maphrasquad — MAPHRA SQUAD',
    enDesc: 'Videos from the @maphrasquad YouTube channel with real view counts and publish dates.',
    ptTitle: 'Channel @maphrasquad — MAPHRA SQUAD',
    ptDesc: 'Vídeos do canal @maphrasquad no YouTube, com dados reais de visualizações e datas.',
  },
  {
    path: '/analytics/',
    type: 'page',
    priority: 0.7,
    changefreq: 'daily',
    enTitle: 'Analytics @MaphraMusic — MAPHRA SQUAD',
    enDesc: 'Monthly subscriber growth and video view metrics for the official @MaphraMusic YouTube channel.',
    ptTitle: 'Analytics @MaphraMusic — MAPHRA SQUAD',
    ptDesc: 'Crescimento mensal real de inscritos e visualizações por vídeo do canal @MaphraMusic no YouTube.',
  },
  {
    path: '/rankings/',
    type: 'collection',
    priority: 0.7,
    changefreq: 'daily',
    enTitle: 'Rankings — MAPHRA SQUAD',
    enDesc: 'Community rankings for remixes, mashups, music videos and reactions to MAPHRA.',
    ptTitle: 'Rankings — MAPHRA SQUAD',
    ptDesc: 'Rankings da comunidade de remixes, mashups, music videos e reações da MAPHRA.',
  },
  {
    path: '/challenges/',
    type: 'page',
    priority: 0.6,
    changefreq: 'weekly',
    enTitle: 'Challenges — MAPHRA SQUAD',
    enDesc: 'Creative challenges for the MAPHRA SQUAD community.',
    ptTitle: 'Desafios — MAPHRA SQUAD',
    ptDesc: 'Desafios criativos da comunidade MAPHRA SQUAD.',
  },
  {
    path: '/duels/',
    type: 'page',
    priority: 0.6,
    changefreq: 'weekly',
    enTitle: 'Vocal duels — MAPHRA SQUAD',
    enDesc: 'Compare vocalists from nu metal, modern metal, metalcore and symphonic metal with MAPHRA.',
    ptTitle: 'Qual é a melhor para você? — MAPHRA SQUAD',
    ptDesc: 'Compare vocalistas de nu metal, metal moderno, metalcore e metal sinfônico com a MAPHRA e mostre suas escolhas no perfil.',
  },
  {
    path: '/invites/',
    type: 'page',
    priority: 0.4,
    changefreq: 'monthly',
    enTitle: 'Invites — MAPHRA SQUAD',
    enDesc: 'Invite friends to join the MAPHRA SQUAD community.',
    ptTitle: 'Convites — MAPHRA SQUAD',
    ptDesc: 'Convites para a comunidade MAPHRA SQUAD.',
  },
  {
    path: '/official-likes/',
    type: 'page',
    priority: 0.6,
    changefreq: 'weekly',
    enTitle: 'MAPHRA LIKE — MAPHRA SQUAD',
    enDesc: 'Official publications and highlights liked by the MAPHRA SQUAD community.',
    ptTitle: 'MAPHRA LIKE — MAPHRA SQUAD',
    ptDesc: 'Publicações oficiais curtidas pela comunidade MAPHRA SQUAD.',
  },
  {
    path: '/timeline/',
    type: 'page',
    priority: 0.7,
    changefreq: 'daily',
    enTitle: 'Updates — MAPHRA SQUAD',
    enDesc: 'Community timeline with new covers, reactions and MAPHRA SQUAD news.',
    ptTitle: 'Novidades — MAPHRA SQUAD',
    ptDesc: 'A linha do tempo da comunidade: novos covers, reações e novidades.',
  },
  {
    path: '/search/',
    type: 'page',
    priority: 0.5,
    changefreq: 'weekly',
    enTitle: 'Universal search — MAPHRA SQUAD',
    enDesc: 'Search MAPHRA covers, YouTube reactions, vocal analyses, song suggestions and blog articles.',
    ptTitle: 'Busca universal — MAPHRA SQUAD',
    ptDesc: 'Busque covers, reações, análises, músicas e artigos da MAPHRA por texto ou hashtag.',
  },
  {
    path: '/novidades/',
    type: 'page',
    priority: 0.6,
    changefreq: 'daily',
    enTitle: 'Official updates — MAPHRA SQUAD',
    enDesc: 'Public updates from MAPHRA official channels gathered in one feed.',
    ptTitle: 'Novidades oficiais — MAPHRA SQUAD',
    ptDesc: 'Publicações públicas dos canais oficiais de MAPHRA em um só feed.',
  },
  {
    path: '/MaphraGrowthz/',
    type: 'page',
    priority: 0.7,
    changefreq: 'monthly',
    enTitle: 'MaphraGrowthz — Analyze · Create · Evolve',
    enDesc: 'MaphraGrowthz: explainable recognition for verifiable community contributions and rankings.',
    ptTitle: 'MaphraGrowthz — Analyze · Create · Evolve',
    ptDesc: 'MaphraGrowthz: reconhecimento explicável de contribuições verificáveis e rankings comunitários da MAPHRA.',
  },
  {
    path: '/forum/',
    type: 'collection',
    priority: 0.8,
    changefreq: 'daily',
    enTitle: 'Reddit Maphra — MAPHRA SQUAD Forum',
    enDesc: 'Open community forum for MAPHRA fans: discuss covers, reactions, vocal analyses, mashups and gallery without shadowbans or bot filters.',
    ptTitle: 'Reddit Maphra — Fórum MAPHRA SQUAD (Sem Shadowban, Sem Bot)',
    ptDesc: 'Isso aqui não é Reddit. No fórum Reddit Maphra do MAPHRA SQUAD ninguém leva ban automático ou shadowban: conta via celular para postar covers, reações, análises e mashups.',
    keywords: 'reddit maphra, maphra reddit, forum maphra, maphra squad forum, alternativa ao reddit maphra, comunidade maphra',
  },
];

export function ptPathFor(enPath) {
  return enPath === '/' ? '/pt/' : `/pt${enPath}`;
}

/** Alternates simétricos 1:1 (EN, pt-BR, pt, x-default -> EN). */
export function buildHreflangAlternates(enPath, ptPath) {
  const enUrl = absolute(enPath);
  const ptUrl = absolute(ptPath);
  return [
    { hreflang: 'en', href: enUrl },
    { hreflang: 'pt-BR', href: ptUrl },
    { hreflang: 'pt', href: ptUrl },
    { hreflang: 'x-default', href: enUrl },
  ];
}

/** Agrupa artigos do blog por slug e devolve o mapa slug -> { pt, en }. */
export function pairBlogArticles(articles) {
  const pairs = new Map();
  for (const article of articles ?? []) {
    if (typeof article?.slug !== 'string' || !article.slug) continue;
    const entry = pairs.get(article.slug) ?? { pt: null, en: null };
    if (article.language === 'en') entry.en = article;
    else entry.pt = article;
    pairs.set(article.slug, entry);
  }
  return pairs;
}

export function blogArticlePath(article) {
  return article.language === 'en' ? `/blog/${article.slug}-en/` : `/blog/${article.slug}/`;
}

/** JSON-LD da Home (WebSite + CollectionPage com about Person MAPHRA + ItemList). */
export function homeJsonLd(songs, lang) {
  const isPt = lang === 'pt';
  const homeUrl = absolute(isPt ? '/pt/' : '/');
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'MAPHRA SQUAD',
      alternateName: SEO.siteName,
      url: absolute('/'),
      inLanguage: isPt ? 'pt-BR' : 'en',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SEO.origin}${isPt ? '/pt' : ''}/search/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isPt ? 'MAPHRA SQUAD — Arquivo de fãs da MAPHRA' : "MAPHRA SQUAD — MAPHRA's fan archive",
      url: homeUrl,
      inLanguage: isPt ? 'pt-BR' : 'en',
      isPartOf: { '@type': 'WebSite', name: 'MAPHRA SQUAD', url: absolute('/') },
      about: {
        '@type': 'Person',
        name: SEO.artist,
        url: SEO.channelUrl,
        sameAs: SEO.sameAs,
      },
      description: isPt ? CORE_BILINGUAL_ROUTES[0].ptDesc : CORE_BILINGUAL_ROUTES[0].enDesc,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: isPt ? 'Covers de MAPHRA' : 'MAPHRA covers',
      numberOfItems: songs.length,
      itemListElement: songs.map((song, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absolute(isPt ? `/pt${coverPath(song)}` : coverPath(song)),
        name: `${song.artist} - ${song.song}`,
      })),
    },
  ];
}

export function coverLastmod(song) {
  return isoDate(song?.publish);
}
