import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const canvas=document.querySelector('#alven3D'),host=document.querySelector('#hero3D');
if(canvas&&host){
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!reduced,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(host.clientWidth,host.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,host.clientWidth/host.clientHeight,.1,100);camera.position.set(0,0,8.7);
const sculpture=new THREE.Group();scene.add(sculpture);
const chrome=new THREE.MeshStandardMaterial({color:0xc8d0dc,metalness:.86,roughness:.2});
function makeOne(x){const s=new THREE.Shape();s.moveTo(-.48,1.38);s.lineTo(-.03,1.72);s.lineTo(.42,1.72);s.lineTo(.42,-1.48);s.lineTo(.83,-1.48);s.lineTo(.83,-1.83);s.lineTo(-.55,-1.83);s.lineTo(-.55,-1.48);s.lineTo(-.06,-1.48);s.lineTo(-.06,.96);s.lineTo(-.48,1.38);const g=new THREE.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSegments:3,bevelSize:.075,bevelThickness:.075,curveSegments:8});g.center();const m=new THREE.Mesh(g,chrome);m.position.x=x;return m;}
sculpture.add(makeOne(-.78),makeOne(.78));
const ringMat=new THREE.MeshStandardMaterial({color:0x7894c4,metalness:.75,roughness:.25,transparent:true,opacity:.72});
for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.05+i*.2,.009,6,128),ringMat);r.rotation.set(.85+i*.34,.18+i*.45,.22);sculpture.add(r);}
const halo=new THREE.Mesh(new THREE.TorusGeometry(2.72,.004,4,160),new THREE.MeshBasicMaterial({color:0x7894c4,transparent:true,opacity:.22}));halo.rotation.x=1.16;sculpture.add(halo);
scene.add(new THREE.HemisphereLight(0xdce7ff,0x101522,2.1));const key=new THREE.DirectionalLight(0xffffff,4.2);key.position.set(3,5,6);scene.add(key);const blue=new THREE.PointLight(0x7894c4,38,14);blue.position.set(-4,1,3);scene.add(blue);const rim=new THREE.PointLight(0xffffff,28,12);rim.position.set(3,-3,-2);scene.add(rim);
const dust=new THREE.Group();for(let i=0;i<48;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.012+(i%3)*.004,6,6),new THREE.MeshBasicMaterial({color:i%4===0?0x7894c4:0x9aa6b8,transparent:true,opacity:.42}));const a=i*2.399,r=2.5+(i%7)*.16;p.position.set(Math.cos(a)*r,Math.sin(a*1.7)*1.8,Math.sin(a)*1.2);dust.add(p);}scene.add(dust);
const pointer={x:0,y:0,tx:0,ty:0,down:false,lastX:0,lastY:0,spin:0};
host.addEventListener('pointerdown',e=>{pointer.down=true;pointer.lastX=e.clientX;pointer.lastY=e.clientY;});host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();if(!pointer.down){pointer.tx=((e.clientX-r.left)/r.width-.5)*.65;pointer.ty=((e.clientY-r.top)/r.height-.5)*.5;}else{pointer.x+=(e.clientX-pointer.lastX)*.008;pointer.y+=(e.clientY-pointer.lastY)*.008;pointer.lastX=e.clientX;pointer.lastY=e.clientY;}});const release=()=>pointer.down=false;host.addEventListener('pointerup',release);host.addEventListener('pointercancel',release);host.addEventListener('pointerleave',()=>{pointer.tx=0;pointer.ty=0;});host.addEventListener('click',()=>{pointer.spin=pointer.spin>0?0:1.8;});
let active=true,raf=0,scroll=0;addEventListener('scroll',()=>{const r=host.getBoundingClientRect();scroll=Math.max(-1,Math.min(1,(innerHeight*.55-r.top)/Math.max(innerHeight,1)));},{passive:true});
const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(host);
const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active&&!raf&&!reduced)animate();});observer.observe(host);
function animate(){if(!active){raf=0;return;}raf=requestAnimationFrame(animate);const t=performance.now()*.001;pointer.x+=(pointer.tx-pointer.x)*.055;pointer.y+=(pointer.ty-pointer.y)*.055;sculpture.rotation.y+=(pointer.x+Math.sin(t*.28)*.08+scroll*.32-sculpture.rotation.y)*.045;sculpture.rotation.x+=(pointer.y+Math.sin(t*.22)*.045-sculpture.rotation.x)*.045;sculpture.rotation.z=Math.sin(t*.19)*.025;sculpture.position.y=Math.sin(t*.65)*.055;sculpture.scale.setScalar(1+Math.sin(t*.55)*.012);sculpture.rotation.y+=pointer.spin*.003;if(pointer.spin>0)pointer.spin=Math.max(0,pointer.spin-.012);dust.rotation.y=t*.025;dust.rotation.x=Math.sin(t*.11)*.08;renderer.render(scene,camera);}
if(!reduced)animate();else{sculpture.rotation.y=-.18;renderer.render(scene,camera);}document.addEventListener('visibilitychange',()=>{if(document.hidden){active=false;cancelAnimationFrame(raf);raf=0;}else if(host.getBoundingClientRect().bottom>0&&host.getBoundingClientRect().top<innerHeight){active=true;if(!reduced&&!raf)animate();}});

