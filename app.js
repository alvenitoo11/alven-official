(() => {
  const body=document.body;
  const themeButton=document.getElementById('theme-toggle');
  const menuButton=document.getElementById('menu-toggle');
  const nav=document.querySelector('.main-nav');
  try{if(localStorage.getItem('alven-theme')==='dark')body.classList.add('dark')}catch(e){}
  const label=()=>{const dark=body.classList.contains('dark');themeButton.innerHTML=(dark?'◑':'◐')+' <span>MODE</span>';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')};
  label();
  themeButton?.addEventListener('click',()=>{body.classList.toggle('dark');try{localStorage.setItem('alven-theme',body.classList.contains('dark')?'dark':'light')}catch(e){}label()});
  menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}});
  const sections=[['business','domain-business'],['marketing','domain-marketing'],['others','domain-others']];
  const animated=document.querySelectorAll('.reveal-on-scroll');
  if('IntersectionObserver'in window){
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.18});
    animated.forEach(el=>revealObserver.observe(el));
  }else{animated.forEach(el=>el.classList.add('is-visible'))}
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;body.classList.remove('domain-business','domain-marketing','domain-others');const item=sections.find(x=>x[0]===entry.target.id);if(item)body.classList.add(item[1])}),{rootMargin:'-38% 0px -52% 0px'});
    sections.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});
  }
})();