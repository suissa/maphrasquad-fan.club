/**
 * maphrasquad — convites e indicacoes
 *
 * Quem entra pelo codigo pede o convite (fica pendente); a indicacao so conta
 * depois da aprovacao no admin. Fonte da verdade: /api/invites.
 */
(function () {
  'use strict';

  var VISITOR_KEY = 'maphra-visitor';

  function visitorId() {
    var id = null;
    try { id = localStorage.getItem(VISITOR_KEY); } catch (e) {}
    if (!id) {
      id = 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem(VISITOR_KEY, id); } catch (e) {}
    }
    return id;
  }

  var VID = visitorId();
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function status(id, text, tone) {
    var el = $(id);
    if (!el) return;
    el.textContent = text || '';
    el.setAttribute('data-tone', tone || 'ok');
  }

  function api(path, opts) {
    var o = opts || {};
    var init = { method: o.method || 'GET', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin' };
    if (o.body) init.body = JSON.stringify(o.body);
    return fetch(path, init).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = {}; }
        if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
        return data;
      });
    });
  }

  /* ---------- tenho um codigo ---------- */
  function claim() {
    var form = $('claim-form');
    if (!form) return;
    var code = $('claim-code').value.trim().toUpperCase();
    if (!code) { status('claim-status', 'Informe o código do convite.', 'error'); return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    api('/api/invites/claim', { method: 'POST', body: { code: code, visitorId: VID } }).then(function (d) {
      var st = d.claim && d.claim.status;
      status('claim-status', st === 'pending'
        ? 'Pedido registrado. A indicação só conta depois que a pessoa que convidou aprovar.'
        : 'Pedido registrado.');
      form.reset();
    }).catch(function (err) {
      status('claim-status', err.message || 'não foi possível usar o código', 'error');
    }).then(function () { btn.disabled = false; });
  }

  /* ---------- meus convites ---------- */
  function showInvite(invite) {
    var box = $('invite-box');
    if (!box || !invite) return;
    var url = location.origin + location.pathname + '?convite=' + encodeURIComponent(invite.code);
    box.innerHTML =
      '<p class="hub-muted">Compartilhe este código. Cada pessoa que entrar por ele fica pendente até a aprovação.</p>' +
      '<div class="hub-code"><span class="hub-code__value" data-invite-code>' + esc(invite.code) + '</span>' +
      '<button class="hub-btn hub-btn--ghost" type="button" data-copy="' + esc(url) + '">Copiar link</button></div>' +
      '<p class="hub-muted">Usos: ' + Number(invite.uses || 0) + ' de ' + Number(invite.maxUses || 1) +
      ' · expira em ' + new Date(invite.expiresAt).toLocaleDateString('pt-BR') + '</p>';
    var copy = box.querySelector('[data-copy]');
    if (copy) {
      copy.addEventListener('click', function () {
        var text = copy.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { status('invite-status', 'Link copiado.'); },
            function () { status('invite-status', text); });
        } else {
          status('invite-status', text);
        }
      });
    }
  }

  function renderSummary(summary) {
    var el = $('invite-summary');
    if (!el) return;
    var claims = summary.claims || {};
    el.innerHTML =
      '<div><strong>' + Number(summary.invites || 0) + '</strong><span>convites</span></div>' +
      '<div><strong>' + Number(summary.users || 0) + '</strong><span>pessoas indicadas</span></div>' +
      '<div><strong>' + Number(claims.pending || 0) + '</strong><span>aguardando</span></div>' +
      '<div><strong>' + Number(claims.approved || 0) + '</strong><span>aprovadas</span></div>' +
      '<div><strong>' + Number(claims.rejected || 0) + '</strong><span>recusadas</span></div>';
  }

  function loadMine() {
    return api('/api/auth/me').then(function (d) {
      if (!d.user) {
        $('mine-gate').hidden = false;
        $('mine-app').hidden = true;
        return null;
      }
      $('mine-gate').hidden = true;
      $('mine-app').hidden = false;
      return api('/api/invites/summary').then(function (s) {
        renderSummary(s.summary || {});
      });
    }).catch(function () {
      $('mine-gate').hidden = false;
      $('mine-app').hidden = true;
    });
  }

  function create() {
    var btn = $('invite-create');
    btn.disabled = true;
    api('/api/invites', { method: 'POST', body: { maxUses: 1, ttlDays: 30 } }).then(function (d) {
      showInvite(d.invite);
      status('invite-status', 'Convite gerado.');
      return loadMine();
    }).catch(function (err) {
      status('invite-status', err.message || 'não foi possível gerar o convite', 'error');
    }).then(function () { btn.disabled = false; });
  }

  function start() {
    var params = new URLSearchParams(location.search);
    var code = (params.get('convite') || params.get('code') || '').trim().toUpperCase();
    if (code && $('claim-code')) {
      $('claim-code').value = code;
      status('claim-status', 'Código preenchido — confirme para pedir o convite.');
    }
    var claimForm = $('claim-form');
    if (claimForm) claimForm.addEventListener('submit', function (ev) { ev.preventDefault(); claim(); });
    var createBtn = $('invite-create');
    if (createBtn) createBtn.addEventListener('click', create);
    loadMine();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
