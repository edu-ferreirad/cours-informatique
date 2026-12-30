// métier du jour mis en avant, téléphone (messages, carte, photos, radio, garage, ville, notes)
(()=>{
const metierDuJour=()=>{const m=METIERS[(Math.floor(Date.parse(jour())/864e5)*7)%METIERS.length];return{m,nom:m[0]+' ('+m[1]+')'}};
function voter(v){const {nom}=metierDuJour();S.gouts=S.gouts||{};S.gouts[nom]=v;if(!S.done[jour()+'metier']){S.done[jour()+'metier']=1;S.xp+=2}save();carte();alaune()}
const boutons=()=>{const v=(S.gouts||{})[metierDuJour().nom],d=el('div','');[['👍 J’aime',true],['👎 Pas pour moi',false]].forEach(([t,x])=>d.append(el('button',(v===x?'✅ ':'')+t,()=>voter(x))));return d};
const une=el('section','');une.className='une';$('defi').before(une);
function alaune(){const {m,nom}=metierDuJour(),fait=S.done[jour()+'metier'];
 une.replaceChildren(el('small',(fait?'✅ ':'🔔 ')+'Défi métier du jour'),el('h2',POLES[m[2]][0]+' '+nom),el('p','Ce métier consiste à '+m[3]+'.'),boutons(),el('button','Voir la fiche complète',()=>ouvrir2(ficheMetier(m))))}
let ecran=null;const rangement_=el('div','');rangement_.hidden=true;document.body.append(rangement_);
const notes=['idee','pa'].map(i=>$(i).closest('section')),rappels=document.querySelector('[onclick="ajouterAgenda(true)"]').closest('section');
[...notes,rappels].forEach(s=>{s.querySelectorAll('[id]').forEach(x=>CACHE_ID[x.id]=x);rangement_.append(s)});
function fermer(){if(!ecran)return;[...notes,rappels].forEach(s=>rangement_.append(s));ecran.remove();ecran=null}
function ouvrir2(...c){fermer();ecran=el('div','');ecran.className='tphone';ecran.append(el('button','✖ Fermer',fermer),...c,el('button','🏠 Applications',accueil));document.body.append(ecran)}
const liste=(t,l)=>[el('h3',t),...(l.length?l.map(x=>el('p','• '+x)):[el('p','Pas encore.')])];
const V=[[0,'🚶','À pied'],[100,'🛹','Skate'],[300,'🚲','Vélo'],[700,'🛵','Scooter'],[1500,'🏎️','Bolide']];
const APPS={
'💬 Messages':()=>[el('h2','Messages'),...(S.messages||[]).slice(-7).reverse().map(x=>el('p',x.j.split('-').reverse().join('.')+' : '+x.t))],
'🗺️ Carte':null,
'📸 Photos':()=>[el('h2','Mon album'),...liste('Métiers aimés',Object.keys(S.gouts||{}).filter(k=>S.gouts[k])),...liste('Quartiers illuminés',Q.filter(q=>(S.visites||{})[q[0]]).map(q=>q[1])),el('button','Imprimer mon album',()=>{fermer();album()})],
'📻 Radio':()=>{const {nom}=metierDuJour();return[el('h2','📻 Radio GVA'),el('p','Flash info ! Quiz du jour : '+disciplineQuiz(jour())+'. Jeu : '+NOMS_JEUX[planJour(jour()).type]+'.'),el('p','Métier à la une : '+nom+'.'),el('p','À venir : '+($('frise').querySelector('p')||{textContent:''}).textContent)]},
'🛵 Garage':()=>[el('h2','Mon garage'),...V.map(([p,i,n])=>S.xp>=p?el('button',(S.vehicule===i?'✓ ':'')+i+' '+n,()=>{S.vehicule=i;save();rouler();ouvrir2(...APPS['🛵 Garage']())}):el('p','🔒 '+n+' à '+p+' points'))],
'🏙️ Ma ville':()=>{const n=Math.min(40,Math.floor(S.xp/60)),v=el('div',Array.from({length:n},(_,i)=>['🏠','🌳','🏢','🏫','⛲','🏥','🎡','🗼'][i%8]).join(' ')||'🚧');v.className='ville';return[el('h2','Ma ville à reconstruire'),v,el('p',n+' construction(s). Une nouvelle tous les 60 points.')]},
'👥 Contacts':()=>[el('h2','Contacts'),...[[0,'Kira, ta guide'],[200,'Coach Sam'],[600,'Mamie Rose'],[1200,'M. Dubois, patron'],[2500,'Irène, la meunière']].map(([p,n])=>el('p',S.xp>=p?'✅ '+n:'🔒 Contact à '+p+' points'))],
'📝 Notes':()=>[el('h2','Mes idées'),...notes],
'⏰ Rappels':()=>[rappels]};
function accueil(){const g=el('div','');g.className='apps';Object.keys(APPS).forEach(n=>g.append(el('button',n,()=>{if(!APPS[n]){fermer();$('map').scrollIntoView({behavior:'smooth'})}else ouvrir2(...APPS[n]())})));ouvrir2(el('h2','📱 Mon téléphone'),g)}
const bt=el('button','📱',accueil);bt.className='btel';bt.setAttribute('aria-label','Ouvrir mon téléphone');document.body.append(bt);
// le véhicule part de Genève et roule jusqu’à la mission du jour
function rouler(){const map=$('map'),o=map.querySelector('.vehicule');if(o)o.remove();const e=el('span',S.vehicule||'🚶');e.className='vehicule';e.style.left='51.7%';e.style.top='26.7%';map.append(e);setTimeout(()=>{const [x,y]=LIEUX[duJour()];e.style.left=x+'%';e.style.top=(+y+6)+'%'},80)}
new MutationObserver(()=>{if(!$('map').querySelector('.vehicule'))rouler()}).observe($('map'),{childList:true});
alaune();rouler();
})();
// Pizzeria des fractions : préparer la commande en touchant les parts
function pizza(z,id){const n=niveau();let i=0,ok=0;const b=el('div','');z.append(el('h2','🍕 Pizzeria des fractions'),b);
 (function suite(){if(i===5){b.remove();stat(NOM(id),ok,5);return fin(z,id,ok*4,ok+' commandes justes sur 5.')}
  const d=[4,6,8,12][Math.floor(Math.random()*(n+1))],a=1+Math.floor(Math.random()*(d/2)),c=n>1?1+Math.floor(Math.random()*(d/2)):0,but=a+c;let mises=0;
  const p=el('div','');p.className='pizza';const msg=el('p','');
  for(let k=0;k<d;k++){const s=el('button','',()=>{s.classList.toggle('mise');mises=p.querySelectorAll('.mise').length});s.style.setProperty('--a',(360/d*k)+'deg');s.textContent=k+1;p.append(s)}
  b.replaceChildren(el('p','Commande '+(i+1)+'/5 : garnis '+a+'/'+d+(c?' + '+c+'/'+d:'')+' de la pizza.'),p,el('button','🛵 Livrer',()=>{if(mises===but){ok++;i++;suite()}else{msg.textContent='Le client attendait '+but+' parts sur '+d+'.';b.lastChild.replaceWith(el('button','Commande suivante',()=>{i++;suite()}))}}),msg,el('span',''))
  ;b.lastChild.replaceWith(el('span',''))})()}
