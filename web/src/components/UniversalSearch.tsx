/**
 * Busca universal no app React.
 *
 * Reusa as peças de `features/search.ts` — `matches`, `localResults`, `dedupe`,
 * `SEARCH_INDEX_PATH` e `api.searchPosts` — em vez de duplicar a regra. O que
 * muda é só a camada de UI (React em vez de DOM imperativo).
 *
 * Fontes, na mesma precedência do original:
 *  1. índice gerado (`/assets/search-index.json`, 3.650 itens);
 *  2. `[data-searchable]` da página atual;
 *  3. posts e rankings públicos da comunidade.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api, loadGeneratedJsonOr } from '../lib/api.js';
import { norm } from '../lib/escape.js';
import { t, useLang } from '../lib/i18n.js';
import {
  SEARCH_INDEX_PATH,
  dedupe,
  localResults,
  matches,
  type SearchResult,
} from '../features/search.js';
import type { SearchIndexItem } from '../types/domain.js';

const APP_SEARCH_PAGES: readonly {
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly url: string;
}[] = [
  { titleKey: 'search.compilations', descriptionKey: 'search.compilationsHint', url: 'reaction-compilations.html' },
  { titleKey: 'search.challenges', descriptionKey: 'search.challengesHint', url: 'desafios.html' },
  { titleKey: 'search.invites', descriptionKey: 'search.invitesHint', url: 'convites.html' },
  { titleKey: 'search.officialLikes', descriptionKey: 'search.officialLikesHint', url: 'maphra-like.html' },
];

/**
 * O índice é gerado para o site estático e usa nomes antigos de página
 * (`unethical.html`, `blog.html?article=…`, `galeria.html?foto=…`, `index.html#reacoes`).
 * No app a rota é limpa e mora sob `/app`. Este mapa traduz o que existe como
 * página no app; o resto cai na home, para o clique nunca dar 404.
 */
