(()=>{
const pages=[...document.querySelectorAll('[data-page]')], menu=document.getElementById('menuPanel'), menuButton=document.getElementById('menuButton');
function showPage(id,update=true){const target=pages.find(p=>p.dataset.page===id)||pages[0];pages.forEach(p=>p.classList.toggle('active',p===target));document.body.classList.remove('domain-business','domain-marketing','domain-others');if(['business','marketing','others'].includes(id))document.body.classList.add('domain-'+id);if(update)history.pushState({page:id},'', '#'+id);menu.classList.remove('open');menu.setAttribute('aria-hidden','true');menuButton.setAttribute('aria-expanded','false');window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.route)}));
document.querySelectorAll('[data-scroll]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById(a.dataset.scroll)?.scrollIntoView({behavior:'smooth'})}));
function menuToggle(open){menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',String(!open));menuButton.setAttribute('aria-expanded',String(open));}
menuButton.addEventListener('click',()=>menuToggle(!menu.classList.contains('open')));document.getElementById('menuClose').addEventListener('click',()=>menuToggle(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuToggle(false)});
window.addEventListener('popstate',()=>showPage(location.hash.slice(1)||'home',false));
const initial=location.hash.slice(1);if(initial)showPage(initial,false);
// Gentle pointer response for the original tiger engraving.
const tiger=document.querySelector('.tiger-drawing');
const art=document.querySelector('.hero-art');
if(tiger&&art&&window.matchMedia('(pointer:fine)').matches){
 art.addEventListener('pointermove',e=>{
  const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  tiger.style.transform='translate3d('+(-x*13)+'px,'+(-y*11)+'px,0) rotateY('+(x*5)+'deg) rotateX('+(-y*4)+'deg)';
 });
 art.addEventListener('pointerleave',()=>{tiger.style.transform='translate3d(0,0,0) rotateY(0) rotateX(0)'});
}
// Soft entrance for editorial sections as they enter the viewport.
const revealTargets=document.querySelectorAll('.home-section,.vision-band,.social-section,.page-content');
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target);}
 }),{threshold:.12});
 revealTargets.forEach(el=>revealObserver.observe(el));
}
const soundButton=document.getElementById('soundButton'),soundLabel=document.getElementById('soundLabel'),musicPanel=document.getElementById('musicPlayerPanel');
let ytPlayer=null,ytReady=false,playRequested=false,playing=false;
window.onYouTubeIframeAPIReady=function(){
  ytPlayer=new YT.Player('ytPlayer',{
    width:'320',height:'180',videoId:'S-dRotOi01Q',
    playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,iv_load_policy:3},
    events:{
      onReady:function(){ytReady=true;ytPlayer.setVolume(70);if(playRequested)startMusic();},
      onStateChange:function(event){
        if(event.data===YT.PlayerState.PLAYING){playing=true;soundLabel.textContent='SOUND ON';soundButton.setAttribute('aria-pressed','true');}
        if(event.data===YT.PlayerState.PAUSED||event.data===YT.PlayerState.ENDED){playing=false;soundLabel.textContent='SOUND OFF';soundButton.setAttribute('aria-pressed','false');}
      }
    }
  });
};
function startMusic(){
  if(!ytReady||!ytPlayer)return;
  musicPanel.classList.add('visible');
  ytPlayer.setVolume(70);
  ytPlayer.playVideo();
  playRequested=false;
}
soundButton.addEventListener('click',function(){
  if(playing&&ytReady){ytPlayer.pauseVideo();return;}
  playRequested=true;
  musicPanel.classList.add('visible');
  if(ytReady)startMusic();
});
const api=document.createElement('script');api.src='https://www.youtube.com/iframe_api';document.head.appendChild(api);
})();