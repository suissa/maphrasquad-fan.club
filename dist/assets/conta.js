/**
 * maphrasquad — entrada 2FA passwordless (WhatsApp -> magic link -> passkey).
 *
 * Passos: pais de origem + WhatsApp -> link -> passkey -> alias (primeira vez).
 * A WebAuthn usa a API nativa do navegador (sem biblioteca).
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var elAuth = $('auth');
  var elLogged = $('logged');
  var elErr = $('auth-error');
  var state = { token: '', country: '', user: null, options: null };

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

  function clearError() {
    elErr.textContent = '';
    elErr.classList.remove('is-on');
  }

  /* ---------- WebAuthn (API nativa) ---------- */

  function b64url(buf) {
    var bytes = new Uint8Array(buf);
    var str = '';
    for (var i = 0; i < bytes.length; i += 1) str += String.fromCharCode(bytes[i]);
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function unb64url(value) {
    var pad = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
    while (pad.length % 4) pad += '=';
    var raw = atob(pad);
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
    return out;
  }

  function registrationToJson(cred) {
    return {
      id: cred.id,
      rawId: b64url(cred.rawId),
      type: cred.type,
      authenticatorAttachment: cred.authenticatorAttachment,
      clientExtensionResults: cred.getClientExtensionResults ? cred.getClientExtensionResults() : {},
      response: {
        clientDataJSON: b64url(cred.response.clientDataJSON),
        attestationObject: b64url(cred.response.attestationObject),
        transports: cred.response.getTransports ? cred.response.getTransports() : undefined
      }
    };
  }

  function authenticationToJson(cred) {
    return {
      id: cred.id,
      rawId: b64url(cred.rawId),
      type: cred.type,
      authenticatorAttachment: cred.authenticatorAttachment,
      clientExtensionResults: cred.getClientExtensionResults ? cred.getClientExtensionResults() : {},
      response: {
        clientDataJSON: b64url(cred.response.clientDataJSON),
        authenticatorData: b64url(cred.response.authenticatorData),
        signature: b64url(cred.response.signature),
        userHandle: cred.response.userHandle ? b64url(cred.response.userHandle) : undefined
      }
    };
  }

  function allowFrom(list) {
    return (list || []).map(function (c) {
      return { id: unb64url(c.id), type: c.type || 'public-key', transports: c.transports };
    });
  }

  /* ---------- pais ---------- */

  var countrySel = null;
  if (window.MaphraCountry) {
    countrySel = window.MaphraCountry.create($('country'), {
      value: '',
      onChange: function (code) { state.country = code; }
    });
  }

  /* ---------- passos ---------- */

  function showStep(id) {
    $('step-phone').style.display = id === 'step-phone' ? '' : 'none';
    $('step-sent').style.display = id === 'step-sent' ? '' : 'none';
  }

  $('btn-send').addEventListener('click', function () {
    clearError();
    var phone = String($('phone').value || '').replace(/\D/g, '');
    if (!countrySel || !countrySel.value) { showError('Escolha seu país de origem.'); return; }
    if (phone.length < 10) { showError('Informe seu WhatsApp com DDI e só dígitos.'); return; }
    var btn = this;
    btn.disabled = true;
    api('api/2fa/request', { method: 'POST', body: { phone: phone, country: countrySel.value } })
      .then(function (d) {
        state.token = String(d.devLink || '').split('#link=')[1] || '';
        $('sent-msg').textContent = d.sent
          ? 'Link enviado para o seu WhatsApp.'
          : 'Link gerado (WhatsApp não configurado neste ambiente).';
        if (d.devLink) {
          $('btn-devlink').style.display = '';
          $('btn-devlink').setAttribute('data-link', d.devLink);
        }
        showStep('step-sent');
      })
      .catch(function (err) { showError(err.message || 'não foi possível enviar o link'); })
      .then(function () { btn.disabled = false; });
  });

  $('btn-devlink').addEventListener('click', function () {
    var link = this.getAttribute('data-link') || '';
    state.token = link.split('#link=')[1] || '';
    try { history.replaceState(null, '', '#link=' + state.token); } catch (e) {}
    $('sent-msg').textContent = 'Link confirmado. Agora confirme sua passkey abaixo.';
    showStep('step-sent');
    preloadOptions();
  });

  $('btn-passkey').addEventListener('click', function () {
    clearError();
    var btn = this;
    btn.disabled = true;
    // a cerimonia precisa do gesto do usuario: se as opcoes ja estao em cache
    // a chamada acontece dentro do clique; senao buscamos e tentamos de novo.
    if (state.options) {
      runCeremony(state.options)
        .catch(function (err) { showError(err.message || 'não foi possível confirmar a passkey'); })
        .then(function () { btn.disabled = false; });
      return;
    }
    loadOptions()
      .then(function (d) { return runCeremony(d); })
      .catch(function (err) { showError(err.message || 'não foi possível confirmar a passkey'); })
      .then(function () { btn.disabled = false; });
  });

  function loadOptions() {
    if (!state.token) return Promise.reject(new Error('Abra o link recebido no WhatsApp primeiro.'));
    if (state.options) return Promise.resolve(state.options);
    return api('api/2fa/passkey/options', { method: 'POST', body: { token: state.token } })
      .then(function (d) { state.options = d; return d; });
  }

  function preloadOptions() {
    loadOptions().catch(function () {});
  }

  function runCeremony(d) {
    var opts = d.options || {};
    var promise;
    if (d.mode === 'registration') {
      promise = navigator.credentials.create({
        publicKey: {
          challenge: unb64url(opts.challenge),
          rp: { id: opts.rp.id, name: opts.rp.name },
          user: { id: unb64url(opts.user.id), name: opts.user.name, displayName: opts.user.displayName },
          pubKeyCredParams: opts.pubKeyCredParams,
          timeout: opts.timeout,
          attestation: opts.attestation,
          excludeCredentials: allowFrom(opts.excludeCredentials),
          authenticatorSelection: opts.authenticatorSelection,
          userVerification: opts.userVerification
        }
      });
    } else {
      promise = navigator.credentials.get({
        publicKey: {
          challenge: unb64url(opts.challenge),
          rpId: opts.rpId,
          allowCredentials: allowFrom(opts.allowCredentials),
          timeout: opts.timeout,
          userVerification: opts.userVerification
        }
      });
    }
    return promise.then(function (cred) {
      if (!cred) throw new Error('Passkey cancelada.');
      var payload = d.mode === 'registration' ? registrationToJson(cred) : authenticationToJson(cred);
      return api('api/2fa/passkey/verify', { method: 'POST', body: { token: state.token, credential: payload } });
    }).then(function (res) {
      state.user = res.user;
      if (res.country) state.country = res.country;
      if (res.needsAlias) askAlias(res);
      else showLogged(res, res.user && res.user.nick);
    });
  }

  /* ---------- primeira entrada: alias ---------- */

  function askAlias(res) {
    if (!window.MaphraAlias) { showLogged(res); return; }
    window.MaphraAlias.open({
      title: 'Escolha seu alias',
      subtitle: 'Seu perfil público vai ficar em /seu-alias.',
      onSubmit: function (alias) {
        api('api/profile/onboarding', {
          method: 'POST',
          body: { alias: alias, country: state.country || (countrySel ? countrySel.value : '') }
        })
          .then(function (d) {
            toast('Perfil criado: /' + d.profile.nick);
            showLogged(res, d.profile.nick);
          })
          .catch(function (err) {
            toast(err.message || 'não foi possível salvar o alias');
            askAlias(res);
          });
      }
    });
  }

  /* ---------- sessao ---------- */

  function showLogged(res, nick) {
    var u = (res && res.user) || state.user || {};
    elAuth.style.display = 'none';
    elLogged.style.display = '';
    $('me-name').textContent = u.name || u.nick || u.phone || u.email || '—';
    $('me-email').textContent = u.phone || u.email || '—';
    var link = $('me-perfil');
    var target = nick || u.nick;
    if (link) link.setAttribute('href', target ? '/' + target : 'index.html');
    api('api/profile').then(function (profile) {
      if (!profile.ranking || profile.ranking.length !== (profile.songs || []).length) {
        location.replace('/perfil.html?complete=ranking');
        return;
      }
      loadPrefs();
    }).catch(function () { loadPrefs(); });
  }

  function loadPrefs() {
    return api('api/auth/me').then(function (d) {
      if (!d || !d.user) return;
      state.user = d.user;
      var p = d.prefs || {};
      var normTheme = p.theme === 'cyber' ? 'cyberpunk' : (p.theme === 'goth' || p.theme === 'cyberpunk' || p.theme === 'thrash' ? p.theme : 'thrash');
      if (normTheme) document.documentElement.setAttribute('data-theme', normTheme);
      if (p.lang) document.documentElement.setAttribute('lang', p.lang);
      $('sel-theme').value = normTheme || document.documentElement.getAttribute('data-theme') || 'thrash';
      $('sel-lang').value = p.lang || String(document.documentElement.lang || 'pt').slice(0, 2);
    }).catch(function () {});
  }

  $('logout').addEventListener('click', function () {
    api('api/auth/logout', { method: 'POST' }).catch(function () {}).then(function () {
      elLogged.style.display = 'none';
      elAuth.style.display = '';
      showStep('step-phone');
    });
  });

  function savePrefs(patch) {
    return api('api/prefs', { method: 'POST', body: { visitorId: null, prefs: patch } })
      .then(function () { toast('Preferência salva'); })
      .catch(function (err) { toast(err.message || 'não foi possível salvar'); });
  }

  $('sel-theme').addEventListener('change', function () {
    var v = this.value;
    document.documentElement.setAttribute('data-theme', v);
    try { localStorage.setItem('maphra-theme', v); } catch (e) {}
    savePrefs({ theme: v });
  });

  $('sel-lang').addEventListener('change', function () {
    var v = this.value;
    document.documentElement.setAttribute('lang', v);
    try { localStorage.setItem('maphara-lang', v); } catch (e) {}
    savePrefs({ lang: v });
  });

  /* ---------- inicio ---------- */

  function init() {
    var hash = String(location.hash || '');
    var m = hash.match(/link=([A-Za-z0-9._-]+)/);
    if (m) {
      state.token = m[1];
      showStep('step-sent');
      $('sent-msg').textContent = 'Link confirmado. Agora confirme sua passkey abaixo.';
      preloadOptions();
      return;
    }
    api('api/auth/me').then(function (d) {
      if (d && d.user) showLogged({ user: d.user }, d.user.nick);
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
