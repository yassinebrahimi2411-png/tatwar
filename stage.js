// Low-poly 3D story stage
function makeStage(host){
  if(!window.THREE) return null;
  let R; try{R=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch(e){return null;}
  const T=THREE, scene=new T.Scene(), cam=new T.PerspectiveCamera(38,1,.1,100);
  R.setPixelRatio(Math.min(devicePixelRatio,2)); R.shadowMap.enabled=true; host.appendChild(R.domElement);
  scene.add(new T.HemisphereLight(0xffffff,0x8a6f4d,.8));
  const sun=new T.DirectionalLight(0xfff2d8,.75); sun.position.set(5,9,6); sun.castShadow=true; scene.add(sun);
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.75,flatShading:true});
  const mesh=(g,c,x=0,y=0,z=0,p)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p&&p.add(m);return m;};
  const box=(w,h,d,c,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);
  const cyl=(a,b,h,c,x,y,z,p,n=12)=>mesh(new T.CylinderGeometry(a,b,h,n),c,x,y,z,p);
  const ball=(r,c,x,y,z,p)=>mesh(new T.SphereGeometry(r,14,10),c,x,y,z,p);
  function sprite(text,size){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='96px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,64,70);
    const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(size,size,1);return s;}
  // ground and Algiers-style backdrop
  cyl(7.5,7.8,.4,0xe9d3a3,0,-.2,0,scene,40);
  [[-6,.4],[6,.3]].forEach(([x,z])=>{cyl(.1,.17,2.3,0x8b5a2b,x,1.15,z,scene,7);for(let i=0;i<6;i++){const l=box(1.2,.05,.28,0x2e9e57,x+Math.cos(i)*.55,2.3,z+Math.sin(i)*.55,scene);l.rotation.y=-i;l.rotation.z=-.3;}});
  const campus=makeCampus(T,{box,cyl,ball,mesh}), places={};
  Object.keys(campus).forEach(n=>{const g=new T.Group();campus[n](g);g.position.z=-4.4;g.visible=false;scene.add(g);places[n]=g;});
  let place=null;
  // distant Edough hills
  [[-9,4.5],[-3,3.4],[4,4],[10,5]].forEach(([x,h])=>mesh(new T.ConeGeometry(h*1.5,h,7),0x6f9a7a,x,h/2-1,-13,scene));
  function person(shirt,hair,hijab){const g=new T.Group();
    [-.14,.14].forEach(x=>cyl(.09,.09,.5,0x2b3550,x,.25,0,g));
    cyl(.22,.34,.75,shirt,0,.88,0,g);
    [-.37,.37].forEach(x=>{const a=cyl(.07,.07,.6,shirt,x,.93,0,g);a.rotation.z=x>0?.3:-.3;});
    ball(.27,0xe8b88a,0,1.52,0,g);
    const h=ball(hijab?.33:.29,hair,0,hijab?1.57:1.62,-.07,g); if(!hijab)h.scale.y=.7; else cyl(.2,.34,.3,hair,0,1.24,-.06,g);
    [-.09,.09].forEach(x=>ball(.035,0x222222,x,1.54,.25,g)); return g;}
  function tag(g,ar,en){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#0b1a2e';x.fillRect(0,0,256,64);x.fillStyle='#fff';x.font='700 34px Cairo,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(LANG===4?ar:en,128,34,240);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(1.3,.33,1);s.position.y=2.15;g.add(s);return g;}
  const MAKE={
    lina:()=>person(0x0a8f5b,0x8e3b5f,true), yacine:()=>person(0x2f6bd8,0x2a1b10), sara:()=>tag(person(0xf2a81d,0x3d4a7a,true),'د. سارة','Dr Sara'),
    hala:()=>tag(person(0x8e5bd2,0x1f6f5c,true),'د. هالة','Dr Hala'), abdel:()=>tag(person(0x1f8f8a,0x222222),'د. عبد الرحمن','Dr Abdel Rahman'),
    student:()=>person(0xe0483e,0x3b2412), worker:()=>person(0x6b5bd2,0x111111),
    laptop:()=>{const g=new T.Group();box(1.3,.1,.8,0x9b6b43,0,.72,0,g);[-.55,.55].forEach(x=>box(.1,.7,.6,0x7a5233,x,.35,0,g));box(.6,.05,.4,0x444c5e,0,.8,.05,g);const s=box(.6,.4,.04,0x222a3b,0,1.02,-.16,g);s.rotation.x=-.15;box(.5,.3,.01,0x6fe3c1,0,1.02,-.13,g).rotation.x=-.15;return g;},
    phone:()=>{const g=new T.Group();box(.7,1.3,.1,0x1c2233,0,1.3,0,g);box(.6,1.1,.02,0x6fe3c1,0,1.3,.07,g);[1.65,1.4,1.15,.9].forEach(y=>box(.45,.14,.02,0xffffff,0,y,.09,g));g.userData.spin=.5;return g;},
    stall:()=>{const g=new T.Group();box(1.8,.8,.8,0xb5793f,0,.4,0,g);[-.85,.85].forEach(x=>cyl(.05,.05,1.9,0x5a3b22,x,.95,-.3,g));for(let i=0;i<8;i++)box(.25,.08,1.1,i%2?0xffffff:0xe0483e,-.875+i*.25,1.95,0,g);[-.5,0,.5].forEach(x=>{cyl(.19,.16,.14,0xffffff,x,.88,0,g);ball(.14,0xe9a53a,x,.95,0,g).scale.y=.6;});return g;},
    moto:()=>{const g=new T.Group();[-.55,.55].forEach(x=>{const w=mesh(new T.TorusGeometry(.26,.09,8,16),0x222222,x,.3,0,g);});box(1,.3,.3,0xe0483e,0,.55,0,g);cyl(.04,.04,.7,0x555555,.55,.75,0,g);box(.5,.5,.5,0xf2a81d,-.55,1,0,g);g.userData.drive=1;return g;},
    box:()=>{const g=new T.Group();box(.7,.55,.7,0xc99a5b,0,.3,0,g);box(.72,.57,.14,0xf2e2bd,0,.3,0,g);return g;},
    coins:n=>{const g=new T.Group();for(let s=0;s<3;s++)for(let i=0;i<Math.max(1,(n||5)-s*2);i++){const c=cyl(.25,.25,.09,0xf2b81d,(s-1)*.55,.07+i*.11,s%2*.25,g,18);c.userData.drop=i*.12+s*.1;}return g;},
    bars:p=>{const g=new T.Group();String(p||'1,2,3').split(',').forEach((v,i)=>{const h=+v*.55;const b=box(.45,h,.45,[0xe0483e,0xf2a81d,0x0a8f5b,0x2f6bd8][i%4],i*.65-.65,h/2,0,g);b.userData.grow=h;});return g;},
    loop:()=>{const g=new T.Group();const t=mesh(new T.TorusGeometry(1.1,.09,10,48),0x14233b,0,1.7,0,g);['🔨','📏','🧠'].forEach((e,i)=>{const a=Math.PI/2-i*2.094;ball(.34,[0xe0483e,0xf2a81d,0x0a8f5b][i],Math.cos(a)*1.1,1.7+Math.sin(a)*1.1,0,g);const s=sprite(e,.45);s.position.set(Math.cos(a)*1.1,1.7+Math.sin(a)*1.1,.45);g.add(s);});const d=ball(.17,0xffffff,0,2.8,0,g);d.userData.orbit=1.1;return g;},
    funnel:()=>{const g=new T.Group();[[1.3,1,0x2f6bd8],[1,.75,0x0a8f5b],[.75,.5,0xf2a81d],[.5,.28,0xe0483e]].forEach(([a,b,c],i)=>cyl(a,b,.4,c,0,2.2-i*.5,0,g,24));const d=ball(.13,0xffffff,0,2.6,0,g);d.userData.fall=1;return g;},
    roads:()=>{const g=new T.Group();cyl(.07,.07,2.2,0x5a3b22,0,1.1,0,g);[[2,-1,0x0a8f5b,.55],[1.5,1,0xf2a81d,-.55]].forEach(([y,d,c,r])=>{const s=box(1.2,.34,.08,c,d*.6,y,0,g);s.rotation.y=r;});[-1,1].forEach(d=>{const p=box(.8,.03,3,0x8a8f9c,d*1,.03,-.2,g);p.rotation.y=-d*.6;});return g;},
    board:()=>{const g=new T.Group();box(2.6,1.6,.1,0xffffff,0,1.5,0,g);const C=[0xe0483e,0xf2a81d,0x0a8f5b,0x2f6bd8,0x8e5bd2];for(let i=0;i<10;i++){const n=box(.4,.55,.04,C[i%5],-1+(i%5)*.5,1.85-Math.floor(i/5)*.7,.09,g);n.userData.drop=i*.12;}[-1,1].forEach(x=>cyl(.05,.05,.8,0x555555,x,.4,0,g));return g;},
    rocket:()=>{const g=new T.Group();cyl(.3,.3,1,0xffffff,0,1.2,0,g);cyl(0,.3,.5,0xe0483e,0,1.95,0,g);ball(.13,0x2f6bd8,0,1.4,.27,g);[-.33,.33].forEach(x=>box(.2,.45,.06,0xe0483e,x,.8,0,g));cyl(.2,0,.5,0xf2a81d,0,.45,0,g);g.userData.fly=1;return g;},
    icon:p=>{const s=sprite(p||'❓',.9);const g=new T.Group();s.position.y=2.5;g.add(s);g.userData.bob=1;return g;}
  };
  let items=[],bubbles=[],t0=0,angle=0,drag=null,alive=true;
  function set(spec,says){ items.forEach(o=>scene.remove(o)); items=[]; bubbles.forEach(b=>b.el.remove()); bubbles=[];
    const parts=spec.split(';').map(q=>q.trim()), bg=(parts.find(q=>q.startsWith('bg:'))||'bg:sign').slice(3);
    Object.entries(places).forEach(([n,g])=>g.visible=n===bg); place=places[bg];
    parts.filter(q=>!q.startsWith('bg:')).forEach((s,i)=>{const [type,x,z,p]=s.split(/\s+/);const o=MAKE[type](p);o.position.set(+x,0,+z);Object.assign(o.userData,{x:+x,delay:i*.18,type});scene.add(o);items.push(o);});
    (says||[]).forEach(([who,text],i)=>{const o=items.find(o=>o.userData.type===who);if(!o)return;const el=document.createElement('div');el.className='bubble';el.dir=LANG===2||LANG===3?'ltr':'rtl';el.innerHTML=tx(text);el.style.animationDelay=(.6+i*1.1)+'s';host.appendChild(el);bubbles.push({el,o,i});});
    t0=performance.now()/1000; }
  R.domElement.addEventListener('pointerdown',e=>drag=e.clientX);
  addEventListener('pointerup',()=>drag=null);
  addEventListener('pointermove',e=>{if(drag!=null){angle=Math.max(-.8,Math.min(.8,angle-(e.clientX-drag)*.006));drag=e.clientX;}});
  const v=new T.Vector3(), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W=0,H=0;
  function frame(){ if(!alive)return; if(!host.isConnected){alive=false;R.dispose();R.forceContextLoss();return;}
    requestAnimationFrame(frame);
    const w=host.clientWidth,h=host.clientHeight; if(w!==W||h!==H){W=w;H=h;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();}
    const now=performance.now()/1000, t=calm?9:now-t0, dist=Math.max(9.5,11/cam.aspect), a=angle+(calm?0:Math.sin(now*.25)*.12);
    const q=calm?1:Math.min(1,t/2.2), ease=1-Math.pow(1-q,3), aa=a+(1-ease)*.7, dd=dist*(1+(1-ease)*.45);
    cam.position.set(Math.sin(aa)*dd,dd*.42,Math.cos(aa)*dd);cam.lookAt(0,1.5,0);
    if(place)place.scale.y=calm?1:Math.max(.02,1-Math.pow(1-Math.min(1,t/1.1),3));
    items.forEach(o=>{const u=o.userData,k=Math.max(0,Math.min(1,(t-u.delay)/.6)),e=k?1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2):0.001;
      o.scale.setScalar(Math.max(.001,e));
      o.position.y=calm?0:(u.bob?Math.sin(now*3)*.12:(o.children.length>8&&!u.drive?Math.abs(Math.sin(now*2+u.x))*.04:0));
      if(u.spin&&!calm)o.rotation.y=Math.sin(now)*u.spin;
      if(u.drive&&!calm)o.position.x=u.x+Math.sin(now*.9)*1.6, o.rotation.y=Math.cos(now*.9)>0?0:Math.PI;
      if(u.fly&&!calm)o.position.y=(now-t0)%4>1.5?Math.pow(((now-t0)%4)-1.5,2)*.5:0;
      o.children.forEach(c=>{const d=c.userData;
        if(d.drop!==undefined){if(d.y===undefined)d.y=c.position.y;c.position.y=d.y+Math.max(0,1-(t-d.drop)*1.6)*3;}
        if(d.grow){const g=Math.max(.02,Math.min(1,t-.3));c.scale.y=g;c.position.y=d.grow*g/2;}
        if(d.orbit){const q=Math.PI/2-now*1.8;c.position.set(Math.cos(q)*d.orbit,1.7+Math.sin(q)*d.orbit,.2);}
        if(d.fall){c.position.y=2.8-(now*.9%1)*2.4;}
      });
    });
    bubbles.forEach(b=>{v.set(b.o.position.x,2.1,b.o.position.z).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H-(bubbles.length>1?1-b.i%2:0)*62;const half=b.el.offsetWidth/2;
      b.el.style.left=Math.max(half+4,Math.min(W-half-4,x))+'px';b.el.style.top=Math.max(b.el.offsetHeight+4,y)+'px';});
    R.render(scene,cam);
  }
  frame();
  return {set};
}
