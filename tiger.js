import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const stage=document.getElementById('tiger-stage');
const canvas=document.getElementById('tiger-canvas');
if(stage&&canvas){
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(32,1,.1,100);
  camera.position.set(0,0,5.2);
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.15;
  scene.add(new THREE.HemisphereLight(0xeaf2ff,0x282d31,2.1));
  const key=new THREE.DirectionalLight(0xffe5c6,3.2);key.position.set(3,4,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0x8cb9d4,2.2);rim.position.set(-4,1,-3);scene.add(rim);
  let model=null, targetX=0,targetY=0,currentX=0,currentY=0;
  const resize=()=>{const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;camera.aspect=r.width/r.height;camera.updateProjectionMatrix();renderer.setSize(r.width,r.height,false)};
  new ResizeObserver(resize).observe(stage);resize();
  const track=e=>{const r=stage.getBoundingClientRect();targetY=((e.clientX-r.left)/r.width-.5)*.42;targetX=-((e.clientY-r.top)/r.height-.5)*.24};
  stage.addEventListener('pointermove',track,{passive:true});
  stage.addEventListener('pointerleave',()=>{targetX=0;targetY=0});
  new GLTFLoader().load(new URL('./assets/tiger_head_web.glb',import.meta.url).href,g=>{
    model=g.scene;
    const box=new THREE.Box3().setFromObject(model);
    const center=box.getCenter(new THREE.Vector3());
    const size=box.getSize(new THREE.Vector3());
    model.position.sub(center);
    model.scale.setScalar(2.35/Math.max(size.x,size.y,size.z));
    model.position.y=-.02;
    scene.add(model);
    stage.classList.add('loaded');
  },undefined,()=>{stage.classList.add('error')});
  const clock=new THREE.Clock();
  const render=()=>{requestAnimationFrame(render);currentX+=(targetX-currentX)*.055;currentY+=(targetY-currentY)*.055;if(model){model.rotation.x=currentX;model.rotation.y=currentY;model.position.y=-.02+Math.sin(clock.elapsedTime*.7)*.025}renderer.render(scene,camera)};
  render();
}