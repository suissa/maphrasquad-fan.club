/**
 * Carrossel 3D do site — porte fiel de `src/assets/carousel.js`.
 * A logica 3D (coverflow com a vela que revela a foto, brasas, inercia do
 * arraste, wheel/teclado) NAO foi reescrita: e o mesmo algoritmo do arquivo
 * original, movido para um hook para ser montado dentro de um componente
 * React. O que mudou e so a fronteira DOM -> React:
 *
 * - `document.getElementById(...)` virou `refs` (canvas, container e os
 *   elementos que exibem titulo/contador/setas).
 * - os `addEventListener` de `window`/`container` sao registrados no efeito e
 *   removidos na limpeza (o componente pode desmontar ao navegar).
 * - `window.location.href` virou o `onOpen` recebido por prop.
 *
 * Reaproveitar em vez de reescrever e o ponto: foi a reescrita em DOM (cards +
 * scroll) que fazia o app parecer outro site.
 */
import type { RefObject } from 'react';
import * as THREE from 'three';

/** Item do catalogo no formato que o carrossel consome. */
export interface CarouselCover {
  readonly id: string;
  readonly key: string;
  readonly href: string;
  readonly title: string;
  readonly artist: string;
  readonly song: string;
  readonly views: number;
  readonly reactions: number;
  /** Cor da capa dentro de `public/assets/covers/*.jpg`. */
  readonly texture: string;
}

export interface CarouselRefs {
  readonly container: RefObject<HTMLDivElement | null>;
  readonly canvas: RefObject<HTMLCanvasElement | null>;
  readonly title: RefObject<HTMLHeadingElement | null>;
  readonly stats: RefObject<HTMLParagraphElement | null>;
  readonly cta: RefObject<HTMLAnchorElement | null>;
  readonly index: RefObject<HTMLSpanElement | null>;
  readonly dots: RefObject<HTMLDivElement | null>;
  readonly prev: RefObject<HTMLButtonElement | null>;
  readonly next: RefObject<HTMLButtonElement | null>;
}

export interface CarouselOptions {
  readonly covers: readonly CarouselCover[];
  readonly refs: CarouselRefs;
  /** Abre o cover (o original fazia `location.href = cover.url`). */
  readonly onOpen: (cover: CarouselCover) => void;
}

const W = 4.25;
const H = (W * 9) / 16;
const EMBERS = 170;

