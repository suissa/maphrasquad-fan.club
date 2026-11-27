/**
 * maphrasquad-br — conta do visitante (entrar / criar conta / preferencias)
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var elAuth = $('auth'), elLogged = $('logged'), elErr = $('auth-error');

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
  function showError(msg) {
    elErr.textContent = msg;
    elErr.classList.add('is-on');
  }

  /* abas */
  Array.prototype.forEach.call(document.querySelectorAll('#tabs .chip'), function (c) {
    c.addEventListener('click', function () {
      var tab = c.getAttribute('data-tab');
      Array.prototype.forEach.call(document.querySelectorAll('#tabs .chip'), function (o) {
        o.classList.toggle('is-on', o === c);
      });
      $('form-login').style.display = tab === 'login' ? '' : 'none';
      $('form-register').style.display = tab === 'register' ? '' : 'none';
      elErr.classList.remove('is-on');
    });
  });

  /* entrar */
  $('form-login').addEventListener('submit', function (ev) {
    ev.preventDefault();
    elErr.classList.remove('is-on');
    var btn = $('btn-login');
    btn.disabled = true;
    api('api/auth/login', { method: 'POST', body: { email: $('email').value.trim(), password: $('senha').value } })
      .then(function (d) { show(d); })
      .catch(function (err) { showError(err.message || 'nao foi possivel entrar'); })
      .then(function () { btn.disabled = false; });
  });

  /* criar conta */
  $('form-register').addEventListener('submit', function (ev) {
    ev.preventDefault();
    elErr.classList.remove('is-on');
    var btn = $('btn-register');
    btn.disabled = true;
    api('api/auth/register', {
      method: 'POST',
      body: { name: $('r-name').value.trim(), email: $('r-email').value.trim(), password: $('r-senha').value }
    })
      .then(function (d) { show(d); toast('Conta criada!'); })
      .catch(function (err) { showError(err.message || 'nao foi possivel criar a conta'); })
      .then(function () { btn.disabled = false; });
  });

  function show(d) {
    if (!d || !d.user) return;
    elAuth.style.display = 'none';
    elLogged.style.display = '';
    // aplica as preferencias da conta no documento
    var p = d.prefs || {};
    if (p.theme) {
      document.documentElement.setAttribute('data-theme', p.theme);
      try { localStorage.setItem('maphra-theme', p.theme); } catch (e) {}
    }
    if (p.lang) {
      document.documentElement.setAttribute('lang', p.lang);
      try { localStorage.setItem('maphara-lang', p.lang); } catch (e) {}
    }
    $('me-name').textContent = d.user.name || d.user.email;
    $('me-email').textContent = d.user.email;
    var p = d.prefs || {};
    $('sel-theme').value = p.theme || document.documentElement.getAttribute('data-theme') || 'gothic';
    $('sel-lang').value = p.lang || String(document.documentElement.lang || 'pt').slice(0, 2);
  }

  $('logout').addEventListener('click', function () {
    api('api/auth/logout', { method: 'POST' }).catch(function () {}).then(function () {
      elLogged.style.display = 'none';
      elAuth.style.display = '';
      $('senha').value = '';
      $('r-senha').value = '';
    });
  });

  function savePrefs(patch) {
    return api('api/prefs', { method: 'POST', body: { visitorId: null, prefs: patch } })
      .then(function () { toast('Preferencia salva'); })
      .catch(function (err) { toast(err.message || 'nao foi possivel salvar'); });
  }

  $('sel-theme').addEventListener('change', function () {
    var v = this.value;
    document.documentElement.setAttribute('data-theme', v);
    try { localStorage.setItem('maphra-theme', v); } catch (e) {}
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: v } }));
    savePrefs({ theme: v });
  });

  $('sel-lang').addEventListener('change', function () {
    var v = this.value;
    document.documentElement.setAttribute('lang', v);
    try { localStorage.setItem('maphara-lang', v); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: v } }));
    savePrefs({ lang: v });
  });

  api('api/auth/me').then(function (d) {
    if (d && d.user) show(d);
  }).catch(function (err) {
    showError('API indisponivel: ' + (err.message || '') + ' — o servidor Node precisa estar rodando.');
  });
})();
