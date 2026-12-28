// appel de mission plein écran, cloche des messages, barre de jeu, et deux nouveaux jeux
(()=>{
const vibre=()=>{try{navigator.vibrate&&navigator.vibrate([300,150,300,150,500])}catch(e){}};
const hud=el('div','');hud.className='hud';const etoiles=el('span',''),pts=el('b',''),cloche=el('button','🔔');cloche.setAttribute('aria-label','Mes messages');hud.append(etoiles,pts,cloche);document.body.prepend(hud);
const maj=()=>{const n=[0,200,600,1200,2500].filter(s=>S.xp>=s).length;etoiles.textContent='★'.repeat(n)+'☆'.repeat(5-n);pts.textContent=S.xp+' pts';cloche.textContent='🔔'+((S.messages||[]).some(m=>!m.lu)?' •':'')};
const plein=()=>{const d=el('div','');d.className='appel';document.body.append(d);return d};
cloche.onclick=()=>{const d=plein();(S.messages||[]).forEach(m=>m.lu=true);save();maj();d.append(el('h2','🔔 Mes messages'),...(S.messages||[]).slice(-7).reverse().map(m=>el('p',m.j.split('-').reverse().join('.')+' : '+m.t)),el('button','Fermer',()=>d.remove()))};
function appel(){const j=jour();S.messages=S.messages||[];if(!S.cl||!S.ps||S.messages.some(m=>m.j===j))return;
 const p=planJour(j),ville=Q.find(q=>q[0]===p.id),mission=[...$('obj').querySelectorAll('p')].map(x=>x.textContent).join(' ');
 const texte='Quiz : '+disciplineQuiz(j)+'. Jeu : '+NOMS_JEUX[p.type]+' à '+ville[1]+'. '+mission;
 const d=plein(),tel=el('div','📞');tel.className='sonne';
 const stage_=['prepa','cv','journal','choix'].includes(phase()[0]),jj=new Date(j+'T12:00').getDay();
 const qui=stage_&&jj%2?'M. Dubois, patron':['Coach Sam','Kira','Mamie Rose','Kira','Coach Sam','Kira','Mamie Rose'][jj];d.append(tel,el('h1',qui),el('p','Appel entrant…'),el('button','✅ Décrocher',()=>{vibre();d.replaceChildren(el('h2','Nouvelle mission'),el('p',texte),el('button','🚀 C’est parti',()=>{S.messages.push({j,t:texte,lu:true});S.messages=S.messages.slice(-30);save();maj();d.remove();$('map').scrollIntoView({behavior:'smooth'})}))}),
  el('button','Plus tard',()=>{S.messages.push({j,t:texte,lu:false});save();maj();d.remove()}));vibre()}
maj();setInterval(maj,800);setTimeout(appel,500);
})();
// mini-golf : estimer l’angle du tir ; la marge se resserre pendant l’année
function golf(z,id){const tol=[12,8,5][niveau()-1];let coup=0,ok=0,cible;const c=el('canvas',''),champ=el('input',''),msg=el('p','');c.width=320;c.height=220;c.className='golf';champ.type='number';champ.min=0;champ.max=180;champ.placeholder='Angle en degrés';champ.setAttribute('aria-label','Angle en degrés');
 const x=a=>160+170*Math.cos(a*Math.PI/180),y=a=>200-170*Math.sin(a*Math.PI/180);
 function dessine(tir){const g=c.getContext('2d');g.fillStyle='#14532d';g.fillRect(0,0,320,220);g.strokeStyle='#ffffff88';g.beginPath();g.moveTo(0,200);g.lineTo(320,200);g.stroke();g.fillStyle='#000';g.beginPath();g.arc(x(cible),y(cible),9,0,7);g.fill();g.font='18px sans-serif';g.fillText('⛳',x(cible)-6,y(cible)-10);
  if(tir!==undefined){g.strokeStyle='#ffd43b';g.beginPath();g.moveTo(160,200);g.lineTo(x(tir),y(tir));g.stroke()}g.fillStyle='#fff';g.beginPath();g.arc(160,200,7,0,7);g.fill()}
 const nouveau=()=>{cible=10+Math.floor(Math.random()*33)*5;champ.value='';dessine()};
 const b=el('button','🏌️ Tirer',()=>{if(champ.value==='')return;const a=+champ.value;dessine(a);const bien=Math.abs(a-cible)<=tol;if(bien)ok++;msg.textContent=(bien?'Dans le trou ! ':'Raté. ')+'Le trou était à '+cible+'°.';
  if(++coup===5){b.remove();champ.remove();stat(NOM(id),ok,5);fin(z,id,ok*4,ok+' trous sur 5.')}else setTimeout(nouveau,1400)});
 z.append(el('h2','⛳ Mini-golf des angles'),el('p','0° à droite, 90° en haut, 180° à gauche. Marge : '+tol+'°.'),c,champ,b,msg);nouveau()}
// course en taxi : choisir la bonne destination avant la fin du chrono
function taxi(z,id,d){const mots=mix(motsDe(d)),n=Math.min(6,mots.length);let i=0,ok=0,t=null;const route=el('h2',''),b=el('div','');z.append(el('h2','🚕 Course en taxi'),route,b);
 (function suite(){clearTimeout(t);if(!b.isConnected&&i)return;if(i===n){b.remove();stat(d,ok,n);return fin(z,id,ok*3,ok+' clients livrés sur '+n+'.')}
  const [mot,def]=mots[i++],barre=el('div','');barre.className='chrono';route.textContent='·'.repeat(ok)+'🚕'+'·'.repeat(n-ok)+'🏁';
  b.replaceChildren(el('p','Le client dit : « '+def+' »'),barre,...mix([mot,...mix(mots.map(m=>m[0]).filter(m=>m!==mot)).slice(0,2)]).map(c=>el('button','📍 '+c,()=>{if(c===mot)ok++;suite()})));t=setTimeout(suite,12000)})()}
