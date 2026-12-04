// Anti-spam de los formularios: honeypot, tiempo mínimo y Cloudflare Turnstile (si hay site key).
// Uso: RLAntibot.attach(form) al mostrar el formulario; RLAntibot.fields(form) al enviarlo (promesa con t, website y token).
(function () {
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  var cfg = null, api = null;

  function config() {
    if (!cfg) cfg = fetch('/api/antibot').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    return cfg;
  }

  function turnstile() {
    if (!api) api = new Promise(function (ok, fail) {
      if (window.turnstile) return ok(window.turnstile);
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = function () { ok(window.turnstile); };
      s.onerror = fail;
      document.head.appendChild(s);
    });
    return api;
  }

  function attach(form) {
    if (!form || form._rl) return;
    var st = form._rl = { start: Date.now(), token: '', waiters: [], widget: null, ready: null };

    var hp = document.createElement('div');
    hp.setAttribute('aria-hidden', 'true');
    hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden';
    hp.innerHTML = '<label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
    form.appendChild(hp);

    function boot() {
      if (st.ready) return st.ready;
      st.ready = config().then(function (c) {
        if (!c || !c.siteKey) return false;
        return turnstile().then(function (ts) {
          var box = document.createElement('div');
          box.className = 'rl-captcha';
          var spot = form.querySelector('[type="submit"]');
          while (spot && spot.parentNode !== form) spot = spot.parentNode;
          form.insertBefore(box, spot || null);
          st.widget = ts.render(box, {
            sitekey: c.siteKey,
            language: lang,
            appearance: 'interaction-only',
            theme: 'auto',
            callback: function (tok) { st.token = tok; st.waiters.splice(0).forEach(function (w) { w(tok); }); },
            'expired-callback': function () { st.token = ''; },
            'error-callback': function () { st.token = ''; }
          });
          return true;
        });
      }).catch(function () { return false; });
      return st.ready;
    }

    form.addEventListener('focusin', boot, { once: true });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); boot(); } }, { rootMargin: '300px' });
      io.observe(form);
    } else boot();
    st.boot = boot;
  }

  function fields(form) {
    attach(form);
    var st = form._rl;
    var base = { t: Date.now() - st.start, website: (form.querySelector('[name="website"]') || {}).value || '' };
    return st.boot().then(function (on) {
      if (!on) return base;
      var tok = st.token ? Promise.resolve(st.token) : new Promise(function (ok) {
        st.waiters.push(ok);
        setTimeout(function () { ok(''); }, 15000);
      });
      return tok.then(function (t) { base.token = t; return base; });
    });
  }

  function reset(form) {
    var st = form && form._rl;
    if (st && st.widget !== null && window.turnstile) { st.token = ''; window.turnstile.reset(st.widget); }
  }

  window.RLAntibot = { attach: attach, fields: fields, reset: reset };
  var cf = document.getElementById('contact-form');
  if (cf) attach(cf);
})();
