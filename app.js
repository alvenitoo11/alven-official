(() => {
 const menu=document.getElementById('siteMenu');
 const trigger=document.getElementById('menuTrigger');
 const close=document.getElementById('menuClose');
 const progress=document.getElementById('scrollLine');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const menuLinks=[...menu.querySelectorAll('a')];
 let previousFocus=null;
 const closeMenu=({restore=true}={})=>{
  if(!menu.classList.contains('open'))return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden','true');
  trigger.setAttribute('aria-expanded','false');
  document.body.classList.remove('menu-open');
  document.body.style.overflow='';
  if(restore&&previousFocus)previousFocus.focus();
 };
 const openMenu=()=>{
  previousFocus=document.activeElement;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden','false');
  trigger.setAttribute('aria-expanded','true');
  document.body.classList.add('menu-open');
  document.body.style.overflow='hidden';
  requestAnimationFrame(()=>menuLinks[0]?.focus());
 };
 trigger.addEventListener('click',()=>menu.classList.contains('open')?closeMenu():openMenu());
 close.addEventListener('click',()=>closeMenu());
 menu.addEventListener('click',e=>{if(e.target===menu)closeMenu();});
 menuLinks.forEach(a=>a.addEventListener('click',()=>closeMenu({restore:false})));
 document.addEventListener('keydown',e=>{
  if(!menu.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();closeMenu();return;}
  if(e.key==='Tab'){
   const focusable=[close,...menuLinks];
   const first=focusable[0],last=focusable[focusable.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 let ticking=false;
 const update=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.width=(max>0?scrollY/max*100:0)+'%';
  ticking=false;
 };
 addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
 addEventListener('resize',update);update();
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const target=document.querySelector(a.getAttribute('href'));
  if(!target)return;
  e.preventDefault();
  if(menu.classList.contains('open'))closeMenu({restore:false});
  target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  history.replaceState(null,'',a.getAttribute('href'));
 }));
 const revealTargets=document.querySelectorAll('.section-rail,.manifesto-heading,.manifesto-copy,.field,.dispatch-row,.identity-art,.identity-copy,.project-entry,.principles article,.feature-copy,.feature-art,.contact-line');
 revealTargets.forEach(el=>el.classList.add('reveal'));
 if('IntersectionObserver'in window&&!reduce){
  document.documentElement.classList.add('reveal-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));
 }else revealTargets.forEach(el=>el.classList.add('is-visible'));
})();