window.CH=[];
const TERMS={mvp:['MVP','MVP'],bml:['Build-Measure-Learn','Construire-Mesurer-Apprendre'],build:['Build','Construire'],measure:['Measure','Mesurer'],learn:['Learn','Apprendre'],
hyp:['hypothesis','hypothèse'],client:['customer','client'],pivot:['pivot','pivot'],persevere:['persevere','persévérer'],fb:['feedback','retour client'],canvas:['Lean Canvas','Lean Canvas'],
problem:['problem','problème'],solution:['solution','solution'],metrics:['metrics','indicateurs'],vanity:['vanity metrics','indicateurs de vanité'],actionable:['actionable metrics','indicateurs actionnables'],
churn:['churn','taux d’attrition'],conv:['conversion rate','taux de conversion'],waste:['waste','gaspillage'],vl:['validated learning','apprentissage validé'],be:['break-even','seuil de rentabilité'],
seg:['customer segment','segment client'],uvp:['Unique Value Proposition','proposition de valeur unique'],runway:['runway','autonomie de trésorerie'],burn:['burn rate','burn rate'],
interview:['interview','entretien'],market:['market','marché'],product:['product','produit'],startup:['startup','startup'],revenue:['revenue','chiffre d’affaires'],cost:['cost','coût'],
margin:['margin','marge'],fixed:['fixed costs','charges fixes'],early:['early adopters','clients précurseurs'],growth:['growth','croissance']};
let LANG=4;
function tx(s){ if(typeof s==='string')return s;
  if(LANG<2) return s[0].replace(/\{(\w+)\}/g,(m,k)=>TERMS[k]?'<bdi class="term">'+TERMS[k][LANG]+'</bdi>':m);
  return s[LANG-1]; }
