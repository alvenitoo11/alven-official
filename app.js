(() => {
 const menu=document.getElementById('menuOverlay');
 const menuButton=document.getElementById('menuButton');
 const closeButton=document.getElementById('closeMenu');
 const progress=document.getElementById('progressBar');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function closeMenu(){menu.classList.remove('open');menu.setAttribute('aria-hidden','true');menuButton.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');}
 function openMenu(){menu.classList.add('open');menu.setAttribute('aria-hidden','false');menuButton.setAttribute('aria-expanded','true');}
 menuButton.addEventListener('click',()=>menu.classList.contains('open')?closeMenu():openMenu());
 closeButton.addEventListener('click',closeMenu);
 menu.addEventListener('click',e=>{if(e.target===menu)closeMenu();});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 let ticking=false;
 function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;const value=max>0?window.scrollY/max*100:0;progress.style.width=value+'%';ticking=false;}
 window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true;}},{passive:true});
 updateProgress();
 document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(!target)return;
  e.preventDefault();
  closeMenu();
  target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  history.replaceState(null,'',link.getAttribute('href'));
 }));
})();