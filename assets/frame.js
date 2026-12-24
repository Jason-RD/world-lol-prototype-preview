/* For looking at the design only. Not part of the store. Runs first, in the head of a page of this package.
   ?state=<id> brings the page into a state   ?theme=light|dark forces the look   ?shot=full|view leaves out the review bar, for a picture */
(function () {
  var q = new URLSearchParams(location.search), root = document.documentElement, d = root.dataset;
  if (q.get('theme')) { d.theme = q.get('theme'); d.fixed = '1'; }
  if (q.get('shot')) d.shot = q.get('shot');
  /* The review bar: which page, which screen of it, light or dark, desktop or phone. It never lies over the store: it is the first thing of the page and scrolls away with it,
     and beside the phone where a phone is drawn in a wide window. */
  window.WL_BAR = function (id) {
    var P = window.WL_PAGES, all = window.WL_STATES[d.page], esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    var opt = function (list, at) { return list.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === at ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join(''); };
    var here = d.width === '390' ? 'phone' : 'desktop', other = here === 'phone' ? 'desktop' : 'phone', b = document.createElement('div');
    var to = function (page, file, set) { var p = new URLSearchParams(q); p.delete('shot'); Object.keys(set).forEach(function (k) { if (set[k]) p.set(k, set[k]); else p.delete(k); }); var s = p.toString(); return '../' + P[page][1] + '/' + file + '.html' + (s ? '?' + s : ''); };
    b.className = 'v-bar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'For the review only');
    b.innerHTML = '<label>Page <select>' + opt(Object.keys(P).map(function (k) { return [k, P[k][0]]; }), d.page) + '</select></label><label>Screen <select>' + opt(Object.keys(all).map(function (k) { return [k, all[k].t]; }), id || Object.keys(all)[0]) + '</select></label><label>Colors <select>' + opt([['', 'as my device'], ['light', 'light'], ['dark', 'dark']], q.get('theme') || '') + '</select></label><a href="' + esc(to(d.page, other, {})) + '">Show it on a ' + other + '</a>';
    var s = b.querySelectorAll('select'); s[0].onchange = function () { location.href = to(s[0].value, here, { state: '' }); }; s[1].onchange = function () { location.href = to(d.page, here, { state: s[1].value }); }; s[2].onchange = function () { location.href = to(d.page, here, { theme: s[2].value }); };
    document.body.insertBefore(b, document.body.firstChild);
  };
  // a phone page in a wide window shows itself in a frame of 390 px, so that every width rule answers as on a phone
  if (d.width === '390' && innerWidth > 480 && !q.get('shot') && self === top) {
    window.stop(); var src = location.pathname.split('/').pop() + location.search; d.framed = '1';
    root.innerHTML = '<head><title>' + document.title + '</title></head><body><main class="v-phone"><iframe title="The page on a phone, 390 px wide" src="' + src.replace(/"/g, '') + '"></iframe></main></body>';
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '../../assets/review.css'; document.head.appendChild(l); var t = document.createElement('link'); t.rel = 'stylesheet'; t.href = '../../tokens/tokens.css'; document.head.appendChild(t);
    var s = document.createElement('script'); s.src = '../../assets/states.js'; s.onload = function () { if(q.has('review'))window.WL_BAR(q.get('state')); }; document.head.appendChild(s); return;
  }
  if (!location.hash && d.at != null) history.replaceState(null, '', location.href.split('#')[0] + '#/' + d.at);
})();
