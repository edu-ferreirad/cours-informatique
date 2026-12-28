// trois jeux, la chambre du QG et la mini-carte
function meteores(z,id,d){const mots=mix(motsDe(d));let i=0,vies=3,ok=0;const n=Math.min(8,mots.length),ciel=el('div',''),bas=el('div',''),info=el('p','');ciel.className='ciel';z.append(el('h2','☄️ Pluie de météores'),info,ciel,bas);
 (function suite(){if(i===n||!vies){ciel.remove();bas.remove();stat(d,ok,i);return fin(z,id,ok*2,ok+' météores détruits.')}
  const [mot,def]=mots[i++],m=el('div','☄️ '+def);let fini_=false;m.className='meteore';info.textContent='Boucliers : '+'🛡️'.repeat(vies);ciel.replaceChildren(m);
  const rep=juste=>{if(fini_||!ciel.isConnected)return;fini_=true;if(juste)ok++;else vies--;suite()};m.addEventListener('animationend',()=>rep(false));
  bas.replaceChildren(...mix([mot,...mix(mots.map(x=>x[0]).filter(x=>x!==mot)).slice(0,2)]).map(c=>el('button',c,()=>rep(c===mot))))})()}
function roulette(z,id,d){const vus=new Set(),l=mix(motsDe(d)).filter(([m])=>!vus.has(m[0])&&vus.add(m[0])).slice(0,8).sort();let i=0,ok=0;
 const roue=el('div',''),b=el('div','');roue.className='roue';const lettres=l.map(([m])=>{const s=el('span',m[0]);roue.append(s);return s});z.append(el('h2','🎡 Roue des lettres'),roue,b);
 (function suite(){if(i===l.length){b.remove();stat(d,ok,l.length);return fin(z,id,ok*2,ok+' lettres sur '+l.length+'.')}
  const [mot,def]=l[i],champ=el('input','');champ.setAttribute('aria-label','Ta réponse');lettres[i].className='actif';
  const valide=()=>{const juste=champ.value.trim().toUpperCase()===mot;lettres[i].className=juste?'paire':'faux';if(juste)ok++;i++;suite()};
  b.replaceChildren(el('p','Commence par '+mot[0]+' ('+mot.length+' lettres) : '+def),champ,el('button','Valider',valide),el('button','Je passe',()=>{champ.value='';valide()}))})()}
function relier(z,id,d){const l=mix(motsDe(d)).slice(0,5);let choisi=null,ok=0,fautes=0;const g=el('div','');g.className='relier';
 const gauche=mix(l).map(([m])=>{const b=el('button',m,()=>{gauche.forEach(x=>x.classList.remove('choix'));b.classList.add('choix');choisi={m,b}});return b});
 const droite=mix(l).map(([m,def])=>{const b=el('button',def,()=>{if(!choisi)return;if(choisi.m!==m){fautes++;return}[b,choisi.b].forEach(x=>{x.className='paire';x.disabled=true});choisi=null;if(++ok===l.length){stat(d,ok,ok+fautes);fin(z,id,Math.max(4,15-fautes*2),fautes+' erreur(s).')}});return b});
 gauche.forEach((b,i)=>g.append(b,droite[i]));z.append(el('h2','🔗 Relie les paires'),el('p','Touche un mot, puis sa définition.'),g)}
(()=>{
const OBJETS=[[0,'🛏️','Lit'],[50,'🖼️','Affiche'],[150,'💡','Lampe néon'],[300,'🪴','Plante'],[500,'🎮','Console'],[800,'🐈','Chat'],[1200,'🎸','Guitare'],[1800,'🏆','Trophée']];
const chambre=el('section','');
function dessine(){S.deco=S.deco||{};const piece=el('div','');piece.className='piece';OBJETS.forEach(([p,i],n)=>{if(S.xp>=p&&S.deco[n]!==false){const o=el('span',i);o.className='o'+n;piece.append(o)}});
 chambre.replaceChildren(el('h2','🛋️ Ma chambre'),piece,...OBJETS.map(([p,i,nom],n)=>S.xp>=p?el('button',(S.deco[n]===false?'＋ ':'✓ ')+i+' '+nom,()=>{S.deco[n]=S.deco[n]===false;save();dessine()}):el('p','🔒 '+nom+' à '+p+' points')))}
const qg=window.QG;if(qg){qg.prepend(chambre);document.addEventListener('click',e=>{if(e.target.textContent==='🏠 Mon QG')dessine()},true);dessine()}
const gps=el('button','');gps.className='gps';gps.setAttribute('aria-label','Voir la mission sur la carte');const point=el('i','');gps.append(point);document.body.append(gps);
const place=()=>{const [x,y]=LIEUX[duJour()];point.style.left=x+'%';point.style.top=y+'%'};gps.onclick=()=>$('map').scrollIntoView({behavior:'smooth'});place();
})();
