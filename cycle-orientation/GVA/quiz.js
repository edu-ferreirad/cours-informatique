// Un quiz par jour. Même date = mêmes questions, ce qui permet de reproposer celui de la veille.
let R=Math.random;
const graine=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const de=t=>t[Math.floor(R()*t.length)], ent=(a,b)=>a+Math.floor(R()*(b-a+1));
const melange=a=>a.map(x=>[R(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
// maths : 3 paliers en 10e, puis 3 en 11e
const MATHS=[
()=>{const a=ent(-20,20),b=ent(-20,20);return[`${a} + (${b})`,a+b,a-b,-(a+b)-1]},
()=>{const d=de([3,4,5,8]),n=ent(1,d-1),k=ent(2,12);return[`${n}/${d} de ${d*k}`,n*k,k,n*k+d]},
()=>{const a=ent(2,30),x=ent(2,30);return[`x + ${a} = ${x+a}. x vaut`,x,x+2*a,x+1]},
()=>{const a=ent(2,15),n=ent(2,3),b=ent(1,20);return[`${a} puissance ${n}, plus ${b}`,a**n+b,a*n+b,a**n]},
()=>{const a=ent(2,9),x=ent(-9,9),b=ent(1,20);return[`${a}x + ${b} = ${a*x+b}. x vaut`,x,x+1,x-a]},
()=>{const [x,y,z]=de([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=ent(1,8),a=x*k,b=y*k,c=z*k;return ent(0,1)?[`Triangle rectangle de côtés ${a} et ${b}. Hypoténuse`,c,a+b,c+2]:[`Triangle rectangle : hypoténuse ${c}, un côté ${a}. L’autre côté`,b,c-a,b+2]}];
// langues : palier 0 à 5, un temps par palier
const LANG={
'Français':{v:'chanter parler marcher donner aimer jouer trouver regarder écouter danser porter fermer garder sauter montrer raconter dessiner habiter chercher penser demander visiter inviter laver'.split(' '),p:['tu','il','nous','vous','ils'],
 t:['présent','imparfait','futur','conditionnel','subjonctif présent','plus-que-parfait'],
 f:(v,i,t)=>{const r=v.slice(0,-2);return[r+['es','e','ons','ez','ent'][i],r+['ais','ait','ions','iez','aient'][i],v+['as','a','ons','ez','ont'][i],v+['ais','ait','ions','iez','aient'][i],r+['es','e','ions','iez','ent'][i],['avais','avait','avions','aviez','avaient'][i]+' '+r+'é'][t]}},
'Allemand':{v:'machen spielen lernen kaufen wohnen hören kochen fragen sagen leben lachen suchen holen zeigen fühlen bauen weinen lieben malen schicken glauben brauchen packen stellen'.split(' '),p:['ich','du','er','wir','ihr'],
 t:['Präsens','Perfekt','Präteritum','Futur','Konjunktiv (würde)','Plusquamperfekt'],
 f:(v,i,t)=>{const r=v.slice(0,-2),pp='ge'+r+'t';return[r+['e','st','t','en','t'][i],['habe','hast','hat','haben','habt'][i]+' '+pp,r+['te','test','te','ten','tet'][i],['werde','wirst','wird','werden','werdet'][i]+' '+v,['würde','würdest','würde','würden','würdet'][i]+' '+v,['hatte','hattest','hatte','hatten','hattet'][i]+' '+pp][t]}},
'Anglais':{v:'work play walk listen look help open call start clean paint jump cook visit learn need want ask talk enjoy answer follow turn climb'.split(' '),p:['I','you','he','we','they'],
 t:['present simple','past simple','futur (will)','present perfect','conditionnel (would)','past perfect'],
 f:(v,i,t)=>[v+(i===2?'s':''),v+'ed','will '+v,(i===2?'has ':'have ')+v+'ed','would '+v,'had '+v+'ed'][t]}};
// On rejoue l’année depuis la rentrée : une question déjà posée ne ressort plus.
const CACHE={};
const EXM=['Ajouter un négatif revient à soustraire.','Divise par le dénominateur, puis multiplie par le numérateur.','Soustrais le même nombre des deux côtés.','Calcule d’abord la puissance, puis ajoute.','Soustrais le terme seul, puis divise par le nombre devant x.','Pythagore : hypoténuse² = somme des carrés des deux autres côtés.'];
const EXL={'Français':['Présent : radical + e, es, e, ons, ez, ent.','Imparfait : radical + ais, ais, ait, ions, iez, aient.','Futur : infinitif + ai, as, a, ons, ez, ont.','Conditionnel : infinitif + ais, ais, ait, ions, iez, aient.','Subjonctif présent : radical + e, es, e, ions, iez, ent.','Plus-que-parfait : avoir à l’imparfait + participe passé.'],
'Allemand':['Präsens : radical + e, st, t, en, t.','Perfekt : haben au présent + ge…t à la fin.','Präteritum : radical + te, test, te, ten, tet.','Futur : werden + infinitif.','würde + infinitif exprime le conditionnel.','Plusquamperfekt : hatte + ge…t.'],
'Anglais':['Présent simple : ajoute s avec he, she, it.','Prétérit régulier : verbe + ed, à toutes les personnes.','Futur : will + verbe.','Present perfect : have ou has + participe passé.','Conditionnel : would + verbe.','Past perfect : had + participe passé.']};
function questions(date){
 const cible=date;
 if(cible<'2026-08-17')return tirer(cible,new Set());
 const c=CACHE[S.lv]=CACHE[S.lv]||{vu:new Set(),jours:{},x:new Date('2026-08-17T12:00')};
 while(c.x.toLocaleDateString('sv')<=cible){const j=c.x.toLocaleDateString('sv');c.jours[j]=tirer(j,c.vu);c.x.setDate(c.x.getDate()+1)}
 return c.jours[cible];
}
function tirer(date,vu){
 const n=Math.floor(Date.parse(date)/864e5);R=graine(n*31+ +S.lv);
 const disc=['Mathématiques','Français','Allemand','Anglais'].includes(disciplineQuiz(date))?disciplineQuiz(date):'',sem=semaine(new Date(date+'T12:00'));
 const palier=(sem<13?0:sem<27?1:2)+(S.lv==='11'?3:0);
 const cinq=(un)=>{const l=[];for(let e=0;l.length<5&&e<3000;e++){const q=un();if(q&&!vu.has(q[0])){vu.add(q[0]);l.push(q)}}return l};
 if(disc==='Mathématiques'){const voc=(LEXIQUE[S.lv]||{})[disc]||[];let un=0;return{disc,l:cinq(()=>{
  if(!un&&voc.length){un=1;const x=brasser(voc,R).find(y=>!vu.has('Quel mot correspond ? '+y[1]));if(x)return['Quel mot correspond ? '+x[1],[x[0],...brasser(voc.map(y=>y[0]).filter(y=>y!==x[0]),R).slice(0,2)],x[0]+' : '+x[1]]}const [q,r,a,b]=MATHS[palier]();return[q,[...new Set([r,a,b,r+2,r-3])].slice(0,3).map(String),EXM[palier]]})};}
 if(disc){const g=LANG[disc],voc=(LEXIQUE[S.lv]||{})[disc]||[];let deux=0;return{disc,l:cinq(()=>{
  // français : deux questions de vocabulaire des ateliers, puis de la conjugaison
  if(deux<2&&voc.length){const x=brasser(voc,R).find(y=>!vu.has('Quel mot correspond ? '+y[1]));if(x){deux++;return['Quel mot correspond ? '+x[1],[x[0],...brasser(voc.map(y=>y[0]).filter(y=>y!==x[0]),R).slice(0,2)],x[0]+' : '+x[1]]}deux=2}const v=de(g.v),i=ent(0,4),r=g.f(v,i,palier);
  return[`${g.p[i]} + ${v}, ${g.t[palier]}`,[r,...melange([...new Set([0,1,2,3,4,5].map(t=>g.f(v,i,t)).filter(x=>x!==r))]).slice(0,2)],EXL[disc][palier]]})}}
 const d=disciplineQuiz(date),pool=brasser(reserve(d,sem),R),neuves=pool.filter(x=>!vu.has(x[0]));
 const l=neuves.slice(0,5);l.push(...pool.filter(x=>!l.includes(x)).slice(0,5-l.length));l.forEach(x=>vu.add(x[0]));return{disc:d,l};
}
// une énigme par phrase, le titre étant masqué
function indices(t){return t.flatMap(([titre,texte,info])=>(texte+' '+info).split(/(?<=[.!?])\s+/).filter(s=>s.length>30&&!s.startsWith('PER')).map(s=>{titre.split(/[^\p{L}]+/u).filter(m=>m.length>3).forEach(m=>s=s.replace(new RegExp(m,'gi'),'[mot caché]'));return[titre,s]}))}
const veille=()=>{const d=new Date(jour()+'T12:00');d.setDate(d.getDate()-1);return d.toLocaleDateString('sv')};
function quizJour(z,revision){
 const {disc,l}=questions(revision?veille():jour()),key=jour()+(revision?'hier':'biblio');
 z.replaceChildren(el('h2',(revision?'Tu t’en souviens ? ':'Quiz du jour : ')+disc));
 if(S.done[key]){z.append(el('p','Terminé. Reviens demain.'));return}
 S.encours=S.encours||{};let {i=0,ok=0}=S.encours[key]||{};const b=el('div','');z.append(b);
 (function suite(){
  if(i>=5){S.done[key]=1;const g=ok*(revision?1:4);S.xp+=g;delete S.encours[key];save();carte();b.replaceChildren(el('p',ok+' sur 5 : +'+g+' points'));return}
  const [q,rep,why]=l[i];b.replaceChildren(el('p',(i+1)+'/5 : '+q));
  mix(rep).forEach(c=>b.append(el('button',c,()=>{const juste=c===rep[0];if(juste)ok++;if(!revision)stat(disc,juste?1:0,1);i++;S.encours[key]={i,ok};save();
   b.replaceChildren(el('p',juste?'Juste !':'Réponse : '+rep[0]+'. '+(why||'')),el('button','Continuer',suite))})));
 })();
}
