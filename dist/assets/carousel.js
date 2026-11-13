/**
 * MAPHRA REACTIONS — carousel 3D (three.js)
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
  scene.fog = new THREE.FogExp2(0x07060c, 0.085);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.15, 6.2);

  /* ---------- lights ---------- */
  scene.add(new THREE.AmbientLight(0x4c3a75, 1.0));

  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(2.6, 3.4, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x9d5cd0, 2.1);
  rim.position.set(-4.5, -0.5, 2.2);
  scene.add(rim);

  const back = new THREE.DirectionalLight(0x6f3fa8, 1.1);
  back.position.set(0, 2.5, -4);
  scene.add(back);

  // luz que desliza junto com o item em foco -> efeito de iluminacao
  const sweep = new THREE.PointLight(0xd9c2ff, 2.1, 0, 0);
  sweep.position.set(0, 1.1, 4.2);
  scene.add(sweep);

  const floorGlow = new THREE.PointLight(0x7b3fa0, 1.4, 0, 0);
  floorGlow.position.set(0, -1.6, 2.4);
  scene.add(floorGlow);

  /* ---------- itens ---------- */
  const group = new THREE.Group();
  group.position.y = 0.72;
  scene.add(group);

  const geo = new THREE.PlaneGeometry(W, H);
  const haloGeo = new THREE.PlaneGeometry(W * 1.1, H * 1.18);

  const loader = new THREE.TextureLoader();
  const items = [];

  await Promise.all(COVERS.map((cover, index) => new Promise((resolve) => {
    loader.load(
      cover.texture,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

        const material = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.34,
          metalness: 0.18,
          emissive: new THREE.Color(0x2a1442),
          emissiveIntensity: 0.28,
          transparent: true
        });
        const mesh = new THREE.Mesh(geo, material);

        const halo = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({
          color: 0x9d5cd0,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        halo.position.z = -0.06;

        const frame = new THREE.Mesh(
          new THREE.PlaneGeometry(W + 0.07, H + 0.07),
          new THREE.MeshBasicMaterial({ color: 0xc8c4d4, transparent: true, opacity: 0.22 })
        );
        frame.position.z = -0.04;

        const holder = new THREE.Group();
        holder.add(halo, frame, mesh);
        group.add(holder);

        items.push({ holder, mesh, material, halo, cover, index });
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

      item.material.opacity = Math.max(0.16, 1 - abs * 0.17);
      item.material.emissiveIntensity = 0.2 + 0.62 * Math.max(0, 1 - abs);
      item.halo.material.opacity = 0.07 + 0.22 * Math.max(0, 1 - abs * 0.8);
      item.halo.rotation.y = rot;
      item.halo.position.set(0, 0, -0.06);
      item.halo.scale.setScalar(1 + 0.05 * Math.max(0, 1 - abs));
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

  let lastIdx = -1;
  function renderUI() {
    const idx = wrap(Math.round(pos));
    if (idx === lastIdx) return;
    lastIdx = idx;
    const c = COVERS[idx];
    const en = document.documentElement.lang === 'en';
    elTitle.textContent = c.title;
    elStats.innerHTML = '<span>' + (en ? c.artist : c.artist) + '</span><span class="dot">\u00b7</span><span>' +
      fmtViews(c.views) + ' ' + (en ? 'views' : 'visualiza\u00e7\u00f5es') + '</span><span class="dot">\u00b7</span><span>' +
      c.reactions + ' ' + (en ? 'reactions' : 'rea\u00e7\u00f5es') + '</span>';
    elCta.textContent = (en ? 'See all ' : 'Ver as ') + c.reactions + (en ? ' reactions' : ' rea\u00e7\u00f5es') + ' \u2192';
    elCta.href = c.url;
    if (elIndex) elIndex.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
    Array.from(elDots.children).forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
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
    if (active) {
      const px = active.holder.position.x * 0.55;
      sweep.position.x += (px - sweep.position.x) * Math.min(1, dt * 3.2);
      floorGlow.position.x = sweep.position.x * 0.8;
    }

    group.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.035;

    renderer.render(scene, camera);
    renderUI();
    requestAnimationFrame(animate);
  }
  animate();

  // primeira renderizacao: centraliza no 0 e mostra a UI
  renderUI();
  container.classList.add('is-ready');
}
