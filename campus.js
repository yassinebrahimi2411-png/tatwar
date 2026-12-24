// Low-poly landmarks of Badji Mokhtar University, Annaba
function makeCampus(T,{box,cyl,ball,mesh}){
  function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t;}
  const plane=(w,h,t,x,y,z,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(x,y,z);p.add(m);return m;};
  const label=(text,w,h,color,x,y,z,p)=>plane(w,h,tex(Math.round(w*220),Math.round(h*220),(g,W,H)=>{g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';let s=H*.8;g.font=`800 ${s}px Cairo,sans-serif`;const m=g.measureText(text).width;if(m>W*.96)g.font=`800 ${s*W*.96/m}px Cairo,sans-serif`;g.fillText(text,W/2,H/2);}),x,y,z,p);
  const glass=(cols,rows)=>tex(256,256,(g,W,H)=>{g.fillStyle='#14345f';g.fillRect(0,0,W,H);for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){g.fillStyle=['#2f6fb5','#3b83c9','#27609f','#56a0dd'][(i*7+j*3)%4];g.fillRect(i*W/cols+2,j*H/rows+2,W/cols-4,H/rows-4);}});
  const pane=(w,h,cols,rows,x,y,z,p)=>plane(w,h,glass(cols,rows),x,y,z,p);
  function brick(w,h,x,y,z,p){const t=tex(512,256,(g,W,H)=>{g.fillStyle='#e3b08c';g.fillRect(0,0,W,H);for(let r=0;r<16;r++)for(let i=-1;i<14;i++){g.fillStyle=['#b4492b','#c25532','#a94027'][(r*5+i+9)%3];g.fillRect(i*40+(r%2)*20,r*16,37,13);}});
    box(w,h,.35,0xb4492b,x,y,z,p);plane(w,h,t,x,y,z+.18,p);}
  const lamp=(x,z,p)=>{cyl(.04,.06,1.7,0x24563f,x,.85,z,p,6);ball(.15,0xfff6dc,x,1.8,z,p);};
  function flag(x,y,z,p){cyl(.03,.03,1.2,0x999999,x,y,z,p,6);plane(.7,.45,tex(140,90,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,140,90);g.fillStyle='#006233';g.fillRect(0,0,70,90);g.fillStyle='#d21034';g.beginPath();g.arc(70,45,22,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(70,45,17,0,7);g.fill();g.fillStyle='#006233';g.beginPath();g.arc(70,45,17,Math.PI/2,Math.PI*1.5);g.fill();g.fillStyle='#d21034';g.beginPath();g.arc(79,45,15,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(84,45,13,0,7);g.fill();g.fillStyle='#d21034';g.font='22px sans-serif';g.fillText('★',76,53);}),x+.36,y+.36,z,p);}
  const curb=(w,z,p)=>{for(let i=0;i<w/.4;i++)box(.4,.1,.16,i%2?0xffffff:0xd23b2f,-w/2+i*.4+.2,.06,z,p);};
  function bush(x,z,p){[[0,.35,.42],[.35,.25,.3],[-.32,.28,.32]].forEach(([dx,y,r])=>ball(r,0x3f7d3a,x+dx,y,z,p));for(let i=0;i<9;i++)ball(.09,0xf08cb4,x+Math.sin(i*2.4)*.45,.45+Math.cos(i*1.7)*.22,z+.3+Math.cos(i*2.1)*.12,p);}
  function tower(x,z,p){box(2,3.6,1,0xd8c8ae,x-1.6,1.8,z,p);box(.35,4.7,1.1,0xcbbca2,x-.45,2.35,z,p);box(2.7,4.9,1,0x2b3342,x+1.05,2.45,z,p);pane(1.9,4.7,6,14,x+.7,2.45,z+.52,p);pane(.6,4.7,2,14,x+2.04,2.45,z+.52,p);[-2.2,-1.6,-1].forEach(d=>box(.45,.2,.5,0xffffff,x+d,3.72,z,p));}
  const arc=(r,h,a,y,z,t,p)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,48,1,true,-a/2,a),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));m.position.set(0,y,z);p.add(m);return m;};
  return {
    incubator(p){box(8,3.4,.6,0xf3eee4,0,1.7,-.3,p);box(8.2,.2,.75,0xfaf7f0,0,3.45,-.3,p);[-3.9,-2.45,-1.25,1.25,2.45,3.9].forEach(x=>box(.24,3,.12,0xe6a57d,x,1.5,.06,p));
      const bars=tex(128,192,(g,W,H)=>{g.fillStyle='#2a3038';g.fillRect(0,0,W,H);g.strokeStyle='#9aa1a8';g.lineWidth=3;for(let y=12;y<H;y+=24)for(let x=12;x<W;x+=24){g.beginPath();g.arc(x,y,11,0,7);g.stroke();}});
      [-3.15,-1.85,1.85,3.15].forEach(x=>plane(.9,1.5,bars,x,1.45,.02,p));
      box(2,2.3,.1,0x22262d,0,1.15,.02,p);[-1,-.34,.34,1].forEach(x=>box(.07,2.3,.12,0x59616b,x,1.15,.08,p));box(2.07,.08,.12,0x59616b,0,2.02,.08,p);[-.67,.67].forEach(x=>plane(.55,1.85,glass(1,2),x,.98,.09,p));
      box(4,1.2,.3,0xdfe3e8,0,3.05,.3,p);box(3.8,1.02,.04,0x1d4f9c,0,3.05,.47,p);
      label('حاضنة الأعمال الجامعية',2.7,.46,'#fff',0,3.24,.51,p);label('UNIVERSITY INCUBATOR',2.7,.34,'#fff',0,2.78,.51,p);
      [-1.62,1.62].forEach(x=>{const d=cyl(.22,.22,.04,0xffffff,x,3.05,.52,p,24);d.rotation.x=Math.PI/2;mesh(new T.TorusGeometry(.13,.025,6,20),x<0?0xc22f3a:0x2b7a4b,x,3.05,.55,p);});
      box(2.8,.14,1,0xd8d0c0,0,.07,.5,p);[-1,1].forEach(s=>{[1.3,2.2,3.1].forEach(x=>cyl(.03,.03,.8,0xc7ccd2,s*x,.4,1,p,6));[.5,.8].forEach(y=>box(2,.05,.05,0xc7ccd2,s*2.2,y,1,p));});},
    hub(p){const front=tex(1024,640,(g,W,H)=>{g.fillStyle='#1b2533';g.fillRect(0,0,W,H);for(let i=0;i<20;i++)for(let j=0;j<10;j++){g.fillStyle=j>6&&(i*3+j)%4<2?'#3f7a57':['#3f86cf','#4b96dc','#3479bd'][(i+j*2)%3];g.fillRect(i*W/20+2,j*H/10+2,W/20-4,H/10-4);}});
      arc(3.2,4.4,2.5,2.2,-2.2,front,p);const rim=tex(64,16,(g)=>{g.fillStyle='#a5222c';g.fillRect(0,0,64,16);});arc(3.24,.25,2.5,4.52,-2.2,rim,p);
      arc(3.25,1.05,1.7,3.72,-2.2,tex(1200,230,(g,W,H)=>{g.fillStyle='#2c323d';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='800 104px Cairo,sans-serif';g.fillText('قطب الابتكار والتطوير',W/2,108,W*.94);g.font='700 66px Cairo,sans-serif';g.fillText('INNOVATION & DEVELOPMENT HUB',W/2,200,W*.94);}),p);
      [-1,1].forEach(s=>box(.36,2.25,.6,0xa5222c,s*.95,1.12,1.15,p));box(1.56,.62,.5,0x2c323d,0,1.94,1.15,p);label('قطب الإبتكار و التطوير',1.45,.3,'#fff',0,2.08,1.41,p);label('INNOVATION & DEVELOPMENT HUB',1.5,.2,'#fff',0,1.8,1.41,p);
      box(1.54,1.6,.1,0x1a2029,0,.8,1.02,p);[-.38,.38].forEach(x=>plane(.68,1.5,glass(1,1),x,.78,1.09,p));box(2.6,.1,.9,0xd9a79a,0,.05,1.4,p);
      cyl(.06,.08,3,0x14803f,2.5,1.5,1.3,p,8);cyl(.1,.14,2,0x8b5a2b,3.5,1,0,p,7);for(let i=0;i<7;i++){const l=box(1.1,.05,.22,0x2e9e57,3.5+Math.cos(i*.9)*.5,2,Math.sin(i*.9)*.5,p);l.rotation.y=-i*.9;l.rotation.z=-.35;}},
    cde(p){box(4.2,4.6,1,0xd9cfae,1.6,2.3,-.5,p);for(let r=0;r<4;r++)for(let c=0;c<5;c++)pane(.42,.62,2,2,.1+c*.75,1+r*.95,.02,p);
      box(2.8,3,1.1,0xe3d3a0,-2.3,1.5,-.4,p);box(2.9,.14,1.2,0xc98a3d,-2.3,3.05,-.4,p);box(8,1,.25,0xf1ecd9,0,.5,.45,p);box(8,.38,.27,0xd9b54a,0,.19,.46,p);box(.9,1.15,.3,0x1f5c3a,2.6,.58,.47,p);
      box(4.6,1.35,.12,0x18b7a6,-.5,1.95,.55,p);box(4.45,1.2,.04,0xffffff,-.5,1.95,.62,p);label('CDE',1,.6,'#18b7a6',-2.1,1.95,.66,p);label('مركز تطوير المقاولاتية',2.9,.5,'#0e3a4a',.3,2.18,.66,p);label('جامعة باجي مختار عنابة',2.5,.34,'#0e3a4a',.3,1.65,.66,p);},
    gate(p){[-1,1].forEach(s=>{box(.75,2.5,.8,0xf1efe8,s*3,1.25,0,p);box(1.6,1.2,.9,0xebe8df,s*4.15,.6,0,p);box(1.7,.14,1,0xd5d1c4,s*4.15,1.25,0,p);pane(.7,.45,3,1,s*4.15,.7,.46,p);for(let i=0;i<5;i++)box(.04,1.2,.04,0x222831,s*(2.5-i*.2),.6,.1,p);});
      [2.5,3.05].forEach(y=>box(6.8,.08,.3,0xc9ced6,0,y,0,p));for(let i=0;i<18;i++){const b=box(.06,.66,.1,0xdfe3e8,-3.2+i*.376,2.77,0,p);b.rotation.z=i%2?.55:-.55;}
      label('جامعة باجي مختار',4.6,.62,'#14285a',0,4.05,.18,p);label('UNIVERSITE BADJI MOKHTAR',5.2,.46,'#14285a',0,3.45,.2,p);label('ANNABA',1.5,.38,'#1d46a8',-2.2,2.77,.22,p);label('عنابة',1.2,.42,'#1d46a8',2.3,2.77,.22,p);
      box(1.5,1.3,.8,0xf4f2ec,0,.65,-.2,p);box(1.7,.16,1,0xd5d1c4,0,1.38,-.2,p);pane(1,.5,4,1,0,.8,.21,p);curb(9,.7,p);flag(.85,1.2,.2,p);},
    sign(p){tower(.3,-1.2,p);brick(4.6,2.1,0,1.05,.5,p);brick(2.9,.75,0,2.45,.5,p);box(1,.18,.5,0xf3ead7,-1.85,2.18,.5,p);box(1,.18,.5,0xf3ead7,1.85,2.18,.5,p);box(3.2,.2,.5,0xf3ead7,0,2.9,.5,p);box(5,.22,.7,0xe9e4d8,0,.11,.6,p);
      const d=cyl(.38,.38,.12,0xffffff,0,3.3,.55,p,28);d.rotation.x=Math.PI/2;mesh(new T.TorusGeometry(.26,.05,8,28),0xc22f3a,0,3.3,.63,p);ball(.08,0x2b7a4b,0,3.3,.63,p);
      label('1975',1,.42,'#fff',0,2.45,.69,p);label('جامعة باجي مختار - عنابة',4.3,.62,'#0e4d2e',0,1.62,.69,p);label('Badji Mokhtar - Annaba University',4.4,.5,'#fff',0,.92,.69,p);bush(3,.8,p);bush(-3,.8,p);},
    rectorat(p){box(3,4.6,1.2,0x22324d,0,2.3,-.2,p);pane(2.8,4.4,8,11,0,2.3,.42,p);[-1,1].forEach(s=>{box(.4,4.1,1.3,0xd9d9d4,s*1.7,2.05,-.1,p);const w=new T.Group();w.position.set(s*3.1,0,-.1);w.rotation.y=-s*.25;box(2.4,3.8,1,0x22324d,0,1.9,0,w);pane(2.3,3.65,7,9,0,1.9,.52,w);p.add(w);lamp(s*3.6,1.4,p);});
      cyl(1.35,1.35,.42,0xeceae4,0,1.35,.8,p,28);for(let i=0;i<22;i++){const a=i/22*Math.PI*2;box(.14,.44,.06,0x333842,Math.sin(a)*1.35,1.35,.8+Math.cos(a)*1.35,p).rotation.y=a;}[-.9,-.3,.3,.9].forEach(x=>cyl(.08,.08,1.15,0xbfc3c8,x,.58,1.6,p));
      label('المديرية · RECTORAT',1.5,.3,'#0e6b3c',0,1.72,2.17,p);flag(0,2.1,1.7,p);curb(4.4,2.4,p);},
    library(p){box(7,2.4,1,0xf4f1e8,0,1.5,-.3,p);box(7.2,.18,1.15,0xfaf8f2,0,2.78,-.3,p);box(4.2,.45,.8,0xf4f1e8,0,3.08,-.3,p);
      [-1,1].forEach(s=>{const x=s*3.5;cyl(1.1,1.1,2.4,0x2e66b0,x,1.5,-.3,p,22);[.35,1.55,2.75].forEach(y=>cyl(1.22,1.22,.18,0xfaf8f2,x,y,-.3,p,22));pane(1.3,1.8,5,6,s*1.7,1.55,.22,p);[.9,2.45].forEach(o=>box(.14,2.5,.16,0xfaf8f2,s*o,1.55,.25,p));});
      cyl(.45,.45,.5,0xf4f1e8,1.5,3.5,-.3,p,18);cyl(.55,.55,.12,0xfaf8f2,1.5,3.8,-.3,p,18);
      box(2.2,.55,.5,0xece7da,0,1.95,.55,p);box(.9,.25,.5,0xece7da,0,2.35,.55,p);label('المكتبة المركزية',2.05,.4,'#8a6d1f',0,1.95,.81,p);[-.95,-.32,.32,.95].forEach(x=>cyl(.07,.07,1.3,0xfaf8f2,x,.95,.65,p));pane(1.8,1.1,6,2,0,.9,.23,p);
      for(let i=0;i<4;i++)box(3.4+i*.35,.09,.3,0xded8c8,0,.32-i*.09,.85+i*.28,p);[-2.6,2.6].forEach(x=>lamp(x,1.5,p));for(let i=0;i<26;i++){const x=-4+i*.32;const f=box(.14,.18,.02,i%2?0xffffff:0x0a7a45,x,2.15-Math.sin(i/25*Math.PI)*.3,1.5,p);f.rotation.z=.1;}}
  };
}
