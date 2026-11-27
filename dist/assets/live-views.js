/**
 * maphrasquad-br — live-views.js
 *
 * O site e 100% estatico (hospedado em object storage), entao o JSON gerado no
 * build congela o numero de visualizacoes. Aqui as views sao buscadas direto do
 * YouTube no navegador, sem chave de API:
 *
 *   1) instancias Invidious (lista publica em api.invidious.io, filtrada por
 *      api=true e cors=true) -> /api/v1/videos/{id} devolve viewCount + published
 *   2) fallback r.jina.ai -> markdown da pagina /watch?v={id} (regex de views)
 *
 * Cache em localStorage (10 min) + cache de instancias (24h) para nao martelar
 * as instancias. Ao atualizar, dispara o evento 'maphra:liveviews' para o
 * carousel e re-aplica o i18n (app.js) para reformatar os numeros.
 */
(function () {
  'use strict';

  var CACHE_KEY = 'maphra-live-views-v1';
  var INSTANCES_KEY = 'maphra-live-instances-v1';
  var TTL = 10 * 60 * 1000;
  var INSTANCES_TTL = 24 * 60 * 60 * 1000;
  var HARDCODE_INSTANCES = ['https://yt.chocolatemoo53.com'];
  var CONCURRENCY = 5;

  function now() { return Date.now(); }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      return obj && obj.v ? obj.v : {};
    } catch (e) { return {}; }
  }

  function writeCache(v) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ v: v, t: now() })); } catch (e) {}
  }

  function getInstances() {
    return new Promise(function (resolve) {
      var cached = null;
      try {
        var raw = localStorage.getItem(INSTANCES_KEY);
        var o = raw ? JSON.parse(raw) : null;
        if (o && o.list && o.list.length && now() - o.t < INSTANCES_TTL) cached = o.list;
      } catch (e) {}
      if (cached) { resolve(cached); return; }

      fetch('https://api.invidious.io/instances.json')
        .then(function (r) { return r.json(); })
        .then(function (list) {
          var urls = (list || []).filter(function (row) {
            var m = row[1];
            return m && m.type === 'https' && m.api && m.cors;
          }).map(function (row) {
            return row[1].uri.replace(/\/$/, '');
          });
          HARDCODE_INSTANCES.forEach(function (h) {
            if (urls.indexOf(h) === -1) urls.unshift(h);
          });
          if (!urls.length) urls = HARDCODE_INSTANCES.slice();
          try { localStorage.setItem(INSTANCES_KEY, JSON.stringify({ list: urls, t: now() })); } catch (e) {}
          resolve(urls);
        })
        .catch(function () { resolve(HARDCODE_INSTANCES.slice()); });
    });
  }

  function withTimeout(promise, ms) {
    if (typeof AbortController === 'undefined') return promise;
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms);
    return promise.then(
      function (v) { clearTimeout(timer); return v; },
      function (e) { clearTimeout(timer); throw e; }
    );
  }

  function viaInvidious(id) {
    return getInstances().then(function (insts) {
      var i = 0;
      function attempt() {
        if (i >= insts.length) return viaJina(id);
        var inst = insts[i++];
        return withTimeout(
          fetch(inst + '/api/v1/videos/' + id).then(function (r) {
            if (!r.ok) throw new Error('http ' + r.status);
            return r.json();
          }).then(function (j) {
            if (!j || typeof j.viewCount !== 'number') throw new Error('payload invalido');
            return {
              views: j.viewCount,
              published: typeof j.published === 'number' ? j.published * 1000 : null,
              source: 'invidious'
            };
          }),
          9000
        ).catch(function () { return attempt(); });
      }
      return attempt();
    });
  }

  function viaJina(id) {
    return withTimeout(
      fetch('https://r.jina.ai/https://www.youtube.com/watch?v=' + id).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.text();
      }).then(function (txt) {
        var m = txt.match(/([\d,]+)\s+views/);
        if (!m) throw new Error('sem views');
        var n = Number(String(m[1]).replace(/,/g, ''));
        if (!n) throw new Error('views invalidas');
        return { views: n, published: null, source: 'jina' };
      }),
      20000
    );
  }

  function runPool(ids, worker, limit) {
    var queue = ids.slice();
    var active = 0;
    return new Promise(function (resolve) {
      function next() {
        if (!queue.length) { if (!active) resolve(); return; }
        var id = queue.shift();
        active++;
        Promise.resolve(worker(id)).catch(function () {}).then(function () {
          active--;
          next();
        });
      }
      for (var k = 0; k < limit; k++) next();
    });
  }

  function fmtExact(v) {
    var lang = document.documentElement.getAttribute('lang') === 'en' ? 'en-US' : 'pt-BR';
    return Number(v || 0).toLocaleString(lang);
  }

  function collectIds() {
    var ids = [];
    var seen = {};
    function add(id) {
      if (!id || seen[id]) return;
      seen[id] = true;
      ids.push(id);
    }
    document.querySelectorAll('[data-yt-id]').forEach(function (el) { add(el.getAttribute('data-yt-id')); });
    document.querySelectorAll('[data-live-sum]').forEach(function (el) {
      (el.getAttribute('data-live-sum') || '').split(',').forEach(function (id) { add(id.trim()); });
    });
    return ids;
  }

  function applyStat(id, stat, cache) {
    cache[id] = { views: stat.views, published: stat.published, t: now() };
    window.MaphraLive = window.MaphraLive || {};
    window.MaphraLive[id] = stat.views;
    document.querySelectorAll('[data-yt-id="' + id + '"]').forEach(function (el) {
      if (el.hasAttribute('data-views')) {
        el.setAttribute('data-views', stat.views);
        el.setAttribute('data-live', '1');
      }
    });
    document.dispatchEvent(new CustomEvent('maphra:liveviews', {
      detail: { id: id, views: stat.views }
    }));
  }

  function applySums(cache) {
    document.querySelectorAll('[data-live-sum]').forEach(function (el) {
      var ids = (el.getAttribute('data-live-sum') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var total = 0;
      var all = true;
      ids.forEach(function (id) {
        var e = cache[id];
        if (e && typeof e.views === 'number') total += e.views;
        else all = false;
      });
      if (all && ids.length) {
        el.textContent = fmtExact(total);
        el.setAttribute('data-live', '1');
      }
    });
  }

  function boot() {
    var ids = collectIds();
    if (!ids.length) return;

    var cache = readCache();
    var fresh = {};
    var stale = [];
    ids.forEach(function (id) {
      var e = cache[id];
      if (e && typeof e.views === 'number' && now() - e.t < TTL) fresh[id] = e;
      else stale.push(id);
    });

    // mostra o cache na hora
    Object.keys(fresh).forEach(function (id) {
      document.querySelectorAll('[data-yt-id="' + id + '"]').forEach(function (el) {
        if (el.hasAttribute('data-views')) {
          el.setAttribute('data-views', fresh[id].views);
          el.setAttribute('data-live', '1');
        }
      });
      window.MaphraLive = window.MaphraLive || {};
      window.MaphraLive[id] = fresh[id].views;
      document.dispatchEvent(new CustomEvent('maphra:liveviews', { detail: { id: id, views: fresh[id].views } }));
    });
    applySums(fresh);

    if (!stale.length) { reformat(); return; }

    runPool(stale, function (id) {
      return viaInvidious(id).then(function (stat) {
        applyStat(id, stat, cache);
      });
    }, CONCURRENCY).then(function () {
      writeCache(cache);
      applySums(cache);
      reformat();
    });
  }

  function reformat() {
    if (window.MaphraUI && typeof window.MaphraUI.applyI18n === 'function') {
      window.MaphraUI.applyI18n();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