function createDomainScene(id,kind){
 const canvas=document.getElementById(id);if(!canvas)return;
 const host=canvas.parentElement,red=kind==='marketing';
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));renderer.setSize(host.clientWidth,host.clientHeight,false);renderer.toneMapping=THREE.ACESFilmicToneMapping;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,host.clientWidth/Math.max(1,host.clientHeight),.1,50);camera.position.set(0,0,7);
 const group=new THREE.Group();scene.add(group);
 const mat=new THREE.MeshStandardMaterial({color:red?0xa74d5a:0x7894c4,metalness:.72,roughness:.24});
 const light=new THREE.PointLight(red?0xb84e5c:0x91b4e8,red?26:32,16);light.position.set(-3,3,4);scene.add(light);scene.add(new THREE.HemisphereLight(0xffffff,0x101522,1.8));
 if(!red){
  const heights=[1.05,1.65,1.28,2.25,1.78];
  heights.forEach((height,i)=>{const mesh=new THREE.Mesh(new THREE.CylinderGeometry(.19,.23,height,32,1),mat);mesh.position.set((i-2)*.72,-.6+height/2,0);mesh.rotation.z=(i-2)*-.035;group.add(mesh);});
  const base=new THREE.Mesh(new THREE.TorusGeometry(2.15,.012,6,120),new THREE.MeshBasicMaterial({color:0x7894c4,transparent:true,opacity:.7}));base.rotation.x=Math.PI/2;base.position.y=-.7;group.add(base);
  const orbit=new THREE.Mesh(new THREE.TorusGeometry(1.55,.009,6,120),new THREE.MeshBasicMaterial({color:0xc0d5f5,transparent:true,opacity:.5}));orbit.rotation.set(.9,.3,.2);group.add(orbit);
 }else{
  [1.85,1.35,.85].forEach((radius,i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.018,8,100),mat);ring.rotation.set(.85+i*.22,.2+i*.45,i*.32);group.add(ring);});
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.38,2),new THREE.MeshStandardMaterial({color:0xe0a2a8,metalness:.55,roughness:.2}));group.add(core);
  for(let i=0;i<4;i++){const dot=new THREE.Mesh(new THREE.SphereGeometry(.09,16,16),mat);const a=i*Math.PI/2;dot.position.set(Math.cos(a)*1.55,Math.sin(a)*1.1,.15);group.add(dot);}
 }
 let active=true,raf=0,px=0,py=0;host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*.3;py=((e.clientY-r.top)/r.height-.5)*.25;});
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(host);
 new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active&&!raf)animate();}).observe(host);
 function animate(){if(!active){raf=0;return;}raf=requestAnimationFrame(animate);const t=performance.now()*.001;group.rotation.y+=(px+Math.sin(t*.35)*.1-group.rotation.y)*.035;group.rotation.x+=(py+Math.sin(t*.25)*.04-group.rotation.x)*.035;if(red)group.rotation.z=Math.sin(t*.2)*.04;else group.position.y=Math.sin(t*.7)*.06;renderer.render(scene,camera);}
 animate();
}
createDomainScene('business3D','business');createDomainScene('marketing3D','marketing');

}