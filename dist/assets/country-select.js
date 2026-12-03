/**
 * maphrasquad-br — select de pais com busca enquanto digita.
 *
 * O nome do pais aparece no idioma de origem (data/countries.json, gerado
 * por scripts/countries.mjs). A busca casa nome nativo, portugues, ingles e codigo ISO.
 *
 * Uso: var sel = MaphraCountry.create(el, { value: 'BR', onChange: fn });
 */
(function () {
  'use strict';

  var COUNTRIES = null;
  var inflight = null;

  function norm(s) {
    var t = String(s == null ? '' : s).toLowerCase();
    var out = '';
    for (var i = 0; i < t.length; i += 1) {
      var ch = t.charAt(i);
      var code = ch.charCodeAt(0);
      if (code >= 97 && code <= 122) { out += ch; }
      else if (code >= 224 && code <= 255) { out += String.fromCharCode(code - 32); }
      else if (ch === ' ') { out += ' '; }
    }
    return out;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function load() {
    if (COUNTRIES) return Promise.resolve(COUNTRIES);
    if (inflight) return inflight;
    inflight = fetch('/api/countries', { headers: { Accept: 'application/json' } })
      .then(function (res) { return res.json(); })
      .then(function (d) {
        COUNTRIES = (d && d.countries) || [];
        return COUNTRIES;
      })
      .catch(function () { COUNTRIES = []; return COUNTRIES; });
    return inflight;
  }

  function filter(list, term) {
    var q = norm(term).trim();
    if (!q) return list.slice(0, 60);
    var hits = [];
    var i, c, n, p, e;
    for (i = 0; i < list.length; i += 1) {
      c = list[i];
      n = norm(c.name);
      p = norm(c.pt);
      e = norm(c.en);
      if (n.indexOf(q) === 0 || p.indexOf(q) === 0 || e.indexOf(q) === 0) {
        hits.push(c);
      } else if (n.indexOf(q) >= 0 || p.indexOf(q) >= 0 || e.indexOf(q) >= 0 || String(c.code).toLowerCase() === q) {
        hits.push(c);
      }
    }
    return hits.slice(0, 60);
  }

  function create(host, opts) {
    opts = opts || {};
    var value = opts.value || '';
    var onChange = opts.onChange || function () {};
    var all = [];
    var open = false;
    var cursor = -1;

    host.className = (host.className + ' cselect').trim();
    host.innerHTML =
      '<div class="cselect__field">' +
      '<span class="cselect__flag"></span>' +
      '<input class="cselect__input" type="text" autocomplete="off" spellcheck="false"' +
        ' placeholder="Digite o nome do país" />' +
      '</div>' +
      '<div class="cselect__list" hidden></div>';

    var input = host.querySelector('.cselect__input');
    var list = host.querySelector('.cselect__list');
    var flag = host.querySelector('.cselect__flag');

    function countryByCode(code) {
      for (var i = 0; i < all.length; i += 1) if (all[i].code === code) return all[i];
      return null;
    }

    function paintField() {
      var c = countryByCode(value);
      if (c) {
        flag.textContent = c.flag;
        input.value = c.name;
        host.setAttribute('data-value', c.code);
      } else {
        flag.textContent = '';
        host.setAttribute('data-value', '');
      }
    }

    function renderList(term) {
      var hits = filter(all, term);
      if (!hits.length) {
        list.innerHTML = '<div class="cselect__none">Nenhum pais encontrado</div>';
        return;
      }
      list.innerHTML = hits.map(function (c) {
        return '<button type="button" class="cselect__opt' + (c.code === value ? ' is-on' : '') + '" data-code="' + esc(c.code) + '">' +
          '<span class="cselect__emoji">' + c.flag + '</span>' +
          '<span class="cselect__names"><span class="cselect__name">' + esc(c.name) + '</span>' +
          '<span class="cselect__pt">' + esc(c.pt) + '</span></span></button>';
      }).join('');
      cursor = -1;
    }

    function openList() {
      open = true;
      list.hidden = false;
      host.classList.add('is-open');
      renderList(input.value);
    }

    function closeList() {
      open = false;
      list.hidden = true;
      host.classList.remove('is-open');
    }

    input.addEventListener('focus', function () { openList(); });
    input.addEventListener('input', function () {
      value = '';
      host.setAttribute('data-value', '');
      flag.textContent = '';
      if (!open) openList(); else renderList(input.value);
    });

    input.addEventListener('keydown', function (ev) {
      var opts = list.querySelectorAll('.cselect__opt');
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        cursor = Math.min(cursor + 1, opts.length - 1);
        if (opts[cursor]) opts[cursor].classList.add('is-cursor');
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        cursor = Math.max(cursor - 1, 0);
        if (opts[cursor]) opts[cursor].classList.add('is-cursor');
      } else if (ev.key === 'Enter') {
        var pick = opts[cursor >= 0 ? cursor : 0];
        if (pick) { ev.preventDefault(); pick.click(); }
      } else if (ev.key === 'Escape') {
        closeList();
        paintField();
      }
    });

    host.addEventListener('click', function (ev) {
      var opt = ev.target.closest ? ev.target.closest('.cselect__opt') : null;
      if (!opt) return;
      value = opt.getAttribute('data-code');
      paintField();
      closeList();
      onChange(value);
    });

    document.addEventListener('click', function (ev) {
      if (!host.contains(ev.target)) closeList();
    });

    load().then(function () {
      all = COUNTRIES;
      paintField();
      if (opts.onReady) opts.onReady(all);
    });

    return {
      get value() { return value; },
      set: function (v) { value = String(v || '').toUpperCase(); paintField(); },
      focus: function () { input.focus(); }
    };
  }

  window.MaphraCountry = { create: create, load: load };
})();