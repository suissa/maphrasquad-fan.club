/**
 * maphrasquad — live-views.js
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
 *
 * Long polling: os numeros da pagina inicial sao refrescados a cada 1 minuto,
 * rodando em segundo plano (a aba oculta pausa o trafego, ao voltar a aba
 * o refresh acontece na hora). A cada ciclo o inicio da lista de instancias
 * gira, para nao concentrar o trafego em uma so instancia.
 */
(function () {
  'use strict';

  var CACHE_KEY = 'maphra-live-views-v1';
  var INSTANCES_KEY = 'maphra-live-instances-v1';
  var TTL = 10 * 60 * 1000;
  var SERVER_TTL = 24 * 60 * 60 * 1000;
  var INSTANCES_TTL = 24 * 60 * 60 * 1000;
  var HARDCODE_INSTANCES = ['https://yt.chocolatemoo53.com'];
  var CONCURRENCY = 5;
  var POLL_MS = 60 * 1000;
  var FAIL_LIMIT = 2;
  var FAIL_COOLDOWN = 5 * 60 * 1000;

  var failures = {};
  var instCursor = 0;
  var pollTimer = null;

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
        // gira o inicio da lista a cada chamada para espalhar o trafego
        var inst = insts[(instCursor + i) % insts.length];
        i++;
        return withTimeout(
          fetch(inst + '/api/v1/videos/' + id).then(function (r) {
            if (!r.ok) throw new Error('http ' + r.status);
            return r.json();
          }).then(function (j) {
            if (!j || typeof j.viewCount !== 'number') throw new Error('payload invalido');
            return {
              views: j.viewCount,
              published: typeof j.published === 'number' ? j.published * 1000 : null,
              source: 'invidious',
              precision: 'reported'
            };
          }),
          9000
        ).catch(function () { return attempt(); });
      }
      instCursor = (instCursor + 1) % Math.max(insts.length, 1);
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
        return { views: n, published: null, source: 'jina_reader', precision: 'approximate' };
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

  /* ids que entram no long polling: os numeros da pagina inicial (soma dos
     covers) e o video da propria pagina de cover. As reacoes de cada cover
     nao entram, para nao gerar centenas de requisicoes por minuto. */
  function collectPollIds() {
    var ids = [];
    var seen = {};
    function add(id) {
      if (!id || seen[id]) return;
      seen[id] = true;
      ids.push(id);
    }
    document.querySelectorAll('[data-live-sum]').forEach(function (el) {
      (el.getAttribute('data-live-sum') || '').split(',').forEach(function (id) { add(id.trim()); });
    });
    document.querySelectorAll('[data-yt-id][data-poll]').forEach(function (el) { add(el.getAttribute('data-yt-id')); });
    return ids;
  }

  function applyStat(id, stat, cache) {
    var observedAt = stat.observedAt || new Date().toISOString();
    cache[id] = {
      views: stat.views,
      published: stat.published || null,
      t: stat.server ? Date.parse(observedAt) : now(),
      source: stat.source || 'browser_fallback',
      precision: stat.precision || 'reported',
      observedAt: observedAt,
      server: !!stat.server
    };
    window.MaphraLive = window.MaphraLive || {};
    window.MaphraLive[id] = stat.views;
    document.querySelectorAll('[data-yt-id="' + id + '"]').forEach(function (el) {
      if (el.hasAttribute('data-views')) {
        el.setAttribute('data-views', stat.views);
        el.setAttribute('data-live', '1');
        el.setAttribute('data-view-source', cache[id].source);
        el.setAttribute('data-view-observed-at', observedAt);
        el.setAttribute('data-view-precision', cache[id].precision);
      }
    });
    document.dispatchEvent(new CustomEvent('maphra:liveviews', {
      detail: {
        id: id, views: stat.views, source: cache[id].source,
        observedAt: observedAt, precision: cache[id].precision
      }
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

  function noteFailure(id) {
    var f = failures[id] || { count: 0, at: 0 };
    f.count++;
    f.at = now();
    failures[id] = f;
  }
  function noteSuccess(id) {
    delete failures[id];
  }
  function shouldSkip(id) {
    var f = failures[id];
    if (!f || f.count < FAIL_LIMIT) return false;
    return now() - f.at < FAIL_COOLDOWN;
  }

  function reformat() {
    if (window.MaphraUI && typeof window.MaphraUI.applyI18n === 'function') {
      window.MaphraUI.applyI18n();
    }
  }

  function fetchIds(ids, cache) {
    return runPool(ids, function (id) {
      return viaInvidious(id).then(function (stat) {
        applyStat(id, stat, cache);
        noteSuccess(id);
      }).catch(function () {
        noteFailure(id);
      });
    }, CONCURRENCY);
  }

  function fetchPersisted(ids) {
    var batches = [];
    for (var i = 0; i < ids.length; i += 80) batches.push(ids.slice(i, i + 80));
    return Promise.all(batches.map(function (batch) {
      return fetch('/api/reaction-views?ids=' + encodeURIComponent(batch.join(',')), {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      }).then(function (response) {
        if (!response.ok) throw new Error('HTTP_' + response.status);
        return response.json();
      }).then(function (payload) {
        return Array.isArray(payload.metrics) ? payload.metrics : [];
      });
    })).then(function (groups) {
      return [].concat.apply([], groups);
    });
  }

  function boot() {
    var ids = collectIds();
    if (!ids.length) return;

    var cache = readCache();
    fetchPersisted(ids).then(function (metrics) {
      metrics.forEach(function (metric) {
        var observed = metric.observedAt ? Date.parse(metric.observedAt) : 0;
        var cacheUntil = metric.cacheUntil ? Date.parse(metric.cacheUntil) : 0;
        if ((metric.status === 'success' || metric.status === 'error') && typeof metric.views === 'number' &&
            observed > 0 && cacheUntil > now()) {
          applyStat(metric.videoId, {
            views: metric.views,
            source: metric.source,
            precision: metric.precision,
            observedAt: metric.observedAt,
            server: true
          }, cache);
        }
      });
    }).catch(function () {
      // O cache local e os provedores de fallback continuam disponiveis.
    }).then(function () {
      var fresh = {};
      var stale = [];
      ids.forEach(function (id) {
        var entry = cache[id];
        var ttl = entry && entry.server ? SERVER_TTL : TTL;
        if (entry && typeof entry.views === 'number' && now() - entry.t < ttl) fresh[id] = entry;
        else stale.push(id);
      });

      Object.keys(fresh).forEach(function (id) {
        var entry = fresh[id];
        document.querySelectorAll('[data-yt-id="' + id + '"]').forEach(function (el) {
          if (el.hasAttribute('data-views')) {
            el.setAttribute('data-views', entry.views);
            el.setAttribute('data-live', '1');
            if (entry.source) el.setAttribute('data-view-source', entry.source);
            if (entry.observedAt) el.setAttribute('data-view-observed-at', entry.observedAt);
            if (entry.precision) el.setAttribute('data-view-precision', entry.precision);
          }
        });
        window.MaphraLive = window.MaphraLive || {};
        window.MaphraLive[id] = entry.views;
        document.dispatchEvent(new CustomEvent('maphra:liveviews', {
          detail: { id: id, views: entry.views, source: entry.source, observedAt: entry.observedAt, precision: entry.precision }
        }));
      });
      applySums(fresh);

      var afterLoad = function () {
        writeCache(cache);
        applySums(cache);
        reformat();
        startPolling(cache);
      };

      if (!stale.length) { afterLoad(); return; }
      fetchIds(stale, cache).then(afterLoad);
    });
  }

  /* ---------- long polling: 1 minuto ---------- */

  var polling = false;

  function pollOnce(cache) {
    if (polling) return Promise.resolve();
    if (document.hidden) return Promise.resolve();
    var ids = collectPollIds().filter(function (id) { return !shouldSkip(id); });
    if (!ids.length) return Promise.resolve();
    polling = true;
    return fetchIds(ids, cache).then(function () {
      polling = false;
      writeCache(cache);
      applySums(cache);
      reformat();
    });
  }

  function startPolling(cache) {
    if (pollTimer) return;
    pollTimer = setInterval(function () { pollOnce(cache); }, POLL_MS);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) pollOnce(cache);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
