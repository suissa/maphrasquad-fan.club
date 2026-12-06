/**
 * maphrasquad — atmosfera de vela
 *
 * Reproduz a linguagem visual do cover "BAD OMENS - Impose":
 * fundo quase preto, luzes fairy em bokeh quente flutuando, e poças de
 * luz de vela que tremem devagar. Camada fixa atras do conteudo.
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas = document.createElement('canvas');
  canvas.className = 'embers';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0;
  var lights = [];   // bokeh fairy lights
  var pools = [];    // pocos de luz de vela

  /* paletas por tema: thrash (poeira/cinzas), gotico (monocromatico), cyberpunk (magenta/ciano) */
  var PALETTES = {
    thrash: {
      v: ['205, 205, 212', '150, 150, 160', '230, 230, 235'],
      t: ['120, 120, 130', '165, 165, 175'],
      pool: ['42, 42, 48', '24, 24, 28', '14, 14, 18']
    },
    goth: {
      v: ['255, 255, 255', '232, 232, 232', '255, 255, 255'],
      t: ['210, 210, 210', '170, 170, 170'],
      pool: ['255, 255, 255', '72, 72, 72', '24, 24, 24']
    },
    cyberpunk: {
      v: ['255, 79, 216', '255, 45, 149', '34, 240, 255'],
      t: ['0, 229, 255', '120, 240, 255'],
      pool: ['255, 45, 149', '122, 32, 255', '0, 229, 255']
    }
  };
  var PAL = PALETTES[document.documentElement.getAttribute('data-theme')] || PALETTES.thrash;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function seed() {
    var count = Math.round(Math.min(70, Math.max(30, (W * H) / 30000)));
    lights = [];
    for (var i = 0; i < count; i++) {
      var teal = Math.random() < 0.18;
      lights.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(1.2, 5.6),
        c: teal ? PAL.t[Math.floor(Math.random() * PAL.t.length)] : PAL.v[Math.floor(Math.random() * PAL.v.length)],
        a: rand(0.14, 0.52),
        vx: rand(-0.05, 0.05),
        vy: rand(-0.16, -0.03),
        ph: rand(0, Math.PI * 2),
        sp: rand(0.004, 0.014),
        blur: Math.random() < 0.45
      });
    }
    pools = [
      { x: W * 0.08, y: H * 0.86, r: Math.max(W, H) * 0.42, a: 0.16, ph: 0 },
      { x: W * 0.93, y: H * 0.22, r: Math.max(W, H) * 0.34, a: 0.09, ph: 2.1 },
      { x: W * 0.55, y: H * 1.02, r: Math.max(W, H) * 0.5, a: 0.1, ph: 4.4 }
    ];
  }

  function bokeh(l) {
    var g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * 3.4);
    g.addColorStop(0, 'rgba(' + l.c + ',' + l.a + ')');
    g.addColorStop(0.35, 'rgba(' + l.c + ',' + (l.a * 0.45) + ')');
    g.addColorStop(1, 'rgba(' + l.c + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.r * 3.4, 0, Math.PI * 2);
    ctx.fill();
    if (l.blur) {
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + l.c + ',' + (l.a * 0.9) + ')';
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    // pocos de vela
    for (var p = 0; p < pools.length; p++) {
      var po = pools[p];
      var fl = 0.82 + 0.18 * Math.sin(t * 0.0016 + po.ph) * Math.sin(t * 0.0041 + po.ph * 1.7);
      var g = ctx.createRadialGradient(po.x, po.y, 0, po.x, po.y, po.r);
      g.addColorStop(0, 'rgba(' + PAL.pool[0] + ',' + (po.a * fl) + ')');
      g.addColorStop(0.45, 'rgba(' + PAL.pool[1] + ',' + (po.a * fl * 0.4) + ')');
      g.addColorStop(1, 'rgba(' + PAL.pool[2] + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    for (var i = 0; i < lights.length; i++) {
      var l = lights[i];
      l.x += l.vx;
      l.y += l.vy;
      if (l.y < -30) { l.y = H + 20; l.x = rand(0, W); }
      if (l.x < -30) l.x = W + 20;
      if (l.x > W + 30) l.x = -20;
      var flick = 0.72 + 0.28 * Math.sin(t * l.sp * 9 + l.ph) * Math.sin(t * l.sp * 4 + l.ph * 2.3);
      l.a = Math.max(0.06, Math.min(0.9, l.a * (0.985 + 0.015 * flick)));
      bokeh(l);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  var raf = null;
  function loop(ts) {
    draw(ts);
    raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize);

  // troca de tema: repinta as brasas com a paleta nova
  document.addEventListener('themechange', function (e) {
    var theme = e.detail && e.detail.theme;
    if (PALETTES[theme]) PAL = PALETTES[theme];
    seed();
    draw(performance.now());
  });

  if (reduce) {
    draw(2400);
  } else {
    raf = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) raf = requestAnimationFrame(loop);
    });
  }
})();
