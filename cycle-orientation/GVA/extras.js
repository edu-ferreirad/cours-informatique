// enquête : un mystère par période entre les vacances, 2 indices par semaine réussie (4 jours complets)
const SUSPECTS=['la bibliothécaire','le concierge','le prof de musique','la cheffe de cantine'];
const LIEUX_G=['au Jet d’eau','à la cathédrale Saint-Pierre','au parc des Bastions','à la gare Cornavin'];
const PERIODES=['2026-08-17','2026-10-26','2027-01-11','2027-02-22','2027-04-12'];
const boite=()=>{const d=el('div','');d.id='boite';return d};
const boiteEnquete=boite(),boiteDefi=boite();
const semaineDe=d=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toLocaleDateString('sv')};
function enquetes(){const p=Math.max(0,PERIODES.filter(d=>d<=jour()).length-1),debut=PERIODES[p],coup=p%4,lieu=(p*3+1)%4;
 const jours={};Object.keys(S.done).filter(k=>k.endsWith('biblio')&&k.slice(0,10)>=debut&&S.done[k.slice(0,10)+duJour(k.slice(0,10))]).forEach(k=>{const w=semaineDe(k.slice(0,10));jours[w]=(jours[w]||0)+1});
 const reussies=Object.values(jours).filter(n=>n>=4).length;
 const indices=[0,1,2].flatMap(i=>['Ce n’est pas '+SUSPECTS[(coup+i+1)%4]+'.','Ce n’était pas '+LIEUX_G[(lieu+i+1)%4]+'.']).slice(0,reussies*2);
 const a=el('select',''),b=el('select',''),msg=el('p',''),cle='affaire'+debut;a.setAttribute('aria-label','Suspect');b.setAttribute('aria-label','Lieu');
 a.append(...SUSPECTS.map(x=>el('option',x)));b.append(...LIEUX_G.map(x=>el('option',x)));
 boiteEnquete.replaceChildren(el('h2','🕵️ Enquête à Genève'),el('p','La mascotte de l’école a disparu. Qui l’a cachée, et où ? Chaque semaine avec 4 jours complets donne 2 indices.'),...(indices.length?indices.map(t=>el('p','🔎 '+t)):[el('p','Aucun indice pour l’instant.')]),
 ...(S.done[cle]?[el('p','Accusation envoyée : '+S.done[cle+'r'])]:[a,b,el('button','J’accuse (une seule fois)',()=>{if(!confirm('Une seule accusation par période. Tu confirmes ?'))return;const ok=a.value===SUSPECTS[coup]&&b.value===LIEUX_G[lieu];S.done[cle]=1;S.done[cle+'r']=ok?'bravo, affaire résolue (+10)':'ce n’est pas la bonne réponse';if(ok)S.xp+=10;save();carte();enquetes()}),msg]))}
// boîte à défis réels : un par semaine, confirmé par un adulte
const DEFIS=['Aide à ranger la salle','Remercie quelqu’un qui t’a aidé','Propose ton aide à un camarade','Aide à la maison sans qu’on te le demande','Tiens la porte et salue 5 personnes','Ramasse 5 déchets','Dis quelque chose de gentil à quelqu’un','Prête ton matériel avec le sourire'];
function defisReels(){const w=semaineDe(jour()),t=DEFIS[Math.floor(Date.parse(w)/6048e5)%DEFIS.length],champ=el('input','');champ.placeholder='Initiales de l’adulte qui confirme';champ.setAttribute('aria-label','Initiales de l’adulte');
 boiteDefi.replaceChildren(el('h2','🎁 Boîte à défis'),...(S.done['reel'+w]?[el('p','✅ Défi de la semaine réussi.')]:[el('p',S.ouvert===w?t:'Un défi surprise t’attend cette semaine.'),...(S.ouvert===w?[champ,el('button','Validé (+3)',()=>{const a=champ.value.trim();if(a.length<2||!confirm('Je certifie que c’est vrai. Une fausse déclaration coûte 5 points.'))return;S.carnet=Array.isArray(S.carnet)?S.carnet:[];S.carnet.push([jour(),t,'confirmé par '+a]);S.done['reel'+w]=1;S.xp+=3;save();carte();defisReels()})]:[el('button','🎲 Ouvrir la boîte',()=>{S.ouvert=w;save();defisReels()})])]))}
function album(){const v=S.visites||{},t=S.tampons||{};
 $('pdf').replaceChildren(el('h1','Mon album GVA Missions'),el('p',(S.ps||'')+' · '+(S.cl||'')+' · '+S.xp+' points'),
 el('h2','Quartiers illuminés'),el('p',Q.filter(q=>v[q[0]]).map(q=>q[1]).join(', ')||'Pas encore'),
 el('h2','Tampons du passeport'),el('p',Object.keys(t).filter(k=>t[k]).map(k=>{const [n,i]=k.split('-');return TAMPONS[n][i]}).join(', ')||'Pas encore'),
 el('h2','Métiers que j’aime'),el('p',Object.keys(S.gouts||{}).filter(k=>S.gouts[k]).join(', ')||'Pas encore'));print()}
