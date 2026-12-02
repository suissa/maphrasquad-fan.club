/**
 * maphrasquad-br — pagina publica do perfil (rota /{nick})
 *
 * Le o nick da URL, chama GET /api/profiles/:nick e desenha o perfil
 * (ranking, artes e momentos) sem precisar de login.
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var state = { nick: '', songs: [] };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function coverUrl(id) { return '/assets/covers/' + id + '.jpg'; }

  function songById(id) {
    for (var i = 0; i < state.songs.length; i++) if (state.songs[i].id === id) return state.songs[i];
    return null;
  }

  function api(path) {
    return fetch(path, { headers: { Accept: 'application/json' } }).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { error: 'resposta invalida' }; }
        if (!res.ok) throw Object.assign(new Error(data.error || ('HTTP ' + res.status)), { data: data });
        return data;
      });
    });
  }

  function renderRank(order) {
    // ordem salva + o resto na ordem do site
    var list = [];
    var seen = {};
    (order || []).forEach(function (id) {
      if (!seen[id]) { seen[id] = true; list.push(id); }
    });
    state.songs.forEach(function (s) {
      if (!seen[s.id]) { seen[s.id] = true; list.push(s.id); }
    });
    $('pub-rank').innerHTML = list.map(function (id, i) {
      var s = songById(id) || { id: id, title: id, song: '', artist: '' };
      return '<li class="rank__row' + (i === 0 ? ' is-first' : '') + '">' +
        '<span class="rank__pos">' + (i + 1) + '</span>' +
        '<span class="rank__thumb"><img src="' + esc(coverUrl(s.id)) + '" alt="" /></span>' +
        '<span class="rank__main"><span class="rank__title">' + esc(s.title) + '</span>' +
        '<span class="rank__sub">' + esc(s.song) + ' - ' + esc(s.artist) + '</span></span>' +
        '</li>';
    }).join('');
  }

  function renderArts(arts) {
    if (!arts.length) { $('pub-arts').innerHTML = '<div class="empty">Nenhuma arte ainda.</div>'; return; }
    $('pub-arts').innerHTML = arts.map(function (a) {
      return '<figure class="art"><img src="' + esc('/' + a.url) + '" alt="' + esc(a.filename || 'arte') + '" loading="lazy" />' +
        '<figcaption class="art__name">' + esc(a.filename || 'arte') + '</figcaption></figure>';
    }).join('');
  }

  function renderMoments(moments) {
    if (!moments.length) { $('pub-moments').innerHTML = '<div class="empty">Nenhum momento definido ainda.</div>'; return; }
    $('pub-moments').innerHTML = moments.map(function (m) {
      var s = m.cover_id ? songById(m.cover_id) : null;
      var thumb = s ? '<span class="rank__thumb"><img src="' + esc(coverUrl(s.id)) + '" alt="" /></span>' : '';
      return '<div class="moment"><div class="moment__main">' +
        '<div class="moment__label">' + esc(m.label) + '</div>' +
        '<div class="moment__song">' + esc(m.song || 'sem música') + '</div>' +
        '</div>' + thumb + '</div>';
    }).join('');
  }

  function load() {
    var nick = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ''));
    state.nick = nick;
    if (!nick) { location.replace('/'); return; }
    document.title = '@' + nick + ' - maphrasquad-br';
    $('pub-nick').textContent = '@' + nick;
    api('/api/profiles/' + encodeURIComponent(nick)).then(function (d) {
      state.songs = d.songs || [];
      var p = d.profile || {};
      $('pub-name').textContent = p.displayName || ('@' + nick);
      if (p.country && window.MaphraCountry) {
        window.MaphraCountry.load().then(function (list) {
          for (var i = 0; i < list.length; i += 1) {
            if (list[i].code === p.country) {
              $('pub-country').textContent = list[i].flag + ' ' + list[i].name;
              break;
            }
          }
        });
      }
      $('pub-bio').textContent = p.bio || '';
      renderRank(d.ranking || []);
      renderArts(d.arts || []);
      renderMoments(d.moments || []);
    }).catch(function (err) {
      $('pub-name').textContent = 'Perfil nao encontrado';
      $('pub-rank').innerHTML = '<div class="empty">' + esc(err.message || 'perfil nao encontrado') + '</div>';
    });

    api('/api/auth/me').then(function (d) {
      var u = d && d.user;
      if (u && u.nick && u.nick === nick) {
        var box = $('pub-edit');
        box.style.display = 'block';
        box.innerHTML = '<a class="pmini" href="/perfil.html">Editar meu perfil</a>';
      }
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();