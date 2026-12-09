/* Kiva sound: the site's sound identity.
   Off until the visitor turns it on with the speaker button in the header.
   The choice is remembered on this device (localStorage "nk-sound").
   Nothing ever plays on page load; sounds load only after sound is turned on.
   Sounds were synthesized for this site (see /mnt/project-files/brand/sound/). */
(function (w, d) {
  'use strict';
  var AC = w.AudioContext || w.webkitAudioContext;
  if (!AC || !w.fetch || !d.querySelector) return;

  var KEY = 'nk-sound';
  var MASTER = 0.55;
  /* name: gain. Files are snd-<name>.mp3 at the site root. */
  var SOUNDS = {
    'kiva-chime': .8, 'sound-off': .6, 'tap': .32, 'hover': .16,
    'kiva-boop': .55, 'kiva-hmm': .55, 'kiva-giggle': .5, 'kiva-talk': .32,
    'menu-open': .5, 'menu-close': .5, 'sent': .7
  };
  var KIVA = ['kiva-boop', 'kiva-hmm', 'kiva-giggle'];
  var mm = function (q) { return w.matchMedia && w.matchMedia(q).matches; };
  var reduce = mm('(prefers-reduced-motion: reduce)');
  var finePointer = mm('(hover: hover) and (pointer: fine)');

  var on = false, ctx = null, out = null, buffers = {}, loading = null, kivaTurn = 0, last = {};
  try { on = w.localStorage.getItem(KEY) === '1'; } catch (e) {}

  function context() {
    if (!ctx) {
      ctx = new AC();
      out = ctx.createGain(); out.gain.value = MASTER; out.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function loadOne(name) {
    return fetch('/snd-' + name + '.mp3').then(function (r) { return r.arrayBuffer(); })
      .then(function (a) {
        return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); });
      })
      .then(function (b) { buffers[name] = b; }, function () {});
  }
  function load() {
    if (loading) return loading;
    context();
    /* the chime first (it answers the toggle), then the rest */
    loading = loadOne('kiva-chime').then(function () {
      return Promise.all(Object.keys(SOUNDS).filter(function (n) { return n !== 'kiva-chime'; }).map(loadOne));
    });
    return loading;
  }
  function play(name, opts) {
    if (!on || !ctx || d.hidden) return;
    var b = buffers[name]; if (!b) return;
    opts = opts || {};
    var now = ctx.currentTime, gap = opts.gap || 0.04;
    if (last[name] && now - last[name] < gap) return; /* no machine-gun repeats */
    last[name] = now;
    var src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = b;
    src.playbackRate.value = opts.rate || 1;
    g.gain.value = SOUNDS[name] * (opts.gain || 1);
    src.connect(g); g.connect(out); src.start();
  }
  function vary() { return 0.96 + Math.random() * 0.08; }

  /* ---------- the toggle ---------- */
  var css = '' +
    '.nk-sound{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 44px;' +
    'border-radius:999px;border:1px solid var(--line,rgba(244,241,234,.12));background:transparent;color:inherit;cursor:pointer;' +
    'transition:border-color .3s,background-color .3s,transform .3s}' +
    '.nk-sound:hover{border-color:currentColor}' +
    '.nk-sound:focus-visible{outline:2px solid var(--lilac,#A299FF);outline-offset:3px}' +
    '.nk-sound .nk-eq{display:flex;align-items:flex-end;gap:3px;height:16px}' +
    '.nk-sound .nk-eq i{display:block;width:3px;height:4px;border-radius:2px;background:currentColor;transition:height .35s cubic-bezier(.2,.8,.2,1),background .3s}' +
    '.nk-sound[aria-pressed="true"]{border-color:transparent;background:rgba(162,153,255,.16)}' +
    '.nk-sound[aria-pressed="true"] .nk-eq i{background:var(--grad,linear-gradient(#A299FF,#FF7AB8));animation:nk-eq 1.1s ease-in-out infinite}' +
    '.nk-sound[aria-pressed="true"] .nk-eq i:nth-child(2){animation-delay:-.35s}' +
    '.nk-sound[aria-pressed="true"] .nk-eq i:nth-child(3){animation-delay:-.7s}' +
    '.nk-sound[aria-pressed="true"] .nk-eq i:nth-child(4){animation-delay:-.2s}' +
    '@keyframes nk-eq{0%,100%{height:4px}50%{height:16px}}' +
    '.nk-sound-tip{position:absolute;top:calc(100% + 8px);left:50%;transform:translate(-50%,-4px);white-space:nowrap;font:600 .75rem/1 var(--f-body,system-ui);' +
    'padding:.45rem .6rem;border-radius:8px;background:var(--paper,#F4F1EA);color:var(--ink,#121019);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}' +
    '@media (hover:hover){.nk-sound:hover .nk-sound-tip{opacity:1;transform:translate(-50%,0)}}.nk-sound:focus-visible .nk-sound-tip{opacity:1;transform:translate(-50%,0)}' +
    '.nk-sound.nk-float{position:fixed;left:14px;bottom:14px;z-index:70;background:rgba(18,16,25,.7);backdrop-filter:blur(10px)}' +
    '.nk-sound.nk-float .nk-sound-tip{top:auto;bottom:calc(100% + 8px);left:0;transform:none}' +
    '@media (prefers-reduced-motion:reduce){.nk-sound[aria-pressed="true"] .nk-eq i{animation:none;height:10px}.nk-sound .nk-eq i:nth-child(2n){height:14px}}' +
    '@media print{.nk-sound{display:none}}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  var btn = d.createElement('button');
  btn.type = 'button';
  btn.className = 'nk-sound';
  btn.setAttribute('data-sound-toggle', '');
  btn.innerHTML = '<span class="nk-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
    '<span class="nk-sound-tip" aria-hidden="true"></span>';
  btn.setAttribute('aria-label', 'Sound');
  var tip = btn.querySelector('.nk-sound-tip');
  function paint() {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    tip.textContent = on ? 'Sound on' : 'Sound off';
  }
  paint();

  function mount() {
    var wrap = d.querySelector('.site-header .wrap');
    if (wrap) {
      var before = wrap.querySelector('.head-cta') || wrap.querySelector('.menu-btn');
      wrap.insertBefore(btn, before || null);
    } else {
      btn.classList.add('nk-float'); d.body.appendChild(btn);
    }
  }

  btn.addEventListener('click', function () {
    on = !on;
    try { w.localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    paint();
    if (on) {
      load().then(function () { play('kiva-chime'); });
    } else if (ctx && buffers['sound-off']) {
      /* one last soft goodbye, played past the off switch */
      on = true; play('sound-off'); on = false;
    }
  });

  /* A remembered "on" waits for the visitor's first tap or key press:
     browsers only let sound start from a real gesture, and we never play on load. */
  if (on) {
    var wake = function () {
      d.removeEventListener('pointerdown', wake, true);
      d.removeEventListener('keydown', wake, true);
      if (on) load();
    };
    d.addEventListener('pointerdown', wake, true);
    d.addEventListener('keydown', wake, true);
  }

  /* ---------- what makes a sound ---------- */
  var KIVA_SEL = '.nd-launch,.nd-hitbox';
  d.addEventListener('click', function (e) {
    if (!on || !ctx) return;
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('[data-sound-toggle]')) return;
    if (t.closest(KIVA_SEL)) {
      play(KIVA[kivaTurn++ % KIVA.length], { rate: vary(), gap: .15 });
      return;
    }
    var menu = t.closest('.menu-btn');
    if (menu) {
      setTimeout(function () {
        play(menu.getAttribute('aria-expanded') === 'true' ? 'menu-open' : 'menu-close');
      }, 0);
      return;
    }
    if (t.closest('a[href],button,[role="button"],summary,label,input[type="checkbox"],input[type="radio"]')) {
      play('tap', { rate: vary() });
    }
  }, true);

  if (finePointer && !reduce) {
    var hovered = null;
    d.addEventListener('pointerover', function (e) {
      if (!on || !ctx || e.pointerType !== 'mouse') return;
      var t = e.target.closest && e.target.closest('.btn,.magnetic,.nav-links a,.nav-resume,.nd-launch');
      if (!t || t === hovered) { if (!t) hovered = null; return; }
      hovered = t;
      play('hover', { rate: vary(), gap: .09 });
    }, { passive: true });
  }

  /* Kiva speaking (her bubble or a chat reply) and a sent message */
  function watch() {
    if (!w.MutationObserver) return;
    new MutationObserver(function (list) {
      if (!on || !ctx) return;
      for (var i = 0; i < list.length; i++) {
        var m = list[i], el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        if (!el) continue;
        if (m.type === 'attributes' && el.classList.contains('w-form-done')) {
          if (el.style.display === 'block') play('sent', { gap: 1 });
          continue;
        }
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n.nodeType === 1 && n.classList.contains('nk-msg') && n.classList.contains('k') && !n.classList.contains('nk-typing')) {
              play('kiva-talk', { rate: vary(), gap: .3 }); return;
            }
          }
        }
        if (el.closest && el.closest('.nd-bubble') && (m.type === 'childList' || m.type === 'characterData')) {
          play('kiva-talk', { rate: vary(), gap: .6 }); return;
        }
      }
    }).observe(d.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style'] });
  }

  /* go quiet when the tab is hidden */
  d.addEventListener('visibilitychange', function () {
    if (!ctx) return;
    if (d.hidden) ctx.suspend(); else if (on) ctx.resume();
  });

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { mount(); watch(); });
  else { mount(); watch(); }
})(window, document);
