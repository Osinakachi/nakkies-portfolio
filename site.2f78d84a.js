/* Nakkie A. portfolio: all site behaviour in one file. No dependencies.
   Loader and globe, page transitions, header, menu, clock, text reveals, background colour shifts,
   custom cursor, magnetic buttons, card tilt, counters, work filters, contact topics, copy email, case study progress, forms. */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement, body = d.body;
  var reduce = root.classList.contains('reduce');
  var fine = w.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  var raf = w.requestAnimationFrame.bind(w);
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
                del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} } };

  /* ------------------------------------------------------------ globe renderer (canvas, dotted Earth)
     Land mask: Natural Earth 1:50m land (public domain) via world-atlas, rasterised to 360x180 bits. */
  var LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADo/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v9/MOb//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD+//+H/////7//AQAAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAPjv/n/+//////8PAAAAwBUAADzzAQAAgB8AAAAAAAAAAAAAAAAAAAAAAAAAHPD//wf8//////8BAACAdz8AAAAAAAABAP4GAAAAAAAAAAAAAAAAAAAAAAB8+J7///n//////38BAACAfwMAAAAAAAAAAABfAAAAAAAAAAAAAAAAAAAAAOA5BDDyP9j///////8CAAAAPA4AAAAAAAAAIAC8AAAAAAAAAAAAAAAAAAAAAF7j2PP/H8D//////38AAAAAAAAAAAAA+gEAAJD/HwAAAAAAAAAAAAAAAAAAAMD/i7//DwAA/v////8DAAAAAAAAAADgAwAg8P//PwAA6N8BAAAAAAAAAAAAgA8EAAAIAAAA+P////8BAAAAAAAAAAB4AAAA/f//GwAAAAEAAAAAAAAAAAAAgP8Dx/e5fwAA8P///38AAAAAAAAAAAAeAIzx//9//4cfgAcAAAAAAAAAAAAAwP9/xy/89wEA8P///z8AAAAAAAAAAAAHAJ7m//////8fgP8BAAAAAwCAAAAAAMf/D3v8/x8AsP///z8AAAAAAAAAAAAPgO/+//////8f//8PAACAAAD4/wAAEAD/v/j4//8A4P///zcAAAAAgP4HAABAgN//////////////DwAAAAD+///x/5//f/7H4/8BwP7//w8AAAAA4P8/ADAAH9///////////////89/A+D///////+DD+7Pg/0BwP///wAAAAAA/v//B8P////9////////////////HwD/////////////h/kfwP//BwAAAAAA/P//H/H//8///////////////////8P8////////////Afw/wP//ASAIAAAA/v+/3///////////////////////8/D////////////fwP8ZgP8PAOA/AAAA/+N/+P//////////////////////wAD9///////////vw/0HAP8PAMA/AADA//P//v////////////////////8/AAf+//////////9BIPAPAP4HAAADAADw//z///////////////////////9/AMD//////////38A04cLAP4DAAAAIAD+P/7/////////////////////f/8PAMD//////////z8AwA8AAPgDAAAAAAD+H/7/////////////////////Mf8BgKD///7//////x8AwL8IAMABAAAAAAT+//z///////////////////9/wG8AAAD8EwD//////x8AwH8MAAAAAAAAAAL+f/D///////////////////91cAAAAADACwD4/////38AwP8fAAAAAAAA4AGcH/z//////////////////wEAPAAAAADgDgDw//////8AgP8/AAAAAAAA8ANAX/b//////////////////wAAfgAAAAA4AADA//////8PkP9/AAAAAAAA4AFwH/7/////////////////PwAAfwAAAAAOAADA////////wP//AAAAAAAA0APwAv7/////////////////DwCAPwAAAIAAAAAA/v//////8///AwAAAAAA/A9w8////////////////////wSAHwAAABgAAACA/v//////4///DwAAAAAAvA/+/////////////////////wUADwAAoAAAAAAA+f//////4///DwAAAAAAPD///////////////////////wcABwACAAAAAAAA8P//////////DwAAAAAABJ///////////////////////wUAAwAAAAAAAAAA8P//////////DAAAAAAAgOD//////////////////////wyAAAAAAAAAAAAA4P////////81PAAAAAAAAPz//////////////////////wxAAAAAAAAAAAAAgP////////8PfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAgP////////8HcAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+3AAAAAAAAAPz///9//B/+////////////PwgAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj////z/wf/////////////HwIBAAAAAAAAAAAAAP////////8OAAAAAAAAAPj/+P8h/IP/////////////D04AAAAAAAAAAAAAgP///////z8AAAAAAAAA+P/H8/8A8If/////////////Bz8AAAAAAAAAAAAAgP///////x8AAAAAAAAA+H+ww/8A4A/+//////////9/AAQAAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Aj//44R/8//////////8/AAAAAAAAAAAAAAAAgP///////wMAAAAAAAAA+A8wuO///z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAEAAA/E8wEMf//x/8/////////ycOAAMAAAAAAAAAAAAAAP7//////wEAAAAAgAAA+A8AGM///x/8/////////wMOwAMAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AMgBob//x/8/////////3ccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQPB/AAA2/////////////x8c8AEAAAAAAAAAAAAAAPj//////wEAAAAAAAAAQPx/ADgg/////////////w8c/wAAAAAAAAAAAAAAAPj/////PwAAAAAAAAAA4P8/AAAA/////////////w+EHwAAAAAAAAAAAAAAAPD/////HwAAAAAAAAAA+P9/AACA/////////////x/kCQAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA/P//BweA/////////////x/AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3/M/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P///////////////////x9AAAAAAAAAAAAAAAAAAAD+/x8HBwAAAAAAAAAA/P///////8///////////z8AAAAAAAAAAAAAAAAAAAD1/w8ABgAAAAAAAAAI/////////5///////////z8gAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAADA//////+//x///////////x8AAAAAAAAAAAAAAAAAAACY/wcADAAAAAAAAADg//////8//z/g/////////w8IAAAAAAAAAAAAAAAAAACQ/wcAiAAAAAAAAADg//////9//v+I/////////y8AAAAAAAAAAAAAAAAAAAAw/wMAIAEAAAAAAADg//////9//v8dgP///////7MAAAAAAAAAAAAAAAAAAABA/gMAAAAAAAAAAADw/////////P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AOAPQAAAAAAAAD4////////+P//AP7/////PxAAAAAAAAAAAAAAAAAAAAAA+Acc4AAAAAAAAAD4////////+f9/APz/B///BAAAAAAAAAAAAAAAAAAAAAAA/AcegAMAAAAAAAD4////////+f9/AOD/B/9/BAAAAAAAAAAAAAAAAQAAAAAA+A8eBHgAAAAAAAD4////////4f8/AOD/Af4/ByAAAAAAAAAAAAAAAAAAAAAA8N8PYP4LAAAAAADw////////4/8fAOD/APw/AjAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4vAABAAAAAAAj4////////h/8BAOA/AOz/ADAAACAAAAAAAAAAAAAAAAAAAID/AABAAAAAAAD4////////z/8AAMAPAOD/ARAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/AXAAAAAAAAAAAAAAAAAAAAAAAAD8AABAAAAAAAD4////////vwcAAIAPAMD+AdAAABAAAAAAAAAAAAAAAAAAAADgAJAAAAAAAAD4////////fwACAIAPAMH8AcABAAAAAAAAAAAAAAAAAAAAAADAAGwAAAAAAADw////////f3AAAIAPAMH4AcgDAAAAAAAAAAAAAAAAAAAAAADAAf9TAAAAAADg/////////38AAAAPAEBwAMgDAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAMAgAMQCAAAAAAAAAAAAAAAAAAAAAAAA7///AQAAAADA/////////z8AAAAaAMAAAIADAAAAAAAAAAAAAAAAAAAAAAAAyP//AwAAAACA/////////z8AAAAwAIIBAAAHBAAIABAAAAAAAAAAAAAAAAAAwP//BwAAAAAA/v///////x8AAAAwAIADAAMDAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAAAgHgAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAEADk/////w8AAAAAADAHwAcEAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADQ/////wcAAAAAAOAG4AMCAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAOAM+AMQAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wAAAAAAAIAL/gcZAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADk////fwAAAAAAAIAP/uMYAAAAAAAAAAAAAAAAAAAAAAAH+P///x8AAAAAAADw////PwAAAAAAAAAX/itICwAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAA//LmJOwACAAAAAAAAAAAAAAAAAAAA+P////8BAAAAAADA////HwAAAAAAAAD+/DkA9wEEAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAACA////DwAAAAAAAAA8wChU/g8AAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAA////BwAIAAAAAAA4AGgA8D8YAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwEEgAxT9PAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA////BwAAAAAAAADgDQAAxP+AAQAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAPwCEwP8ABQAAgAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAwP8GAM8AGgAAAAAAAAAAAAAAAAAA4P//////AAAAAAAA/v//DwAAAAAAAAAAAJgBAIAHOAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/v//HwAAAAAAAAAgACAAAAQEIAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/P//DwAAAAAAAAAAAABAAQQgAAQAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAADAHwYAAAAAgAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADAHw4AAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzgAAAAAAAAAAADuDx4AAAQAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////DzwAAAAAAAAAAAD/Hx4AAAQAAAAAEBAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAID/vz4AAAjAAAAAQAAAAAAAAAAAAPD///8fAAAAAACA////Ax8AAAAAAAAAAMD//z8AABBgAAAAAAAIAAAAAAAAAOD///8PAAAAAAAA////AR8AAAAAAAAAAOD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AA8gAAAAAAAAAP////8BAAUAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIEAAAAAAAAAAAAAAAAAOD///8DAAAAAAAA/P9/gA8AAAAAAAAA4P////8HAAgAAAAAAAAAAAAAAAAAAOD//38AAAAAAAAA/P9/gA8AAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA/P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAA8P8PAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAA4P8DAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8BAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwP8AAAAAAAAAAAAAgP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAAAAAAAAAAAAAAAgAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8DAAAGAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAMAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAABoAAAAAAAAAAAAAAAAAPz/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA8AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAJAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADCAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAOABAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAPAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAANAfAAAAxv//fIDn/wAAQAAAAAAAAAAAAAAAAAAAAIAHAAAAAAAAAAAAAAAAAP7/PwDA/////////y8AAAEAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAg8P///wP8//////////9/AAAAAAAAAAAAAAAAAAAAAPk/AAAAAAAAAAAAEADg+////wH/////////////DwAAAAAAAAAAAAAAAAAAAOL/AAAAAAAAIEF+fwr///////n/////////////3wcAAAAAAAAAAAAAAAAAAP9/AAAAAAAA//////////////j//////////////38AAAAAAAAAAAAAID4BAHh/AAAAAACo////////////f////////////////z8AAAAAAAAAcAYAYP//ff9/AAAAAAD4/////////////////////////////ycAAAAAAAAQ8fwzAP////9/AAAAAAD8/////////////////////////////wEAAAAAAPT///////////8PAAAAAOD/////////////////////////////fwAAAAAA4P///////////z8AAAAAwP//////////////////////////////fwAAAADg/////////////wcAAAAA/v///////////////////////////////xwAAACB////////////fMABAP6A/////////////////////////////////wcAAAAf4P///////////zADAP4ByP//////////////////////////////DwAAAAAAwP///////////zH44AcA////////////////////////////////HwAAAAAI/v////////////8/AAD8////////////////////////////////PwAAAAAA/P////////////8/+P///////////////////////////////////wMAAPj///////////////////////////////////////////////////////8B/w//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////', landBits = null;
  function isLand(lat, lon) {
    if (!landBits) { var s = atob(LAND); landBits = new Uint8Array(s.length); for (var q = 0; q < s.length; q++) landBits[q] = s.charCodeAt(q); }
    var x = Math.floor(lon + 180) % 360, y = Math.min(179, Math.floor(90 - lat)), i = y * 360 + x;
    return (landBits[i >> 3] >> (i & 7)) & 1;
  }
  function ll(lat, lon) { lat *= Math.PI / 180; lon *= Math.PI / 180; return [Math.cos(lat) * Math.cos(lon), -Math.sin(lat), Math.cos(lat) * Math.sin(lon)]; }
  function Globe(canvas, opts) {
    opts = opts || {};
    var ctx = canvas.getContext('2d');
    var S = opts.samples || 16000, land = [], sea = [], i;
    var gold = Math.PI * (3 - Math.sqrt(5));
    for (i = 0; i < S; i++) {
      var y = 1 - (i / (S - 1)) * 2, r = Math.sqrt(1 - y * y), t = gold * i;
      var x = Math.cos(t) * r, z = Math.sin(t) * r;
      var lat = Math.asin(-y) * 180 / Math.PI, lon = Math.atan2(z, x) * 180 / Math.PI;
      if (isLand(lat, lon)) land.push([x, y, z]); else if (i % 9 === 0) sea.push([x, y, z]);
    }
        var LX = -0.45, LY = -0.55, LZ = 0.7;
    this.rotY = 2.2; this.rotX = -0.42; this.vel = opts.speed || 0.0025; this.t = 0;
    var self = this;
    function proj(P, m) {
      var x = P[0] * m.cy1 - P[2] * m.sy1, z = P[0] * m.sy1 + P[2] * m.cy1;
      return [x, P[1] * m.cx1 - z * m.sx1, P[1] * m.sx1 + z * m.cx1];
    }
    function slerp(a, b, t) {
      var d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), s = Math.sin(d);
      var ka = Math.sin((1 - t) * d) / s, kb = Math.sin(t * d) / s, h = 1 + Math.sin(Math.PI * t) * 0.22;
      return [(a[0] * ka + b[0] * kb) * h, (a[1] * ka + b[1] * kb) * h, (a[2] * ka + b[2] * kb) * h];
    }
    this.draw = function () {
      var dpr = Math.min(w.devicePixelRatio || 1, 2);
      var W = canvas.clientWidth, H = canvas.clientHeight;
      if (W < 8 || H < 8) return { R: 0, cy1: 1, sy1: 0, cx1: 1, sx1: 0 };
      if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      self.t += 1;
      var R = Math.min(W, H) * 0.4, cx = W / 2, cy = H / 2;
      var L = d.documentElement.getAttribute('data-theme') === 'light';
      var m = { R: R, cy1: Math.cos(self.rotY), sy1: Math.sin(self.rotY), cx1: Math.cos(self.rotX), sx1: Math.sin(self.rotX) };
      /* atmosphere */
      var g = ctx.createRadialGradient(cx, cy, R * .92, cx, cy, R * 1.28);
      if (L) { g.addColorStop(0, 'rgba(122,108,240,.30)'); g.addColorStop(.35, 'rgba(162,153,255,.14)'); g.addColorStop(1, 'rgba(243,239,248,0)'); }
      else { g.addColorStop(0, 'rgba(162,153,255,.38)'); g.addColorStop(.35, 'rgba(120,110,255,.12)'); g.addColorStop(1, 'rgba(18,16,25,0)'); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2); ctx.fill();
      /* body */
      g = ctx.createRadialGradient(cx - R * .38, cy - R * .42, R * .05, cx, cy, R);
      if (L) { g.addColorStop(0, '#FFFFFF'); g.addColorStop(.45, '#F1EDFF'); g.addColorStop(.85, '#DCD5FB'); g.addColorStop(1, '#CBC2F4'); }
      else { g.addColorStop(0, '#3A3170'); g.addColorStop(.45, '#1C1738'); g.addColorStop(.85, '#100D1E'); g.addColorStop(1, '#0B0915'); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      /* rim light */
      g = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      g.addColorStop(0, 'rgba(201,194,255,.55)'); g.addColorStop(.5, 'rgba(162,153,255,.08)'); g.addColorStop(1, 'rgba(79,209,197,.35)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R - .6, 0, Math.PI * 2); ctx.stroke();
      /* sea dots */
      ctx.fillStyle = L ? '#5B49E6' : '#A299FF';
      for (var p = 0; p < sea.length; p++) {
        var q = proj(sea[p], m); if (q[2] < 0) continue;
        ctx.globalAlpha = .05 + q[2] * .12; ctx.fillRect(cx + q[0] * R - .5, cy + q[1] * R - .5, 1, 1);
      }
      /* land dots, lit from the top left */
      var ds = Math.max(1.1, R / 210);
      for (p = 0; p < land.length; p++) {
        q = proj(land[p], m); if (q[2] < -0.05) continue;
        var lit = Math.max(0, q[0] * LX + q[1] * LY + q[2] * LZ), a = .18 + q[2] * .35 + lit * .55, sz = ds * (.7 + q[2] * .5);
        ctx.globalAlpha = Math.min(1, a);
        ctx.fillStyle = L ? (lit > .45 ? '#8F82F5' : lit > .2 ? '#5B49E6' : '#3B2BC4') : (lit > .45 ? '#F4F1EA' : lit > .2 ? '#D9D3FF' : '#A299FF');
        ctx.fillRect(cx + q[0] * R - sz / 2, cy + q[1] * R - sz / 2, sz, sz);
      }
      /* specular sheen */
      ctx.globalAlpha = 1;
      g = ctx.createRadialGradient(cx - R * .45, cy - R * .5, 0, cx - R * .45, cy - R * .5, R * .7);
      g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      return m;
    };
  }

  /* the loader globe grows into the hero globe (home) or opens out into the page (other pages) */
  function expandGlobe(el, cv, gl) {
    var target = $('[data-globe="hero"] canvas');
    var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var a = cv.getBoundingClientRect(), b = target && target.getBoundingClientRect();
    var inner = $('.loader-inner', el), dur = 1100;
    var fin = function () { root.classList.remove('is-loading', 'is-expanding'); el.style.display = 'none'; };
    if (reduce) setTimeout(kick, 0);
    if (reduce) { fin(); return; }
    var hero = b && b.width > 80 && a.width > 0;
    root.classList.add('is-expanding');
    el.classList.add('expanding');
    cv.style.transition = 'transform ' + dur + 'ms cubic-bezier(.65,0,.2,1), opacity .5s ease ' + (dur - 450) + 'ms';
    cv.style.willChange = 'transform';
    setTimeout(kick, 520);
    var spin = setInterval(function () { gl.rotY += gl.vel * 2; gl.draw(); }, 16);
    requestAnimationFrame(function () {
      if (hero) {
        var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
        cv.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + (b.width / a.width) + ')';
        cv.style.opacity = '0';
      } else {
        cv.style.transform = 'scale(7)';
        cv.style.opacity = '0';
      }
    });
    setTimeout(function () { clearInterval(spin); fin(); }, dur + 80);
  }

  /* ------------------------------------------------------------ loader */
  function runLoader() {
    var el = $('.loader');
    if (!root.classList.contains('is-loading') || !el) return;
    var cv = $('canvas', el), count = $('.loader-count span', el);
    var gl = new Globe(cv, { samples: 9000, speed: 0.02 });
    var start = performance.now(), loaded = d.readyState === 'complete', dur = 1500, done = false;
    w.addEventListener('load', function () { loaded = true; });
    (function tick(now) {
      if (done) return;
      var t = Math.min(1, (now - start) / dur);
      var pct = Math.round((loaded || now - start > 3500 ? t : Math.min(t, .9)) * 100);
      count.textContent = pct;
      gl.rotY += gl.vel; gl.draw();
      if (pct >= 100) {
        done = true;
        store.set('nk-seen', '1');
        expandGlobe(el, cv, gl);
        return;
      }
      raf(tick);
    })(start);
  }

  /* page transitions: Kiva's swoop wipe (kiva3d.js) replaces the old curtain; no site code needed */
  var curtain = null;

  /* ------------------------------------------------------------ header + menu */
  var header = $('.site-header'), lastY = 0;
  function onScrollHeader() {
    var y = w.scrollY;
    header.classList.toggle('is-scrolled', y > 30);
    header.classList.toggle('is-hidden', y > 400 && y > lastY + 2 && !root.classList.contains('menu-open') && !header.contains(d.activeElement));
    if (y < lastY - 2) header.classList.remove('is-hidden');
    lastY = y;
  }
  w.addEventListener('scroll', onScrollHeader, { passive: true }); onScrollHeader();
  header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });

  var mBtn = $('.menu-btn'), panel = $('#menu-panel');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    $('.nk-vh', mBtn).textContent = open ? 'Close menu' : 'Menu';
    if (open) { var f = $('a', panel); if (f) setTimeout(function () { f.focus(); }, 300); }
  }
  if (mBtn) {
    mBtn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); mBtn.focus(); } });
  }

  /* ------------------------------------------------------------ clock */
  $$('[data-clock]').forEach(function (el) {
    var tz = el.getAttribute('data-tz'), b = $('b', el), fmt;
    try { fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }); } catch (e) { return; }
    var tick = function () { b.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  });

  /* ------------------------------------------------------------ rotating words */
  $$('.rotator').forEach(function (r) {
    var items = $$('span', r), i = 0;
    if (items.length < 2 || reduce) return;
    setInterval(function () {
      var cur = items[i]; i = (i + 1) % items.length; var nxt = items[i];
      cur.classList.remove('on'); cur.classList.add('off');
      nxt.classList.remove('off'); nxt.classList.add('on');
      setTimeout(function () { cur.classList.remove('off'); }, 800);
    }, 2600);
  });

  /* ------------------------------------------------------------ split headings into words */
  $$('[data-split]').forEach(function (el) {
    var n = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = d.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(d.createTextNode(part)); return; }
            var wrap = d.createElement('span'); wrap.className = 'w';
            var inner = d.createElement('span'); inner.style.setProperty('--i', n++); inner.textContent = part;
            wrap.appendChild(inner); frag.appendChild(wrap);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains('nk-vh') && c.tagName !== 'I' && c.tagName !== 'SUP') {
          walk(c);
        }
      });
    })(el);
  });

  /* ------------------------------------------------------------ reveal on scroll */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  function kick() { $$('[data-reveal],[data-split]').forEach(function (el) { io.observe(el); }); }
  if (!root.classList.contains('is-loading')) kick();


  /* ------------------------------------------------------------ Let's talk: four lines collapsed into one; as the footer arrives they lift apart from the bottom up,
     each upper line tucked behind the one below it. Progress is eased toward the scroll position every frame, so wheel steps never jump */
  var talk = $('.talk'), tstack = talk && $('.talk-stack', talk), foot = $('.footer');
  if (talk && tstack) {
    var reduceT = d.documentElement.classList.contains('reduce');
    var tTarget = 0, tCur = 0, tRun = false, cTarget = 1, cCur = 1;
    var tsm = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    var tMeasure = function () {
      var r = tstack.getBoundingClientRect(), vh = w.innerHeight;
      /* 0 when the stack's bottom enters the viewport, 1 once it has risen to 70% of the screen height */
      tTarget = reduceT ? 1 : tsm((vh * 0.97 - r.bottom) / (vh * 0.27));
      var fr = foot ? foot.getBoundingClientRect() : r;
      cTarget = reduceT ? 0 : Math.max(0, Math.min(1, (fr.top - vh * 0.15) / (vh * 0.8)));
    };
    var tPaint = function () {
      tstack.style.setProperty('--p', tCur.toFixed(4));
      if (foot) foot.style.setProperty('--curve', cCur.toFixed(4));
    };
    var tLoop = function () {
      tCur += (tTarget - tCur) * 0.16; cCur += (cTarget - cCur) * 0.16;
      if (Math.abs(tTarget - tCur) < 0.0005) tCur = tTarget;
      if (Math.abs(cTarget - cCur) < 0.0005) cCur = cTarget;
      tPaint();
      if (tCur !== tTarget || cCur !== cTarget) raf(tLoop); else tRun = false;
    };
    var tKick = function () { tMeasure(); if (!tRun) { tRun = true; raf(tLoop); } };
    tMeasure(); tCur = tTarget; cCur = cTarget; tPaint();
    if (!reduceT) { w.addEventListener('scroll', tKick, { passive: true }); w.addEventListener('resize', tKick); }
  }
  /* ------------------------------------------------------------ work showcase: the backdrop holds still with a giant word while its colour glides between
     projects. Each image box rides up with the page; the project name flies in from the right and the story from the left, settling while the project is centred */
  var wk = $('.wk'), wkBg = wk && $('.wk-bg', wk), wkItems = wk ? $$('.wk-item', wk) : [];
  if (wk && wkBg && wkItems.length) {
    var hex = function (h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
    var wTone = function (c) { return w.nkTheme ? w.nkTheme.tone(c) : c; };
    var wcols = wk.getAttribute('data-colors').split(',').map(function (c) { return hex(wTone(c)); });
    var mixc = function (a, b, t) { return a.map(function (v, n) { return Math.round(v + (b[n] - v) * t); }); };
    var sm = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    var rgbs = function (c) { return 'rgb(' + c.join(',') + ')'; };
    var FGs = [[244, 241, 234], [23, 19, 31]], FG2s = [[171, 166, 184], [46, 40, 64]], ACs = [[162, 153, 255], [59, 43, 196]];
    var wkReduce = d.documentElement.classList.contains('reduce');
    var lastC = '';
    var drawWk = function () {
      var vh = w.innerHeight, vw = w.innerWidth, mid = vh / 2, wr = wk.getBoundingClientRect();
      if (wr.bottom < -50 || wr.top > vh + 50) return;
      /* colour stops: the section start, each project's image centre, the section end */
      var ims = wkItems.map(function (it) { return it.firstElementChild.getBoundingClientRect(); });
      var wEl = wk.querySelector('.wk-word'), wB = wEl ? wEl.getBoundingClientRect().bottom : vh * 0.2;
      var dts = wkItems.map(function (it) { var d = it.querySelector('.wk-desc'); return d ? d.getBoundingClientRect().top : 0; });
      var stops = [wr.top + vh * 0.35];
      ims.forEach(function (im) { stops.push(im.top + im.height / 2); });
      stops.push(wr.bottom - vh * 0.35);
      var k = 0; while (k < stops.length - 2 && mid > stops[k + 1]) k++;
      var t = mid <= stops[0] ? 0 : sm(sm((mid - stops[k]) / Math.max(1, stops[k + 1] - stops[k])));
      var c = mixc(wcols[k], wcols[Math.min(k + 1, wcols.length - 1)], t), key = c.join(',');
      if (key !== lastC) {
        lastC = key;
        wkBg.style.backgroundColor = rgbs(c); wk.style.setProperty('--wk-bg', rgbs(c));
        var lum = (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255, f = sm((lum - 0.36) / 0.2);
        wk.style.setProperty('--fg', rgbs(mixc(FGs[0], FGs[1], f)));
        wk.style.setProperty('--fg2', rgbs(mixc(FG2s[0], FG2s[1], f)));
        wk.style.setProperty('--ac', rgbs(mixc(ACs[0], ACs[1], f)));
      }
      if (wkReduce) return;
      wkItems.forEach(function (it, i) {
        var im = ims[i];
        if (im.bottom < -vh * 0.6 || im.top > vh * 1.6) return;
        /* dd: -1 when the image centre is at the bottom edge, 0 when centred, +1 at the top edge. A flat zone keeps the text still for reading */
        var dd = ((vh - (im.top + im.height / 2)) / vh) * 2 - 1;
        dd = Math.max(-1.3, Math.min(1.3, dd));
        /* entering: fly in as before. Leaving: hold the text much longer (it sits below the image), then fade gently */
        /* leaving is keyed to the text itself: it stays fully readable (and the link clickable) until the story reaches the big WORK word, then fades before it can slide behind it */
        var a = dd < 0 ? Math.max(0, -dd - 0.3) / 0.7 : Math.min(1, Math.max(0, (wB + vh * 0.06 - dts[i]) / (vh * 0.16))), e = (dd < 0 ? -1 : 1) * a * a;
        var fo = dd < 0 ? 2.4 : 1.15;
        var span = vw < 768 ? 0.75 : 0.6;
        it.style.setProperty('--nx', (-e * vw * span).toFixed(1) + 'px');
        it.style.setProperty('--dx', (e * vw * 0.25).toFixed(1) + 'px');
        it.style.setProperty('--gx', (-e * vw * 0.25).toFixed(1) + 'px');
        it.style.setProperty('--do', Math.max(0, 1 - a * fo).toFixed(3));
        it.style.setProperty('--no', Math.max(0, 1 - a * 1.7).toFixed(3));
        it.style.setProperty('--s', (0.9 + 0.1 * sm(1 - Math.abs(dd))).toFixed(4));
      });
    };
    var wkT = false;
    w.addEventListener('scroll', function () { if (!wkT) { wkT = true; raf(function () { wkT = false; drawWk(); }); } }, { passive: true });
    w.addEventListener('resize', function () { lastC = ''; drawWk(); }); drawWk();
    w.addEventListener('nk-theme', function () { wcols = wk.getAttribute('data-colors').split(',').map(function (c) { return hex(wTone(c)); }); lastC = ''; drawWk(); });
  }

  /* ------------------------------------------------------------ living type: scroll-linked weight, cursor proximity, scroll skew */
  var reduceMotion = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    var scrub = $$('.h-section, .bridge, .nk-title, .statement, .work-title');
    var mq = $$('.marquee-track'), lastSY = w.scrollY, skew = 0, ticking = false;
    var clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };
    var runScrub = function () {
      ticking = false;
      var vh = w.innerHeight, sy = w.scrollY, dy = sy - lastSY; lastSY = sy;
      scrub.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        var p = clamp01((vh - r.top) / (vh * 0.75));
        el.style.setProperty('--sp', p.toFixed(3));
        el.style.setProperty('--py', ((0.5 - p) * 40).toFixed(1) + 'px');
      });
      skew += (Math.max(-7, Math.min(7, dy * 0.18)) - skew) * 0.25;
      mq.forEach(function (m) { m.style.transform = 'skewX(' + (-skew).toFixed(2) + 'deg)'; });
    };
    var onSc = function () { if (!ticking) { ticking = true; raf(runScrub); } };
    w.addEventListener('scroll', onSc, { passive: true }); runScrub();
    (function relax() { if (Math.abs(skew) > 0.05) { skew *= 0.9; mq.forEach(function (m) { m.style.transform = 'skewX(' + (-skew).toFixed(2) + 'deg)'; }); } setTimeout(function () { raf(relax); }, 40); })();

    /* hero headline: each word swells as the cursor comes near */
    var hl = $('.hero-lines');
    if (hl && w.matchMedia('(pointer: fine)').matches) {
      var words = [];
      var wrapWords = function (node) {
        [].slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var f = d.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { f.appendChild(d.createTextNode(t)); return; }
              var s = d.createElement('span'); s.className = 'pw'; s.textContent = t; f.appendChild(s); words.push(s);
            });
            node.replaceChild(f, c);
          } else if (c.nodeType === 1 && !c.classList.contains('pw')) wrapWords(c);
        });
      };
      wrapWords(hl);
      var cache = [], measure = function () { cache = words.map(function (s) { var r = s.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); };
      var mx = -999, my = -999, pend = false;
      d.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (pend) return; pend = true;
        raf(function () {
          pend = false;
          var hr = hl.getBoundingClientRect();
          if (my < hr.top - 200 || my > hr.bottom + 200) { words.forEach(function (s) { s.style.fontWeight = ''; }); return; }
          measure();
          words.forEach(function (s, i) {
            var dist = Math.hypot(cache[i][0] - mx, (cache[i][1] - my) * 1.6);
            s.style.fontWeight = String(Math.round(500 + 300 * clamp01(1 - dist / 260)));
          });
        });
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------ résumé page: print and download toast */
  var lastPrint = 0;
  $$('[data-print]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); var n = Date.now(); if (n - lastPrint < 1000) return; lastPrint = n; w.print(); }); });
  $$('.to-top').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); w.scrollTo({ top: 0, behavior: 'smooth' }); }); });

  /* ------------------------------------------------------------ floating back to top
     Shows once a visitor is about 40% of the way down a page (or after 2.5 screens on very long pages),
     sits just above the Kiva launcher, and its ring fills as they scroll. */
  (function () {
    var scroller = d.scrollingElement || root;
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'nk-totop'; b.setAttribute('aria-label', 'Back to top'); b.tabIndex = -1;
    b.innerHTML = '<svg class="nk-totop-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5" pathLength="100"/></svg>' +
      '<svg class="nk-totop-arrow" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    body.appendChild(b);
    b.addEventListener('click', function () {
      w.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      var t = $('main') || body;
      if (t && t.focus) { if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    });
    var shown = false, ticking = false;
    function update() {
      ticking = false;
      var max = Math.max(1, scroller.scrollHeight - w.innerHeight), y = w.scrollY || w.pageYOffset;
      /* short pages (under ~1.8 screens) have nothing to climb, so the button stays away */
      var on = max > w.innerHeight * 0.8 && y > Math.min(max * 0.4, w.innerHeight * 2.5);
      if (on !== shown) { shown = on; b.classList.toggle('is-on', on); b.tabIndex = on ? 0 : -1; }
      b.style.setProperty('--tt', Math.min(1, y / max).toFixed(3));
    }
    function req() { if (!ticking) { ticking = true; raf(update); } }
    w.addEventListener('scroll', req, { passive: true });
    w.addEventListener('resize', req);
    update();
  })();
  $$('[data-resume-dl]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = $('[data-toast]'); if (!t) return;
      t.textContent = 'Downloaded. Thanks for reading.'; t.classList.add('on');
      setTimeout(function () { t.classList.remove('on'); }, 3200);
      if (w.NakkieDrone && w.NakkieDrone.say) w.NakkieDrone.say('For your files. Very official.');
    });
  });

  /* ------------------------------------------------------------ background colour shifts (light mode uses each mood's light twin) */
  /* Only sections that leave their background to the page set the mood. Paper (.light) sections paint their own fill, so letting them
     recolour the page turned the hero above them paper too, with its light text on top (Work, Services, About on tall screens).
     The mood is the section under a line 70% down the screen; when a paper section sits there, the most visible open section wins. */
  var moodEls = $$('[data-bg]').filter(function (el) { return !el.classList.contains('light'); }), moodNow = null, moodQ = false;
  var paintMood = function () { if (moodNow) body.style.backgroundColor = w.nkTheme ? w.nkTheme.tone(moodNow) : moodNow; };
  var pickMood = function () {
    moodQ = false;
    var vh = w.innerHeight, line = vh * 0.7, best = null, bestSeen = 0;
    for (var i = 0; i < moodEls.length; i++) {
      var r = moodEls[i].getBoundingClientRect();
      if (r.top <= line && r.bottom > line) { best = moodEls[i]; break; }
      var seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (seen > bestSeen) { bestSeen = seen; best = moodEls[i]; }
    }
    var m = best && best.getAttribute('data-bg');
    if (m && m !== moodNow) { moodNow = m; paintMood(); }
  };
  if (moodEls.length) {
    var queueMood = function () { if (!moodQ) { moodQ = true; raf(pickMood); } };
    pickMood();
    w.addEventListener('scroll', queueMood, { passive: true });
    w.addEventListener('resize', queueMood);
    w.addEventListener('load', queueMood);
  }
  w.addEventListener('nk-theme', paintMood);

  /* ------------------------------------------------------------ statement lights up word by word */
  var stmt = $('[data-words]');
  if (stmt && !reduce) {
    var sws = $$('.sw', stmt);
    var lit = function () {
      var r = stmt.getBoundingClientRect(), vh = w.innerHeight;
      var p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .3)));
      var upto = Math.round(p * sws.length);
      sws.forEach(function (s, k) { s.classList.toggle('lit', k < upto); });
    };
    w.addEventListener('scroll', function () { raf(lit); }, { passive: true }); lit();
  } else if (stmt) { $$('.sw', stmt).forEach(function (s) { s.classList.add('lit'); }); }

  /* ------------------------------------------------------------ hero globe with orbiting projects */
  var gEl = $('[data-globe="hero"]');
  if (gEl) {
    var gcv = $('canvas', gEl), orbits = $$('.orbit', gEl), G = new Globe(gcv, { samples: 16000, speed: 0.0016 });
    var lats = [0.35, -0.25, 0.2, -0.4];
    var spots = orbits.map(function (o, k) { var lon = k / orbits.length * Math.PI * 2, lat = lats[k % 4]; return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]; });
    /* drag to spin: works from anywhere on the globe (cards too), flings with inertia,
       and on touch only horizontal swipes spin it so the page still scrolls (touch-action: pan-y) */
    var dragging = false, pressed = false, moved = false, px = 0, py = 0, sx = 0, sy = 0, vx = 0, vel = 0, lt = 0, visible = true, hovering = false, running = false, HOME_X = G.rotX;
    var frame = function () {
      running = false;
      if (!visible) return;
      if (!dragging) {
        G.rotY += (hovering ? G.vel * .2 : G.vel) + vx; vx *= .94; if (Math.abs(vx) < 1e-5) vx = 0;
        G.rotX += (HOME_X - G.rotX) * .03;
      }
      var m = G.draw();
      spots.forEach(function (s, k) {
        var x = s[0] * m.cy1 - s[2] * m.sy1, z = s[0] * m.sy1 + s[2] * m.cy1, y = s[1];
        var y3 = y * m.cx1 - z * m.sx1, z3 = y * m.sx1 + z * m.cx1;
        var R = m.R * 1.0, depth = (z3 + 1) / 2, o = orbits[k];
        o.style.transform = 'translate3d(' + (x * R).toFixed(1) + 'px,' + (y3 * R).toFixed(1) + 'px,0) scale(' + (.55 + depth * .6).toFixed(3) + ')';
        o.style.opacity = (.3 + depth * .7).toFixed(2);
        o.style.zIndex = depth > .5 ? 3 : 1;
      });
      if (!reduce) { running = true; raf(frame); }
    };
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !running) raf(frame); }).observe(gEl);
    var SPIN = function () { return 2.6 / Math.max(240, gEl.clientWidth); };   /* a full drag across the globe turns it about 150 degrees */
    gEl.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      pressed = true; moved = false; px = sx = e.clientX; py = sy = e.clientY; vx = 0; vel = 0; lt = performance.now();
    });
    gEl.addEventListener('pointermove', function (e) {
      if (!pressed) return;
      if (!dragging) {
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 6) return;
        dragging = moved = true; gEl.classList.add('is-dragging');
        try { gEl.setPointerCapture(e.pointerId); } catch (err) {}
      }
      var now = performance.now(), dt = Math.max(1, now - lt), dx = e.clientX - px, dy = e.clientY - py;
      px = e.clientX; py = e.clientY; lt = now;
      var k = SPIN();
      G.rotY += dx * k; G.rotX = Math.max(-1.1, Math.min(1.1, G.rotX - dy * k * .7));
      vel = vel * .6 + (dx * k / dt) * .4;   /* radians per ms, smoothed */
      if (reduce) frame();
    });
    var stopDrag = function (e) {
      if (!pressed) return;
      pressed = false;
      if (!dragging) return;
      dragging = false; gEl.classList.remove('is-dragging');
      vx = performance.now() - lt > 90 ? 0 : Math.max(-.1, Math.min(.1, vel * 16.7));
      if (reduce) vx = 0;
    };
    gEl.addEventListener('pointerup', stopDrag); gEl.addEventListener('pointercancel', stopDrag); gEl.addEventListener('lostpointercapture', stopDrag);
    /* a drag that starts on a card spins the globe instead of opening the case study */
    gEl.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    gEl.addEventListener('dragstart', function (e) { e.preventDefault(); });
    orbits.forEach(function (o) {
      ['mouseenter', 'focus'].forEach(function (ev) { o.addEventListener(ev, function () { hovering = true; }); });
      ['mouseleave', 'blur'].forEach(function (ev) { o.addEventListener(ev, function () { hovering = false; }); });
    });
    w.addEventListener('resize', function () { if (reduce) frame(); });
    w.addEventListener('nk-theme', function () { if (reduce && visible) frame(); });
    raf(frame);
  }

  /* ------------------------------------------------------------ custom cursor */
  var cur = $('.cursor');
  if (cur && fine && !reduce) {
    root.classList.add('has-cursor');
    var label = $('.cursor-label', cur), tx = -100, ty = -100, ccx = -100, ccy = -100;
    d.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() { ccx += (tx - ccx) * .2; ccy += (ty - ccy) * .2; cur.style.transform = 'translate3d(' + ccx.toFixed(1) + 'px,' + ccy.toFixed(1) + 'px,0)'; raf(loop); })();
    d.addEventListener('pointerover', function (e) {
      var v = e.target.closest('[data-cursor]'), a = e.target.closest('a,button,input,textarea');
      /* Kiva (launcher and nav logo) gets the real pointer only: the blend-mode dot would invert her colours (blue face, white hair) */
      var kv = e.target.closest('.nd-launch,.nd-panel,.nd-wrap,.brand');
      cur.classList.toggle('is-hide', !!kv);
      cur.classList.toggle('is-view', !kv && !!v);
      cur.classList.toggle('is-link', !kv && !v && !!a);
      label.textContent = v ? (v.getAttribute('data-cursor') === 'talk' ? 'Say hi' : 'View') : '';
    });
    d.documentElement.addEventListener('pointerleave', function () { tx = ty = -100; });
  }

  /* ------------------------------------------------------------ magnetic buttons + card tilt */
  if (fine && !reduce) {
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--x', ((e.clientX - r.left - r.width / 2) * .25).toFixed(1) + 'px');
        b.style.setProperty('--y', ((e.clientY - r.top - r.height / 2) * .35).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--x', '0px'); b.style.setProperty('--y', '0px'); });
    });
    $$('.work-media').forEach(function (m) {
      var t = $('.tilt', m);
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg');
        t.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg');
        t.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        t.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      m.addEventListener('pointerleave', function () { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ------------------------------------------------------------ cards answer the pointer: a soft light follows it, and the showcase frames lean toward it */
  if (w.matchMedia('(hover: hover) and (pointer: fine)').matches && !d.documentElement.classList.contains('reduce')) {
    $$('.what>li, .cap2, .quote-card, .brand-card, .notes>li, .tl-row, .nk-next').forEach(function (c) {
      c.classList.add('has-spot');
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--sx', (e.clientX - r.left).toFixed(0) + 'px');
        c.style.setProperty('--sy', (e.clientY - r.top).toFixed(0) + 'px');
      });
    });
    $$('.wk-item').forEach(function (it) {
      var f = $('.wk-frame', it);
      it.addEventListener('pointermove', function (e) {
        var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        f.style.transform = 'perspective(1200px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg)';
      });
      it.addEventListener('pointerleave', function () { f.style.transform = ''; });
    });
  }
  /* ------------------------------------------------------------ count up */
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, end = el.getAttribute('data-count'), num = parseFloat(end), dec = (end.split('.')[1] || '').length;
      if (reduce || isNaN(num)) return;
      var from = num >= 1000 ? num - 30 : 0, t0 = performance.now();
      (function step(now) {
        var t = Math.min(1, (now - t0) / 1400), v = from + (num - from) * (1 - Math.pow(1 - t, 3));
        el.textContent = v.toFixed(dec); if (t < 1) raf(step); else el.textContent = end;
      })(t0);
    });
  }, { threshold: .4 });
  $$('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ------------------------------------------------------------ work filters */
  var fBtns = $$('[data-filter]');
  if (fBtns.length) {
    var items = $$('.work-grid > li'), status = $('[data-filter-status]'), empty = $('[data-empty]');
    fBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter'), shown = 0;
        fBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (li) {
          var ok = f === 'All' || li.getAttribute('data-tags').split('|').indexOf(f) > -1;
          li.classList.toggle('is-out', !ok); if (ok) { shown++; li.classList.add('in'); }
        });
        if (empty) empty.hidden = shown > 0;
        if (status) status.textContent = shown + (shown === 1 ? ' project' : ' projects') + ' shown';
      });
    });
  }

  /* ------------------------------------------------------------ contact topics prefill the message */
  $$('[data-topic]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ta = $('#c-msg'); if (!ta) return;
      $$('[data-topic]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var line = 'Topic: ' + b.getAttribute('data-topic') + '\n';
      ta.value = /^Topic: .*\n/.test(ta.value) ? ta.value.replace(/^Topic: .*\n/, line) : line + ta.value;
      ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    });
  });


  /* ------------------------------------------------------------ ?topic=hi preselects a contact topic */
  var tq = (location.search.match(/[?&]topic=([^&]+)/) || [])[1];
  if (tq) {
    var tb = $$('[data-topic]').filter(function (b) { return b.getAttribute('data-topic').toLowerCase().indexOf(decodeURIComponent(tq).toLowerCase()) > -1; })[0];
    if (tb) tb.click();
  }

  /* ------------------------------------------------------------ Kiva, the mascot: her lines (copy doc, section 1a) */
  var K = w.NakkieDrone;
  if (K && K.LINES) {
    var L = K.LINES, met = null;
    try { met = localStorage.getItem('nk-kiva-met'); localStorage.setItem('nk-kiva-met', '1'); } catch (e) { }
    if (/\/moneris-/.test(location.pathname)) L.hello = L.back = ["I'll step aside so you can read."];
    if (d.querySelector('.nf-num')) L.hello = L.back = ["This page doesn't exist. Let's get you back."];
  }

  /* ------------------------------------------------------------ copy email */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = $('span', b), old = s.textContent, v = b.getAttribute('data-copy');
      var ok = function () { s.textContent = 'Copied!'; setTimeout(function () { s.textContent = old; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(ok, function () { location.href = 'mailto:' + v; });
      else location.href = 'mailto:' + v;
    });
  });

  /* ------------------------------------------------------------ case study: progress bar + table of contents */
  var prog = $('.progress'), tocLinks = $$('.nk-toc a');
  if (prog) {
    var setP = function () { var h = d.documentElement.scrollHeight - w.innerHeight; prog.style.setProperty('--p', h > 0 ? (w.scrollY / h).toFixed(4) : 0); };
    w.addEventListener('scroll', function () { raf(setP); }, { passive: true }); setP();
  }
  if (tocLinks.length) {
    var map = {}; tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && map[e.target.id]) { tocLinks.forEach(function (a) { a.classList.remove('on'); }); map[e.target.id].classList.add('on'); } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var s = d.getElementById(id); if (s) tio.observe(s); });
  }

  /* ------------------------------------------------------------ skip link */
  var skip = $('.nk-skip');
  if (skip) skip.addEventListener('click', function () { var m = d.getElementById('main'); if (m) setTimeout(function () { m.focus(); }, 0); });

  /* ------------------------------------------------------------ forms */
  var msg = { sending: 'Sending...', sent: 'Thanks! Your message has been sent.', failed: 'Something went wrong. Please try again.', invalid: 'Please check your email and message.' };
  try { var mEl = d.getElementById('nk-messages'); if (mEl) msg = JSON.parse(mEl.textContent); } catch (e) {}
  d.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.matches || !f.matches('form[data-form]')) return;
    e.preventDefault();
    var wrap = f.closest('.w-form'), done = wrap && $('.w-form-done', wrap), fail = wrap && $('.w-form-fail', wrap);
    var btn = $('[type="submit"]', f), label = btn ? btn.innerHTML : '';
    if (fail) fail.style.display = 'none';
    if (btn) { btn.disabled = true; btn.textContent = msg.sending; }
    var data = {}; new FormData(f).forEach(function (v, k) { data[k] = v; });
    fetch(f.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function () { f.reset(); f.style.display = 'none'; if (done) { done.style.display = 'block'; done.focus(); } })
      .catch(function () { if (fail) { fail.style.display = 'block'; fail.focus(); } })
      .then(function () { if (btn) { btn.disabled = false; btn.innerHTML = label; } });
  });

  /* ------------------------------------------------------------ services: where they meet */
  (function () {
    var box = $('[data-caps]'); if (!box) return;
    var svg = $('.caps2-lines', box), mid = $('.caps2-mid', box), chip = $('.caps2-chip', box);
    var cards = $$('.cap2', box), paths = [];
    var NS = 'http://www.w3.org/2000/svg';
    var flows = [], nodes = [];
    var build = function () {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      paths = []; flows = []; nodes = [];
      if (w.innerWidth < 992) return;
      var b = box.getBoundingClientRect(), m = mid.getBoundingClientRect();
      var mx = m.left - b.left + m.width / 2, my = m.top - b.top + m.height / 2, r = m.width / 2 + 2;
      var mk = function (tag, attrs) { var e = d.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); svg.appendChild(e); return e; };
      cards.forEach(function (c, i) {
        var cr = c.getBoundingClientRect(), left = cr.left < m.left;
        var x1 = (left ? cr.right : cr.left) - b.left, y1 = cr.top - b.top + cr.height / 2;
        var dy = Math.max(-r * .72, Math.min(r * .72, (y1 - my) * .8));
        var x2 = mx + (left ? -1 : 1) * Math.sqrt(r * r - dy * dy), y2 = my + dy;
        var cx = (x1 + x2) / 2, dd = 'M' + x1 + ' ' + y1 + ' C' + cx + ' ' + y1 + ' ' + cx + ' ' + y2 + ' ' + x2 + ' ' + y2;
        var side = left ? 'p' : 'b', st = 'animation-delay:' + (-i * .9) + 's;transition-delay:' + (i * .09) + 's';
        paths.push(mk('path', { d: dd, pathLength: 1, 'class': 'trk', style: 'transition-delay:' + (i * .09) + 's' }));
        flows.push(mk('path', { d: dd, pathLength: 1, 'class': 'flow ' + side, style: st }));
        nodes.push([mk('circle', { cx: x1, cy: y1, r: 4, 'class': 'nd ' + side }), mk('circle', { cx: x2, cy: y2, r: 4, 'class': 'nd ' + side })]);
      });
    };
    var clear = function () {
      box.removeAttribute('data-active');
      cards.forEach(function (c) { c.classList.remove('is-on'); });
      paths.concat(flows).forEach(function (p) { p.classList.remove('on'); });
      nodes.forEach(function (n) { n[0].classList.remove('on'); n[1].classList.remove('on'); });
    };
    var on = function (c) {
      var i = cards.indexOf(c), side = c.closest('[data-side]').getAttribute('data-side');
      clear(); box.setAttribute('data-active', side); c.classList.add('is-on');
      if (paths[i]) { paths[i].classList.add('on'); flows[i].classList.add('on'); nodes[i][0].classList.add('on'); nodes[i][1].classList.add('on'); }
      if (chip) chip.textContent = c.getAttribute('data-cap');
    };
    cards.forEach(function (c) {
      c.addEventListener('mouseenter', function () { on(c); });
      c.addEventListener('focus', function () { on(c); });
      c.addEventListener('click', function () { if (c.classList.contains('is-on') && w.innerWidth < 992) clear(); else on(c); });
    });
    box.addEventListener('mouseleave', clear);
    box.addEventListener('focusout', function (e) { if (!box.contains(e.relatedTarget)) clear(); });
    build(); w.addEventListener('resize', build); w.addEventListener('load', build);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(build);
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { build(); svg.getBoundingClientRect(); box.classList.add('is-drawn'); io.disconnect(); setTimeout(build, 1400); } }); }, { threshold: .25 });
      io.observe(box);
    } else box.classList.add('is-drawn');
    if (!reduce) {
      var tick = false;
      w.addEventListener('scroll', function () {
        if (tick) return; tick = true;
        raf(function () {
          tick = false; var b = box.getBoundingClientRect();
          var p = Math.max(0, Math.min(1, 1 - (b.top + b.height / 2) / w.innerHeight));
          box.style.setProperty('--p', p.toFixed(3));
        });
      }, { passive: true });
    }
  })();

  /* ------------------------------------------------------------ the road so far */
  $$('[data-tl]').forEach(function (tl) {
    var rows = $$('.tl-row', tl), sec = tl.closest('section');
    var yr = sec && $('.tl-year', sec), ys = yr && $('span', yr), key = sec && $('.tl-key', sec);
    var cur = -1, tick = false;
    tl.classList.add('is-live');
    var set = function (i) {
      if (i === cur) return; cur = i;
      rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); });
      var r = rows[i], lane = r.getAttribute('data-lane');
      if (key) key.setAttribute('data-on', lane);
      if (yr) {
        yr.style.setProperty('--yc', getComputedStyle(r).getPropertyValue('--cd') || '');
        var v = r.getAttribute('data-year');
        if (ys.textContent === v) return;
        if (reduce) { ys.textContent = v; return; }
        yr.classList.add('out');
        setTimeout(function () { ys.textContent = v; yr.classList.remove('out'); yr.classList.add('in'); ys.getBoundingClientRect(); yr.classList.remove('in'); }, 200);
      }
    };
    var upd = function () {
      tick = false;
      var vh = w.innerHeight, mark = vh * .45, b = tl.getBoundingClientRect();
      tl.style.setProperty('--tp', Math.max(0, Math.min(1, (mark - b.top) / Math.max(1, b.height))).toFixed(4));
      var best = 0, bd = 1e9;
      rows.forEach(function (r, k) { var q = r.getBoundingClientRect(), dd = Math.abs(q.top + Math.min(q.height, 160) / 2 - mark); if (dd < bd) { bd = dd; best = k; } });
      set(best);
    };
    w.addEventListener('scroll', function () { if (!tick) { tick = true; raf(upd); } }, { passive: true });
    w.addEventListener('resize', upd); upd();
  });

  runLoader();
})();

