/**
 * Bloco "favorita" de um perfil, equivalente ao `#pub-favorite` do site antigo.
 *
 * O dado vem pronto da API (`favorite` em `GET /api/profiles/:nick`), então o
 * componente não faz chamada própria: quem renderiza já tem o perfil carregado.
 *
 * Identidade é o **id do cover** (`favorite.id`, ex. `unethical`). A capa vem em
 * `favorite.image` e a página em `favorite.page` — o front não monta essas URLs,
 * porque o arquivo da imagem é nomeado pelo id do vídeo no servidor e isso não é
 * assunto do cliente. `youtubeUrl` serve só para abrir o vídeo.
 */
import type { ProfileFavorite as Favorite } from '../types/domain.js';

export interface ProfileFavoriteProps {
  readonly favorite: Favorite | null | undefined;
  readonly nick?: string | null;
}

export function ProfileFavorite({ favorite, nick }: ProfileFavoriteProps): React.ReactElement | null {
  if (favorite === null || favorite === undefined) return null;

  const quem = nick === null || nick === undefined || nick.length === 0 ? '' : ` de @${nick}`;
  const pessoas = favorite.votes === 1 ? '1 pessoa' : `${favorite.votes} pessoas`;

  return (
    <section className="profile-favorite" data-profile-favorite={favorite.id}>
      <h2>Favorita{quem}</h2>
      <div className="profile-favorite__row">
        <img src={favorite.image} alt={favorite.title} width={160} height={90} loading="lazy" />
        <p>
          <strong>{favorite.title}</strong>
          <span className="meta">
            {' '}
            · {favorite.artist} · {pessoas}
          </span>
        </p>
      </div>
      <p>
        <a href={`/covers/${encodeURIComponent(favorite.id)}/`}>Ouvir no app</a> ·{' '}
        <a href={favorite.page}>Ver no site</a> ·{' '}
        <a href={favorite.youtubeUrl} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
      </p>
    </section>
  );
}
