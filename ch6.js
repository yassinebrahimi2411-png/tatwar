(()=>{const t=(en,fr,ar)=>['',en,fr,ar];
const F=[['🎭','Role','Rôle','الدور','You are a market research expert.','Tu es un expert en études de marché.','أنت خبير في دراسات السوق.'],
['🗺️','Context','Contexte','السياق','We deliver home-cooked lunches to students in Annaba.','Nous livrons des repas maison aux étudiants d’Annaba.','نوصل وجبات منزلية إلى طلبة عنابة.'],
['🎯','Task','Tâche','المهمة','Write 8 interview questions about past behavior.','Rédige 8 questions d’entretien sur les comportements passés.','اكتب 8 أسئلة مقابلة حول السلوك السابق.'],
['📏','Constraints','Contraintes','القيود','No leading questions; do not mention our solution.','Aucune question orientée ; ne cite pas notre solution.','دون أسئلة موجِّهة ودون ذكر حلّنا.'],
['🧾','Output format','Format de sortie','شكل المخرجات','A table: question and what it tests.','Un tableau : question et ce qu’elle teste.','جدول: السؤال وما الذي يختبره.']];
const Q=(q,a,b,c,why)=>({q,o:[a,b,c],why});
const S=(h,p,nodes)=>({h,p,v:{type:'flow',nodes}});
const N=(ic,name,en,fr,ar)=>[ic,Array.isArray(name)?t(...name):t(name,name,name),t(en,fr,ar)];
CH.push({icon:'🤖',build:true,
title:t('Using AI in startups: building a prompt','L’IA dans les startups : construire un prompt','استعمال الذكاء الاصطناعي في الشركات الناشئة: بناء الأمر النصي'),
story:[
['bg:hub;sara 0 1.6;icon 2 0 🤖','🤖',t('Where can AI help?','Où l’IA aide-t-elle ?','أين يساعدنا الذكاء الاصطناعي؟'),t('AI is an assistant: it speeds up work, but you decide and verify.','L’IA est un assistant : elle accélère, mais vous décidez et vérifiez.','الذكاء الاصطناعي مساعد يسرّع العمل، لكن القرار والتحقق مسؤوليتك.')],
['bg:library;sara -1 1.4;board 1.5 0','🔍',t('Problem: too much to read','Problème : trop à lire','المشكلة: معلومات كثيرة'),t('Research: summarise sources, compare competitors, prepare interview questions.','Recherche : résumer des sources, comparer les concurrents, préparer des entretiens.','البحث: تلخيص المصادر، ومقارنة المنافسين، وإعداد أسئلة المقابلات.')],
['bg:incubator;sara -1.2 1.4;laptop 1 1.2','🛠️',t('Problem: a slow prototype','Problème : prototype lent','المشكلة: بطء النموذج الأولي'),t('Building: draft screens, write and debug code, test ideas quickly.','Construction : maquettes, code et débogage, tests rapides.','البناء: تصميم الواجهات، وكتابة الشيفرة وتصحيحها، واختبار الأفكار بسرعة.')],
['bg:sign;sara -1.4 1.4;phone 1.4 1','📣',t('Problem: reaching customers','Problème : atteindre les clients','المشكلة: الوصول إلى الزبائن'),t('Marketing: write ads in several languages and answer frequent questions.','Marketing : annonces multilingues et réponses aux questions fréquentes.','التسويق: كتابة إعلانات بعدة لغات والإجابة عن الأسئلة المتكررة.')],
['bg:rectorat;sara -1.4 1.4;bars 1.5 .5 1,3,5','📊',t('Problem: numbers and admin','Problème : chiffres et gestion','المشكلة: الأرقام والإدارة'),t('Management: analyse sales, forecast costs and draft documents.','Gestion : analyser les ventes, prévoir les coûts, rédiger des documents.','التسيير: تحليل المبيعات، وتوقّع التكاليف، وصياغة الوثائق.')],
['bg:hub;sara 0 1.6;icon -2.2 0 🩺;icon 0 -1.5 🌾;icon 2.2 0 🏭','🌍',t('Fields that need you','Des domaines à servir','مجالات تنتظر حلولكم'),t('Health, agriculture, education, industry and commerce all have problems AI can help with.','Santé, agriculture, éducation, industrie et commerce : l’IA peut y aider.','في الصحة والفلاحة والتعليم والصناعة والتجارة مشكلات يمكن للذكاء الاصطناعي أن يساعد في حلها.')]
].map(([o,icon,say,cap])=>({o,icon,say:[['sara',say]],cap})),
explain:[
S(t('Tools: research and writing','Outils : recherche et rédaction','أدوات البحث والكتابة'),t('Examples only. Check prices and availability, and verify every answer.','Simples exemples. Vérifiez les prix, la disponibilité et chaque réponse.','هذه أمثلة فقط. تحقق من الأسعار والتوفر ومن صحة كل إجابة.'),[
N('💬','ChatGPT, Claude, Gemini','Brainstorming, drafting, translation','Idées, rédaction, traduction','توليد الأفكار والتحرير والترجمة'),
N('🔎','Perplexity','Search with links to check','Recherche avec liens à vérifier','بحث مع روابط للتحقق'),
N('📚','NotebookLM','Questions about your own documents','Questions sur vos documents','أسئلة حول وثائقك')]),
S(t('Tools: design, code and hardware','Outils : design, code et matériel','أدوات التصميم والبرمجة والعتاد'),t('Pick the tool after you know the problem.','Choisissez l’outil après avoir compris le problème.','اختر الأداة بعد فهم المشكلة.'),[
N('🎨','Canva, Figma','Posters and app mockups','Affiches et maquettes','الملصقات ونماذج التطبيقات'),
N('💻','GitHub Copilot, Claude Code','Writing and debugging code','Écrire et déboguer du code','كتابة الشيفرة وتصحيحها'),
N('🔁','n8n, Make','Automating repeated tasks','Automatiser les tâches répétitives','أتمتة المهام المتكررة'),
N('📟','Edge Impulse','AI models on sensors and microcontrollers','Modèles sur capteurs et microcontrôleurs','نماذج على الحساسات والمتحكمات')]),
S(t('When to use it','Quand l’utiliser','متى أستعمله؟'),t('At every stage, AI prepares and reality decides.','À chaque étape, l’IA prépare et le terrain tranche.','في كل مرحلة يحضّر الذكاء الاصطناعي ويحسم الواقع.'),[
N('💡',['Idea','Idée','الفكرة'],'List assumptions','Lister les hypothèses','سرد الفرضيات'),
N('🎤',['Validation','Validation','التحقق'],'Questions, then note analysis','Questions puis analyse des notes','الأسئلة ثم تحليل الملاحظات'),
N('🔨',['MVP','MVP','المنتج الأولي'],'Mockups and code','Maquettes et code','النماذج والشيفرة'),
N('🚀',['Launch and growth','Lancement et croissance','الإطلاق والنمو'],'Ads, support, sales analysis','Publicité, support, ventes','الإعلانات والدعم وتحليل المبيعات')]),
S(t('Where: fields and applications','Où : domaines et applications','أين: المجالات والتطبيقات'),t('Start from a real local problem.','Partez d’un vrai problème local.','انطلق من مشكلة محلية حقيقية.'),[
N('🩺',['Health','Santé','الصحة'],'Posture and activity tracking, appointment reminders','Suivi de posture et d’activité, rappels','متابعة الوضعية والنشاط والتذكير بالمواعيد'),
N('🌾',['Agriculture','Agriculture','الفلاحة'],'Plant disease photos, smart irrigation','Maladies des plantes, irrigation','كشف أمراض النبات بالصور والسقي الذكي'),
N('🎓',['Education','Éducation','التعليم'],'Tutoring and exercises','Tutorat et exercices','المرافقة والتمارين'),
N('🏭',['Industry','Industrie','الصناعة'],'Predicting machine faults','Prévoir les pannes','التنبؤ بأعطال الآلات'),
N('🛒',['Commerce','Commerce','التجارة'],'Demand forecasting, customer replies','Prévision de la demande, réponses','توقع الطلب والرد على الزبائن')]),
S(t('How: five steps','Comment : cinq étapes','كيف أستعمله؟ خمس خطوات'),t('Work in small loops, like Build-Measure-Learn.','Travaillez en petites boucles.','اعمل في دورات صغيرة مثل: ابنِ، قِس، تعلّم.'),[
N('1️⃣',['Define','Définir','حدّد'],'One clear task','Une tâche claire','مهمة واحدة واضحة'),
N('2️⃣',['Prompt','Rédiger','اكتب الأمر'],'Role, context, task, limits, format','Rôle, contexte, tâche, limites, format','الدور والسياق والمهمة والقيود والشكل'),
N('3️⃣',['Check','Vérifier','تحقق'],'Facts, numbers and sources','Faits, chiffres et sources','الحقائق والأرقام والمصادر'),
N('4️⃣',['Refine','Affiner','حسّن'],'Add context and ask again','Ajouter du contexte','أضف سياقًا وأعد السؤال'),
N('5️⃣',['Test','Tester','اختبر'],'Try it with real customers','Avec de vrais clients','مع زبائن حقيقيين')]),
S(t('When not to rely on it','Quand ne pas s’y fier','متى لا أعتمد عليه؟'),t('You remain responsible for the result.','Vous restez responsable du résultat.','تبقى المسؤولية عن النتيجة عليك.'),[
N('🩻',['Medical advice','Avis médical','الرأي الطبي'],'Needs a qualified professional','Exige un professionnel','يتطلب مختصًا مؤهلًا'),
N('⚖️',['Legal and tax','Droit et impôts','القانون والضرائب'],'Check official texts','Vérifier les textes officiels','راجع النصوص الرسمية'),
N('🔒',['Private data','Données privées','البيانات الخاصة'],'Do not paste it into public tools','Ne pas la coller dans un outil public','لا تلصقها في أداة عامة')]),
{h:t('The five parts of a prompt','Les cinq parties d’un prompt','الأجزاء الخمسة للأمر النصي'),p:t('Use these parts in the exercise.','Utilisez-les dans l’exercice.','استعمل هذه الأجزاء في التمرين.'),v:{type:'flow',nodes:F.map(f=>[f[0],t(f[1],f[2],f[3]),t(f[4],f[5],f[6])])}}],
example:{q:t('From a weak prompt to a strong one','D’un prompt faible à un prompt solide','من أمر ضعيف إلى أمر قوي'),steps:[{t:t('Weak','Faible','ضعيف'),d:t('“Help my startup.”','« Aide ma startup. »','«ساعد شركتي».')},...F.map(f=>({t:t(f[1],f[2],f[3]),d:t(f[4],f[5],f[6])}))]},
F,qcm:[
Q(t('Which prompt is best?','Quel est le meilleur prompt ?','أي أمر هو الأفضل؟'),t('5 ad texts for Annaba students, 20 words each','5 publicités pour les étudiants d’Annaba, 20 mots chacune','5 إعلانات لطلبة عنابة، 20 كلمة لكل منها'),t('Make ads','Fais des pubs','اصنع إعلانات'),t('Be creative','Sois créatif','كن مبدعًا'),t('It states audience, number and length.','Il précise le public, le nombre et la longueur.','لأنه يحدد الجمهور والعدد والطول.')),
Q(t('AI says 80% of students will buy. You should…','L’IA dit que 80 % achèteront. Vous…','يقول النموذج إن 80% سيشترون. عليك أن…'),t('test it with real students','testez avec de vrais étudiants','تختبر ذلك مع طلبة حقيقيين'),t('put it in the business plan','l’inscrivez au business plan','تضعه في خطة العمل'),t('start production','lancez la production','تبدأ الإنتاج'),t('It is a guess, not evidence.','C’est une supposition, pas une preuve.','هذا تخمين وليس دليلًا.')),
Q(t('“Answer in a table” is…','« Réponds en tableau » est…','«أجب في جدول» هو…'),t('the output format','le format de sortie','شكل المخرجات'),t('the role','le rôle','الدور'),t('the context','le contexte','السياق'),t('It shapes the answer.','Cela fixe la forme.','لأنه يحدد شكل الإجابة.')),
Q(t('What should you not paste into a public AI tool?','Que ne faut-il pas coller dans une IA publique ?','ما الذي لا ينبغي لصقه في أداة عامة؟'),t('customers’ personal data','les données personnelles des clients','البيانات الشخصية للزبائن'),t('a public slogan','un slogan public','شعارًا عامًا'),t('a general question','une question générale','سؤالًا عامًا'),t('Protect privacy.','Protégez la vie privée.','حفاظًا على الخصوصية.')),
Q(t('The first answer is too general. Next step?','La réponse est trop générale. Ensuite ?','جاءت الإجابة عامة. ما الخطوة التالية؟'),t('add context and refine','ajouter du contexte et affiner','إضافة السياق والتحسين'),t('give up','abandonner','التخلي'),t('repeat the same prompt','répéter le même prompt','تكرار الأمر نفسه'),t('Prompting is iterative.','Le prompting est itératif.','صياغة الأوامر عملية تكرارية.'))]});
const TASKS=[t('Exercise 1: customer interview questions','Exercice 1 : questions d’entretien client','التمرين 1: أسئلة مقابلة الزبون'),t('Exercise 2: list your riskiest hypotheses','Exercice 2 : vos hypothèses les plus risquées','التمرين 2: أخطر الفرضيات لديك'),t('Exercise 3: landing page text for an MVP','Exercice 3 : texte d’une page pour le MVP','التمرين 3: نص صفحة للمنتج الأولي'),t('Exercise 4: analyse interview notes (no names)','Exercice 4 : analyser des notes (sans noms)','التمرين 4: تحليل ملاحظات المقابلات (دون أسماء)')];
window.BUILD=(c,i,root)=>{const x=card(tx(t('Build your prompt','Construisez votre prompt','ابنِ أمرك النصي'))), sel=el('select'), out=el('pre'), msg=el('p');
  TASKS.forEach((k,j)=>sel.add(new Option(tx(k),j))); x.append(sel);
  const boxes=c.F.map(f=>{const l=el('label','',`<b>${f[0]} ${tx(t(f[1],f[2],f[3]))}</b>`), a=el('textarea'); a.rows=2; a.placeholder=tx(t(f[4],f[5],f[6])); a.oninput=()=>upd(); l.append(a); x.append(l); return a;});
  const upd=()=>{out.textContent=[tx(TASKS[+sel.value]),...boxes.map((a,j)=>a.value.trim()&&tx(t(c.F[j][1],c.F[j][2],c.F[j][3]))+': '+a.value.trim()).filter(Boolean)].join('\n'); msg.textContent=boxes.filter(a=>a.value.trim()).length+'/5';}; sel.onchange=upd;
  x.append(msg,out,btn(tx(t('Copy prompt','Copier le prompt','انسخ الأمر')),async()=>{if(boxes.some(a=>!a.value.trim())){msg.textContent=tx(t('Fill all five parts first.','Remplissez les cinq parties.','املأ الأجزاء الخمسة أولًا.'));return;}
    prog(i).ex[sel.value]=1;prog(i).test=1;save();try{await navigator.clipboard.writeText(out.textContent);msg.textContent='✔';}catch(e){msg.textContent=tx(t('Select the text and copy it.','Sélectionnez et copiez le texte.','حدّد النص وانسخه.'));}},'pri')); upd(); root.append(x);};
})();
