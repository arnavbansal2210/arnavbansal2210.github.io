(() => {
  const root = document.documentElement;

  // Light / dark toggle (choice is remembered)
  const themeBtn = document.querySelector('.theme-toggle');
  const labelTheme = () => themeBtn && themeBtn.setAttribute('aria-label',
    root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  labelTheme();
  if (themeBtn) themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    labelTheme();
  });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const links = document.querySelector('.nav-links');
  if (menuBtn) menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Fade sections up as they scroll into view (slightly staggered)
  const items = [...document.querySelectorAll('[data-reveal]')];
  items.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + 'ms';
  });
  const show = el => {
    el.classList.add('in');
    setTimeout(() => { el.style.transitionDelay = ''; }, 900);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(show);
  }

  // Experience filter tabs
  const filters = document.querySelectorAll('.filter');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll('.tl-item').forEach(item => {
      const show = f === 'all' || item.dataset.cat.split(' ').includes(f);
      item.hidden = !show;
      if (show) item.classList.add('in');
    });
  }));

  // "More" panel
  document.querySelectorAll('.more-toggle').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const text = btn.querySelector('.txt');
    const closedText = text.textContent;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      panel.classList.toggle('open', open);
      panel.inert = !open;
      text.textContent = open ? 'Show less' : closedText;
    });
  });

  // Copy email button
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const status = document.getElementById(btn.dataset.status);
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      status.textContent = 'Copied!';
      status.classList.add('show');
      setTimeout(() => status.classList.remove('show'), 1800);
    } catch (e) {
      window.location.href = 'mailto:' + btn.dataset.copy;
    }
  }));
})();
