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


function mountScene(id,setup,cameraZ=6){
 const canvas=document.getElementById(id);if(!canvas)return;
 const host=canvas.parentElement;let renderer=null,scene=null,camera=null,group=null,raf=0,active=false,px=0,py=0,ready=false;
 const init=()=>{
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  if(!renderer){renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,w/h,.1,50);camera.position.set(0,0,cameraZ);group=new THREE.Group();scene.add(group);scene.add(new THREE.HemisphereLight(0xf4f0e8,0x111318,1.9));const key=new THREE.DirectionalLight(0xffffff,4.1);key.position.set(3,4,6);scene.add(key);const rim=new THREE.PointLight(0x7894c4,22,12);rim.position.set(-4,1,2);scene.add(rim);setup(group,scene);}
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();ready=true;if(active&&!raf)animate();
 };
 const animate=()=>{if(!active||!ready){raf=0;return;}raf=requestAnimationFrame(animate);const t=performance.now()*.001;group.rotation.y+=(px+Math.sin(t*.24)*.07-group.rotation.y)*.035;group.rotation.x+=(py+Math.sin(t*.19)*.035-group.rotation.x)*.035;renderer.render(scene,camera);};
 const resize=new ResizeObserver(init);resize.observe(host);
 const visibility=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active){init();if(!raf)animate();}else{cancelAnimationFrame(raf);raf=0;}});visibility.observe(host);
 host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();px=((e.clientX-r.left)/Math.max(1,r.width)-.5)*.35;py=((e.clientY-r.top)/Math.max(1,r.height)-.5)*.25;});
 init();
}
function tigerScene(g){
 const orange=new THREE.MeshStandardMaterial({color:0xb87536,metalness:.42,roughness:.38}),dark=new THREE.MeshStandardMaterial({color:0x171719,metalness:.28,roughness:.3}),ivory=new THREE.MeshStandardMaterial({color:0xe8ddc7,metalness:.18,roughness:.32}),gold=new THREE.MeshStandardMaterial({color:0xc6a16a,metalness:.78,roughness:.22});
 const head=new THREE.Mesh(new THREE.SphereGeometry(1.12,40,32),orange);head.scale.set(.83,1.02,.62);g.add(head);
 for(const x of [-.66,.66]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.34,24,20),orange);ear.position.set(x,.83,-.02);ear.scale.set(.82,1,.48);g.add(ear);const inner=new THREE.Mesh(new THREE.SphereGeometry(.18,20,16),dark);inner.position.set(x,.84,.25);inner.scale.set(.8,1,.3);g.add(inner);}
 for(const x of [-.36,.36]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.105,20,16),gold);eye.position.set(x,.23,.54);g.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),dark);pupil.position.set(x,.23,.625);g.add(pupil);}
 for(const x of [-.34,.34]){const cheek=new THREE.Mesh(new THREE.SphereGeometry(.39,24,20),ivory);cheek.position.set(x,-.42,.45);cheek.scale.set(.92,.65,.42);g.add(cheek);}
 const muzzle=new THREE.Mesh(new THREE.SphereGeometry(.2,24,16),dark);muzzle.position.set(0,-.2,.75);muzzle.scale.set(1.15,.65,.45);g.add(muzzle);
 const stripe=(points,r=.035)=>{const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,24,r,8,false),dark);g.add(mesh);};
 for(const s of [-1,1]){
  stripe([[s*.18,.98,.36],[s*.28,.78,.49],[s*.22,.58,.56],[s*.42,.4,.53]],.045);
  stripe([[s*.62,.92,.25],[s*.78,.66,.35],[s*.72,.42,.46]],.055);
  stripe([[s*.8,.1,.28],[s*.68,-.08,.48],[s*.82,-.32,.36]],.045);
  stripe([[s*.48,-.52,.58],[s*.35,-.7,.53],[s*.15,-.76,.48]],.035);
 }
 const brow=new THREE.Mesh(new THREE.TorusGeometry(.72,.012,5,80),gold);brow.scale.set(1,.72,1);brow.position.z=.46;g.add(brow);
}
function identityScene(g){
 const chromeMat=new THREE.MeshStandardMaterial({color:0xcbd2dc,metalness:.9,roughness:.17});
 function numeral(x){const s=new THREE.Shape();s.moveTo(-.34,.98);s.lineTo(-.03,1.2);s.lineTo(.3,1.2);s.lineTo(.3,-.9);s.lineTo(.62,-.9);s.lineTo(.62,-1.2);s.lineTo(-.42,-1.2);s.lineTo(-.42,-.9);s.lineTo(-.04,-.9);s.lineTo(-.04,.72);s.lineTo(-.34,.98);const geo=new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSegments:3,bevelSize:.045,bevelThickness:.04});geo.center();const m=new THREE.Mesh(geo,chromeMat);m.position.x=x;g.add(m);}
 numeral(-.52);numeral(.52);
 const moustacheMat=new THREE.MeshStandardMaterial({color:0x9ba8ba,metalness:.84,roughness:.2});
 for(const side of [-1,1]){const curve=new THREE.CubicBezierCurve3(new THREE.Vector3(0,-.5,.38),new THREE.Vector3(side*.22,-.27,.52),new THREE.Vector3(side*.58,-.23,.42),new THREE.Vector3(side*.82,-.48,.3));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.055,10,false),moustacheMat);g.add(m);}
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.9,.008,5,100),new THREE.MeshBasicMaterial({color:0x7894c4,transparent:true,opacity:.48}));ring.rotation.x=1.2;g.add(ring);
}
function razorScene(g){
 const black=new THREE.MeshStandardMaterial({color:0x111318,metalness:.78,roughness:.23}),gold=new THREE.MeshStandardMaterial({color:0xc7a35f,metalness:.88,roughness:.2}),steel=new THREE.MeshStandardMaterial({color:0x9da7b3,metalness:.92,roughness:.18});
 const handle=new THREE.Mesh(new THREE.CylinderGeometry(.19,.24,2.35,32,1),black);handle.position.y=-.35;handle.rotation.z=-.13;g.add(handle);
 const grip=new THREE.Mesh(new THREE.CylinderGeometry(.205,.245,1.25,32,1),new THREE.MeshStandardMaterial({color:0x242930,metalness:.55,roughness:.32}));grip.position.set(.02,-.45,.02);grip.rotation.z=-.13;g.add(grip);
 for(const y of [-1.25,.22,.62]){const band=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.055,32),gold);band.position.set(-.0,y,.01);band.rotation.z=-.13;g.add(band);}
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,.4,24),gold);neck.position.set(.08,.95,0);neck.rotation.z=-.13;g.add(neck);
 const head=new THREE.Mesh(new THREE.BoxGeometry(1.55,.34,.48),black);head.position.set(.1,1.25,0);head.rotation.z=-.08;g.add(head);
 const trim=new THREE.Mesh(new THREE.BoxGeometry(1.48,.06,.5),gold);trim.position.set(.1,1.43,0);trim.rotation.z=-.08;g.add(trim);
 for(let i=0;i<3;i++){const blade=new THREE.Mesh(new THREE.BoxGeometry(1.28,.025,.035),steel);blade.position.set(.1,1.48+i*.025,.16-i*.16);blade.rotation.z=-.08;g.add(blade);}
}
mountScene('tiger3D',tigerScene,5.6);
mountScene('identity3D',identityScene,6.8);
mountScene('razor3D',razorScene,6.4);


