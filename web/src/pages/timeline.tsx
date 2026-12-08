/**
 * Posts dos usuários (timeline) no app.
 *
 * O feed público (`/api/timeline/feed`) não exige sessão; a timeline própria
 * (`/api/timeline`) exige. Aqui usamos o feed e, sem sessão, mostramos o recado
 * em vez de uma lista vazia — curtida e compartilhamento continuam disponíveis
 * em cada post (ver `UserPost`).
 */
import { useEffect, useState } from 'react';
import { UserPost } from '../components/UserPost.js';
import { SessionBox } from '../components/SessionBox.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import type { Catalog } from '../features/catalog.js';
import type { TimelinePost } from '../types/domain.js';

type LoadState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly posts: readonly TimelinePost[] }
  | { readonly kind: 'empty' }
  | { readonly kind: 'anon' }
  | { readonly kind: 'error'; readonly message: string };

export function TimelinePage({ catalog }: { catalog: Catalog }): React.ReactElement {
  const atual = useLang();
  const en = atual === 'en';
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [aviso, setAviso] = useState<string | null>(null);
  const [recarregar, setRecarregar] = useState(0);

  /**
   * Compartilhar usa o share kit da API (`/api/timeline/:id/share`), que devolve
   * a legenda pronta. Copiamos para a área de transferência — é o mesmo fluxo do
   * `share.js` antigo para Instagram/TikTok (não há postagem automática).
   */
  async function compartilhar(post: TimelinePost): Promise<void> {
    const kit = await api.shareTimeline(post.id);
    if (!kit.ok) {
      setAviso(en ? 'could not prepare the share right now' : 'não foi possível preparar o compartilhamento agora');
      return;
    }
    try {
      await navigator.clipboard.writeText(kit.value.caption);
      setAviso(en ? 'caption copied — paste it on Instagram or TikTok' : 'legenda copiada — cole no Instagram ou TikTok');
    } catch {
      setAviso(en ? 'your browser blocked the copy; open the post page' : 'seu navegador bloqueou a cópia; abra a página do post');
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    /**
     * De onde vêm os posts:
     *  1. `GET /api/timeline` — os meus (exige sessão);
     *  2. `GET /api/timeline/feed` — posts de AMIGOS (exige sessão; o servidor faz
     *     JOIN com friendships, então pode voltar vazio mesmo com posts públicos);
     *  3. `GET /api/search/posts` — posts públicos de qualquer pessoa, que é a
     *     única leitura realmente pública da timeline.
     * Sem sessão, só a (3) responde; a página continua útil e explica o resto.
     */
    /**
     * De onde vêm os posts:
     *  1. `GET /api/timeline` — os meus (exige sessão);
     *  2. `GET /api/timeline/feed` — posts de AMIGOS (exige sessão; o servidor faz
     *     JOIN com friendships, então volta vazio mesmo com posts públicos);
     *  3. `GET /api/search/posts` — posts públicos de qualquer pessoa (única
     *     leitura realmente pública);
     *  4. `GET /api/profiles/:nick/timeline` — posts completos de um perfil, com
     *     `songId`/`artId`; é o que permite distinguir os três tipos de post.
     *     A busca pública NÃO devolve esses campos (ver `SearchPost`).
     */
    async function carregar(): Promise<void> {
      const [proprios, feed, publicos] = await Promise.all([
        api.timeline(controller.signal),
        api.timelineFeed(controller.signal),
        api.searchPosts('post', controller.signal),
      ]);
      if (controller.signal.aborted) return;

      const porId = new Map<string, TimelinePost>();
      const add = (posts: readonly TimelinePost[]): void => {
        for (const post of posts) porId.set(post.id, post);
      };
      if (proprios.ok) add(proprios.value.posts);
      if (feed.ok) add(feed.value.posts);

      const nicks = new Set<string>();
      if (publicos.ok) {
        for (const item of publicos.value.posts) {
          if (item.nick !== null && item.nick.length > 0) nicks.add(item.nick);
        }
      }

      const perfis = await Promise.all(
        [...nicks].slice(0, 8).map((nick) => api.profileTimeline(nick, controller.signal)),
      );
      if (controller.signal.aborted) return;
      for (const perfil of perfis) {
        if (perfil.ok) add(perfil.value.posts);
      }

      const posts = [...porId.values()].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
      if (posts.length > 0) {
        setState({ kind: 'ready', posts });
        return;
      }
      /**
       * Zero posts tem três motivos diferentes e a tela precisa dizer qual é:
       *  - 401 na timeline própria: ninguém está logado;
       *  - as três leituras falharam: é erro de rede/5xx de verdade;
       *  - sobrou tudo ok e vazio: a pessoa está logada e ainda não escreveu nada.
       * Antes o caso (c) caía em "Could not load", assustando quem só tinha 0 posts.
       */
      const semSessao = !proprios.ok && proprios.error.status === 401;
      const falhaReal = !proprios.ok && !feed.ok && !publicos.ok && !semSessao;
      if (semSessao) {
        setState({ kind: 'anon' });
        return;
      }
      if (falhaReal) {
        setState({
          kind: 'error',
          message: en ? 'Could not load the posts right now.' : 'Não foi possível carregar os posts agora.',
        });
        return;
      }
      setState({ kind: 'empty' });
    }

    void carregar();
    return () => controller.abort();
  }, [recarregar, en]);

  const total = state.kind === 'ready' ? state.posts.length : 0;

  return (
    <article className="timeline">
      <h1>{en ? 'Community posts' : 'Posts da comunidade'}</h1>
      <p className="lead">
        {state.kind === 'ready' ? (
          <>
            <CountUpNumber value={total} /> {en ? 'post(s) published by users.' : 'post(s) publicados por usuários.'}
          </>
        ) : null}
      </p>

      <SessionBox onLogged={() => setRecarregar((n) => n + 1)} />

      {state.kind === 'loading' ? <PageLoader /> : null}

      {state.kind === 'error' ? (
        <p className="empty" data-timeline-error>
          {state.message}
        </p>
      ) : null}

      {state.kind === 'anon' ? (
        <p className="empty" data-timeline-anon>
          {en
            ? 'Sign in to see your posts and your friends feed. Meanwhile, the public search finds posts by their text.'
            : 'Entre na conta para ver seus posts e o feed de amigos. Enquanto isso, a busca pública encontra posts pelo texto.'}
        </p>
      ) : null}

      {state.kind === 'empty' ? (
        <p className="empty" data-timeline-empty>
          {en ? 'No posts yet — the first one can be yours.' : 'Nenhum post ainda — o primeiro pode ser seu.'}
        </p>
      ) : null}

      {aviso === null ? null : (
        <p className="timeline__aviso" role="status" data-timeline-aviso>
          {aviso}
        </p>
      )}

      {state.kind === 'ready'
        ? state.posts.map((post) => (
            <UserPost
              key={post.id}
              post={post}
              song={post.songId === null || post.songId === undefined ? undefined : catalog.byKey.get(post.songId)}
              onShare={(alvo) => {
                void compartilhar(alvo);
              }}
            />
          ))
        : null}
    </article>
  );
}
