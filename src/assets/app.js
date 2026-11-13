/* MAPHRA REACTIONS — app.js (i18n, reveal-on-scroll, count-up, inline embeds, filter) */
(function () {
  'use strict';

  var I18N = {
    pt: {
      'lang.name': 'Português',
      'nav.gallery': 'Galeria',
      'nav.reactions': 'Reações',
      'nav.searchPh': 'Buscar covers...',
      'nav.searchPhRx': 'Buscar reações...',
      'nav.langAria': 'Alternar idioma',
      'hero.title': 'Maphra <em>Reactions</em>',
      'hero.sub': 'As reações mais acessadas do YouTube — {n} vídeos dos covers vocais da MAPHRA.',
      'hero.stat.covers': 'Covers',
      'hero.stat.views': 'Visualizações',
      'hero.stat.reactions': 'Reações',
      'gallery.title': 'Os Sete Covers',
      'gallery.sub': 'Clique em um cover para ver todas as reações',
      'card.cta': '{n} reações',
      'watch.breadcrumb': 'Galeria',
      'watch.views': 'visualizações',
      'watch.published': 'Publicado em',
      'watch.duration': 'Duração',
      'watch.blurb': 'Cover vocal de <b>{song}</b> ({artist}), publicado no canal MAPHRA. Abaixo estão <b>todas as reações da internet</b> encontradas no YouTube para este cover — do mais visto para o menos visto. Cada item é embutido e toca direto na página.',
      'watch.openYt': 'Abrir no YouTube',
      'count.label': 'Reações',
      'count.sub': 'Encontradas no YouTube · do mais visto para o menos visto',
      'rx.sort': 'Mais vistos primeiro',
      'rx.rank': 'Reação',
      'rx.empty': 'Nenhuma reação encontrada para este filtro.',
      'rx.playAria': 'Tocar esta reação',
      'carousel.prev': 'Anterior',
      'carousel.next': 'Próximo',
      'carousel.hint': 'Role o mouse ou deslize para o lado',
      'fav.label': 'Minha favorita',
      'fav.aria': 'Definir esta reação como a minha favorita',
      'footer.disclaimer': 'Site de fã não oficial. Todos os vídeos pertencem aos seus respectivos canais no YouTube.',
      'footer.collected': 'Dados coletados do YouTube em {date}',
      'footer.made': 'MAPHRA REACTIONS',
      'time.now': 'agora',
      'time.min': 'há {n} min',
      'time.hour': 'há {n} h',
      'time.day': 'há {n} dia',
      'time.days': 'há {n} dias',
      'time.month': 'há {n} mês',
      'time.months': 'há {n} meses',
      'time.year': 'há {n} ano',
      'time.years': 'há {n} anos'
    },
    en: {
      'lang.name': 'English',
      'nav.gallery': 'Gallery',
      'nav.reactions': 'Reactions',
      'nav.searchPh': 'Search covers...',
      'nav.searchPhRx': 'Search reactions...',
      'nav.langAria': 'Switch language',
      'hero.title': 'Maphra <em>Reactions</em>',
      'hero.sub': 'The most accessed reactions on YouTube — {n} videos from MAPHRA’s vocal covers.',
      'hero.stat.covers': 'Covers',
      'hero.stat.views': 'Views',
      'hero.stat.reactions': 'Reactions',
      'gallery.title': 'The Seven Covers',
      'gallery.sub': 'Click a cover to see every reaction',
      'card.cta': '{n} reactions',
      'watch.breadcrumb': 'Gallery',
      'watch.views': 'views',
      'watch.published': 'Published',
      'watch.duration': 'Duration',
      'watch.blurb': 'Vocal cover of <b>{song}</b> ({artist}), published on the MAPHRA channel. Below are <b>every reaction on the internet</b> found on YouTube for this cover — most viewed first. Each item is embedded and plays right on the page.',
      'watch.openYt': 'Open on YouTube',
      'count.label': 'Reactions',
      'count.sub': 'Found on YouTube · most viewed first',
      'rx.sort': 'Most viewed first',
      'rx.rank': 'Reaction',
      'rx.empty': 'No reaction found for this filter.',
      'rx.playAria': 'Play this reaction',
      'carousel.prev': 'Previous',
      'carousel.next': 'Next',
      'carousel.hint': 'Scroll the wheel or swipe sideways',
      'fav.label': 'My favorite',
      'fav.aria': 'Set this reaction as my favorite',
      'footer.disclaimer': 'Unofficial fan site. All videos belong to their respective YouTube channels.',
      'footer.collected': 'Data collected from YouTube on {date}',
      'footer.made': 'MAPHRA REACTIONS',
      'time.now': 'just now',
      'time.min': '{n} min ago',
      'time.hour': '{n} h ago',
      'time.day': '{n} day ago',
      'time.days': '{n} days ago',
      'time.month': '{n} month ago',
      'time.months': '{n} months ago',
      'time.year': '{n} year ago',
      'time.years': '{n} years ago'
    }
  };

  var MONTHS_PT = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var lang = currentLang();
    var s = (I18N[lang] && I18N[lang][key]) || (I18N.pt[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(vars[k]);
      });
    }
    return s;
  }

  function currentLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt';
  }

  function num(v) { return Number(v || 0); }

  function compactViews(v, lang) {
    v = num(v);
    if (lang === 'en') {
      if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0', '') + 'B';
      if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '') + 'M';
      if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '') + 'K';
      return String(v);
    }
    if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0', '').replace('.', ',') + ' bi';
    if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' mi';
    if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '').replace('.', ',') + ' mil';
    return String(v);
  }

  function exactViews(v, lang) {
    v = num(v);
    return v.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR');
  }

  function timeAgo(iso, lang) {
    if (!iso) return '';
    var then = new Date(iso).getTime();
    if (isNaN(then)) return '';
    var diff = Math.floor((Date.now() - then) / 1000);
    if (diff < 60) return t('time.now');
    var m = Math.floor(diff / 60);
    if (m < 60) return t('time.min', { n: m });
    var h = Math.floor(m / 60);
    if (h < 24) return t('time.hour', { n: h });
    var d = Math.floor(h / 24);
    if (d === 1) return t('time.day', { n: d });
    if (d < 30) return t('time.days', { n: d });
    var mo = Math.floor(d / 30);
    if (mo === 1) return t('time.month', { n: mo });
    if (mo < 12) return t('time.months', { n: mo });
    var y = Math.floor(mo / 12);
    if (y === 1) return t('time.year', { n: y });
    return t('time.years', { n: y });
  }

  function fullDate(iso, lang) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    if (lang === 'en') {
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    return d.getDate() + ' de ' + MONTHS_PT[d.getMonth()] + ' de ' + d.getFullYear();
  }

  function duration(sec) {
    sec = num(sec);
    if (!sec) return '';
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function parseVars(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  /* ---------- i18n application ---------- */
  function applyI18n() {
    var lang = currentLang();
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var vars = parseVars(el.getAttribute('data-i18n-vars'));
      var val = t(key, vars);
      if (el.getAttribute('data-i18n-html') === '1') {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    // numbers + relative time
    document.querySelectorAll('[data-views]').forEach(function (el) {
      var v = num(el.getAttribute('data-views'));
      var mode = el.getAttribute('data-views-mode') || 'compact';
      var text;
      if (mode === 'exact') text = exactViews(v, lang);
      else if (mode === 'compact') text = compactViews(v, lang);
      else text = v;
      var unit = el.getAttribute('data-views-unit');
      var unitTxt = unit ? t(unit) : '';
      el.textContent = unitTxt ? text + ' ' + unitTxt : text;
    });

    document.querySelectorAll('[data-ago]').forEach(function (el) {
      el.textContent = timeAgo(el.getAttribute('data-ago'), lang);
    });

    document.querySelectorAll('[data-date]').forEach(function (el) {
      el.textContent = fullDate(el.getAttribute('data-date'), lang);
    });

    document.querySelectorAll('[data-count-template]').forEach(function (el) {
      var key = el.getAttribute('data-count-template');
      var n = num(el.getAttribute('data-count'));
      el.textContent = t(key, { n: n });
    });

    var docKey = document.body.getAttribute('data-doc-title');
    if (docKey) document.title = t(docKey, { title: document.body.getAttribute('data-doc-title-arg') || '' });

    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
  }

  function setLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('maphara-lang', lang); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal, .fade-up'));
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.03, rootMargin: '0px 0px 10% 0px' });
    items.forEach(function (el, i) {
      if (!el.style.getPropertyValue('--d')) {
        var stagger = Math.min(i % 8, 7) * 0.07;
        el.style.setProperty('--d', stagger.toFixed(2) + 's');
      }
      io.observe(el);
    });
  }

  /* ---------- count-up ---------- */
  function initCounters() {
    var nums = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    if (!nums.length) return;
    var run = function (el) {
      var target = num(el.getAttribute('data-count-to'));
      var suffix = el.getAttribute('data-count-suffix') || '';
      var dur = 1500;
      var start = null;
      function frame(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var v = Math.round(target * eased);
        el.textContent = suffix ? v + suffix : exactViews(v, currentLang());
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = suffix ? target + suffix : exactViews(target, currentLang());
      }
      requestAnimationFrame(frame);
    };
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- inline embeds ---------- */
  function initEmbeds() {
    document.querySelectorAll('.rx__media').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-embed');
        if (!src) return;
        var frame = document.createElement('div');
        frame.className = 'rx__frame';
        var ifr = document.createElement('iframe');
        ifr.src = src + '&autoplay=1';
        ifr.title = btn.getAttribute('aria-label') || 'reaction';
        ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        ifr.allowFullscreen = true;
        frame.appendChild(ifr);
        btn.innerHTML = '';
        btn.appendChild(frame);
      });
    });
  }

  /* ---------- filters ---------- */
  function initFilters() {
    document.querySelectorAll('[data-filter-for]').forEach(function (input) {
      var scope = document.getElementById(input.getAttribute('data-filter-for'));
      if (!scope) return;
      var items = Array.prototype.slice.call(scope.querySelectorAll('[data-searchable]'));
      var empty = document.querySelector('[data-empty-for="' + scope.id + '"]');
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        var visible = 0;
        items.forEach(function (it) {
          var hay = (it.getAttribute('data-searchable') || '').toLowerCase();
          var ok = !q || hay.indexOf(q) !== -1;
          it.style.display = ok ? '' : 'none';
          if (ok) visible++;
        });
        if (empty) empty.style.display = visible ? 'none' : '';
      });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    var saved = null;
    try { saved = localStorage.getItem('maphra-lang'); } catch (e) {}
    if (saved === 'pt' || saved === 'en') document.documentElement.setAttribute('lang', saved);

    applyI18n();
    initReveal();
    initCounters();
    initEmbeds();
    initFilters();

    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // thumbnails fallback (maxres -> mqdefault)
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackUsed) return;
        img.dataset.fallbackUsed = '1';
        img.src = img.getAttribute('data-fallback');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
