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

  const collection=document.getElementById('collection-rate');
  const rateLabel=document.getElementById('collection-rate-label');
  const cashPosition=document.getElementById('cash-position');
  const cashExplanation=document.getElementById('cash-explanation');
  if(collection&&rateLabel&&cashPosition&&cashExplanation){
    const money=value=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(Math.abs(value))+' DA';
    const updateCash=()=>{
      const rate=Number(collection.value);
      const collected=1000000*rate/100;
      const position=collected-800000;
      rateLabel.textContent=rate+'%';
      cashPosition.textContent=(position<0?'−':'+')+money(position);
      cashPosition.classList.toggle('negative',position<0);
      cashExplanation.textContent=money(collected)+' collected − 800,000 DA paid costs. '+(position<0?'The business has a cash shortfall.':'This amount remains available before any other payments.');
    };
    collection.addEventListener('input',updateCash);
    updateCash();
  }
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;body.classList.remove('domain-business','domain-marketing','domain-others');const item=sections.find(x=>x[0]===entry.target.id);if(item)body.classList.add(item[1])}),{rootMargin:'-38% 0px -52% 0px'});
    sections.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});
  }
})();