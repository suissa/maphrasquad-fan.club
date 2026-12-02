/**
 * maphrasquad-br — modal de alias (apelido publico do fã).
 *
 * Regras: minimo de 3 letras, sem numeros, minusculo.
 * A disponibilidade e consultada em /api/alias/check:
 * borda verde enquanto o alias esta livre, vermelha quando ja existe.
 *
 * Uso: MaphraAlias.open({ onSubmit: function (alias) {} });
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function close(overlay) {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    document.removeEventListener('keydown', onKey);
  }

  function onKey(ev) {
    if (ev.key === 'Escape') {
      var ov = document.querySelector('.alias-overlay');
      if (ov) { close(ov); if (ov._onCancel) ov._onCancel(); }
    }
  }

  function open(opts) {
    opts = opts || {};
    var onSubmit = opts.onSubmit || function () {};
    var onCancel = opts.onCancel || function () {};
    var old = document.querySelector('.alias-overlay');
    if (old) close(old);

    var overlay = document.createElement('div');
    overlay.className = 'alias-overlay';
    overlay.innerHTML =
      '<div class="alias-modal" role="dialog" aria-modal="true">' +
      '<h2 class="alias-modal__title">' + esc(opts.title || 'Escolha seu alias') + '</h2>' +
      '<p class="alias-modal__sub">' + esc(opts.subtitle || 'Esse alias vira o endereço do seu perfil público.') + '</p>' +
      '<label class="alias-modal__label" for="alias-input">Alias</label>' +
      '<input class="alias-modal__input" id="alias-input" type="text" maxlength="32" autocomplete="off" spellcheck="false" placeholder="seu-alias" />' +
      '<p class="alias-modal__hint" id="alias-hint">Mínimo de 3 letras, sem números.</p>' +
      '<div class="alias-modal__actions">' +
      '<button type="button" class="alias-modal__btn" id="alias-cancel">Agora não</button>' +
      '<button type="button" class="alias-modal__btn alias-modal__btn--go" id="alias-go" disabled>Continuar</button>' +
      '</div></div>';
    overlay._onCancel = onCancel;
    document.body.appendChild(overlay);

    var input = overlay.querySelector('.alias-modal__input');
    var hint = overlay.querySelector('.alias-modal__hint');
    var go = overlay.querySelector('#alias-go');
    var cancel = overlay.querySelector('#alias-cancel');
    var timer = null;

    function setState(state, msg) {
      input.classList.remove('is-ok', 'is-bad');
      if (state) input.classList.add(state);
      hint.textContent = msg;
      go.disabled = state !== 'is-ok';
    }

    function check() {
      var alias = input.value.trim().toLowerCase();
      if (!alias) { setState('', 'Mínimo de 3 letras, sem números.'); return; }
      if (alias.length < 3) { setState('is-bad', 'Mínimo de 3 letras.'); return; }
      if (/[0-9]/.test(alias)) { setState('is-bad', 'O alias não pode ter números.'); return; }
      if (!/^[a-z][a-z_-]*$/.test(alias)) { setState('is-bad', 'Use apenas letras, - e _.'); return; }
      setState('', 'Verificando...');
      fetch('/api/alias/check?alias=' + encodeURIComponent(alias))
        .then(function (res) { return res.json(); })
        .then(function (d) {
          if (d && d.available) { setState('is-ok', 'Alias disponível: /' + alias); }
          else { setState('is-bad', (d && d.reason) ? d.reason : 'Alias indisponível.'); }
        })
        .catch(function () { setState('is-bad', 'Não foi possível verificar agora.'); });
    }

    input.addEventListener('input', function () {
      input.value = input.value.toLowerCase();
      clearTimeout(timer);
      timer = setTimeout(check, 250);
    });

    cancel.addEventListener('click', function () { close(overlay); onCancel(); });
    go.addEventListener('click', function () {
      var alias = input.value.trim().toLowerCase();
      if (!alias) return;
      close(overlay);
      onSubmit(alias);
    });

    document.addEventListener('keydown', onKey);
    setTimeout(function () { input.focus(); }, 60);
    return { close: function () { close(overlay); } };
  }

  window.MaphraAlias = { open: open };
})();