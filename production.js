(() => {
  const menu = document.querySelector('.menu-toggle');
  const links = document.querySelector('.navlinks');
  const closeMenu = () => {
    links.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menu');
  };
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  links.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  addEventListener('resize', () => { if (innerWidth > 720) closeMenu(); });
  addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

  const items = [...links.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('section[id]')];
  const markSection = () => {
    const visible = sections.filter((section) => section.getBoundingClientRect().top < innerHeight * .45).at(-1);
    items.forEach((item) => {
      const current = visible && item.getAttribute('href') === `#${visible.id}`;
      item.classList.toggle('is-active', Boolean(current));
      if (current) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', markSection, { passive: true });
  markSection();

  const reveal = document.querySelectorAll('section');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    reveal.forEach((section) => section.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  }, { threshold: .04, rootMargin: '0px 0px 70px 0px' });
  reveal.forEach((section) => { section.classList.add('reveal'); observer.observe(section); });
})();
