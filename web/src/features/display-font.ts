/**
 * Fonte de display do site (Road Rage) só aparece com o arquivo pronto.
 *
 * A fonte é um OTF de 341 KB (187 KB em woff2) e, no celular, levava 1–2 s para
 * chegar. Com `font-display: swap` o texto aparecia nesse meio-tempo na fonte
 * de fallback — no botão CONFIRM isso ficava feio. Aqui a gente segura o
 * rótulo até `document.fonts` garantir que a Road Rage está carregada e libera
 * a exibição com o atributo `data-display-font="ready"` no `<html>`; o CSS do
 * botão esconde o texto enquanto o atributo não existe.
 *
 * Se a fonte falhar (rede, arquivo ausente), o botão não pode ficar vazio: um
 * limite de segurança libera o texto em `FALLBACK_MS`.
 */
import { useEffect } from 'react';

/** Família usada nos títulos e no botão principal do login. */
export const DISPLAY_FONT_FAMILY = 'Road Rage';

/** Atributo lido pelo CSS para revelar o texto. */
export const DISPLAY_FONT_ATTRIBUTE = 'data-display-font';

/** Tamanho do botão CONFIRM (é o maior uso da fonte, então é o que importa). */
const PROBE = `34px "${DISPLAY_FONT_FAMILY}"`;
const PROBE_TEXT = 'CONFIRM';

/** Quanto esperar antes de mostrar o texto com a fonte de fallback. */
const FALLBACK_MS = 3000;

/** Promessa compartilhada: a fonte é a mesma em toda a aplicação. */
let pending: Promise<void> | null = null;

/**
 * Garante que o `<html>` ganha `data-display-font="ready"` quando a Road Rage
 * estiver utilizável. Idempotente: chamar de novo reaproveita a promessa.
 */
export function ensureDisplayFontReady(): Promise<void> {
  const root = document.documentElement;
  if (root.getAttribute(DISPLAY_FONT_ATTRIBUTE) === 'ready') return Promise.resolve();
  if (pending !== null) return pending;

  const release = () => {
    root.setAttribute(DISPLAY_FONT_ATTRIBUTE, 'ready');
  };

  const fonts = document.fonts;
  if (fonts === undefined) {
    release();
    pending = Promise.resolve();
    return pending;
  }

  pending = new Promise<void>((resolve) => {
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      window.clearTimeout(limit);
      release();
      resolve();
    };
    // A fonte pode estar carregada e ainda nao ter sido aplicada no desenho:
    // liberar no mesmo frame mostra o texto uma vez na fonte de fallback.
    // Dois frames de espera deixam o navegador pintar com a Road Rage antes.
    const finish = () => {
      window.requestAnimationFrame(() => window.requestAnimationFrame(reveal));
    };
    const limit = window.setTimeout(finish, FALLBACK_MS);

    void fonts
      .load(PROBE, PROBE_TEXT)
      .then(() => fonts.ready)
      .then(finish)
      .catch(finish);
  });

  return pending;
}

/** Hook da tela de login: dispara a checagem no primeiro render. */
export function useDisplayFontReady(): void {
  useEffect(() => {
    void ensureDisplayFontReady();
  }, []);
}
