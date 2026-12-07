import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  WheelEvent as ReactWheelEvent,
} from 'react';

export interface CoverFlowVideoInput {
  url: string;
  rawTitle?: string;
  banda?: string;
  musica?: string;
}

export interface CoverFlowItem {
  id: string;
  videoId: string;
  url: string;
  banda: string;
  musica: string;
}

export interface CoverFlowProps {
  items?: readonly CoverFlowVideoInput[];
  initialIndex?: number;
  cardWidth?: number;
  perspective?: number;
  showControls?: boolean;
  onChange?: (index: number, item: CoverFlowItem) => void;
}

export function stripParentheses(text: string): string {
  let result = text;
  let prev = '';
  while (result !== prev) {
    prev = result;
    result = result.replace(/\([^()]*\)/g, '');
  }
  return result.replace(/\s+/g, ' ').trim();
}

export function parseCoverTitle(rawTitle: string): { banda: string; musica: string } {
  const separator = ' - ';
  const idx = rawTitle.indexOf(separator);
  if (idx === -1) {
    return {
      banda: 'MAPHRA',
      musica: stripParentheses(rawTitle),
    };
  }
  return {
    banda: rawTitle.slice(0, idx).trim(),
    musica: stripParentheses(rawTitle.slice(idx + separator.length)),
  };
}

export function extractYouTubeId(urlOrId: string): string {
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ?? trimmed;
}

export const MAPHRA_VIDEOS: readonly CoverFlowVideoInput[] = [
  {
    url: 'https://www.youtube.com/watch?v=ILR4LQiLDE4',
    rawTitle: 'Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=sZALWV6Af_A',
    rawTitle: 'Jutes - Kill or be Killed (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=uGSxkRifGPc',
    rawTitle: 'Faouzia - Unethical (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=M1IZdScIFew',
    rawTitle: 'The Plot In You - Silence (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=r6L-GUOAhGo',
    rawTitle: 'Bring Me The Horizon - Doomed (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=LUiL0qsNg9w',
    rawTitle: 'Spiritbox - Circle With Me (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=j9kwNByV-ww',
    rawTitle: 'Linkin Park - The Emptiness Machine (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=34I06lVcDkc',
    rawTitle: 'BAD OMENS - Impose (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=MhHvH1h7hzI',
    rawTitle: 'POPPY, AMY LEE, COURTNEY LAPLANTE - End of You (MAPHRA Vocal Cover)',
  },
  {
    url: 'https://www.youtube.com/watch?v=R9Tdxd04sYg',
    rawTitle: 'BAD OMENS - Specter (MAPHRA Vocal Cover)',
  },
];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