function domusScene(g){
 const wall=new THREE.MeshStandardMaterial({color:0xaaa294,roughness:.82}),floor=new THREE.MeshStandardMaterial({color:0x554f48,roughness:.72}),fabric=new THREE.MeshStandardMaterial({color:0x777b78,roughness:.92}),wood=new THREE.MeshStandardMaterial({color:0x75583d,roughness:.58}),metal=new THREE.MeshStandardMaterial({color:0xb5a27f,metalness:.68,roughness:.3});
 const ground=new THREE.Mesh(new THREE.BoxGeometry(5.2,.12,4.1),floor);ground.position.y=-1.35;g.add(ground);
 const back=new THREE.Mesh(new THREE.BoxGeometry(5.2,3.1,.12),wall);back.position.set(0,.2,-1.95);g.add(back);
 const side=new THREE.Mesh(new THREE.BoxGeometry(.12,3.1,3.9),wall);side.position.set(-2.55,.2,0);g.add(side);
 const sofaBase=new THREE.Mesh(new THREE.BoxGeometry(2.15,.48,.82),fabric);sofaBase.position.set(-.35,-.72,-.65);g.add(sofaBase);
 const sofaBack=new THREE.Mesh(new THREE.BoxGeometry(2.15,.78,.28),fabric);sofaBack.position.set(-.35,-.18,-1.02);g.add(sofaBack);
 for(const x of [-1.25,.55]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.28,.65,.88),fabric);arm.position.set(x,-.38,-.65);g.add(arm);}
 const tableTop=new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,.1,48),wood);tableTop.position.set(.55,-.67,.25);g.add(tableTop);
 const leg=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,.65,16),metal);leg.position.set(.55,-1.02,.25);g.add(leg);
 const lampStem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,1.35,16),metal);lampStem.position.set(1.75,-.55,-.55);g.add(lampStem);
 const shade=new THREE.Mesh(new THREE.CylinderGeometry(.34,.19,.38,32,1,true),wood);shade.position.set(1.75,.28,-.55);g.add(shade);
 const rug=new THREE.Mesh(new THREE.BoxGeometry(2.9,.025,1.75),new THREE.MeshStandardMaterial({color:0x9b9182,roughness:1}));rug.position.set(.1,-1.27,.35);g.add(rug);
}
function gateScene(g){
 const dark=new THREE.MeshStandardMaterial({color:0x17191d,metalness:.58,roughness:.3}),blue=new THREE.MeshStandardMaterial({color:0x9bb4d8,metalness:.48,roughness:.24,emissive:0x17243b,emissiveIntensity:.35}),pale=new THREE.MeshStandardMaterial({color:0xd9dce2,metalness:.35,roughness:.3});
 for(let i=0;i<4;i++){const w=2.6-i*.34,h=3.35-i*.38,frame=new THREE.Mesh(new THREE.BoxGeometry(w,h,.16),i===0?dark:blue);frame.position.set(0,0,-i*.32);g.add(frame);const inner=new THREE.Mesh(new THREE.BoxGeometry(w-.18,h-.18,.17),dark);inner.position.set(0,0,-i*.32+.09);inner.scale.set(.86,.88,.35);g.add(inner);}
 const floor=new THREE.Mesh(new THREE.BoxGeometry(4.8,.08,3.2),dark);floor.position.set(0,-1.78,-.15);g.add(floor);
 for(let i=0;i<5;i++){const beam=new THREE.Mesh(new THREE.BoxGeometry(.025,.025,2.4),pale);beam.position.set((i-2)*.22,-1.68,1.1);g.add(beam);}
 const core=new THREE.Mesh(new THREE.OctahedronGeometry(.26,1),blue);core.position.set(0,.08,.45);g.add(core);
}
function goodsScene(g){
 const black=new THREE.MeshStandardMaterial({color:0x17191e,metalness:.28,roughness:.58}),blue=new THREE.MeshStandardMaterial({color:0x647c9e,metalness:.3,roughness:.4}),ivory=new THREE.MeshStandardMaterial({color:0xd8d2c7,roughness:.42}),silver=new THREE.MeshStandardMaterial({color:0x9da6b2,metalness:.84,roughness:.2});
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(2.05,2.05,.12,64),new THREE.MeshStandardMaterial({color:0x24262b,roughness:.7}));plinth.position.y=-1.38;g.add(plinth);
 const box=new THREE.Mesh(new THREE.BoxGeometry(.95,1.12,.7),black);box.position.set(-.9,-.78,0);g.add(box);
 const lid=new THREE.Mesh(new THREE.BoxGeometry(.98,.07,.73),silver);lid.position.set(-.9,-.19,0);g.add(lid);
 const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.22,.25,.9,32),blue);bottle.position.set(.1,-.88,.08);g.add(bottle);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.18,24),silver);cap.position.set(.1,-.34,.08);g.add(cap);
 const vessel=new THREE.Mesh(new THREE.CylinderGeometry(.38,.32,.72,40),ivory);vessel.position.set(1.12,-.96,-.05);g.add(vessel);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.36,.025,8,40),silver);rim.rotation.x=Math.PI/2;rim.position.set(1.12,-.59,-.05);g.add(rim);
}
mountScene('domus3D',domusScene,7.4);
mountScene('gate3D',gateScene,7.2);
mountScene('goods3D',goodsScene,7.2);

}