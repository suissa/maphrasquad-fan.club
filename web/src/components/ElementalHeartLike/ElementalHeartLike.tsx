import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { HEART_FRAGMENT_SHADER, HEART_VERTEX_SHADER } from './shaders';
import { ElementalParticleSystem } from './particles';
import './ElementalHeartLike.css';
import { acquireContext, preferContext, releaseContext } from './contextBudget';

export type HeartAnimationPhase =
  | 'idle-unliked'
  | 'igniting'
  | 'burning'
  | 'extinguishing'
  | 'idle-liked'
  | 'freezing'
  | 'frozen'
  | 'melting';

export interface ElementalHeartLikeProps {
  /** Controlled liked state */
  liked?: boolean;
  /** Initial state when used uncontrolled */
  defaultLiked?: boolean;
  /** Callback invoked immediately when the user toggles the state */
  onChange?: (liked: boolean) => void;
  /** Optional observer for the active choreography phase */
  onPhaseChange?: (phase: HeartAnimationPhase) => void;
  /** Logical heart button size in px (canvas stage extends 2.4x to allow overflow) */
  size?: number;
  /** Neutral border color in the unliked/initial transparent state */
  borderColor?: string;
  /** Crimson red fill color in the liked state */
  likedColor?: string;
  /** Multiplier for animation speed (e.g., 0.35 for slow-motion inspection) */
  timeScale?: number;
  /** Force reduced-motion behavior (defaults to OS prefers-reduced-motion media query) */
  reducedMotion?: boolean;
  /** Disable interaction */
  disabled?: boolean;
  /** Accessible label override */
  ariaLabel?: string;
  className?: string;
}

interface ShaderAnimState {
  hover: number;
  redFill: number;
  sparkFlash: number;
  shockwave: number;
  fireRise: number;
  fireTail: number;
  fireIntensity: number;
  iceFlash: number;
  iceProgress: number;
  iceOpacity: number;
  meltFront: number;
  meltActive: number;
}

const STAGE_MULTIPLIER = 2.4;

/**
 * `uniforms` do three tem assinatura de indice (`[name: string]: IUniform`):
 * com `noUncheckedIndexedAccess` + `noPropertyAccessFromIndexSignature` um acesso
 * direto `uniforms.uTime.value` nao compila. Este helper centraliza o acesso
 * tipado e ignora uniform ausente, sem afrouxar o tsconfig do projeto.
 */
function setUniform(material: THREE.ShaderMaterial, name: string, value: number): void {
  const uniform: THREE.IUniform | undefined = material.uniforms[name];
  if (uniform === undefined) return;
  uniform.value = value;
}

function parseHexToVec3(colorStr: string, fallback: string): THREE.Vector3 {
  const c = new THREE.Color();
  try {
    c.set(colorStr);
  } catch {
    c.set(fallback);
  }
  return new THREE.Vector3(c.r, c.g, c.b);
}

function resetAnimStateToIdle(s: ShaderAnimState, liked: boolean): void {
  s.redFill = liked ? 1 : 0;
  s.sparkFlash = 0;
  s.shockwave = 0;
  s.fireRise = liked ? 1.46 : -0.22;
  s.fireTail = liked ? 1.65 : -0.35;
  s.fireIntensity = 0;
  s.iceFlash = 0;
  s.iceProgress = 0;
  s.iceOpacity = 0;
  s.meltFront = 1.35;
  s.meltActive = 0;
}

