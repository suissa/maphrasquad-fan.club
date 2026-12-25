/**
 * Card de destaque "MY DREAM" dentro do perfil público (`/profile/<nick>/`).
 * Leva o visitante para a página cinematográfica `/profile/<nick>/my-dream/`.
 */
import type { ReactElement } from 'react';
import { t, useLang } from '../lib/i18n.js';
import type { ProfileDreamSummary } from '../types/domain.js';

export interface ProfileDreamCardProps {
  readonly dream: ProfileDreamSummary | null | undefined;
  readonly nick: string | null;
  readonly isOwner: boolean;
}

export function ProfileDreamCard({ dream, nick, isOwner }: ProfileDreamCardProps): ReactElement | null {
  const atual = useLang();
  if (nick === null || nick.length === 0) return null;

  const href = `/profile/${encodeURIComponent(nick)}/my-dream/`;

  if (dream === null || dream === undefined) {
    if (!isOwner) return null;
    return (
      <section className="profile-dream-card profile-dream-card--empty" data-profile-dream-empty>
        <p className="profile-dream-card__eyebrow">{t('dream.eyebrow', atual)}</p>
        <h2 className="profile-dream-card__title">{t('dream.cardEmptyTitle', atual)}</h2>
        <a href={href} className="profile-dream-card__cta">
          {t('dream.cardEmptyCta', atual)}
        </a>
      </section>
    );
  }

  return (
    <section className="profile-dream-card" data-profile-dream>
      <p className="profile-dream-card__eyebrow">{t('dream.eyebrow', atual)}</p>
      <h2 className="profile-dream-card__title">{dream.headline}</h2>
      {dream.dreamFeat.length === 0 && dream.bonusFeat.length === 0 ? null : (
        <ul className="profile-dream-card__chips" aria-label={t('dream.lineupTitle', atual)}>
          {dream.dreamFeat.map((name) => (
            <li key={name} className="profile-dream-card__chip">
              {name}
            </li>
          ))}
          {dream.bonusFeat.map((name) => (
            <li key={name} className="profile-dream-card__chip profile-dream-card__chip--bonus">
              + {name}
            </li>
          ))}
        </ul>
      )}
      <a href={href} className="profile-dream-card__cta">
        {t('dream.cardCta', atual)}
      </a>
    </section>
  );
}
