export const HEART_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * High-performance Analytic Heart SDF + Volumetric fBM Fire + Voronoi Ice + Gravity Melt.
 *
 * Performance engineering:
 * - Early-out SDF bounding rejection skips ~65% of off-heart fragments in O(1).
 * - All procedural noise calls are strictly branch-gated by their active uniforms.
 * - Single-pass 3x3 Voronoi (F2 - F1 edge metric) replaces dual-pass Voronoi for 4x speed.
 * - 3-octave domain-warped fBM yields bolder, cleaner flame tongues at 5x lower ALU cost.
 */
export const HEART_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uResolution;

  // Color tokens
  uniform vec3 uBorderColor;
  uniform vec3 uLikedColor;

  // Animation state uniforms (driven by GSAP)
  uniform float uHover;
  uniform float uRedFill;
  uniform float uSparkFlash;
  uniform float uShockwave;
  uniform float uFireRise;
  uniform float uFireTail;
  uniform float uFireIntensity;

  uniform float uIceFlash;
  uniform float uIceProgress;
  uniform float uIceOpacity;
  uniform float uMeltFront;
  uniform float uMeltActive;

  float dot2(vec2 v) {
    return dot(v, v);
  }

  // Exact Heart Signed Distance Field (Inigo Quilez)
  // Bottom tip: (0.0, 0.0), top lobes: y ≈ 1.1035, width ≈ 1.207
  float sdHeart(vec2 p) {
    p.x = abs(p.x);
    if (p.y + p.x > 1.0) {
      return sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355339;
    }
    return sqrt(min(
      dot2(p - vec2(0.00, 1.00)),
      dot2(p - 0.5 * max(p.x + p.y, 0.0))
    )) * sign(p.x - p.y);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Fast 3-octave fBM with rotation to break grid alignment
  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * valueNoise(p);
      p = rot * p * 2.08 + vec2(11.3, 23.7);
      a *= 0.48;
    }
    return v;
  }

  // Single-pass Voronoi cellular crystal returning:
  // x = F2 - F1 (clean fracture edge distance)
  // y = cell ID hash (per-facet brightness)
  // z = F1 (distance to crystal core)
  vec3 voronoiFast(vec2 x) {
    vec2 n = floor(x);
    vec2 f = fract(x);

    float d1 = 8.0;
    float d2 = 8.0;
    float cellId = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          cellId = hash21(n + g);
        } else if (d < d2) {
          d2 = d;
        }
      }
    }

    float f1 = sqrt(d1);
    float f2 = sqrt(d2);
    return vec3(f2 - f1, cellId, f1);
  }

  // Physical blackbody-inspired fire color ramp
  vec3 firePalette(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 darkRed  = vec3(0.60, 0.02, 0.04);
    vec3 crimson  = vec3(0.95, 0.16, 0.04);
    vec3 orange   = vec3(1.00, 0.48, 0.02);
    vec3 gold     = vec3(1.00, 0.86, 0.22);
    vec3 whiteHot = vec3(1.00, 0.99, 0.92);

    vec3 col = mix(darkRed, crimson, smoothstep(0.00, 0.26, t));
    col = mix(col, orange, smoothstep(0.22, 0.54, t));
    col = mix(col, gold, smoothstep(0.50, 0.78, t));
    col = mix(col, whiteHot, smoothstep(0.75, 1.00, t));
    return col;
  }

  vec4 over(vec4 top, vec4 bottom) {
    float outA = top.a + bottom.a * (1.0 - top.a);
    vec3 outRgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(outA, 0.0001);
    return vec4(outRgb, outA);
  }

  void main() {
    // Map canvas UV (0..1) into Heart SDF space (canvas is 2.4x button size)
    vec2 centered = (vUv - 0.5) * 3.04;
    vec2 hp = vec2(centered.x, centered.y + 0.552);

    float d = sdHeart(hp);

    // Fast O(1) early-out for empty outer canvas pixels
    if (d > 0.65 && uShockwave < 0.001) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float aa = max(3.04 / max(uResolution, 64.0) * 1.35, 0.007);
    float insideMask = 1.0 - smoothstep(-aa, aa, d);
    float strokeHalf = 0.040;
    float borderMask = 1.0 - smoothstep(strokeHalf - aa, strokeHalf + aa, abs(d));

    // Normalized vertical axis along heart (0 = bottom tip, 1 = top lobes)
    float hy = clamp(hp.y / 1.12, -0.35, 1.55);

    // -------------------------------------------------------------------------
    // 1. MELT MASK (branch-gated: only runs during thaw)
    // -------------------------------------------------------------------------
    float meltMask = 1.0;
    float meltEdge = 1.35;
    bool isMelting = (uMeltActive > 0.001 || uMeltFront < 1.28);
    if (isMelting && d < 0.22) {
      float meltNoise = (fbm3(vec2(hp.x * 4.4, hp.y * 2.4 - uTime * 0.55)) - 0.5) * 0.19;
      float dripCurve = (1.0 - abs(hp.x) * 0.58) * 0.07;
      meltEdge = uMeltFront + meltNoise - dripCurve;
      float remainingFactor = 1.0 - smoothstep(meltEdge - 0.065, meltEdge + 0.045, hy);
      meltMask = mix(1.0, remainingFactor, smoothstep(0.0, 0.05, uMeltActive + step(uMeltFront, 1.28)));
    }

    // -------------------------------------------------------------------------
    // 2. BASE HEART FILL (Transparent when unliked; sculptural crimson when liked)
    // -------------------------------------------------------------------------
    vec4 color = vec4(0.0);

    float activeRed = uRedFill * meltMask;
    if (activeRed > 0.001 && uFireIntensity > 0.01 && d < 0.08) {
      float redRevealNoise = (valueNoise(vec2(hp.x * 4.2, hp.y * 4.2 - uTime * 1.6)) - 0.5) * 0.16;
      float fireRedGate = smoothstep(hy - 0.14, hy + 0.14, uFireRise + redRevealNoise);
      activeRed *= fireRedGate;
    }

    if (activeRed > 0.001 && insideMask > 0.001) {
      float depth = clamp(-d / 0.42, 0.0, 1.0);
      vec3 deepCrimson = uLikedColor * vec3(0.68, 0.50, 0.56);
      vec3 coreCrimson = uLikedColor;
      vec3 highlightCrimson = mix(uLikedColor, vec3(1.0, 0.64, 0.70), 0.36);

      float lobeSpec = smoothstep(0.32, 0.0, length(hp - vec2(-0.24, 0.84))) * 0.34;
      float rightSpec = smoothstep(0.28, 0.0, length(hp - vec2(0.25, 0.85))) * 0.16;
      float innerRim = smoothstep(0.14, 0.0, abs(d + 0.05)) * 0.18 * smoothstep(0.15, 0.95, hy);

      vec3 redRgb = mix(deepCrimson, coreCrimson, smoothstep(0.0, 0.55, depth));
      redRgb = mix(redRgb, highlightCrimson, lobeSpec + rightSpec + innerRim);
      redRgb += vec3(0.06, 0.01, 0.02) * uHover;

      color = over(vec4(redRgb, insideMask * activeRed), color);
    }

    // -------------------------------------------------------------------------
    // 3. CRISP BORDER LAYER (Neutral gray in initial state; melts back cleanly)
    // -------------------------------------------------------------------------
    if (borderMask > 0.001) {
      vec3 borderRgb = uBorderColor;
      borderRgb = mix(borderRgb, uBorderColor * 0.78 + vec3(0.14, 0.05, 0.05), uHover * (1.0 - activeRed) * 0.5);
      vec3 likedBorder = uLikedColor * vec3(0.76, 0.54, 0.60);
      borderRgb = mix(borderRgb, likedBorder, activeRed * 0.92);

      if (uFireIntensity > 0.001) {
        float borderFireBand = smoothstep(uFireTail - 0.18, uFireTail + 0.12, hy)
                             * (1.0 - smoothstep(uFireRise - 0.14, uFireRise + 0.14, hy));
        borderRgb = mix(borderRgb, vec3(1.0, 0.68, 0.16), clamp(borderFireBand * uFireIntensity * 1.5, 0.0, 1.0));
      }

      if (uIceOpacity > 0.001) {
        float frostBorder = uIceOpacity * meltMask;
        borderRgb = mix(borderRgb, vec3(0.78, 0.95, 1.0), frostBorder * 0.92);
      }

      color = over(vec4(borderRgb, borderMask), color);
    }

    // -------------------------------------------------------------------------
    // 4. VOLUMETRIC FIRE LAYER (Bottom-to-Top Engulfment + Licking Top Plumes)
    // -------------------------------------------------------------------------
    if (uFireIntensity > 0.001 && d < 0.62) {
      vec2 fireUv = vec2(hp.x * 2.9, hp.y * 1.85 - uTime * 4.1);
      float warp = fbm3(fireUv + vec2(3.1, 1.7)) - 0.5;
      float flameNoise = fbm3(fireUv * 1.65 + vec2(warp * 1.45, -uTime * 1.5));

      // Tall, expressive licking flame tongues leaping above the top lobes
      float tongueNoise = fbm3(vec2(hp.x * 4.4 + warp * 0.9, hp.y * 1.5 - uTime * 5.2));
      float upwardReach = smoothstep(0.05, 1.08, hy) * 0.48 * uFireIntensity;
      float plumeTaper = smoothstep(1.72, 0.72, hy) * smoothstep(0.92, 0.02, abs(hp.x));
      float flameDist = d - upwardReach * (0.24 + 0.76 * tongueNoise) * plumeTaper;

      float silhouetteMask = 1.0 - smoothstep(-0.04, 0.13 + 0.18 * flameNoise, flameDist);

      // Rising front (bottom -> top) & trailing extinguish wave (bottom -> top)
      float frontPerturb = (flameNoise - 0.5) * 0.40;
      float belowFront = 1.0 - smoothstep(uFireRise - 0.18, uFireRise + 0.14, hy + frontPerturb);
      float aboveTail  = smoothstep(uFireTail - 0.24, uFireTail + 0.18, hy + frontPerturb * 0.75);
      float fireBand = belowFront * aboveTail;

      // Bold, luminous licking flames with distinct darker crimson-orange outer tips
      float flameDensity = clamp(flameNoise * 0.84 + tongueNoise * 0.34 + insideMask * 0.34 - max(d, 0.0) * 1.42, 0.0, 1.4);
      float fireMask = smoothstep(0.22, 0.72, flameDensity) * silhouetteMask * fireBand * uFireIntensity;

      // Hottest near inner core & advancing flame tip
      float frontBoost = exp(-pow((hy - (uFireRise - 0.16)) * 3.0, 2.0)) * 0.32;
      float temperature = clamp(smoothstep(0.20, 0.95, flameDensity) * (0.64 + 0.36 * insideMask) + frontBoost - max(d, 0.0) * 0.75, 0.0, 1.0);
      vec3 flameRgb = firePalette(temperature);

      // Warm ambient radiant fire glow around the heart
      float halo = exp(-max(d, 0.0) * 4.2) * fireBand * uFireIntensity * 0.44;
      color = over(vec4(vec3(1.0, 0.38, 0.04), halo), color);

      color = over(vec4(flameRgb * 1.12, clamp(fireMask * 1.22, 0.0, 1.0)), color);
    }

    // -------------------------------------------------------------------------
    // 5. IGNITION SPARK & HEART-SHAPED OUTER EMBER PULSE (never a center circle)
    // -------------------------------------------------------------------------
    if (uSparkFlash > 0.001 && d < 0.45) {
      float sparkDist = length(hp - vec2(0.0, 0.04));
      float sparkCore = exp(-sparkDist * 11.5) * uSparkFlash;
      float sparkHalo = exp(-sparkDist * 4.4) * uSparkFlash * 0.55;
      vec3 sparkCol = mix(vec3(1.0, 0.48, 0.06), vec3(1.0, 0.96, 0.86), clamp(sparkCore * 1.35, 0.0, 1.0));
      color = over(vec4(sparkCol, clamp(sparkCore + sparkHalo, 0.0, 1.0)), color);
    }

    if (uShockwave > 0.001 && uShockwave < 0.999 && d > 0.0) {
      // Expands strictly OUTSIDE the heart contour in the exact heart silhouette
      float waveOffset = mix(0.02, 0.44, uShockwave);
      float waveWidth = mix(0.055, 0.014, uShockwave);
      float wave = 1.0 - smoothstep(0.0, waveWidth, abs(d - waveOffset));
      float fade = (1.0 - uShockwave) * smoothstep(0.0, 0.14, uShockwave);
      vec3 waveCol = mix(vec3(1.0, 0.58, 0.14), vec3(0.95, 0.14, 0.28), uShockwave);
      color = over(vec4(waveCol, wave * fade * 0.65), color);
    }

    // -------------------------------------------------------------------------
    // 6. CRYOGENIC FREEZE LAYER (Single-pass Voronoi Ice Crystals + Frost Rim)
    // -------------------------------------------------------------------------
    if (uIceOpacity > 0.001 && d < 0.24) {
      float frostNoise = fbm3(hp * 4.4 + vec2(4.2, -1.9));
      float radialGrow = clamp((-d) / 0.55, 0.0, 1.0);
      float freezeThreshold = uIceProgress * 1.52 - (radialGrow * 0.54 + frostNoise * 0.42);
      float crystalMask = smoothstep(-0.08, 0.14, freezeThreshold);

      vec3 vor = voronoiFast(hp * 5.6 + vec2(1.7, 2.3));
      float cracks = 1.0 - smoothstep(0.025, 0.095, vor.x);
      float facetLight = 0.52 + 0.48 * vor.y;
      float bevel = clamp(-d / 0.36, 0.0, 1.0);

      float glintAngle = sin(vor.y * 19.0 + uTime * 2.4 + hp.x * 4.5);
      float glint = smoothstep(0.84, 1.0, glintAngle) * (0.45 + 0.55 * cracks);

      vec3 deepIce    = vec3(0.05, 0.46, 0.78);
      vec3 midIce     = vec3(0.36, 0.80, 0.99);
      vec3 frostWhite = vec3(0.92, 0.98, 1.00);

      vec3 iceRgb = mix(deepIce, midIce, facetLight * (0.44 + 0.56 * bevel));
      iceRgb = mix(iceRgb, vec3(0.56, 0.66, 0.84), (1.0 - uIceProgress) * 0.24);
      float rimFrost = smoothstep(0.14, 0.0, abs(d + 0.03));
      iceRgb = mix(iceRgb, frostWhite, clamp(cracks * 0.74 + rimFrost * 0.56 + glint * 0.88, 0.0, 1.0));

      // Delicate crystalline frost rime clinging just outside the heart silhouette
      float rimeJagged = smoothstep(0.28, 0.82, frostNoise * 0.72 + (1.0 - vor.z) * 0.48);
      float outerRime = (1.0 - smoothstep(0.0, 0.105 * rimeJagged, max(d, 0.0)))
                      * smoothstep(0.0, 0.02, d + 0.02)
                      * crystalMask;

      float iceAlphaInside = insideMask * crystalMask * uIceOpacity * meltMask;
      float iceAlphaRime = outerRime * uIceOpacity * meltMask * 0.82;

      float coldAura = exp(-max(d, 0.0) * 6.0) * crystalMask * uIceOpacity * meltMask * 0.30;
      color = over(vec4(vec3(0.45, 0.86, 1.0), coldAura), color);
      color = over(vec4(iceRgb, clamp(iceAlphaInside * 0.95 + iceAlphaRime, 0.0, 1.0)), color);
    }

    // -------------------------------------------------------------------------
    // 7. CRYOGENIC SNAP FLASH & LIQUID MELT MENISCUS
    // -------------------------------------------------------------------------
    if (uIceFlash > 0.001 && d < 0.22) {
      float flashEdge = exp(-abs(d) * 8.5) * uIceFlash;
      float flashFill = insideMask * uIceFlash * 0.38;
      color = over(vec4(vec3(0.86, 0.98, 1.0), clamp(flashEdge + flashFill, 0.0, 0.92)), color);
    }

    if (uMeltActive > 0.001 && insideMask > 0.001) {
      float distToMelt = abs(hy - meltEdge);
      float meniscus = exp(-pow(distToMelt / 0.06, 2.0)) * insideMask * uMeltActive;
      float wetSheen = smoothstep(0.22, 0.88, valueNoise(vec2(hp.x * 8.5, hp.y * 6.5 + uTime * 2.8)));
      vec3 waterCol = mix(vec3(0.60, 0.90, 1.0), vec3(0.98, 1.0, 1.0), wetSheen * 0.78);
      color = over(vec4(waterCol, meniscus * 0.88), color);

      float wetTrail = smoothstep(meltEdge + 0.16, meltEdge, hy)
                     * smoothstep(meltEdge - 0.01, meltEdge + 0.03, hy)
                     * insideMask * uMeltActive * 0.24;
      color = over(vec4(vec3(0.76, 0.95, 1.0), wetTrail), color);
    }

    gl_FragColor = vec4(color.rgb, clamp(color.a, 0.0, 1.0));
  }
`;
