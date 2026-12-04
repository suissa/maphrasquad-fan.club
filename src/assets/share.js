/**
 * maphrasquad — cartao de post da timeline + compartilhamento social
 *
 * X e Facebook abrem o intent oficial da rede. Instagram e TikTok nao
 * aceitam compartilhamento direto pelo navegador: a legenda (com o link do
 * post) e copiada para voce colar no app.
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return 'agora';
    if (s < 3600) return 'há ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'há ' + Math.floor(s / 3600) + ' h';
    if (s < 2592000) return 'há ' + Math.floor(s / 86400) + ' d';
    return d.toLocaleDateString('pt-BR');
  }

  var VIS_LABEL = { public: 'público', friends: 'somente amigos', private: 'só eu' };

  function buttons() {
    return '<button type="button" class="tl-share__btn" data-share="x" title="Compartilhar no X">X</button>' +
      '<button type="button" class="tl-share__btn" data-share="facebook" title="Compartilhar no Facebook">f</button>' +
      '<button type="button" class="tl-share__btn" data-share="instagram" title="Compartilhar no Instagram">ig</button>' +
      '<button type="button" class="tl-share__btn" data-share="tiktok" title="Compartilhar no TikTok">tt</button>';
  }

  function card(post, opts) {
    opts = opts || {};
    var nick = opts.nick || '';
    var rawBody = post.body || '';
    var tags = (rawBody.match(/#[A-Za-z0-9_-]+/g) || []).map(function (tag) { return tag.slice(1); });
    var bodyHtml = esc(rawBody).replace(/#([A-Za-z0-9_-]+)/g, '<a class="tl-hashtag" href="/buscar.html?q=%23$1">#$1</a>');
    var body = rawBody ? '<p class="tl-post__body">' + bodyHtml + '</p>' : '';
    var media = '';
    if (post.artId && nick) {
      media = '<div class="tl-post__art"><img src="/api/profiles/' + encodeURIComponent(nick) +
        '/arts/' + encodeURIComponent(post.artId) + '/img" alt="arte" loading="lazy" /></div>';
    } else if (post.songId) {
      media = '<div class="tl-post__cover"><img src="/assets/covers/' + encodeURIComponent(post.songId) +
        '.jpg" alt="capa" loading="lazy" /></div>';
    }
    var owner = '';
    if (opts.isOwner) {
      owner = '<div class="tl-post__owner">' +
        '<select class="tl-vis-select" data-vis="' + esc(post.id) + '" aria-label="Visibilidade do post">' +
          '<option value="public"' + (post.visibility === 'public' ? ' selected' : '') + '>Público</option>' +
          '<option value="friends"' + (post.visibility === 'friends' ? ' selected' : '') + '>Somente amigos</option>' +
          '<option value="private"' + (post.visibility === 'private' ? ' selected' : '') + '>Só eu</option>' +
        '</select>' +
        '<button type="button" class="tl-btn tl-btn--ghost" data-del="' + esc(post.id) + '">Excluir</button>' +
        '</div>';
    }
    return '<article class="tl-post" id="post-' + esc(post.id) + '" data-id="' + esc(post.id) + '" data-searchable="' + esc([rawBody, tags.join(' ')].join(' ')) + '">' +
      '<header class="tl-post__head">' +
        '<span class="tl-post__when">' + esc(when(post.createdAt)) + '</span>' +
        '<span class="tl-badge tl-badge--' + esc(post.visibility) + '">' +
          esc(VIS_LABEL[post.visibility] || post.visibility) + '</span>' +
      '</header>' + body + media +
      '<footer class="tl-post__foot"><div class="tl-share">' + buttons() + '</div>' + owner + '</footer>' +
    '</article>';
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('não foi possível copiar'));
    });
  }

  function shareKit(postId) {
    return fetch('/api/timeline/' + encodeURIComponent(postId) + '/share', {
      headers: { Accept: 'application/json' }
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { error: 'resposta invalida' }; }
        if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
        return data;
      });
    });
  }

  function share(postId, network, toast) {
    return shareKit(postId).then(function (kit) {
      if (network === 'x' || network === 'facebook') {
        window.open(kit.networks[network], '_blank', 'noopener');
        return null;
      }
      return copy(kit.caption).then(function () {
        window.open(kit.networks[network], '_blank', 'noopener');
        if (toast) {
          toast('Legenda copiada — cole no ' + (network === 'instagram' ? 'Instagram' : 'TikTok'));
        }
        return null;
      });
    });
  }

  window.MaphraShare = {
    card: card,
    buttons: buttons,
    when: when,
    copy: copy,
    share: share,
    bind: function (host, toast) {
      Array.prototype.forEach.call(host.querySelectorAll('[data-share]'), function (btn) {
        btn.addEventListener('click', function () {
          var post = btn.closest ? btn.closest('.tl-post') : null;
          if (!post) return;
          share(post.getAttribute('data-id'), btn.getAttribute('data-share'), toast).catch(function (err) {
            if (toast) toast(err.message || 'não foi possível compartilhar');
          });
        });
      });
    }
  };
})();
