const UI={
 story:["🎬 القصة 3D","🎬 3D story","🎬 Histoire 3D","🎬 القصة 3D"],
 explain:["📘 الشرح","📘 Explain","📘 Explication","📘 الشرح"],
 example:["🪜 مثال","🪜 Example","🪜 Exemple","🪜 مثال"],
 test:["🎯 جرّب","🎯 Try it","🎯 À vous","🎯 جرّب"],
 ex:["✍️ 4 تمارين","✍️ 4 exercises","✍️ 4 exercices","✍️ 4 تمارين"],
 qcm:["✅ QCM","✅ Quiz","✅ QCM","✅ أسئلة QCM"],
 calc:["🧮 الحساب","🧮 Calc","🧮 Calcul","🧮 الحساب"],
 home:["الرئيسية","Home","Accueil","الرئيسية"],
 chap:["الشابيتر","Chapter","Chapitre","الفصل"],
 hero:["تعلّم Lean Startup على الطريقة الجزائرية","Learn Lean Startup, the Algerian way","Apprenez le Lean Startup à l’algérienne","تعلّم الشركة الناشئة المرنة على الطريقة الجزائرية"],
 intro:["تبّع ياسين و لينا من فكرة في سيدي عمار حتى للـ label startup. كل شابيتر فيه: قصة 3D، شرح، مثال، تمارين، QCM و حساب.","Follow Yacine and Lina from an idea in Sidi Amar to the startup label. Each chapter has a 3D story, explanation, example, exercises, quiz and calculator.","Suivez Yacine et Lina, d’une idée à Sidi Amar jusqu’au label startup. Chaque chapitre : histoire 3D, explication, exemple, exercices, QCM et calcul.","رافق ياسين ولينا من فكرة في سيدي عمار إلى علامة «مؤسسة ناشئة». في كل فصل: قصة ثلاثية الأبعاد، شرح، مثال، تمارين، أسئلة وحساب."],
 prev:["السابق","Back","Précédent","السابق"], next:["التالي","Next","Suivant","التالي"], play:["▶ شغّل","▶ Play","▶ Lire","▶ تشغيل"], pause:["⏸ حبّس","⏸ Pause","⏸ Pause","⏸ إيقاف"],
 drag:["دوّر المشهد بصبعك أو بالسوريس","Drag to rotate the scene","Glissez pour tourner la scène","اسحب لتدوير المشهد"],
 nogl:["3D ما يخدمش في هاذ الجهاز. القصة مكتوبة تحت.","3D is not available on this device. The story is written below.","La 3D n’est pas disponible sur cet appareil. L’histoire est écrite ci-dessous.","العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. القصة مكتوبة أدناه."],
 nextStep:["الخطوة الجاية","Next step","Étape suivante","الخطوة التالية"], again:["عاود","Restart","Recommencer","أعد"],
 check:["صحّح","Check","Vérifier","تحقّق"], right:["صحيح 👏","Correct 👏","Correct 👏","صحيح 👏"], wrong:["ماشي صحيح، عاود جرّب","Not yet, try again","Pas encore, réessayez","غير صحيح، حاول مجددًا"],
 showSol:["ورّيني الحل","Show solution","Voir la solution","اعرض الحل"], hint:["💡 تلميح","💡 Hint","💡 Indice","💡 تلميح"], sol:["الحل","Solution","Solution","الحل"], done:["فهمتو ✔","I got it ✔","Compris ✔","فهمت ✔"],
 score:["النتيجة","Score","Score","النتيجة"], redo:["عاود الـ QCM","Retake quiz","Refaire le QCM","أعد الأسئلة"],
 challenge:["تحدّي: أحسب وحدك","Challenge: calculate it yourself","Défi : calculez vous-même","تحدٍّ: احسب بنفسك"], newq:["أرقام جدد","New numbers","Nouveaux chiffres","أرقام جديدة"],
 sim:["🎛️ حرّك و شوف","🎛️ Move the sliders","🎛️ Simulateur","🎛️ المحاكي"],
 tour:["جولة 3D في الحرم الجامعي","3D campus tour","Visite 3D du campus","جولة ثلاثية الأبعاد في الحرم الجامعي"],
 uni:["جامعة باجي مختار · عنابة","Badji Mokhtar University · Annaba","Université Badji Mokhtar · Annaba","جامعة باجي مختار · عنابة"],
 progress:["التقدم","Progress","Progression","التقدم"]
};
const $=s=>document.querySelector(s), el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
const btn=(label,fn,cls)=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;return b;};
let state={lang:4,p:{}};
try{Object.assign(state,JSON.parse(localStorage.getItem('leandz')||'{}'));}catch(e){}
const save=()=>{try{localStorage.setItem('leandz',JSON.stringify(state));}catch(e){}};
const prog=i=>state.p[i]||(state.p[i]={ex:{},qcm:0,test:0});
const pct=i=>{const p=prog(i);return Math.round((Object.keys(p.ex).length+p.qcm+(p.test?1:0))/10*100);};
let tab='story', timer=null;
const num=n=>Number.isFinite(n)?(Math.round(n*100)/100).toLocaleString('fr-FR'):'∞';
const COL=['var(--r)','var(--y)','var(--g)','var(--b)','#8e5bd2'];

