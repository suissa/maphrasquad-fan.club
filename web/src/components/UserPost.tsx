/**
 * Post de usuário na timeline, em React.
 *
 * Os três tipos que o sistema publica (`share.js` do front antigo) são:
 *  1. só texto;
 *  2. texto + capa de uma música do catálogo (`songId`);
 *  3. texto + arte do perfil (`artId`).
 *
 * Todos recebem o mesmo coração de curtida, além de compartilhar.
 *
 * Curtida por tipo (a API só aceita `song | reaction | gallery | blog`; post de
 * timeline não tem escopo próprio — POST /api/hearts com `post` devolve
 * `scope invalido`). Então o alvo do coração é o que o post carrega:
 *  - capa de música  -> escopo `song`, alvo = `songId` (que É a chave do cover,
 *                       ex. `silence`; o id do YouTube nunca entra aqui);
 *  - arte do perfil  -> escopo `gallery`, alvo = artId;
 *  - só texto        -> escopo `blog`,  alvo = `post:<id>` (o servidor aceita
 *                       target livre até 120 caracteres, então a curtida é real).
 */
import { HeartLike } from '../components/HeartLike.js';
import { compact, duration } from '../lib/format.js';
import type { TimelinePost } from '../types/domain.js';
import type { Song } from '../types/domain.js';

export type PostKind = 'text' | 'song' | 'art';

export function postKind(post: TimelinePost): PostKind {
  if (post.artId !== null && post.artId !== undefined) return 'art';
  if (post.songId !== null && post.songId !== undefined) return 'song';
  return 'text';
}

function Hashtags({ body }: { body: string }): React.ReactElement {
  const parts = body.split(/(#[A-Za-z0-9_-]+)/g);
  return (
    <p className="post__body">
      {parts.map((part, index) =>
        part.startsWith('#') && part.length > 1 ? (
          <a key={index} className="post__tag" href={`/buscar.html?q=${encodeURIComponent(part)}`}>
            {part}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

const VISIBILITY_LABEL: Record<string, string> = {
  public: 'Público',
  friends: 'Somente amigos',
  private: 'Só eu',
};

export interface UserPostProps {
  readonly post: TimelinePost;
  /** Nick do autor, quando conhecido (necessário para montar a URL da arte). */
  readonly nick?: string | null;
  /** Música do catálogo quando o post carrega uma capa. */
  readonly song?: Song | undefined;
  readonly onShare?: (post: TimelinePost) => void;
}

export function UserPost({ post, nick = null, song, onShare }: UserPostProps): React.ReactElement {
  const kind = postKind(post);
  const autor = post.nick ?? nick;

  return (
    <article className="post" data-post={post.id} data-post-kind={kind} data-searchable={post.body}>
      <header className="post__head">
        {autor === null || autor.length === 0 ? null : (
          <a className="post__author" href={`/profile/${encodeURIComponent(autor)}/`}>
            @{autor}
          </a>
        )}
        <span className="post__when">{new Date(post.createdAt).toLocaleDateString('pt-BR')}</span>
        <span className={`post__badge post__badge--${post.visibility}`}>
          {VISIBILITY_LABEL[post.visibility] ?? post.visibility}
        </span>
      </header>

      <Hashtags body={post.body} />

      {kind === 'art' && autor !== null && post.artId !== null && post.artId !== undefined ? (
        <div className="post__media">
          <img
            src={`/api/profiles/${encodeURIComponent(autor)}/arts/${encodeURIComponent(post.artId)}/img`}
            alt="arte do post"
            loading="lazy"
          />
        </div>
      ) : null}

      {kind === 'song' && post.songId !== null && post.songId !== undefined ? (
        <div className="post__media">
          <a href={`/covers/${post.songId}/`}>
            {song === undefined ? null : (
              <img src={song.thumb} alt={song.title} loading="lazy" />
            )}
          </a>
          {song === undefined ? null : (
            <p className="meta">
              {song.title} · {compact(song.views)} views · {duration(song.lengthSeconds)}
            </p>
          )}
        </div>
      ) : null}

      <footer className="post__foot">
        {kind === 'song' && post.songId !== null && post.songId !== undefined ? (
          // curtida do cover que o post carrega (escopo aceito pela API)
          <HeartLike scope="song" target={post.songId} label={song?.title ?? 'cover do post'} size={36} />
        ) : kind === 'art' && post.artId !== null && post.artId !== undefined ? (
          // arte vive na galeria: mesmo escopo das fotos
          <HeartLike scope="gallery" target={post.artId} label="arte do post" size={36} />
        ) : (
          // Post sem mídia não tem alvo canônico no servidor (timeline não tem
          // escopo próprio). O target é o próprio id do post: /api/hearts aceita
          // `target` livre até 120 caracteres, então a curtida é real e estável.
          <HeartLike scope="blog" target={`post:${post.id}`} label="post" size={36} />
        )}
        <button type="button" className="post__share" onClick={() => onShare?.(post)}>
          Compartilhar
        </button>
      </footer>
    </article>
  );
}
