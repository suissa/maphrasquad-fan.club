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
import { Suspense, lazy, useEffect, useState, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, useRouter } from './lib/router.js';
import { loadCatalog, EMPTY_CATALOG, type Catalog } from './features/catalog.js';
import { loadContent } from './features/content.js';
import { EMPTY_CONTENT, type SiteContent } from './types/content.js';
import type { SiteCatalog } from './types/domain.js';
import { BiographyPage, CoversPage, VisionPage } from './pages/index.js';
import { CoverPage } from './pages/cover.js';
import { ProfilePage } from './pages/profile.js';
import { UniversalSearch } from './components/UniversalSearch.js';
import './styles/main.css';
import './styles/pages.css';

const GalleryPage = lazy(() => import('./pages/index.js').then((module) => ({ default: module.GalleryPage })));
const AnalysesPage = lazy(() => import('./pages/index.js').then((module) => ({ default: module.AnalysesPage })));
const McpPanel = lazy(() => import('./pages/mcp.js').then((module) => ({ default: module.McpPanel })));
const SuggestionsPage = lazy(() => import('./pages/index.js').then((module) => ({ default: module.SuggestionsPage })));
const TimelinePage = lazy(() => import('./pages/timeline.js').then((module) => ({ default: module.TimelinePage })));

interface Loaded {
  readonly catalog: Catalog;
  readonly content: SiteContent;
}

function useLoaded(): Loaded {
  const [loaded, setLoaded] = useState<Loaded>({ catalog: EMPTY_CATALOG, content: EMPTY_CONTENT });

  useEffect(() => {
    let alive = true;
    void Promise.all([loadCatalog(), loadContent()]).then(([catalog, content]) => {
      if (!alive) return;
      setLoaded({ catalog, content });
    });
    return () => {
      alive = false;
    };
  }, []);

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

function Nav(): ReactElement {
  const { path } = useRouter();
  const links = [
    { href: '/', label: 'Início' },
    { href: '/covers/', label: 'Covers' },
    { href: '/biografia/', label: 'Biografia' },
    { href: '/visao/', label: 'Minha visão' },
    { href: '/galeria/', label: 'Galeria' },
    { href: '/analises/', label: 'Análises' },
    { href: '/sugestoes/', label: 'Sugestões' },
    { href: '/timeline/', label: 'Posts' },
    { href: '/mcp/', label: 'MCP' },
  ];
  return (
    <header className="site-header">
      <a className="brand" href="/">
        maphrasquad
      </a>
      <UniversalSearch />
      <nav aria-label="Principal">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={path === link.href ? 'is-active' : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function NotFound({ path }: { path: string }): ReactElement {
  return (
    <article>
      <h1>Página não encontrada</h1>
      <p className="lead">
        A rota <code>{path}</code> não existe neste app. Os links do menu levam ao conteúdo disponível.
      </p>
      <ul>
        <li>
          <a href="/covers/">Covers</a>
        </li>
        <li>
          <a href="/biografia/">Biografia</a>
        </li>
        <li>
          <a href="/galeria/">Galeria</a>
        </li>
      </ul>
    </article>
  );
}

function Routes(): ReactElement {
  const { path } = useRouter();
  const { catalog, content } = useLoaded();
  const site = asSiteCatalog(catalog);

  if (path === '/' || path === '/covers/') return <CoversPage catalog={site} />;
  if (path === '/biografia/') return <BiographyPage content={content} />;
  if (path === '/visao/') return <VisionPage content={content} />;
  if (path === '/galeria/')
    return (
      <Suspense fallback={<p>Carregando galeria…</p>}>
        <GalleryPage content={content} />
      </Suspense>
    );
  if (path === '/analises/')
    return (
      <Suspense fallback={<p>Carregando análises…</p>}>
        <AnalysesPage content={content} />
      </Suspense>
    );
  if (path === '/mcp/')
    return (
      <Suspense fallback={<p>Carregando MCP…</p>}>
        <McpPanel />
      </Suspense>
    );
  if (path === '/sugestoes/')
    return (
      <Suspense fallback={<p>Carregando sugestões…</p>}>
        <SuggestionsPage content={content} />
      </Suspense>
    );

  // cover do app: mesma URL do HTML gerado, com favorita + coração
  const cover = path.match(/^\/covers\/([^/]+)\/$/);
  if (cover !== null && cover[1] !== undefined) {
    return <CoverPage catalog={site} songKey={cover[1]} />;
  }

  // perfil público: usa a favorita que a API já entrega no payload
  const perfil = path.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);
  if (perfil !== null && perfil[1] !== undefined) {
    return <ProfilePage nick={perfil[1]} />;
  }

  if (path === '/timeline/')
    return (
      <Suspense fallback={<p>Carregando posts…</p>}>
        <TimelinePage catalog={catalog} />
      </Suspense>
    );

  // rotas de detalhe: o HTML gerado e o dono (SEO), o app informa e aponta
  const detail = path.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);
  if (detail !== null) {
    return (
      <article>
        <h1>Conteúdo gerado</h1>
        <p className="lead">
          Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com
          reações e player.
        </p>
        <p>
          <a href={`/${detail[1]}/${detail[2]}.html`}>Abrir versão estática</a>
        </p>
      </article>
    );
  }

  return <NotFound path={path} />;
}

function App(): ReactElement {
  return (
    <RouterProvider>
      <Nav />
      <main>
        <Routes />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} maphrasquad — arquivo não oficial de fãs.</p>
      </footer>
    </RouterProvider>
  );
}

const container = document.getElementById('root');
if (container !== null) {
  createRoot(container).render(<App />);
}
