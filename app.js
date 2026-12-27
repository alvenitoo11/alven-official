(() => {
  const body = document.body;
  const themeButton = document.getElementById('theme-toggle');
  const menu = document.getElementById('mobile-menu');
  const menuButton = document.getElementById('menu-toggle');
  const closeButton = document.getElementById('menu-close');

  const savedTheme = localStorage.getItem('alven-theme');
  if (savedTheme === 'dark') body.classList.add('dark');
  const updateThemeLabel = () => {
    const dark = body.classList.contains('dark');
    themeButton.innerHTML = dark ? '◑ <span>MODE</span>' : '◐ <span>MODE</span>';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  updateThemeLabel();
  themeButton.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('alven-theme', body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeLabel();
  });

  const closeMenu = () => {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    menuButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  });
  closeButton.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  const revealItems = document.querySelectorAll(
    '.section-heading,.direction,.feature,.topic-card,.archive-item,.project-card,.film-card,.about-copy'
  );
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => {
      item.classList.add('reveal');
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const domainSections = [
    { id: 'business', theme: 'domain-business' },
    { id: 'marketing', theme: 'domain-marketing' },
    { id: 'others', theme: 'domain-others' }
  ];
  if ('IntersectionObserver' in window) {
    const domainObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        body.classList.remove('domain-business', 'domain-marketing', 'domain-others');
        body.classList.add(domainSections.find(item => item.id === entry.target.id).theme);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    domainSections.forEach(item => {
      const section = document.getElementById(item.id);
      if (section) domainObserver.observe(section);
    });
  }
})();