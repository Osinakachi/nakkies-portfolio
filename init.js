/* Runs first, in <head>: marks JS as on, sets the colour theme before first paint, and decides if the opening loader plays (once per visit). */
(function (d, w) {
  var h = d.documentElement;
  h.className = h.className.replace('no-js', 'js');
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) h.className += ' reduce';
  /* theme: dark is the default for everyone; light only when the visitor chose it */
  var theme = 'dark';
  try { if (localStorage.getItem('nk-theme') === 'light') theme = 'light'; } catch (e) {}
  h.setAttribute('data-theme', theme);
  /* light twins of the dark section moods, so colour shifts on scroll keep flowing in light mode */
  var LIGHT = {
    '#121019': '#F3EFF8', '#1B1536': '#ECE7FB', '#26112B': '#F8E9F1', '#0C2427': '#E5F4F1',
    '#0F1630': '#E8EBF9', '#2A1622': '#F9E8EC', '#2A1A12': '#FAEDE0', '#F4F1EA': '#FCFAF5',
    '#A299FF': '#DCD6FF', '#FFB86B': '#FFE3C2'
  };
  w.nkTheme = {
    get: function () { return h.getAttribute('data-theme') || 'dark'; },
    tone: function (c) {
      if (!c || h.getAttribute('data-theme') !== 'light') return c;
      return LIGHT[String(c).trim().toUpperCase()] || c;
    }
  };
  try {
    if (!reduce && !sessionStorage.getItem('nk-seen')) h.className += ' is-loading';
  } catch (e) { /* storage blocked: skip the loader */ }
})(document, window);
