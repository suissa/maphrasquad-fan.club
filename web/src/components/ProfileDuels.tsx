import type { ReactElement } from 'react';
import { t, useLang } from '../lib/i18n.js';
import type { ProfileDuelPicksSummary } from '../types/domain.js';
import '../styles/vocal-duels.css';

export interface ProfileDuelsProps {
  readonly duelPicks: ProfileDuelPicksSummary | null | undefined;
  readonly isOwner?: boolean;
}

export function ProfileDuels({ duelPicks, isOwner = false }: ProfileDuelsProps): ReactElement | null {
  const lang = useLang();
  const hasPicks = duelPicks !== null && duelPicks !== undefined && duelPicks.total > 0;

  if (!hasPicks && !isOwner) return null;

  return (
    <section className="profile-duels" aria-label={t('duels.profileTitle', lang)} data-profile-duels="">
      <div className="profile-duels__head">
        <div>
          <h2>{t('duels.profileTitle', lang)}</h2>
          <p className="profile-duels__sub">{t('duels.profileSub', lang)}</p>
        </div>
        <a className="profile-duels__link" href="/duels/">
          {hasPicks ? t('duels.profileEdit', lang) : t('duels.profileStart', lang)}
        </a>
      </div>

      {hasPicks && duelPicks ? (
        <>
          <div className="profile-duels__score">
            <div className="profile-duels__score-card">
              <b>{duelPicks.total}</b>
              <span>{t('duels.profileTotal', lang)}</span>
            </div>
            <div className="profile-duels__score-card profile-duels__score-card--maphra">
              <b>{duelPicks.maphraCount}</b>
              <span>{t('duels.profileMaphra', lang)}</span>
            </div>
            <div className="profile-duels__score-card profile-duels__score-card--rival">
              <b>{duelPicks.rivalCount}</b>
              <span>{t('duels.profileRivals', lang)}</span>
            </div>
          </div>

          <ul className="profile-duels__grid">
            {duelPicks.items.map((pick) => {
              const choseMaphra = pick.choice === 'maphra';
              const winnerName = choseMaphra ? 'MAPHRA' : pick.rivalName;
              return (
                <li
                  key={pick.duelId}
                  className={`profile-duels__item ${choseMaphra ? 'profile-duels__item--maphra' : 'profile-duels__item--rival'}`}
                  data-profile-duel={pick.duelId}
                >
                  <span className="profile-duels__matchup">
                    {pick.rivalName} vs MAPHRA
                  </span>
                  <span className="profile-duels__winner">
                    {choseMaphra ? '★ ' : '◆ '}
                    {winnerName}
                  </span>
                  <span className="profile-duels__band">{pick.band}</span>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="empty">{t('duels.profileEmpty', lang)}</p>
      )}
    </section>
  );
}
