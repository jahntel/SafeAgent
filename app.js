(function () {
  var side = document.getElementById('sidebar');
  var btn = document.getElementById('menuBtn');
  var scrim = null;

  function closeMenu() {
    side.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    if (scrim) { scrim.remove(); scrim = null; }
  }

  function openMenu() {
    side.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    scrim = document.createElement('button');
    scrim.className = 'scrim';
    scrim.setAttribute('aria-label', 'Close contents');
    scrim.addEventListener('click', closeMenu);
    document.body.appendChild(scrim);
  }

  if (btn) {
    btn.addEventListener('click', function () {
      if (side.classList.contains('open')) closeMenu(); else openMenu();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('#navList a'));
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 980px)').matches) closeMenu();
    });
  });

  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function setCurrent(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible[en.target.id] = en.isIntersecting ? en.boundingClientRect.top : null;
      });
      var best = null;
      sections.forEach(function (s) {
        if (s.id in visible && visible[s.id] !== null) {
          if (best === null || Math.abs(visible[s.id]) < Math.abs(visible[best])) best = s.id;
        }
      });
      if (best) setCurrent(best);
    }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.2] });

    sections.forEach(function (s) { io.observe(s); });
    setCurrent(sections[0].id);
  }
})();
