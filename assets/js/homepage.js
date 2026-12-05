// Keep section navigation usable with a fixed masthead and the mobile menu.
(() => {
  const newsList = document.querySelector('#news-list');
  const newsToggle = document.querySelector('.news-toggle');
  if (newsList && newsToggle && newsList.querySelector('.news-list__older')) {
    newsToggle.addEventListener('click', () => {
      const expanded = newsToggle.getAttribute('aria-expanded') !== 'true';
      newsList.classList.toggle('is-expanded', expanded);
      newsToggle.setAttribute('aria-expanded', String(expanded));
      newsToggle.textContent = expanded ? 'Show less' : 'Show more';
    });
    newsToggle.hidden = false;
  }

  const masthead = document.querySelector('.masthead');
  const nav = document.querySelector('#site-nav');
  if (!masthead || !nav) return;

  const links = Array.from(nav.querySelectorAll('a[href*="#"]')).filter(link => {
    const url = new URL(link.href);
    return url.origin === window.location.origin && url.hash.length > 1;
  });
  const sections = links.map(link => document.getElementById(new URL(link.href).hash.slice(1)));
  const menu = nav.querySelector('.hidden-links');
  const toggle = nav.querySelector('button');

  const updateOffset = () => {
    document.documentElement.style.setProperty('--homepage-scroll-offset', `${masthead.offsetHeight + 24}px`);
  };
  updateOffset();
  new ResizeObserver(updateOffset).observe(masthead);

  const updateCurrentSection = () => {
    let current = sections.find(Boolean);
    sections.forEach(section => {
      if (section && section.getBoundingClientRect().top <= masthead.offsetHeight + 40) current = section;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = sections.filter(Boolean).pop();
    }
    links.forEach((link, index) => {
      if (current && sections[index] === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  links.forEach((link, index) => {
    const section = sections[index];
    if (!section) return;
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      menu.classList.add('hidden');
      toggle.classList.remove('close');
      toggle.setAttribute('aria-expanded', 'false');
      const hash = new URL(link.href).hash;
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      // Pointer navigation should not leave a focus ring around the heading.
      if (event.detail === 0) section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }, true);
  });

  toggle.addEventListener('click', () => {
    requestAnimationFrame(() => toggle.setAttribute('aria-expanded', String(!menu.classList.contains('hidden'))));
  });
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateCurrentSection();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  updateCurrentSection();
})();
