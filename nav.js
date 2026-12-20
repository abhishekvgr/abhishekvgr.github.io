// Click-to-open dropdowns in the top nav.
(function () {
  var dropdowns = document.querySelectorAll('nav .dropdown');
  function closeAll(except) {
    dropdowns.forEach(function (d) {
      if (d === except) return;
      d.classList.remove('open');
      d.querySelector('.drop-label').setAttribute('aria-expanded', 'false');
    });
  }
  dropdowns.forEach(function (d) {
    var btn = d.querySelector('.drop-label');
    btn.addEventListener('click', function () {
      var open = !d.classList.contains('open');
      closeAll(d);
      d.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        // Keep the menu on screen: right-align it if it would run off the right edge.
        var menu = d.querySelector('.menu');
        menu.style.left = ''; menu.style.right = '';
        if (menu.getBoundingClientRect().right > document.documentElement.clientWidth - 8) {
          menu.style.left = 'auto'; menu.style.right = '-8px';
        }
      }
    });
    d.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { closeAll(); });
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('nav .dropdown')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });
})();
