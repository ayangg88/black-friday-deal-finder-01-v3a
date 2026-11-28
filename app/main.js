// The Verdict Ledger — verdict-first editorial deal finder. No network loads; all data is in data.js.
(function () {
  var DEALS = window.DEALS || [];
  var app = document.getElementById('app');
  var sourcesEl = document.getElementById('sources');
  sourcesEl.textContent = 'Sources checked 28 Nov 2026: ' + (window.SOURCES || []).join(' · ') + '.';

  var VERDICTS = {
    'REAL DEAL': { cls: 'real', label: 'Real deal', sub: 'Verified' },
    'GOOD PRICE': { cls: 'good', label: 'Good price', sub: 'Solid cut' },
    'WAIT': { cls: 'wait', label: 'Wait', sub: 'Read the catch' },
    'FAKE SALE': { cls: 'fake', label: 'Fake sale', sub: 'Inflated “was”' }
  };
  var CATEGORIES = [];
  DEALS.forEach(function (d) { if (CATEGORIES.indexOf(d.category) === -1) CATEGORIES.push(d.category); });
  var STORES = [];
  DEALS.forEach(function (d) { if (STORES.indexOf(d.store) === -1) STORES.push(d.store); });

  var state = { q: '', cat: 'All', store: 'All', min: 0, sort: 'verdict', verdict: 'All' };

  function money(n) {
    return '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2));
  }
  function pct(d) { return Math.round((1 - d.price / d.was) * 100); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function stamp(d, big) {
    var v = VERDICTS[d.verdict];
    return '<span class="stamp ' + v.cls + '"' + (big ? ' style="font-size:16px;padding:7px 12px"' : '') + '>' +
      v.label + '<span class="sub">' + v.sub + '</span></span>';
  }
  function historyBar(d) {
    var p = pct(d);
    return '<div class="history" aria-label="Price history: was ' + money(d.was) + ', now ' + money(d.price) + '">' +
      '<div class="bar"><i style="width:' + Math.max(4, 100 - p) + '%"></i><b></b></div>' +
      '<div class="labels"><span>Usual ' + money(d.was) + '</span><span>Today ' + money(d.price) + ' · −' + p + '%</span></div>' +
      (d.atl ? '<div class="atl">★ New all-time low — verified by the trackers</div>' : '') +
      '</div>';
  }
  function cardHTML(d) {
    return '<article class="card">' +
      '<div class="card-top"><span class="cat">' + esc(d.category) + ' · ' + esc(d.store) + '</span>' + stamp(d) + '</div>' +
      '<h3><a href="#/deal/' + d.id + '">' + esc(d.product) + '</a></h3>' +
      '<p class="evidence">' + esc(d.evidence) + '</p>' +
      '<div class="price-row"><span class="now">' + money(d.price) + '</span>' +
      '<span class="was">' + money(d.was) + '</span><span class="off">−' + pct(d) + '% · save ' + money(d.was - d.price) + '</span></div>' +
      historyBar(d) +
      '<div class="foot"><span>Checked ' + esc(d.checked) + '</span>' +
      '<a href="' + esc(d.link) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + ' →</a></div>' +
      '</article>';
  }
  function heroHTML(d) {
    return '<section class="hero" aria-label="Deal of the Weekend">' +
      '<p class="kicker" style="margin-top:0">Deal of the Weekend — our single best verified deal</p>' +
      stamp(d, true) +
      '<h3>' + esc(d.product) + '</h3>' +
      '<p class="lede">' + esc(d.note) + '</p>' +
      '<p class="evidence">' + esc(d.evidence) + '</p>' +
      '<div class="prices"><span class="price-now">' + money(d.price) + '</span>' +
      '<span class="price-was">' + money(d.was) + '</span>' +
      '<span class="price-off">−' + pct(d) + '% · save ' + money(d.was - d.price) + '</span></div>' +
      historyBar(d) +
      '<p class="meta">' + esc(d.store) + ' · Checked ' + esc(d.checked) + ' · Source: ' + esc(d.source) + '</p>' +
      '<div class="actions"><a class="btn" href="' + esc(d.link) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + ' →</a>' +
      '<a class="btn ghost" href="#/deal/' + d.id + '">Read the full verdict</a></div>' +
      '</section>';
  }
  function rankVerdict(d) {
    return { 'REAL DEAL': 0, 'GOOD PRICE': 1, 'WAIT': 2, 'FAKE SALE': 3 }[d.verdict];
  }
  function filtered() {
    var list = DEALS.filter(function (d) {
      if (state.verdict !== 'All' && d.verdict !== state.verdict) return false;
      if (state.cat !== 'All' && d.category !== state.cat) return false;
      if (state.store !== 'All' && d.store !== state.store) return false;
      if (pct(d) < state.min) return false;
      if (state.q) {
        var hay = (d.product + ' ' + d.store + ' ' + d.category + ' ' + d.evidence).toLowerCase();
        if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
      }
      return true;
    });
    var s = state.sort;
    list.sort(function (a, b) {
      if (s === 'discount') return pct(b) - pct(a);
      if (s === 'price-low') return a.price - b.price;
      if (s === 'price-high') return b.price - a.price;
      if (s === 'saving') return (b.was - b.price) - (a.was - a.price);
      return rankVerdict(a) - rankVerdict(b) || pct(b) - pct(a);
    });
    return list;
  }
  function countsHTML() {
    var c = { 'REAL DEAL': 0, 'GOOD PRICE': 0, 'WAIT': 0, 'FAKE SALE': 0 };
    DEALS.forEach(function (d) { c[d.verdict]++; });
    return '<div class="verdict-counts">' +
      '<span class="vcount real"><b>' + c['REAL DEAL'] + '</b> real deals</span>' +
      '<span class="vcount good"><b>' + c['GOOD PRICE'] + '</b> good prices</span>' +
      '<span class="vcount wait"><b>' + c['WAIT'] + '</b> wait</span>' +
      '<span class="vcount fake"><b>' + c['FAKE SALE'] + '</b> fake sale</span>' +
      '<span class="vcount"><b>' + DEALS.length + '</b> deals checked 28 Nov 2026</span></div>';
  }
  function toolbarHTML() {
    var catOpts = ['All'].concat(CATEGORIES).map(function (c) {
      return '<option' + (state.cat === c ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join('');
    var storeOpts = ['All'].concat(STORES).map(function (s) {
      return '<option' + (state.store === s ? ' selected' : '') + '>' + esc(s) + '</option>';
    }).join('');
    return '<div class="toolbar" role="search">' +
      '<input type="search" id="q" placeholder="Search a product, store or brand…" value="' + esc(state.q) + '" aria-label="Search deals">' +
      '<select id="f-cat" aria-label="Filter by category">' + catOpts + '</select>' +
      '<select id="f-store" aria-label="Filter by store">' + storeOpts + '</select>' +
      '<select id="f-min" aria-label="Minimum discount">' +
      [0, 20, 30, 40, 50].map(function (m) {
        return '<option value="' + m + '"' + (state.min === m ? ' selected' : '') + '>' + (m === 0 ? 'Any discount' : 'At least ' + m + '% off') + '</option>';
      }).join('') + '</select>' +
      '<select id="f-sort" aria-label="Sort deals">' +
      [['verdict', 'Sort: verdict first'], ['discount', 'Sort: biggest % off'], ['saving', 'Sort: biggest saving $'],
       ['price-low', 'Sort: price, low to high'], ['price-high', 'Sort: price, high to low']].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="chips" id="chips">' +
      ['All', 'REAL DEAL', 'GOOD PRICE', 'WAIT', 'FAKE SALE'].map(function (v) {
        return '<button class="chip" data-v="' + esc(v) + '" aria-pressed="' + (state.verdict === v) + '">' +
          (v === 'All' ? 'All verdicts' : VERDICTS[v].label) + '</button>';
      }).join('') + '</div>';
  }
  function renderList() {
    var hero = DEALS[0];
    var list = filtered();
    var html = '<p class="kicker">The Ledger · ' + window.CHECKED_AT + '</p>' +
      '<h2 class="section">Verdict first. Price second.</h2>' +
      '<p class="section-sub">Read the stamp, then the evidence. If the stamp says fake sale, the price is not the story — the inflated “was” price is.</p>' +
      heroHTML(hero) + countsHTML() + toolbarHTML() +
      '<p class="count" id="count"></p><div class="stream" id="stream"></div>';
    app.innerHTML = html;
    var stream = document.getElementById('stream');
    var count = document.getElementById('count');
    function draw() {
      var l = filtered();
      count.textContent = l.length + ' of ' + DEALS.length + ' verdicts shown';
      stream.innerHTML = l.length ? l.map(cardHTML).join('') :
        '<p class="empty">No verdict matches that search. Loosen a filter — the deals are all still here.</p>';
    }
    document.getElementById('q').addEventListener('input', function (e) { state.q = e.target.value; draw(); });
    document.getElementById('f-cat').addEventListener('change', function (e) { state.cat = e.target.value; draw(); });
    document.getElementById('f-store').addEventListener('change', function (e) { state.store = e.target.value; draw(); });
    document.getElementById('f-min').addEventListener('change', function (e) { state.min = Number(e.target.value); draw(); });
    document.getElementById('f-sort').addEventListener('change', function (e) { state.sort = e.target.value; draw(); });
    document.getElementById('chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.verdict = b.getAttribute('data-v');
      document.querySelectorAll('.chip').forEach(function (c) {
        c.setAttribute('aria-pressed', c.getAttribute('data-v') === state.verdict);
      });
      draw();
    });
    draw();
  }
  function renderDetail(id) {
    var d = null;
    DEALS.forEach(function (x) { if (x.id === id) d = x; });
    if (!d) { renderList(); return; }
    app.innerHTML = '<article class="detail">' +
      '<a class="back" href="#/">← Back to the Ledger</a>' +
      '<p class="kicker">The full verdict</p>' + stamp(d, true) +
      '<h2>' + esc(d.product) + '</h2>' +
      '<p class="lede">' + esc(d.note) + '</p>' +
      '<div class="prices"><span class="price-now">' + money(d.price) + '</span>' +
      '<span class="price-was">' + money(d.was) + '</span>' +
      '<span class="price-off">−' + pct(d) + '% · save ' + money(d.was - d.price) + '</span></div>' +
      historyBar(d) +
      '<dl>' +
      '<dt>Verdict</dt><dd><strong>' + esc(d.verdict) + '</strong> — ' + esc(d.evidence) + '</dd>' +
      '<dt>Store</dt><dd>' + esc(d.store) + '</dd>' +
      '<dt>Category</dt><dd>' + esc(d.category) + '</dd>' +
      '<dt>Sale price</dt><dd>' + money(d.price) + '</dd>' +
      '<dt>Usual price</dt><dd>' + money(d.was) + '</dd>' +
      '<dt>Checked</dt><dd>' + esc(d.checked) + '</dd>' +
      '<dt>Source</dt><dd>' + esc(d.source) + '</dd>' +
      '</dl>' +
      '<div class="actions"><a class="btn" href="' + esc(d.link) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + ' →</a> ' +
      '<a class="btn ghost" href="#/">Back to the Ledger</a></div>' +
      '</article>';
    window.scrollTo(0, 0);
  }
  function route() {
    var h = location.hash || '#/';
    if (h.indexOf('#/deal/') === 0) { renderDetail(h.slice(7)); return; }
    if (h === '#/real') { state.verdict = 'REAL DEAL'; renderList(); return; }
    if (h === '#/fake') { state.verdict = 'FAKE SALE'; renderList(); return; }
    if (h === '#/how') { document.querySelector('.colophon').scrollIntoView(); renderList(); return; }
    state.verdict = 'All';
    renderList();
  }
  window.addEventListener('hashchange', route);
  route();
})();