export function destinoNoApp(url: string): string {
  const [caminhoBruto, consulta] = url.split('?');
  const caminho = (caminhoBruto ?? '').replace(/^\.?\//, '').split('#')[0] ?? '';

  if (caminho === '' || caminho === 'index.html') return '/app/';
  if (caminho === 'blog.html') {
    // O app não tem página de blog: manda para a versão gerada (conteúdo completo).
    const artigo = new URLSearchParams(consulta ?? '').get('article');
    return artigo === null ? '/blog.html' : `/blog/${encodeURIComponent(artigo)}/`;
  }
  if (caminho === 'galeria.html') return '/app/gallery/';
  if (caminho === 'perfil.html') return '/app/timeline/';
  // o app tem a pagina de rankings (#38); antes caia em /app/ e nao levava a lugar nenhum.
  // Deep link da busca (#71): kind/id/song abrem a aba e destacam o conteudo.
  if (caminho === 'rankings.html') {
    const origem = new URLSearchParams(consulta ?? '');
    const filtro = new URLSearchParams();
    for (const chave of ['kind', 'id', 'song'] as const) {
      const valor = origem.get(chave);
      if (valor !== null && valor !== '') filtro.set(chave, valor);
    }
    const query = filtro.toString();
    return query === '' ? '/app/rankings/' : `/app/rankings/?${query}`;
  }
  if (caminho === 'reaction-compilations.html' || caminho === 'compilacoes.html') return '/app/compilations/';
  if (caminho === 'desafios.html') return '/app/challenges/';
  if (caminho === 'convites.html') return '/app/invites/';
  if (caminho === 'maphra-like.html') return '/app/official-likes/';
  // paginas legadas (nome em portugues) -> rota do app em ingles
  const LEGADAS: Record<string, string> = {
    'biografia.html': '/app/biography/',
    'visao.html': '/app/vision/',
    'conta.html': '/app/account/',
    'galeria.html': '/app/gallery/',
    'convidados.html': '/app/',
  };
  if (LEGADAS[caminho] !== undefined) return LEGADAS[caminho];

  if (caminho.startsWith('cover/')) {
    return `/app/${caminho.replace(/\/?$/, '/')}`;
  }
  // cover: a própria chave vira rota
  return `/app/covers/${encodeURIComponent(caminho.replace(/\.html$/, ''))}/`;
}

export interface UniversalSearchProps {
  /** Abre o resultado escolhido; padrão: navega para `url`. */
  readonly onPick?: (result: SearchResult) => void;
}

export function UniversalSearch({ onPick }: UniversalSearchProps): React.ReactElement {
  const atual = useLang();
  const [termo, setTermo] = useState('');
  const [indice, setIndice] = useState<readonly SearchIndexItem[]>([]);
  const [extras, setExtras] = useState<readonly SearchResult[]>([]);
  const [aberto, setAberto] = useState(false);
  const caixaRef = useRef<HTMLDivElement | null>(null);
  const sequencia = useRef(0);

  // Carrega o índice uma vez (o mesmo arquivo que o site estático usa).
  useEffect(() => {
    let vivo = true;
    void loadGeneratedJsonOr<readonly SearchIndexItem[]>(SEARCH_INDEX_PATH, []).then((itens) => {
      if (vivo) setIndice(itens);
    });
    return () => {
      vivo = false;
    };
  }, []);

  // Consulta conteúdos da comunidade, descartando resposta obsoleta por sequência.
  useEffect(() => {
    const cru = termo.trim();
    if (cru.length < 2) {
      setExtras([]);
      return;
    }
    const atual = ++sequencia.current;
    void Promise.all([api.searchPosts(cru), api.searchRankings(cru)]).then(([postsResult, rankingsResult]) => {
      if (atual !== sequencia.current) return;
      const posts = postsResult.ok
        ? postsResult.value.posts.map((post) => ({
          type: 'Post da comunidade',
          title: post.title,
          description: post.body.slice(0, 160),
          content: post.body,
          tags: post.tags,
          url: post.nick !== null ? `/profile/${encodeURIComponent(post.nick)}/` : '/timeline/',
        }))
        : [];
      const rankings = rankingsResult.ok
        ? rankingsResult.value.entries.map((entry) => ({
            type: `Ranking · ${entry.kind}`,
            title: entry.title,
            description: `${entry.author} — ${entry.description.slice(0, 120)}`,
            content: entry.description,
            tags: [entry.kind, ...entry.songKeys],
            url: `/rankings.html?q=${encodeURIComponent(cru)}`,
          }))
        : [];
      setExtras([...posts, ...rankings]);
    });
  }, [termo]);

  const resultados = useMemo<readonly SearchResult[]>(() => {
    const cru = termo.trim();
    if (cru.length === 0) return [];
    const needle = norm(cru.replace(/^#/, ''));
    const paginas = APP_SEARCH_PAGES.map(
      (item): SearchIndexItem => ({
        type: t('search.page', atual),
        title: t(item.titleKey, atual),
        description: t(item.descriptionKey, atual),
        tags: ['community', 'comunidade', 'reaction', 'reactions'],
        url: item.url,
      }),
    );
    const doIndice = [...indice, ...paginas].filter((item) => matches(item, cru, needle));
    return dedupe([...doIndice, ...localResults(), ...extras]);
  }, [termo, indice, extras, atual]);

  // Fecha ao clicar fora.
  useEffect(() => {
    if (!aberto) return;
    const aoClicar = (event: MouseEvent): void => {
      const alvo = event.target;
      if (alvo instanceof Node && caixaRef.current?.contains(alvo) === true) return;
      setAberto(false);
    };
    document.addEventListener('click', aoClicar);
    return () => document.removeEventListener('click', aoClicar);
  }, [aberto]);

  const escolher = useCallback(
    (resultado: SearchResult) => {
      setAberto(false);
      if (onPick !== undefined) {
        onPick(resultado);
        return;
      }
      window.history.pushState({}, '', destinoNoApp(resultado.url));
      window.dispatchEvent(new PopStateEvent('popstate'));
    },
    [onPick],
  );

  return (
    <div className="search" ref={caixaRef}>
      <input
        id="q"
        type="search"
        className="search__input"
        placeholder={t('search.placeholder', atual)}
        aria-label={t('search.label', atual)}
        value={termo}
        onChange={(event) => {
          setTermo(event.target.value);
          setAberto(true);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setTermo('');
            setAberto(false);
          }
          if (event.key === 'Enter') {
            const primeiro = resultados[0];
            if (primeiro !== undefined) escolher(primeiro);
          }
        }}
        onFocus={() => setAberto(true)}
      />
      {aberto && termo.trim().length > 0 ? (
        <div className="search__results" role="region" aria-live="polite" data-search-results>
          {resultados.length === 0 ? (
            <p className="search__empty">{t('search.empty', atual)} “{termo.trim()}”.</p>
          ) : (
            <ul>
              {resultados.map((resultado, posicao) => (
                <li key={`${resultado.url}|${resultado.title}|${posicao}`}>
                  <button type="button" onClick={() => escolher(resultado)}>
                    <span className="search__type">{resultado.type}</span>
                    <span className="search__title">{resultado.title}</span>
                    <span className="search__desc">{resultado.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
