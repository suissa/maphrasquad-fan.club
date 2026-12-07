import type { ReactElement } from 'react';

/** Indicador visual de carregamento sem texto para transições e carregamentos assíncronos. */
export function PageLoader(): ReactElement {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Carregando">
      <span className="page-loader__spinner" aria-hidden="true" />
    </div>
  );
}