function viz(v){
  const box=el('div','viz');
  if(v.type==='cycle'){
    const n=v.nodes.length; let s='<svg viewBox="0 0 560 420" direction="ltr"><path id="orb" d="M280 75a135 135 0 1 1 -.1 0" fill="none" stroke="var(--line)" stroke-width="14"/><path d="M280 75a135 135 0 1 1 -.1 0" fill="none" stroke="var(--g)" stroke-width="4" stroke-dasharray="10 12"><animate attributeName="stroke-dashoffset" from="44" to="0" dur="1s" repeatCount="indefinite"/></path><circle r="13" fill="var(--r)"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#orb"/></animateMotion></circle>';
    v.nodes.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=280+Math.cos(a)*135,y=210+Math.sin(a)*135;
      s+=`<g><circle cx="${x}" cy="${y}" r="56" fill="var(--card)" stroke="${COL[i%5]}" stroke-width="6"><animate attributeName="r" values="56;63;56" dur="6s" begin="${i*6/n}s" repeatCount="indefinite"/></circle><text x="${x}" y="${y}" text-anchor="middle" font-size="34">${d[0]}</text><foreignObject x="${x-55}" y="${y+4}" width="110" height="50"><div xmlns="http://www.w3.org/1999/xhtml" style="text-align:center;font-size:14px;font-weight:800;line-height:1.3">${tx(d[1])}</div></foreignObject></g>`;});
    s+='<text x="280" y="228" text-anchor="middle" font-size="52">🚀</text></svg>';
    box.innerHTML=s; const l=el('div','flow'); v.nodes.forEach((d,i)=>{const c=el('div','node',`<b>${d[0]} ${tx(d[1])}</b><small>${tx(d[2])}</small>`);c.style.setProperty('--c',COL[i%5]);c.style.animationDelay=i*.2+'s';l.append(c);}); box.append(l);
  } else {
    const wrap=el('div',v.type==='grid'?'canvas':v.type==='funnel'?'flow funnel':'flow');
    v.nodes.forEach((d,i)=>{const c=el('div','node',`<span class="ic">${d[0]}</span><b>${tx(d[1])}</b><small>${tx(d[2])}</small>`);c.style.setProperty('--c',COL[i%5]);c.style.animationDelay=i*.25+'s';
      if(v.type==='funnel')c.style.width=(100-i*11)+'%'; wrap.append(c);}); box.append(wrap);
  }
  return box;
}
const card=(title)=>{const c=el('section','card');if(title)c.append(el('h2','',title));return c;};

