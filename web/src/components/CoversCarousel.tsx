/**
 * Carrossel de covers — porte de `src/assets/carousel.js` para React.
 *
 * Usa as classes do CSS original (`.index`, `.carousel`, `.carousel__strip`,
 * `__arrow`, `__dots`, `__meta`, `__index`, `__title`, `__stats`, `__cta`,
 * `__hint`), então visual, fontes, tema e transições vêm de `styles/site.css`.
 * Nada de estilo próprio aqui: só a estrutura e o comportamento do original —
 * arraste com snap, setas, teclado e dots.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { HeartLike } from '../components/HeartLike.js';
import { useFavorite } from '../features/favorite.js';
import { compact, datePt, duration } from '../lib/format.js';
import type { SiteCatalog } from '../types/domain.js';

/** Pixels de movimento que separam um clique simples de um arrasto de verdade. */
const LIMIAR_ARRASTE = 4;

export function CoversCarousel({ catalog }: { catalog: SiteCatalog }): React.ReactElement {
  const { isFavorite, votesFor, toggle } = useFavorite();
  const [indice, setIndice] = useState(0);
  // `.carousel` nasce com opacity:0 no CSS original; `is-ready` revela.
  const [pronto, setPronto] = useState(false);
  const trilhaRef = useRef<HTMLDivElement | null>(null);
  const arraste = useRef<{ x: number; scroll: number; ativo: boolean; capturado: boolean }>({
    x: 0,
    scroll: 0,
    ativo: false,
    capturado: false,
  });

  const songs = catalog.songs;
  const total = songs.length;
  const atual = songs[indice];

  const irPara = useCallback(
    (alvo: number) => {
      if (total === 0) return;
      const proximo = ((alvo % total) + total) % total;
      setIndice(proximo);
      const trilha = trilhaRef.current;
      const cartao = trilha?.children[proximo];
      if (trilha !== null && cartao instanceof HTMLElement) {
        trilha.scrollTo({
          left: cartao.offsetLeft - trilha.clientWidth / 2 + cartao.clientWidth / 2,
          behavior: 'smooth',
        });
      }
    },
    [total],
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setPronto(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'ArrowRight') irPara(indice + 1);
      if (event.key === 'ArrowLeft') irPara(indice - 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [indice, irPara]);

  if (atual === undefined) {
    return (
      <section className="carousel">
        <p className="carousel__hint">Nenhum cover no catálogo.</p>
      </section>
    );
  }

  return (
    <section
      className={pronto ? 'carousel is-ready' : 'carousel'}
      aria-roledescription="carrossel"
      aria-label="Covers da MAPHRA"
    >
      <div className="carousel__scrim" aria-hidden="true" />
      <div className="candle candle--scene" aria-hidden="true">
        <span className="candle__glow" />
        <span className="candle__stick" />
        <span className="candle__flame" />
      </div>

      <button
        type="button"
        className="carousel__arrow carousel__arrow--prev"
        aria-label="Cover anterior"
        onClick={() => irPara(indice - 1)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        className="carousel__arrow carousel__arrow--next"
        aria-label="Próximo cover"
        onClick={() => irPara(indice + 1)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div
        className="carousel__strip"
        ref={trilhaRef}
        onPointerDown={(event) => {
          const trilha = trilhaRef.current;
          if (trilha === null) return;
          // Nada de `setPointerCapture` aqui: capturar no `pointerdown` manda o
          // evento `click` para a trilha e o botão de favorita (e o coração)
          // nunca recebe o clique — só `elemento.click()` de script funcionava.
          arraste.current = { x: event.clientX, scroll: trilha.scrollLeft, ativo: true, capturado: false };
        }}
        onPointerMove={(event) => {
          const trilha = trilhaRef.current;
          if (trilha === null || !arraste.current.ativo) return;
          const dx = event.clientX - arraste.current.x;
          // Arrasto de verdade só depois de um limiar: clique simples continua
          // sendo clique no alvo original.
          if (!arraste.current.capturado) {
            if (Math.abs(dx) < LIMIAR_ARRASTE) return;
            arraste.current.capturado = true;
            trilha.setPointerCapture(event.pointerId);
          }
          trilha.scrollLeft = arraste.current.scroll - dx;
        }}
        onPointerUp={(event) => {
          const trilha = trilhaRef.current;
          const capturado = arraste.current.capturado;
          arraste.current.ativo = false;
          arraste.current.capturado = false;
          if (trilha === null) return;
          if (capturado && trilha.hasPointerCapture(event.pointerId)) {
            trilha.releasePointerCapture(event.pointerId);
          }
          const centro = trilha.scrollLeft + trilha.clientWidth / 2;
          let melhor = 0;
          let menor = Number.POSITIVE_INFINITY;
          Array.from(trilha.children).forEach((filho, pos) => {
            if (!(filho instanceof HTMLElement)) return;
            const meio = filho.offsetLeft + filho.clientWidth / 2;
            const distancia = Math.abs(meio - centro);
            if (distancia < menor) {
              menor = distancia;
              melhor = pos;
            }
          });
          setIndice(melhor);
        }}
      >
        {songs.map((song, pos) => {
          const ativo = pos === indice;
          const favorita = isFavorite(song.key);
          return (
            <article
              key={song.key}
              className={ativo ? 'carousel__card is-active' : 'carousel__card'}
              data-cover-card={song.key}
              onClick={() => irPara(pos)}
            >
              <img src={song.thumb} alt={song.title} loading={pos < 3 ? 'eager' : 'lazy'} width={480} height={270} />
              <div className="card__actions">
                <button
                  type="button"
                  className={favorita ? 'fav-react__btn fav-react__btn--small is-active' : 'fav-react__btn fav-react__btn--small'}
                  aria-pressed={favorita}
                  data-fav-key={song.key}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggle(song.key);
                  }}
                >
                  <span aria-hidden="true">{favorita ? '★' : '☆'}</span>
                  <span className="fav-react__label">Favorita</span>
                  <span className="fav-react__count" aria-hidden="true">
                    {votesFor(song.key)}
                  </span>
                </button>
                <HeartLike scope="song" target={song.key} label={song.title} size={36} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="carousel__meta">
        <span className="carousel__index">
          {String(indice + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="carousel__title">{atual.title}</span>
        <p className="carousel__stats">
          {compact(atual.views)} views · {atual.totalReactions} reações · {duration(atual.lengthSeconds)} ·{' '}
          {datePt(atual.publish)}
        </p>
        <a className="carousel__cta" href={`/covers/${atual.key}/`}>
          Abrir cover
        </a>
      </div>

      <div className="carousel__dots">
        {songs.map((song, pos) => (
          <button
            key={song.key}
            type="button"
            className={pos === indice ? 'carousel__dot is-active' : 'carousel__dot'}
            aria-label={song.title}
            aria-pressed={pos === indice}
            data-i={pos}
            onClick={() => irPara(pos)}
          />
        ))}
      </div>

      <p className="carousel__hint">Arraste, use as setas ou ← → para navegar</p>
    </section>
  );
}
