/**
 * maphrasquad — galeria de fotos (gostei, rating 1..5 estrelas, compartilhar + lightbox)
 *
 * Persistencia via SQLite (/api/gallery, /api/hearts, /api/ratings) usando a mesma
 * identidade visitante (maphra-visitor) de community.js, com cache/fallback local.
 */
(function () {
  'use strict';

  var VISITOR_KEY = 'maphra-visitor';
  var LOCAL_KEY = 'maphra-gallery-local';

  function readLocal(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function writeLocal(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  function uuid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    } catch (e) {}
    return 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function visitorId() {
    var id = readLocal(VISITOR_KEY);
    if (!id) {
      id = uuid();
      writeLocal(VISITOR_KEY, id);
    }
    return id;
  }

  var VID = visitorId();
  var state = { hearts: {}, ratings: {} };
  var photos = [];
  var activeIdx = -1;

  function loadLocalFallback() {
    try {
      var raw = readLocal(LOCAL_KEY);
      return raw ? JSON.parse(raw) : { hearts: {}, ratings: {} };
    } catch (e) {
      return { hearts: {}, ratings: {} };
    }
  }
  function saveLocalFallback() {
    writeLocal(LOCAL_KEY, JSON.stringify(state));
  }

  function api(path, opts) {
    var o = opts || {};
    var init = { method: o.method || 'GET', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin' };
    if (o.body) init.body = JSON.stringify(o.body);
    return fetch(path, init).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = {}; }
        if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
        return data;
      });
    });
  }

  function starPath() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.92 6.06 6.68.93-4.86 4.68 1.18 6.63L12 17.52 6.08 20.7l1.18-6.63L2.4 9.39l6.68-.93L12 2.4z"/></svg>';
  }
  function heartPath() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"/></svg>';
  }
  function sharePath() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>';
  }
  function checkPath() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  }
  function linkPath() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  }

  function photoUrl(id) {
    var base = window.location.origin + window.location.pathname;
    return base + '?foto=' + encodeURIComponent(id);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      resolve();
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function buildControls(id, opts) {
    opts = opts || {};
    var wrap = document.createElement('div');
    wrap.className = opts.cls || 'gal-card__bar';
    wrap.setAttribute('data-gal-bar', id);

    // 1. Heart (gostei)
    var hBtn = document.createElement('button');
    hBtn.type = 'button';
    hBtn.className = 'gal-heart';
    hBtn.setAttribute('aria-label', 'Like');
    hBtn.innerHTML = heartPath() + '<span class="gal-heart__n">0</span>';
    hBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleHeart(id);
    });

    // 2. Rating (1..5 estrelas)
    var rWrap = document.createElement('div');
    rWrap.className = 'gal-stars';
    rWrap.setAttribute('role', 'group');
    rWrap.setAttribute('aria-label', 'Rating');
    for (var s = 1; s <= 5; s++) {
      (function (val) {
        var sb = document.createElement('button');
        sb.type = 'button';
        sb.className = 'gal-star';
        sb.setAttribute('data-star', String(val));
        sb.setAttribute('aria-label', String(val));
        sb.innerHTML = starPath();
        sb.addEventListener('mouseenter', function () {
          paintStars(rWrap, val, true);
        });
        sb.addEventListener('click', function (e) {
          e.stopPropagation();
          ratePhoto(id, val);
        });
        rWrap.appendChild(sb);
      })(s);
    }
    rWrap.addEventListener('mouseleave', function () {
      syncBar(wrap, id);
    });
    var rAvg = document.createElement('span');
    rAvg.className = 'gal-rate__avg';
    rWrap.appendChild(rAvg);

    // 3. Share (compartilhar)
    var sWrap = document.createElement('div');
    sWrap.className = 'gal-share-wrap';
    var sBtn = document.createElement('button');
    sBtn.type = 'button';
    sBtn.className = 'gal-share';
    sBtn.setAttribute('aria-label', 'Share');
    sBtn.innerHTML = sharePath();

    var pop = document.createElement('div');
    pop.className = 'gal-share-pop';
    pop.hidden = true;

    var btnCopy = document.createElement('button');
    btnCopy.type = 'button';
    btnCopy.className = 'gal-share-opt';
    btnCopy.setAttribute('aria-label', 'Copy link');
    btnCopy.innerHTML = linkPath();
    btnCopy.addEventListener('click', function (e) {
      e.stopPropagation();
      copyText(photoUrl(id)).then(function () {
        btnCopy.innerHTML = checkPath();
        btnCopy.classList.add('is-done');
        sBtn.innerHTML = checkPath();
        sBtn.classList.add('is-done');
        setTimeout(function () {
          btnCopy.innerHTML = linkPath();
          btnCopy.classList.remove('is-done');
          sBtn.innerHTML = sharePath();
          sBtn.classList.remove('is-done');
          pop.hidden = true;
        }, 1200);
      });
    });

    var btnX = document.createElement('button');
    btnX.type = 'button';
    btnX.className = 'gal-share-opt';
    btnX.setAttribute('aria-label', 'X');
    btnX.textContent = 'X';
    btnX.addEventListener('click', function (e) {
      e.stopPropagation();
      window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(photoUrl(id)), '_blank', 'noopener');
      pop.hidden = true;
    });

    var btnFb = document.createElement('button');
    btnFb.type = 'button';
    btnFb.className = 'gal-share-opt';
    btnFb.setAttribute('aria-label', 'Facebook');
    btnFb.textContent = 'f';
    btnFb.addEventListener('click', function (e) {
      e.stopPropagation();
      window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(photoUrl(id)), '_blank', 'noopener');
      pop.hidden = true;
    });

    var btnWa = document.createElement('button');
    btnWa.type = 'button';
    btnWa.className = 'gal-share-opt';
    btnWa.setAttribute('aria-label', 'WhatsApp');
    btnWa.textContent = 'WA';
    btnWa.addEventListener('click', function (e) {
      e.stopPropagation();
      window.open('https://wa.me/?text=' + encodeURIComponent(photoUrl(id)), '_blank', 'noopener');
      pop.hidden = true;
    });

    pop.appendChild(btnCopy);
    pop.appendChild(btnX);
    pop.appendChild(btnFb);
    pop.appendChild(btnWa);

    sBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var wasHidden = pop.hidden;
      closeAllSharePops();
      if (wasHidden) pop.hidden = false;
    });

    sWrap.appendChild(sBtn);
    sWrap.appendChild(pop);

    wrap.appendChild(hBtn);
    wrap.appendChild(rWrap);
    wrap.appendChild(sWrap);

    syncBar(wrap, id);
    return wrap;
  }

  function closeAllSharePops() {
    document.querySelectorAll('.gal-share-pop').forEach(function (p) { p.hidden = true; });
  }

  function paintStars(rWrap, level, preview) {
    var stars = rWrap.querySelectorAll('.gal-star');
    stars.forEach(function (sb) {
      var n = Number(sb.getAttribute('data-star'));
      sb.classList.toggle('is-lit', n <= level);
      sb.classList.toggle('is-preview', Boolean(preview) && n <= level);
    });
  }

  function syncBar(bar, id) {
    var h = state.hearts[id] || { count: 0, mine: false };
    var r = state.ratings[id] || { avg: 0, count: 0, mine: 0 };

    var hBtn = bar.querySelector('.gal-heart');
    if (hBtn) {
      hBtn.classList.toggle('is-mine', Boolean(h.mine));
      hBtn.setAttribute('aria-pressed', h.mine ? 'true' : 'false');
      var nEl = hBtn.querySelector('.gal-heart__n');
      if (nEl) nEl.textContent = String(h.count || 0);
    }

    var rWrap = bar.querySelector('.gal-stars');
    if (rWrap) {
      var showLevel = r.mine || Math.round(r.avg || 0);
      paintStars(rWrap, showLevel, false);
      rWrap.classList.toggle('has-mine', r.mine > 0);
      var avgEl = rWrap.querySelector('.gal-rate__avg');
      if (avgEl) avgEl.textContent = r.count > 0 ? Number(r.avg).toFixed(1) : '';
    }
  }

  function syncAll(id) {
    document.querySelectorAll('[data-gal-bar]').forEach(function (bar) {
      if (bar.getAttribute('data-gal-bar') === id) syncBar(bar, id);
    });
  }

  function toggleHeart(id) {
    var cur = state.hearts[id] || { count: 0, mine: false };
    var nextMine = !cur.mine;
    var nextCount = Math.max(0, (cur.count || 0) + (nextMine ? 1 : -1));
    state.hearts[id] = { count: nextCount, mine: nextMine };
    syncAll(id);
    saveLocalFallback();

    document.querySelectorAll('[data-gal-bar]').forEach(function (bar) {
      if (bar.getAttribute('data-gal-bar') === id) {
        var btn = bar.querySelector('.gal-heart');
        if (btn) {
          btn.classList.remove('is-pop');
          void btn.offsetWidth;
          btn.classList.add('is-pop');
        }
      }
    });

    api('api/hearts', {
      method: 'POST',
      body: { scope: 'gallery', target: id, on: nextMine, visitorId: VID }
    }).then(function (res) {
      if (res && res.hearts) {
        state.hearts[id] = res.hearts;
        syncAll(id);
        saveLocalFallback();
      }
    }).catch(function () {});
  }

  function ratePhoto(id, val) {
    var cur = state.ratings[id] || { avg: 0, count: 0, mine: 0 };
    var prevMine = cur.mine || 0;
    var prevCount = cur.count || 0;
    var prevSum = (cur.avg || 0) * prevCount;
    var nextCount = prevMine ? Math.max(1, prevCount) : prevCount + 1;
    var nextSum = prevMine ? (prevSum - prevMine + val) : (prevSum + val);
    state.ratings[id] = {
      avg: Math.round((nextSum / nextCount) * 100) / 100,
      count: nextCount,
      mine: val
    };
    syncAll(id);
    saveLocalFallback();

    api('api/ratings', {
      method: 'POST',
      body: { scope: 'gallery', target: id, rating: val, visitorId: VID }
    }).then(function (res) {
      if (res && res.rating) {
        state.ratings[id] = res.rating;
        syncAll(id);
        saveLocalFallback();
      }
    }).catch(function () {});
  }

  /* ---------- lightbox ---------- */
  var lb, lbImg, lbFoot;

  function openLightbox(idx, updateUrl) {
    if (!lb || !photos.length) return;
    activeIdx = (idx + photos.length) % photos.length;
    var p = photos[activeIdx];
    lbImg.src = p.src;
    lbFoot.innerHTML = '';
    lbFoot.appendChild(buildControls(p.id, { cls: 'gal-card__bar gal-card__bar--lb' }));
    lb.hidden = false;
    document.body.classList.add('gal-lb-open');
    if (updateUrl !== false && window.history && window.history.replaceState) {
      try {
        var u = new URL(window.location.href);
        u.searchParams.set('foto', p.id);
        window.history.replaceState(null, '', u.pathname + u.search);
      } catch (e) {}
    }
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('gal-lb-open');
    closeAllSharePops();
    if (window.history && window.history.replaceState) {
      try {
        var u = new URL(window.location.href);
        u.searchParams.delete('foto');
        window.history.replaceState(null, '', u.pathname + u.search);
      } catch (e) {}
    }
  }

  function boot() {
    var dataNode = document.getElementById('gallery-data');
    var albumsNode = document.getElementById('gal-albums');
    var albumView = document.getElementById('gal-album-view');
    var grid = document.getElementById('gal-grid');
    var backBtn = document.getElementById('gal-back');
    var titleNode = document.getElementById('gal-album-title');
    if (!dataNode || !albumsNode || !albumView || !grid) return;
    var payload;
    try { payload = JSON.parse(dataNode.textContent || '{}'); } catch (e) { payload = {}; }
    var albums = Array.isArray(payload) ? [{ id: 'all-photos', title: 'Gallery', photos: payload }] : (payload.albums || []);
    if (!albums.length) { albumsNode.innerHTML = '<p class="gal-empty">No albums available yet.</p>'; return; }
    photos = albums.reduce(function (all, album) { return all.concat(album.photos || []); }, []);
    state = loadLocalFallback();

    function renderAlbum(album) {
      photos = album.photos || [];
      grid.innerHTML = '';
      titleNode.textContent = album.title;
      albumsNode.hidden = true;
      albumView.hidden = false;
      var frag = document.createDocumentFragment();
      photos.forEach(function (p, i) {
        var card = document.createElement('figure');
        card.className = 'gal-card motion-item';
        card.setAttribute('data-searchable', [p.id, (p.tags || []).join(' '), album.title].join(' '));
        card.setAttribute('data-hashtags', (p.tags || []).join(','));
        card.style.setProperty('--m-d', (0.04 + Math.min(i, 12) * 0.035).toFixed(3) + 's');
        var media = document.createElement('button');
        media.type = 'button'; media.className = 'gal-card__media'; media.setAttribute('aria-label', 'Zoom');
        var img = document.createElement('img'); img.src = p.src; img.alt = '';
        img.loading = i < 6 ? 'eager' : 'lazy'; img.decoding = 'async';
        media.appendChild(img);
        media.addEventListener('click', function () { openLightbox(i, true); });
        card.appendChild(media);
        if (Array.isArray(p.tags) && p.tags.length) {
          var tags = document.createElement('figcaption');
          tags.className = 'gal-card__tags';
          tags.textContent = p.tags.map(function (tag) { return '#' + tag; }).join(' ');
          card.appendChild(tags);
        }
        card.appendChild(buildControls(p.id)); frag.appendChild(card);
        requestAnimationFrame(function () { card.classList.add('is-shown'); });
      });
      grid.appendChild(frag);
      if (window.history && window.history.replaceState) {
        var u = new URL(window.location.href); u.searchParams.set('album', album.id); u.searchParams.delete('foto');
        window.history.replaceState(null, '', u.pathname + u.search);
      }
    }

    albums.forEach(function (album) {
      var card = document.createElement('button');
      card.type = 'button'; card.className = 'gal-album motion-item';
      var cover = document.createElement('img'); cover.src = album.photos[0] ? album.photos[0].src : ''; cover.alt = ''; cover.loading = 'lazy';
      var meta = document.createElement('span'); meta.className = 'gal-album__meta';
      var name = document.createElement('strong'); name.textContent = album.title;
      var count = document.createElement('small'); count.textContent = String((album.photos || []).length) + ' photos';
      meta.appendChild(name); meta.appendChild(count); card.appendChild(cover); card.appendChild(meta);
      card.addEventListener('click', function () { renderAlbum(album); });
      albumsNode.appendChild(card);
      requestAnimationFrame(function () { card.classList.add('is-shown'); });
    });

    if (backBtn) backBtn.addEventListener('click', function () {
      albumView.hidden = true; albumsNode.hidden = false; grid.innerHTML = '';
      photos = albums.reduce(function (all, album) { return all.concat(album.photos || []); }, []);
      if (window.history && window.history.replaceState) {
        var u = new URL(window.location.href); u.searchParams.delete('album'); u.searchParams.delete('foto');
        window.history.replaceState(null, '', u.pathname + u.search);
      }
    });

    lb = document.getElementById('gal-lightbox');
    lbImg = document.getElementById('gal-lb-img');
    lbFoot = document.getElementById('gal-lb-foot');
    if (lb) {
      var btnClose = lb.querySelector('[data-gal-close]');
      var btnPrev = lb.querySelector('[data-gal-prev]');
      var btnNext = lb.querySelector('[data-gal-next]');
      if (btnClose) btnClose.addEventListener('click', closeLightbox);
      if (btnPrev) btnPrev.addEventListener('click', function (e) { e.stopPropagation(); openLightbox(activeIdx - 1, true); });
      if (btnNext) btnNext.addEventListener('click', function (e) { e.stopPropagation(); openLightbox(activeIdx + 1, true); });
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    }
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.gal-share-wrap')) closeAllSharePops(); });
    document.addEventListener('keydown', function (e) {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeIdx - 1, true);
      if (e.key === 'ArrowRight') openLightbox(activeIdx + 1, true);
    });

    var targets = photos.map(function (p) { return p.id; }).join(',');
    api('api/gallery?targets=' + encodeURIComponent(targets) + '&visitorId=' + encodeURIComponent(VID))
      .then(function (data) {
        if (data && data.hearts) state.hearts = data.hearts;
        if (data && data.ratings) state.ratings = data.ratings;
        photos.forEach(function (p) { syncAll(p.id); }); saveLocalFallback();
      }).catch(function () {});

    var params = new URLSearchParams(window.location.search);
    var targetAlbum = params.get('album');
    if (targetAlbum) {
      var chosen = albums.find(function (album) { return album.id === targetAlbum; });
      if (chosen) renderAlbum(chosen);
    }
    var targetFoto = params.get('foto');
    if (targetFoto) {
      var idx = photos.findIndex(function (p) { return p.id === targetFoto; });
      if (idx !== -1) openLightbox(idx, false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