export function CoverFlow({
  items = MAPHRA_VIDEOS,
  initialIndex = 0,
  cardWidth = 440,
  perspective = 1200,
  showControls = true,
  onChange,
}: CoverFlowProps) {
  const normalizedItems = useMemo<CoverFlowItem[]>(() => {
    return items.map((entry, idx) => {
      const videoId = extractYouTubeId(entry.url);
      const parsed = entry.rawTitle ? parseCoverTitle(entry.rawTitle) : null;
      const banda = (entry.banda ?? parsed?.banda ?? 'MAPHRA').trim();
      const musica = stripParentheses(entry.musica ?? parsed?.musica ?? '');

      return {
        id: `${videoId}-${idx}`,
        videoId,
        url: entry.url,
        banda,
        musica,
      };
    });
  }, [items]);

  const total = normalizedItems.length;

  const [activeIndex, setActiveIndex] = useState<number>(() => {
    if (total === 0) return 0;
    return ((initialIndex % total) + total) % total;
  });
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1200);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const isPointerDownRef = useRef<boolean>(false);
  const didDragRef = useRef<boolean>(false);
  const wheelLockRef = useRef<number>(0);
  const iframeRefs = useRef<Record<string, HTMLIFrameElement | null>>({});

  const safeActiveIndex = total === 0 ? 0 : activeIndex % total;
  const effectiveWidth = Math.min(cardWidth, Math.max(260, containerWidth - 48));
  const videoHeight = Math.round((effectiveWidth * 9) / 16);
  const footerHeight = 76;
  const cardHeight = videoHeight + footerHeight;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setContainerWidth(el.clientWidth);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const first = entries[0];
      if (first) {
        setContainerWidth(first.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      const normalized = ((nextIdx % total) + total) % total;
      setPlayingId(null);
      setActiveIndex(normalized);
      const nextItem = normalizedItems[normalized];
      if (nextItem) {
        onChange?.(normalized, nextItem);
      }
    },
    [total, normalizedItems, onChange]
  );

  // Pausa vídeos que saíram do centro para não tocar áudio sobreposto
  useEffect(() => {
    const currentItem = normalizedItems[safeActiveIndex];
    for (const [id, iframe] of Object.entries(iframeRefs.current)) {
      if (!iframe || id === currentItem?.id) continue;
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
          'https://www.youtube.com'
        );
      } catch {
        // Ignora caso o iframe ainda esteja carregando
      }
    }
  }, [safeActiveIndex, normalizedItems]);

  // Navegação por setas do teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        goTo(safeActiveIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goTo(safeActiveIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeActiveIndex, goTo]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStartXRef.current = e.clientX;
    isPointerDownRef.current = true;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;

    if (!didDragRef.current && Math.abs(deltaX) > 6) {
      didDragRef.current = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    if (didDragRef.current) {
      setDragOffset(deltaX / effectiveWidth);
    }
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (didDragRef.current) {
      if (dragOffset < -0.12) {
        goTo(safeActiveIndex + 1);
      } else if (dragOffset > 0.12) {
        goTo(safeActiveIndex - 1);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    dragStartXRef.current = null;
  };

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    goTo(e.deltaX > 0 ? safeActiveIndex + 1 : safeActiveIndex - 1);
  };

  if (total === 0) return null;

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        padding: '12px 0',
      }}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={handleWheel}
        style={{
          position: 'relative',
          width: '100%',
          height: `${cardHeight + (showControls ? 70 : 16)}px`,
          perspective: `${perspective}px`,
          transformStyle: 'preserve-3d',
          overflow: 'hidden',
          cursor: isDragging ? 'grabbing' : 'grab',
          touchAction: 'pan-y',
        }}
      >
        {normalizedItems.map((item, idx) => {
          const rawOffset = getCircularOffset(idx, safeActiveIndex, total);
          const offset = rawOffset + dragOffset;
          const abs = Math.abs(offset);
          const isActive = idx === safeActiveIndex;
          const isVisible = abs <= 2.6;

          const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
          const rotateY = Math.max(-50, Math.min(50, -offset * 38));
          const translateX = offset * (effectiveWidth * 0.56) + sign * (effectiveWidth * 0.14);
          const translateZ = -abs * 150;
          const scale = Math.max(0.72, 1 - abs * 0.08);

          const cardStyle: CSSProperties = {
            position: 'absolute',
            width: `${effectiveWidth}px`,
            height: `${cardHeight}px`,
            left: '50%',
            top: '50%',
            marginLeft: `${-effectiveWidth / 2}px`,
            marginTop: `${-cardHeight / 2}px`,
            borderRadius: '18px',
            overflow: 'hidden',
            background: '#0b0e14',
            boxShadow: isActive
              ? '0 26px 64px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(255, 255, 255, 0.22)'
              : '0 14px 36px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 255, 255, 0.08)',
            transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
            opacity: isVisible ? Math.max(0, 1 - abs * 0.22) : 0,
            zIndex: Math.round(100 - abs * 10),
            pointerEvents: isVisible ? 'auto' : 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            backfaceVisibility: 'hidden',
            willChange: 'transform, opacity',
            transition: isDragging
              ? 'none'
              : 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
          };

          return (
            <div key={item.id} style={cardStyle}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: `${videoHeight}px`,
                  background: '#000',
                }}
              >
                {isVisible && playingId === item.id ? (
                  <iframe
                    ref={(el) => {
                      iframeRefs.current[item.id] = el;
                    }}
                    src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1`}
                    title={`${item.banda} - ${item.musica}`}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 0,
                      display: 'block',
                      pointerEvents: isActive && !isDragging ? 'auto' : 'none',
                    }}
                  />
                ) : (
                  <>
                    <img
                      src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
                      alt={`${item.banda} - ${item.musica}`}
                      loading={isVisible ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        pointerEvents: 'none',
                      }}
                    />
                    {isActive ? (
                      <button
                        type="button"
                        aria-label={`Reproduzir ${item.banda} - ${item.musica}`}
                        onClick={() => {
                          if (!didDragRef.current) {
                            setPlayingId(item.id);
                          }
                        }}
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%)',
                          width: '62px',
                          height: '44px',
                          borderRadius: '12px',
                          border: '0',
                          background: 'rgba(220, 20, 40, 0.92)',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                        }}
                      >
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    ) : null}
                  </>
                )}

                {(!isActive || isDragging) && (
                  <div
                    onClick={() => {
                      if (!didDragRef.current && !isActive) {
                        goTo(idx);
                      }
                    }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 2,
                      cursor: isDragging ? 'grabbing' : 'pointer',
                    }}
                  />
                )}
              </div>

              <div
                onClick={() => {
                  if (!didDragRef.current && !isActive) {
                    goTo(idx);
                  }
                }}
                style={{
                  height: `${footerHeight}px`,
                  padding: '12px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  textAlign: 'center',
                  background:
                    'linear-gradient(180deg, rgba(16, 18, 24, 0.96) 0%, rgba(7, 10, 14, 0.99) 100%)',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  cursor: isActive ? 'default' : 'pointer',
                }}
              >
                <div
                  title={item.banda}
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.68)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.banda}
                </div>
                <div
                  title={item.musica}
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    fontSize: '17px',
                    fontWeight: 700,
                    color: '#ffffff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.musica}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showControls && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            type="button"
            onClick={() => goTo(safeActiveIndex - 1)}
            style={btnStyle}
            aria-label="Vídeo anterior"
          >
            ←
          </button>
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.65)',
              fontSize: '13px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              minWidth: '56px',
              textAlign: 'center',
            }}
          >
            {safeActiveIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => goTo(safeActiveIndex + 1)}
            style={btnStyle}
            aria-label="Próximo vídeo"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

const btnStyle: CSSProperties = {
  background: 'rgba(255, 255, 255, 0.08)',
  border: '1px solid rgba(255, 255, 255, 0.16)',
  color: '#ffffff',
  borderRadius: '999px',
  width: '38px',
  height: '38px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontSize: '16px',
};

export default CoverFlow;