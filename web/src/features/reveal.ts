/**
 * Revelação ao rolar — porte de `initReveal()` em `src/assets/app.js`.
 *
 * O CSS original deixa `.reveal` e `.fade-up` com `opacity: 0` e revela quando o
 * elemento recebe a classe `in`. Sem esse observador, as páginas ficavam visíveis
 * no DOM mas totalmente transparentes.
 *
 * Mesmo comportamento do original: `IntersectionObserver` com `threshold 0.03`,
 * `rootMargin 0 0 10% 0`, atraso escalonado em `--d` e remoção após o primeiro
 * cruzamento. Sem suporte a IO, revela tudo de uma vez.
 */
import { useEffect } from 'react';
import { useRouter } from '../lib/router.js';

export function useReveal(chave?: string): void {
  const { path } = useRouter();
  const alvo = chave ?? path;

  useEffect(() => {
    // O conteúdo das rotas pode montar depois deste efeito (dados carregados
    // de forma assíncrona). Reobservamos no próximo frame para pegar o que
    // apareceu e, se ainda não houver nada, saímos por conta própria.
    let io: IntersectionObserver | null = null;
    let cancelado = false;

    const observar = (): void => {
      if (cancelado || io !== null) return;
      const itens = Array.from(document.querySelectorAll('.reveal, .fade-up'));
      if (itens.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      for (const item of itens) item.classList.add('in');
      return;
    }

    const observador = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observador.unobserve(entry.target);
        }
      },
      { threshold: 0.03, rootMargin: '0px 0px 10% 0px' },
    );
    io = observador;

    itens.forEach((item, indice) => {
      const elemento = item as HTMLElement;
      if (elemento.style.getPropertyValue('--d') === '') {
        const atraso = Math.min(indice % 8, 7) * 0.07;
        elemento.style.setProperty('--d', `${atraso.toFixed(2)}s`);
      }
      // Quem já está na tela entra no próximo frame; o observador cuida do resto.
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
