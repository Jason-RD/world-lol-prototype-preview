/* For looking at the design only. Not part of the store. Brings the running store into the state that the address names. The bar to pick another one stands in frame.js.
   The steps of each state stand in states.js. They use the store's own actions, so a state is reached the way a shopper reaches it. */
(function () {
  var q = new URLSearchParams(location.search), root = document.documentElement, all = window.WL_STATES[root.dataset.page], id = all[q.get('state')] ? q.get('state') : Object.keys(all)[0], W = window.W;
  if (root.dataset.page==='home'&&!q.has('review')&&!q.has('state')) { root.dataset.done='1'; return; }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  async function play(s) {
    var S = W.S, k; await W.need('js/demo'); W.ACT['demo.reset']();
    for (k of Object.keys(S.look)) if (['open', 'up', 'all', 'list'].indexOf(k) < 0) delete S.look[k];
    for (k of Object.keys(S.look.list || {})) delete S.look.list[k]; S.look.menu = null; S.look.open = {}; S.over = null; S.find = null; S.fresh = null; S.theme = '';
    if (s.try) { await W.run('demo.try', s.try); await wait(120); } else await W.run('who', s.who);
    if (s.s) Object.assign(S, JSON.parse(JSON.stringify(s.s)));
    var at = s.at;
    if (at != null || !s.try) { await W.goTo('#/' + (at || '')); history.replaceState(null, '', '#/' + (at || '')); }
    S.look.all = !s.load; if (s.load) { S.look.up.clear(); S.look.hold = 1; } if (window.PP && window.PP.settle) await window.PP.settle(); W.draw(true); await wait(60);
    if (s.go === 'run') { await W.run('co.sign'); for (k = 0; k < 12 && S.over; k++) { await W.run('sig.next'); await W.run('sig.yes'); await wait(950); } }
    for (var x of s.do || []) {
      if (Array.isArray(x)) { await W.run(x[0], x[1], document.body); continue; } if (x[0] === '~') { await wait(+x.slice(1)); continue; }
      var how = x.slice(1).split(' ')[0], sel = x.slice(how.length + 2), i = sel.indexOf('='), e;
      if (how === 'to') { e = document.querySelector(sel); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 190); }
      if (how === 'walk') { e = document.querySelector(sel.slice(0, i)); var r = e.getBoundingClientRect(); e.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: r.left + r.width * +sel.slice(i + 1), clientY: r.top + r.height / 2 })); }
      if (how === 'focus') document.querySelector(sel).focus(); if (how === 'tap') document.querySelector(sel).click();
      if (how === 'type') { e = document.querySelector(sel.slice(0, i)); e.focus(); e = document.querySelector(sel.slice(0, i)); e.value = sel.slice(i + 1); e.dispatchEvent(new Event('input', { bubbles: true })); }
    }
  }
  (function ready() { if (!root.dataset.ready) return setTimeout(ready, 20); play(all[id]).then(function () { root.dataset.state = id; root.dataset.done = '1'; }); if (q.has('review') && !q.get('shot') && self === top) window.WL_BAR(id); })();
})();
