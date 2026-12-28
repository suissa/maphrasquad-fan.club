/**
 * App React do maphrasquad.
 *
 * Conteudo: tudo que ja existia em HTML (biografia, manifesto, galeria,
 * catalogo, analises, sugestoes) passa a ser renderizado a partir da ponte
 * `data/content.json` + `data/site.json`.
 *
 * As rotas sao as mesmas do gerador estatico, para o app ser um espelho
 * navegavel do HTML gerado — e nao um site paralelo.
 */
import { Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, useRouter } from './lib/router.js';
import { loadCatalog, EMPTY_CATALOG, type Catalog } from './features/catalog.js';
import { loadContent } from './features/content.js';
import { ContentStatusContext } from './features/contentStatus.js';
import { EMPTY_CONTENT, type SiteContent } from './types/content.js';
import type { SiteCatalog } from './types/domain.js';
import {
  AnalysesPage,
  BiographyPage,
  CoversPage,
  DesktopCoverFlowPage,
  GalleryPage,
  SuggestionsPage,
  VisionPage,
} from './pages/index.js';
import { McpPanel } from './pages/mcp.js';
import { TimelinePage } from './pages/timeline.js';
import { BlogPage } from './pages/blog.js';
import type { BlogArticle } from './features/blog.js';
import { SearchPage } from './pages/search.js';
import type { SearchResult } from './features/search.js';
import { OfficialUpdatesPage } from './pages/updates.js';
import { GrowthzPage } from './pages/growthz.js';
import {
  AnalysisDetailPage,
  ReactionDetailPage,
  SongReactionsPage,
  SuggestionDetailPage,
} from './pages/detail.js';
import { CoverPage } from './pages/cover.js';
import { ProfilePage } from './pages/profile.js';
import { MyDreamPage, MyDreamRedirectPage } from './pages/my-dream.js';
import { RankingsPage } from './pages/rankings.js';
import { CompilationsPage } from './pages/compilations.js';
import { ChallengesPage } from './pages/challenges.js';
import { DuelsPage } from './pages/duels.js';
import { InvitesPage } from './pages/invites.js';
import { OfficialLikesPage } from './pages/official-likes.js';
import { CommunityCatalogPage } from './pages/community-catalog.js';
import { ChannelPage } from './pages/channel.js';
import type { ChannelSnapshot } from './types/channel.js';
import { loadChannel } from './features/channel.js';
import { AnalyticsPage } from './pages/analytics.js';
import type { MaphraAnalyticsSnapshot } from './types/analytics.js';
import { loadAnalytics } from './features/analytics.js';
import { AccountPage } from './pages/account.js';
import { ForumPage } from './pages/forum.js';
import { AdminPage } from './pages/admin.js';
import { UniversalSearch } from './components/UniversalSearch.js';
import { AccountMenu, LangSwitch, MobileMenu, type NavGroup } from './components/HeaderActions.js';
import { NotificationBell } from './components/NotificationBell.js';
import { PageLoader } from './components/PageLoader.js';
import { LangProvider, t, useLang, type Lang } from './lib/i18n.js';
import { localizeHref, stripLangPrefix } from './lib/i18n-routes.js';
import { pageTitle } from './lib/page-title.js';
import { useReveal } from './features/reveal.js';
import { useEmbers } from './features/embers.js';
// Design do site original: variáveis de tema, 15 @font-face e o layout das
// telas. Vem PRIMEIRO; os dois seguintes só acrescentam o que o React precisa
// (galeria, coração, busca, sessão).
import './styles/site.css';
import './styles/main.css';
import './styles/pages.css';
import './styles/rankings.css';
import './styles/community-pages.css';
import './styles/channel.css';
import './styles/analytics.css';
import './styles/forum.css';
import './styles/blog.css';
import './styles/detail.css';
import './styles/page-transition.css';
import './styles/admin.css';
import './styles/dream.css';

// Import estatico de proposito: o prerender precisa do componente de verdade
// rodando no Node. Com `lazy`, o HTML de cada rota saia so com o esqueleto.

export interface Loaded {
  readonly catalog: Catalog;
  readonly content: SiteContent;
  readonly channel?: ChannelSnapshot | null | undefined;
  readonly analytics?: MaphraAnalyticsSnapshot | null | undefined;
  /** `false` ate `data/content.json` chegar: as paginas mostram esqueleto, nao erro. */
  readonly ready: boolean;
}

