(function () {
  'use strict';

  var root = document.getElementById('official-updates-feed');
  var status = document.getElementById('official-updates-status');
  var retry = document.getElementById('official-updates-retry');
  if (!root || !status) return;

  var items = [];
  var allowed = {
    youtube: ['youtube.com', 'youtu.be', 'ytimg.com', 'ggpht.com'],
    instagram: ['instagram.com', 'cdninstagram.com', 'fbcdn.net', 'facebook.com'],
    tiktok: ['tiktok.com', 'tiktokcdn.com']
  };

  function isEnglish() {
    return document.documentElement.lang.toLowerCase().indexOf('en') === 0;
  }

  function text(pt, en) {
    return isEnglish() ? en : pt;
  }

  function safeUrl(value, platform) {
    try {
      var url = new URL(value);
      if (url.protocol !== 'https:') return null;
      var hosts = allowed[platform] || [];
      var host = url.hostname.toLowerCase();
      return hosts.some(function (domain) {
        return host === domain || host.slice(-(domain.length + 1)) === '.' + domain;
      }) ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  function node(tag, className, value) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (value != null) el.textContent = value;
    return el;
  }

  function render() {
    root.replaceChildren();
    if (!items.length) {
      root.appendChild(node('p', 'official-feed__empty',
        text('Nenhuma publicação oficial disponível no momento.', 'No official posts are available yet.')));
      return;
    }

    items.forEach(function (item) {
      var card = node('article', 'official-card');
      var platform = node('span', 'official-card__platform', String(item.platform || '').toUpperCase());
      var title = node('h2', 'official-card__title', item.title || text('Publicação oficial', 'Official post'));
      var meta = node('p', 'official-card__meta');
      var date = item.publishedAt ? new Date(item.publishedAt) : null;
      meta.textContent = date && !isNaN(date.getTime())
        ? date.toLocaleDateString(isEnglish() ? 'en-US' : 'pt-BR', { dateStyle: 'medium' })
        : text('Data não informada', 'Date unavailable');
      card.appendChild(platform);

      var imageUrl = safeUrl(item.thumbnailUrl, item.platform);
      if (imageUrl) {
        var image = node('img', 'official-card__image');
        image.src = imageUrl;
        image.alt = '';
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        card.appendChild(image);
      }

      card.appendChild(title);
      card.appendChild(meta);
      if (item.description) card.appendChild(node('p', 'official-card__description', item.description));
      var linkUrl = safeUrl(item.permalink, item.platform);
      if (linkUrl) {
        var link = node('a', 'official-card__link', text('Ver publicação original', 'View original post'));
        link.href = linkUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.appendChild(link);
      }
      root.appendChild(card);
    });
  }

  function load() {
    status.textContent = text('Carregando publicações oficiais…', 'Loading official posts…');
    if (retry) retry.hidden = true;
    fetch('/api/official-updates?limit=60', { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP_' + response.status);
        return response.json();
      })
      .then(function (payload) {
        items = Array.isArray(payload.items) ? payload.items : [];
        render();
        status.textContent = items.length
          ? text('Conteúdo público coletado das fontes oficiais configuradas.', 'Public content collected from configured official sources.')
          : text('As fontes oficiais ainda não foram configuradas ou não retornaram publicações.', 'Official sources are not configured yet or returned no posts.');
      })
      .catch(function () {
        status.textContent = text('Não foi possível carregar as publicações. Tente novamente.', 'Could not load posts. Please try again.');
        if (retry) retry.hidden = false;
      });
  }

  if (retry) retry.addEventListener('click', load);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  load();
}());
