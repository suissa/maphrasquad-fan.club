/* maphrasquad — rankings da comunidade: analise tecnica, remix e mashup (issue #38) */
(function () {
  'use strict';

  var KINDS = ['technical_analysis', 'remix', 'mashup'];
  var VISITOR_KEY = 'maphra-visitor';
  var state = { kind: KINDS[0], items: [], song: '', focusId: '' };

  /**
   * Deep link vindo da busca universal (#71):
   * rankings.html?kind=remix&song=doomed&id=<uuid>
   * O id destaca o card mesmo quando ele nao esta no top 10 daquela aba.
   */
  (function readParams() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    var kind = params.get('kind');
    if (KINDS.indexOf(kind) >= 0) state.kind = kind;
    state.song = params.get('song') || '';
    state.focusId = params.get('id') || '';
  })();

  function en() { return document.documentElement.lang.toLowerCase().indexOf('en') === 0; }
  function t(pt, english) { return en() ? english : pt; }

  function el(tag, cls, value) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = value;
    return node;
  }

  function readLocal(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* modo privado */ }
  }
  function uuid() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function visitorId() {
    var id = readLocal(VISITOR_KEY);
    if (!id) { id = uuid(); writeLocal(VISITOR_KEY, id); }
    return id;
  }

  function request(path, options) {
    var opt = options || {};
    return fetch(path, {
      method: opt.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok) {
          var error = new Error(data.error || t('Falha na requisição', 'Request failed'));
          error.status = response.status;
          throw error;
        }
        return data;
      });
    });
  }

  function listEl() { return document.querySelector('[data-rankings-list]'); }
  function statusEl() { return document.querySelector('[data-rankings-status]'); }

  function message(text, isError) {
    var node = statusEl();
    if (!node) return;
    node.textContent = text || '';
    node.classList.toggle('is-error', Boolean(isError));
  }

  function stars(entry, onRate) {
    var wrap = el('div', 'rankings-stars');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', t('Avaliar de 1 a 5', 'Rate 1 to 5'));
    for (var value = 1; value <= 5; value += 1) {
      (function (starValue) {
        var button = el('button', 'rankings-star', '★');
        button.type = 'button';
        button.setAttribute('aria-label', String(starValue));
        if (entry.isMine) button.disabled = true;
        if (starValue <= entry.myStars) button.classList.add('is-active');
        else if (!entry.myStars && starValue <= Math.round(entry.average)) button.classList.add('is-average');
        button.addEventListener('click', function () { onRate(starValue); });
        wrap.appendChild(button);
      })(value);
    }
    return wrap;
  }

  function card(entry, index) {
    var article = el('article', 'rankings-card');
    if (entry.id === state.focusId) {
      article.classList.add('is-focus');
      article.setAttribute('aria-current', 'true');
    }
    var position = el('span', 'rankings-card__position', String(index + 1));
    var body = el('div', 'rankings-card__body');

    var title = el('a', 'rankings-card__title', entry.title);
    title.href = entry.url;
    title.target = '_blank';
    title.rel = 'noopener noreferrer';
    body.appendChild(title);

    var meta = el('p', 'rankings-card__meta', entry.author);
    if (entry.songKey) meta.textContent += ' · ' + entry.songKey;
    body.appendChild(meta);

    var score = el('p', 'rankings-card__score');
    score.appendChild(el('strong', '', entry.average ? entry.average.toFixed(1) : '—'));
    score.appendChild(el('span', '', ' / 5 · ' + entry.reviews + ' ' + (entry.reviews === 1 ? t('avaliação', 'rating') : t('avaliações', 'ratings'))));
    if (!entry.hasConsensus) score.appendChild(el('em', 'rankings-card__hint', ' ' + t('poucas avaliações', 'few ratings')));
    body.appendChild(score);

    if (entry.isMine) {
      body.appendChild(el('p', 'rankings-card__hint', t('seu envio — você não pode avaliar', 'your submission — you cannot rate it')));
    } else {
      body.appendChild(stars(entry, function (value) { rate(entry, value); }));
    }

    article.appendChild(position);
    article.appendChild(body);
    return article;
  }

  /**
   * Conteudo do deep link que nao esta no top 10: busca o detalhe e coloca no
   * topo da lista, sem alterar a ordem oficial dos demais.
   */
  function withFocus(items) {
    if (!state.focusId || items.some(function (item) { return item.id === state.focusId; })) return Promise.resolve(items);
    return request('api/rankings/content/' + state.focusId + '?visitorId=' + encodeURIComponent(visitorId()))
      .then(function (data) {
        var entry = data && data.entry;
        if (!entry || entry.kind !== state.kind) return items;
        return [entry].concat(items);
      })
      .catch(function () { return items; });
  }

  function render() {
    var container = listEl();
    if (!container) return;
    container.replaceChildren();
    if (!state.items.length) {
      container.appendChild(el('p', 'rankings-empty', t('Nenhum conteúdo avaliado nesta categoria ainda.', 'No rated content in this category yet.')));
      return;
    }
    state.items.forEach(function (entry, index) { container.appendChild(card(entry, index)); });
    var focused = container.querySelector('.rankings-card.is-focus');
    if (focused && focused.scrollIntoView) {
      focused.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  // Token da carga atual: uma resposta atrasada (troca de aba, filtro, nota)
  // nao pode sobrescrever a lista que o usuario esta vendo agora.
  var loadToken = 0;

  function load() {
    message(t('Carregando…', 'Loading…'));
    var token = ++loadToken;
    var query = '?limit=10&visitorId=' + encodeURIComponent(visitorId());
    if (state.song) query += '&song=' + encodeURIComponent(state.song);
    return request('api/rankings/' + state.kind + query)
      .then(function (data) {
        if (token !== loadToken) return;
        return withFocus(data.top || []).then(function (items) {
          if (token !== loadToken) return;
          state.items = items;
          message('');
          render();
        });
      })
      .catch(function (error) {
        if (token !== loadToken) return;
        state.items = [];
        render();
        message(error.status === 404 ? t('Música não encontrada.', 'Song not found.') : t('Não foi possível carregar o ranking.', 'Could not load the ranking.'), true);
      });
  }

  function rate(entry, value) {
    request('api/rankings/content/' + entry.id + '/rating', {
      method: 'POST',
      body: { stars: value, visitorId: visitorId() }
    }).then(function () {
      // a mensagem vem DEPOIS do reload: load() limpa o status ao terminar,
      // entao avisar antes fazia o aviso sumir no mesmo instante
      return load().then(function () {
        message(t('Avaliação registrada.', 'Rating saved.'));
      });
    }).catch(function (error) {
      message(error.message, true);
    });
  }

  /** Musicas escolhidas no select multiplo, na ordem do catalogo. */
  function chosenSongs(form) {
    var select = form.elements.songKeys;
    if (!select) return [];
    var options = select.options || [];
    var picked = [];
    for (var i = 0; i < options.length; i += 1) {
      if (options[i].selected && options[i].value) picked.push(options[i].value);
    }
    return picked;
  }

  function submit(form) {
    // Musicas sao opcionais: o conteudo e sempre um video, e um mashup pode
    // citar varias faixas sem obrigar nenhuma marcacao.
    var songs = chosenSongs(form);
    var data = {
      title: form.elements.title.value.trim(),
      author: form.elements.author.value.trim(),
      url: form.elements.url.value.trim(),
      songKey: songs.length > 0 ? songs[0] : null,
      songKeys: songs,
      visitorId: visitorId()
    };
    request('api/rankings/' + state.kind, { method: 'POST', body: data }).then(function () {
      form.reset();
      return load().then(function () {
        message(t('Enviado para o ranking.', 'Submitted to the ranking.'));
      });
    }).catch(function (error) {
      message(error.message, true);
    });
  }

  /* O seletor do topo troca o idioma sem recarregar: os cards sao montados
   * com o idioma do momento, entao escuta o evento e remonta a lista. */
  document.addEventListener('langchange', function () {
    if (document.querySelector('[data-rankings-list]')) load();
  });

  function wire() {
    document.querySelectorAll('[data-rankings-tabs] [data-kind]').forEach(function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-kind') === state.kind);
      button.setAttribute('aria-selected', button.getAttribute('data-kind') === state.kind ? 'true' : 'false');
      button.addEventListener('click', function () {
        state.kind = button.getAttribute('data-kind');
        state.focusId = '';
        document.querySelectorAll('[data-rankings-tabs] [data-kind]').forEach(function (other) {
          other.classList.toggle('is-active', other === button);
        });
        load();
      });
    });

    var filter = document.querySelector('[data-rankings-song]');
    if (filter) {
      if (state.song) filter.value = state.song;
      filter.addEventListener('change', function () {
        state.song = filter.value;
        load();
      });
    }

    var form = document.querySelector('[data-rankings-form]');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        submit(form);
      });
    }

    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