function useLoaded(initial?: Loaded): Loaded {
  const [loaded, setLoaded] = useState<Loaded>(
    initial ?? { catalog: EMPTY_CATALOG, content: EMPTY_CONTENT, channel: null, analytics: null, ready: false },
  );

  useEffect(() => {
    // prerender: os JSON ja vem prontos do Node, sem fetch no navegador
    if (initial !== undefined) return;
    let alive = true;
    void Promise.all([loadCatalog(), loadContent(), loadChannel(), loadAnalytics()]).then(
      ([catalog, content, channel, analytics]) => {
        if (!alive) return;
        setLoaded({ catalog, content, channel, analytics, ready: true });
      },
    );
    return () => {
      alive = false;
    };
  }, [initial]);

  return loaded;
}

/** Catalogo no formato dos tipos da API (mesmo shape de data/site.json). */
function asSiteCatalog(catalog: Catalog): SiteCatalog {
  return {
    generatedAt: catalog.generatedAt,
    channel: { name: 'MAPHRA', channelId: '', avatar: null },
    totals: { songs: catalog.songs.length, reactions: 0, views: 0 },
    songs: catalog.songs,
  };
}

function buildNavGroups(lang: ReturnType<typeof useLang>): readonly NavGroup[] {
  const lh = (href: string): string => localizeHref(href, lang);
  return [
    {
      key: 'maphra',
      label: t('nav.maphra', lang),
      items: [
        { href: lh('/biography/'), label: t('nav.bio', lang) },
        { href: lh('/covers/'), label: t('nav.musics', lang) },
        { href: lh('/channel/'), label: t('nav.channel', lang) },
        { href: lh('/analytics/'), label: t('nav.analytics', lang) },
      ],
    },
    {
      key: 'contents',
      label: t('nav.contents', lang),
      items: [
        { href: lh('/blog/'), label: t('nav.articles', lang) },
        { href: lh('/remixes/'), label: t('nav.remixes', lang) },
        { href: lh('/mashups/'), label: t('nav.mashups', lang) },
        { href: lh('/music-videos/'), label: t('nav.musicVideos', lang) },
        { href: lh('/analysis/'), label: t('nav.analysis', lang) },
        { href: lh('/reactions/'), label: t('nav.reactions', lang) },
        { href: lh('/compilations/'), label: t('nav.compilations', lang) },
        { href: lh('/gallery/'), label: t('nav.gallery', lang) },
        { href: lh('/timeline/'), label: t('nav.news', lang) },
        { href: lh('/rankings/'), label: t('nav.rankings', lang) },
        { href: lh('/challenges/'), label: t('nav.challenges', lang) },
        { href: lh('/duels/'), label: t('nav.duels', lang) },
      ],
    },
    {
      key: 'maphragrowthz',
      label: t('nav.maphraGrowthz', lang),
      items: [
        { href: lh('/MaphraGrowthz/'), label: t('nav.manual', lang) },
        { href: lh('/official-likes/'), label: t('nav.officialLikes', lang) },
      ],
    },
    {
      key: 'forum',
      label: t('nav.forum', lang),
      href: lh('/forum/'),
    },
  ];
}

