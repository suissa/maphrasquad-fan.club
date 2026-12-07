export type ParticleKind = 'ember' | 'spark' | 'frost' | 'drop';

export interface ElementalParticle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  phase: number;
  wobble: number;
  rotation: number;
  vRot: number;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Lightweight physics-driven particle system for secondary & ambient motion layers:
 * - Sparks: radial hype burst at ignition
 * - Embers: buoyant glowing flecks rising in curved thermal arcs
 * - Frost: crisp diamond/star crystal motes drifting gently downward
 * - Drops: gravity-accelerated translucent teardrops falling from the melting heart tip
 */
export class ElementalParticleSystem {
  private particles: ElementalParticle[] = [];

  get activeCount(): number {
    return this.particles.length;
  }

  clear(): void {
    this.particles.length = 0;
  }

  spawnIgnitionBurst(cx: number, cy: number, heartSize: number): void {
    const tipY = cy + heartSize * 0.44;
    for (let i = 0; i < 16; i++) {
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.15;
      const speed = heartSize * (1.1 + Math.random() * 1.6);
      this.particles.push({
        kind: 'spark',
        x: cx + (Math.random() - 0.5) * heartSize * 0.16,
        y: tipY + (Math.random() - 0.5) * heartSize * 0.08,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - heartSize * 0.25,
        size: Math.max(1.5, heartSize * (0.024 + Math.random() * 0.024)),
        life: 0,
        maxLife: 0.34 + Math.random() * 0.26,
        phase: Math.random() * Math.PI * 2,
        wobble: (Math.random() - 0.5) * 18,
        rotation: 0,
        vRot: 0,
      });
    }
  }

  spawnEmber(cx: number, cy: number, heartSize: number, normalizedHeight: number): void {
    const clampedH = clamp01(normalizedHeight);
    const widthFactor = 0.18 + Math.sin(clampedH * Math.PI * 0.85) * 0.42;
    const x = cx + (Math.random() - 0.5) * heartSize * widthFactor * 2;
    const y = cy + heartSize * (0.45 - clampedH * 0.92);

    this.particles.push({
      kind: 'ember',
      x,
      y,
      vx: (Math.random() - 0.5) * heartSize * 0.42,
      vy: -heartSize * (0.85 + Math.random() * 0.95),
      size: Math.max(1.5, heartSize * (0.02 + Math.random() * 0.028)),
      life: 0,
      maxLife: 0.45 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      wobble: heartSize * (0.35 + Math.random() * 0.45),
      rotation: 0,
      vRot: 0,
    });
  }

  spawnFrostBurst(cx: number, cy: number, heartSize: number): void {
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = heartSize * (0.38 + Math.random() * 0.22);
      const speed = heartSize * (0.18 + Math.random() * 0.32);
      this.particles.push({
        kind: 'frost',
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius * 0.92,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + heartSize * 0.14,
        size: Math.max(2.4, heartSize * (0.036 + Math.random() * 0.036)),
        life: 0,
        maxLife: 0.55 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        wobble: 0,
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 2.2,
      });
    }
  }

  spawnMeltDrop(cx: number, cy: number, heartSize: number): void {
    const spread = (Math.random() - 0.5) * heartSize * 0.34;
    const tipOffset = Math.abs(spread) * 0.45;
    this.particles.push({
      kind: 'drop',
      x: cx + spread,
      y: cy + heartSize * 0.44 - tipOffset,
      vx: spread * 0.12,
      vy: heartSize * (0.28 + Math.random() * 0.25),
      size: Math.max(3.1, heartSize * (0.056 + Math.random() * 0.032)),
      life: 0,
      maxLife: 0.48 + Math.random() * 0.26,
      phase: 0,
      wobble: 0,
      rotation: 0,
      vRot: 0,
    });
  }

  update(rawDt: number, heartSize: number): void {
    const dt = Number.isFinite(rawDt) ? Math.max(0, Math.min(rawDt, 0.05)) : 0;
    if (dt === 0) return;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      if (p === undefined) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      if (p.kind === 'spark') {
        p.vx *= Math.pow(0.18, dt);
        p.vy *= Math.pow(0.28, dt);
        p.vy -= heartSize * 0.45 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      } else if (p.kind === 'ember') {
        p.phase += dt * 7.5;
        p.x += (p.vx + Math.sin(p.phase) * p.wobble) * dt;
        p.y += p.vy * dt;
        p.vy *= Math.pow(0.62, dt);
      } else if (p.kind === 'frost') {
        p.vx *= Math.pow(0.24, dt);
        p.vy += heartSize * 0.22 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;
      } else if (p.kind === 'drop') {
        p.vy += heartSize * 4.4 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    ctx.clearRect(0, 0, width, height);
    if (this.particles.length === 0) return;

    for (const p of this.particles) {
      const progress = clamp01(p.life / Math.max(p.maxLife, 0.001));
      const fadeIn = clamp01(progress / 0.14);
      const fadeOut = clamp01(1 - Math.pow(progress, 1.7));
      const alpha = clamp01(fadeIn * fadeOut);
      if (alpha <= 0.002) continue;

      ctx.save();
      if (p.kind === 'spark' || p.kind === 'ember') {
        ctx.globalCompositeOperation = 'lighter';
        const radius = Math.max(0.5, p.size * (1 - progress * 0.45));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 2.6);
        if (p.kind === 'spark') {
          grad.addColorStop(0, `rgba(255, 252, 232, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.38, `rgba(255, 200, 62, ${(alpha * 0.88).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 92, 0, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 240, 175, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(255, 132, 28, ${(alpha * 0.8).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 45, 10, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'frost') {
        const s = Math.max(0.8, p.size * (0.55 + Math.sin(progress * Math.PI) * 0.65));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = `rgba(224, 244, 255, ${(alpha * 0.95).toFixed(3)})`;
        ctx.shadowColor = `rgba(56, 189, 248, ${(alpha * 0.85).toFixed(3)})`;
        ctx.shadowBlur = s * 1.4;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2;
          const aMid = a + Math.PI / 4;
          const outerX = Math.cos(a) * s;
          const outerY = Math.sin(a) * s;
          const innerX = Math.cos(aMid) * s * 0.26;
          const innerY = Math.sin(aMid) * s * 0.26;
          if (k === 0) ctx.moveTo(outerX, outerY);
          else ctx.lineTo(outerX, outerY);
          ctx.lineTo(innerX, innerY);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === 'drop') {
        const stretch = 1 + Math.min(0.85, progress * 1.1);
        const r = Math.max(0.8, p.size * (1 - progress * 0.22));
        ctx.translate(p.x, p.y);

        ctx.beginPath();
        ctx.moveTo(0, -r * 1.55 * stretch);
        ctx.bezierCurveTo(r * 0.95, -r * 0.2, r * 1.05, r * 0.75, 0, r * 1.05);
        ctx.bezierCurveTo(-r * 1.05, r * 0.75, -r * 0.95, -r * 0.2, 0, -r * 1.55 * stretch);
        ctx.closePath();

        const dropGrad = ctx.createRadialGradient(-r * 0.25, r * 0.15, r * 0.1, 0, 0, r * 1.4);
        dropGrad.addColorStop(0, `rgba(245, 252, 255, ${(alpha * 0.92).toFixed(3)})`);
        dropGrad.addColorStop(0.55, `rgba(125, 211, 252, ${(alpha * 0.72).toFixed(3)})`);
        dropGrad.addColorStop(1, `rgba(14, 165, 233, ${(alpha * 0.38).toFixed(3)})`);
        ctx.fillStyle = dropGrad;
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.75, r * 0.16);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}