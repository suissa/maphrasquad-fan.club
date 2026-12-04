/**
 * maphrasquad — perfil do visitante
 *
 * Quatro secoes: perfil (nome + bio), ranking (ordem dos covers da MAPHRA),
 * artes (upload de imagens) e momentos (musica por tipo de momento).
 * Tudo guardado no SQLite pela API (/api/profile/*).
 */
(function () {
  'use strict';

  var state = { user: null, profile: null, songs: [], order: [], arts: [], moments: [] };
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function toast(msg) {
    var t = $('toast');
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

  function coverUrl(id) { return 'assets/covers/' + id + '.jpg'; }
  function songById(id) {
    for (var i = 0; i < state.songs.length; i++) if (state.songs[i].id === id) return state.songs[i];
    return null;
  }

  /* ==================== Karma + descoberta de reações ==================== */
  var karmaLabels = {
    valid_play: 'Reprodução válida', song_like: 'Curtir música', song_favorite: 'Favoritar música',
    playlist_create: 'Criar playlist', post_create: 'Publicação original', music_review: 'Review musical',
    external_content_share: 'Conteúdo externo', reaction_discovery_approved: 'Reação inédita aprovada',
    reaction_positive_5: 'Reação com 5 avaliações positivas', reaction_positive_10: 'Reação com 10 avaliações positivas',
    reaction_featured: 'Reação em destaque', received_like: 'Curtida recebida', received_rating: 'Avaliação recebida',
    referral_signup: 'Indicação válida'
  };
  var karmaHistoryOffset = 0;
  var karmaHistoryPageSize = 25;
  function renderKarmaHistory(entries, append) {
    var host = $('karma-history');
    var html = (entries || []).map(function (x) {
      var proof = {};
      try { proof = x.proof_json ? JSON.parse(x.proof_json) : {}; } catch (e) { proof = {}; }
      var points = Number(x.points || 0);
      var proofLabel = x.verification_status === 'legacy_unverified' ? 'Crédito legado sem prova registrada' :
        x.verification_method === 'admin_review' ? 'Revisão administrativa' :
        x.verification_method === 'trusted_server_event' ? 'Evento confirmado pelo servidor' :
        x.verification_method === 'admin_compensating_entry' ? 'Reversão administrativa' :
        x.verification_method === 'community_rating_threshold' ? 'Marco confirmado pelas avaliações da comunidade' :
        x.verification_method === 'admin_featured' ? 'Destaque confirmado pela administração' :
        (x.verification_method || 'Registro legado');
      var evidence = x.evidence_ref || x.source_id || x.event_key || 'Sem referência externa';
      var verified = x.verified_at ? new Date(x.verified_at).toLocaleString('pt-BR') : 'Confirmação não registrada';
      var detail = proof.reviewNote || (proof.evidence && (proof.evidence.reviewNote || proof.evidence.reason)) || proof.reason || proof.description || '';
      var evidenceDetails = proof.evidence ? JSON.stringify(proof.evidence) : '';
      return '<article class="karma-entry karma-entry--audit"><div class="karma-entry__main"><strong>' +
        esc(karmaLabels[x.event_type] || x.description || x.event_type) +
        '</strong><small>Ação: ' + esc(x.event_type) + ' · ' + esc(new Date(x.created_at).toLocaleString('pt-BR')) +
        ' · situação: ' + esc(x.verification_status || 'legado') +
        '</small><small>Confirmação: ' + esc(proofLabel) + ' · ' + esc(verified) +
        (x.verified_by ? ' · responsável: ' + esc(x.verified_by) : '') + '</small><small>Evidência: ' +
        esc(evidence) + ' · valor da regra: ' + esc(x.rule_points == null ? 'não registrado' : x.rule_points) +
        (x.claim_id ? ' · solicitação: ' + esc(x.claim_id) : '') +
        (detail ? ' · ' + esc(detail) : '') +
        (evidenceDetails ? ' · prova: ' + esc(evidenceDetails) : '') + '</small></div><strong class="'
        (points < 0 ? 'karma-points--negative' : 'karma-points--positive') + '">' +
        (points > 0 ? '+' : '') + esc(points) + '</strong></article>';
    }).join('');
    if (append) host.insertAdjacentHTML('beforeend', html);
    else host.innerHTML = html || '<p class="pmuted">Seu histórico aparecerá aqui.</p>';
    $('karma-history-more').hidden = (entries || []).length < karmaHistoryPageSize;
  }
  function loadKarmaHistory(reset) {
    if (reset) karmaHistoryOffset = 0;
    return api('api/karma/history?limit=' + karmaHistoryPageSize + '&offset=' + karmaHistoryOffset)
      .then(function (d) {
        renderKarmaHistory(d.entries || [], !reset && karmaHistoryOffset > 0);
        karmaHistoryOffset += (d.entries || []).length;
      }).catch(function (err) { toast(err.message || 'Não foi possível carregar a auditoria.'); });
  }
  $('karma-history-more').addEventListener('click', function () {
    this.disabled = true;
    loadKarmaHistory(false).then(function () { $('karma-history-more').disabled = false; });
  });
  function loadKarma() {
    return api('api/karma/me').then(function (d) {
      $('karma-total').textContent = Number(d.total || 0).toLocaleString('pt-BR');
      $('karma-pending').textContent = (d.pendingClaims || 0) + ' solicitações aguardando validação';
      var categories = d.byCategory || [];
      $('karma-categories').innerHTML = categories.length ? categories.map(function (x) {
        return '<div class="karma-category"><span>' + esc(karmaLabels[x.event_type] || x.event_type) +
          '</span><strong>' + (Number(x.points) > 0 ? '+' : '') + esc(x.points) + '</strong><small>' + esc(x.events) + ' eventos</small></div>';
      }).join('') : '<p class="pmuted">Você ainda não possui pontos registrados.</p>';
      return loadKarmaHistory(true);
    }).catch(function (err) {
      $('karma-pending').textContent = err.message || 'Não foi possível carregar o MaphraGrowthz.';
    });
  }
  function loadCommunityReactions() {
    return api('api/karma/reactions?limit=50').then(function (d) {
      var list = d.reactions || [];
      $('community-reactions').innerHTML = list.length ? list.map(function (r) {
        var stars = [1,2,3,4,5].map(function (n) {
          return '<button type="button" class="reaction-star" data-reaction-id="' + esc(r.id) +
            '" data-rating="' + n + '" aria-label="Avaliar com ' + n + ' estrelas">' + (n <= Math.round(Number(r.rating_avg || 0)) ? '★' : '☆') + '</button>';
        }).join('');
        return '<article class="reaction-entry"><div><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(r.title) + '</a><small>' + esc(r.platform) + (r.featured_at ? ' · destaque da comunidade' : '') + '</small></div>' +
          '<p>' + esc(r.note || '') + '</p><div class="reaction-entry__stats"><span>' +
          esc(r.positive_count || 0) + ' avaliações positivas</span><span>média ' +
          Number(r.rating_avg || 0).toFixed(1) + '/5</span><span>' + esc(r.rating_count || 0) +
          ' avaliações</span></div><div class="reaction-stars" aria-label="Avaliar reação">' + stars + '</div></article>';
      }).join('') : '<p class="pmuted">Ainda não há reações aprovadas. Seja a primeira pessoa a descobrir uma.</p>';
    }).catch(function (err) { $('community-reactions').textContent = err.message || 'Não foi possível carregar o catálogo.'; });
  }
  $('community-reactions').addEventListener('click', function (event) {
    var button = event.target.closest('[data-reaction-id][data-rating]');
    if (!button) return;
    var reactionId = button.getAttribute('data-reaction-id');
    var rating = Number(button.getAttribute('data-rating'));
    Array.prototype.forEach.call($('community-reactions').querySelectorAll('button'), function (b) { b.disabled = true; });
    api('api/karma/reactions/' + reactionId + '/rating', { method: 'POST', body: { rating: rating } })
      .then(function () { return loadCommunityReactions(); })
      .catch(function (err) { toast(err.message || 'Não foi possível registrar a avaliação.'); })
      .then(function () { Array.prototype.forEach.call($('community-reactions').querySelectorAll('button'), function (b) { b.disabled = false; }); });
  });

  function loadReactions() {
    return api('api/karma/reactions?mine=1').then(function (d) {
      var list = d.reactions || [];
      $('reaction-list').innerHTML = list.length ? list.map(function (r) {
        return '<article class="reaction-entry"><div><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(r.title) + '</a><small>' + esc(r.platform) + ' · ' + esc(r.status) + '</small></div>' +
          '<p>' + esc(r.note || '') + '</p><div class="reaction-entry__stats">' +
          '<span>' + esc(r.positive_count || 0) + ' avaliações positivas</span>' +
          '<span>média ' + Number(r.rating_avg || 0).toFixed(1) + '/5</span>' +
          '<span>' + esc(r.rating_count || 0) + ' avaliações</span></div></article>';
      }).join('') : '<p class="pmuted">Você ainda não enviou nenhuma reação.</p>';
    }).catch(function (err) { $('reaction-list').textContent = err.message || 'Não foi possível carregar as reações.'; });
  }
  $('reaction-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var btn = $('reaction-submit');
    btn.disabled = true;
    $('reaction-form-state').textContent = 'Enviando para validação…';
    api('api/karma/reactions', { method: 'POST', body: {
      url: $('reaction-url').value, title: $('reaction-title').value, note: $('reaction-note').value
    }}).then(function () {
      $('reaction-form').reset();
      $('reaction-form-state').textContent = 'Reação enviada. Ela ficará pendente até a equipe validar a originalidade e a qualidade.';
      return loadReactions();
    }).catch(function (err) {
      $('reaction-form-state').textContent = err.message || 'Não foi possível enviar a reação.';
    }).then(function () { btn.disabled = false; });
  });

  /* ==================== abas ==================== */
  Array.prototype.forEach.call(document.querySelectorAll('.ptab'), function (b) {
    b.addEventListener('click', function () {
      var tab = b.getAttribute('data-tab');
      Array.prototype.forEach.call(document.querySelectorAll('.ptab'), function (o) {
        o.classList.toggle('is-on', o === b);
      });
      Array.prototype.forEach.call(document.querySelectorAll('.psec'), function (s) {
        s.classList.toggle('is-on', s.id === 'tab-' + tab);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ==================== select de musica ==================== */
  function buildSelect(host, onPick) {
    host.classList.add('pselect');
    host.innerHTML =
      '<button type="button" class="pselect__btn">' +
        '<span class="pselect__thumb"><img alt="" /></span>' +
        '<span class="pselect__label"><span class="pselect__title">Escolha uma música</span>' +
        '<span class="pselect__sub">covers da MAPHRA</span></span>' +
      '</button>' +
      '<div class="pselect__list" role="listbox"></div>';

    var btn = host.querySelector('.pselect__btn');
    var list = host.querySelector('.pselect__list');
    var thumb = host.querySelector('.pselect__thumb img');
    var title = host.querySelector('.pselect__title');
    var sub = host.querySelector('.pselect__sub');
    var value = '';

    function paint() {
      var s = songById(value);
      if (s) {
        thumb.src = coverUrl(s.id);
        thumb.alt = s.title;
        title.textContent = s.title;
        sub.textContent = s.song + ' — ' + s.artist;
      } else {
        thumb.removeAttribute('src');
        thumb.alt = '';
        title.textContent = 'Escolha uma música';
        sub.textContent = 'covers da MAPHRA';
      }
      host.setAttribute('data-value', value);
    }

    function paintList() {
      list.innerHTML = state.songs.map(function (s) {
        return '<button type="button" class="pselect__opt' + (s.id === value ? ' is-on' : '') +
          '" data-id="' + esc(s.id) + '" role="option">' +
          '<span class="pselect__thumb"><img src="' + esc(coverUrl(s.id)) + '" alt="" /></span>' +
          '<span class="pselect__label"><span class="pselect__title">' + esc(s.title) + '</span>' +
          '<span class="pselect__sub">' + esc(s.song) + ' — ' + esc(s.artist) + '</span></span>' +
          '</button>';
      }).join('');
      Array.prototype.forEach.call(list.querySelectorAll('.pselect__opt'), function (o) {
        o.addEventListener('click', function () {
          value = o.getAttribute('data-id');
          paint();
          paintList();
          host.classList.remove('is-open');
          if (onPick) onPick(value);
        });
      });
    }

    function onDocClick(ev) {
      if (!host.isConnected) { document.removeEventListener('click', onDocClick); return; }
      if (!host.contains(ev.target)) host.classList.remove('is-open');
    }
    var docBound = false;
    function bindDoc() {
      if (docBound) return;
      docBound = true;
      // registra no proximo tick: senao o mesmo clique que abriu o select fecha em seguida
      setTimeout(function () { document.addEventListener('click', onDocClick); }, 0);
    }
    btn.addEventListener('click', function () {
      bindDoc();
      var open = host.classList.toggle('is-open');
      if (open) paintList();
    });

    paint();
    return {
      get value() { return value; },
      set: function (v) { value = v; paint(); },
      open: function () { bindDoc(); paintList(); host.classList.add('is-open'); }
    };
  }

  /* ==================== ranking ==================== */
  function renderRank() {
    var html = state.order.map(function (id, i) {
      var s = songById(id) || { id: id, title: id, song: '', artist: '' };
      return '<li class="rank__row' + (i === 0 ? ' is-first' : '') + '">' +
        '<span class="rank__pos">' + (i + 1) + '</span>' +
        '<span class="rank__thumb"><img src="' + esc(coverUrl(s.id)) + '" alt="" /></span>' +
        '<span class="rank__main"><span class="rank__title">' + esc(s.title) + '</span>' +
        '<span class="rank__sub">' + esc(s.song) + ' — ' + esc(s.artist) + '</span></span>' +
        '<span class="rank__moves">' +
          '<button class="rank__btn" data-move="up" data-i="' + i + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir">▲</button>' +
          '<button class="rank__btn" data-move="down" data-i="' + i + '"' + (i === state.order.length - 1 ? ' disabled' : '') + ' aria-label="Descer">▼</button>' +
        '</span></li>';
    }).join('');
    $('rank').innerHTML = html;

    Array.prototype.forEach.call($('rank').querySelectorAll('[data-move]'), function (b) {
      b.addEventListener('click', function () {
        var i = Number(b.getAttribute('data-i'));
        var j = b.getAttribute('data-move') === 'up' ? i - 1 : i + 1;
        if (j < 0 || j >= state.order.length) return;
        var tmp = state.order[i];
        state.order[i] = state.order[j];
        state.order[j] = tmp;
        renderRank();
        markDirty();
      });
    });
  }

  function markDirty() {
    $('rank-state').textContent = 'Ordem alterada — clique em “Salvar ordem” para gravar.';
    $('rank-state').style.color = 'var(--amethyst-bright)';
  }

  $('rank-save').addEventListener('click', function () {
    var btn = this;
    btn.disabled = true;
    api('api/profile/ranking', { method: 'PUT', body: { order: state.order, rankingPublic: $('rank-public').checked } })
      .then(function () {
        $('rank-state').textContent = 'Ordem salva.';
        $('rank-state').style.color = 'var(--teal)';
        state.profile.rankingPublic = $('rank-public').checked;
        document.querySelectorAll('.ptab').forEach(function (tab) { tab.hidden = false; });
        toast('Ranking salvo');
      })
      .catch(function (err) { toast(err.message || 'nao foi possivel salvar'); })
      .then(function () { btn.disabled = false; });
  });

  /* ==================== artes ==================== */
  function renderArts() {
    if (!state.arts.length) {
      $('arts').innerHTML = '<div class="empty" style="grid-column:1/-1">Nenhuma arte ainda — envie a primeira.</div>';
      return;
    }
    $('arts').innerHTML = state.arts.map(function (a) {
      return '<figure class="art" style="margin:0">' +
        '<img src="api/profile/arts/' + esc(a.id) + '/img?v=' + esc(a.created_at || '') + '" alt="' + esc(a.filename || 'arte') + '" loading="lazy" />' +
        '<button class="art__del" type="button" data-del="' + esc(a.id) + '" aria-label="Remover">✕</button>' +
        '<figcaption class="art__name">' + esc(a.filename || 'arte') + '</figcaption>' +
        '</figure>';
    }).join('');
    Array.prototype.forEach.call($('arts').querySelectorAll('[data-del]'), function (b) {
      b.addEventListener('click', function () {
        api('api/profile/arts/' + b.getAttribute('data-del'), { method: 'DELETE' })
          .then(function () { toast('Arte removida'); loadArts(); })
          .catch(function (err) { toast(err.message || 'falhou'); });
      });
    });
  }

  function loadArts() {
    return api('api/profile/arts').then(function (d) {
      state.arts = d.arts || [];
      renderArts();
    });
  }

  function resizeImage(file, maxDim, quality) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  $('art-input').addEventListener('change', function () {
    var files = Array.prototype.slice.call(this.files || []);
    if (!files.length) return;
    toast('Enviando ' + files.length + ' arte(s)…');
    files.reduce(function (chain, file) {
      return chain.then(function () {
        return resizeImage(file, 1600, 0.85).then(function (dataUrl) {
          return api('api/profile/arts', {
            method: 'POST',
            body: { filename: file.name, mime: 'image/jpeg', data: dataUrl }
          });
        });
      });
    }, Promise.resolve())
      .then(function () { toast('Artes enviadas'); loadArts(); })
      .catch(function (err) { toast(err.message || 'falha no envio'); })
      .then(function () { $('art-input').value = ''; });
  });

  /* ==================== momentos ==================== */
  var momSelect = null;

  function renderMoments() {
    if (!state.moments.length) {
      $('moments').innerHTML = '<div class="empty">Nenhum momento definido ainda.</div>';
      return;
    }
    $('moments').innerHTML = state.moments.map(function (m) {
      return '<div class="moment" data-id="' + esc(m.id) + '">' +
        '<div class="moment__main">' +
          '<div class="moment__label">' + esc(m.label) + '</div>' +
          '<div class="moment__song">' + esc(m.song || 'sem música') + '</div>' +
        '</div>' +
        '<div class="moment__actions">' +
          '<button class="moment__btn" type="button" data-change="' + esc(m.id) + '">Trocar</button>' +
          '<button class="moment__btn" type="button" data-del="' + esc(m.id) + '">✕</button>' +
        '</div></div>';
    }).join('');

    Array.prototype.forEach.call($('moments').querySelectorAll('[data-del]'), function (b) {
      b.addEventListener('click', function () {
        api('api/profile/moments/' + b.getAttribute('data-del'), { method: 'DELETE' })
          .then(function () { toast('Momento removido'); loadMoments(); })
          .catch(function (err) { toast(err.message || 'falhou'); });
      });
    });

    Array.prototype.forEach.call($('moments').querySelectorAll('[data-change]'), function (b) {
      b.addEventListener('click', function () {
        var row = b.closest('.moment');
        var id = b.getAttribute('data-change');
        var moment = state.moments.filter(function (m) { return m.id === id; })[0];
        if (!moment) return;
        var existing = row.nextElementSibling;
        if (existing && existing.classList.contains('moment-pick')) { existing.remove(); return; }
        var holder = document.createElement('div');
        holder.className = 'moment-pick';
        holder.style.margin = '-6px 0 8px';
        row.parentNode.insertBefore(holder, row.nextSibling);
        var sel = buildSelect(holder, function (coverId) {
          api('api/profile/moments/' + id, { method: 'PATCH', body: { label: moment.label, coverId: coverId } })
            .then(function () { holder.remove(); toast('Momento atualizado'); loadMoments(); })
            .catch(function (err) { toast(err.message || 'falhou'); });
        });
        sel.set(moment.cover_id || '');
        sel.open();
      });
    });
  }

  function loadMoments() {
    return api('api/profile/moments').then(function (d) {
      state.moments = d.moments || [];
      renderMoments();
    }).catch(function () {});
  }

  $('mom-add').addEventListener('click', function () {
    var label = $('mom-label').value.trim();
    if (!label) { toast('Diga o tipo do momento'); return; }
    if (!momSelect || !momSelect.value) { toast('Escolha uma música'); return; }
    api('api/profile/moments', { method: 'POST', body: { label: label, coverId: momSelect.value } })
      .then(function () {
        $('mom-label').value = '';
        momSelect.set('');
        toast('Momento adicionado');
        loadMoments();
      })
      .catch(function (err) { toast(err.message || 'falhou'); });
  });

  var countrySel = null;

  if (window.MaphraCountry && $('p-country')) {
    countrySel = window.MaphraCountry.create($('p-country'), { value: '' });
  }

  function checkAlias() {
    var el = $('p-nick');
    var alias = el.value.trim().toLowerCase();
    el.classList.remove('is-ok', 'is-bad');
    if (!alias) { updateNickHint(''); return; }
    if (alias.length < 3 || /[0-9]/.test(alias)) {
      el.classList.add('is-bad');
      updateNickHint('minimo de 3 letras, sem numeros');
      return;
    }
    fetch('api/alias/check?alias=' + encodeURIComponent(alias))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.available) {
          el.classList.add('is-ok');
          updateNickHint('alias disponivel: /' + alias);
        } else {
          el.classList.add('is-bad');
          updateNickHint((d && d.reason) || 'alias indisponivel');
        }
      })
      .catch(function () {});
  }

  $('p-nick').addEventListener('input', checkAlias);

  function updateNickHint(nick) {
    var el = $('p-nick-hint');
    if (!el) return;
    el.textContent = nick
      ? ('Seu perfil fica em /' + nick)
      : 'Escolha um nick: seu perfil fica em /seu-nick';
  }

  $('p-nick').addEventListener('input', function () {
    updateNickHint(this.value.trim().toLowerCase());
  });

  /* ==================== perfil ==================== */
  $('p-save').addEventListener('click', function () {
    var btn = this;
    btn.disabled = true;
    api('api/profile', {
      method: 'PUT',
      body: {
        displayName: $('p-name').value.trim(),
        bio: $('p-bio').value.trim(),
        alias: $('p-nick').value.trim().toLowerCase(),
        country: countrySel ? countrySel.value : undefined,
        isPrivate: $('p-private').checked
      }
    })
      .then(function (d) {
        toast('Perfil salvo');
        if (d.profile && d.profile.nick) {
          $('p-nick').value = d.profile.nick;
          updateNickHint(d.profile.nick);
        }
      })
      .catch(function (err) { toast(err.message || 'nao foi possivel salvar'); })
      .then(function () { btn.disabled = false; });
  });

  /* ==================== boot ==================== */
  function boot() {
    api('api/auth/me').then(function (d) {
      if (!d || !d.user) {
        $('gate').style.display = '';
        return;
      }
      state.user = d.user;
      $('perfil').style.display = '';
      return api('api/profile').then(function (p) {
        state.profile = p.profile;
        state.songs = p.songs || [];
        state.arts = p.arts || [];
        state.moments = p.moments || [];

        $('p-name').value = p.profile.displayName || '';
        $('p-bio').value = p.profile.bio || '';
        $('p-nick').value = p.profile.nick || '';
        updateNickHint(p.profile.nick || '');
        $('p-private').checked = !!p.profile.isPrivate;
        $('rank-public').checked = !!p.profile.rankingPublic;
        if (countrySel) countrySel.set(p.profile.country || '');
        $('p-email').textContent = p.profile.email || d.user.email;
        $('p-role').textContent = d.user.role === 'admin' ? 'administrador' : 'visitante';

        // ordem: o que foi salvo + o resto na ordem do site
        var known = {};
        state.songs.forEach(function (s) { known[s.id] = true; });
        var saved = (p.ranking || []).filter(function (id) { return known[id]; });
        var rest = state.songs.map(function (s) { return s.id; }).filter(function (id) {
          return saved.indexOf(id) === -1;
        });
        state.order = saved.concat(rest);

        loadKarma();
        loadReactions();
        loadCommunityReactions();
        renderRank();
        renderArts();
        renderMoments();
        momSelect = buildSelect($('mom-select'), function () {});
        if (!state.order.length) $('rank-state').textContent = 'Sem covers na lista.';
        var rankingComplete = saved.length === state.songs.length;
        if (!rankingComplete) {
          document.querySelectorAll('.ptab').forEach(function (tab) { if (tab.getAttribute('data-tab') !== 'ranking') tab.hidden = true; });
          document.querySelector('[data-tab="ranking"]').click();
          $('rank-state').textContent = 'Conclua o ranking de todos os covers para finalizar seu perfil. Você pode mantê-lo privado.';
        }
        if (new URLSearchParams(location.search).get('complete') === 'ranking') document.querySelector('[data-tab="ranking"]').click();
      });
    }).catch(function (err) {
      $('gate').style.display = '';
      $('gate-msg').textContent = 'Servidor fora do ar: ' + (err.message || '') +
        ' — rode o servidor Node para usar o perfil.';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
