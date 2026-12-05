/**
 * maphrasquad — comunidade do fã-clube (coracoes + comentarios)
 *
 * Fonte da verdade: API Node + SQLite (/api/community, /api/comments, /api/hearts).
 * Identidade: quem tem conta usa o nome da conta; sem conta, um apelido local
 * guardado no navegador (localStorage).
 *
 * O front sempre mostra algo: se a API nao responder, os contadores ficam em 0
 * e o formulario avisa que o servidor nao esta no ar.
 */
(function () {
  'use strict';

  var API = 'api/community';
  var NICK_KEY = 'maphra-nickname';
  var VISITOR_KEY = 'maphra-visitor';

  var DICT = {
    pt: {
      heart: 'corações', heartOne: 'coração', heartMine: 'meu coração', comments: 'Comentários',
      favorite: 'favoritos', favoriteOne: 'favorito', favoriteMine: 'salvo por você', save: 'Salvar',
      placeholder: 'Deixe seu recado para a galera…', nickname: 'Seu apelido',
      send: 'Enviar', sending: 'Enviando…', empty: 'Nenhum recado ainda. Seja o primeiro!',
      needNick: 'Escolhe um apelido para publicar.', rate: 'Devagar, fã! Você já mandou muitos recados.',
      filtered: 'Esse recado não passou no filtro.', failed: 'Não deu para enviar agora.',
      offline: 'Servidor fora do ar: seu recado não foi salvo.',
      justNow: 'agora', min: 'min', hour: 'h', day: 'd',
      login: 'entrar', ratingNone: 'Sem avaliações', ratingOne: 'avaliação', ratingMany: 'avaliações', ratingFailed: 'Não foi possível avaliar.'
    },
    en: {
      heart: 'hearts', heartOne: 'heart', heartMine: 'your heart', comments: 'comments',
      favorite: 'favorites', favoriteOne: 'favorite', favoriteMine: 'saved by you', save: 'Save',
      placeholder: 'Leave your message for the squad...', nickname: 'Your nickname',
      send: 'Send', sending: 'Sending...', empty: 'No messages yet. Be the first!',
      needNick: 'Pick a nickname to post.', rate: 'Slow down, fan! You have posted a lot already.',
      filtered: 'That message did not pass the filter.', failed: 'Could not send right now.',
      offline: 'Server offline: your message was not saved.',
      justNow: 'now', min: 'min', hour: 'h', day: 'd',
      login: 'log in', ratingNone: 'No ratings', ratingOne: 'rating', ratingMany: 'ratings', ratingFailed: 'Could not submit rating.'
    }
  };

  function lang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt';
  }
  function tr(key) {
    var d = DICT[lang()];
    return d[key] || DICT.pt[key] || key;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function readLocal(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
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

  function nickname() {
    return readLocal(NICK_KEY) || '';
  }

  function api(path, opts) {
    var o = opts || {};
    var init = { method: o.method || 'GET', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin' };
    if (o.body) init.body = JSON.stringify(o.body);
    return fetch(path, init).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = {}; }
        if (!res.ok) {
          var err = new Error(data.error || ('HTTP ' + res.status));
          err.code = data.code || String(res.status);
          err.payload = data;
          throw err;
        }
        return data;
      });
    });
  }

  function ago(iso) {
    if (!iso) return '';
    var then = new Date(iso).getTime();
    if (isNaN(then)) return '';
    var s = Math.floor((Date.now() - then) / 1000);
    if (s < 60) return tr('justNow');
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' ' + tr('min');
    var h = Math.floor(m / 60);
    if (h < 24) return h + ' ' + tr('hour');
    var d = Math.floor(h / 24);
    return d + ' ' + tr('day');
  }

  /* ---------- icones ---------- */
  function heartSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 5.6 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z');
    svg.appendChild(path);
    return svg;
  }

  function heartLabel(mine, count) {
    if (mine) return tr('heartMine');
    return Number(count || 0) === 1 ? tr('heartOne') : tr('heart');
  }

  function starSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M12 3.4l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.8l6.1-.9z');
    svg.appendChild(path);
    return svg;
  }

  function favoriteLabel(mine, count) {
    if (mine) return tr('favoriteMine');
    return Number(count || 0) === 1 ? tr('favoriteOne') : tr('favorite');
  }

  /* ---------- painel de comentarios ---------- */
  function commentNode(c) {
    var box = el('article', 'community__comment');
    var head = el('div', 'community__comment-head');
    var who = el('span', 'community__author', c.author);
    var when = el('span', 'community__when', ago(c.created_at));
    head.appendChild(who);
    head.appendChild(when);
    box.appendChild(head);
    box.appendChild(el('p', 'community__body', c.body));
    return box;
  }

  function buildForm(scope, target, onPosted) {
    var form = el('form', 'community__form');
    var nick = el('input', 'community__nick');
    nick.type = 'text';
    nick.maxLength = 24;
    nick.placeholder = tr('nickname');
    nick.value = nickname();
    nick.setAttribute('aria-label', tr('nickname'));
    nick.addEventListener('input', function () { writeLocal(NICK_KEY, nick.value.trim()); });

    var text = el('textarea', 'community__text');
    text.maxLength = 600;
    text.rows = 3;
    text.placeholder = tr('placeholder');
    text.setAttribute('aria-label', tr('placeholder'));

    var foot = el('div', 'community__foot');
    var btn = el('button', 'community__send', tr('send'));
    btn.type = 'submit';
    var err = el('p', 'community__error');
    foot.appendChild(btn);
    foot.appendChild(err);

    form.appendChild(nick);
    form.appendChild(text);
    form.appendChild(foot);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      err.textContent = '';
      var author = nick.value.trim();
      var body = text.value.trim();
      if (!author) { err.textContent = tr('needNick'); nick.focus(); return; }
      if (!body) { err.textContent = tr('needNick'); return; }
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = tr('sending');
      api('api/comments', {
        method: 'POST',
        body: { scope: scope, target: target, author: author, body: body, visitorId: VID }
      }).then(function (d) {
        btn.disabled = false;
        btn.textContent = old;
        text.value = '';
        writeLocal(NICK_KEY, author);
        if (onPosted && d.comment) onPosted(d.comment);
      }).catch(function (e) {
        btn.disabled = false;
        btn.textContent = old;
        var code = e && e.code ? String(e.code) : '';
        if (code === '429') err.textContent = tr('rate');
        else if (code === '400') err.textContent = e.message || tr('filtered');
        else if (code === '404') err.textContent = tr('offline');
        else err.textContent = tr('failed');
      });
    });

    return form;
  }

  /* ---------- bloco da musica ---------- */
  function renderBlock(block) {
    var scope = block.getAttribute('data-scope') || 'song';
    var target = block.getAttribute('data-target') || '';
    block.innerHTML = '';

    var head = el('div', 'community__head');
    var heart = el('button', 'heart');
    heart.type = 'button';
    heart.setAttribute('data-heart', '');
    heart.setAttribute('data-scope', scope);
    heart.setAttribute('data-target', target);
    heart.appendChild(el('span', 'heart__icon'));
    heart.firstChild.appendChild(heartSvg());
    var hCount = el('span', 'heart__count', '0');
    hCount.setAttribute('data-heart-count', '');
    heart.appendChild(hCount);
    var hLabel = el('span', 'heart__label', tr('heart'));
    hLabel.setAttribute('data-heart-label', '');
    heart.appendChild(hLabel);
    head.appendChild(heart);

    var favorite = null;
    if (scope === 'song' || scope === 'reaction') {
      favorite = el('button', 'heart heart--favorite');
      favorite.type = 'button';
      favorite.setAttribute('data-favorite', '');
      favorite.setAttribute('data-scope', scope);
      favorite.setAttribute('data-target', target);
      favorite.setAttribute('aria-label', tr('save'));
      favorite.appendChild(el('span', 'heart__icon'));
      favorite.firstChild.appendChild(starSvg());
      var fCount = el('span', 'heart__count', '0');
      fCount.setAttribute('data-favorite-count', '');
      favorite.appendChild(fCount);
      var fLabel = el('span', 'heart__label', tr('favorite'));
      fLabel.setAttribute('data-favorite-label', '');
      favorite.appendChild(fLabel);
      head.appendChild(favorite);
    }

    var title = el('h3', 'community__title', tr('comments'));
    var count = el('span', 'community__count', '0');
    title.appendChild(count);
    head.appendChild(title);
    block.appendChild(head);

    var list = el('div', 'community__list');
    block.appendChild(list);

    var form = buildForm(scope, target, function (c) {
      list.insertBefore(commentNode(c), list.firstChild);
      count.textContent = String(Number(count.textContent || 0) + 1);
    });
    block.appendChild(form);

    api(API + '?scope=' + encodeURIComponent(scope) + '&target=' + encodeURIComponent(target) + '&visitorId=' + encodeURIComponent(VID))
      .then(function (d) {
        if (d.hearts) {
          hCount.textContent = String(d.hearts.count || 0);
          heart.classList.toggle('is-mine', Boolean(d.hearts.mine));
          hLabel.textContent = heartLabel(d.hearts.mine, d.hearts.count);
        }
        if (favorite && d.favorites) {
          var fCountEl = favorite.querySelector('[data-favorite-count]');
          var fLabelEl = favorite.querySelector('[data-favorite-label]');
          if (fCountEl) fCountEl.textContent = String(d.favorites.count || 0);
          favorite.classList.toggle('is-mine', Boolean(d.favorites.mine));
          if (fLabelEl) fLabelEl.textContent = favoriteLabel(d.favorites.mine, d.favorites.count);
        }
        if (d.comments) {
          count.textContent = String(d.comments.count || 0);
          list.innerHTML = '';
          if (!d.comments.items || !d.comments.items.length) {
            list.appendChild(el('p', 'community__empty', tr('empty')));
          } else {
            d.comments.items.forEach(function (c) { list.appendChild(commentNode(c)); });
          }
        }
      })
      .catch(function () {
        list.innerHTML = '';
        list.appendChild(el('p', 'community__empty', tr('offline')));
      });
  }

  /* ---------- botoes nas reacoes ---------- */
  function renderReactionButtons() {
    var buttons = document.querySelectorAll('[data-heart][data-target]');
    if (!buttons.length) return;

    var scope = buttons[0].getAttribute('data-scope') || 'reaction';
    var ids = [];
    buttons.forEach(function (b) {
      var t = b.getAttribute('data-target');
      if (t && ids.indexOf(t) === -1) ids.push(t);
    });

    // uma request traz os contadores de todos os alvos
    api(API + '?scope=' + encodeURIComponent(scope) + '&targets=' + encodeURIComponent(ids.join(',')) + '&visitorId=' + encodeURIComponent(VID))
      .then(function (d) {
        var counts = d.counts || { hearts: {}, comments: {} };
        buttons.forEach(function (b) {
          var t = b.getAttribute('data-target');
          var c = b.querySelector('[data-heart-count]');
          if (c) c.textContent = String((counts.hearts || {})[t] || 0);
          var cc = document.querySelector('[data-cmt-count][data-target="' + t + '"]');
          if (cc) cc.textContent = String((counts.comments || {})[t] || 0);
        });
        document.querySelectorAll('[data-reaction-rating]').forEach(function (control) {
          var target = control.getAttribute('data-target');
          paintRating(control, (counts.ratings || {})[target] || { avg: 0, count: 0, mine: 0 });
        });
      })
      .catch(function () { /* contadores ficam em 0 */ });
  }

  function paintRating(control, summary) {
    var avg = Number(summary.avg || 0), count = Number(summary.count || 0), mine = Number(summary.mine || 0);
    var label = control.querySelector('[data-rating-summary]');
    if (label) label.textContent = count ? avg.toFixed(2).replace('.', ',') + ' · ' + count + ' ' + (count === 1 ? tr('ratingOne') : tr('ratingMany')) : tr('ratingNone');
    control.querySelectorAll('[data-rating-value]').forEach(function (star) {
      var value = Number(star.getAttribute('data-rating-value'));
      star.classList.toggle('is-active', value <= mine);
      star.classList.toggle('is-average', !mine && value <= Math.round(avg));
      star.setAttribute('aria-pressed', value === mine ? 'true' : 'false');
    });
  }
  function wireRating(control) {
    if (control.getAttribute('data-wired')) return;
    control.setAttribute('data-wired', '1');
    control.querySelectorAll('[data-rating-value]').forEach(function (star) {
      star.addEventListener('click', function () {
        var target = control.getAttribute('data-target'), rating = Number(star.getAttribute('data-rating-value'));
        star.disabled = true;
        api('api/ratings', { method: 'POST', body: { scope: 'reaction', target: target, rating: rating, visitorId: VID } })
          .then(function (data) {
            paintRating(control, data.rating || {});
            var section = document.querySelector('[data-creator-ranking]');
            if (section) loadCreatorRanking(section);
          }).catch(function () {
            var label = control.querySelector('[data-rating-summary]');
            if (label) label.textContent = tr('ratingFailed');
          }).finally(function () { star.disabled = false; });
      });
    });
  }
  function loadCreatorRanking(section) {
    var key = section.getAttribute('data-song-key'), list = section.querySelector('[data-ranking-list]');
    if (!key || !list) return;
    api('api/reaction-rankings?song=' + encodeURIComponent(key)).then(function (data) {
      list.innerHTML = '';
      var items = data.rankings || [];
      if (!items.length) { list.appendChild(el('p', 'creator-ranking__empty', 'Ainda não há avaliações para formar este ranking.')); return; }
      items.forEach(function (creator) {
        var row = el('article', 'creator-ranking__item');
        row.appendChild(el('span', 'creator-ranking__position', String(creator.position).padStart(2, '0')));
        var identity = el('div', 'creator-ranking__identity');
        if (creator.avatar) { var avatar = el('img', 'creator-ranking__avatar'); avatar.src = creator.avatar; avatar.alt = ''; avatar.loading = 'lazy'; identity.appendChild(avatar); }
        identity.appendChild(el('b', 'creator-ranking__name', creator.channel));
        identity.appendChild(el('span', 'creator-ranking__meta', creator.reactionCount + ' reações · ' + creator.ratingCount + ' avaliações'));
        row.appendChild(identity);
        row.appendChild(el('strong', 'creator-ranking__score', creator.avg.toFixed(2).replace('.', ',') + ' / 5'));
        list.appendChild(row);
      });
    }).catch(function () { list.innerHTML = ''; list.appendChild(el('p', 'creator-ranking__empty', 'Não foi possível carregar o ranking.')); });
  }

  function wireHeart(btn) {
    if (btn.getAttribute('data-wired')) return;
    btn.setAttribute('data-wired', '1');
    btn.addEventListener('click', function () {
      var scope = btn.getAttribute('data-scope') || 'reaction';
      var target = btn.getAttribute('data-target');
      var countEl = btn.querySelector('[data-heart-count]');
      var label = btn.querySelector('[data-heart-label]');
      var mine = btn.classList.contains('is-mine');
      btn.classList.toggle('is-mine', !mine);
      if (countEl) countEl.textContent = String(Math.max(0, Number(countEl.textContent || 0) + (mine ? -1 : 1)));
      if (label) label.textContent = heartLabel(!mine, countEl ? Number(countEl.textContent || 0) : 0);
      api('api/hearts', {
        method: 'POST',
        body: { scope: scope, target: target, visitorId: VID, on: !mine }
      }).then(function (d) {
        if (d.hearts) {
          if (countEl) countEl.textContent = String(d.hearts.count || 0);
          btn.classList.toggle('is-mine', Boolean(d.hearts.mine));
          if (label) label.textContent = heartLabel(d.hearts.mine, d.hearts.count);
        }
      }).catch(function () {
        btn.classList.toggle('is-mine', mine);
        if (countEl) countEl.textContent = String(Math.max(0, Number(countEl.textContent || 0) + (mine ? 1 : -1)));
        if (label) label.textContent = mine ? tr('heartMine') : tr('heart');
      });
    });
  }

  function wireFavorite(btn) {
    if (btn.getAttribute('data-wired')) return;
    btn.setAttribute('data-wired', '1');
    btn.addEventListener('click', function () {
      var scope = btn.getAttribute('data-scope') || 'song';
      var target = btn.getAttribute('data-target');
      var countEl = btn.querySelector('[data-favorite-count]');
      var label = btn.querySelector('[data-favorite-label]');
      var mine = btn.classList.contains('is-mine');
      btn.classList.toggle('is-mine', !mine);
      if (countEl) countEl.textContent = String(Math.max(0, Number(countEl.textContent || 0) + (mine ? -1 : 1)));
      if (label) label.textContent = favoriteLabel(!mine, countEl ? Number(countEl.textContent || 0) : 0);
      api('api/community/favorites', {
        method: 'POST',
        body: { scope: scope, target: target, visitorId: VID, on: !mine }
      }).then(function (d) {
        if (!d.favorites) return;
        if (countEl) countEl.textContent = String(d.favorites.count || 0);
        btn.classList.toggle('is-mine', Boolean(d.favorites.mine));
        if (label) label.textContent = favoriteLabel(d.favorites.mine, d.favorites.count);
      }).catch(function () {
        btn.classList.toggle('is-mine', mine);
        if (countEl) countEl.textContent = String(Math.max(0, Number(countEl.textContent || 0) + (mine ? 1 : -1)));
        if (label) label.textContent = favoriteLabel(mine, countEl ? Number(countEl.textContent || 0) : 0);
      });
    });
  }

  function openReactionPanel(btn) {
    var scope = btn.getAttribute('data-scope') || 'reaction';
    var target = btn.getAttribute('data-target');
    var article = btn.closest ? btn.closest('article') : null;
    if (!article) return;

    var panel = article.querySelector('[data-panel]');
    if (panel) {
      panel.classList.toggle('is-open');
      return;
    }
    panel = el('div', 'community__panel');
    panel.setAttribute('data-panel', '');
    var list = el('div', 'community__list');
    panel.appendChild(list);
    panel.appendChild(buildForm(scope, target, function (c) {
      list.insertBefore(commentNode(c), list.firstChild);
      var cc = document.querySelector('[data-cmt-count][data-target="' + target + '"]');
      if (cc) cc.textContent = String(Number(cc.textContent || 0) + 1);
    }));
    article.appendChild(panel);
    panel.classList.add('is-open');
    list.appendChild(el('p', 'community__empty', tr('sending')));

    api(API + '?scope=' + encodeURIComponent(scope) + '&target=' + encodeURIComponent(target) + '&visitorId=' + encodeURIComponent(VID))
      .then(function (d) {
        list.innerHTML = '';
        var items = (d.comments && d.comments.items) || [];
        if (!items.length) list.appendChild(el('p', 'community__empty', tr('empty')));
        else items.forEach(function (c) { list.appendChild(commentNode(c)); });
      })
      .catch(function () {
        list.innerHTML = '';
        list.appendChild(el('p', 'community__empty', tr('offline')));
      });
  }

  /* ---------- boot ---------- */
  function init() {
    document.querySelectorAll('[data-community]').forEach(function (block) {
      renderBlock(block);
    });

    document.querySelectorAll('[data-heart][data-target]').forEach(function (b) {
      wireHeart(b);
    });

    document.querySelectorAll('[data-favorite][data-target]').forEach(function (b) {
      wireFavorite(b);
    });

    document.querySelectorAll('[data-comments-toggle]').forEach(function (b) {
      if (b.getAttribute('data-wired')) return;
      b.setAttribute('data-wired', '1');
      b.addEventListener('click', function () { openReactionPanel(b); });
    });

    renderReactionButtons();
    document.querySelectorAll('[data-reaction-rating]').forEach(wireRating);
    document.querySelectorAll('[data-creator-ranking]').forEach(loadCreatorRanking);

    document.addEventListener('langchange', function () {
      document.querySelectorAll('[data-community]').forEach(function (block) { renderBlock(block); });
      document.querySelectorAll('[data-heart-label]').forEach(function (l) {
        l.textContent = l.closest('.heart') && l.closest('.heart').classList.contains('is-mine') ? tr('heartMine') : tr('heart');
      });
      document.querySelectorAll('.community__title').forEach(function (t) {
        var c = t.querySelector('.community__count');
        t.firstChild.nodeValue = tr('comments') + ' ';
        if (c) t.appendChild(c);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
