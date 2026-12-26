let malus=0; // points dépensés en indices
function indice(txt,donner){const p=el('p',''),b=el('button','💡 Indice (−3 points)',()=>{const r=donner();if(r){malus+=3;p.textContent=r}});const d=el('div','');d.append(b,p);return d}
const IMAGES=['⛲|jet d’eau','🚃|tram','🦅|aigle','🏔️|montagne','🚀|fusée','🎸|guitare','⚽|ballon','🔬|microscope','🌍|planète','🍫|chocolat'];
// Gratte : chaque bonne réponse dévoile des cases, puis on devine l’image
function gratte(z,id,d){const mots=mix(motsDe(d)).slice(0,6),[img,nom]=IMAGES[Math.floor(Math.random()*IMAGES.length)].split('|');let i=0,ok=0;
 const scene=el('div',''),fond=el('div',img),g=el('div',''),q=el('div','');scene.className='scene';g.className='cache';
 const cases=mix([...Array(12)].map(()=>el('i','')));g.append(...cases);scene.append(fond,g);z.append(el('h2','🪄 Gratte et dévoile'),scene,q);
 const devine=()=>q.replaceChildren(el('p','Qu’est-ce qui se cache ?'),...mix([nom,...mix(IMAGES.map(x=>x.split('|')[1]).filter(x=>x!==nom)).slice(0,2)]).map(c=>el('button',c,()=>{cases.forEach(x=>x.className='vu');stat(d,ok,mots.length);fin(z,id,ok*2+(c===nom?6:0),c===nom?'Bien vu !':'C’était : '+nom+'.')})));
 (function suite(){if(i===mots.length)return devine();const [mot,def]=mots[i];
  q.replaceChildren(el('p',def),...mix([mot,...mix(motsDe(d).map(x=>x[0]).filter(x=>x!==mot)).slice(0,2)]).map(c=>el('button',c,()=>{if(c===mot){cases.slice(ok*2,ok*2+2).forEach(x=>x.className='vu');ok++}i++;suite()})))})()}
// Sauve le tram : retrouver le mot lettre par lettre avant le terminus
function tram(z,id,d){const [mot,def]=mix(motsDe(d))[0],vues=new Set();let vies=6,fini_=false;
 const rail=el('h2',''),m=el('h2',''),clavier=el('div','');clavier.className='clavier';
 const maj=()=>{m.textContent=[...mot].map(l=>vues.has(l)?l:'_').join(' ');rail.textContent='·'.repeat(6-vies)+'🚃'+'·'.repeat(vies)+'🚧';
  if(!fini_&&(vies===0||[...mot].every(l=>vues.has(l)))){fini_=true;clavier.remove();stat(d,vies?1:0,1);fin(z,id,vies*2,vies?'Tram sauvé !':'Le mot était '+mot+'.')}};
 for(const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')clavier.append(el('button',l,e=>{e.target.disabled=true;vues.add(l);if(!mot.includes(l))vies--;maj()}));
 z.append(el('h2','🚃 Sauve le tram'),el('p',def),rail,m,clavier,indice('',()=>{const l=[...mot].find(x=>!vues.has(x));if(l){vues.add(l);maj();return'Une lettre : '+l}}));maj()}
// Coffre-fort : remettre les lettres en ordre pour ouvrir 3 serrures
function coffre(z,id,d){const mots=mix(motsDe(d)).slice(0,3);let i=0;const b=el('div','');z.append(el('h2','🔐 Coffre-fort'),b);
 (function suite(){if(i===3){b.remove();stat(d,3,3);return fin(z,id,15,'🔓 Coffre ouvert !')}const [mot,def]=mots[i],champ=el('input',''),msg=el('p','');champ.setAttribute('aria-label','Ta réponse');let aide=0;
  b.replaceChildren(el('p','Serrure '+(i+1)+'/3 : '+def),el('h2',mix([...mot]).join(' ')),champ,el('button','Ouvrir',()=>{if(champ.value.trim().toUpperCase()===mot){i++;suite()}else msg.textContent='La serrure résiste.'}),msg,indice('',()=>aide<mot.length?'Début : '+mot.slice(0,++aide):''))})()}
