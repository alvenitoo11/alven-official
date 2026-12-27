(() => {
  const body=document.body;
  const themeButton=document.getElementById('theme-toggle');
  const menu=document.getElementById('mobile-menu');
  const menuButton=document.getElementById('menu-toggle');
  const closeButton=document.getElementById('menu-close');
  themeButton.addEventListener('click',()=>{body.classList.toggle('dark');themeButton.innerHTML=body.classList.contains('dark')?'◑ <span>MODE</span>':'◐ <span>MODE</span>';});
  function closeMenu(){menu.classList.remove('open');menu.setAttribute('aria-hidden','true');menuButton.setAttribute('aria-expanded','false');}
  menuButton.addEventListener('click',()=>{menu.classList.add('open');menu.setAttribute('aria-hidden','false');menuButton.setAttribute('aria-expanded','true');});
  closeButton.addEventListener('click',closeMenu);
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  const targets=document.querySelectorAll('.section-heading,.direction,.feature,.topic-card,.archive-item,.project-card,.film-card,.about-copy');
  targets.forEach(el=>el.classList.add('reveal'));
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
    targets.forEach(el=>observer.observe(el));
  }else{targets.forEach(el=>el.classList.add('visible'));}
})();