export const ElementalHeartLike: React.FC<ElementalHeartLikeProps> = ({
  liked: controlledLiked,
  defaultLiked = false,
  onChange,
  onPhaseChange,
  size = 64,
  borderColor = '#9CA3AF',
  likedColor = '#E11D48',
  timeScale = 1,
  reducedMotion: reducedMotionProp,
  disabled = false,
  ariaLabel,
  className = '',
}) => {
  const isControlled = controlledLiked !== undefined;
  const [uncontrolledLiked, setUncontrolledLiked] = useState(defaultLiked);
  const isLiked = isControlled ? controlledLiked : uncontrolledLiked;

  const [webglReady, setWebglReady] = useState(true);
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  /**
   * Nem toda instancia pode ter contexto WebGL: a pagina de cover monta centenas
   * de coracoes. Quem nao entra no orcamento usa o fallback SVG e pede vez
   * quando recebe o primeiro clique.
   */
  const instanceId = useMemo(() => `heart-${Math.random().toString(36).slice(2, 10)}`, []);
  const [hasContext, setHasContext] = useState(false);

  const shouldReduceMotion = reducedMotionProp ?? osReducedMotion;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const particlesRef = useRef<ElementalParticleSystem>(new ElementalParticleSystem());

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);
  const isAnimatingRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const prevLikedRef = useRef<boolean>(isLiked);
  const isLikedRef = useRef<boolean>(isLiked);
  const pendingTransitionRef = useRef<'like' | 'unlike' | null>(null);
  const emberAccRef = useRef<number>(0);
  const dropAccRef = useRef<number>(0);
  const timeScaleRef = useRef<number>(timeScale);
  const onPhaseChangeRef = useRef(onPhaseChange);

  isLikedRef.current = isLiked;

  const animStateRef = useRef<ShaderAnimState>({
    hover: 0,
    redFill: isLiked ? 1 : 0,
    sparkFlash: 0,
    shockwave: 0,
    fireRise: isLiked ? 1.46 : -0.22,
    fireTail: isLiked ? 1.65 : -0.35,
    fireIntensity: 0,
    iceFlash: 0,
    iceProgress: 0,
    iceOpacity: 0,
    meltFront: 1.35,
    meltActive: 0,
  });

  useEffect(() => {
    timeScaleRef.current = Math.max(0.1, timeScale);
    if (tlRef.current) {
      tlRef.current.timeScale(timeScaleRef.current);
    }
  }, [timeScale]);

  useEffect(() => {
    onPhaseChangeRef.current = onPhaseChange;
  }, [onPhaseChange]);

  // Listen to OS prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setOsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const stagePx = useMemo(() => Math.round(size * STAGE_MULTIPLIER), [size]);

  const emitPhase = useCallback((phase: HeartAnimationPhase) => {
    onPhaseChangeRef.current?.(phase);
  }, []);

  // Render a single frame (shader + particles)
  const drawFrame = useCallback(
    (dt: number) => {
      const renderer = rendererRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      const material = materialRef.current;
      const pCanvas = particleCanvasRef.current;
      const s = animStateRef.current;

      if (!renderer || !scene || !camera || !material) return;
      if (renderer.getContext().isContextLost()) {
        setWebglReady(false);
        return;
      }

      const safeDt = Number.isFinite(dt) ? Math.max(0, Math.min(dt, 0.05)) : 0;
      const scaledDt = safeDt * timeScaleRef.current;
      elapsedRef.current += scaledDt;

      // Sync uniforms from GSAP-driven state
      setUniform(material, 'uTime', elapsedRef.current);
      setUniform(material, 'uHover', s.hover);
      setUniform(material, 'uRedFill', s.redFill);
      setUniform(material, 'uSparkFlash', s.sparkFlash);
      setUniform(material, 'uShockwave', s.shockwave);
      setUniform(material, 'uFireRise', s.fireRise);
      setUniform(material, 'uFireTail', s.fireTail);
      setUniform(material, 'uFireIntensity', s.fireIntensity);
      setUniform(material, 'uIceFlash', s.iceFlash);
      setUniform(material, 'uIceProgress', s.iceProgress);
      setUniform(material, 'uIceOpacity', s.iceOpacity);
      setUniform(material, 'uMeltFront', s.meltFront);
      setUniform(material, 'uMeltActive', s.meltActive);

      renderer.render(scene, camera);

      // Update & render 2D particle overlay in sync
      if (pCanvas) {
        const ctx = pCanvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const cx = (pCanvas.width / dpr) * 0.5;
          const cy = (pCanvas.height / dpr) * 0.5;

          // Continuous embers while burning
          if (s.fireIntensity > 0.18 && s.fireRise > -0.05 && s.fireTail < 1.25) {
            emberAccRef.current += scaledDt * 34 * s.fireIntensity;
            while (emberAccRef.current >= 1) {
              emberAccRef.current -= 1;
              const minH = Math.max(0, s.fireTail);
              const maxH = Math.min(1.05, Math.max(minH + 0.05, s.fireRise));
              const h = minH + Math.random() * (maxH - minH);
              particlesRef.current.spawnEmber(cx, cy, size, h);
            }
          } else {
            emberAccRef.current = 0;
          }

          // Falling meltwater drops as the thaw line sweeps through the lower half
          if (s.meltActive > 0.3 && s.meltFront < 0.85 && s.meltFront > -0.1) {
            dropAccRef.current += scaledDt * 12.5 * s.meltActive;
            while (dropAccRef.current >= 1) {
              dropAccRef.current -= 1;
              particlesRef.current.spawnMeltDrop(cx, cy, size);
            }
          } else {
            dropAccRef.current = 0;
          }

          particlesRef.current.update(scaledDt, size);

          ctx.save();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          particlesRef.current.render(ctx, stagePx, stagePx);
          ctx.restore();
        }
      }
    },
    [size, stagePx]
  );

  // Smart on-demand rAF loop (0% GPU/CPU usage when completely at rest)
  const wakeLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    // Never seed lastFrameRef with performance.now(): rAF's vsync timestamp `now`
    // can be slightly earlier than performance.now(), producing negative dt!
    lastFrameRef.current = null;

    const tick = (now: number) => {
      // Clear rafRef before drawing so an unexpected exception can never deadlock wakeLoop
      rafRef.current = null;
      const prev = lastFrameRef.current;
      lastFrameRef.current = now;
      const rawDt = prev === null ? 0 : Math.max(0, Math.min((now - prev) / 1000, 0.05));

      drawFrame(rawDt);

      const s = animStateRef.current;
      const keepRunning =
        isAnimatingRef.current ||
        particlesRef.current.activeCount > 0 ||
        s.fireIntensity > 0.002 ||
        s.iceOpacity > 0.002 ||
        s.meltActive > 0.002 ||
        s.shockwave > 0.002 ||
        s.sparkFlash > 0.002 ||
        s.iceFlash > 0.002;

      if (keepRunning) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        lastFrameRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawFrame]);

  // ---------------------------------------------------------------------------
  // Choreography 1: Unliked -> Liked (Hype Spark + Bottom-to-Top Fire -> Red)
  // ---------------------------------------------------------------------------
  const playIgniteToLiked = useCallback(() => {
    const s = animStateRef.current;
    const stageEl = stageRef.current;
    const pCanvas = particleCanvasRef.current;

    tlRef.current?.kill();
    isAnimatingRef.current = true;

    // Reset ice/melt cleanly (interrupting any freeze/melt smoothly)
    const wasIcy = s.iceOpacity > 0.05;

    if (pCanvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      particlesRef.current.spawnIgnitionBurst(
        (pCanvas.width / dpr) * 0.5,
        (pCanvas.height / dpr) * 0.5,
        size
      );
    }

    const tl = gsap.timeline({
      onComplete: () => {
        resetAnimStateToIdle(s, true);
        isAnimatingRef.current = false;
        drawFrame(0);
        emitPhase('idle-liked');
      },
    });
    tl.timeScale(timeScaleRef.current);
    tlRef.current = tl;

    emitPhase('igniting');

    // Reset fire sweep coordinates from bottom tip
    s.fireRise = -0.22;
    s.fireTail = -0.35;
    s.meltFront = 1.35;
    s.meltActive = 0;
    s.shockwave = 0;
    s.sparkFlash = 0;

    if (wasIcy) {
      // Thermal shock: flash-vaporize any active ice
      tl.to(
        s,
        {
          iceOpacity: 0,
          iceProgress: 0,
          iceFlash: 0,
          duration: 0.14,
          ease: 'power2.out',
        },
        0
      );
    } else {
      s.iceOpacity = 0;
      s.iceProgress = 0;
      s.iceFlash = 0;
    }

    // 1. Tactile Hype Squash -> Elastic Ignition Punch (Primary body physics)
    if (stageEl) {
      gsap.killTweensOf(stageEl);
      tl.fromTo(
        stageEl,
        { scale: 0.85, x: 0, y: 0, rotation: 0 },
        { scale: 1.15, rotation: -3.5, duration: 0.16, ease: 'back.out(2.6)' },
        0
      )
        .to(stageEl, { scale: 1.03, rotation: 1.2, duration: 0.24, ease: 'power2.out' }, 0.16)
        .to(stageEl, { scale: 1.0, rotation: 0, duration: 0.32, ease: 'power3.out' }, 0.4);
    }

    // 2. Bottom Tip Ignition Spark & Heart-Shaped Outer Ember Pulse
    tl.to(s, { sparkFlash: 1, duration: 0.08, ease: 'power2.out' }, 0)
      .to(s, { sparkFlash: 0, duration: 0.24, ease: 'power2.in' }, 0.08)
      .to(s, { shockwave: 1, duration: 0.42, ease: 'expo.out' }, 0.02)
      .set(s, { shockwave: 0 }, 0.46);

    // 3. Fire Engulfment Sweep (bottom -> completely across top lobes)
    tl.to(s, { fireIntensity: 1, duration: 0.16, ease: 'power2.out' }, 0.04)
      .call(() => emitPhase('burning'), undefined, 0.14)
      .to(
        s,
        {
          fireRise: 1.46,
          duration: 0.62,
          ease: 'power2.inOut',
        },
        0.06
      )
      // Red fill forges underneath behind the advancing firefront
      .to(
        s,
        {
          redFill: 1,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.14
      );

    // 4. Fire Extinguish (bottom -> top peel-off) revealing pure crimson heart
    tl.call(() => emitPhase('extinguishing'), undefined, 0.72)
      .to(
        s,
        {
          fireTail: 1.65,
          duration: 0.56,
          ease: 'power2.out',
        },
        0.64
      )
      .to(
        s,
        {
          fireIntensity: 0,
          duration: 0.42,
          ease: 'power2.in',
        },
        0.84
      );

    // 5. Final Crimson Heartbeat Settle (living confirmation after fire dies out)
    if (stageEl) {
      tl.to(stageEl, { scale: 1.055, duration: 0.12, ease: 'power2.out' }, 1.06).to(
        stageEl,
        { scale: 1.0, duration: 0.24, ease: 'power3.out' },
        1.18
      );
    }

    wakeLoop();
  }, [drawFrame, emitPhase, size, wakeLoop]);

  // ---------------------------------------------------------------------------
  // Choreography 2: Liked -> Unliked (Freeze -> Crystal Hold -> Gravity Melt -> Clear)
  // ---------------------------------------------------------------------------
  const playFreezeAndMeltToUnliked = useCallback(() => {
    const s = animStateRef.current;
    const stageEl = stageRef.current;
    const pCanvas = particleCanvasRef.current;

    tlRef.current?.kill();
    isAnimatingRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        resetAnimStateToIdle(s, false);
        isAnimatingRef.current = false;
        drawFrame(0);
        emitPhase('idle-unliked');
      },
    });
    tl.timeScale(timeScaleRef.current);
    tlRef.current = tl;

    emitPhase('freezing');

    // Ensure full red base is visible to freeze over (even if interrupting mid-fire)
    if (s.fireIntensity > 0.05) {
      tl.to(
        s,
        {
          fireIntensity: 0,
          sparkFlash: 0,
          shockwave: 0,
          duration: 0.14,
          ease: 'power2.out',
        },
        0
      );
    } else {
      s.fireIntensity = 0;
      s.sparkFlash = 0;
      s.shockwave = 0;
    }

    s.redFill = Math.max(s.redFill, 0.9);
    s.iceProgress = 0;
    s.iceOpacity = 0;
    s.iceFlash = 0;
    s.meltFront = 1.35;
    s.meltActive = 0;

    // 1. Cryogenic Snap & Rigid Glass Micro-Shiver (0% bounce — cold brittle material)
    if (stageEl) {
      gsap.killTweensOf(stageEl);
      tl.to(stageEl, { scale: 0.93, rotation: 0, y: 0, duration: 0.1, ease: 'power3.out' }, 0)
        .to(stageEl, { x: -2.6, duration: 0.04, ease: 'power1.inOut' }, 0.07)
        .to(stageEl, { x: 2.4, duration: 0.045, ease: 'power1.inOut' }, 0.11)
        .to(stageEl, { x: -1.4, duration: 0.045, ease: 'power1.inOut' }, 0.155)
        .to(stageEl, { x: 0.6, duration: 0.04, ease: 'power1.inOut' }, 0.2)
        .to(stageEl, { x: 0, scale: 1.0, duration: 0.16, ease: 'power2.out' }, 0.24);
    }

    // 2. Flash-Freeze Rim Pulse & Frost Particle Motes
    tl.to(s, { iceFlash: 0.95, duration: 0.09, ease: 'power2.out' }, 0)
      .to(s, { iceFlash: 0, duration: 0.28, ease: 'power2.out' }, 0.09)
      .call(
        () => {
          if (pCanvas) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            particlesRef.current.spawnFrostBurst(
              (pCanvas.width / dpr) * 0.5,
              (pCanvas.height / dpr) * 0.5,
              size
            );
          }
        },
        undefined,
        0.1
      );

    // 3. Voronoi Ice Crystallization sweeps across the heart
    tl.to(s, { iceOpacity: 1, duration: 0.16, ease: 'power2.out' }, 0.03)
      .to(
        s,
        {
          iceProgress: 1,
          duration: 0.44,
          ease: 'power2.out',
        },
        0.04
      )
      .call(() => emitPhase('frozen'), undefined, 0.48);

    // 4. Dramatic Frozen Beat (0.48s -> 0.62s), then Gravity Melt & Dripping Thaw
    tl.call(() => emitPhase('melting'), undefined, 0.62)
      .to(s, { meltActive: 1, duration: 0.14, ease: 'power2.out' }, 0.6)
      .to(
        s,
        {
          meltFront: -0.28,
          duration: 0.66,
          ease: 'power2.inOut',
        },
        0.62
      )
      // Fade melt meniscus cleanly as the final drop leaves the bottom tip
      .to(s, { meltActive: 0, duration: 0.18, ease: 'power2.out' }, 1.16)
      .to(s, { iceOpacity: 0, redFill: 0, duration: 0.12, ease: 'none' }, 1.24);

    // Subtle downward weight settle during melt
    if (stageEl) {
      tl.to(stageEl, { y: 1.5, scale: 0.985, duration: 0.34, ease: 'power1.inOut' }, 0.72).to(
        stageEl,
        { y: 0, scale: 1, duration: 0.26, ease: 'power3.out' },
        1.06
      );
    }

    wakeLoop();
  }, [drawFrame, emitPhase, size, wakeLoop]);

  // Reserva o contexto WebGL (ver contextBudget) antes de inicializar o renderer
  useEffect(() => {
    if (shouldReduceMotion) {
      setHasContext(false);
      return;
    }
    let unmounted = false;
    const took = acquireContext(
      instanceId,
      () => {
        if (!unmounted) setHasContext(true);
      },
      () => {
        if (!unmounted) setHasContext(false);
      }
    );
    setHasContext(took);
    return () => {
      unmounted = true;
      releaseContext(instanceId);
    };
  }, [instanceId, shouldReduceMotion]);

  // Initialize Three.js WebGL context & shader plane
  useEffect(() => {
    if (shouldReduceMotion || !hasContext) return;

    const canvas = glCanvasRef.current;
    const pCanvas = particleCanvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    if (renderer.getContext().isContextLost()) {
      renderer.dispose();
      setWebglReady(false);
      return;
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglReady(false);
      releaseContext(instanceId);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(stagePx, stagePx, false);
    renderer.setClearColor(0x000000, 0);

    if (pCanvas) {
      pCanvas.width = Math.round(stagePx * dpr);
      pCanvas.height = Math.round(stagePx * dpr);
      pCanvas.style.width = `${stagePx}px`;
      pCanvas.style.height = `${stagePx}px`;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const s = animStateRef.current;
    const pending = pendingTransitionRef.current;
    if (pending === null) {
      resetAnimStateToIdle(s, isLikedRef.current);
    } else {
      resetAnimStateToIdle(s, pending === 'unlike');
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: HEART_VERTEX_SHADER,
      fragmentShader: HEART_FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: elapsedRef.current },
        uResolution: { value: stagePx * dpr },
        uBorderColor: { value: parseHexToVec3(borderColor, '#9CA3AF') },
        uLikedColor: { value: parseHexToVec3(likedColor, '#E11D48') },
        uHover: { value: s.hover },
        uRedFill: { value: s.redFill },
        uSparkFlash: { value: s.sparkFlash },
        uShockwave: { value: s.shockwave },
        uFireRise: { value: s.fireRise },
        uFireTail: { value: s.fireTail },
        uFireIntensity: { value: s.fireIntensity },
        uIceFlash: { value: s.iceFlash },
        uIceProgress: { value: s.iceProgress },
        uIceOpacity: { value: s.iceOpacity },
        uMeltFront: { value: s.meltFront },
        uMeltActive: { value: s.meltActive },
      },
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    materialRef.current = material;
    setWebglReady(true);

    // Draw initial crisp frame immediately
    drawFrame(0);

    // If the user clicked an out-of-budget heart, play its queued transition now
    if (pending !== null) {
      pendingTransitionRef.current = null;
      if (pending === 'like') {
        playIgniteToLiked();
      } else {
        playFreezeAndMeltToUnliked();
      }
    }

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      isAnimatingRef.current = false;
      particlesRef.current.clear();
      tlRef.current?.kill();
      tlRef.current = null;
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      rendererRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      materialRef.current = null;
    };
  }, [
    shouldReduceMotion,
    hasContext,
    stagePx,
    drawFrame,
    instanceId,
    playIgniteToLiked,
    playFreezeAndMeltToUnliked,
  ]);

  // Live-update color tokens without rebuilding WebGL context
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    const border = mat.uniforms['uBorderColor'];
    const liked = mat.uniforms['uLikedColor'];
    if (border !== undefined) border.value = parseHexToVec3(borderColor, '#9CA3AF');
    if (liked !== undefined) liked.value = parseHexToVec3(likedColor, '#E11D48');
    drawFrame(0);
  }, [borderColor, likedColor, drawFrame]);

  // Trigger transitions whenever `isLiked` changes
  useEffect(() => {
    if (prevLikedRef.current === isLiked) return;
    prevLikedRef.current = isLiked;

    if (shouldReduceMotion || !webglReady) {
      resetAnimStateToIdle(animStateRef.current, isLiked);
      emitPhase(isLiked ? 'idle-liked' : 'idle-unliked');
      return;
    }

    // If renderer isn't mounted yet (e.g. out-of-budget heart), keep idle state synced
    if (!hasContext || rendererRef.current === null) {
      if (pendingTransitionRef.current === null) {
        resetAnimStateToIdle(animStateRef.current, isLiked);
        emitPhase(isLiked ? 'idle-liked' : 'idle-unliked');
      }
      return;
    }

    pendingTransitionRef.current = null;
    if (isLiked) {
      playIgniteToLiked();
    } else {
      playFreezeAndMeltToUnliked();
    }
  }, [
    isLiked,
    shouldReduceMotion,
    webglReady,
    hasContext,
    playIgniteToLiked,
    playFreezeAndMeltToUnliked,
    emitPhase,
  ]);

  // Hover uniform feedback (pointer fine only)
  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (disabled || e.pointerType !== 'mouse' || shouldReduceMotion || !webglReady || !hasContext) return;
      isHoveredRef.current = true;
      gsap.to(animStateRef.current, {
        hover: 1,
        duration: 0.18,
        ease: 'power2.out',
        onUpdate: () => drawFrame(0),
      });
    },
    [disabled, shouldReduceMotion, webglReady, hasContext, drawFrame]
  );

  const handlePointerLeave = useCallback(() => {
    if (!isHoveredRef.current) return;
    isHoveredRef.current = false;
    gsap.to(animStateRef.current, {
      hover: 0,
      duration: 0.2,
      ease: 'power2.out',
      onUpdate: () => drawFrame(0),
    });
  }, [drawFrame]);

  const handleToggle = useCallback(() => {
    if (disabled) return;
    const next = !isLiked;
    // interagir fora do orcamento da prioridade a este coracao
    if (!shouldReduceMotion && webglReady && !hasContext) {
      pendingTransitionRef.current = next ? 'like' : 'unlike';
      preferContext(instanceId, () => setHasContext(false));
      setHasContext(true);
    }
    if (!isControlled) {
      setUncontrolledLiked(next);
    }
    onChange?.(next);
  }, [disabled, isControlled, isLiked, onChange, shouldReduceMotion, webglReady, hasContext, instanceId]);

  const resolvedAriaLabel =
    ariaLabel ?? (isLiked ? 'Remover curtida' : 'Curtir');

  const useFallbackSvg = shouldReduceMotion || !webglReady || !hasContext;

  return (
    <button
      type="button"
      className={`elemental-heart-button ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-pressed={isLiked}
      aria-label={resolvedAriaLabel}
      disabled={disabled}
      onClick={handleToggle}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <span className="elemental-heart-hover-shell" aria-hidden="true">
        <span ref={stageRef} className="elemental-heart-stage">
          {useFallbackSvg ? (
            <svg
              viewBox="0 0 32 30"
              className="elemental-heart-fallback-svg"
              fill="none"
            >
              <path
                className="elemental-heart-fallback-path"
                d="M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z"
                fill={isLiked ? likedColor : 'transparent'}
                stroke={isLiked ? likedColor : borderColor}
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <>
              <canvas
                ref={glCanvasRef}
                className="elemental-heart-canvas"
                style={{ width: stagePx, height: stagePx }}
              />
              <canvas
                ref={particleCanvasRef}
                className="elemental-heart-particles"
                style={{ width: stagePx, height: stagePx }}
              />
            </>
          )}
        </span>
      </span>
    </button>
  );
};
