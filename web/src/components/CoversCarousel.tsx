/**
 * Carrossel da home — markup IDENTICO ao do HTML gerado pelo site.
 *
 * O CSS de `site.css` posiciona cada peca por classe e por irmao (`>`, `+`,
 * `:nth-child`). Por isso o desenho aqui e copia literal do original, nao uma
 * "versao React": qualquer `div` extra muda o layout. Os nomes saem do proprio
 * `dist/index.html`, extraidos campos a campo.
 *
 * A animacao 3D fica em `CoverflowCarousel.tsx` (porte de `src/assets/carousel.js`).
 */
import { useCallback, useEffect, useRef, type ReactElement } from 'react';
import { mountCarousel, type CarouselCover } from './CoverflowCarousel.js';
import { useRouter } from '../lib/router.js';
import { t, useLang } from '../lib/i18n.js';

export interface CoversHero {
  readonly covers: number;
  readonly views: number;
  readonly reactions: number;
}

export interface CoversCarouselProps {
  readonly covers: readonly CarouselCover[];
}

export function CoversCarousel({ covers }: CoversCarouselProps): ReactElement {
  const { navigate } = useRouter();
  const atual = useLang();

  const container = useRef<HTMLDivElement | null>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const title = useRef<HTMLHeadingElement | null>(null);
  const statsEl = useRef<HTMLParagraphElement | null>(null);
  const cta = useRef<HTMLAnchorElement | null>(null);
  const index = useRef<HTMLSpanElement | null>(null);
  const dots = useRef<HTMLDivElement | null>(null);
  const prev = useRef<HTMLButtonElement | null>(null);
  const next = useRef<HTMLButtonElement | null>(null);

  const onOpen = useCallback(
    (cover: CarouselCover) => {
      navigate(cover.href);
    },
    [navigate],
  );

  useEffect(() => {
    const refs = { container, canvas, title, stats: statsEl, cta, index, dots, prev, next };
    return mountCarousel({ covers, refs, onOpen });
  }, [covers, onOpen]);

  return (
    <section className="carousel" id="carousel" ref={container}>
      <canvas id="carousel-canvas" ref={canvas} />
      <div className="carousel__scrim" aria-hidden="true" />

      <div className="candle candle--scene" aria-hidden="true">
        <span className="candle__glow" />
        <span className="candle__stick" />
        <span className="candle__flame" />
      </div>

      <button
        className="carousel__arrow carousel__arrow--prev"
        type="button"
        aria-label={t('carousel.prev', atual)}
        ref={prev}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        className="carousel__arrow carousel__arrow--next"
        type="button"
        aria-label={t('carousel.next', atual)}
        ref={next}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="carousel__meta">
        <span className="carousel__index" id="carousel-index" ref={index}>
          01 / {String(covers.length).padStart(2, '0')}
        </span>
        <h2 className="carousel__title" id="carousel-title" ref={title} />
        <p className="carousel__stats" id="carousel-stats" ref={statsEl} />
        <a
          className="carousel__cta"
          id="carousel-cta"
          href={covers[0]?.href ?? '/covers/'}
          ref={cta}
        />
      </div>

      <div className="carousel__dots" id="carousel-dots" ref={dots}>
        {covers.map((cover, i) => (
          <button
            key={cover.key}
            type="button"
            className={i === 0 ? 'carousel__dot is-active' : 'carousel__dot'}
            data-i={i}
            aria-label={cover.title}
          />
        ))}
      </div>

      {/* <p className="carousel__hint">{t('carousel.hint', atual)}</p> */}

      {/* dados que o site original também embute na página */}
      <script type="application/json" id="covers-data" suppressHydrationWarning>
        {JSON.stringify(covers)}
      </script>
    </section>
  );
}

export type { CarouselCover };