/* =====================================================================
   Light and dark mode toggle. Dark is the default; the visitor's choice is kept in localStorage.
   init.js sets data-theme on <html> before first paint, so there is never a flash.
   This file adds the sun and moon button beside the sound button and handles the switch.
   ===================================================================== */
(function (d, w) {
  'use strict';
  var h = d.documentElement;
  if (d.querySelector('.nk-theme')) return;
  var reduce = h.classList.contains('reduce');
  var meta = d.querySelector('meta[name="theme-color"]'), metaDark = meta ? meta.getAttribute('content') : '';
  var get = function () { return h.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; };

  var btn = d.createElement('button');
  btn.type = 'button';
  btn.className = 'nk-theme';
  btn.setAttribute('data-theme-toggle', '');
  btn.innerHTML =
    '<svg class="nk-theme-ico" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<mask id="nk-theme-cut"><rect width="24" height="24" fill="#fff"/><circle class="nk-theme-bite" cx="17" cy="7" r="7" fill="#000"/></mask>' +
      '<circle class="nk-theme-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#nk-theme-cut)"/>' +
      '<g class="nk-theme-rays" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
        '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' +
      '</g>' +
    '</svg>' +
    '<span class="nk-theme-tip" aria-hidden="true"></span>';
  var tip = btn.querySelector('.nk-theme-tip');

  function paint() {
    var light = get() === 'light';
    /* the label names what a press does */
    btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    tip.textContent = light ? 'Dark mode' : 'Light mode';
    if (meta) meta.setAttribute('content', light ? '#F3EFF8' : metaDark);
  }

  function apply(next) {
    h.setAttribute('data-theme', next);
    try { w.localStorage.setItem('nk-theme', next); } catch (e) {}
    paint();
    var ev; try { ev = new CustomEvent('nk-theme', { detail: next }); } catch (e) { ev = d.createEvent('CustomEvent'); ev.initCustomEvent('nk-theme', false, false, next); }
    w.dispatchEvent(ev);
  }

  btn.addEventListener('click', function () {
    var next = get() === 'light' ? 'dark' : 'light';
    if (reduce) { apply(next); return; }
    /* a soft circle of the new theme opens out from the button; older browsers get a gentle crossfade */
    if (d.startViewTransition) {
      var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var R = Math.hypot(Math.max(x, w.innerWidth - x), Math.max(y, w.innerHeight - y));
      h.classList.add('nk-vt');
      var vt = d.startViewTransition(function () { apply(next); });
      vt.ready.then(function () {
        h.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
      vt.finished.then(function () { h.classList.remove('nk-vt'); }, function () { h.classList.remove('nk-vt'); });
    } else {
      h.classList.add('nk-theme-fade');
      apply(next);
      setTimeout(function () { h.classList.remove('nk-theme-fade'); }, 700);
    }
  });

  /* keep tabs in step: switching in one tab switches the others */
  w.addEventListener('storage', function (e) {
    if (e.key === 'nk-theme' && (e.newValue === 'light' || e.newValue === 'dark') && e.newValue !== get()) apply(e.newValue);
  });

  function mount() {
    var wrap = d.querySelector('.site-header .wrap');
    if (wrap) {
      var before = wrap.querySelector('.nk-sound') || wrap.querySelector('.head-cta') || wrap.querySelector('.menu-btn');
      wrap.insertBefore(btn, before || null);
    } else {
      btn.classList.add('nk-float'); d.body.appendChild(btn);
    }
  }
  paint();
  mount();
})(document, window);
