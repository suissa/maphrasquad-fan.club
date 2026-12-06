/**
 * maphrasquad — carousel 3D (three.js)
 * Coverflow: item atual na frente, laterais rotacionadas, luz deslizando,
 * mouse wheel / swipe / setas movem a faixa. Pagina sem barra de rolagem.
 */
import * as THREE from 'three';

const dataNode = document.getElementById('covers-data');
const container = document.getElementById('carousel');
const canvas = document.getElementById('carousel-canvas');

if (!dataNode || !container || !canvas) {
  console.warn('[carousel] markup ausente');
} else {
  const COVERS = JSON.parse(dataNode.textContent);
  boot(COVERS).catch((err) => {
    console.warn('[carousel] WebGL indisponivel, usando fallback', err);
    document.body.classList.add('carousel--fallback');
  });
}

async function boot(COVERS) {
  const N = COVERS.length;
  const W = 4.25;
  const H = W * 9 / 16;

  /* ---------- renderer ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070707, 0.075);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.15, 6.2);

  /* ---------- a vela: facho que REVELA a foto ---------- */
  // Nao existem luzes three.js aqui: o cover usa um shader proprio em que a
  // imagem comeca escura e o facho da vela apenas revela a foto original
  // (multiplicativo, sem brilho nenhum somado por cima).
  const vela = new THREE.Vector3(-1.25, 0, 0);
  const RIM_TINT = new THREE.Color(0xffffff);

  const coverVert = [
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = uv;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
    '}'
  ].join('\n');

  const coverFrag = [
    'uniform sampler2D uMap;',
    'uniform vec2  uLight;',
    'uniform float uRadius;',
    'uniform float uDark;',
    'uniform float uFocus;',
    'uniform float uOpacity;',
    'uniform float uAmbient;',
    'uniform vec3  uRim;',
    'varying vec2 vUv;',
    'void main() {',
    '  vec4 t = texture2D(uMap, vUv);',
    '  vec2 d = (vUv - uLight) * vec2(1.12, 1.0);',
    '  float len = length(d);',
    '  float core = 1.0 - smoothstep(uRadius * 0.05, uRadius * 0.60, len);',
    '  float halo = 1.0 - smoothstep(uRadius * 0.20, uRadius * 1.35, len);',
    '  float key = smoothstep(0.62, 0.02, vUv.x) * 0.16;',
    '  float rim = smoothstep(0.58, 1.0, vUv.x);',
    '  float lit = clamp(uAmbient + halo * 0.46 + core * 0.46 + key, 0.0, 1.0);',
    '  vec3 col = t.rgb * mix(uDark, 1.0, lit * uFocus);',
    '  col *= mix(vec3(1.0), uRim, rim * 0.22 * uFocus);',
    '  float vig = 1.0 - smoothstep(0.46, 1.05, length((vUv - 0.5) * vec2(1.22, 1.0)));',
    '  col *= mix(0.78, 1.0, vig);',
    '  gl_FragColor = vec4(col, t.a * uOpacity);',
    '}'
  ].join('\n');

  // brasas em suspension (as luzes fairy em bokeh do video)
  const emberTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const rad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rad.addColorStop(0, 'rgba(255,255,255,1)');
    rad.addColorStop(0.22, 'rgba(224,224,224,0.85)');
    rad.addColorStop(1, 'rgba(150,150,150,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const EMBERS = 170;
  const embers = new Float32Array(EMBERS * 3);
  const emberTint = [];
  for (let i = 0; i < EMBERS; i++) {
    embers[i * 3] = (Math.random() - 0.5) * 26;
    embers[i * 3 + 1] = Math.random() * 11 - 2;
    embers[i * 3 + 2] = -Math.random() * 12 + 2;
    emberTint.push(Math.random() < 0.16 ? 0xd8d8d8 : 0xffffff);
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(embers, 3));
  const emberMat = new THREE.PointsMaterial({
    map: emberTex,
    size: 0.34,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true
  });
  const emberColors = new Float32Array(EMBERS * 3);
  const tmpC = new THREE.Color();
  for (let i = 0; i < EMBERS; i++) {
    tmpC.set(emberTint[i]);
    emberColors[i * 3] = tmpC.r; emberColors[i * 3 + 1] = tmpC.g; emberColors[i * 3 + 2] = tmpC.b;
  }
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  scene.add(emberPoints);

  /* ---------- itens ---------- */
  const group = new THREE.Group();
  group.position.y = 0.72;
  scene.add(group);

  const geo = new THREE.PlaneGeometry(W, H);

  const loader = new THREE.TextureLoader();
  const items = [];

  await Promise.all(COVERS.map((cover, index) => new Promise((resolve) => {
    loader.load(
      cover.texture,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

        // a foto e lida como sRGB crua: dentro do facho da vela ela sai
        // exatamente como a imagem original, sem nenhum brilho extra
        tex.colorSpace = THREE.NoColorSpace;

        const material = new THREE.ShaderMaterial({
          vertexShader: coverVert,
          fragmentShader: coverFrag,
          uniforms: {
            uMap: { value: tex },
            uLight: { value: new THREE.Vector2(0.2, 0.5) },
            uRadius: { value: 1.70 },
            uDark: { value: 0.16 },
            uAmbient: { value: 0.16 },
            uFocus: { value: 0 },
            uOpacity: { value: 0 },
            uRim: { value: RIM_TINT }
          },
          transparent: true
        });
        const mesh = new THREE.Mesh(geo, material);

        const holder = new THREE.Group();
        holder.add(mesh);
        group.add(holder);

        items.push({ holder, mesh, material, cover, index });
        resolve();
      },
      undefined,
      () => resolve()
    );
  })));

  if (!items.length) throw new Error('sem texturas');

  /* ---------- estado ---------- */
  let pos = 0;        // posicao fracionaria (visual)
  let target = 0;     // indice alvo (inteiro)
  let dragging = false;
  let dragStartX = 0;
  let dragStartPos = 0;
  let dragMoved = false;
  let wheelAcc = 0;
  let lastWheel = 0;
  const wrap = (i) => ((i % N) + N) % N;

  /* ---------- layout ---------- */
  function layout() {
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
      // quanto mais longe do centro, mais escuro o cover
      u.uFocus.value = Math.max(0.24, 1 - abs * 0.42);
      u.uOpacity.value = Math.max(0.16, 1 - abs * 0.17);
      // posicao do facho da vela em relacao a ESTE cover
      u.uLight.value.x = Math.max(-0.7, Math.min(1.7, (vela.x - item.holder.position.x) / W + 0.5));
    }
  }

  /* ---------- camera / responsividade ---------- */
  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fov = (camera.fov * Math.PI) / 180;
    const tanHalf = 2 * Math.tan(fov / 2);
    // altura: o cover ocupa ~54% da altura visivel
    const zHeight = (H * 1.85) / tanHalf;
    // largura: quantos covers cabem lado a lado
    const coverW = W * (camera.aspect < 1 ? 1.5 : 2.7);
    const zWidth = coverW / (tanHalf * camera.aspect);
    camera.position.z = Math.max(3.4, Math.min(22, Math.max(zHeight, zWidth)));
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  /* ---------- UI ---------- */
  const elTitle = document.getElementById('carousel-title');
  const elStats = document.getElementById('carousel-stats');
  const elCta = document.getElementById('carousel-cta');
  const elDots = document.getElementById('carousel-dots');
  const elIndex = document.getElementById('carousel-index');

  elDots.innerHTML = COVERS.map((c, i) =>
    '<button type="button" class="carousel__dot" data-i="' + i + '" aria-label="' + (c.title || '') + '"></button>'
  ).join('');
  elDots.addEventListener('click', (e) => {
    const btn = e.target.closest('.carousel__dot');
    if (btn) target = wrap(Number(btn.dataset.i));
  });

  document.querySelectorAll('.carousel__arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      target = wrap(target + (btn.classList.contains('carousel__arrow--next') ? 1 : -1));
    });
  });

  const fmtViews = (v) => {
    v = Number(v || 0);
    const en = document.documentElement.lang === 'en';
    if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '').replace('.', en ? '.' : ',') + (en ? 'M' : ' mi');
    if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '').replace('.', en ? '.' : ',') + (en ? 'K' : ' mil');
    return String(v);
  };

  // views ao vivo: registro global (live-views.js) + evento
  const liveViews = window.MaphraLive || {};
  COVERS.forEach((c) => {
    if (liveViews[c.id]) c.views = liveViews[c.id];
  });
  document.addEventListener('maphra:liveviews', (e) => {
    const d = e.detail || {};
    if (!d.id) return;
    liveViews[d.id] = d.views;
    const c = COVERS.find((x) => x.id === d.id);
    if (c) c.views = d.views;
    lastIdx = -1;
    renderUI();
  });

  let lastIdx = -1;
  function renderUI() {
    const idx = wrap(Math.round(pos));
    if (idx === lastIdx) return;
    lastIdx = idx;
    const c = COVERS[idx];
    const en = document.documentElement.lang === 'en';
    elTitle.textContent = c.title;
    // elStats.innerHTML = '<span class="dot">\u00b7</span><span>' +
    //   fmtViews(c.views) + ' ' + (en ? 'views' : 'visualiza\u00e7\u00f5es') + '</span><span class="dot">\u00b7</span><span>' +
    //   c.reactions + ' ' + (en ? 'reactions' : 'rea\u00e7\u00f5es') + '</span>';
    elCta.textContent = (en ? 'See all ' : 'Ver as ') + c.reactions + (en ? ' reactions' : ' rea\u00e7\u00f5es') + ' \u2192';
    elCta.href = c.url;
    if (elIndex) elIndex.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
    Array.from(elDots.children).forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
    document.dispatchEvent(new CustomEvent('maphra:coverchange', {
      detail: { id: c.id, title: c.title, artist: c.artist, index: idx }
    }));
  }

  /* ---------- interacao: wheel / swipe / teclado / clique ---------- */
  // wheel em qualquer ponto da pagina (a pagina nao tem barra de rolagem)
  window.addEventListener('wheel', (e) => {
    if (!container.contains(e.target) && e.target !== document.body) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel < 260) return;
    lastWheel = now;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 8) return;
    target = wrap(target + (delta > 0 ? 1 : -1));
  }, { passive: false });

  container.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a')) return;
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartPos = pos;
    container.setPointerCapture?.(e.pointerId);
    container.classList.add('is-dragging');
  });

  container.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 8) dragMoved = true;
    const w = container.clientWidth || 1;
    pos = dragStartPos - dx / (w * 0.42);
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    container.classList.remove('is-dragging');
    container.releasePointerCapture?.(e.pointerId);
    if (dragMoved) {
      target = Math.round(pos);
    } else {
      handleClick(e);
    }
  }
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function handleClick(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(items.map((i) => i.mesh), false);
    if (!hits.length) return;
    const idx = hits[0].object.userData?.index;
    const item = items.find((i) => i.mesh === hits[0].object);
    const i = item ? item.index : idx;
    if (i == null) return;
    const current = wrap(Math.round(pos));
    if (i === current) {
      window.location.href = COVERS[i].url;
    } else {
      target = i;
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { target = wrap(target + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { target = wrap(target - 1); e.preventDefault(); }
  });

  document.addEventListener('langchange', () => {
    lastIdx = -1;
    renderUI();
  });

  // busca na pagina inicial leva ao cover correspondente
  const searchInput = document.getElementById('q');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const hit = COVERS.findIndex((c) =>
        (c.title + ' ' + c.artist + ' ' + c.song).toLowerCase().indexOf(q) !== -1);
      if (hit !== -1) target = hit;
    });
  }

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  function animate() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!dragging) {
      const diff = target - pos;
      pos += diff * Math.min(1, dt * 7.5);
      if (Math.abs(diff) < 0.0005) pos = target;
    }
    layout();

    const active = items[wrap(Math.round(pos))];
    const t = clock.elapsedTime;
    if (active) {
      // a vela fica a esquerda do cover em foco e desliza junto com a faixa
      const targetX = active.holder.position.x - 1.25 + Math.sin(t * 0.33) * 0.22;
      vela.x += (targetX - vela.x) * Math.min(1, dt * 2.6);
      // tremula de chama: o facho abre e fecha
      const flick = 1 + 0.06 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
      for (const it of items) it.material.uniforms.uRadius.value = 1.70 * flick;
      // push-in lento (o movimento de camera do video)
      const push = 1 + 0.035 * (0.5 + 0.5 * Math.sin(t * 0.62));
      active.holder.scale.multiplyScalar(push);
    }

    // brasas subindo devagar
    const ep = emberGeo.attributes.position.array;
    for (let i = 0; i < EMBERS; i++) {
      ep[i * 3 + 1] += dt * (0.12 + (i % 7) * 0.012);
      ep[i * 3] += Math.sin(clock.elapsedTime * 0.4 + i) * dt * 0.035;
      if (ep[i * 3 + 1] > 9) ep[i * 3 + 1] = -2;
    }
    emberGeo.attributes.position.needsUpdate = true;

    group.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.035;

    renderer.render(scene, camera);
    renderUI();
    requestAnimationFrame(animate);
  }
  animate();

  /* ---------- tema: cor de contorno e brasas ---------- */
  var EMBER_PALETTE = {
    thrash: { rim: 0xe6e6ea, embers: [0xc8c8d0, 0x7c7c86] },
    goth: { rim: 0xffffff, embers: [0xffffff, 0xd8d8d8] },
    cyberpunk: { rim: 0x22f0ff, embers: [0xff2d95, 0x22f0ff] }
  };
  function applyTheme(theme) {
    var p = EMBER_PALETTE[theme] || EMBER_PALETTE.thrash;
    RIM_TINT.set(p.rim);
    for (var i = 0; i < EMBERS; i++) {
      var c = new THREE.Color(p.embers[i % p.embers.length]);
      emberColors[i * 3] = c.r; emberColors[i * 3 + 1] = c.g; emberColors[i * 3 + 2] = c.b;
    }
    emberGeo.attributes.color.needsUpdate = true;
  }
  document.addEventListener('themechange', function (e) {
    applyTheme(e.detail && e.detail.theme);
  });
  applyTheme(document.documentElement.getAttribute('data-theme') || 'thrash');

  // primeira renderizacao: centraliza no 0 e mostra a UI
  renderUI();
  container.classList.add('is-ready');
}
