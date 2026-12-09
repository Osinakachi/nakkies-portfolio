/* Runs first, in <head>: marks JS as on, and decides if the opening loader plays (once per visit). */
(function (d, w) {
  var h = d.documentElement;
  h.className = h.className.replace('no-js', 'js');
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) h.className += ' reduce';
  try {
    if (!reduce && !sessionStorage.getItem('nk-seen')) h.className += ' is-loading';
  } catch (e) { /* storage blocked: skip the loader */ }
})(document, window);
