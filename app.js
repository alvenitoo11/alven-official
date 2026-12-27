(()=>{'use strict';
const pages=[...document.querySelectorAll('[data-page]')];
const menu=document.getElementById('menuPanel');
const menuButton=document.getElementById('menuButton');
const closeButton=document.getElementById('menuClose');
const themeButton=document.getElementById('themeToggle');
const themeLabel=themeButton?.querySelector('.theme-label');
function applyTheme(theme){
 const light=theme==='light';
 document.documentElement.dataset.theme=light?'light':'dark';
 if(themeButton){
  themeButton.setAttribute('aria-pressed',String(light));
  themeButton.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
  if(themeLabel)themeLabel.textContent=light?'DARK':'LIGHT';
 }
 const themeMeta=document.querySelector('meta[name="theme-color"]');
 if(themeMeta)themeMeta.setAttribute('content',light?'#f7f7f4':'#030406');
}
let savedTheme='dark';
try{savedTheme=localStorage.getItem('alven-theme')==='light'?'light':'dark'}catch(e){}
applyTheme(savedTheme);
themeButton?.addEventListener('click',()=>{
 const next=document.documentElement.dataset.theme==='light'?'dark':'light';
 applyTheme(next);
 try{localStorage.setItem('alven-theme',next)}catch(e){}
});
let current='home';
let transitioning=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
const pageFor=id=>pages.find(p=>p.dataset.page===id)||pages[0];
let previousMenuFocus=null;
function setMenu(open){
 const wasOpen=menu.classList.contains('open');
 if(open&&!wasOpen)previousMenuFocus=document.activeElement;
 menu.classList.toggle('open',open);
 menu.setAttribute('aria-hidden',String(!open));
 menuButton.setAttribute('aria-expanded',String(open));
 menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
 document.body.classList.toggle('menu-open',open);
 if(lenis){if(open)lenis.stop();else lenis.start()}
 if(open)closeButton.focus();
 else if(wasOpen){
  const restore=previousMenuFocus&&typeof previousMenuFocus.focus==='function'&&!menu.contains(previousMenuFocus)?previousMenuFocus:menuButton;
  restore.focus();
  previousMenuFocus=null;
 }
}
function reveal(root){
 if(reduced)return;
 const nodes=root.querySelectorAll('.section-head,.intro-layout,.vision-title,.principle-card,.universe-intro,.domain-feature,.featured-heading,.feature-tile,.identity-full-head,.identity-system,.ecosystem,.identity-outlook,.contact-film-center,.contact-film-bottom,.project-statement,.open-call,.project-directory,.project-join,.project-showcase,.goods-card');
 if(window.gsap){
  gsap.killTweensOf(nodes);
  gsap.fromTo(nodes,{y:22,opacity:0},{y:0,opacity:1,duration:.72,stagger:.045,ease:'power3.out',clearProps:'transform,opacity'});
 }else{
  nodes.forEach((el,i)=>{el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:560,delay:i*28,easing:'cubic-bezier(.2,.75,.2,1)',fill:'both'});});
 }
}
function scrollToTarget(id){
 const el=document.getElementById(id);
 if(!el)return;
 if(lenis)lenis.scrollTo(el,{offset:-78,duration:1.1});
 else el.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
}
function showPage(id,scrollTarget=null,update=true){
 const target=pageFor(id);
 if(transitioning)return;
 setMenu(false);
 if(target.dataset.page===current){
  if(scrollTarget)scrollToTarget(scrollTarget);
  return;
 }
 transitioning=true;
 const old=pageFor(current);
 const finish=()=>{
  pages.forEach(p=>{
   p.classList.toggle('active',p===target);
   if(window.gsap)gsap.set(p,{clearProps:'opacity,transform'});
   else{p.style.opacity='';p.style.transform=''}
  });
  current=target.dataset.page;
  window.scrollTo({top:0,behavior:'auto'});
  if(lenis)lenis.scrollTo(0,{immediate:true});
  if(update)history.pushState({page:current},'','#'+current);
  reveal(target);
  if(!reduced&&window.gsap){
   gsap.fromTo(target,{opacity:0,y:12},{opacity:1,y:0,duration:.42,ease:'power2.out',clearProps:'opacity,transform'});
  }
  transitioning=false;
  if(scrollTarget)setTimeout(()=>scrollToTarget(scrollTarget),80);
 };
 if(!reduced&&window.gsap&&old){
  gsap.to(old,{opacity:0,y:-10,duration:.25,ease:'power2.in',onComplete:finish});
 }else finish();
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
  const target=document.getElementById(link.dataset.scroll);
  const owner=target?.closest('[data-page]');
  if(owner&&owner.dataset.page!==current)showPage(owner.dataset.page,link.dataset.scroll);
  else scrollToTarget(link.dataset.scroll);
 });
});
menuButton.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
closeButton.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',event=>{
 if(!menu.classList.contains('open'))return;
 if(event.key==='Escape'){event.preventDefault();setMenu(false);return}
 if(event.key==='Tab'){
  const items=[...menu.querySelectorAll('a[href],button:not([disabled])')].filter(el=>el.offsetParent!==null);
  if(!items.length)return;
  const first=items[0],last=items[items.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
 }
});
window.addEventListener('popstate',()=>{
 const id=location.hash.slice(1)||'home';
 if(pages.some(p=>p.dataset.page===id)){
  if(id!==current)showPage(id,null,false);
  return;
 }
 const target=document.getElementById(id);
 const owner=target?.closest('[data-page]');
 if(owner&&owner.dataset.page!==current)showPage(owner.dataset.page,id,false);
 else if(target)scrollToTarget(id);
});
const initial=location.hash.slice(1);
if(pages.some(p=>p.dataset.page===initial)){
 pages.forEach(p=>p.classList.toggle('active',p.dataset.page===initial));
 current=initial;
}else if(initial){
 setTimeout(()=>scrollToTarget(initial),160);
}
if(window.gsap&&!reduced){
 gsap.fromTo('.hero-title',{y:38,opacity:0},{y:0,opacity:1,duration:1.2,ease:'power3.out',delay:.15});
 gsap.fromTo('.hero-11-wrap',{y:24,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',delay:.42});
 gsap.fromTo('.hero-bottom',{y:18,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',delay:.68});
}

const bridge=document.getElementById('morph-bridge');
if(bridge&&!reduced){
 const art=bridge.querySelector('.morph-art');
 const rings=bridge.querySelector('.morph-rings');
 const eleven=bridge.querySelector('.morph-eleven');
 const glow=bridge.querySelector('.morph-glow');
 const copy=bridge.querySelector('.morph-copy');
 const progress=bridge.querySelector('.morph-progress-line i');
 let ticking=false;
 const paintBridge=()=>{
  const rect=bridge.getBoundingClientRect();
  const travel=Math.max(1,bridge.offsetHeight-window.innerHeight);
  const p=Math.max(0,Math.min(1,-rect.top/travel));
  bridge.classList.toggle('is-active',p>.16&&p<.94);
  const spread=1+p*1.65;
  rings.style.transform='scale('+spread+') rotate('+(p*22)+'deg)';
  rings.style.opacity=String(1-p*.34);
  eleven.style.transform='scale('+(1-p*.72)+') rotate('+(p*18)+'deg)';
  eleven.style.opacity=String(1-p*.9);
  glow.style.transform='scale('+(1+p*1.9)+')';
  glow.style.opacity=String(1-p*.4);
  art.style.transform='translate(-50%,-50%) scale('+(1+p*.16)+') rotate('+(p*-9)+'deg)';
  art.style.opacity=String(.95-p*.25);
  copy.style.opacity=String(Math.max(0,Math.min(1,(p-.18)*3.1)));
  copy.style.transform='translate3d(0,'+((1-Math.max(0,Math.min(1,(p-.18)*3.1)))*35)+'px,0)';
  progress.style.width=(p*100)+'%';
  ticking=false;
 };
 const requestPaint=()=>{if(!ticking){requestAnimationFrame(paintBridge);ticking=true}};
 window.addEventListener('scroll',requestPaint,{passive:true});
 window.addEventListener('resize',requestPaint);
 paintBridge();
}

if(window.Lenis&&!reduced){
 lenis=new Lenis({duration:1.05,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,orientation:'vertical',gestureOrientation:'vertical',smoothTouch:false});
 function raf(time){lenis.raf(time);requestAnimationFrame(raf)}
 requestAnimationFrame(raf);
}
if('IntersectionObserver'in window&&!reduced){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
   }
  });
 },{threshold:.12});
 document.querySelectorAll('.principle-card,.domain-feature,.feature-tile,.ecosystem-list>a').forEach(el=>observer.observe(el));
}
})();