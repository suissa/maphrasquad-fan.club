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
 *  - **o que já está na tela no primeiro paint aparece na hora**, sem fade nem
 *    atraso — era o que deixava o `h1` quase invisível no primeiro meio segundo;
 *  - o resto entra por `IntersectionObserver` (threshold 0.03, rootMargin
 *    `0 0 10% 0`), com atraso escalonado em `--d` para dar ritmo à lista.
 */
import { useEffect } from 'react';
import { useRouter } from '../lib/router.js';

/** Marca a página como "com JS vivo": o CSS só esconde a partir daqui. */
const CLASSE_JS = 'js-reveal';
/** Revela sem transição (elemento que já estava visível na abertura). */
const CLASSE_INSTANT = 'reveal--instant';

export function useReveal(chave?: string): void {
  const { path } = useRouter();
  const alvo = chave ?? path;

  useEffect(() => {
    // O conteúdo das rotas pode montar depois deste efeito (dados carregados
    // de forma assíncrona). Reobservamos após os dados, para pegar o que
    // apareceu depois.
    let io: IntersectionObserver | null = null;
    let cancelado = false;

    const observar = (): void => {
      if (cancelado || io !== null) return;
      const itens = Array.from(document.querySelectorAll('.reveal, .fade-up'));
      if (itens.length === 0) return;

      document.documentElement.classList.add(CLASSE_JS);

      const semObservador = !('IntersectionObserver' in window);
      const observador = semObservador
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('in');
                observador?.unobserve(entry.target);
              }
            },
            { threshold: 0.03, rootMargin: '0px 0px 10% 0px' },
          );
      io = observador;

      itens.forEach((item, indice) => {
        const elemento = item as HTMLElement;
        if (elemento.classList.contains('in')) return;

        const naTela = elemento.getBoundingClientRect().top < window.innerHeight;
        if (naTela || observador === null) {
          // Já visível: entra no mesmo frame, sem fade (nada de título apagado).
          elemento.style.setProperty('--d', '0s');
          elemento.classList.add(CLASSE_INSTANT, 'in');
          return;
        }

        if (elemento.style.getPropertyValue('--d') === '') {
          const atraso = Math.min(indice % 8, 7) * 0.07;
          elemento.style.setProperty('--d', `${atraso.toFixed(2)}s`);
        }
        observador.observe(elemento);
      });
    };

    // Tenta já, e de novo após os dados assíncronos da rota.
    observar();
    const t1 = window.setTimeout(observar, 60);
    const t2 = window.setTimeout(observar, 400);

    return () => {
      cancelado = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      io?.disconnect();
    };
    // Reexecuta a cada rota: o React monta elementos novos.
  }, [alvo]);
}
