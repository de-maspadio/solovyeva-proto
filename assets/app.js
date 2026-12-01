// Студия Анастасии Соловьевой: шапка, мобильное меню, липкая плашка, появление секций.
(function () {
  const header = document.getElementById('header');
  const panel = document.getElementById('mobile-panel');
  const burger = document.querySelector('.burger');
  const bar = document.getElementById('sticky-bar');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // --- шапка: уплотняется после 12 px ---
  let last = -1;
  function onScroll() {
    const y = window.scrollY || 0;
    if ((y > 12) !== (last > 12)) header.classList.toggle('is-scrolled', y > 12);
    last = y;
    if (bar) bar.classList.toggle('is-visible', y > 420);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // --- мобильное меню ---
  let open = false;
  function setMenu(next) {
    if (!panel || !burger) return;
    open = next;
    burger.setAttribute('aria-expanded', String(next));
    burger.setAttribute('aria-label', next ? 'Закрыть меню' : 'Открыть меню');
    if (next) {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      const first = panel.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    } else {
      panel.classList.remove('is-open');
      document.body.style.overflow = '';
      const done = () => {
        panel.hidden = true;
        panel.removeEventListener('transitionend', done);
      };
      panel.addEventListener('transitionend', done);
      setTimeout(() => {
        if (!open) panel.hidden = true;
      }, 260);
    }
  }

  if (burger) {
    burger.addEventListener('click', () => setMenu(!open));
  }

  if (panel) {
    panel.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setMenu(false);
      if (burger) burger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!open) return;
    if (panel && panel.contains(e.target)) return;
    if (burger && burger.contains(e.target)) return;
    setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && open) setMenu(false);
  });

  // --- появление секций ---
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (reduce.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  items.forEach((el) => io.observe(el));
})();
