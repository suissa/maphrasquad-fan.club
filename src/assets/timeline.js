/**
 * maphrasquad — timeline do proprio usuario
 *
 * Aba "Timeline" do /perfil.html: publica o que voce criou (texto, musica,
 * arte ou momento), escolhe quem pode ver e mostra o feed dos amigos.
 */
(function () {
  'use strict';

  var state = { nick: '', songs: [], arts: [], moments: [], posts: [], feed: [] };
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  }

  function api(path, opts) {
    var o = Object.assign({ headers: { 'Content-Type': 'application/json' } }, opts || {});
    if (o.body && typeof o.body !== 'string') o.body = JSON.stringify(o.body);
    return fetch(path, o).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { error: 'resposta invalida' }; }
        if (!res.ok) throw Object.assign(new Error(data.error || ('HTTP ' + res.status)), { data: data });
        return data;
      });
    });
  }

  function fillSelects() {
    var songSel = $('tl-song');
    songSel.innerHTML = '<option value="">sem música</option>' + state.songs.map(function (s) {
      return '<option value="' + esc(s.id) + '">' + esc(s.title) + ' — ' + esc(s.artist) + '</option>';
    }).join('');
    var artSel = $('tl-art');
    artSel.innerHTML = '<option value="">sem arte</option>' + state.arts.map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.filename || 'arte') + '</option>';
    }).join('');
    var momSel = $('tl-moment');
    momSel.innerHTML = '<option value="">sem momento</option>' + state.moments.map(function (m) {
      return '<option value="' + esc(m.id) + '">' + esc(m.label) + '</option>';
    }).join('');
  }

  function bindPosts(host) {
    if (!host) return;
    window.MaphraShare.bind(host, toast);
    Array.prototype.forEach.call(host.querySelectorAll('[data-del]'), function (b) {
      b.addEventListener('click', function () {
        api('/api/timeline/' + b.getAttribute('data-del'), { method: 'DELETE' })
          .then(function () { toast('Post removido'); load(); })
          .catch(function (err) { toast(err.message || 'falhou'); });
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-vis]'), function (sel) {
      sel.addEventListener('change', function () {
        api('/api/timeline/' + sel.getAttribute('data-vis'), { method: 'PUT', body: { visibility: sel.value } })
          .then(function () { toast('Visibilidade atualizada'); })
          .catch(function (err) { toast(err.message || 'falhou'); load(); });
      });
    });
  }

  function renderPosts() {
    var host = $('tl-list');
    if (!host) return;
    if (!state.posts.length) {
      host.innerHTML = '<div class="empty">Nada publicado ainda — poste o que você criou.</div>';
      return;
    }
    host.innerHTML = state.posts.map(function (p) {
      return window.MaphraShare.card(p, { nick: state.nick, isOwner: true });
    }).join('');
    bindPosts(host);
  }

  function renderFeed() {
    var host = $('tl-feed');
    if (!host) return;
    if (!state.feed.length) {
      host.innerHTML = '<div class="empty">Nada dos amigos por aqui ainda.</div>';
      return;
    }
    host.innerHTML = state.feed.map(function (p) {
      return window.MaphraShare.card(p, { nick: '', isOwner: false });
    }).join('');
    bindPosts(host);
  }

  function load() {
    return api('/api/profile').then(function (p) {
      state.nick = (p.profile && p.profile.nick) || '';
      state.songs = p.songs || [];
      state.arts = p.arts || [];
      state.moments = p.moments || [];
      fillSelects();
    }).then(function () {
      return api('/api/timeline');
    }).then(function (d) {
      state.posts = d.posts || [];
      renderPosts();
    }).then(function () {
      return api('/api/timeline/feed').catch(function () { return { posts: [] }; });
    }).then(function (d) {
      state.feed = d.posts || [];
      renderFeed();
    }).catch(function () {});
  }

  function start() {
    if (!$('tl-send')) return;
    $('tl-send').addEventListener('click', function () {
      var btn = this;
      var body = $('tl-body').value.trim();
      var songId = $('tl-song').value || null;
      var artId = $('tl-art').value || null;
      var momentId = $('tl-moment').value || null;
      var checked = document.querySelector('input[name="tl-vis"]:checked');
      if (!body && !songId && !artId && !momentId) {
        toast('Escreva algo ou anexe uma música, arte ou momento');
        return;
      }
      btn.disabled = true;
      api('/api/timeline', {
        method: 'POST',
        body: {
          body: body,
          songId: songId,
          artId: artId,
          momentId: momentId,
          visibility: checked ? checked.value : 'friends'
        }
      }).then(function () {
        $('tl-body').value = '';
        toast('Publicado');
        return load();
      }).catch(function (err) {
        toast(err.message || 'não foi possível publicar');
      }).then(function () { btn.disabled = false; });
    });
    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
