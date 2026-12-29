// Planning de la semaine : 7 jeux différents, 7 pays différents, 7 disciplines de quiz différentes
const NOMS_JEUX={memory:'Memory',tram:'Pendu du tram',biffer:'Mots à biffer',gratte:'Gratte et dévoile',croises:'Mots croisés',coffre:'Coffre-fort',enquete:'Enquête',tri:'Tri express',ordre:'Remets dans l’ordre',casse:'Casse-code',rythme:'Studio rythme',golf:'Mini-golf des angles',taxi:'Course en taxi',meteores:'Pluie de météores',roulette:'Roue des lettres',relier:'Relie les paires',pizza:'Pizzeria des fractions'};
const hasardDe=g=>{let a=g*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}};
const brasser=(l,r)=>l.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const numSemaine=d=>Math.floor((Math.floor(Date.parse(d)/864e5)+3)/7), rangJour=d=>(Math.floor(Date.parse(d)/864e5)+3)%7;
function permet(type,[id,d]){return type==='memory'?!!PAIRES[id]:type==='tri'?!!TRI[id]:type==='ordre'?!!ORDRE[id]:type==='casse'||type==='golf'||type==='pizza'?id==='maths':type==='rythme'?id==='musique':type==='enquete'?!!BANQUE[S.lv][d]:motsDe(d).length>5}
const PLANS={};
function semaineJeux(w){const k=S.lv+w;if(PLANS[k])return PLANS[k];
 const r=hasardDe(w*31+ +S.lv),pays=QUART.filter(q=>q[3].includes(S.lv)).map(q=>[q[0],q[1]]),pris=new Set(),plan=[];
 for(const type of brasser(Object.keys(NOMS_JEUX),r)){if(plan.length===7)break;const c=brasser(pays.filter(p=>!pris.has(p[0])&&permet(type,p)),r)[0];if(c){pris.add(c[0]);plan.push({type,id:c[0]})}}
 return PLANS[k]=plan}
// le lundi ne reprend pas le jeu du dimanche précédent
function planJour(d){const w=numSemaine(d),p=[...semaineJeux(w)],av=semaineJeux(w-1)[6];if(p[0].type===av.type)[p[0],p[1]]=[p[1],p[0]];return p[rangJour(d)]}
function disciplineQuiz(d){const liste=[...new Set(['Mathématiques','Français','Allemand','Anglais',...Object.keys(BANQUE[S.lv]),...Object.keys(SUPP[S.lv])])];
 const de=w=>brasser(liste,hasardDe(w*97+ +S.lv)).slice(0,7),w=numSemaine(d),p=de(w);if(p[0]===de(w-1)[6])[p[0],p[1]]=[p[1],p[0]];return p[rangJour(d)]}
// réserve de questions d’une discipline, du début vers la fin de l’année
function reserve(d,sem){const b=BANQUE[S.lv][d],sup=[...(SUPP[S.lv][d]||(DICO[d]||'').split(';').filter(Boolean).map(x=>x.split('|'))),...((LEXIQUE[S.lv]||{})[d]||[])],part=Math.min(1,.35+.65*sem/38),l=[];
 const coupe=a=>a.slice(0,Math.max(8,Math.ceil(a.length*part))),choix=sem<13?2:3;
 const avec=(q,bon,autres,why)=>l.push([q,[bon,...brasser([...new Set(autres.filter(x=>x!==bon))],Math.random).slice(0,choix)],why]);
 if(b)coupe(indices(b)).forEach(([t,p])=>avec(p,t,b.map(x=>x[0]),(b.find(x=>x[0]===t)||[])[2]||''));
 coupe(sup).forEach(([m,i])=>{avec('Quel mot correspond ? '+i,m,sup.map(x=>x[0]),m+' : '+i);avec('Que signifie « '+m+' » ?',i,sup.map(x=>x[1]),m+' : '+i)});return l}
