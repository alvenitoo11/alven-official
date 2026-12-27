(()=>{'use strict';
const root=document.documentElement;
const pages=[...document.querySelectorAll('[data-page]')];
const menu=document.getElementById('menuPanel');
const menuButton=document.getElementById('menuButton');
const closeButton=document.getElementById('menuClose');
const themeButton=document.getElementById('themeToggle');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let current='home';
let transitioning=false;
const pageFor=id=>pages.find(page=>page.dataset.page===id)||pages[0];

function applyTheme(theme,save=true){
  root.dataset.theme=theme;
  const dark=theme==='dark';
  themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  themeButton.setAttribute('title',dark?'Switch to light mode':'Switch to dark mode');
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',dark?'#050505':'#ffffff');
  if(save){try{localStorage.setItem('alven-theme',theme)}catch(error){}}
}
let savedTheme=null;
try{savedTheme=localStorage.getItem('alven-theme')}catch(error){}
applyTheme(savedTheme||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),false);
themeButton.addEventListener('click',()=>applyTheme(root.dataset.theme==='dark'?'light':'dark'));

function setMenu(open){
  menu.classList.toggle('open',open);
  menu.setAttribute('aria-hidden',String(!open));
  menu.inert=!open;
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
  document.body.classList.toggle('menu-open',open);
  if(open)closeButton.focus();
  else menuButton.focus({preventScroll:true});
}
menuButton.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
closeButton.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menu.classList.contains('open'))setMenu(false);
  if(event.key==='Tab'&&menu.classList.contains('open')){
    const focusable=[...menu.querySelectorAll('a,button')].filter(el=>!el.hasAttribute('disabled'));
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  }
});

function scrollToTarget(id){
  const target=document.getElementById(id);
  if(!target)return;
  if(current!=='home'){showPage('home',id);return}
  target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
}
function revealPage(page){
  if(reduced||!window.gsap)return;
  const nodes=page.querySelectorAll('.project-statement,.project-details,.service-list,.project-directory>*,.open-call,.contact-directory>a,.contact-social-directory,.about-columns article');
  gsap.fromTo(nodes,{y:22,opacity:0},{y:0,opacity:1,duration:.75,stagger:.07,ease:'power3.out',clearProps:'transform,opacity'});
}
function showPage(id,scrollTarget=null,update=true){
  const target=pageFor(id);
  if(transitioning)return;
  setMenu(false);
  if(target.dataset.page===current){if(scrollTarget)scrollToTarget(scrollTarget);return}
  transitioning=true;
  const old=pageFor(current);
  const complete=()=>{
    pages.forEach(page=>page.classList.toggle('active',page===target));
    current=target.dataset.page;
    window.scrollTo({top:0,behavior:'instant'});
    if(update)history.pushState({page:current},'','#'+current);
    revealPage(target);
    transitioning=false;
    if(scrollTarget)window.setTimeout(()=>scrollToTarget(scrollTarget),100);
  };
  if(!reduced&&window.gsap&&old){
    gsap.to(old,{opacity:0,y:-12,duration:.22,ease:'power2.in',onComplete:complete});
  }else complete();
}
document.querySelectorAll('[data-route]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    showPage(link.dataset.route,link.dataset.scroll||null);
  });
});
document.querySelectorAll('[data-scroll]').forEach(link=>{
  if(link.hasAttribute('data-route'))return;
  link.addEventListener('click',event=>{
    event.preventDefault();
    scrollToTarget(link.dataset.scroll);
  });
});
window.addEventListener('popstate',()=>{
  const id=location.hash.slice(1)||'home';
  if(pages.some(page=>page.dataset.page===id)){
    pages.forEach(page=>page.classList.toggle('active',page.dataset.page===id));
    current=id;
    window.scrollTo({top:0,behavior:'instant'});
    revealPage(pageFor(id));
  }
});
const initial=location.hash.slice(1);
if(pages.some(page=>page.dataset.page===initial)){
  pages.forEach(page=>page.classList.toggle('active',page.dataset.page===initial));
  current=initial;
}

if(window.gsap&&!reduced){
  gsap.registerPlugin(ScrollTrigger);
  const hero=gsap.timeline({defaults:{ease:'power3.out'}});
  hero.from('.hero-title-wrap .eyebrow',{y:12,opacity:0,duration:.6})
      .from('.hero-title-wrap h1',{y:55,opacity:0,duration:1.05},'-=.35')
      .from('.hero-subline',{x:-20,opacity:0,duration:.65},'-=.5')
      .from('.hero-emblem',{scale:.78,rotate:8,opacity:0,duration:1.2},'-=.8')
      .from('.hero-bottom>*',{y:16,opacity:0,duration:.6,stagger:.12},'-=.6');

  document.querySelectorAll('.identity-bridge').forEach((bridge,index)=>{
    const rings=bridge.querySelector('.bridge-rings');
    const number=bridge.querySelector('.bridge-number');
    const tiger=bridge.querySelector('.tiger-mark');
    const moustache=bridge.querySelector('.moustache-mark');
    const caption=bridge.querySelector('.bridge-caption');
    const tl=gsap.timeline({scrollTrigger:{trigger:bridge,start:'top top',end:'bottom bottom',scrub:1}});
    if(rings){
      tl.fromTo(rings,{scale:.55,rotation:-22,opacity:.18},{scale:1.35,rotation:28,opacity:.85,ease:'none'},0);
      tl.fromTo(number,{scale:.45,rotation:0,opacity:.3},{scale:1.08,rotation:index%2?12:-12,opacity:1,ease:'none'},0);
    }
    if(tiger){
      tl.fromTo(tiger,{scale:.62,rotationY:-28,rotationZ:-7,opacity:.25},{scale:1.06,rotationY:0,rotationZ:4,opacity:1,ease:'none'},0);
      tl.fromTo(tiger.querySelectorAll('.tiger-lines path'),{strokeDasharray:900,strokeDashoffset:900},{strokeDashoffset:0,stagger:.03,ease:'none'},0);
    }
    if(moustache){
      tl.fromTo(moustache,{scaleX:.4,scaleY:.75,rotation:-8,opacity:.2},{scaleX:1.08,scaleY:1.08,rotation:0,opacity:1,ease:'none'},0);
    }
    if(caption)tl.fromTo(caption,{letterSpacing:'.35em',opacity:.3},{letterSpacing:'.18em',opacity:1,ease:'none'},0);
  });

  gsap.utils.toArray('.section-kicker,.intro-grid h2,.intro-copy,.vision-heading h2,.vision-principles article,.universe-heading,.domain-row,.others-line,.featured-heading,.empty-archive,.identity-intro,.identity-system,.contact-preview-inner').forEach((element,index)=>{
    gsap.from(element,{y:26,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 86%',once:true}});
  });
  gsap.to('.emblem-orbit.orbit-a',{rotation:18,repeat:-1,yoyo:true,duration:16,ease:'sine.inOut'});
  gsap.to('.emblem-orbit.orbit-b',{rotation:-24,repeat:-1,yoyo:true,duration:22,ease:'sine.inOut'});
}else{
  document.querySelectorAll('.identity-bridge').forEach(bridge=>bridge.classList.add('static-bridge'));
}
window.addEventListener('load',()=>{if(window.ScrollTrigger)ScrollTrigger.refresh()});
})();