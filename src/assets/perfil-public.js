/**
 * maphrasquad — pagina publica do perfil (rota /{nick})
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

  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  }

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

  function renderFavorite(favorite) {
    var host = $('pub-favorite');
    if (!host) return;
    if (!favorite) { host.innerHTML = '<div class="empty">Ainda não escolheu a favorita.</div>'; return; }
    host.innerHTML = '<a class="moment" href="' + esc(favorite.url) + '">' +
      '<span class="rank__thumb"><img src="' + esc(coverUrl(favorite.id)) + '" alt="" loading="lazy" /></span>' +
      '<div class="moment__main"><div class="moment__label">' + esc(favorite.title) + '</div>' +
      '<div class="moment__song">' + esc(favorite.song) + ' — ' + esc(favorite.artist) +
      ' · ' + esc(favorite.votes) + ' cliques</div></div></a>';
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

  function renderTimeline(posts) {
    var host = $('pub-timeline');
    if (!host) return;
    if (!posts.length) {
      host.innerHTML = '<div class="empty">Nada publicado ainda.</div>';
      return;
    }
    host.innerHTML = posts.map(function (p) {
      return window.MaphraShare.card(p, { nick: state.nick, isOwner: false });
    }).join('');
    window.MaphraShare.bind(host, toast);
    var wanted = wantedPost();
    if (wanted) {
      var target = document.getElementById('post-' + wanted);
      if (target) {
        target.classList.add('is-focus');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function renderFriends(list, isPrivate) {
    var host = $('pub-friends');
    if (!host) return;
    if (isPrivate) {
      host.innerHTML = '<div class="empty">A lista de amigos deste perfil é privada.</div>';
      return;
    }
    if (!list.length) {
      host.innerHTML = '<div class="empty">Nenhum amigo ainda.</div>';
      return;
    }
    host.innerHTML = list.map(function (u) {
      var label = u.nick ? '@' + u.nick : (u.displayName || 'fa');
      if (u.displayName && u.nick) label += ' · ' + u.displayName;
      return '<div class="fr-row"><span class="fr-row__name">' + esc(label) + '</span></div>';
    }).join('');
  }

  function wantedPost() {
    var m = location.search.match(/[?&]post=([a-z0-9-]+)/);
    return m ? m[1] : '';
  }

  function load() {
    var nick = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ''));
    state.nick = nick;
    if (!nick) { location.replace('/'); return; }
    document.title = '@' + nick + ' - maphrasquad';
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
      if (p.rankingPublic || p.owner) {
        renderRank(d.ranking || []);
        var match = $('pub-rank-match');
        if (match && d.matchingFans != null) match.textContent = d.matchingFans + ' fã(s) com o mesmo top 3';
      } else {
        $('pub-rank').innerHTML = '<div class="empty">Este fã prefere manter seu ranking privado.</div>';
      }
      renderArts(d.arts || []);
      renderMoments(d.moments || []);
      renderFavorite(d.favorite || null);
      api('/api/profiles/' + encodeURIComponent(nick) + '/timeline').then(function (t) {
        renderTimeline(t.posts || []);
      }).catch(function () {
        var host = $('pub-timeline');
        if (host) host.innerHTML = '<div class="empty">Timeline indisponível.</div>';
      });
      api('/api/profiles/' + encodeURIComponent(nick) + '/friends').then(function (f) {
        renderFriends(f.friends || [], !!f.private);
      }).catch(function () {});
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