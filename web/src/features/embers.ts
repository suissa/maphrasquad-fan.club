/**
 * Atmosfera de vela — porte de `src/assets/embers.js`.
 *
 * O original e um IIFE que cria um `<canvas class="embers">` e o insere antes
 * do primeiro filho do `<body>`. A logica (bokeh das fairy lights, pocos de
 * luz de vela por tema, `prefers-reduced-motion`) e a mesma; aqui vira um hook
 * para o React montar e desmontar junto com a tela.
 */
import { useEffect } from 'react';

interface Palette {
  readonly v: readonly string[];
  readonly t: readonly string[];
  readonly pool: readonly string[];
}

const PALETTES: Record<string, Palette> = {
  thrash: {
    v: ['205, 205, 212', '150, 150, 160', '230, 230, 235'],
    t: ['120, 120, 130', '165, 165, 175'],
    pool: ['42, 42, 48', '24, 24, 28', '14, 14, 18'],
  },
  goth: {
    v: ['255, 255, 255', '232, 232, 232', '255, 255, 255'],
    t: ['210, 210, 210', '170, 170, 170'],
    pool: ['255, 255, 255', '72, 72, 72', '24, 24, 24'],
  },
  cyberpunk: {
    v: ['255, 79, 216', '255, 45, 149', '34, 240, 255'],
    t: ['0, 229, 255', '120, 240, 255'],
    pool: ['255, 45, 149', '122, 32, 255', '0, 229, 255'],
  },
};

interface Light {
  x: number;
  y: number;
  r: number;
  c: string;
  a: number;
  vx: number;
  vy: number;
  ph: number;
  sp: number;
  blur: boolean;
}

interface Pool {
  x: number;
  y: number;
  r: number;
  a: number;
  ph: number;
}

const rand = (a: number, b: number): number => a + Math.random() * (b - a);

/** Monta o canvas de brasas atras do conteudo. Devolve o cleanup. */
export function mountEmbers(): () => void {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const canvas = document.createElement('canvas');
  canvas.className = 'embers';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);

  const ctx = canvas.getContext('2d');
  if (ctx === null) {
    canvas.remove();
    return () => undefined;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0;
  let H = 0;
  let lights: Light[] = [];
  let pools: Pool[] = [];
  let PAL = PALETTES[document.documentElement.getAttribute('data-theme') ?? 'thrash'] ?? PALETTES['thrash']!;

  function seed(): void {
    const count = Math.round(Math.min(70, Math.max(30, (W * H) / 30000)));
    lights = [];
    for (let i = 0; i < count; i++) {
      const teal = Math.random() < 0.18;
      const cor = teal ? PAL.t : PAL.v;
      lights.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(1.2, 5.6),
        c: cor[Math.floor(Math.random() * cor.length)] ?? '255, 255, 255',
        a: rand(0.14, 0.52),
        vx: rand(-0.05, 0.05),
        vy: rand(-0.16, -0.03),
        ph: rand(0, Math.PI * 2),
        sp: rand(0.004, 0.014),
        blur: Math.random() < 0.45,
      });
    }
    pools = [
      { x: W * 0.08, y: H * 0.86, r: Math.max(W, H) * 0.42, a: 0.16, ph: 0 },
      { x: W * 0.93, y: H * 0.22, r: Math.max(W, H) * 0.34, a: 0.09, ph: 2.1 },
      { x: W * 0.55, y: H * 1.02, r: Math.max(W, H) * 0.5, a: 0.1, ph: 4.4 },
    ];
  }

  function resize(): void {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function bokeh(l: Light): void {
    const c = ctx!;
    const g = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * 3.4);
    g.addColorStop(0, `rgba(${l.c},${l.a})`);
    g.addColorStop(0.35, `rgba(${l.c},${l.a * 0.45})`);
    g.addColorStop(1, `rgba(${l.c},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.arc(l.x, l.y, l.r * 3.4, 0, Math.PI * 2);
    c.fill();
    if (l.blur) {
      c.globalAlpha = 0.5;
      c.beginPath();
      c.arc(l.x, l.y, l.r * 0.55, 0, Math.PI * 2);
      c.fillStyle = `rgba(${l.c},${l.a * 0.9})`;
      c.fill();
      c.globalAlpha = 1;
    }
  }

  function draw(t: number): void {
    const c = ctx!;
    c.clearRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';

    for (const po of pools) {
      const fl = 0.82 + 0.18 * Math.sin(t * 0.0016 + po.ph) * Math.sin(t * 0.0041 + po.ph * 1.7);
      const g = c.createRadialGradient(po.x, po.y, 0, po.x, po.y, po.r);
      g.addColorStop(0, `rgba(${PAL.pool[0]},${po.a * fl})`);
      g.addColorStop(0.45, `rgba(${PAL.pool[1]},${po.a * fl * 0.4})`);
      g.addColorStop(1, `rgba(${PAL.pool[2]},0)`);
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
    }

    for (const l of lights) {
      l.x += l.vx;
      l.y += l.vy;
      if (l.y < -30) {
        l.y = H + 20;
        l.x = rand(0, W);
      }
      if (l.x < -30) l.x = W + 20;
      if (l.x > W + 30) l.x = -20;
      const flick = 0.72 + 0.28 * Math.sin(t * l.sp * 9 + l.ph) * Math.sin(t * l.sp * 4 + l.ph * 2.3);
      l.a = Math.max(0.06, Math.min(0.9, l.a * (0.985 + 0.015 * flick)));
      bokeh(l);
    }
    c.globalCompositeOperation = 'source-over';
  }

  let raf: number | null = null;
  const loop = (ts: number): void => {
    draw(ts);
    raf = requestAnimationFrame(loop);
  };

  const onResize = (): void => resize();
  window.addEventListener('resize', onResize);

  const onTheme = (e: Event): void => {
    const theme = (e as CustomEvent<{ theme?: string }>).detail?.theme;
    if (theme !== undefined && PALETTES[theme] !== undefined) PAL = PALETTES[theme]!;
    seed();
    draw(performance.now());
  };
  document.addEventListener('themechange', onTheme);

  const onVisibility = (): void => {
    if (document.hidden) {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    } else if (raf === null) {
      raf = requestAnimationFrame(loop);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  if (reduce) {
    draw(2400);
  } else {
    raf = requestAnimationFrame(loop);
  }

  return () => {
    if (raf !== null) cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('themechange', onTheme);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.remove();
  };
}

/** Liga a atmosfera de vela na tela atual. */
export function useEmbers(): void {
  useEffect(() => mountEmbers(), []);
}
