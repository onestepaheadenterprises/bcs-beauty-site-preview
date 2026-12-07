// BCS Beauty Distributors: small progressive enhancements. The site works without JS.
(function () {
  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Prefill contact form from ?product= / ?topic=
  var params = new URLSearchParams(location.search);
  var productField = document.getElementById('product-field');
  if (productField && params.get('product')) {
    productField.value = params.get('product').replace(/-/g, ' ');
  }
  var topic = document.getElementById('topic');
  if (topic && params.get('topic')) {
    var t = params.get('topic');
    var match = Array.prototype.find.call(topic.options, function (o) { return o.value === t; });
    if (match) topic.value = t;
  }
  if (topic && params.get('product')) topic.value = 'quote';

  // Shop filtering
  var grid = document.getElementById('product-grid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.product-card'));
  var original = cards.slice();
  var form = document.getElementById('filters');
  var q = document.getElementById('q');
  var sort = document.getElementById('sort');
  var chips = document.querySelectorAll('.chip[data-cat]');
  var count = document.getElementById('result-count');
  var none = document.getElementById('no-results');
  var state = { cat: params.get('category') || '' };

  var brandParam = params.get('brand');
  if (brandParam) {
    var box = form.querySelector('input[name="brand"][value="' + brandParam + '"]');
    if (box) box.checked = true;
  }

  function checked(name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }

  function apply() {
    var brands = checked('brand'), types = checked('type'), concerns = checked('concern');
    var inStock = checked('instock').length > 0;
    var term = (q.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var d = c.dataset;
      var ok = (!state.cat || d.category === state.cat) &&
        (!brands.length || brands.indexOf(d.brand) > -1) &&
        (!types.length || types.indexOf(d.type) > -1) &&
        (!concerns.length || concerns.some(function (x) { return d.concerns.split(',').indexOf(x) > -1; })) &&
        (!inStock || d.instock === 'true') &&
        (!term || (d.name + ' ' + d.brand.toLowerCase() + ' ' + d.type.toLowerCase()).indexOf(term) > -1);
      c.hidden = !ok;
      if (ok) shown++;
    });
    chips.forEach(function (ch) { ch.setAttribute('aria-pressed', String(ch.dataset.cat === state.cat)); });
    count.textContent = shown + (shown === 1 ? ' product' : ' products');
    none.hidden = shown !== 0;
    var url = new URL(location.href);
    if (state.cat) url.searchParams.set('category', state.cat); else url.searchParams.delete('category');
    history.replaceState(null, '', url);
  }

  function reorder() {
    var list = original.slice();
    var by = function (a, b) { return a.dataset.name.localeCompare(b.dataset.name); };
    if (sort.value === 'az') list.sort(by);
    if (sort.value === 'za') list.sort(function (a, b) { return by(b, a); });
    if (sort.value === 'stock') list.sort(function (a, b) { return (b.dataset.instock === 'true') - (a.dataset.instock === 'true'); });
    list.forEach(function (c) { grid.appendChild(c); });
  }

  chips.forEach(function (ch) { ch.addEventListener('click', function () { state.cat = ch.dataset.cat; apply(); }); });
  form.addEventListener('change', apply);
  form.addEventListener('reset', function () { setTimeout(apply, 0); });
  q.addEventListener('input', apply);
  sort.addEventListener('change', reorder);

  var ftoggle = document.querySelector('.filters-toggle');
  if (ftoggle) ftoggle.addEventListener('click', function () {
    var open = form.classList.toggle('is-open');
    ftoggle.setAttribute('aria-expanded', String(open));
  });

  apply();
})();
