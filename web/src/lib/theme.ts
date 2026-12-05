/**
 * Tema — mesma chave `maphra-theme` e mesmos atributos do front antigo:
 * o gótico e o `:root` (monocromatico) e temas novos entram em
 * `html[data-theme="..."]`, sem tocar no gótico.
 */
import { KEYS, readString, writeString } from './storage.js';

export type Theme = 'gothic' | 'cyber';

const THEMES: readonly Theme[] = ['gothic', 'cyber'];

export function isTheme(value: string | null): value is Theme {
  return value !== null && (THEMES as readonly string[]).includes(value);
}

export function currentTheme(): Theme {
  const stored = readString(KEYS.theme);
  return isTheme(stored) ? stored : 'gothic';
}

/** Aplica o tema no <html>. `gothic` remove o atributo (e a base do CSS). */
export function applyTheme(theme: Theme): void {
  if (theme === 'gothic') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
  writeString(KEYS.theme, theme);
}

export function initTheme(): void {
  applyTheme(currentTheme());
}
