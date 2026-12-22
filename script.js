(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }));
  }

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card[data-category]')];
  const count = document.querySelector('#results-count');
  const setFilter = (filter) => {
    let visible = 0;
    cards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (count) count.textContent = `Showing ${visible} ${visible === 1 ? 'project' : 'projects'}`;
  };
  filterButtons.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  document.querySelectorAll('[data-category-link]').forEach(link => link.addEventListener('click', () => {
    const filter = link.dataset.categoryLink;
    setFilter(filter);
  }));

  const cfg = window.PORTFOLIO_CONFIG || {};
  const actions = document.querySelector('#contact-actions');
  if (actions) {
    const links = [];
    if (typeof cfg.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email)) {
      links.push({ label: 'Email Matthew ↗', href: `mailto:${cfg.email}` });
    }
    if (typeof cfg.linkedin === 'string' && /^https:\/\/(www\.)?linkedin\.com\//.test(cfg.linkedin)) {
      links.push({ label: 'LinkedIn ↗', href: cfg.linkedin, external: true });
    }
    if (typeof cfg.github === 'string' && /^https:\/\/github\.com\//.test(cfg.github)) {
      links.push({ label: 'GitHub ↗', href: cfg.github, external: true });
    }
    if (links.length) {
      actions.replaceChildren();
      links.forEach(item => {
        const a = document.createElement('a');
        a.className = 'contact-link'; a.textContent = item.label; a.href = item.href;
        if (item.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        actions.appendChild(a);
      });
    }
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