/** Monta o carrossel 3D. Retorna o evento de limpeza. */
export function mountCarousel({ covers, refs, onOpen }: CarouselOptions): () => void {
  const container = refs.container.current;
  const canvas = refs.canvas.current;
  if (container === null || canvas === null || covers.length === 0) return () => undefined;
  // estreitamento de tipo para o callback (o `null` ja foi tratado acima)
  const host: HTMLDivElement = container;

  const COVERS = covers.map((cover) => ({ ...cover }));
  const N = COVERS.length;
  const disposables: Array<() => void> = [];
  let cancelado = false;
  let frame = 0;

  // ---- renderer --------------------------------------------------------
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    // sem WebGL: mesmo fallback do original (a pagina mostra o aviso do CSS)
    host.classList.add('carousel--fallback');
    return () => host.classList.remove('carousel--fallback');
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070707, 0.075);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.15, 6.2);

  const vela = new THREE.Vector3(-1.25, 0, 0);
  const RIM_TINT = new THREE.Color(0xffffff);

  // shader do cover: a vela REVELA a foto (multiplicativo, sem brilho somado)
  const coverVert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

  const coverFrag = `
uniform sampler2D uMap;
uniform vec2  uLight;
uniform float uRadius;
uniform float uDark;
uniform float uFocus;
uniform float uOpacity;
uniform float uAmbient;
uniform vec3  uRim;
varying vec2 vUv;
void main() {
  vec4 t = texture2D(uMap, vUv);
  vec2 d = (vUv - uLight) * vec2(1.12, 1.0);
  float len = length(d);
  float core = 1.0 - smoothstep(uRadius * 0.05, uRadius * 0.60, len);
  float halo = 1.0 - smoothstep(uRadius * 0.20, uRadius * 1.35, len);
  float key = smoothstep(0.62, 0.02, vUv.x) * 0.16;
  float rim = smoothstep(0.58, 1.0, vUv.x);
  float lit = clamp(uAmbient + halo * 0.46 + core * 0.46 + key, 0.0, 1.0);
  vec3 col = t.rgb * mix(uDark, 1.0, lit * uFocus);
  col *= mix(vec3(1.0), uRim, rim * 0.22 * uFocus);
  float vig = 1.0 - smoothstep(0.46, 1.05, length((vUv - 0.5) * vec2(1.22, 1.0)));
  col *= mix(0.78, 1.0, vig);
  gl_FragColor = vec4(col, t.a * uOpacity);
}`;

  // brasas suspensas (as luzes fairy em bokeh do video)
  const emberCanvas = document.createElement('canvas');
  emberCanvas.width = emberCanvas.height = 64;
  const g = emberCanvas.getContext('2d');
  if (g !== null) {
    const rad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rad.addColorStop(0, 'rgba(255,255,255,1)');
    rad.addColorStop(0.22, 'rgba(224,224,224,0.85)');
    rad.addColorStop(1, 'rgba(150,150,150,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, 64, 64);
  }
  const emberTex = new THREE.CanvasTexture(emberCanvas);
  emberTex.colorSpace = THREE.SRGBColorSpace;

  const emberPos = new Float32Array(EMBERS * 3);
  const emberTint: number[] = [];
  for (let i = 0; i < EMBERS; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 26;
    emberPos[i * 3 + 1] = Math.random() * 11 - 2;
    emberPos[i * 3 + 2] = -Math.random() * 12 + 2;
    emberTint.push(Math.random() < 0.16 ? 0xd8d8d8 : 0xffffff);
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberColors = new Float32Array(EMBERS * 3);
  const tmpC = new THREE.Color();
  for (let i = 0; i < EMBERS; i++) {
    tmpC.set(emberTint[i] ?? 0xffffff);
    emberColors[i * 3] = tmpC.r;
    emberColors[i * 3 + 1] = tmpC.g;
    emberColors[i * 3 + 2] = tmpC.b;
  }
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));
  const emberMat = new THREE.PointsMaterial({
    map: emberTex,
    size: 0.34,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  });
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  scene.add(emberPoints);

  // ---- itens -----------------------------------------------------------
  const group = new THREE.Group();
  group.position.y = 0.72;
  scene.add(group);
  const geo = new THREE.PlaneGeometry(W, H);
  const loader = new THREE.TextureLoader();

  interface Item {
    holder: THREE.Group;
    mesh: THREE.Mesh;
    material: THREE.ShaderMaterial;
    cover: CarouselCover;
    index: number;
  }
  const items: Item[] = [];

  // ---- estado ----------------------------------------------------------
  let pos = 0;
  let target = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartPos = 0;
  let dragMoved = false;
  let lastWheel = 0;
  let lastIdx = -1;
  const wrap = (i: number): number => ((i % N) + N) % N;

  function layout(): void {
    for (const item of items) {
      let d = item.index - pos;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      const abs = Math.abs(d);
      const dir = Math.sign(d) || 1;

      const spread = 2.75;
      const x = dir * abs * spread;
      const z = -abs * 1.62;
      const rot = dir * Math.min(abs, 3) * 0.52;
      const scale = 1 - Math.min(abs, 4) * 0.052;

      item.holder.position.set(x, -abs * 0.06, z);
      item.holder.rotation.y = rot;
      item.holder.rotation.x = Math.min(abs, 3) * 0.015;
      item.holder.scale.setScalar(scale);

      const u = item.material.uniforms;
      const uFocus = u['uFocus'];
      const uOpacity = u['uOpacity'];
      const uLight = u['uLight'];
      if (uFocus !== undefined) uFocus.value = Math.max(0.24, 1 - abs * 0.42);
      if (uOpacity !== undefined) uOpacity.value = Math.max(0.16, 1 - abs * 0.17);
      if (uLight !== undefined) {
        (uLight.value as THREE.Vector2).x = Math.max(-0.7, Math.min(1.7, (vela.x - item.holder.position.x) / W + 0.5));
      }
    }
  }

  function resize(): void {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fov = (camera.fov * Math.PI) / 180;
    const tanHalf = 2 * Math.tan(fov / 2);
    const zHeight = (H * 1.85) / tanHalf;
    const coverW = W * (camera.aspect < 1 ? 1.5 : 2.7);
    const zWidth = coverW / (tanHalf * camera.aspect);
    camera.position.z = Math.max(3.4, Math.min(22, Math.max(zHeight, zWidth)));
    camera.updateProjectionMatrix();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  disposables.push(() => ro.disconnect());

  // ---- UI --------------------------------------------------------------
  const elTitle = refs.title.current;
  const elCta = refs.cta.current;
  const elDots = refs.dots.current;
  const elIndex = refs.index.current;

  const fmtViews = (v: number): string => {
    const en = document.documentElement.lang.startsWith('en');
    if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '').replace('.', en ? '.' : ',') + (en ? 'M' : ' mi');
    if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '').replace('.', en ? '.' : ',') + (en ? 'K' : ' mil');
    return String(v);
  };

  function renderUI(): void {
    const idx = wrap(Math.round(pos));
    if (idx === lastIdx) return;
    lastIdx = idx;
    const c = COVERS[idx];
    if (c === undefined) return;
    const en = document.documentElement.lang.startsWith('en');

    if (elTitle !== null) elTitle.textContent = c.title;
    if (refs.stats.current !== null) {
      refs.stats.current.textContent = `${fmtViews(c.views)} ${en ? 'views' : 'visualizações'} · ${c.reactions} ${
        en ? 'reactions' : 'reações'
      }`;
    }
    if (elCta !== null) {
      elCta.textContent = `${en ? 'See all ' : 'Ver as '}${c.reactions}${en ? ' reactions' : ' reações'} →`;
      elCta.setAttribute('href', c.href);
    }
    if (elIndex !== null) {
      elIndex.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    }
    if (elDots !== null) {
      Array.from(elDots.children).forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
    }
    host.dataset['currentKey'] = c.key;
    if (elCta !== null) elCta.dataset['currentKey'] = c.key;
  }

  // ---- listeners -------------------------------------------------------
  const onWheel = (e: WheelEvent): void => {
    if (!host.contains(e.target as Node) && e.target !== document.body) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel < 260) return;
    lastWheel = now;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 8) return;
    target = wrap(target + (delta > 0 ? 1 : -1));
  };
  window.addEventListener('wheel', onWheel, { passive: false });
  disposables.push(() => window.removeEventListener('wheel', onWheel));

  const onPointerDown = (e: PointerEvent): void => {
    if ((e.target as HTMLElement).closest('button, a') !== null) return;
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartPos = pos;
    host.setPointerCapture?.(e.pointerId);
    host.classList.add('is-dragging');
  };
  const onPointerMove = (e: PointerEvent): void => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 8) dragMoved = true;
    const w = host.clientWidth || 1;
    pos = dragStartPos - dx / (w * 0.42);
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const handleClick = (e: PointerEvent): void => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(items.map((i) => i.mesh), false);
    const first = hits[0];
    if (first === undefined) return;
    const item = items.find((i) => i.mesh === first.object);
    if (item === undefined) return;
    const current = wrap(Math.round(pos));
    if (item.index === current) {
      const cover = COVERS[item.index];
      if (cover !== undefined) onOpen(cover);
    } else {
      target = item.index;
    }
  };

  const endDrag = (e: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove('is-dragging');
    host.releasePointerCapture?.(e.pointerId);
    if (dragMoved) {
      target = Math.round(pos);
    } else {
      handleClick(e);
    }
  };
  host.addEventListener('pointerdown', onPointerDown);
  host.addEventListener('pointermove', onPointerMove);
  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);
  disposables.push(() => {
    host.removeEventListener('pointerdown', onPointerDown);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerup', endDrag);
    host.removeEventListener('pointercancel', endDrag);
  });

  const onKey = (e: KeyboardEvent): void => {
    const alvo = e.target as HTMLElement | null;
    // nao roubar as setas de quem esta digitando na busca
    if (alvo !== null && (alvo.tagName === 'INPUT' || alvo.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') {
      target = wrap(target + 1);
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft') {
      target = wrap(target - 1);
      e.preventDefault();
    }
  };
  window.addEventListener('keydown', onKey);
  disposables.push(() => window.removeEventListener('keydown', onKey));

  const onLang = (): void => {
    lastIdx = -1;
    renderUI();
  };
  document.addEventListener('langchange', onLang);
  disposables.push(() => document.removeEventListener('langchange', onLang));

  // setas e dots (os elementos vem do React; aqui so ligamos os cliques)
  const onPrev = (): void => {
    target = wrap(target - 1);
  };
  const onNext = (): void => {
    target = wrap(target + 1);
  };
  const onDot = (e: Event): void => {
    const btn = (e.target as HTMLElement).closest('.carousel__dot');
    if (btn === null) return;
    const i = Number((btn as HTMLElement).dataset['i'] ?? '0');
    target = wrap(i);
  };
  refs.prev.current?.addEventListener('click', onPrev);
  refs.next.current?.addEventListener('click', onNext);
  elDots?.addEventListener('click', onDot);
  disposables.push(() => {
    refs.prev.current?.removeEventListener('click', onPrev);
    refs.next.current?.removeEventListener('click', onNext);
    elDots?.removeEventListener('click', onDot);
  });

  // ---- tema ------------------------------------------------------------
  const EMBER_PALETTE: Record<string, { rim: number; embers: number[] }> = {
    thrash: { rim: 0xe6e6ea, embers: [0xc8c8d0, 0x7c7c86] },
    goth: { rim: 0xffffff, embers: [0xffffff, 0xd8d8d8] },
    cyberpunk: { rim: 0x22f0ff, embers: [0xff2d95, 0x22f0ff] },
  };
  const applyTheme = (theme: string): void => {
    const p = EMBER_PALETTE[theme] ?? { rim: 0xe6e6ea, embers: [0xc8c8d0, 0x7c7c86] };
    RIM_TINT.set(p.rim);
    for (let i = 0; i < EMBERS; i++) {
      const hex = p.embers[i % p.embers.length] ?? 0xffffff;
      tmpC.set(hex);
      emberColors[i * 3] = tmpC.r;
      emberColors[i * 3 + 1] = tmpC.g;
      emberColors[i * 3 + 2] = tmpC.b;
    }
    emberGeo.attributes['color']!.needsUpdate = true;
  };
  const onTheme = (e: Event): void => {
    const detail = (e as CustomEvent<{ theme?: string }>).detail;
    applyTheme(detail?.theme ?? 'thrash');
  };
  document.addEventListener('themechange', onTheme);
  disposables.push(() => document.removeEventListener('themechange', onTheme));
  applyTheme(document.documentElement.getAttribute('data-theme') ?? 'thrash');

  // ---- loop ------------------------------------------------------------
  const clock = new THREE.Clock();
  function animate(): void {
    if (cancelado) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!dragging) {
      const diff = target - pos;
      pos += diff * Math.min(1, dt * 7.5);
      if (Math.abs(diff) < 0.0005) pos = target;
    }
    layout();

    const active = items[wrap(Math.round(pos))];
    const t = clock.elapsedTime;
    if (active !== undefined) {
      const targetX = active.holder.position.x - 1.25 + Math.sin(t * 0.33) * 0.22;
      vela.x += (targetX - vela.x) * Math.min(1, dt * 2.6);
      const flick = 1 + 0.06 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
      for (const it of items) {
        const uRadius = it.material.uniforms['uRadius'];
        if (uRadius !== undefined) uRadius.value = 1.7 * flick;
      }
      const push = 1 + 0.035 * (0.5 + 0.5 * Math.sin(t * 0.62));
      active.holder.scale.multiplyScalar(push);
    }

    const ep = emberGeo.attributes['position']!.array as Float32Array;
    for (let i = 0; i < EMBERS; i++) {
      ep[i * 3 + 1] = (ep[i * 3 + 1] ?? 0) + dt * (0.12 + (i % 7) * 0.012);
      ep[i * 3] = (ep[i * 3] ?? 0) + Math.sin(clock.elapsedTime * 0.4 + i) * dt * 0.035;
      if ((ep[i * 3 + 1] ?? 0) > 9) ep[i * 3 + 1] = -2;
    }
    emberGeo.attributes['position']!.needsUpdate = true;

    group.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.035;

    renderer.render(scene, camera);
    renderUI();
    frame = requestAnimationFrame(animate);
  }

  // ---- carregar texturas ----------------------------------------------
  void Promise.all(
    COVERS.map(
      (cover, index) =>
        new Promise<void>((resolve) => {
          loader.load(
            cover.texture,
            (tex) => {
              tex.colorSpace = THREE.NoColorSpace;
              tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

              const material = new THREE.ShaderMaterial({
                vertexShader: coverVert,
                fragmentShader: coverFrag,
                uniforms: {
                  uMap: { value: tex },
                  uLight: { value: new THREE.Vector2(0.2, 0.5) },
                  uRadius: { value: 1.7 },
                  uDark: { value: 0.16 },
                  uAmbient: { value: 0.16 },
                  uFocus: { value: 0 },
                  uOpacity: { value: 0 },
                  uRim: { value: RIM_TINT },
                },
                transparent: true,
              });
              const mesh = new THREE.Mesh(geo, material);
              const holder = new THREE.Group();
              holder.add(mesh);
              group.add(holder);
              items.push({ holder, mesh, material, cover, index });
              resolve();
            },
            undefined,
            () => resolve(),
          );
        }),
    ),
  ).then(() => {
    if (cancelado) return;
    if (items.length === 0) {
      host.classList.add('carousel--fallback');
      return;
    }
    resize();
    renderUI();
    host.classList.add('is-ready');
    animate();
  });

  // limpeza: cancelar loop, soltar listeners e liberar GPU
  return () => {
    cancelado = true;
    cancelAnimationFrame(frame);
    for (const off of disposables) off();
    for (const item of items) {
      (item.mesh.material as THREE.ShaderMaterial).dispose();
      const map = (item.mesh.material as THREE.ShaderMaterial).uniforms['uMap'];
      if (map !== undefined) (map.value as THREE.Texture | undefined)?.dispose();
    }
    geo.dispose();
    emberGeo.dispose();
    emberMat.dispose();
    emberTex.dispose();
    renderer.dispose();
    host.classList.remove('is-ready', 'is-dragging');
  };
}
