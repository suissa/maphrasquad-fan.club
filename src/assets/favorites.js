/**
 * MAPHRA REACTIONS — "Minha favorita"
 *
 * Fonte da verdade: API SQLite (/api/favorites) quando o servidor Node esta no ar.
 * Espelho local: localStorage (sempre escrito, e a fonte quando a API nao responde,
 * tipo em hospedagem estatica). Mesma semantica nos dois caminhos:
 *   - clicar soma 1 voto no video
 *   - clicar em outro video tira 1 voto do favorito anterior (nunca fica negativo)
 */
(function () {
  'use strict';
  var KEY = 'maphra-favorites';
  var btn = document.getElementById('fav-btn');
  if (!btn) return;

  var videoId = btn.getAttribute('data-video');
  var countEl = btn.querySelector('.fav__count');
  var stateEl = btn.querySelector('.fav__state');
  var state = { favoriteId: null, votes: {} };

  function blank() { return { favoriteId: null, votes: {} }; }

  function readLocal() {
    try {
      var raw = localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.votes ? parsed : blank();
    } catch (e) { return blank(); }
  }
  function writeLocal(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }

  function api(method, body) {
    var opts = { method: method, headers: { 'Content-Type': 'application/json' } };
    if (body) opts.body = JSON.stringify(body);
    return fetch('api/favorites', opts).then(function (res) {
      if (!res.ok) throw new Error('api ' + res.status);
      return res.json();
    });
  }

  function t(key, fallback) {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    var dict = {
      pt: { on: 'favorita agora', off: 'cliques', toastsOn: 'Agora esta e a sua favorita.', toastsOff: 'Voto移' },
      en: { on: 'your favorite now', off: 'clicks', toastsOn: 'This is now your favorite.', toastsOff: 'Vote moved.' }
    };
    dict.pt.toastsOff = 'Voto transferido.';
    return (dict[lang] && dict[lang][key]) || fallback;
  }

  function render() {
    var clicks = state.votes[videoId] || 0;
    var isFav = state.favoriteId === videoId;
    btn.classList.toggle('is-active', isFav);
    btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
    if (countEl) countEl.textContent = clicks;
    if (stateEl) stateEl.textContent = isFav ? t('on', 'favorita agora') : (clicks + ' ' + t('off', 'cliques'));
  }

  function load() {
    return api('GET')
      .then(function (data) {
        state = data && data.votes ? data : blank();
        writeLocal(state);
      })
      .catch(function () {
        state = readLocal();
      })
      .then(render);
  }

  btn.addEventListener('click', function () {
    btn.classList.add('is-loading');
    api('POST', { videoId: videoId })
      .then(function (data) {
        state = data && data.votes ? data : blank();
      })
      .catch(function () {
        state = readLocal();
        var current = state.favoriteId;
        if (current && current !== videoId) {
          var left = Math.max(0, (state.votes[current] || 0) - 1);
          if (left === 0) delete state.votes[current];
          else state.votes[current] = left;
        }
        state.votes[videoId] = (state.votes[videoId] || 0) + 1;
        state.favoriteId = videoId;
      })
      .then(function () {
        writeLocal(state);
        render();
        btn.classList.remove('is-loading');
        btn.classList.add('just-voted');
        setTimeout(function () { btn.classList.remove('just-voted'); }, 700);
      });
  });

  document.addEventListener('langchange', render);
  load();
})();
