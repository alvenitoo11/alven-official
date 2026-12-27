(() => {
  const rail = document.getElementById('experience');
  const scenes = [...document.querySelectorAll('.scene')];
  const drawer = document.getElementById('nav-drawer');
  const progress = document.getElementById('progress-bar');
  const label = document.getElementById('scene-label');
  const soundToggle = document.getElementById('sound-toggle');
  const soundState = document.getElementById('sound-state');
  const names = {home:'INDEPENDENT EDITORIAL UNIVERSE',business:'BUSINESS & FINANCE',marketing:'MARKETING & STRATEGY',projects:'PROJECTS & EXPERIMENTS',other:'OTHER TOPICS',series:'EDITORIAL SERIES',videos:'ALVEN FILMS',about:'ABOUT ALVEN'};
  let current = 0, audioCtx = null, soundOn = false, touchStartX = 0, touchStartY = 0;
  const indexOf = id => scenes.findIndex(s => s.dataset.scene === id);
  function go(id){const i=indexOf(id);if(i<0)return;current=i;rail.scrollTo({left:scenes[i].offsetLeft,behavior:'smooth'});closeMenu();}
  function closeMenu(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.getElementById('menu-toggle').setAttribute('aria-expanded','false');}
  function openMenu(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');document.getElementById('menu-toggle').setAttribute('aria-expanded','true');}
  function applyScene(i){current=Math.max(0,Math.min(i,scenes.length-1));const id=scenes[current].dataset.scene;document.body.dataset.theme=id;label.textContent=names[id]||'ALVEN';progress.style.width=((current+1)/scenes.length*100)+'%';}
  document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
  document.getElementById('menu-toggle').addEventListener('click',openMenu);
  document.getElementById('menu-close').addEventListener('click',closeMenu);
  document.getElementById('theme-toggle').addEventListener('click',()=>document.body.classList.toggle('light'));
  rail.addEventListener('scroll',()=>{const i=Math.round(rail.scrollLeft/window.innerWidth);if(i!==current)applyScene(i);},{passive:true});
  let wheelLock=false;
  rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.15)return;if(Math.abs(e.deltaY)<35)return;if(wheelLock)return;wheelLock=true;setTimeout(()=>wheelLock=false,850);if(e.deltaY>0)go(scenes[Math.min(current+1,scenes.length-1)].dataset.scene);else go(scenes[Math.max(current-1,0)].dataset.scene);},{passive:true});
  rail.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].clientX;touchStartY=e.changedTouches[0].clientY;},{passive:true});
  rail.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchStartX,dy=e.changedTouches[0].clientY-touchStartY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.2){const next=Math.max(0,Math.min(scenes.length-1,current+(dx<0?1:-1)));go(scenes[next].dataset.scene); }},{passive:true});
  function clickTone(){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=660;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.025,audioCtx.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.11);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.12);}
  document.addEventListener('click',e=>{if(soundOn&&e.target.closest('button')&&!e.target.closest('#sound-toggle'))clickTone();});
  soundToggle.addEventListener('click',()=>{soundOn=!soundOn;soundState.textContent=soundOn?'ON':'OFF';if(soundOn){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if(e.key==='ArrowRight')go(scenes[Math.min(current+1,scenes.length-1)].dataset.scene);if(e.key==='ArrowLeft')go(scenes[Math.max(current-1,0)].dataset.scene);});
  const observer=new ResizeObserver(()=>{rail.scrollTo({left:scenes[current].offsetLeft,behavior:'instant'});});observer.observe(rail);
  applyScene(0);
})();