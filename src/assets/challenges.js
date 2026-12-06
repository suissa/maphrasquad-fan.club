/**
 * maphrasquad — pagina de desafios da comunidade (Visual Challenge / Vocal Challenge)
 *
 * Fonte da verdade: API Node + SQLite (/api/challenges). A identidade e a mesma
 * visitante usada em community.js e gallery.js (maphra-visitor) ou a sessao logada.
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
    var el = $('ch-status');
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

  var KIND_LABEL = { visual: 'Visual Challenge', vocal: 'Vocal Challenge' };
  var STATUS_LABEL = { draft: 'Em preparação', open: 'Inscrições abertas', judging: 'Em julgamento', closed: 'Encerrado' };

  function stars(entry) {
    var html = '';
    for (var i = 1; i <= 5; i++) {
      html += '<button type="button" class="hub-star" data-vote="' + esc(entry.id) + '" data-stars="' + i + '"' +
        ' aria-pressed="' + (entry.myStars === i ? 'true' : 'false') + '" aria-label="' + i + ' de 5">★</button>';
    }
    return '<div class="hub-stars" role="group" aria-label="Sua nota">' + html + '</div>';
  }

  function entryNode(challenge, entry) {
    var winner = challenge.winnerEntryId === entry.id ? '<p class="hub-entry__winner">★ Vencedor</p>' : '';
    var score = entry.votes
      ? entry.average.toFixed(1).replace('.', ',') + ' ★ · ' + entry.votes + (entry.votes === 1 ? ' voto' : ' votos')
      : 'ainda sem votos';
    var vote = challenge.acceptsVotes && !entry.isMine ? stars(entry) : '';
    var mine = entry.isMine ? '<span class="hub-badge">seu envio</span>' : '';
    return '<li class="hub-entry" data-entry="' + esc(entry.id) + '">' +
      '<div><p class="hub-entry__title">' + esc(entry.title) + ' ' + mine + '</p>' +
      '<p class="hub-entry__meta">' + esc(score) + (entry.status !== 'approved' ? ' · ' + esc(entry.status) : '') + '</p>' + winner + '</div>' +
      vote + '</li>';
  }

  function submitForm(challenge) {
    if (!challenge.acceptsEntries) return '';
    return '<form class="hub-form" data-submit="' + esc(challenge.id) + '">' +
      '<p class="hub-muted">Inscreva sua criação — uma inscrição por pessoa.</p>' +
      '<div class="hub-form__row">' +
      '<div><label for="t-' + esc(challenge.id) + '">Título</label>' +
      '<input id="t-' + esc(challenge.id) + '" name="title" maxlength="140" required placeholder="Como se chama sua criação?" /></div>' +
      '<div><label for="u-' + esc(challenge.id) + '">Link do vídeo ou imagem</label>' +
      '<input id="u-' + esc(challenge.id) + '" name="url" type="url" maxlength="300" required placeholder="https://…" /></div>' +
      '</div>' +
      '<label class="hub-check"><input type="checkbox" name="rights" required /> ' +
      'Confirmo que tenho os direitos de uso da imagem, do áudio e da música enviados.</label>' +
      '<button class="hub-btn" type="submit">Inscrever</button>' +
      '</form>';
  }

  function challengeNode(challenge) {
    var entries = (challenge.entries || []).map(function (e) { return entryNode(challenge, e); }).join('');
    var windowTxt = '';
    if (challenge.opensAt) windowTxt += 'De ' + new Date(challenge.opensAt).toLocaleDateString('pt-BR');
    if (challenge.closesAt) windowTxt += ' até ' + new Date(challenge.closesAt).toLocaleDateString('pt-BR');
    return '<article class="hub-card" data-challenge="' + esc(challenge.id) + '">' +
      '<div class="hub-card__head">' +
      '<span class="hub-badge hub-badge--' + esc(challenge.kind) + '">' + esc(KIND_LABEL[challenge.kind] || challenge.kind) + '</span>' +
      '<span class="hub-badge hub-badge--' + esc(challenge.status) + '">' + esc(STATUS_LABEL[challenge.status] || challenge.status) + '</span>' +
      '</div>' +
      '<h3>' + esc(challenge.title) + '</h3>' +
      '<p class="hub-muted">' + esc(challenge.brief) + '</p>' +
      (challenge.rules ? '<p class="hub-muted">Regras: ' + esc(challenge.rules) + '</p>' : '') +
      (windowTxt ? '<p class="hub-muted">' + esc(windowTxt) + '</p>' : '') +
      '<ul class="hub-entries">' + (entries || '<li class="hub-empty">Nenhuma inscrição aprovada ainda.</li>') + '</ul>' +
      submitForm(challenge) +
      '</article>';
  }

  function bindSubmit(host) {
    Array.prototype.forEach.call(host.querySelectorAll('[data-submit]'), function (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var id = form.getAttribute('data-submit');
        var btn = form.querySelector('button[type="submit"]');
        var title = form.querySelector('input[name="title"]').value.trim();
        var url = form.querySelector('input[name="url"]').value.trim();
        var rights = form.querySelector('input[name="rights"]').checked;
        if (!rights) { status('Marque a confirmação de direitos de uso.', 'error'); return; }
        btn.disabled = true;
        api('/api/challenges/' + encodeURIComponent(id) + '/entries', {
          method: 'POST',
          body: { title: title, url: url, rights: true, visitorId: VID }
        }).then(function () {
          status('Inscrição enviada. Ela aparece aqui depois da aprovação.');
          return load();
        }).catch(function (err) {
          status(err.message || 'não foi possível inscrever', 'error');
        }).then(function () { btn.disabled = false; });
      });
    });
  }

  function bindVotes(host) {
    Array.prototype.forEach.call(host.querySelectorAll('[data-vote]'), function (btn) {
      btn.addEventListener('click', function () {
        var entryId = btn.getAttribute('data-vote');
        var value = Number(btn.getAttribute('data-stars'));
        btn.disabled = true;
        api('/api/challenges/entries/' + encodeURIComponent(entryId) + '/vote', {
          method: 'POST',
          body: { stars: value, visitorId: VID }
        }).then(function () {
          status('Voto registrado: ' + value + ' de 5.');
          return load();
        }).catch(function (err) {
          status(err.message || 'não foi possível votar', 'error');
          btn.disabled = false;
        });
      });
    });
  }

  function load() {
    var host = $('ch-list');
    return api('/api/challenges').then(function (d) {
      var list = (d.challenges || []).filter(function (c) { return c.status !== 'draft'; });
      if (!list.length) {
        host.innerHTML = '<p class="hub-empty">Nenhum desafio publicado ainda. Volte em breve.</p>';
        return;
      }
      var order = { open: 0, judging: 1, closed: 2 };
      list.sort(function (a, b) { return (order[a.status] || 0) - (order[b.status] || 0); });
      host.innerHTML = list.map(challengeNode).join('');
      bindSubmit(host);
      bindVotes(host);
    }).catch(function (err) {
      host.innerHTML = '<p class="hub-empty">Não foi possível carregar os desafios: ' + esc(err.message) + '</p>';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