function player(s,title,icon,root){
  const box=card(title), stage=el('div','stage'), cap=el('p','caption'), dots=el('div','dots');
  const third=el('div','third'); box.append(stage,cap); let k=0, playing=false; root.append(box);
  const st=makeStage(stage); if(!st){stage.remove();box.insertBefore(el('p','hint',tx(UI.nogl)),cap);} else stage.append(third);
  const show=n=>{k=(n+s.length)%s.length; st&&st.set(s[k].o,s[k].say); const bg=(s[k].o.match(/bg:(\w+)/)||[])[1];
    third.innerHTML=`<i>${s[k].icon||icon}</i><span><b>${tx(PLACES[bg])}</b><small>${tx(UI.uni)}</small></span>`; third.style.animation='none'; third.offsetWidth; third.style.animation='';
    cap.innerHTML=`<b>${k+1}/${s.length}</b> · ${tx(s[k].cap)}`; [...dots.children].forEach((d,j)=>d.className=j===k?'on':'');};
  s.forEach((_,j)=>{const d=el('i');d.onclick=()=>show(j);dots.append(d);});
  const pb=btn(tx(UI.play),()=>{playing=!playing;pb.innerHTML=tx(playing?UI.pause:UI.play);clearInterval(timer);if(playing)timer=setInterval(()=>show(k+1),7000);},'pri');
  const row=el('div','ctrl'); row.append(pb,dots); box.append(row); row.append(el('small','',tx(UI.drag))); show(0);
  root.step=d=>{if(k+d<0||k+d>=s.length)return false;show(k+d);return true;};
}
const PLACES={
 gate:["المدخل الرئيسي","Main entrance","Entrée principale","المدخل الرئيسي"],
 incubator:["حاضنة الأعمال الجامعية","University incubator","Incubateur universitaire","حاضنة الأعمال الجامعية"],
 hub:["قطب الابتكار والتطوير","Innovation and Development Hub","Pôle innovation et développement","قطب الابتكار والتطوير"],
 sign:["واجهة الجامعة","University sign","Enseigne de l’université","واجهة الجامعة"],
 rectorat:["مديرية الجامعة","Rectorate","Rectorat","مديرية الجامعة"],
 cde:['','Entrepreneurship Development Center','Centre de développement de l’entrepreneuriat','مركز تطوير المقاولاتية'],
 library:["المكتبة المركزية","Central library","Bibliothèque centrale","المكتبة المركزية"]};
const TOUR=[
 {o:'bg:gate;lina -1.2 1.4;yacine 1.2 1.4',icon:'💡',cap:["مرحبا في جامعة باجي مختار، سيدي عمار. هنا تبدا حكاية ياسين و لينا.","Welcome to Badji Mokhtar University, Sidi Amar. Lina and Yacine's story starts here.","Bienvenue à l’université Badji Mokhtar, Sidi Amar. L’histoire de Lina et Yacine commence ici.","مرحبًا في جامعة باجي مختار، سيدي عمار. هنا تبدأ قصة ياسين ولينا."]},
 {o:'bg:library;student -2.6 1.8;loop 0 1.2;student 2.6 1.8',icon:'🧠',cap:["المكتبة المركزية: {learn} قبل ما تبني.","Central library: learn before you build.","Bibliothèque centrale : apprendre avant de construire.","المكتبة المركزية: تعلّم قبل أن تبني."]},
 {o:'bg:rectorat;lina -1.4 1.6;moto 0 1.9;bars 2.5 .8 1,2,3',icon:'📏',cap:['',"By the rectorate: measure before you decide.","Devant le rectorat : mesurer avant de décider.","أمام المديرية: قِس قبل أن تقرر."]},
 {o:'bg:incubator;lina -2.3 1.4;hala 0 1.8;yacine 2.3 1.4',icon:'🤝',cap:['',"At the incubator, Dr Hala helps them test each hypothesis before building.","À l’incubateur, Dre Hala les aide à tester chaque hypothèse avant de construire.","في حاضنة الأعمال ترافقهم الدكتورة هالة لاختبار كل فرضية قبل البناء."]},
 {o:'bg:cde;lina -2.3 1.4;abdel 0 1.8;yacine 2.3 1.4',icon:'📋',cap:['',"At the Entrepreneurship Development Center, Dr Abdel Rahman helps them shape the project.","Au centre de développement de l’entrepreneuriat, Dr Abdel Rahman les aide à structurer le projet.","في مركز تطوير المقاولاتية يساعدهم الدكتور عبد الرحمن على بلورة المشروع."]},
 {o:'bg:hub;lina -2.4 2;sara 0 2.2;yacine 2.4 2',icon:'💡',cap:['',"At the Innovation Hub, Dr Sara guides them from MVP to a convincing project.","Au pôle innovation, Dre Sara les guide du MVP à un projet convaincant.","في قطب الابتكار توجههم الدكتورة سارة من المنتج الأولي إلى مشروع مقنع."]},
 {o:'bg:sign;lina -2 2.2;rocket 0 2;yacine 2 2.2',icon:'🚀',cap:["من جامعة عنابة إلى {startup} تاعك.","From Annaba's university to your own startup.","De l’université d’Annaba à votre startup.","من جامعة عنابة إلى شركتك الناشئة."]}];
