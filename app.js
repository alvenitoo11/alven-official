(()=>{'use strict';
const pages=[...document.querySelectorAll('[data-page]')];
const menu=document.getElementById('menuPanel');
const menuButton=document.getElementById('menuButton');
const closeButton=document.getElementById('menuClose');
let current='home';
let transitioning=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
const pageFor=id=>pages.find(p=>p.dataset.page===id)||pages[0];
function setMenu(open){
 menu.classList.toggle('open',open);
 menu.setAttribute('aria-hidden',String(!open));
 menuButton.setAttribute('aria-expanded',String(open));
 document.body.classList.toggle('menu-open',open);
}
function reveal(root){
 if(reduced)return;
 const nodes=root.querySelectorAll('.section-head,.intro-layout,.vision-title,.principle-card,.universe-intro,.domain-feature,.featured-heading,.feature-tile,.identity-full-head,.identity-system,.ecosystem,.identity-outlook,.contact-film-center,.contact-film-bottom,.project-statement,.open-call,.project-directory,.project-join');
 if(window.gsap){
  gsap.fromTo(nodes,{y:26,opacity:0},{y:0,opacity:1,duration:.85,stagger:.055,ease:'power3.out',clearProps:'transform,opacity'});
 }else{
  nodes.forEach((el,i)=>{el.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:i*35,easing:'cubic-bezier(.2,.75,.2,1)',fill:'both'});});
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
  pages.forEach(p=>p.classList.toggle('active',p===target));
  current=target.dataset.page;
  window.scrollTo({top:0,behavior:'instant'});
  if(lenis)lenis.scrollTo(0,{immediate:true});
  if(update)history.pushState({page:current},'','#'+current);
  reveal(target);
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
  scrollToTarget(link.dataset.scroll);
 });
});
menuButton.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
closeButton.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});
window.addEventListener('popstate',()=>{
 const id=location.hash.slice(1)||'home';
 if(pages.some(p=>p.dataset.page===id)){
  pages.forEach(p=>p.classList.toggle('active',p.dataset.page===id));
  current=id;
  window.scrollTo(0,0);
  reveal(pageFor(id));
 }
});
const initial=location.hash.slice(1);
if(pages.some(p=>p.dataset.page===initial)){
 pages.forEach(p=>p.classList.toggle('active',p.dataset.page===initial));
 current=initial;
}
if(window.gsap&&!reduced){
 gsap.fromTo('.hero-title',{y:38,opacity:0},{y:0,opacity:1,duration:1.2,ease:'power3.out',delay:.15});
 gsap.fromTo('.hero-11-wrap',{y:24,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',delay:.42});
 gsap.fromTo('.hero-bottom',{y:18,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',delay:.68});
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