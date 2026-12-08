/**
 * Router minimo, sem dependencia: resolve a rota atual e intercepta cliques em
 * links internos. As rotas publicas sao as mesmas que o gerador estatico
 * escreve — o app nunca inventa URL que o HTML nao tenha.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { appRenderiza } from './app-routes.js';

export interface RouterState {
  readonly path: string;
  readonly direction: 'forward' | 'back';
  readonly navigate: (to: string) => void;
}

const RouterContext = createContext<RouterState>({ path: '/', direction: 'forward', navigate: () => undefined });

export function useRouter(): RouterState {
  return useContext(RouterContext);
}

/** O app e servido em /app/; a rota de conteudo e o que vem depois disso. */
const BASE = '';

export function normalize(path: string): string {
  const clean = path.split('?')[0]?.split('#')[0] ?? '/';
  const withoutBase = clean === '/app' || clean === '/app/' ? '/' : clean.startsWith('/app/') ? clean.slice(4) : clean;
  if (withoutBase === '/' || withoutBase === '') return '/';
  return withoutBase.endsWith('/') ? withoutBase : `${withoutBase}/`;
}

export function RouterProvider({
  children,
  initialPath,
}: {
  children: ReactNode;
  /** Rota inicial. O prerender passa o caminho; o navegador usa a URL atual. */
  initialPath?: string;
}): React.ReactElement {
  const [path, setPath] = useState(() =>
    normalize(initialPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname)),
  );
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');

  useEffect(() => {
    const onPop = (): void => {
      setDirection('back');
      setPath(normalize(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);

    // delega cliques para navegacao sem recarregar
    const onClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (anchor === null) return;
      const href = anchor.getAttribute('href');
      if (href === null || !href.startsWith('/') || href.startsWith('//')) return;
      if (href.endsWith('.html') || href.endsWith('.xml') || href.endsWith('.txt') || href.startsWith('/data/')) return;
      // fora do app (blog, busca, guia MaphraGrowthz, detalhes): deixa o navegador
      // pedir a página ao servidor em vez de trocar para uma rota que não existe
      if (!appRenderiza(href)) return;
      event.preventDefault();
      window.history.pushState({}, '', `${BASE}${href}`);
      setDirection('forward');
      setPath(normalize(href));
      window.scrollTo({ top: 0 });
    };

    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const navigate = (to: string): void => {
    window.history.pushState({}, '', `${BASE}${to}`);
    setDirection('forward');
    setPath(normalize(to));
    window.scrollTo({ top: 0 });
  };

  return <RouterContext.Provider value={{ path, direction, navigate }}>{children}</RouterContext.Provider>;
}
