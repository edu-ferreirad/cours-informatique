// mot|définition, par discipline (les autres viennent de supp.js)
const DICO={
'Français':'verbe|exprime une action ou un état;sujet|fait l’action;adjectif|qualifie un nom;synonyme|mot de sens proche;antonyme|mot de sens contraire;rime|même son en fin de vers;roman|long récit;poème|texte en vers;accord|adaptation en genre et en nombre;adverbe|modifie un verbe',
'Mathématiques':'angle|formé par deux demi-droites;rayon|du centre au bord du cercle;somme|résultat d’une addition;produit|résultat d’une multiplication;quotient|résultat d’une division;fraction|partie d’un tout;équation|égalité avec une inconnue;triangle|polygone à trois côtés;volume|place occupée par un solide;aire|mesure d’une surface',
'Allemand':'Haus|la maison;Schule|l’école;Freund|l’ami;Wasser|l’eau;Apfel|la pomme;Fenster|la fenêtre;Stadt|la ville;Buch|le livre;Blume|la fleur;Zug|le train',
'Anglais':'house|la maison;school|l’école;friend|l’ami;water|l’eau;apple|la pomme;window|la fenêtre;town|la ville;book|le livre;flower|la fleur;train|le train',
'Informatique':'fichier|contient des données;dossier|range des fichiers;réseau|appareils reliés;serveur|fournit un service;pixel|point d’une image;octet|groupe de huit bits;virus|programme malveillant;boucle|répète des instructions;variable|garde une valeur;clavier|sert à taper',
'Histoire':'siècle|cent ans;empire|territoires sous un empereur;guerre|conflit armé;paix|fin des combats;traité|accord entre États;archive|document conservé;colonie|territoire dominé par un autre pays;monarchie|pouvoir d’un roi;république|État sans roi;escalade|victoire genevoise de 1602',
'Géographie':'fleuve|se jette dans la mer;glacier|masse de glace;canton|membre de la Confédération;climat|temps sur une longue durée;relief|formes du terrain;frontière|limite entre pays;ville|zone densément habitée;érosion|usure du sol;migration|déplacement de population;continent|vaste étendue de terre',
'Biologie':'cellule|unité du vivant;noyau|contient l’ADN;poumon|échange les gaz;sang|transporte l’oxygène;neurone|cellule nerveuse;gène|porte une information héréditaire;muscle|permet le mouvement;espèce|êtres capables de se reproduire entre eux;racine|absorbe l’eau;virus|se multiplie dans une cellule',
'Physique':'force|se mesure en newtons;masse|se mesure en kilogrammes;vitesse|distance par unité de temps;énergie|se mesure en joules;atome|brique de la matière;tension|se mesure en volts;courant|se mesure en ampères;poids|force due à la gravité;lumière|permet de voir;son|vibration qui se propage',
'Médias et images':'source|origine d’une information;titre|annonce un article;rumeur|information non vérifiée;légende|texte sous une image;publicité|cherche à faire acheter;journaliste|vérifie et informe;cadrage|choix de ce qu’on montre;montage|assemblage de plans;reportage|enquête sur le terrain;une|première page d’un journal',
'Musique':'note|son écrit;rythme|organisation des durées;tempo|vitesse du morceau;portée|cinq lignes;mélodie|suite de notes;accord|notes jouées ensemble;silence|pause écrite;refrain|partie qui revient;orchestre|grand groupe de musiciens;gamme|notes dans l’ordre'};
const motsDe=d=>{const s=SUPP[S.lv][d]||SUPP[11][d]||SUPP[10][d];
 return [...(s||(DICO[d]||'').split(';').map(x=>x.split('|'))),...(typeof LEXIQUE!=='undefined'&&(LEXIQUE[S.lv]||{})[d]||[])].map(([m,i])=>[m.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(),i]).filter(x=>/^[A-Z]{3,10}$/.test(x[0]))};
