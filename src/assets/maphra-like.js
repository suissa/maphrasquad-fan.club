/**
 * maphrasquad — MAPHRA LIKE: interacao oficial verificada
 *
 * A pessoa informa o link do post oficial (Instagram, X, YouTube ou TikTok) e
 * o alvo do site. O envio fica pendente de revisao humana; a recompensa e
 * definida na aprovacao. Fonte da verdade: /api/official-likes.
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

  function status(text, tone) {
    var el = $('like-status');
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

  var ACCOUNT_LABEL = { instagram: 'Instagram', x: 'X / Twitter', youtube: 'YouTube', tiktok: 'TikTok' };
  var TARGET_LABEL = {
    post: 'Publicação', comment: 'Comentário', reaction: 'Reaction',
    topic: 'Tópico do fórum', ranking: 'Conteúdo do ranking', gallery: 'Foto da galeria'
  };
  var STATUS_LABEL = { pending: 'em revisão', approved: 'aprovado', rejected: 'recusado' };

  function likeNode(like) {
    var reward = Number(like.rewardPoints || 0);
    return '<li class="hub-entry" data-like="' + esc(like.id) + '">' +
      '<div><p class="hub-entry__title">' + esc(ACCOUNT_LABEL[like.account] || like.account) +
      ' · ' + esc(TARGET_LABEL[like.targetType] || like.targetType) + '</p>' +
      '<p class="hub-entry__meta">' + esc(like.proofUrl) + '</p>' +
      '<p class="hub-entry__meta">Enviado em ' + new Date(like.createdAt).toLocaleDateString('pt-BR') +
      (like.reviewedAt ? ' · revisado em ' + new Date(like.reviewedAt).toLocaleDateString('pt-BR') : '') +
      (reward ? ' · +' + reward + ' MaphraGrowthz' : '') + '</p></div>' +
      '<span class="hub-badge hub-badge--' + esc(like.status) + '">' + esc(STATUS_LABEL[like.status] || like.status) + '</span>' +
      '</li>';
  }

  function loadMine() {
    var host = $('like-list');
    return api('/api/official-likes?visitorId=' + encodeURIComponent(VID)).then(function (d) {
      var likes = d.likes || [];
      host.innerHTML = likes.length
        ? likes.map(likeNode).join('')
        : '<li class="hub-empty">Você ainda não registrou nenhuma interação oficial.</li>';
    }).catch(function (err) {
      host.innerHTML = '<li class="hub-empty">Não foi possível carregar seus envios: ' + esc(err.message) + '</li>';
    });
  }

  function submit(ev) {
    ev.preventDefault();
    var form = ev.currentTarget;
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    api('/api/official-likes', {
      method: 'POST',
      body: {
        account: $('like-account').value,
        targetType: $('like-target').value,
        targetId: $('like-target-id').value.trim(),
        proofUrl: $('like-proof').value.trim(),
        visitorId: VID
      }
    }).then(function () {
      status('Interação registrada. Ela aparece como "em revisão" até a conferência humana.');
      form.reset();
      return loadMine();
    }).catch(function (err) {
      status(err.message || 'não foi possível registrar', 'error');
    }).then(function () { btn.disabled = false; });
  }

  function start() {
    var form = $('like-form');
    if (form) form.addEventListener('submit', submit);
    loadMine();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
