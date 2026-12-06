/**
 * Acoes do cabecalho: seletor de idioma (com as bandeiras oficiais do site,
 * `brazil-flag.png` e `eua-flag.png`) e (no mobile) o menu hamburger.
 *
 * O idioma usa `lib/i18n.ts` (`useLang` + `setLang`), que atualiza todos os
 * componentes React e dispara `langchange` para o carrossel 3D.
 * O menu hamburger reaproveita as classes `.nav`/`.nav a` do `styles/site.css`.
 */
import { useEffect, useRef, useState, type ReactElement } from 'react';
import { setLang, t, useLang, type Lang } from '../lib/i18n.js';

export function LangSwitch(): ReactElement {
  const atual = useLang();

  const selecionar = (destino: Lang): void => {
    setLang(destino);
  };

  return (
    <div className="lang-toggle" role="group" aria-label={t('lang.label', atual)}>
      <button
        type="button"
        data-lang="pt"
        className={atual === 'pt' ? 'is-active' : undefined}
        aria-pressed={atual === 'pt'}
        aria-label="Português"
        title="Português"
        onClick={() => selecionar('pt')}
      >
        <img src="/assets/brazil-flag.png" alt="PT" width={24} height={24} />
      </button>
      <button
        type="button"
        data-lang="en"
        className={atual === 'en' ? 'is-active' : undefined}
        aria-pressed={atual === 'en'}
        aria-label="English"
        title="English"
        onClick={() => selecionar('en')}
      >
        <img src="/assets/eua-flag.png" alt="EN" width={24} height={24} />
      </button>
    </div>
  );
}

export interface Links {
  readonly href: string;
  readonly label: string;
}

export interface MobileMenuProps {
  readonly links: readonly Links[];
  readonly path: string;
}

/** Hamburguer no mobile: abre uma gaveta com todos os links. */
export function MobileMenu({ links, path }: MobileMenuProps): ReactElement {
  const atual = useLang();
  const [aberto, setAberto] = useState(false);
  const painel = useRef<HTMLDivElement | null>(null);

  // fecha ao trocar de rota (o link ja navega pelo href normal)
  useEffect(() => {
    setAberto(false);
  }, [path]);

  // Esc fecha
  useEffect(() => {
    if (!aberto) return undefined;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setAberto(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [aberto]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? t('menu.close', atual) : t('menu.open', atual)}
        onClick={() => setAberto((valor) => !valor)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <div
        id="menu-mobile"
        ref={painel}
        className={aberto ? 'menu-drawer is-open' : 'menu-drawer'}
        hidden={!aberto}
      >
        <nav className="nav" aria-label="Principal (mobile)">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={path === link.href ? 'is-active' : undefined}
              aria-current={path === link.href ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
