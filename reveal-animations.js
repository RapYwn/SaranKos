(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Default selector set for auto-reveal elements
  var fallbackSel = 'section, article, .card, .panel, .product-card, .menu-card, .kos-card, .gallery-item';
  var els = document.querySelectorAll('[data-reveal]');

  if (!els.length) {
    els = document.querySelectorAll(fallbackSel);
    els.forEach(function (el, i) {
      el.setAttribute('data-reveal', i === 0 ? 'zoom' : 'fade');
    });
  }

  // Fallback for browsers without IntersectionObserver – show everything immediately
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('revealed'); });
    return;
  }

  // Staggered containers: give children a CSS index variable for smoother, natural delays
  var staggerContainers = document.querySelectorAll('[data-reveal="stagger"]');
  staggerContainers.forEach(function (container) {
    container.querySelectorAll(':scope > *').forEach(function (child, i) {
      child.style.setProperty('--stagger-index', i);
    });
  });

  // Improved observer: multi-threshold for smoother triggering & generous margin
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: [0, 0.12, 0.25, 0.5, 0.75, 1],
    rootMargin: '0px 0px -12% 0px'
  });

  els.forEach(function (el, i) {
    el.style.setProperty('--reveal-delay', Math.min(i * 70, 650) + 'ms');
    io.observe(el);
  });
})();
