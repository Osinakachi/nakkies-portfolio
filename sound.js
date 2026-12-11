/* Kiva sound: the site's sound identity.
   Off until the visitor turns it on with the speaker button in the header.
   The choice is remembered on this device (localStorage "nk-sound").
   Sounds load only after sound is turned on. Once on, the music carries on from page to page.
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

  /* ---------- background music: "Late bloom", a 76 bpm mellow lo-fi groove (16 bars, seamless)
     with the chime motif as its hook ---------- */
  var MUSIC_GAIN = 0.3, LOOP = 50.5263, POS = 'nk-music-pos';
  var music = null, musicBuf = null, musicGain = null, musicAt = 0, musicLoading = null;
  function loadMusic() {
    if (!musicLoading) {
      musicLoading = fetch('/snd-music.mp3').then(function (r) { return r.arrayBuffer(); })
        .then(function (a) { return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); }); })
        .then(function (b) { musicBuf = b; }, function () { musicLoading = null; });
    }
    return musicLoading;
  }
  function musicPos() {
    return music ? (ctx.currentTime - musicAt) % Math.min(LOOP, musicBuf.duration) : 0;
  }
  /* Where the song should be now: the spot it reached on the last page, plus the time the
     next page took to load, so a page change feels like one continuous song. */
  function savedPlace(len) {
    try {
      var v = JSON.parse(w.sessionStorage.getItem(POS) || 'null');
      if (typeof v === 'number') return { at: v % len, fresh: false };
      if (!v || typeof v.p !== 'number') return null;
      var away = (Date.now() - v.t) / 1000;
      return { at: (v.p + (away > 0 && away < 60 ? away : 0)) % len, fresh: away >= 0 && away < 15 };
    } catch (e) { return null; }
  }
  function startMusic(delay) {
    loadMusic().then(function () {
      if (!on || !musicBuf || music || !ctx || ctx.state !== 'running') return;
      var len = Math.min(LOOP, musicBuf.duration), place = savedPlace(len);
      var from = place ? place.at : 0;
      var now = ctx.currentTime + (delay || 0);
      musicGain = ctx.createGain(); musicGain.connect(out);
      musicGain.gain.setValueAtTime(0, now);
      /* carrying on from the last page: a quick swell; a fresh start: a slow one */
      musicGain.gain.linearRampToValueAtTime(MUSIC_GAIN, now + (place && place.fresh ? .35 : 4));
      music = ctx.createBufferSource(); music.buffer = musicBuf;
      music.loop = true; music.loopStart = 0; music.loopEnd = len;
      music.connect(musicGain); music.start(now, from);
      musicAt = now - from;
    });
  }
  function stopMusic() {
    if (!music) return;
    var now = ctx.currentTime, m = music;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(musicGain.gain.value, now);
    musicGain.gain.linearRampToValueAtTime(0, now + .8);
    m.stop(now + .85);
    music = null;
    try { w.sessionStorage.removeItem(POS); } catch (e) {}
  }
  /* carry the music's place from page to page, so it continues rather than restarts */
  w.addEventListener('pagehide', function () {
    if (music) try { w.sessionStorage.setItem(POS, JSON.stringify({ p: musicPos(), t: Date.now() })); } catch (e) {}
  });

  /* ---------- the toggle ---------- */
  var css = '' +
    '.nk-sound{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 44px;' +
    'border-radius:999px;border:1px solid var(--line,rgba(244,241,234,.12));background:transparent;color:inherit;cursor:pointer;' +
    'transition:border-color .3s,background-color .3s,transform .3s}' +
    '.nk-sound:hover{border-color:currentColor}' +
    '.nk-sound:focus-visible{outline:2px solid var(--lilac,#A299FF);outline-offset:3px}' +
    '.nk-sound .nk-spk{display:block;width:20px;height:20px;overflow:visible}' +
    '.nk-sound .nk-spk path{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.nk-sound .nk-spk .b{fill:currentColor}' +
    '.nk-sound .nk-spk .x{opacity:.85}' +
    '.nk-sound[aria-pressed="true"]{border-color:transparent;background:rgba(162,153,255,.16)}' +
    '.nk-sound .nk-eq{display:none;align-items:center;justify-content:center;gap:3px;height:16px}' +
    '.nk-sound .nk-eq i{display:block;width:3px;height:4px;border-radius:2px;background:var(--grad,linear-gradient(#A299FF,#FF7AB8));animation:nk-eq 1.1s ease-in-out infinite}' +
    '.nk-sound .nk-eq i:nth-child(2){animation-delay:-.35s}.nk-sound .nk-eq i:nth-child(3){animation-delay:-.7s}.nk-sound .nk-eq i:nth-child(4){animation-delay:-.2s}' +
    '@keyframes nk-eq{0%,100%{height:4px}50%{height:16px}}' +
    '.nk-sound[aria-pressed="true"] .nk-spk{display:none}.nk-sound[aria-pressed="true"] .nk-eq{display:flex}' +
    '.nk-sound-tip{position:absolute;top:calc(100% + 8px);left:50%;transform:translate(-50%,-4px);white-space:nowrap;font:600 .75rem/1 var(--f-body,system-ui);' +
    'padding:.45rem .6rem;border-radius:8px;background:var(--paper,#F4F1EA);color:var(--ink,#121019);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}' +
    '@media (hover:hover){.nk-sound:hover .nk-sound-tip{opacity:1;transform:translate(-50%,0)}}.nk-sound:focus-visible .nk-sound-tip{opacity:1;transform:translate(-50%,0)}' +
    '.nk-sound.nk-float{position:fixed;left:14px;bottom:14px;z-index:70;background:rgba(18,16,25,.7);backdrop-filter:blur(10px)}' +
    '.nk-sound.nk-float .nk-sound-tip{top:auto;bottom:calc(100% + 8px);left:0;transform:none}' +
    '@media (prefers-reduced-motion:reduce){.nk-sound .nk-eq i{animation:none;height:10px}.nk-sound .nk-eq i:nth-child(2n){height:14px}}' +
    '@media print{.nk-sound{display:none}}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  var btn = d.createElement('button');
  btn.type = 'button';
  btn.className = 'nk-sound';
  btn.setAttribute('data-sound-toggle', '');
  /* off: a speaker with a small cross; on: the moving equalizer bars */
  btn.innerHTML = '<svg class="nk-spk" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path class="b" d="M3.5 9.2h3.3l4.6-3.9c.5-.4 1.1 0 1.1.6v12.2c0 .6-.6 1-1.1.6l-4.6-3.9H3.5a1 1 0 0 1-1-1V10.2a1 1 0 0 1 1-1z"/>' +
    '<path class="x" d="M16 9.8l4.4 4.4M20.4 9.8L16 14.2"/></svg>' +
    '<span class="nk-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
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
      load().then(function () { return ctx.resume(); }).then(function () { play('kiva-chime'); startMusic(1.2); });
    } else if (ctx) {
      stopMusic();
      /* one last soft goodbye, played past the off switch */
      if (buffers['sound-off']) { on = true; play('sound-off'); on = false; }
    }
  });

  /* A remembered "on" picks the music straight back up on the next page. Chrome and Edge allow
     that after a click on the same site; Safari and Firefox insist on a fresh tap or key press
     on every page, so there the music waits for the first one (never on a scroll: browsers
     don't count scrolling). We never start sound for someone who hasn't turned it on. */
  if (on) {
    var GESTURES = ['pointerdown', 'pointerup', 'mousedown', 'click', 'keydown', 'touchend'];
    var started = false;
    var go = function () {
      if (started || !on || !ctx || ctx.state !== 'running') return;
      started = true;
      GESTURES.forEach(function (g) { d.removeEventListener(g, wake, true); });
      load(); startMusic(0);
    };
    var wake = function () { if (!on) return; context(); var r = ctx.resume(); if (r && r.then) r.then(go, function () {}); go(); };
    GESTURES.forEach(function (g) { d.addEventListener(g, wake, true); });
    context();
    loadMusic();
    if (ctx.onstatechange !== undefined) ctx.addEventListener('statechange', go);
    var tried = ctx.resume();
    if (tried && tried.then) tried.then(go, function () {});
    go();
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
