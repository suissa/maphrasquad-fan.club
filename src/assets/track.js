/**
 * maphrasquad — rastreamento das interacoes do site (SQLite)
 *
 * Tudo que o visitante faz no site vira um evento gravado no banco:
 * visita de pagina, busca, play de reacao, abertura no YouTube, voto de
 * favorita, troca de tema e troca de idioma.
 *
 * Fonte da verdade: API Node + SQLite (POST /api/track, data/interactions.db).
 * Sem servidor (hospedagem estatica) o evento fica na fila do localStorage e
 * e reenviado assim que a API voltar. Nada trava o site se a API nao existir.
 */
(function () {
  'use strict';

  var VID_KEY = 'maphra-visitor';
  var QUEUE_KEY = 'maphra-queue';
  var TRACK_URL = 'api/track';
  var PREFS_URL = 'api/prefs';

  var syncing = false;   // true enquanto uma preferencia do servidor esta sendo aplicada
  var recent = {};       // dedupe por tipo+alvo

  function uuid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    } catch (e) { /* segue pro fallback */ }
    return 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function visitorId() {
    var id = null;
    try { id = localStorage.getItem(VID_KEY); } catch (e) {}
    if (!id) {
      id = uuid();
      try { localStorage.setItem(VID_KEY, id); } catch (e) {}
    }
    return id;
  }

  var VID = visitorId();

  function readQueue() {
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; }
  }
  function writeQueue(q) {
    try {
      if (!q.length) localStorage.removeItem(QUEUE_KEY);
      else localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-200)));
    } catch (e) {}
  }

  function send(evt) {
    var opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evt),
      keepalive: true
    };
    return fetch(TRACK_URL, opts).then(function (res) {
      if (!res.ok) throw new Error('api ' + res.status);
      // em hospedagem estatica a resposta pode ser o index.html (fallback):
      // so considero gravado quando a API responde JSON com ok:true
      return res.json().then(function (data) {
        if (!data || !data.ok) throw new Error('resposta invalida');
        flush();
        return true;
      });
    }).catch(function () {
      // sem API (hospedagem estatica): guarda e tenta depois
      var q = readQueue();
      q.push(evt);
      writeQueue(q);
      return false;
    });
  }

  function flush() {
    var q = readQueue();
    if (!q.length) return;
    writeQueue([]);
    q.forEach(function (evt) { send(evt); });
  }

  function track(type, target, meta) {
    var key = type + '|' + (target || '');
    var now = Date.now();
    if (recent[key] && now - recent[key] < 2000) return;
    recent[key] = now;
    send({
      visitorId: VID,
      type: type,
      page: location.pathname || '/',
      target: target || null,
      meta: meta || null,
      ts: now
    });
  }

  function savePrefs(patch) {
    try {
      fetch(PREFS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId: VID, prefs: patch }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  /** Aplica as preferencias guardadas no servidor (fonte da verdade com API). */
  function loadPrefs() {
    try {
      fetch(PREFS_URL + '?visitorId=' + encodeURIComponent(VID))
        .then(function (r) { if (!r.ok) throw new Error('api'); return r.json(); })
        .then(function (data) { if (!data || typeof data.prefs !== 'object') throw new Error('resposta invalida'); return data; })
        .then(function (data) {
          var p = (data && data.prefs) || {};
          if (!p.theme && !p.lang) return;
          syncing = true;
          try {
            if (p.theme && window.MaphraUI && window.MaphraUI.setTheme) window.MaphraUI.setTheme(p.theme, { persist: false });
            if (p.lang && window.MaphraUI && window.MaphraUI.setLang) window.MaphraUI.setLang(p.lang);
          } finally {
            setTimeout(function () { syncing = false; }, 0);
          }
        })
        .catch(function () {});
    } catch (e) {}
  }

  function pageMeta() {
    return {
      path: location.pathname,
      title: document.title,
      theme: document.documentElement.getAttribute('data-theme') || 'gothic',
      lang: document.documentElement.lang || 'pt',
      referrer: document.referrer ? (new URL(document.referrer)).hostname : null,
      utm_source: new URLSearchParams(location.search).get('utm_source'),
      utm_medium: new URLSearchParams(location.search).get('utm_medium'),
      utm_campaign: new URLSearchParams(location.search).get('utm_campaign')
    };
  }

  function videoIdFrom(src) {
    var m = String(src || '').match(/embed\/([^?&]+)/);
    return m ? m[1] : null;
  }

  function boot() {
    // visita
    track('pageview', location.pathname, pageMeta());

    // busca (debounce, ignora 1 letra)
    var searchTimer = null;
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el || el.tagName !== 'INPUT' || !el.hasAttribute('data-filter-for')) return;
      var term = (el.value || '').trim();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        if (term.length >= 2) track('search', term, { scope: el.getAttribute('data-filter-for'), path: location.pathname });
      }, 700);
    });

    // cliques: play do embed, abrir no YouTube, voto de favorita
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var media = t.closest('.rx__media, .sug__media, .analysis__media');
      if (media) {
        track('play', videoIdFrom(media.getAttribute('data-embed')), { kind: media.className, path: location.pathname });
      }
      var link = t.closest('a[href]');
      if (link) {
        try {
          var destination = new URL(link.href, location.href);
          if (destination.origin !== location.origin) {
            var host = destination.hostname.toLowerCase().replace(/^www[.]/, '');
            var safeTarget = destination.origin + destination.pathname;
            track('outbound_click', safeTarget, {
              destinationHost: host,
              platform: /youtube|youtu[.]be/.test(host) ? 'youtube' :
                /instagram/.test(host) ? 'instagram' :
                /tiktok/.test(host) ? 'tiktok' : 'other',
              sourcePath: location.pathname,
              utm_source: new URLSearchParams(location.search).get('utm_source')
            });
          }
        } catch (ignore) {}
      }
      var youtubeLink = t.closest('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
      if (youtubeLink) {
        var m = (youtubeLink.getAttribute('href') || '').match(/[?&]v=([^&]+)/);
        track('open_youtube', m ? m[1] : null, { path: location.pathname });
      }
      var fav = t.closest('#fav-btn');
      if (fav) track('favorite', fav.getAttribute('data-cover-id'), { path: location.pathname });
    }, true);

    // tema
    document.addEventListener('themechange', function (e) {
      var theme = (e.detail && e.detail.theme) || document.documentElement.getAttribute('data-theme');
      if (syncing) return;
      track('theme', theme, pageMeta());
      savePrefs({ theme: theme });
    });

    // idioma
    document.addEventListener('langchange', function (e) {
      var lang = (e.detail && e.detail.lang) || document.documentElement.lang;
      if (syncing) return;
      track('lang', lang, pageMeta());
      savePrefs({ lang: lang });
    });

    // cover em foco no carousel
    document.addEventListener('maphra:coverchange', function (e) {
      var d = e.detail || {};
      track('cover', d.id || null, { title: d.title || null, path: location.pathname });
    });

    // reenvia a fila e busca as preferencias do servidor
    flush();
    loadPrefs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.MaphraTrack = { track: track, visitorId: function () { return VID; } };
})();
