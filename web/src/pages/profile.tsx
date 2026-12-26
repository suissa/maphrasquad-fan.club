/**
 * Perfil público no app (`/profile/<nick>/`).
 *
 * Exibe:
 *  - cabeçalho, My Dream, cover favorita e duelos vocais;
 *  - Galeria liked (com botão de privacidade para o dono);
 *  - Artes do usuário (com upload otimizado máx. 800px WebP/JPG e exclusão para o dono).
 */
import { useEffect, useState, type ChangeEvent, type ReactElement } from 'react';
import { HeartLike } from '../components/HeartLike.js';
import { ProfileDuels } from '../components/ProfileDuels.js';
import { ProfileDreamCard } from '../components/ProfileDreamCard.js';
import { ProfileFavorite } from '../components/ProfileFavorite.js';
import { ProfileLikedGallery } from '../components/ProfileLikedGallery.js';
import { CountUpNumber } from '../components/CountUpNumber.js';
import { PageLoader } from '../components/PageLoader.js';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import type {
  LikedGalleryItem,
  ProfileDreamSummary,
  ProfileDuelPicksSummary,
  ProfileFavorite as Favorite,
} from '../types/domain.js';

interface ArtRow {
  readonly id: string;
  readonly filename?: string | null;
  readonly title?: string | null;
  readonly mime?: string | null;
  readonly size?: number;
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
  readonly likedGalleryPublic: boolean;
}

interface PerfilPayload {
  readonly profile: Perfil;
  readonly favorite?: Favorite | null;
  readonly dream?: ProfileDreamSummary | null;
  readonly duelPicks?: ProfileDuelPicksSummary | null;
  readonly likedGallery: readonly LikedGalleryItem[];
  readonly arts?: readonly ArtRow[];
  readonly songs?: readonly SongRow[];
}

type Estado =
  | { readonly kind: 'loading' }
  | { readonly kind: 'ok'; readonly dados: PerfilPayload }
  | { readonly kind: 'erro'; readonly mensagem: string };

function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function extrairLikedGallery(raw: unknown): readonly LikedGalleryItem[] {
  if (!Array.isArray(raw)) return [];
  const items: LikedGalleryItem[] = [];
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) continue;
    const row = entry as Record<string, unknown>;
    if (typeof row['id'] !== 'string' || typeof row['src'] !== 'string') continue;
    items.push({
      id: row['id'],
      src: row['src'],
      alt: typeof row['alt'] === 'string' ? row['alt'] : 'galeria',
      album: typeof row['album'] === 'string' ? row['album'] : null,
      likedAt: typeof row['likedAt'] === 'string' ? row['likedAt'] : '',
      kind: row['kind'] === 'art' ? 'art' : 'gallery',
    });
  }
  return items;
}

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
    likedGalleryPublic: p['likedGalleryPublic'] !== false,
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
    likedGallery: extrairLikedGallery(record['likedGallery']),
    arts,
    songs,
  };
}

