/* maphrasquad — app.js (i18n, reveal-on-scroll, count-up, inline embeds, filter) */
(function () {
  'use strict';

  var I18N = {
    pt: {
      'lang.name': 'Português',
      'nav.gallery': 'Galeria',
      'nav.forum': 'Fórum',
      'forum.title': 'Fórum',
      'forum.intro': 'Um espaço para conversar sobre músicas, reações, novidades e a comunidade.',
      'forum.loading': 'Carregando discussões…',
      'forum.filtersAria': 'Filtrar discussões',
      'forum.categoryAria': 'Categoria',
      'forum.allCategories': 'Todas as categorias',
      'forum.searchPlaceholder': 'Buscar discussões…',
      'forum.searchAria': 'Buscar discussões',
      'forum.sortAria': 'Ordenar discussões',
      'forum.sortNewest': 'Mais recentes',
      'forum.sortActive': 'Ativas',
      'forum.sortPopular': 'Populares',
      'forum.sortOldest': 'Mais antigas',
      'forum.searchButton': 'Buscar',
      'forum.topicsAria': 'Discussões',
      'forum.paginationAria': 'Paginação do fórum',
      'forum.previous': 'Anterior',
      'forum.pageLabel': 'Página',
      'forum.next': 'Próxima',
      'forum.createTitle': 'Iniciar discussão',
      'forum.categoryLabel': 'Categoria',
      'forum.selectCategory': 'Selecione',
      'forum.titleLabel': 'Título',
      'forum.messageLabel': 'Mensagem',
      'forum.publish': 'Publicar discussão',
      'forum.signIn': 'Entre na sua conta para publicar ou votar',
      'forum.retry': 'Tentar novamente',
      'nav.reactions': 'Reações',
      'nav.vision': 'Minha visão',
      'nav.visionShort': 'Visão',
      'nav.analysis': 'Análise',
      'nav.analysisVoice': 'Análise vocal',
      'nav.techAnalysis': 'Análises Técnicas',
      'nav.suggest': 'Sugestões',
      'nav.suggestVoice': 'Músicas para cover',
      'nav.searchPhSug': 'Buscar músicas...',
      'nav.searchPh': 'Buscar covers...',
      'nav.searchPhRx': 'Buscar reações...',
      'nav.searchPhTech': 'Buscar análises...',
      'nav.langAria': 'Alternar idioma',
      'nav.account': 'Conta',
      'theme.label': 'Tema',
      'font.label': 'Tipo',
      'theme.thrash': 'Thrash',
      'theme.goth': 'Gótico',
      'theme.cyberpunk': 'Cyberpunk',
      'theme.aria': 'Alternar tema',
      'hero.title': 'maphra<em>squad</em>-br',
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
      'watch.blurb': 'Cover vocal de <b>{song}</b> ({artist}), publicado no canal MAPHRA. Abaixo estão <b>as reações mais acessadas do YouTube</b> para este cover — do mais visto para o menos visto. Cada item é embutido e toca direto na página.',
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
      'vision.eyebrow': 'Manifesto',
      'vision.title': 'Minha visão',
      'vision.lead': 'Linkin Park sempre foi meu top 3 de bandas — junto de System of a Down e Korn. Mas hoje eu vejo a luz de alguém capaz de fazer algo parecido com o que o Linkin Park fez.',
      'vision.p1': 'Só que ela não precisa de dois vocalistas para fazer isso. Apenas ela.',
      'vision.p2': 'Ela já é a vocalista número 1 para mim, acima desse top 3 inteiro.',
      'vision.quote': 'Ela já é a <em>vocalista número 1</em> para mim — acima do meu top 3.',
      'vision.p3': 'E nunca, em todo esse tempo, eu tinha visto alguém cantar demonstrando tanta emoção.',
      'vision.top3.title': 'Meu top 3 de bandas',
      'vision.top3.lp': 'Duas vozes que moldaram o meu ouvido.',
      'vision.top3.soad': 'Caos calculado, groove e screaming.',
      'vision.top3.korn': 'Jonathan Davis — a voz que me fez procurar mais.',
      'vision.p4': 'Se você conhece outras vozes assim, eu gostaria muito de indicação.',
      'vision.ask.title': 'Me indique vocalistas assim',
      'vision.ask.body': 'Para mim, quem faz isso muito bem é o Jonathan Davis, do Korn. Mas o lugar dela no meu top 3 já está garantido — e ainda assim eu quero ouvir mais vozes assim. Se você tiver indicação, me manda.',
      'sug.eyebrow': 'Sugestões',
      'sug.title': 'Melhores músicas para ela fazer cover',
      'sug.lead': 'Uma curadoria de músicas que combinam com a voz da MAPHRA — do metalcore ao alt rock, com o vocal clean e o raspy no lugar certo, e faixas que ainda não foram cobertas.',
      'sug.stat.songs': 'Músicas',
      'sug.stat.artists': 'Artistas',
      'sug.stat.genres': 'Tags',
      'sug.listTitle': 'Curadoria',
      'sug.listSub': 'Músicas sugeridas para a MAPHRA cantar',
      'sug.pill': 'Por onde começar',
      'sug.whyLabel': 'Por que combina:',
      'sug.listen': 'Ouvir no YouTube',
      'sug.playAria': 'Tocar esta música',
      'analysis.eyebrow': 'Análise vocal',
      'analysis.title': 'Análise vocal',
      'analysis.lead': 'Professores de canto, cantores de ópera e vocal coaches destrincham as técnicas vocais da MAPHRA música por música — drive, fry, belting, mix, ressonância e controle em cada cover.',
      'analysis.stat.videos': 'Análises',
      'analysis.stat.songs': 'Músicas',
      'analysis.stat.views': 'Visualizações',
      'analysis.stat.top': 'Mais visto',
      'analysis.listTitle': 'Análises',
      'analysis.listSub': 'Análises vocais e técnicas agrupadas por música · mais vistos primeiro',
      'analysis.sort': 'Mais vistos primeiro',
      'analysis.item': 'Análise vocal',
      'analysis.playAria': 'Tocar esta análise',
      'analysis.coverLink': 'Ver cover e reações',
      'analysis.empty': 'Nenhuma análise encontrada para este filtro.',
      'tech.eyebrow': 'Análises Técnicas',
      'tech.title': 'Análises Técnicas',
      'tech.lead': 'O cantor de ópera profissional Peter Barber destrincha a técnica vocal da MAPHRA cover a cover — respiração, ressonância, drive e controle em cada performance.',
      'tech.listTitle': 'Análises Técnicas',
      'tech.listSub': 'Análises técnicas de técnica vocal · do mais visto para o menos visto',
      'tech.item': 'Análise técnica',
      'tech.empty': 'Nenhuma análise encontrada para este filtro.',
      'tech.playAria': 'Tocar esta análise técnica',
      'fav.label': 'Minha favorita',
      'fav.aria': 'Definir esta reação como a minha favorita',
      'footer.disclaimer': 'Site de fã não oficial. Todos os vídeos pertencem aos seus respectivos canais no YouTube.',
      'footer.collected': 'Dados coletados do YouTube em {date}',
      'footer.made': 'MAPHRA SQUAD BR',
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
      'nav.forum': 'Forum',
      'forum.title': 'Forum',
      'forum.intro': 'A place to discuss songs, reactions, updates and the community.',
      'forum.loading': 'Loading discussions…',
      'forum.filtersAria': 'Filter discussions',
      'forum.categoryAria': 'Category',
      'forum.allCategories': 'All categories',
      'forum.searchPlaceholder': 'Search discussions…',
      'forum.searchAria': 'Search discussions',
      'forum.sortAria': 'Sort discussions',
      'forum.sortNewest': 'Newest',
      'forum.sortActive': 'Active',
      'forum.sortPopular': 'Popular',
      'forum.sortOldest': 'Oldest',
      'forum.searchButton': 'Search',
      'forum.topicsAria': 'Discussions',
      'forum.paginationAria': 'Forum pagination',
      'forum.previous': 'Previous',
      'forum.pageLabel': 'Page',
      'forum.next': 'Next',
      'forum.createTitle': 'Start a discussion',
      'forum.categoryLabel': 'Category',
      'forum.selectCategory': 'Select',
      'forum.titleLabel': 'Title',
      'forum.messageLabel': 'Message',
      'forum.publish': 'Publish discussion',
      'forum.signIn': 'Sign in to post or vote',
      'forum.retry': 'Try again',
      'nav.reactions': 'Reactions',
      'nav.vision': 'My vision',
      'nav.visionShort': 'Vision',
      'nav.analysis': 'Analysis',
      'nav.analysisVoice': 'Vocal analysis',
      'nav.techAnalysis': 'Technical Analyses',
      'nav.suggest': 'Suggestions',
      'nav.suggestVoice': 'Songs to cover',
      'nav.searchPhSug': 'Search songs...',
      'nav.searchPh': 'Search covers...',
      'nav.searchPhRx': 'Search reactions...',
      'nav.searchPhTech': 'Search analyses...',
      'nav.langAria': 'Switch language',
      'nav.account': 'Account',
      'theme.label': 'Theme',
      'font.label': 'Font',
      'theme.thrash': 'Thrash',
      'theme.goth': 'Gothic',
      'theme.cyberpunk': 'Cyberpunk',
      'theme.aria': 'Switch theme',
      'hero.title': 'maphra<em>squad</em>-br',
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
      'watch.blurb': 'Vocal cover of <b>{song}</b> ({artist}), published on the MAPHRA channel. Below are <b>the most accessed reactions on YouTube</b> for this cover — most viewed first. Each item is embedded and plays right on the page.',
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
      'vision.eyebrow': 'Manifesto',
      'vision.title': 'My vision',
      'vision.lead': 'Linkin Park has always been my top 3 bands — together with System of a Down and Korn. But today I see the light of someone who can do something similar to what Linkin Park did.',
      'vision.p1': 'Except she does not need two vocalists to do that. Just her.',
      'vision.p2': 'She is already my number 1 vocalist, above that entire top 3.',
      'vision.quote': 'She is already my <em>number 1 vocalist</em> for me — above my top 3.',
      'vision.p3': 'And I never, in all that time, had seen anyone sing showing so much emotion.',
      'vision.top3.title': 'My top 3 bands',
      'vision.top3.lp': 'Two voices that shaped my ear.',
      'vision.top3.soad': 'Calculated chaos, groove and screaming.',
      'vision.top3.korn': 'Jonathan Davis — the voice that made me look for more.',
      'vision.p4': 'If you know other voices like that, I would really love a recommendation.',
      'vision.ask.title': 'Recommend vocalists like her to me',
      'vision.ask.body': 'For me, the one who does that really well is Jonathan Davis, from Korn. But her place in my top 3 is already guaranteed — and I still want to hear more voices like hers. If you have a recommendation, send it my way.',
      'sug.eyebrow': 'Suggestions',
      'sug.title': 'Best songs for her to cover',
      'sug.lead': 'A curation of songs that match MAPHRA’s voice — from metalcore to alt rock, with the clean vocal and the rasp in the right place, and tracks that have not been covered yet.',
      'sug.stat.songs': 'Songs',
      'sug.stat.artists': 'Artists',
      'sug.stat.genres': 'Tags',
      'sug.listTitle': 'Curation',
      'sug.listSub': 'Songs suggested for MAPHRA to cover',
      'sug.pill': 'Where to start',
      'sug.whyLabel': 'Why it fits:',
      'sug.listen': 'Listen on YouTube',
      'sug.playAria': 'Play this song',
      'analysis.eyebrow': 'Vocal analysis',
      'analysis.title': 'Vocal analysis',
      'analysis.lead': 'Voice teachers, opera singers and vocal coaches break down MAPHRA’s vocal techniques song by song — fry, false cord, belting, mix, resonance and control in every cover.',
      'analysis.stat.videos': 'Analyses',
      'analysis.stat.songs': 'Songs',
      'analysis.stat.views': 'Views',
      'analysis.stat.top': 'Most viewed',
      'analysis.listTitle': 'Analyses',
      'analysis.listSub': 'Vocal and technical analyses grouped by song · most viewed first',
      'analysis.sort': 'Most viewed first',
      'analysis.item': 'Vocal analysis',
      'analysis.playAria': 'Play this analysis',
      'analysis.coverLink': 'View cover & reactions',
      'analysis.empty': 'No analysis found for this filter.',
      'tech.eyebrow': 'Technical Analyses',
      'tech.title': 'Technical Analyses',
      'tech.lead': 'Professional opera singer Peter Barber breaks down MAPHRA’s vocal technique cover by cover — breath support, resonance, grit and control in every performance.',
      'tech.listTitle': 'Technical Analyses',
      'tech.listSub': 'Technical vocal breakdown videos · most viewed first',
      'tech.item': 'Technical analysis',
      'tech.empty': 'No analysis found for this filter.',
      'tech.playAria': 'Play this technical analysis',
      'fav.label': 'My favorite',
      'fav.aria': 'Set this reaction as my favorite',
      'footer.disclaimer': 'Unofficial fan site. All videos belong to their respective YouTube channels.',
      'footer.collected': 'Data collected from YouTube on {date}',
      'footer.made': 'MAPHRA SQUAD BR',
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
        if (el.dataset.ktDone === '1' && el.getAttribute('aria-label') === val) return;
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

    // link de conta: mostra o nome quando ha sessao
    var acc = document.querySelector('.account-link');
    if (acc) {
      var u = window.MaphraAuth && window.MaphraAuth.user;
      acc.textContent = u ? (u.name || u.email.split('@')[0]) : t('nav.account');
      acc.setAttribute('href', u ? (u.nick ? '/' + u.nick : 'perfil.html') : 'conta.html');
    }
  }

  function setLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('maphara-lang', lang); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  /* ---------- sessao (login do visitante) ---------- */
  function initAuth() {
    fetch('api/auth/me')
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data) return;
        window.MaphraAuth = { user: data.user || null, prefs: data.prefs || {} };
        applyI18n();
      })
      .catch(function () { /* sem API (hospedagem estatica): segue com o localStorage */ });
  }

  /* ---------- tema (thrash | gotico | cyberpunk) ---------- */
  var THEMES = ['thrash', 'goth', 'cyberpunk'];
  function normalizeTheme(theme) {
    if (theme === 'cyber') return 'cyberpunk';
    return THEMES.indexOf(theme) !== -1 ? theme : 'thrash';
  }
  function currentTheme() {
    return normalizeTheme(document.documentElement.getAttribute('data-theme'));
  }
  function setTheme(theme, opts) {
    var persist = !(opts && opts.persist === false);
    theme = normalizeTheme(theme);
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) { try { localStorage.setItem('maphra-theme', theme); } catch (e) {} }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'cyberpunk' ? '#0a0518' : (theme === 'goth' ? '#060606' : '#000000'));
    document.querySelectorAll('.theme-toggle button').forEach(function (b) {
      var on = b.getAttribute('data-theme-btn') === theme;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('title', on ? t('theme.aria') : '');
    });
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: theme } }));
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('maphra-theme'); } catch (e) {}
    setTheme(saved ? normalizeTheme(saved) : 'thrash');
    document.querySelectorAll('.theme-toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        var want = b.getAttribute('data-theme-btn');
        // no celular o controle mostra so o tema atual: o clique alterna entre os 3
        if (window.matchMedia && window.matchMedia('(max-width: 560px)').matches) {
          var idx = THEMES.indexOf(currentTheme());
          want = THEMES[(idx + 1) % THEMES.length];
        }
        setTheme(want);
      });
    });
  }

  /* ---------- tipografia dos titulos ---------- */
  function initFontPicker() {
    var picker = document.querySelector('.font-picker');
    if (!picker) return;
    var btn = picker.querySelector('[data-font-toggle]');
    var menu = picker.querySelector('[data-font-menu]');
    var options = Array.prototype.slice.call(picker.querySelectorAll('[data-font]'));
    if (!btn || !menu || !options.length) return;

    function defaultFontForTheme() {
      return currentTheme() === 'goth' ? 'Blackletter' : 'Brush King';
    }
    function applyFont(family) {
      if (family) {
        document.documentElement.style.setProperty('--font-title', '"' + family + '"');
      } else {
        document.documentElement.style.removeProperty('--font-title');
      }
      var activeFamily = family || defaultFontForTheme();
      options.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-font') === activeFamily);
      });
    }
    function openMenu(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      picker.classList.toggle('is-open', open);
    }
    var saved = null;
    try { saved = localStorage.getItem('maphra-title-font'); } catch (e) {}
    applyFont(saved || null);

    document.addEventListener('themechange', function () {
      var cur = null;
      try { cur = localStorage.getItem('maphra-title-font'); } catch (e) {}
      if (!cur) applyFont(null);
    });

    btn.addEventListener('click', function () { openMenu(menu.hidden); });
    options.forEach(function (b) {
      b.addEventListener('click', function () {
        var family = b.getAttribute('data-font');
        applyFont(family);
        try { localStorage.setItem('maphra-title-font', family); } catch (e) {}
        openMenu(false);
      });
    });
    document.addEventListener('click', function (e) {
      if (!picker.contains(e.target)) openMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') openMenu(false);
    });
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
    document.querySelectorAll('.rx__media, .sug__media').forEach(function (btn) {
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
      var groups = Array.prototype.slice.call(scope.querySelectorAll('[data-group]'));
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
        groups.forEach(function (g) {
          var any = Array.prototype.some.call(g.querySelectorAll('[data-searchable]'), function (el) {
            return el.style.display !== 'none';
          });
          g.style.display = any ? '' : 'none';
        });
        if (empty) empty.style.display = visible ? 'none' : '';
      });
    });
  }

  /* ---------- kinetic typography (letter-by-letter reveal) ---------- */
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var freezeTimeParam = (function () {
    try {
      var v = new URLSearchParams(window.location.search).get('t');
      return v !== null && !isNaN(parseFloat(v)) ? parseFloat(v) : null;
    } catch (e) { return null; }
  })();

  function splitKinetic(el, baseDelaySec) {
    if (!el) return;
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);
    if (prefersReducedMotion) return;

    var words = text.split(' ');
    var totalChars = text.replace(/\s+/g, '').length;
    var step = Math.min(0.028, Math.max(0.012, 0.68 / Math.max(totalChars, 1)));
    var base = typeof baseDelaySec === 'number' ? baseDelaySec : 0.08;
    var frag = document.createDocumentFragment();
    var idx = 0;

    words.forEach(function (word, wi) {
      var wordSpan = document.createElement('span');
      wordSpan.className = 'kt-word';
      wordSpan.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(function (ch) {
        var charSpan = document.createElement('span');
        charSpan.className = 'kt-char';
        charSpan.setAttribute('aria-hidden', 'true');
        charSpan.textContent = ch;
        var d = base + idx * step;
        charSpan.style.setProperty('--kt-d', d.toFixed(3) + 's');
        if (freezeTimeParam !== null) {
          charSpan.style.animationDelay = (d - freezeTimeParam).toFixed(3) + 's';
          charSpan.style.animationPlayState = 'paused';
        }
        wordSpan.appendChild(charSpan);
        idx++;
      });
      frag.appendChild(wordSpan);
      if (wi < words.length - 1) {
        var sp = document.createElement('span');
        sp.className = 'kt-space';
        sp.setAttribute('aria-hidden', 'true');
        sp.textContent = ' ';
        frag.appendChild(sp);
      }
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.ktDone = '1';
  }

  function applyFreezeHarness() {
    if (freezeTimeParam === null) return;
    var T = freezeTimeParam;
    document.querySelectorAll('.hero__logo img, .brand__logo img, .motion-item.is-shown').forEach(function (el) {
      var curDelay = parseFloat(getComputedStyle(el).animationDelay) || 0;
      el.style.animationDelay = (curDelay - T).toFixed(3) + 's';
      el.style.animationPlayState = 'paused';
    });
    window.__ready = true;
  }

  function initKineticTypography() {
    var heroSelectors = '.vision__title, .analysis__title, .sug-hero__title, .watch__title';
    var scrollSelectors = '.section__title .st-main, .count-hero__label > span, .sug__song';

    function runHeroSplits(delaySec) {
      document.querySelectorAll(heroSelectors).forEach(function (el) {
        splitKinetic(el, delaySec);
      });
      var carTitle = document.getElementById('carousel-title');
      if (carTitle && carTitle.textContent.trim()) {
        splitKinetic(carTitle, 0.24);
      }
    }

    function bindScrollSplits() {
      var els = Array.prototype.slice.call(document.querySelectorAll(scrollSelectors));
      if (!els.length) return;
      if (!('IntersectionObserver' in window) || prefersReducedMotion || freezeTimeParam !== null) {
        els.forEach(function (el) { splitKinetic(el, 0.12); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            splitKinetic(entry.target, 0.04);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      els.forEach(function (el) { io.observe(el); });
    }

    var startAfterFonts = function () {
      runHeroSplits(0.14);
      bindScrollSplits();
      applyFreezeHarness();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startAfterFonts);
    } else {
      startAfterFonts();
    }

    document.addEventListener('maphra:coverchange', function (e) {
      var carTitle = document.getElementById('carousel-title');
      if (!carTitle) return;
      if (e && e.detail && e.detail.title) carTitle.textContent = e.detail.title;
      splitKinetic(carTitle, 0.03);
    });

    document.addEventListener('langchange', function () {
      runHeroSplits(0.04);
      document.querySelectorAll(scrollSelectors).forEach(function (el) {
        if (el.dataset.ktDone) splitKinetic(el, 0.04);
      });
    });
  }

  /* ---------- staggered UI choreography (animation-principles) ---------- */
  function initMotionChoreography() {
    if (prefersReducedMotion) return;
    var groups = [
      { sel: '.hero__stats .stat, .analysis__stats .stat, .sug-hero__stats .stat', base: 0.34, step: 0.065, cap: 0.65, immediate: true },
      { sel: '.analysis__toc .analysis__toc-link', base: 0.44, step: 0.035, cap: 0.68, immediate: true },
      { sel: '.vision__bands .vision__band', base: 0.06, step: 0.075, cap: 0.45, immediate: false },
      { sel: '.sug-grid .sug', base: 0.04, step: 0.045, cap: 0.45, immediate: false },
      { sel: '.rx-grid .rx', base: 0.03, step: 0.038, cap: 0.42, immediate: false }
    ];

    groups.forEach(function (g) {
      var items = Array.prototype.slice.call(document.querySelectorAll(g.sel));
      if (!items.length) return;
      items.forEach(function (el, i) {
        el.classList.add('motion-item');
        var delay = g.base + Math.min((i % 9) * g.step, g.cap);
        el.style.setProperty('--m-d', delay.toFixed(3) + 's');
      });
      if (g.immediate || !('IntersectionObserver' in window) || freezeTimeParam !== null) {
        items.forEach(function (el) { el.classList.add('is-shown'); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 8% 0px' });
      items.forEach(function (el) { io.observe(el); });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    var saved = null;
    try { saved = localStorage.getItem('maphra-lang'); } catch (e) {}
    if (saved === 'pt' || saved === 'en') document.documentElement.setAttribute('lang', saved);

    applyI18n();
    initTheme();
    initFontPicker();
    initAuth();
    initReveal();
    initMotionChoreography();
    initKineticTypography();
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

  window.MaphraUI = { applyI18n: applyI18n, setTheme: setTheme, setLang: setLang };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