function biffer(z,id,d){const N=10,g=Array(N*N).fill(''),places=[];
 for(const [m,indice] of mix(motsDe(d))){for(let e=0;e<60&&places.length<6;e++){const h=Math.random()<.5,x=Math.floor(Math.random()*(h?N-m.length+1:N)),y=Math.floor(Math.random()*(h?N:N-m.length+1));
  const c=[...m].map((_,i)=>(y+(h?0:i))*N+x+(h?i:0));if(c.every((p,i)=>!g[p]||g[p]===m[i])){c.forEach((p,i)=>g[p]=m[i]);places.push({m,indice,c});break}}}
 let debut=null,n=0;const grille=el('div',''),liste=el('ol','');grille.className='grille';grille.style.gridTemplateColumns=`repeat(${N},1fr)`;
 const cases=g.map((l,p)=>{const b=el('button',l||'ABCDEFGHIJKLMNOPRSTUV'[Math.floor(Math.random()*21)],()=>{if(debut===null){debut=p;b.classList.add('choix');return}
  const i=places.findIndex(w=>!w.ok&&((w.c[0]===debut&&w.c.at(-1)===p)||(w.c[0]===p&&w.c.at(-1)===debut)));cases[debut].classList.remove('choix');debut=null;if(i<0)return;
  const w=places[i];w.ok=true;w.c.forEach(q=>cases[q].classList.add('paire'));liste.children[i].textContent=w.indice+' → '+w.m;
  if(++n===places.length){stat(d,n,n);fin(z,id,n*2,'Tous les mots trouvés.')}});grille.append(b);return b});
 places.forEach(w=>liste.append(el('li',w.indice+' ('+w.m.length+' lettres)')));
 z.append(el('h2','🔤 Mots à biffer'),el('p','Trouve chaque mot, puis touche sa première et sa dernière lettre.'),grille,liste,indice('',()=>{const w=places.find(w=>!w.ok&&!w.aide);if(!w)return'';w.aide=1;cases[w.c[0]].classList.add('choix');return'La case orange est le début de : '+w.indice}))}
function placer(mots){const g={},poses=[];
 const libre=(m,x,y,h)=>{let croise=0;const v=(a,b)=>g[a+','+b];
  if(v(h?x-1:x,h?y:y-1)||v(h?x+m.length:x,h?y:y+m.length))return 0;
  for(let i=0;i<m.length;i++){const a=x+(h?i:0),b=y+(h?0:i);if(v(a,b)){if(v(a,b)!==m[i])return 0;croise++}else if(v(h?a:a-1,h?b-1:b)||v(h?a:a+1,h?b+1:b))return 0}
  return croise};
 const pose=(m,indice,x,y,h)=>{[...m].forEach((l,i)=>g[(x+(h?i:0))+','+(y+(h?0:i))]=l);poses.push({m,indice,x,y,h})};
 for(const [m,indice] of mots){if(poses.length>=6)break;if(!poses.length){pose(m,indice,0,0,true);continue}
  let fait=false;for(const p of poses){for(let i=0;i<p.m.length&&!fait;i++)for(let j=0;j<m.length&&!fait;j++){if(p.m[i]!==m[j])continue;const h=!p.h,x=p.x+(p.h?i:0)-(h?j:0),y=p.y+(p.h?0:i)-(h?0:j);
   const xs=poses.flatMap(q=>[q.x,q.x+(q.h?q.m.length-1:0)]).concat(x,x+(h?m.length-1:0));
   if(Math.max(...xs)-Math.min(...xs)<11&&libre(m,x,y,h)){pose(m,indice,x,y,h);fait=true}}if(fait)break}}
 return{g,poses}}
function croises(z,id,d){let r={poses:[]};for(let e=0;e<12;e++){const t=placer(mix(motsDe(d)));if(t.poses.length>r.poses.length)r=t}
 const k=Object.keys(r.g).map(s=>s.split(',').map(Number)),x0=Math.min(...k.map(c=>c[0])),y0=Math.min(...k.map(c=>c[1])),L=Math.max(...k.map(c=>c[0]))-x0+1,H=Math.max(...k.map(c=>c[1]))-y0+1;
 const grille=el('div',''),champs={},liste=el('div','');grille.className='grille';grille.style.gridTemplateColumns=`repeat(${L},minmax(0,34px))`;
 for(let y=y0;y<y0+H;y++)for(let x=x0;x<x0+L;x++){const c=el('div',''),cle=x+','+y;if(r.g[cle]){const i=el('input','');i.maxLength=1;i.setAttribute('aria-label','lettre');const n=r.poses.findIndex(p=>p.x===x&&p.y===y);if(n>=0)i.placeholder=n+1;champs[cle]=i;c.append(i)}grille.append(c)}
 r.poses.forEach((p,n)=>liste.append(el('p',(n+1)+' '+(p.h?'→':'↓')+' '+p.indice)));
 const msg=el('p','');let essais=0,gagne=false;
 z.append(el('h2','✏️ Mots croisés'),grille,liste,indice('',()=>{const c=Object.keys(champs).find(c=>champs[c].value.toUpperCase()!==r.g[c]);if(!c)return'';champs[c].value=r.g[c];return'Une lettre a été placée.'}),el('button','Vérifier',()=>{if(gagne)return;essais++;let faux=0;for(const c in champs){const ok=champs[c].value.toUpperCase()===r.g[c];champs[c].className=ok?'paire':'faux';if(!ok)faux++}
  if(faux)msg.textContent=faux+' case(s) à corriger.';else{gagne=true;stat(d,r.poses.length,r.poses.length+essais-1);fin(z,id,Math.max(6,18-essais*2),'Grille complète !')}}),msg)}