function Nav(): ReactElement {
  const { path } = useRouter();
  const atual = useLang();
  const navRef = useRef<HTMLElement | null>(null);
  const groups = buildNavGroups(atual);

  useEffect(() => {
    navRef.current?.querySelectorAll('details[open]').forEach((el) => el.removeAttribute('open'));
  }, [path]);

  useEffect(() => {
    const closeOthers = (active: HTMLDetailsElement | null): void => {
      navRef.current?.querySelectorAll('details[open]').forEach((el) => {
        if (el !== active) el.removeAttribute('open');
      });
    };
    const onDocClick = (event: MouseEvent): void => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const summary = (target as HTMLElement).closest?.('summary');
      const owner = summary?.closest('details') as HTMLDetailsElement | null;
      if (owner && navRef.current?.contains(owner)) {
        closeOthers(owner);
      } else if (navRef.current?.contains(target) !== true) {
        closeOthers(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') closeOthers(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href={localizeHref('/', atual)} aria-label="maphrasquad">
        <picture className="brand__logo">
          <img src="/assets/logo-mark-thrash-flat.png" alt="maphrasquad" width={1919} height={488} />
        </picture>
        <span className="brand__wordmark" aria-hidden="true">
          maphrasquad
        </span>
      </a>
      <nav ref={navRef} className="nav" aria-label="Principal">
        {groups.map((group) => {
          if (group.items && group.items.length > 0) {
            const active = group.items.some((item) => path === item.href);
            return (
              <details key={group.key} className={active ? 'nav-community is-active' : 'nav-community'}>
                <summary>
                  {group.label}
                  <span className="nav-community__caret" aria-hidden="true">
                    ⌄
                  </span>
                </summary>
                <div className="nav-community__panel">
                  {group.items.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={path === link.href ? 'is-active' : undefined}
                      aria-current={path === link.href ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </details>
            );
          }
          return (
            <a
              key={group.key}
              href={group.href}
              className={path === group.href ? 'is-active' : undefined}
              aria-current={path === group.href ? 'page' : undefined}
            >
              {group.label}
            </a>
          );
        })}
      </nav>
      <div className="header-right">
        <UniversalSearch />
        <NotificationBell />
        <AccountMenu path={path} />
        <LangSwitch />
        <MobileMenu groups={groups} path={path} />
      </div>
    </header>
  );
}

function NotFound({ path }: { path: string }): ReactElement {
  return (
    <article>
      <h1>Page not found</h1>
      <p className="lead">
        The route <code>{path}</code> does not exist in this app. The menu links lead to the available content.
      </p>
      <ul>
        <li>
          <a href="/covers/">Covers</a>
        </li>
        <li>
          <a href="/biography/">Biography</a>
        </li>
        {/* a galeria saiu do menu, entao tambem nao aparece como sugestao aqui */}
      </ul>
    </article>
  );
}

function Routes({ path, initial, articles, search }: {
  readonly path: string;
  readonly initial?: Loaded | undefined;
  readonly articles?: readonly BlogArticle[] | undefined;
  readonly search?: readonly SearchResult[] | undefined;
}): ReactElement {
  const { catalog, content, channel, analytics, ready } = useLoaded(initial);
  const atual = useLang();

  // A aba acompanha a rota: sem isto, navegar dentro do app deixava o título da
  // tela anterior (perfil aberto com a aba escrita "Novidades").
  useEffect(() => {
    const titulo = pageTitle(path, atual);
    if (titulo !== null) document.title = titulo;
  }, [path, atual]);

  return (
    <ContentStatusContext.Provider value={ready}>
      {/* Enquanto o catalogo nao chega, o catalogo vazio faria a pagina dizer
          "cover nao encontrado". Melhor um carregando. */}
      {ready ? (
        <RouteView path={path} catalog={catalog} content={content} channel={channel} analytics={analytics} articles={articles} search={search} />
      ) : (
        <PageLoader />
      )}
    </ContentStatusContext.Provider>
  );
}

function RouteView({
  path: rawPath,
  catalog,
  content,
  channel,
  analytics,
  articles,
  search,
}: {
  readonly path: string;
  readonly catalog: Catalog;
  readonly content: SiteContent;
  readonly channel?: ChannelSnapshot | null | undefined;
  readonly analytics?: MaphraAnalyticsSnapshot | null | undefined;
  readonly articles?: readonly BlogArticle[] | undefined;
  readonly search?: readonly SearchResult[] | undefined;
}): ReactElement {
  const path = stripLangPrefix(rawPath);
  const site = asSiteCatalog(catalog);
  if (path === '/admin/' || path === '/admin') return <AdminPage />;
  if (path === '/' || path === '/covers/') return <CoversPage catalog={site} />;
  if (path === '/desktop/') return <DesktopCoverFlowPage catalog={site} />;
  if (path === '/biography/') return <BiographyPage content={content} />;
  if (path === '/vision/') return <VisionPage content={content} />;
  if (path === '/gallery/')
    return (
      <Suspense fallback={<PageLoader />}>
        <GalleryPage content={content} albumId={null} />
      </Suspense>
    );
  const galleryMatch = /^\/gallery\/([^/]+)\/$/.exec(path);
  if (galleryMatch !== null)
    return (
      <Suspense fallback={<PageLoader />}>
        <GalleryPage content={content} albumId={decodeURIComponent(galleryMatch[1] ?? '')} />
      </Suspense>
    );
  if (path === '/analysis/')
    return (
      <Suspense fallback={<PageLoader />}>
        <AnalysesPage content={content} />
      </Suspense>
    );
  if (path === '/mcp/')
    return (
      <Suspense fallback={<PageLoader />}>
        <McpPanel />
      </Suspense>
    );
  if (path === '/suggestions/')
    return (
      <Suspense fallback={<PageLoader />}>
        <SuggestionsPage content={content} />
      </Suspense>
    );

  // cover do app: URL canonica `/cover/{banda}-{musica}/` (com fallback `/covers/{key}/`)
  const cover = path.match(/^\/covers?\/([^/]+)\/$/);
  if (cover !== null && cover[1] !== undefined) {
    return <CoverPage catalog={site} content={content} songKey={cover[1]} />;
  }

  // página MY DREAM de cada usuário: `/profile/<nick>/my-dream/` (e alias `/dream/`)
  const perfilDream = path.match(/^\/profile\/([a-z0-9_-]{2,32})\/(?:my-dream|dream)\/$/);
  if (perfilDream !== null && perfilDream[1] !== undefined) {
    return <MyDreamPage nick={perfilDream[1]} />;
  }
  if (path === '/my-dream/' || path === '/my-dream') {
    return <MyDreamRedirectPage />;
  }

  // perfil público: usa a favorita que a API já entrega no payload
  const perfil = path.match(/^\/profile\/([a-z0-9_-]{2,32})\/$/);
  if (perfil !== null && perfil[1] !== undefined) {
    return <ProfilePage nick={perfil[1]} />;
  }

  if (path === '/rankings/' || path === '/rankings') return <RankingsPage />;
  if (path === '/remixes/' || path === '/remixes') return <CommunityCatalogPage kind="remix" />;
  if (path === '/mashups/' || path === '/mashups') return <CommunityCatalogPage kind="mashup" />;
  if (path === '/music-videos/' || path === '/music-videos' || path === '/best-music-videos/' || path === '/best-music-videos' || path === '/clipes/' || path === '/clipes') return <CommunityCatalogPage kind="music_video" />;
  if (path === '/channel/' || path === '/channel') return <ChannelPage initial={channel} />;
  if (path === '/analytics/' || path === '/analytics') return <AnalyticsPage initial={analytics} />;
  if (path === '/reactions/') return <CommunityCatalogPage kind="reaction" />;
  if (path === '/account/') return <AccountPage />;
  if (path === '/compilations/' || path === '/compilations') return <CompilationsPage />;
  if (path === '/challenges/' || path === '/challenges') return <ChallengesPage />;
  if (path === '/duels/' || path === '/duels') return <DuelsPage />;
  if (path === '/invites/' || path === '/invites') return <InvitesPage />;
  if (path === '/official-likes/' || path === '/official-likes') return <OfficialLikesPage />;

  // fórum: a discussão aberta vem na query (`?topic=<uuid>`), não em sub-rota
  if (path === '/forum/' || path === '/forum') return <ForumPage />;

  if (path === '/timeline/')
    return (
      <Suspense fallback={<PageLoader />}>
        <TimelinePage catalog={catalog} />
      </Suspense>
    );

  // busca universal e novidades: eram paginas HTML (`buscar.html`,
  // `novidades.html`), agora sao rotas do app.
  if (path === '/search/' || path === '/search') return <SearchPage initialIndex={search} />;
  if (path === '/novidades/' || path === '/novidades') return <OfficialUpdatesPage />;

  // manual do MaphraGrowthz
  if (/^\/maphragrowthz\/$/i.test(path)) return <GrowthzPage />;

  // detalhes: `/analysis/<id>/`, `/reactions/<songKey>/<id>/`,
  // `/reactions/<songKey>/` e `/suggestions/<id>/`.
  const reactionDetail = path.match(/^\/reactions\/([^/]+)\/([^/]+)\/$/);
  if (reactionDetail !== null && reactionDetail[1] !== undefined && reactionDetail[2] !== undefined) {
    return <ReactionDetailPage catalog={site} songKey={reactionDetail[1]} id={reactionDetail[2]} />;
  }
  const songReactions = path.match(/^\/reactions\/([^/]+)\/$/);
  if (songReactions !== null && songReactions[1] !== undefined) {
    return <SongReactionsPage catalog={site} songKey={songReactions[1]} />;
  }
  const analysisDetail = path.match(/^\/analysis\/([^/]+)\/$/);
  if (analysisDetail !== null && analysisDetail[1] !== undefined) {
    return <AnalysisDetailPage content={content} catalog={site} id={analysisDetail[1]} />;
  }
  const suggestionDetail = path.match(/^\/suggestions\/([^/]+)\/$/);
  if (suggestionDetail !== null && suggestionDetail[1] !== undefined) {
    return <SuggestionDetailPage content={content} id={suggestionDetail[1]} />;
  }

  // blog: uma lista so em `/blog/`; artigo em `/blog/<slug>/` e, em ingles,
  // `/blog/<slug>-en/`.
  if (path === '/blog/' || path === '/blog' || /^\/blog\/(?:en\/)?[^/]+\/$/.test(path)) {
    return <BlogPage initialArticles={articles} />;
  }

  return <NotFound path={path} />;
}

/**
 * Classes de `body`/`main` por rota.
 *
 * O CSS original posiciona as telas por essas classes: a home do carrossel exige
 * `body.page-fixed` + `html.no-scroll` (tela cheia, sem rolagem, rodapé oculto)
 * e `<main class="index">`. Sem isso o conteúdo ficava fora do fluxo e a página
 * aparecia vazia, mesmo com o CSS certo carregado.
 */
function classesDaRota(rawPath: string): { body: string; main: string } {
  const path = stripLangPrefix(rawPath);
  if (path === '/' || path === '/covers/') return { body: 'page-home', main: 'index' };
  if (path === '/desktop/') return { body: 'page-fixed', main: 'index' };
  // O forum tem cabecalho proprio: no celular ele mostra o logo da marca,
  // como a home. A classe existe so para o CSS mirar essa rota.
  if (path === '/forum/') return { body: 'page-forum', main: '' };
  return { body: '', main: '' };
}

interface CamadaSaindo {
  readonly html: string;
  readonly mainClass: string | undefined;
  readonly direction: 'forward' | 'back';
}

function Casca({ initial, articles, search }: {
  readonly initial?: Loaded | undefined;
  readonly articles?: readonly BlogArticle[] | undefined;
  readonly search?: readonly SearchResult[] | undefined;
} = {}): ReactElement {
  const { path, direction } = useRouter();
  const atual = useLang();
  const [displayPath, setDisplayPath] = useState(path);
  const [saindo, setSaindo] = useState<CamadaSaindo | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const animRef = useRef<Animation | null>(null);
  const directionRef = useRef<'forward' | 'back'>(direction);
  directionRef.current = direction;
  const classes = classesDaRota(displayPath);
  // animação de entrada do CSS original (.reveal / .fade-up)
  useReveal(displayPath);
  // atmosfera de vela atras do conteudo (canvas .embers do site original)
  useEmbers();

  useEffect(() => {
    // O CSS original nao define os tokens em `:root`: eles vivem em
    // `html[data-theme="..."]`. Sem o atributo, `--font-title`, `--ink`,
    // `--a1`... ficam vazios e TODA a tipografia e as cores caem no padrao do
    // navegador — era por isso que o app parecia outro site.
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === null) {
      const salvo = localStorage.getItem('maphra-theme');
      html.setAttribute('data-theme', salvo === 'goth' || salvo === 'cyber' ? (salvo === 'cyber' ? 'cyberpunk' : 'goth') : 'thrash');
    }
  }, []);

  useEffect(() => {
    const body = document.body;
    body.className = classes.body;
    document.documentElement.classList.toggle('no-scroll', classes.body === 'page-fixed');
    return () => {
      body.className = '';
      document.documentElement.classList.remove('no-scroll');
    };
  }, [classes.body]);

  // Transição entre rotas (preset `fadeFromRight` / `fadeFromLeft`).
  useLayoutEffect(() => {
    if (path === displayPath) return;
    // Troca apenas de idioma na mesma rota (/x/ <-> /pt/x/): atualiza no lugar
    // sem clonar a pagina inteira na transicao de saida.
    if (stripLangPrefix(path) === stripLangPrefix(displayPath)) {
      setDisplayPath(path);
      return;
    }
    const el = mainRef.current;
    const html = el?.innerHTML ?? '';
    const dir = directionRef.current;
    const antigas = classesDaRota(displayPath);
    setSaindo({ html, mainClass: antigas.main === '' ? undefined : antigas.main, direction: dir });
    setDisplayPath(path);

    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el !== null && html !== '' && !reduzido) {
      animRef.current?.cancel();
      const anim = el.animate(
        [
          { transform: dir === 'back' ? 'translateX(-100%)' : 'translateX(100%)' },
          { transform: 'translateX(0)' },
        ],
        { duration: 600, easing: 'ease', fill: 'both' },
      );
      animRef.current = anim;
      anim.onfinish = () => {
        anim.cancel();
        if (animRef.current === anim) animRef.current = null;
      };
      document.documentElement.classList.add('pt-running');
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setSaindo(null);
      document.documentElement.classList.remove('pt-running');
    }, 660);
  }, [path, displayPath]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      document.documentElement.classList.remove('pt-running');
    },
    [],
  );

  return (
    <>
      <Nav key="nav" />
      <main
        key="conteudo"
        ref={mainRef}
        className={
          [classes.main, saindo !== null ? 'pt-main' : ''].filter((valor) => valor !== '').join(' ') || undefined
        }
      >
        {/*
         * A home ocupa a tela inteira (hero + carrossel); todas as outras
         * páginas vão dentro de `.page-shell`, que limita a largura e centraliza.
         * Sem isso rankings/timeline/galeria/cover ficavam colados na borda
         * esquerda em telas largas.
         */}
        {classes.main === 'index' ? <Routes path={displayPath} initial={initial} articles={articles} search={search} /> : (
          <div className="page-shell">
            <Routes path={displayPath} initial={initial} articles={articles} search={search} />
          </div>
        )}
      </main>
      {saindo !== null ? (
        <div key="pt-exit" className={`pt__exit pt__exit--${saindo.direction}`} aria-hidden="true">
          <main className={saindo.mainClass} dangerouslySetInnerHTML={{ __html: saindo.html }} />
        </div>
      ) : null}
      <footer key="rodape" className="site-footer">
        <svg className="crest" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <path d="M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z" />
          <path d="M14 27V13l6 8 6-8v14" />
        </svg>
        <nav className="footer__nav">
          {/* Galeria fora do rodape junto com o menu.
          <a href="/gallery/">{t('nav.gallery', atual)}</a>
          <span className="footer__sep">·</span>
          */}
          <a href={localizeHref('/biography/', atual)}>{t('nav.bio', atual)}</a>
          <span className="footer__sep">·</span>
          <a href={localizeHref('/covers/', atual)}>{t('nav.covers', atual)}</a>
        </nav>
        <p className="footer__legal">© {new Date().getFullYear()} maphrasquad — {t('footer.legal', atual)}</p>
      </footer>
    </>
  );
}

function App(): ReactElement {
  return (
    <RouterProvider>
      <Casca />
    </RouterProvider>
  );
}

/**
 * Entrada do prerender: a rota vem do script e os dados ja estao em memoria,
 * entao a primeira renderizacao no Node ja tem o conteudo final.
 */
export function PrerenderApp({
  path,
  initial,
  articles,
  search,
  lang,
}: {
  readonly path: string;
  readonly initial: Loaded;
  readonly articles?: readonly BlogArticle[] | undefined;
  readonly search?: readonly SearchResult[] | undefined;
  readonly lang?: Lang | undefined;
}): ReactElement {
  return (
    <LangProvider value={lang ?? null}>
      <RouterProvider initialPath={path}>
        <Casca initial={initial} articles={articles} search={search} />
      </RouterProvider>
    </LangProvider>
  );
}

// no Node nao existe document: o modulo so monta o app no navegador
if (typeof document !== 'undefined') {
  const container = document.getElementById('root');
  if (container !== null) {
    createRoot(container).render(<App />);
  }
}
