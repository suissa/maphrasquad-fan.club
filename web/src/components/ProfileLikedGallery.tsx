import { useEffect, useState, type ReactElement } from 'react';
import { CountUpNumber } from './CountUpNumber.js';
import { HeartLike } from './HeartLike.js';
import { api } from '../lib/api.js';
import { useLang } from '../lib/i18n.js';
import type { LikedGalleryItem } from '../types/domain.js';
import '../styles/liked-gallery.css';

export interface ProfileLikedGalleryProps {
  readonly items: readonly LikedGalleryItem[];
  readonly isPublic: boolean;
  readonly isOwner: boolean;
  readonly onVisibilityChange?: (nextPublic: boolean) => void;
}

export function ProfileLikedGallery({
  items,
  isPublic,
  isOwner,
  onVisibilityChange,
}: ProfileLikedGalleryProps): ReactElement | null {
  const en = useLang() === 'en';
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  if (!isOwner && (!isPublic || items.length === 0)) {
    return null;
  }

  const togglePrivacy = async (): Promise<void> => {
    const nextPublic = !isPublic;
    setBusy(true);
    setStatus(null);
    const result = await api.updateProfile({ likedGalleryPublic: nextPublic });
    setBusy(false);
    if (!result.ok) {
      setStatus(en ? 'Could not update privacy right now.' : 'Não foi possível atualizar a privacidade agora.');
      return;
    }
    onVisibilityChange?.(nextPublic);
    setStatus(
      nextPublic
        ? en
          ? 'Liked gallery is now visible on your public profile.'
          : 'Galeria liked agora está pública no seu perfil.'
        : en
          ? 'Liked gallery is now private (visible only to you).'
          : 'Galeria liked agora está privada (visível só para você).',
    );
  };

  return (
    <section
      className="liked-gallery"
      aria-label={en ? 'Liked gallery' : 'Galeria liked'}
      data-liked-gallery=""
      data-liked-gallery-visibility={isPublic ? 'public' : 'private'}
    >
      <div className="liked-gallery__head">
        <div>
          <h2>
            {en ? 'Liked gallery' : 'Galeria liked'} (<CountUpNumber value={items.length} />)
          </h2>
          <p className="liked-gallery__sub">
            {isPublic
              ? en
                ? 'Photos and arts liked across the gallery.'
                : 'Fotos e artes curtidas na galeria.'
              : en
                ? 'Hidden from visitors — only you can see this section.'
                : 'Oculta para visitantes — apenas você vê esta seção.'}
          </p>
        </div>

        {isOwner ? (
          <div className="liked-gallery__controls">
            <span className={isPublic ? 'liked-gallery__badge' : 'liked-gallery__badge is-private'}>
              {isPublic ? (en ? 'Public' : 'Pública') : en ? 'Private' : 'Privada'}
            </span>
            <button
              type="button"
              className="liked-gallery__toggle"
              disabled={busy}
              onClick={() => void togglePrivacy()}
              data-liked-gallery-toggle=""
            >
              {busy
                ? en
                  ? 'Saving…'
                  : 'Salvando…'
                : isPublic
                  ? en
                    ? 'Make private'
                    : 'Tornar privada'
                  : en
                    ? 'Make public'
                    : 'Tornar pública'}
            </button>
          </div>
        ) : null}
      </div>

      {status === null ? null : (
        <p className="liked-gallery__status" role="status">
          {status}
        </p>
      )}

      {items.length === 0 ? (
        <p className="liked-gallery__empty">
          {en
            ? 'You have not liked any gallery images yet. Explore /gallery/ and tap the heart!'
            : 'Você ainda não curtiu nenhuma imagem da galeria. Explore /gallery/ e clique no coração!'}
        </p>
      ) : (
        <div className="liked-gallery__grid">
          {items.map((item, idx) => (
            <figure key={item.id} className="liked-gallery__card" data-liked-gallery-item={item.id}>
              <button
                type="button"
                className="liked-gallery__img-btn"
                onClick={() => setActiveIndex(idx)}
                aria-label={item.alt}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </button>
              <figcaption className="liked-gallery__meta">
                <div className="liked-gallery__caption">
                  <p className="liked-gallery__title" title={item.alt}>
                    {item.alt}
                  </p>
                  {item.album ? (
                    <span className="liked-gallery__album">
                      {item.kind === 'art' ? `@${item.album}` : item.album}
                    </span>
                  ) : null}
                </div>
                <HeartLike scope="gallery" target={item.id} label={item.alt} size={28} />
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {activeItem === undefined ? null : (
        <div
          className="liked-gallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div className="liked-gallery__lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="liked-gallery__lightbox-close"
              aria-label={en ? 'Close' : 'Fechar'}
              onClick={() => setActiveIndex(null)}
            >
              ×
            </button>
            <img src={activeItem.src} alt={activeItem.alt} />
            <p className="liked-gallery__status">{activeItem.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
