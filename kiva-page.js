(function () {
  'use strict';
  var D, stage = document.getElementById('stage'), $ = function (id) { return document.getElementById(id); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [];
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function ready(fn) { var n = 0; (function w() { if (window.NakkieDrone && NakkieDrone.state && NakkieDrone._el) fn(); else if (n++ < 100) setTimeout(w, 50); })(); }

  ready(function () {
    D = NakkieDrone;

    /* tabs */
    var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
    function select(t) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).classList.toggle('on', on); });
      if (t.id === 't-play') D.say('Pick a toy.', 1800); if (t.id === 't-talk') D.trick('wave');
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) { var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1; if (j < 0) return; var n = tabs[(j + tabs.length) % tabs.length]; n.focus(); select(n); e.preventDefault(); });
    });

    /* talk: the same scripted chat as the Ask Kiva panel, with Kiva reacting and echoing short answers */
    D.chat($('talk'), {
      onThink: function () { D.trick('think'); },
      onAnswer: function (res) {
        D.trick(res.fallback ? 'shake' : 'nod');
        var first = (res.a.match(/^[^.!?]+[.!?]/) || [''])[0];
        if (first && first.length <= 70) D.say(first, 0);
      }
    });

    /* lead the way */
    var lead = $('g-lead');
    lead.addEventListener('click', function () {
      var on = lead.getAttribute('aria-pressed') !== 'true';
      lead.setAttribute('aria-pressed', on); lead.textContent = on ? 'On' : 'Off';
      D.setFollow(on ? 'tight' : 'lazy'); D.say(on ? "Lead the way. I'm right behind you." : 'Back to my own pace.', 1800); if (on) $('hint').textContent = 'Move your cursor over the stage.';
    });

    /* dress me up: SVG accessories ride on a layer that rotates with her body */
    var ACC = {
      glasses: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><g fill="none" stroke="#121019" stroke-width="1.1"><rect x="36.2" y="29.5" width="12" height="8.5" rx="3.4" fill="rgba(162,153,255,.18)"/><rect x="52" y="29.5" width="12" height="8.5" rx="3.4" fill="rgba(162,153,255,.18)"/><path d="M48.2 33.2h3.8"/></g></svg>',
      hat: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7AB8"/><stop offset="1" stop-color="#A299FF"/></linearGradient></defs><path d="M43 15 L50 -2 L57 15 Z" fill="url(#hg)" transform="translate(0 2)"/><circle cx="50" cy="0" r="2.4" fill="#FFB86B"/><path d="M43 15 Q50 17 57 15" stroke="#F4F1EA" stroke-width="1" fill="none" transform="translate(0 2)"/></svg>',
      bow: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><g transform="translate(50 62)"><path d="M0 0 L-8 -4 L-8 4 Z" fill="#A299FF"/><path d="M0 0 L8 -4 L8 4 Z" fill="#A299FF"/><rect x="-2" y="-2.4" width="4" height="4.8" rx="1.4" fill="#F4F1EA"/></g></svg>'
    };
    var worn = {};
    document.querySelectorAll('[data-acc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.acc, on = !worn[k]; worn[k] = on; b.setAttribute('aria-pressed', on);
        var node = D.layer.querySelector('[data-k=' + k + ']');
        if (on && !node) { node = document.createElement('div'); node.dataset.k = k; node.className = 'acc'; node.style.cssText = 'position:absolute;inset:0'; node.innerHTML = ACC[k]; D.layer.appendChild(node); }
        else if (!on && node) node.remove();
        if (on) { D.trick('happy'); D.say('Very professional. I love it.', 2200); }
      });
    });

    $('g-dance').addEventListener('click', function () { D.trick('dance'); D.say('This is my portfolio dance.', 2400); });

    /* catch the star */
    var play = $('g-star'), score = $('score'), tleft = $('time'), game = null;
    var STAR = '<svg viewBox="0 0 24 24"><path d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 8.7l7.1-.6z" fill="#FFD68C"/></svg>';
    function endGame() {
      if (!game) return; var n = game.score; game.stars.forEach(function (s) { s.el.remove(); }); cancelAnimationFrame(game.raf); clearInterval(game.spawn); game = null;
      stage.classList.remove('playing'); play.textContent = 'Play again'; D.setFollow(lead.getAttribute('aria-pressed') === 'true' ? 'tight' : 'lazy');
      var best = +(localStorage.getItem('kiva-best') || 0); if (n > best) { try { localStorage.setItem('kiva-best', n); } catch (e) {} }
      D.trick(n ? 'celebrate' : 'shake'); D.say(n + (n === 1 ? ' star! ' : ' stars! ') + 'Nakkie would be proud.', 3200);
      $('hint').textContent = 'Best: ' + Math.max(n, best) + ' stars.';
    }
    play.addEventListener('click', function () {
      if (game) { endGame(); return; }
      var B = stage.getBoundingClientRect();
      game = { score: 0, t0: performance.now(), stars: [], raf: 0, spawn: 0 };
      score.textContent = '0'; stage.classList.add('playing'); play.textContent = 'Stop'; D.setFollow('tight'); D.say('Catch them!', 1500);
      function spawn() {
        var el = document.createElement('div'); el.className = 'star'; el.innerHTML = STAR; stage.appendChild(el);
        game.stars.push({ el: el, x: 40 + Math.random() * (stage.clientWidth - 80), y: -20, vy: 90 + Math.random() * 90, ph: Math.random() * 6 });
      }
      game.spawn = setInterval(spawn, reduce ? 1100 : 750); spawn();
      (function loop(now) {
        if (!game) return;
        var left = Math.max(0, 30 - (now - game.t0) / 1000); tleft.textContent = Math.ceil(left);
        var c = D.center(), sr = stage.getBoundingClientRect(), cx = c.x - sr.left, cy = c.y - sr.top, H = stage.clientHeight;
        for (var i = game.stars.length - 1; i >= 0; i--) {
          var s = game.stars[i]; s.y += s.vy / 60; s.x += Math.sin(now / 600 + s.ph) * 0.4;
          s.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + s.y.toFixed(1) + 'px,0) rotate(' + (now / 8 % 360).toFixed(0) + 'deg)';
          if (Math.hypot(s.x - cx, s.y - cy) < 60) { game.score++; score.textContent = game.score; s.el.remove(); game.stars.splice(i, 1); D.trick('happy'); if (game.score % 5 === 0) D.say(['Nice!', 'On fire.', 'Smooth.'][game.score / 5 % 3 | 0], 1200); }
          else if (s.y > H + 30) { s.el.remove(); game.stars.splice(i, 1); }
        }
        if (left <= 0) { endGame(); return; }
        game.raf = requestAnimationFrame(loop);
      })(performance.now());
    });

    /* find Kiva (hide and seek) */
    var seek = $('g-seek'), cardsEl = $('cards'), hidden = -1, seeking = false;
    seek.addEventListener('click', function () {
      if (seeking) return; seeking = true; seek.disabled = true;
      cardsEl.hidden = false; cardsEl.innerHTML = '';
      for (var i = 0; i < 3; i++) { var b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.textContent = 'Card ' + (i + 1); b.dataset.i = i; b.setAttribute('aria-label', 'Card ' + (i + 1) + '. Is Kiva behind it?'); cardsEl.appendChild(b); }
      hidden = Math.floor(Math.random() * 3);
      D.say('Watch closely...', 1400);
      later(function () { var r = cardsEl.children[hidden].getBoundingClientRect(); D.vanishTo(r.left + r.width / 2, r.top + r.height / 2); D.say('Okay, hiding. No peeking.', 1600); }, 900);
    });
    cardsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.card'); if (!b || !seeking || b.disabled) return;
      var i = +b.dataset.i;
      if (i === hidden) {
        var r = b.getBoundingClientRect(); D.appearAt(r.left + r.width / 2, r.top - 20); [].forEach.call(cardsEl.children, function (c) { c.disabled = true; });
        later(function () { D.trick('celebrate'); D.say('Found me! Again?', 2600); seek.textContent = 'Again'; }, 700);
        later(function () { cardsEl.hidden = true; seeking = false; seek.disabled = false; }, 2600);
      } else { b.classList.add('miss'); b.disabled = true; D.say(Math.abs(i - hidden) === 1 ? 'Nope. Warmer though.' : 'Nope. Cold.', 1600); }
    });

    D.say(NakkieDrone.LINES.hello[0], 3000);
  });
})();
