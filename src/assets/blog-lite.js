(function () {
  'use strict';
  /*
   * Interacoes do artigo do blog na pagina gerada (/blog/<slug>/).
   *
   * O conteudo do artigo ja vem no HTML (SEO, leitura sem JS). Este script so
   * cuida do que depende do servidor:
   *   GET  /api/community?scope=blog&target=<slug>   -> curtidas, nota, comentarios
   *   POST /api/hearts    { scope:'blog', target, visitorId, on }
   *   POST /api/ratings   { scope:'blog', target, visitorId, rating }
   *   POST /api/comments  { scope:'blog', target, body, visitorId }
   *
   * Mesmo contrato do front antigo (src/assets/blog.js): visitante anonimo em
   * localStorage `maphra-visitor`, texto de interface em PT-BR.
   */
  var root = document.querySelector('[data-blog-article]');
  if (!root) return;

  var slug = root.getAttribute('data-blog-article') || '';
  var visitor = '';
  try {
    visitor = localStorage.getItem('maphra-visitor') || '';
    if (!visitor) {
      visitor = 'blog-' + (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
      localStorage.setItem('maphra-visitor', visitor);
    }
  } catch (e) {
    visitor = 'blog-anonymous';
  }

  function api(path, opts) {
    return fetch(path, Object.assign({ credentials: 'same-origin', headers: { 'Content-Type': 'application/json' } }, opts || {}))
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) throw new Error((d && d.error) || 'falha');
          return d;
        });
      });
  }

  var like = root.querySelector('[data-blog-like]');
  var likeCount = root.querySelector('[data-blog-like-count]');
  var stars = [].slice.call(root.querySelectorAll('[data-blog-rating]'));
  var ratingSummary = root.querySelector('[data-blog-rating-summary]');
  var list = root.querySelector('[data-blog-comments]');
  var form = root.querySelector('[data-blog-comment]');
  var share = root.querySelector('[data-blog-share]');
  var state = { mine: false, count: 0, rating: 0, avg: 0, ratingCount: 0 };

  function paint() {
    if (like) {
      like.classList.toggle('is-active', state.mine);
      like.setAttribute('aria-pressed', state.mine ? 'true' : 'false');
      if (likeCount) likeCount.textContent = String(state.count);
    }
    stars.forEach(function (b) {
      b.classList.toggle('is-active', Number(b.getAttribute('data-blog-rating')) <= state.rating);
    });
    if (ratingSummary) {
      ratingSummary.textContent = state.ratingCount ? state.avg + ' / 5 · ' + state.ratingCount : '—';
    }
  }

  function paintComments(items) {
    if (!list) return;
    if (!items || !items.length) {
      list.innerHTML = '<p class="blog-empty">Seja o primeiro a comentar.</p>';
      return;
    }
    list.innerHTML = items.map(function (c) {
      var when = new Date(c.created_at);
      return '<article class="blog-comment"><b>' + escapeHtml(c.author) + '</b><time>' +
        escapeHtml(isNaN(when.getTime()) ? '' : when.toLocaleString('pt-BR')) + '</time><p>' +
        escapeHtml(c.body) + '</p></article>';
    }).join('');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function load() {
    return api('/api/community?scope=blog&target=' + encodeURIComponent(slug) + '&visitorId=' + encodeURIComponent(visitor))
      .then(function (d) {
        var hearts = d.hearts || {};
        state.mine = !!hearts.mine;
        state.count = Number(hearts.count || 0);
        var rating = d.rating || (d.ratings || {});
        state.rating = Number(rating.mine || 0);
        state.avg = Number(rating.avg || 0);
        state.ratingCount = Number(rating.count || 0);
        paint();
        paintComments((d.comments && d.comments.items) || []);
      })
      .catch(function () { paint(); });
  }

  if (like) {
    like.addEventListener('click', function () {
      api('/api/hearts', { method: 'POST', body: JSON.stringify({ scope: 'blog', target: slug, visitorId: visitor, on: !state.mine }) })
        .then(function (d) {
          var h = d.hearts || {};
          state.mine = !!h.mine;
          state.count = Number(h.count || 0);
          paint();
        })
        .catch(function () {});
    });
  }

  stars.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = Number(button.getAttribute('data-blog-rating'));
      api('/api/ratings', { method: 'POST', body: JSON.stringify({ scope: 'blog', target: slug, visitorId: visitor, rating: value }) })
        .then(function (d) {
          var r = d.rating || {};
          state.rating = Number(r.mine || 0);
          state.avg = Number(r.avg || 0);
          state.ratingCount = Number(r.count || 0);
          paint();
        })
        .catch(function () {});
    });
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(form);
      api('/api/comments', {
        method: 'POST',
        body: JSON.stringify({
          scope: 'blog',
          target: slug,
          visitorId: visitor,
          author: data.get('author'),
          body: data.get('body')
        })
      }).then(function () {
        form.reset();
        load();
      }).catch(function () {});
    });
  }

  if (share) {
    share.addEventListener('click', function (event) {
      var url = location.href;
      var text = (document.querySelector('.blog-article h1') || {}).textContent || document.title;
      if (navigator.share) {
        event.preventDefault();
        navigator.share({ title: text, url: url }).catch(function () {});
      }
    });
  }

  load();
})();
