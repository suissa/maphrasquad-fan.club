/**
 * Perfil público no app (`/app/profile/<nick>/`).
 *
 * Consome `GET /api/profiles/:nick`, que já traz tudo o que a tela mostra:
 * `profile`, `favorite`, `arts`, `moments`, `songs` e `ranking`. Perfil privado
 * responde 404 para quem não é dono — a tela trata isso como "indisponível",
 * sem revelar se o nick existe.
 *
 * A favorita vem pronta no payload (commit `92a42df`), então o bloco não faz
 * requisição própria nem depende de `/api/favorites`.
 */
import { useEffect, useState } from 'react';
import { HeartLike } from '../components/HeartLike.js';
import { ProfileDuels } from '../components/ProfileDuels.js';
import { ProfileDreamCard } from '../components/ProfileDreamCard.js';
import { ProfileFavorite } from '../components/ProfileFavorite.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import type { ProfileDreamSummary, ProfileDuelPicksSummary, ProfileFavorite as Favorite } from '../types/domain.js';

interface ArtRow {
  readonly id: string;
  readonly title?: string | null;
}
interface SongRow {
  readonly key: string;
  readonly title: string;
  readonly artist?: string;
}

interface Perfil {
  readonly nick: string | null;
  readonly displayName: string | null;
  readonly bio: string | null;
  readonly country: string | null;
  readonly isPrivate: boolean;
  readonly owner?: boolean;
}

interface PerfilPayload {
  readonly profile: Perfil;
  readonly favorite?: Favorite | null;
  readonly dream?: ProfileDreamSummary | null;
  readonly duelPicks?: ProfileDuelPicksSummary | null;
  readonly arts?: readonly ArtRow[];
  readonly songs?: readonly SongRow[];
}

type Estado =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ok'; readonly dados: PerfilPayload }
  | { readonly kind: 'erro'; readonly mensagem: string };

/** A API tipa `profile` dentro do payload; o cliente devolve o objeto cru. */
function extrairPerfil(value: unknown): PerfilPayload | null {
  if (typeof value !== 'object' || value === null) return null;
  const record = value as Record<string, unknown>;
  const profile = record['profile'];
  if (typeof profile !== 'object' || profile === null) return null;
  const p = profile as Record<string, unknown>;
  if (typeof p['nick'] !== 'string') return null;

  const favorite = record['favorite'];
  const perfil: Perfil = {
    nick: typeof p['nick'] === 'string' ? p['nick'] : null,
    displayName: typeof p['displayName'] === 'string' ? p['displayName'] : null,
    bio: typeof p['bio'] === 'string' ? p['bio'] : null,
    country: typeof p['country'] === 'string' ? p['country'] : null,
    isPrivate: p['isPrivate'] === true,
    owner: p['owner'] === true,
  };

  const rawDuelPicks = record['duelPicks'];
  const duelPicks =
    typeof rawDuelPicks === 'object' && rawDuelPicks !== null
      ? (rawDuelPicks as ProfileDuelPicksSummary)
      : null;
  const rawDream = record['dream'];
  const dream =
    typeof rawDream === 'object' && rawDream !== null && typeof (rawDream as Record<string, unknown>)['headline'] === 'string'
      ? (rawDream as ProfileDreamSummary)
      : null;
  const arts = Array.isArray(record['arts']) ? (record['arts'] as readonly ArtRow[]) : [];
  const songs = Array.isArray(record['songs']) ? (record['songs'] as readonly SongRow[]) : [];

  return {
    profile: perfil,
    favorite: typeof favorite === 'object' && favorite !== null ? (favorite as Favorite) : null,
    dream,
    duelPicks,
    arts,
    songs,
  };
}

export function ProfilePage({ nick }: { nick: string }): React.ReactElement {
  const atual = useLang();
  const [estado, setEstado] = useState<Estado>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setEstado({ kind: 'loading' });

    void api.publicProfile(nick, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setEstado({
          kind: 'erro',
          mensagem:
            result.error.status === 404
              ? 'Perfil indisponível (pode não existir ou ser privado).'
              : 'Não foi possível carregar o perfil agora.',
        });
        return;
      }
      const dados = extrairPerfil(result.value);
      if (dados === null) {
        setEstado({ kind: 'erro', mensagem: 'Resposta de perfil inesperada.' });
        return;
      }
      setEstado({ kind: 'ok', dados });
    });

    return () => controller.abort();
  }, [nick]);

  if (estado.kind === 'loading') return <PageLoader />;
  if (estado.kind === 'erro') {
    return (
      <article>
        <h1>Perfil</h1>
        <p className="empty" data-profile-error>
          {estado.mensagem}
        </p>
      </article>
    );
  }

  const { profile, favorite, dream, duelPicks, arts, songs } = estado.dados;

  return (
    <article className="profile" data-profile={profile.nick ?? nick}>
      <header>
        <h1>{profile.displayName ?? profile.nick}</h1>
        {profile.nick === null ? null : <p className="meta">@{profile.nick}</p>}
        {profile.bio === null || profile.bio.length === 0 ? null : <p className="lead">{profile.bio}</p>}
      </header>

      <ProfileDreamCard dream={dream} nick={profile.nick} isOwner={profile.owner === true} />

      <ProfileFavorite favorite={favorite} nick={profile.nick} />

      <ProfileDuels duelPicks={duelPicks} isOwner={profile.owner === true} />

      {songs === undefined || songs.length === 0 ? null : (
        <section>
          <h2>{atual === 'en' ? 'Songs on this profile' : 'Músicas deste perfil'}</h2>
          <ul>
            {songs.map((song) => (
              <li key={song.key}>
                <a href={`/covers/${song.key}/`}>{song.title}</a>
                {song.artist === undefined ? null : <span className="meta"> — {song.artist}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {arts === undefined || arts.length === 0 ? null : (
        <section>
          <h2>Artes (<CountUpNumber value={arts.length} />)</h2>
          <div className="grid">
            {arts.map((art) => (
              <figure key={art.id} className="card">
                <img
                  src={`/api/profiles/${encodeURIComponent(profile.nick ?? nick)}/arts/${encodeURIComponent(art.id)}/img`}
                  alt={art.title ?? 'arte'}
                  loading="lazy"
                />
                {art.title === null || art.title === undefined ? null : <figcaption>{art.title}</figcaption>}
                <HeartLike scope="gallery" target={art.id} label={art.title ?? 'arte do perfil'} size={34} />
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
