(function () {
  var b = document.querySelector('.burger');
  var m = document.getElementById('menu');
  if (!b || !m) { return; }
  b.addEventListener('click', function () {
    var open = m.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && m.classList.contains('open')) {
      m.classList.remove('open');
      b.setAttribute('aria-expanded', 'false');
      b.focus();
    }
  });
})();