const VIEWS={
 story(c,i,root){ player(c.story,tx(c.title),c.icon,root); },
 explain(c,i,root){ c.explain.forEach(b=>{const x=card(tx(b.h));x.append(el('p','',tx(b.p)),viz(b.v));root.append(x);}); },
 example(c,i,root){
  const ex=c.example, x=card(tx(ex.q)), list=el('div'); let k=0;
  const add=()=>{ if(k>=ex.steps.length)return; const s=ex.steps[k], r=el('div','step',`<div class="num">${k+1}</div>`), d=el('div','',`<b>${tx(s.t)}</b><div>${tx(s.d)}</div>`); d.style.flex=1;
    if(s.val!==undefined){const st=el('div','stat','0'), m=el('div','meter','<b style="width:0"></b>'); d.append(st,m); const t0=performance.now();
      const tick=now=>{const q=Math.max(0,Math.min(1,(now-t0)/900));st.textContent=num(s.val*q)+' '+(s.unit||'');if(q<1)requestAnimationFrame(tick);};requestAnimationFrame(tick); setTimeout(()=>m.firstChild.style.width=Math.min(100,s.val/s.max*100)+'%',50);}
    r.append(d);list.append(r);k++; };
  root.step=d=>{if(d<0||k>=ex.steps.length)return false;add();return true;};
  const row=el('div','ctrl'); row.append(btn(tx(UI.again),()=>{list.innerHTML='';k=0;add();}));
  x.append(list,row); root.append(x); add();
 },
 test(c,i,root){
  const t=c.test, x=card(tx(t.q)); let ok=new Set();
  t.parts.forEach((p,j)=>{const d=el('div','card',`<b>${j+1}. ${tx(p.q)}</b>`), inp=el('input'), msg=el('p'); inp.type='number'; inp.step='any'; inp.id=`t${i}-${j}`;
    const go=()=>{const good=inp.value!==''&&Math.abs(+inp.value-p.a)<=(p.tol??.01);msg.innerHTML=tx(good?UI.right:UI.wrong);if(good){ok.add(j);if(ok.size===t.parts.length){prog(i).test=1;save();}}};
    const sol=el('div','sol',tx(p.s)); sol.dir='auto'; sol.hidden=true; const row=el('div','ctrl'); row.append(inp,btn(tx(UI.check),go,'pri'),btn(tx(UI.showSol),()=>sol.hidden=false)); d.append(row,msg,sol); x.append(d);});
  root.append(x);
 },
 ex(c,i,root){ c.ex.forEach((e,j)=>{const J=e.j??j, x=card(`${J+1}/4`), h=el('div','hint',tx(e.h)), s=el('div','sol',`<b>${tx(UI.sol)}</b>\n${tx(e.s)}`); h.hidden=s.hidden=true;
    const d=btn(tx(UI.done),()=>{prog(i).ex[J]=1;save();d.className='pri';}, prog(i).ex[J]?'pri':''); const row=el('div','ctrl'); row.append(btn(tx(UI.hint),()=>h.hidden=!h.hidden),btn(tx(UI.showSol),()=>s.hidden=!s.hidden),d);
    x.append(el('p','',tx(e.q)),row,h,s); root.append(x);}); },
 qcm(c,i,root){
  let good=0,done=0; const head=card(`${tx(UI.score)}: <span id="sc">0</span>/${c.qcm.length}`), m=el('div','meter','<b style="width:0"></b>'); head.append(m); root.append(head);
  c.qcm.forEach((q,j)=>{const x=card(); x.append(el('b','',`${j+1}. ${tx(q.q)}`)); const why=el('div','sol',tx(q.why)); why.hidden=true;
    const order=q.o.map((_,k)=>k).sort(()=>Math.random()-.5); const bs=order.map(k=>{const b=btn(tx(q.o[k]),()=>{ if(!why.hidden)return; why.hidden=false; done++; if(k===0)good++; else b.classList.add('no'); bs[order.indexOf(0)].classList.add('ok');
        $('#sc').textContent=good; m.firstChild.style.width=good/c.qcm.length*100+'%'; if(done===c.qcm.length){prog(i).qcm=Math.max(prog(i).qcm,good);save();}},'opt');return b;});
    x.append(...bs,why); root.append(x);});
  const r=card(); r.append(btn(tx(UI.redo),()=>render(),'pri')); root.append(r);
  const qs=[...root.children].slice(1,-1); let at=0; const one=()=>{qs.forEach((x,j)=>x.hidden=j!==at);r.hidden=at!==qs.length-1;}; one();
  root.step=d=>{if(at+d<0||at+d>=qs.length)return false;at+=d;one();return true;};
 },
 calc(c,i,root){
  const k=c.calc, x=card(tx(k.title)); const fm=el('p','',`<b><bdi>${tx(k.formula)}</bdi></b>`); x.append(fm);
  x.append(el('h3','',tx(UI.sim))); const vals=k.fields.map(f=>f[3]), out=el('div'), bars=el('div','bars3d');
  const upd=()=>{const r=k.run(vals); out.innerHTML=r.out.map(([l,v,u])=>`<div>${tx(l)}: <span class="stat">${num(v)} ${u||''}</span></div>`).join('')+(r.note?`<div class="hint">${tx(r.note)}</div>`:'');
    const max=Math.max(...r.bars.map(b=>Math.abs(b[1])),1); r.bars.forEach((b,j)=>{let d=bars.children[j];if(!d){d=el('div','bar');d.style.setProperty('--c',COL[j%5]);d.append(el('span'));bars.append(d);}d.style.height=Math.max(0,b[1])/max*170+'px';d.firstChild.innerHTML=tx(b[0])+'<br>'+num(b[1]);});};
  k.fields.forEach((f,j)=>{const [label,min,maxv,v,step]=f, l=el('label','f'), t=el('span'), inp=el('input'); inp.type='range';inp.id=`s${i}-${j}`;inp.min=min;inp.max=maxv;inp.step=step;inp.value=v;
    const lab=()=>t.innerHTML=`${tx(label)}: <b><bdi>${num(vals[j])}</bdi></b>`; lab(); inp.oninput=()=>{vals[j]=+inp.value;lab();upd();}; l.append(t,inp); x.append(l);});
  x.append(bars,out); upd();
  const ch=card(tx(UI.challenge)), body=el('div'); ch.append(body);
  const make=()=>{const q=k.quiz(), inp=el('input'), msg=el('p'), sol=el('div','sol',`<bdi>${q.s}</bdi>`); inp.type='number';inp.step='any';inp.id='ch'+i; sol.hidden=true;
    body.innerHTML=''; const row=el('div','ctrl'); row.append(inp,btn(tx(UI.check),()=>msg.innerHTML=tx(inp.value!==''&&Math.abs(+inp.value-q.a)<=Math.max(.05,Math.abs(q.a)*.005)?UI.right:UI.wrong),'pri'),btn(tx(UI.showSol),()=>sol.hidden=false),btn(tx(UI.newq),make));
    body.append(el('p','',tx(q.q)),row,msg,sol);}; make(); root.append(x,ch);
 }
};
const MARK=(cls='')=>`<svg class="mark ${cls}" viewBox="90 75 800 815" direction="ltr" role="img" aria-label="تطور"><g class="word ink"><g class="l l1"><path d="M670 90h46v47h-46zM738 90h45v47h-45zM579 137h51v70q0 18 18 18h156q18 0 18-18v-70h52v82q-4 52-55 56H634q-52-3-55-56z"/></g><g class="l l2"><path d="M398 173h51v125q22-25 64-25 86 4 86 75v76H347v-51h51zM449 373h99v-22q-4-27-35-27-42 2-64 31z"/></g><g class="l l3"><path fill-rule="evenodd" d="M247 530q3-75 75-78 72 3 76 78v90q-4 68-68 71h-84v-51h84q18-2 18-22v-7h-30q-68-5-71-60zM298 521v35q2 14 16 14h18q14 0 14-14v-35q-2-18-24-18t-24 18z"/></g><g class="l l4"><path d="M153 640h51v170q-3 58-55 62h-44v-50h30q18-1 18-20z"/></g><path class="join" d="M659 335h46v47h-46zM727 335h45v47h-45zM690 405h51v60q-4 52-55 55H590v-51h82q18 0 18-18zM325 469h60v51h-60z"/></g><path class="stairs" pathLength="1" d="M272 872V755H464V488H666V340H874"/><path class="flat" pathLength="1" d="M815 760H155"/></svg>`;
const L=(en,fr,ar)=>tx(['',en,fr,ar]);
function slides(i){
  if(i<0) return [
    r=>{const x=card(); x.classList.add('cover'); x.innerHTML=MARK('big')+`<h1>Tatwar - تطور</h1><p>${tx(UI.hero)}</p><div class="logos"><img src="ubma.png" alt="UBMA"><img src="ai.png" alt="House of AI"></div>`; r.append(x);},
    r=>player(TOUR,tx(UI.tour),'🎓',r),
    r=>{const g=el('div','home'); CH.forEach((c,j)=>{const a=el('a','card tile',`<div class="big">${c.icon}</div><h3>${tx(UI.chap)} ${j+1}: ${tx(c.title)}</h3><small>${tx(UI.progress)} ${pct(j)}%</small>`);a.href='#c'+(j+1)+'-0';g.append(a);});r.append(g);},
    r=>{const x=card(L('About Tatwar','À propos de Tatwar','حول منصة تطور'));x.append(el('p','',L('Tatwar is a learning platform for Lean Startup, from Badji Mokhtar University (UBMA), under the Artificial Intelligence Center. Created by Yassine Brahimi under the supervision of Dr Sara Daas.','Tatwar est une plateforme d’apprentissage du Lean Startup de l’université Badji Mokhtar (UBMA), sous l’égide du Centre d’intelligence artificielle. Réalisée par Yassine Brahimi sous la supervision de la Dre Sara Daas.','تطور منصة لتعليم منهجية الشركة الناشئة المرنة، صادرة عن جامعة باجي مختار (عنابة) تحت مظلة مركز الذكاء الاصطناعي، من إنجاز ياسين براهيمي وبإشراف الدكتورة سارة دعاس.')));r.append(x);}];
  const c=CH[i], v=(k,o)=>r=>VIEWS[k]({...c,...o},i,r);
  return [v('story'),...c.explain.map(b=>v('explain',{explain:[b]})),v('example'),
    ...(c.build?[r=>BUILD(c,i,r)]:[v('test'),...c.ex.map((e,j)=>v('ex',{ex:[{...e,j}]}))]),v('qcm'),...(c.calc?[v('calc')]:[]),...(i===CH.length-1?[r=>{const x=card();x.classList.add('cover');x.innerHTML=MARK('big')+`<h1>${L('Thank you','Merci','شكرًا لكم')}</h1><p>${L('Start small, test with real customers, and keep learning.','Commencez petit, testez avec de vrais clients et continuez à apprendre.','ابدأ صغيرًا، واختبر مع زبائن حقيقيين، وواصل التعلّم.')}</p><div class="logos"><img src="ubma.png" alt="UBMA"><img src="ai.png" alt="House of AI"></div><p><a href="#c0-0">${L('Back to the start','Retour au début','العودة إلى البداية')}</a></p>`;r.append(x);}]:[])];
}
let go=()=>{}, move=()=>{}, refit=()=>{};
function render(){
  clearInterval(timer); LANG=[2,3,4].includes(state.lang)?state.lang:4;
  const h=document.documentElement; h.dir=LANG===4?'rtl':'ltr'; h.lang=LANG===2?'en':LANG===3?'fr':'ar'; $('#lang').value=LANG;
  const m=location.hash.match(/^#c(\d)(?:-(\d+))?/), i=Math.min(CH.length,m?+m[1]:0)-1, list=slides(i), n=Math.min(list.length-1,+(m&&m[2])||0);
  const main=$('#main'), nav=$('#nav'); main.innerHTML=''; nav.innerHTML='';
  [null,...CH].forEach((c,j)=>{const a=el('a',j-1===i?'on':'',c?`${c.icon} ${j}`:'🏠');a.href='#c'+j+'-0';a.title=c?tx(c.title):tx(UI.home);nav.append(a);});
  const stage=el('div','slide'); main.append(stage); list[n](stage);
  if(stage.children.length===2&&i>=0&&(CH[i].calc&&n===list.length-1))stage.classList.add('two');
  const fit=()=>{if(!stage.isConnected)return; const z=Math.min(1,main.clientHeight/stage.offsetHeight); stage.style.transform=`scale(${z})`;};
  refit=fit; if(window.ResizeObserver){const o=new ResizeObserver(fit);o.observe(stage);o.observe(main);} fit();
  move=d=>{if(!stage.step||!stage.step(d))go(d);};
  go=d=>{let c=i+1,k=n+d; if(k>=list.length){if(c===CH.length)return;c++;k=0;} else if(k<0){if(!c)return;c--;k=slides(c-1).length-1;} location.hash=`#c${c}-${k}`;};
  const bar=$('#bar'); bar.innerHTML=''; const nextCh=n===list.length-1&&i<CH.length-1&&!stage.step;
  bar.append(btn(tx(UI.prev),()=>move(-1)),el('span','',`${i<0?tx(UI.home):tx(UI.chap)+' '+(i+1)} · ${n+1}/${list.length}`),btn(nextCh?`${tx(UI.chap)} ${i+2}`:tx(UI.next),()=>move(1),'pri'));
  $('#about').textContent=L('About Tatwar','À propos de Tatwar','حول تطور');
}
$('#lang').onchange=e=>{state.lang=+e.target.value;save();render();};
const theme=t=>{document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'☀️':'🌙';};
theme(state.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{state.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';save();theme(state.theme);};
$('#brand').innerHTML=MARK()+'<b>Tatwar - تطور</b>';
addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea'))return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d)move(LANG===4?-d:d);});
addEventListener('hashchange',()=>{render();scrollTo(0,0);});
render();
