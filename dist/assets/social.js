/**
 * maphrasquad — aba de amigos: pedidos, lista e bloqueios
 *
 * A lista de amigos pode ficar publica ou privada (configuravel por usuario).
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var searchTimer = null;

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

  function nameOf(u) {
    var label = u.nick ? '@' + u.nick : (u.displayName || 'fã');
    if (u.displayName && u.nick) label += ' · ' + u.displayName;
    return label;
  }

  function row(u, actions) {
    return '<div class="fr-row" data-id="' + esc(u.id) + '">' +
      '<span class="fr-row__name">' + esc(nameOf(u)) + '</span>' +
      '<span class="fr-row__actions">' + actions + '</span>' +
      '</div>';
  }

  function renderFriends(list) {
    var host = $('fr-friends');
    if (!list.length) {
      host.innerHTML = '<div class="empty">Nenhum amigo ainda — convide alguém pelo alias.</div>';
      return;
    }
    host.innerHTML = list.map(function (u) {
      return row(u,
        '<button type="button" class="tl-btn tl-btn--ghost" data-act="remove">Remover</button>' +
        '<button type="button" class="tl-btn tl-btn--ghost" data-act="block">Bloquear</button>');
    }).join('');
  }

  function renderRequests(list) {
    var host = $('fr-requests');
    if (!list.length) {
      host.innerHTML = '<div class="empty">Nenhum pedido pendente.</div>';
      return;
    }
    host.innerHTML = list.map(function (u) {
      return row(u,
        '<button type="button" class="tl-btn" data-act="accept">Aceitar</button>' +
        '<button type="button" class="tl-btn tl-btn--ghost" data-act="decline">Recusar</button>');
    }).join('');
  }

  function renderSent(list) {
    var host = $('fr-sent');
    if (!host) return;
    if (!list.length) {
      host.innerHTML = '<div class="empty">Você não mandou nenhum pedido.</div>';
      return;
    }
    host.innerHTML = list.map(function (u) {
      return row(u, '<button type="button" class="tl-btn tl-btn--ghost" data-act="cancel">Cancelar</button>');
    }).join('');
  }

  function renderBlocked(list) {
    var host = $('fr-blocked');
    if (!host) return;
    if (!list.length) {
      host.innerHTML = '<div class="empty">Nenhum usuário bloqueado.</div>';
      return;
    }
    host.innerHTML = list.map(function (u) {
      return row(u, '<button type="button" class="tl-btn tl-btn--ghost" data-act="unblock">Desbloquear</button>');
    }).join('');
  }

  function onAction(ev) {
    var btn = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!btn) return;
    var rowEl = btn.closest('.fr-row');
    if (!rowEl) return;
    var id = rowEl.getAttribute('data-id');
    var act = btn.getAttribute('data-act');
    var call = null;
    if (act === 'accept') {
      call = api('/api/social/friends/respond', { method: 'POST', body: { userId: id, accept: true } });
    } else if (act === 'decline') {
      call = api('/api/social/friends/respond', { method: 'POST', body: { userId: id, accept: false } });
    } else if (act === 'remove' || act === 'cancel') {
      call = api('/api/social/friends/' + id, { method: 'DELETE' });
    } else if (act === 'block') {
      call = api('/api/social/blocks', { method: 'POST', body: { userId: id } });
    } else if (act === 'unblock') {
      call = api('/api/social/blocks/' + id, { method: 'DELETE' });
    }
    if (!call) return;
    btn.disabled = true;
    call.then(function () {
      toast('Feito');
      load();
    }).catch(function (err) {
      toast(err.message || 'não foi possível');
      btn.disabled = false;
    });
  }

  function load() {
    return api('/api/social/friends').then(function (d) {
      renderFriends(d.friends || []);
      renderRequests(d.requests || []);
      renderSent(d.sent || []);
      renderBlocked(d.blocked || []);
      var toggle = $('fr-public');
      if (toggle) toggle.checked = (d.friendsVisibility !== 'private');
      var hint = $('fr-vis-hint');
      if (hint) {
        hint.textContent = (d.friendsVisibility === 'private')
          ? 'Sua lista de amigos é privada: só você vê.'
          : 'Sua lista de amigos é pública: qualquer um vê quem são seus amigos.';
      }
    }).catch(function () {});
  }

  function search() {
    var q = $('fr-search').value.trim();
    var host = $('fr-results');
    if (q.length < 2) { host.innerHTML = ''; return; }
    api('/api/social/search?q=' + encodeURIComponent(q)).then(function (d) {
      var list = d.users || [];
      if (!list.length) { host.innerHTML = '<div class="empty">Nada encontrado.</div>'; return; }
      host.innerHTML = list.map(function (u) {
        return row(u, '<button type="button" class="tl-btn" data-act="add">Adicionar</button>');
      }).join('');
    }).catch(function () {});
  }

  function start() {
    if (!$('fr-search')) return;
    document.addEventListener('click', onAction);
    $('fr-search').addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(search, 300);
    });
    $('fr-results').addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-act="add"]') : null;
      if (!btn) return;
      var rowEl = btn.closest('.fr-row');
      if (!rowEl) return;
      api('/api/social/friends/request', { method: 'POST', body: { userId: rowEl.getAttribute('data-id') } })
        .then(function () {
          toast('Pedido enviado');
          $('fr-search').value = '';
          $('fr-results').innerHTML = '';
          load();
        })
        .catch(function (err) { toast(err.message || 'não foi possível enviar'); });
    });
    var toggle = $('fr-public');
    if (toggle) {
      toggle.addEventListener('change', function () {
        var value = toggle.checked ? 'public' : 'private';
        api('/api/social/settings', { method: 'PUT', body: { friendsVisibility: value } })
          .then(function () { toast(value === 'public' ? 'Lista de amigos pública' : 'Lista de amigos privada'); load(); })
          .catch(function (err) { toast(err.message || 'não foi possível salvar'); });
      });
    }
    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
