/**
 * Revelação ao rolar — porte de `initReveal()` em `src/assets/app.js`.
 *
 * O CSS original deixa `.reveal` e `.fade-up` com `opacity: 0` e revela quando o
 * elemento recebe a classe `in`. Sem esse observador, as páginas ficavam visíveis
 * no DOM mas totalmente transparentes.
 *
 * Regras que este hook garante:
 *  - **nada fica invisível por acidente**: o estado `opacity: 0` só existe sob
 *    `html.js-reveal`, marcado aqui. Se o hook não rodar (erro, bundle quebrado),
 *    o conteúdo aparece normal, sem animação;
 *  - **o que já está na tela aparece na hora**, sem fade nem atraso;
 *  - **navegação interna também revela**: a troca de rota monta o conteúdo novo
 *    depois (a transição dura ~600 ms), então um `MutationObserver` reprocessa
 *    os elementos que chegam tarde — sem ele, o conteúdo da rota nova nascia
 *    sob `html.js-reveal` e nunca recebia `in`;
 *  - o resto entra por `IntersectionObserver`, com atraso escalonado em `--d`.
 */
import { useEffect } from 'react';
import { useRouter } from '../lib/router.js';

/** Marca a página como "com JS vivo": o CSS só esconde a partir daqui. */
const CLASSE_JS = 'js-reveal';
/** Revela sem transição (elemento que já estava visível na abertura). */
const CLASSE_INSTANT = 'reveal--instant';
/** Seletor dos elementos animados. */
const SELETOR = '.reveal, .fade-up';

export function useReveal(chave?: string): void {
  const { path } = useRouter();
  const alvo = chave ?? path;

  useEffect(() => {
    let cancelado = false;
    let agendado = 0;

    const observador =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('in');
                observador?.unobserve(entry.target);
              }
            },
            { threshold: 0.03, rootMargin: '0px 0px 10% 0px' },
          )
        : null;

    /** Revela no mesmo frame, sem transição (elemento já visível na abertura). */
    const revelarAgora = (elemento: HTMLElement): void => {
      elemento.style.setProperty('--d', '0s');
      elemento.classList.add(CLASSE_INSTANT, 'in');
    };

    /**
     * Dá destino a todo elemento animado que ainda não foi revelado.
     * Idempotente: pode rodar quantas vezes for preciso (mutação, retry, rota).
     */
    const processar = (): void => {
      if (cancelado) return;
      const pendentes = Array.from(document.querySelectorAll<HTMLElement>(SELETOR)).filter(
        (elemento) => !elemento.classList.contains('in'),
      );
      if (pendentes.length === 0) return;

      // Só esconde (via CSS) quando há algo para animar de fato.
      document.documentElement.classList.add(CLASSE_JS);

      pendentes.forEach((elemento, indice) => {
        const naTela = elemento.getBoundingClientRect().top < window.innerHeight;
        if (naTela || observador === null) {
          revelarAgora(elemento);
          return;
        }
        if (elemento.style.getPropertyValue('--d') === '') {
          elemento.style.setProperty('--d', `${(Math.min(indice % 8, 7) * 0.07).toFixed(2)}s`);
        }
        observador.observe(elemento);
      });
    };

    /** Reprocessa no próximo frame (uma vez só por lote de mutações). */
    const agendar = (): void => {
      if (agendado !== 0 || cancelado) return;
      agendado = window.requestAnimationFrame(() => {
        agendado = 0;
        processar();
      });
    };

    processar();

    // A rota nova chega depois da transição (~600 ms): reprocessa o que montar.
    const retries = [60, 300, 650, 1000, 1600].map((ms) => window.setTimeout(processar, ms));

    // Conteúdo que entra por dados assíncronos ou clique em outro link.
    const mutacoes = new MutationObserver(agendar);
    mutacoes.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelado = true;
      if (agendado !== 0) window.cancelAnimationFrame(agendado);
      for (const id of retries) window.clearTimeout(id);
      mutacoes.disconnect();
      observador?.disconnect();
    };
    // Reexecuta a cada rota: o React monta elementos novos.
  }, [alvo]);
}
