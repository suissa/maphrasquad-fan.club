/**
 * Acoes do cabecalho: seletor de idioma e (no mobile) o menu hamburger.
 *
 * O idioma ja existia em `lib/i18n.ts` (`maphra-lang` no localStorage,
 * `data-i18n` no HTML); aqui so expomos um botao que alterna PT/EN e reaplica
 * as traducoes. O menu hamburger reaproveita as classes `.nav`/`.nav a` que o
 * `styles/site.css` original define — nao ha estilo novo para os links.
 */
import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { lang, setLang, applyStatic, t, type Lang } from '../lib/i18n.js';

export function LangSwitch(): ReactElement {
  const [atual, setAtual] = useState<Lang>(() => lang());

  const trocar = useCallback(() => {
    const proximo: Lang = atual === 'pt' ? 'en' : 'pt';
    setLang(proximo);
    setAtual(proximo);
    // O React mantem o texto dos componentes; `data-i18n` cobre o restante.
    applyStatic();
  }, [atual]);

  return (
    <button type="button" className="lang-switch" onClick={trocar} aria-label={t('nav.account')}>
      <span className={atual === 'pt' ? 'is-active' : undefined}>PT</span>
      <span className="lang-switch__sep" aria-hidden="true">
        /
      </span>
      <span className={atual === 'en' ? 'is-active' : undefined}>EN</span>
    </button>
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
  const [aberto, setAberto] = useState(false);
  const painel = useRef<HTMLDivElement | null>(null);

  // fecha ao trocar de rota (o link ja navega pelo href normal)
  useEffect(() => {
    setAberto(false);
  }, [path]);

  // Esc fecha e devolve o foco ao botao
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
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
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
