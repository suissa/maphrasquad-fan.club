(function () {
  'use strict';

  var statusEl = document.getElementById('forum-status');
  var listEl = document.getElementById('forum-topics');
  var detailEl = document.getElementById('forum-detail');
  var filtersEl = document.getElementById('forum-filters');
  var createForm = document.getElementById('forum-create-form');
  var categorySelect = document.getElementById('forum-category');
  var page = 1;
  var pages = 1;
  var categories = [];

  function en() { return document.documentElement.lang.toLowerCase().indexOf('en') === 0; }
  function t(pt, english) { return en() ? english : pt; }
  function el(tag, cls, value) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = value;
    return node;
  }
  function date(value) {
    var parsed = value ? new Date(value) : null;
    return parsed && !isNaN(parsed.getTime())
      ? parsed.toLocaleString(en() ? 'en-US' : 'pt-BR', { dateStyle: 'medium', timeStyle: 'short' })
      : '';
  }
  function request(path, options) {
    return fetch(path, Object.assign({
      headers: { Accept: 'application/json' },
      credentials: 'same-origin'
    }, options || {})).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (body) {
        if (!response.ok) {
          var error = new Error(body.error || ('HTTP_' + response.status));
          error.status = response.status;
          throw error;
        }
        return body;
      });
    });
  }
  function message(value, error) {
    statusEl.textContent = value;
    statusEl.classList.toggle('is-error', !!error);
  }
  function button(label, cls, action) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', action);
    return b;
  }
  function categoryName(category) {
    var labels = {
      general: ['Geral', 'General'],
      music: ['Música e covers', 'Music and covers'],
      lyrics: ['Letras e significados', 'Lyrics and meanings'],
      'fan-art': ['Fan art e criações', 'Fan art and creations'],
      news: ['Novidades', 'News']
    };
    var pair = labels[category && category.id];
    return pair ? pair[en() ? 1 : 0] : (category && category.name) || '';
  }
  function authorName(author) {
    return author && (author.nick || author.name) || t('Fã', 'Fan');
  }
  function voteControls(targetType, item) {
    var controls = el('div', 'forum-votes');
    var up = button('▲', 'forum-vote', function () { vote(targetType, item, item.myVote === 1 ? 0 : 1); });
    up.setAttribute('aria-label', t('Votar a favor', 'Upvote'));
    up.setAttribute('aria-pressed', String(item.myVote === 1));
    var score = el('span', 'forum-votes__score', String(item.score || 0));
    var down = button('▼', 'forum-vote', function () { vote(targetType, item, item.myVote === -1 ? 0 : -1); });
    down.setAttribute('aria-label', t('Votar contra', 'Downvote'));
    down.setAttribute('aria-pressed', String(item.myVote === -1));
    controls.appendChild(up);
    controls.appendChild(score);
    controls.appendChild(down);
    return controls;
  }
  function vote(type, item, value) {
    request('/api/forum/votes', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetType: type, targetId: item.id, value: value })
    }).then(function (data) {
      item.myVote = data.vote.myVote;
      item.score = data.vote.score;
      item.voteCount = data.vote.voteCount;
      if (currentTopic) loadTopic(currentTopic.id);
      else loadTopics();
    }).catch(function (error) {
      message(error.status === 401
        ? t('Entre na sua conta para votar.', 'Sign in to vote.')
        : t('Não foi possível registrar o voto.', 'Could not save your vote.'), true);
    });
  }

  function reportControl(targetType, item) {
    var wrap = el('div', 'forum-report');
    var report = button(t('Denunciar', 'Report'), 'forum-report__button', function () {
      var reason = window.prompt(t('Motivo: spam, harassment, hate, sexual, violence, misinformation ou other', 'Reason: spam, harassment, hate, sexual, violence, misinformation or other'), 'other');
      if (!reason) return;
      reason = reason.trim().toLowerCase();
      var details = window.prompt(t('Detalhes adicionais (opcional)', 'Additional details (optional)'), '') || '';
      report.disabled = true;
      request('/api/forum/reports', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetType: targetType, targetId: item.id, reason: reason, details: details })
      }).then(function () {
        message(t('Denúncia enviada para análise da moderação.', 'Report sent to moderators.'));
      }).catch(function (error) {
        message(error.status === 401 ? t('Entre na sua conta para denunciar.', 'Sign in to report content.') : error.message, true);
      }).finally(function () { report.disabled = false; });
    });
    report.setAttribute('aria-label', t('Denunciar conteúdo', 'Report content'));
    wrap.appendChild(report);
    return wrap;
  }

  function renderTopics(result) {
    listEl.replaceChildren();
    pages = Math.max(1, Number(result.pages || 1));
    page = Number(result.page || 1);
    if (!result.topics || !result.topics.length) {
      listEl.appendChild(el('p', 'forum-empty', t('Nenhuma discussão encontrada. Seja a primeira pessoa a iniciar uma conversa.', 'No discussions found. Start the first conversation.')));
      return;
    }
    result.topics.forEach(function (topic) {
      var card = el('article', 'forum-topic-card');
      var link = el('a', 'forum-topic-card__title', topic.title);
      link.href = 'forum.html?topic=' + encodeURIComponent(topic.id);
      card.appendChild(link);
      var excerpt = el('p', 'forum-topic-card__excerpt', topic.body);
      card.appendChild(excerpt);
      var meta = el('p', 'forum-topic-card__meta',
        categoryName(topic.category) + ' · ' + authorName(topic.author) + ' · ' + date(topic.createdAt));
      card.appendChild(meta);
      var stats = el('div', 'forum-topic-card__stats');
      stats.appendChild(el('span', '', t('Respostas: ', 'Replies: ') + topic.replyCount));
      stats.appendChild(el('span', '', t('Votos: ', 'Votes: ') + topic.voteCount));
      stats.appendChild(voteControls('topic', topic));
      stats.appendChild(reportControl('topic', topic));
      card.appendChild(stats);
      listEl.appendChild(card);
    });
  }

  var currentTopic = null;
  function renderReplies(replies, container) {
    (replies || []).forEach(function (reply) {
      var card = el('article', 'forum-reply');
      var meta = el('p', 'forum-reply__meta', authorName(reply.author) + ' · ' + date(reply.createdAt));
      card.appendChild(meta);
      card.appendChild(el('p', 'forum-reply__body', reply.body));
      if (reply.status !== 'deleted') { card.appendChild(voteControls('reply', reply)); card.appendChild(reportControl('reply', reply)); }
      container.appendChild(card);
      if (reply.replies && reply.replies.length) {
        var nested = el('div', 'forum-replies__nested');
        renderReplies(reply.replies, nested);
        container.appendChild(nested);
      }
    });
  }

  function loadTopic(id) {
    currentTopic = { id: id };
    listEl.hidden = true;
    filtersEl.hidden = true;
    createForm.hidden = true;
    detailEl.hidden = false;
    document.getElementById('forum-pagination').hidden = true;
    detailEl.replaceChildren();
    message(t('Carregando discussão…', 'Loading discussion…'));
    Promise.all([
      request('/api/forum/topics/' + encodeURIComponent(id)),
      request('/api/forum/topics/' + encodeURIComponent(id) + '/replies')
    ]).then(function (results) {
      var topic = results[0].topic;
      var replies = results[1].replies || [];
      currentTopic = topic;
      detailEl.replaceChildren();
      detailEl.appendChild(button(t('← Voltar ao fórum', '← Back to forum'), 'forum-back', function () {
        history.pushState({}, '', 'forum.html');
        currentTopic = null;
        detailEl.hidden = true;
        document.getElementById('forum-pagination').hidden = false;
        listEl.hidden = false;
        filtersEl.hidden = false;
        createForm.hidden = false;
        loadTopics();
      }));
      detailEl.appendChild(el('p', 'forum-kicker', categoryName(topic.category)));
      detailEl.appendChild(el('h1', 'forum-detail__title', topic.title));
      detailEl.appendChild(el('p', 'forum-topic-card__meta', authorName(topic.author) + ' · ' + date(topic.createdAt)));
      detailEl.appendChild(el('p', 'forum-detail__body', topic.body));
      detailEl.appendChild(voteControls('topic', topic));
      detailEl.appendChild(reportControl('topic', topic));
      detailEl.appendChild(el('h2', 'forum-section-title', t('Respostas', 'Replies') + ' (' + topic.replyCount + ')'));
      var replyList = el('div', 'forum-replies');
      renderReplies(replies, replyList);
      detailEl.appendChild(replyList);
      var form = el('form', 'forum-reply-form');
      form.appendChild(el('label', '', t('Sua resposta', 'Your reply')));
      var input = document.createElement('textarea');
      input.name = 'body';
      input.required = true;
      input.maxLength = 12000;
      input.rows = 4;
      input.placeholder = t('Escreva uma resposta…', 'Write a reply…');
      form.appendChild(input);
      var submit = el('button', 'forum-submit', t('Enviar resposta', 'Post reply'));
      submit.type = 'submit';
      form.appendChild(submit);
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        submit.disabled = true;
        request('/api/forum/topics/' + encodeURIComponent(id) + '/replies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ body: input.value })
        }).then(function () {
          message(t('Resposta publicada.', 'Reply posted.'));
          loadTopic(id);
        }).catch(function (error) {
          message(error.status === 401
            ? t('Entre na sua conta para responder.', 'Sign in to reply.')
            : error.message, true);
          submit.disabled = false;
        });
      });
      detailEl.appendChild(form);
      message('');
    }).catch(function (error) {
      message(error.status === 404
        ? t('Esta discussão não existe ou não está disponível.', 'This discussion does not exist or is unavailable.')
        : t('Não foi possível carregar a discussão.', 'Could not load this discussion.'), true);
    });
  }

  function loadTopics() {
    currentTopic = null;
    detailEl.hidden = true;
    document.getElementById('forum-pagination').hidden = false;
    document.getElementById('forum-retry').hidden = true;
    listEl.hidden = false;
    filtersEl.hidden = false;
    createForm.hidden = false;
    message(t('Carregando discussões…', 'Loading discussions…'));
    var params = new URLSearchParams({
      page: String(page),
      limit: '20',
      sort: document.getElementById('forum-sort').value
    });
    var category = document.getElementById('forum-category-filter').value;
    var query = document.getElementById('forum-query').value.trim();
    if (category) params.set('category', category);
    if (query) params.set('q', query);
    request('/api/forum/topics?' + params.toString()).then(function (result) {
      renderTopics(result);
      message(result.total
        ? t(result.total + ' discussão(ões) encontradas.', result.total + ' discussion(s) found.')
        : t('Ainda não há discussões.', 'There are no discussions yet.'));
      document.getElementById('forum-page-label').textContent = t('Página ', 'Page ') + page + ' / ' + pages;
      document.getElementById('forum-prev').disabled = page <= 1;
      document.getElementById('forum-next').disabled = page >= pages;
    }).catch(function () {
      listEl.replaceChildren();
      listEl.appendChild(el('p', 'forum-empty', t('O fórum está temporariamente indisponível.', 'The forum is temporarily unavailable.')));
      document.getElementById('forum-retry').hidden = false;
      message(t('Falha ao carregar o fórum. Tente novamente.', 'Could not load the forum. Try again.'), true);
    });
  }

  function loadCategories() {
    return request('/api/forum/categories').then(function (data) {
      categories = data.categories || [];
      categorySelect.replaceChildren();
      document.getElementById('forum-category-filter').replaceChildren(
        new Option(t('Todas as categorias', 'All categories'), '')
      );
      categories.forEach(function (category) {
        categorySelect.add(new Option(categoryName(category), category.id));
        document.getElementById('forum-category-filter').add(new Option(categoryName(category), category.id));
      });
    });
  }

  createForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var submit = createForm.querySelector('button[type="submit"]');
    var data = new FormData(createForm);
    submit.disabled = true;
    request('/api/forum/topics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        categoryId: data.get('categoryId'),
        title: data.get('title'),
        body: data.get('body')
      })
    }).then(function (result) {
      history.pushState({}, '', 'forum.html?topic=' + encodeURIComponent(result.topic.id));
      loadTopic(result.topic.id);
      createForm.reset();
    }).catch(function (error) {
      message(error.status === 401
        ? t('Entre na sua conta para iniciar uma discussão.', 'Sign in to start a discussion.')
        : error.message, true);
    }).finally(function () { submit.disabled = false; });
  });

  document.getElementById('forum-search').addEventListener('click', function () {
    page = 1;
    loadTopics();
  });
  document.getElementById('forum-query').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') { event.preventDefault(); page = 1; loadTopics(); }
  });
  document.getElementById('forum-prev').addEventListener('click', function () {
    if (page > 1) { page--; loadTopics(); }
  });
  document.getElementById('forum-next').addEventListener('click', function () {
    if (page < pages) { page++; loadTopics(); }
  });
  document.getElementById('forum-retry').addEventListener('click', loadTopics);

  function routeFromUrl() {
    var id = new URLSearchParams(location.search).get('topic');
    if (id) loadTopic(id);
    else loadTopics();
  }
  window.addEventListener('popstate', routeFromUrl);
  new MutationObserver(function () {
    if (categories.length) {
      var selected = categorySelect.value;
      loadCategories().then(function () { categorySelect.value = selected; });
    }
    if (currentTopic) loadTopic(currentTopic.id);
    else loadTopics();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  loadCategories().then(routeFromUrl).catch(function () {
    message(t('Não foi possível carregar as categorias.', 'Could not load categories.'), true);
    routeFromUrl();
  });
}());
