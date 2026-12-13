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
      D.setFollow(on ? 'tight' : 'lazy'); D.say(on ? "Lead the way. I'm right behind you." : 'Back to my own pace.', 1800); $('hint').textContent = on ? 'Move your cursor or finger around the stage. Kiva follows.' : 'Drag me, tap me, or move your cursor. I follow.';
    });

    /* dress me up: real 3D pieces on her head and body when the 3D model is live (they turn and dance with her);
       on the sprite fallback, flat SVGs fitted to the sprite's eyes ride on the layer that rotates with her body */
    var ACC = {
      glasses: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><g fill="none" stroke="#0d0a12" stroke-width=".9" stroke-linecap="round"><rect x="38.9" y="30.7" width="8.8" height="6.6" rx="2.6" fill="rgba(217,212,255,.12)"/><rect x="52.2" y="30.7" width="8.8" height="6.6" rx="2.6" fill="rgba(217,212,255,.12)"/><path d="M47.7 33.2q2.25-1.3 4.5 0"/><path d="M38.9 33l-2.4.6"/><path d="M61 33l2.4.6"/></g></svg>',
      hat: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7AB8"/><stop offset="1" stop-color="#A299FF"/></linearGradient></defs><g transform="rotate(24 58 18)"><path d="M52 19 L58 3 L64 19 Z" fill="url(#hg)"/><circle cx="58" cy="3" r="2" fill="#E9BB5C"/><path d="M52 19 Q58 21 64 19" stroke="#F4F1EA" stroke-width="1.2" fill="none"/></g></svg>',
      bow: '<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><g transform="translate(50 57.5)"><path d="M0 0 L-6 -3.2 L-6 3.2 Z" fill="#A299FF"/><path d="M0 0 L6 -3.2 L6 3.2 Z" fill="#A299FF"/><rect x="-1.6" y="-1.9" width="3.2" height="3.8" rx="1.2" fill="#C9C2FF"/></g></svg>'
    };
    var worn = {};
    function flat(k, on) {
      var node = D.layer.querySelector('[data-k=' + k + ']');
      if (on && !node) { node = document.createElement('div'); node.dataset.k = k; node.className = 'acc'; node.style.cssText = 'position:absolute;inset:0'; node.innerHTML = ACC[k]; D.layer.appendChild(node); }
      else if (!on && node) node.remove();
    }
    function wear(k, on) {
      var in3d = D.accessory ? D.accessory(k, on) : false;
      flat(k, on && !in3d);
    }
    document.querySelectorAll('[data-acc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.acc, on = !worn[k]; worn[k] = on; b.setAttribute('aria-pressed', on);
        wear(k, on);
        if (on) { D.trick('happy'); D.say({ glasses: 'Reading glasses. I look smarter already.', hat: 'Party hat. Is it my birthday?', bow: 'Bow tie. Very professional.' }[k], 2200); }
      });
    });
    // on the sprite fallback her face shifts when she looks left or right; shift the flat glasses with it
    var sprites = [].slice.call(D._el.querySelectorAll('img'));
    if (sprites.length === 3) {
      var follow = function () { var g = D.layer.querySelector('[data-k=glasses]'); if (!g) return; var dx = sprites[1].style.display === 'block' ? -3.9 : sprites[2].style.display === 'block' ? 3.9 : 0; g.style.transform = 'translateX(' + dx + '%)'; };
      var mo = new MutationObserver(follow); sprites.forEach(function (im) { mo.observe(im, { attributes: true, attributeFilter: ['style'] }); });
      document.querySelector('[data-acc=glasses]').addEventListener('click', follow);
    }
    // if her 3D view drops to sprites mid-visit, move anything she's wearing onto the flat layer
    addEventListener('kiva:lite', function () { Object.keys(worn).forEach(function (k) { if (worn[k]) flat(k, true); }); });

    /* dance: a 10-second routine on a 120 bpm count (sway, bounce, spin, slide, shimmy, dip, pose) */
    var dance = $('g-dance'), dancing = 0;
    dance.addEventListener('click', function () {
      if (dancing) return;
      if (!D.accessory) { D.trick('dance'); D.say('This is my portfolio dance.', 2400); return; }   // older cached engine
      if (reduce) { D.trick('happy'); D.say('I dance on the inside. Motion is off on this device.', 2600); return; }
      dancing = 1; dance.disabled = true; dance.textContent = 'Dancing';
      D.trick('groove');
      [[0, 'Five, six, seven, eight.'], [4000, 'Signature spin.'], [7000, 'Little shimmy.'], [9000, 'And pose.']].forEach(function (l) { later(function () { D.say(l[1], 1600); }, l[0]); });
      later(function () { dancing = 0; dance.disabled = false; dance.textContent = 'Encore'; D.say('Thank you, thank you.', 1800); }, 10300);
    });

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
      if (hs.on) return;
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

    /* find Kiva (hide and seek): she hides behind one of several cards scattered over the stage (new layout every
       round, never the same spot twice in a row), then shuffles them. Two guesses and a countdown; every find adds
       a card, a faster shuffle and less time. The streak and best streak are kept on this device. */
    var seek = $('g-seek'), cardsEl = $('cards'), msg = $('seek-msg');
    var hs = { on: false, phase: '', cards: [], pos: [], hidden: -1, lastCell: -1, misses: 0, streak: 0, deadline: 0, tick: 0 };
    var best = +(localStorage.getItem('kiva-seek-best') || 0) || 0;
    function tell(t) { msg.textContent = t; }
    function shuffleArr(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function place(card, p) { card.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) rotate(' + p.r.toFixed(1) + 'deg)'; }
    function centerOf(i) { var r = hs.cards[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function labelCards() {
      // number the cards by where they sit now (left to right, top to bottom), so the numbers give nothing away
      var order = hs.cards.map(function (c, i) { return i; }).sort(function (a, b) { var pa = hs.pos[a], pb = hs.pos[b]; return Math.abs(pa.y - pb.y) > 40 ? pa.y - pb.y : pa.x - pb.x; });
      order.forEach(function (ci, n) { var c = hs.cards[ci]; c.textContent = n + 1; c.setAttribute('aria-label', 'Card ' + (n + 1) + '. Is Kiva behind it?'); c.style.order = n; });
    }
    function layout(n) {
      // 4 x 3 grid over the stage; pick n cells at random, then jitter each card inside its cell
      var W = stage.clientWidth, top = W < 560 ? 74 : 48, H = stage.clientHeight - top - 8, cols = W < 560 ? 3 : 4, rows = W < 560 ? 4 : 3, cw = W / cols, ch = H / rows;
      var w = Math.min(112, cw - 18, (ch - 18) / 1.3), h = w * 1.3, cells = shuffleArr(Array.from({ length: cols * rows }, function (_, i) { return i; }));
      // the card she hides behind must not sit in the same cell as last round
      if (cells.indexOf(hs.lastCell) > -1 && cells.indexOf(hs.lastCell) < n) { var k = cells.indexOf(hs.lastCell); cells.splice(k, 1); cells.push(hs.lastCell); }
      return { w: w, h: h, cells: cells.slice(0, n).map(function (c) {
        var cx = (c % cols) * cw, cy = top + Math.floor(c / cols) * ch;
        return { cell: c, x: cx + 9 + Math.random() * (cw - w - 18), y: cy + 9 + Math.random() * (ch - h - 18), r: Math.random() * 14 - 7 };
      }) };
    }
    function countdown() {
      var left = Math.max(0, (hs.deadline - performance.now()) / 1000); tleft.textContent = Math.ceil(left);
      if (left <= 0) { lose('Time! I was right here.'); return; }
      hs.tick = requestAnimationFrame(countdown);
    }
    function endRound() { cancelAnimationFrame(hs.tick); hs.cards.forEach(function (c) { c.disabled = true; }); }
    function finish(delay) {
      later(function () { cardsEl.hidden = true; cardsEl.innerHTML = ''; stage.classList.remove('seeking'); hs.on = false; seek.disabled = false; play.disabled = false; }, delay);
    }
    function reveal(i) { var c = centerOf(i); cardsEl.classList.add('reveal'); D.appearAt(c.x, c.y - 20); hs.cards[i].classList.add('found'); }
    function win() {
      endRound(); hs.phase = 'done'; reveal(hs.hidden);
      hs.streak++; if (hs.streak > best) { best = hs.streak; try { localStorage.setItem('kiva-seek-best', best); } catch (e) {} }
      score.textContent = hs.streak;
      var lines = ['Found me! Next round is harder.', 'Sharp eyes. One more card.', 'Okay, you are good. Faster now.', 'Are you doing user research on me?'];
      later(function () { D.trick('celebrate'); D.say(lines[Math.min(hs.streak - 1, lines.length - 1)], 2600); }, 650);
      tell('Streak ' + hs.streak + '. Best ' + best + '.'); seek.textContent = 'Next round';
      finish(2400);
    }
    function lose(line) {
      endRound(); hs.phase = 'done'; reveal(hs.hidden);
      var was = hs.streak; hs.streak = 0; score.textContent = '0';
      later(function () { D.trick('nod'); D.say(line, 2600); }, 650);
      tell((was ? 'Streak ended at ' + was + '. ' : '') + 'Best ' + best + '.'); seek.textContent = 'Try again';
      finish(2600);
    }
    function shuffle(swaps, ms, done) {
      if (!swaps || reduce) { done(); return; }
      cardsEl.style.setProperty('--swap', ms + 'ms');
      var i = Math.floor(Math.random() * hs.cards.length), j = (i + 1 + Math.floor(Math.random() * (hs.cards.length - 1))) % hs.cards.length;
      // swap where the two cards sit (and keep each card's own tilt). Kiva stays with her card.
      var pi = hs.pos[i], pj = hs.pos[j];
      hs.pos[i] = { x: pj.x, y: pj.y, r: pi.r, cell: pj.cell }; hs.pos[j] = { x: pi.x, y: pi.y, r: pj.r, cell: pi.cell };
      place(hs.cards[i], hs.pos[i]); place(hs.cards[j], hs.pos[j]);
      later(function () { shuffle(swaps - 1, ms, done); }, ms + 40);
    }
    seek.addEventListener('click', function () {
      if (hs.on || game) return; hs.on = true; seek.disabled = true; play.disabled = true; hs.misses = 0;
      var n = Math.min(4 + hs.streak, 9), swaps = Math.min(2 + hs.streak, 9), ms = Math.max(200, 520 - hs.streak * 55), secs = Math.max(4, 9 - hs.streak);
      var L = layout(n);
      cardsEl.innerHTML = ''; cardsEl.classList.remove('reveal'); cardsEl.hidden = false; stage.classList.add('seeking'); cardsEl.style.setProperty('--cw', L.w + 'px'); cardsEl.style.setProperty('--ch', L.h + 'px');
      hs.cards = []; hs.pos = L.cells;
      L.cells.forEach(function (p, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'spot'; b.dataset.i = i; b.disabled = true; place(b, p); cardsEl.appendChild(b); hs.cards.push(b); });
      labelCards();
      hs.hidden = Math.floor(Math.random() * n);
      score.textContent = hs.streak; tleft.textContent = secs;
      tell('Round ' + (hs.streak + 1) + ': ' + n + ' cards, ' + swaps + ' swaps. Watch closely.');
      D.say('Watch closely...', 1400);
      later(function () { var c = centerOf(hs.hidden); D.vanishTo(c.x, c.y); D.say('Okay, hiding. No peeking.', 1600); }, 900);
      later(function () {
        cardsEl.classList.add('shuffling'); [].forEach.call(hs.cards, function (c) { c.textContent = ''; });
        tell(reduce ? 'Pick a card.' : 'Keep your eyes on my card...');
        shuffle(swaps, ms, function () {
          cardsEl.classList.remove('shuffling'); hs.lastCell = hs.pos[hs.hidden].cell; labelCards();
          hs.phase = 'pick'; hs.cards.forEach(function (c) { c.disabled = false; });
          tell('Where am I? Two guesses, ' + secs + ' seconds.'); hs.deadline = performance.now() + secs * 1000; countdown();
          var f = cardsEl.querySelector('.spot'); if (f && document.activeElement === seek && seek.matches(':focus-visible')) f.focus({ preventScroll: true });
        });
      }, 2300);
    });
    cardsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.spot'); if (!b || hs.phase !== 'pick' || b.disabled) return;
      var i = +b.dataset.i;
      if (i === hs.hidden) { win(); return; }
      b.classList.add('miss'); b.disabled = true; hs.misses++;
      if (hs.misses >= 2) { lose('Nope. I was over here.'); return; }
      var a = centerOf(i), h = centerOf(hs.hidden), dist = Math.hypot(a.x - h.x, a.y - h.y);
      tell(dist < stage.clientWidth * 0.3 ? 'Nope. Warmer though. Last guess.' : 'Nope. Cold. Last guess.');
    });

    D.say(NakkieDrone.LINES.hello[0], 3000);
  });
})();