export function ProfilePage({ nick }: { nick: string }): ReactElement {
  const atual = useLang();
  const en = atual === 'en';
  const [estado, setEstado] = useState<Estado>({ kind: 'loading' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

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

  const { profile, favorite, dream, duelPicks, likedGallery, arts, songs } = estado.dados;
  const isOwner = profile.owner === true;
  const artList = arts ?? [];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setSelectedFile(event.target.files?.[0] ?? null);
    setUploadNotice(null);
  };

  const handleUploadArt = async (): Promise<void> => {
    if (!selectedFile) return;
    setUploadBusy(true);
    setUploadNotice(null);

    let dataUrl: string;
    try {
      dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ''));
        reader.onerror = () => reject(new Error('read error'));
        reader.readAsDataURL(selectedFile);
      });
    } catch {
      setUploadBusy(false);
      setUploadNotice(en ? 'Could not read image file.' : 'Não foi possível ler o arquivo.');
      return;
    }

    const result = await api.uploadProfileArt({
      filename: selectedFile.name,
      mime: selectedFile.type || 'image/jpeg',
      data: dataUrl,
    });
    setUploadBusy(false);

    if (!result.ok) {
      setUploadNotice(result.error.message || (en ? 'Upload failed.' : 'Falha ao enviar a imagem.'));
      return;
    }

    const uploaded = result.value.art;
    const savedPct =
      uploaded.originalSize > 0
        ? Math.max(0, Math.round((uploaded.savedBytes / uploaded.originalSize) * 100))
        : 0;
    const fmt = uploaded.format === 'webp' ? 'WebP' : 'JPG';
    setUploadNotice(
      en
        ? `Saved as ${fmt} · ${formatKb(uploaded.size)} · ${uploaded.width}×${uploaded.height} (${savedPct}% smaller, original deleted).`
        : `Salva em ${fmt} · ${formatKb(uploaded.size)} · ${uploaded.width}×${uploaded.height} (${savedPct}% menor, original removida).`,
    );
    setSelectedFile(null);
    setEstado((prev) => {
      if (prev.kind !== 'ok') return prev;
      return {
        kind: 'ok',
        dados: {
          ...prev.dados,
          arts: [
            { id: uploaded.id, filename: uploaded.filename, mime: uploaded.mime, size: uploaded.size },
            ...(prev.dados.arts ?? []),
          ],
        },
      };
    });
  };

  const handleDeleteArt = async (artId: string): Promise<void> => {
    const result = await api.deleteProfileArt(artId);
    if (!result.ok) return;
    setEstado((prev) => {
      if (prev.kind !== 'ok') return prev;
      return {
        kind: 'ok',
        dados: {
          ...prev.dados,
          arts: (prev.dados.arts ?? []).filter((item) => item.id !== artId),
          likedGallery: prev.dados.likedGallery.filter((item) => item.id !== artId),
        },
      };
    });
  };

  return (
    <article className="profile" data-profile={profile.nick ?? nick}>
      <header>
        <h1>{profile.displayName ?? profile.nick}</h1>
        {profile.nick === null ? null : <p className="meta">@{profile.nick}</p>}
        {profile.bio === null || profile.bio.length === 0 ? null : <p className="lead">{profile.bio}</p>}
      </header>

      <ProfileDreamCard dream={dream} nick={profile.nick} isOwner={isOwner} />

      <ProfileFavorite favorite={favorite} nick={profile.nick} />

      <ProfileDuels duelPicks={duelPicks} isOwner={isOwner} />

      <ProfileLikedGallery
        items={likedGallery}
        isPublic={profile.likedGalleryPublic}
        isOwner={isOwner}
        onVisibilityChange={(nextPublic) =>
          setEstado((prev) =>
            prev.kind !== 'ok'
              ? prev
              : {
                  kind: 'ok',
                  dados: {
                    ...prev.dados,
                    profile: { ...prev.dados.profile, likedGalleryPublic: nextPublic },
                  },
                },
          )
        }
      />

      {songs === undefined || songs.length === 0 ? null : (
        <section>
          <h2>{en ? 'Songs on this profile' : 'Músicas deste perfil'}</h2>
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

      {!isOwner && artList.length === 0 ? null : (
        <section className="profile-arts" data-profile-arts="">
          <div className="profile-arts__head">
            <div>
              <h2>
                {en ? 'Gallery' : 'Artes'} (<CountUpNumber value={artList.length} />)
              </h2>
              <p className="profile-arts__sub">
                {en
                  ? 'Images are automatically resized up to 800px wide, converted to the smallest WebP/JPG, and the original is removed.'
                  : 'As imagens são redimensionadas para até 800px de largura, convertidas para o menor entre WebP/JPG e a original é apagada.'}
              </p>
            </div>
          </div>

          {isOwner ? (
            <div className="profile-arts__upload">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                onChange={handleFileChange}
                aria-label={en ? 'Choose image to upload' : 'Escolher imagem para enviar'}
              />
              <button
                type="button"
                className="profile-arts__btn"
                disabled={uploadBusy || selectedFile === null}
                onClick={() => void handleUploadArt()}
                data-profile-art-upload=""
              >
                {uploadBusy ? (en ? 'Optimizing…' : 'Otimizando…') : en ? 'Upload image' : 'Enviar imagem'}
              </button>
              {uploadNotice === null ? null : (
                <p className="liked-gallery__status" role="status" data-profile-art-status="">
                  {uploadNotice}
                </p>
              )}
            </div>
          ) : null}

          {artList.length === 0 ? null : (
            <div className="liked-gallery__grid">
              {artList.map((art) => {
                const label = art.title ?? art.filename ?? (en ? 'profile art' : 'arte do perfil');
                return (
                  <figure key={art.id} className="liked-gallery__card">
                    <div className="liked-gallery__img-btn" style={{ cursor: 'default' }}>
                      <img
                        src={`/api/profiles/${encodeURIComponent(profile.nick ?? nick)}/arts/${encodeURIComponent(art.id)}/img`}
                        alt={label}
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="liked-gallery__meta">
                      <div className="liked-gallery__caption">
                        <p className="liked-gallery__title" title={label}>
                          {label}
                        </p>
                        {typeof art.size === 'number' && art.size > 0 ? (
                          <span className="liked-gallery__album">{formatKb(art.size)}</span>
                        ) : null}
                      </div>
                      <HeartLike scope="gallery" target={art.id} label={label} size={28} />
                      {isOwner ? (
                        <button
                          type="button"
                          className="profile-arts__delete"
                          onClick={() => void handleDeleteArt(art.id)}
                          aria-label={en ? 'Delete image' : 'Excluir imagem'}
                        >
                          {en ? 'Delete' : 'Excluir'}
                        </button>
                      ) : null}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </section>
      )}
    </article>
  );
}
