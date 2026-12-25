import type { ReactElement } from 'react';
import { t, useLang } from '../lib/i18n.js';

/**
 * Aviso obrigatorio sobre imagens/prints cadastrados no Best Reaction:
 * nao mostrar o video da Maphra, apenas a expressao dos reactors.
 */
export function BestReactionNotice(): ReactElement {
  const lang = useLang();
  return (
    <aside
      className="best-reaction-notice"
      role="note"
      aria-label={t('bestReaction.ruleTitle', lang)}
      data-best-reaction-notice=""
    >
      <p className="best-reaction-notice__title">{t('bestReaction.ruleTitle', lang)}</p>
      <p className="best-reaction-notice__body">{t('bestReaction.ruleBody', lang)}</p>
      <p className="best-reaction-notice__report">{t('bestReaction.reportNotice', lang)}</p>
    </aside>
  );
}
