// Bella Capelli Salone: small progressive enhancements. The site works without JS.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  // Prefill the callback form's service from ?service=
  var params = new URLSearchParams(location.search);
  var svc = document.getElementById('service');
  if (svc && params.get('service')) {
    var v = params.get('service');
    Array.prototype.forEach.call(svc.options, function (o) { if (o.value === v) svc.value = v; });
  }
})();
