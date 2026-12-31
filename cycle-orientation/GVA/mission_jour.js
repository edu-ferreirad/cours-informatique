(()=>{
const M=['Range ta place avant de partir.','Aide un camarade à comprendre un exercice.','Dis bonjour à un adulte de l’école en le regardant.','Arrive à l’heure à tous tes cours.','Aie tout ton matériel à chaque cours.','Note tes devoirs dans ton carnet.','Ramasse deux déchets et jette-les au bon endroit.','Pose une question en classe.','Réponds à une question à voix haute.','Remercie quelqu’un qui t’a aidé.','Range ton téléphone avant qu’on te le demande.','Propose ton aide à ton maître de classe.','Trie tes feuilles dans le bon classeur.','Tiens la porte à quelqu’un.','Invite un camarade seul à rejoindre ton groupe.','Relis un travail avant de le rendre.','Montre ton carnet à jour.','Efface le tableau après un cours.','Fais un cours entier sans bavarder.','Dis un vrai compliment à un camarade.','Range les chaises à la fin du cours.','Prépare ton sac pour demain et montre ta liste.','Explique à quelqu’un une chose apprise aujourd’hui.','Cherche un mot inconnu et donne sa définition.','Laisse la salle plus propre qu’en arrivant.','Écoute un camarade sans l’interrompre.','Demande de l’aide quand tu bloques.','Termine un exercice en entier.','Parle d’un métier avec un adulte.','Emprunte ou feuillette un livre à la médiathèque.','Excuse-toi si tu as dérangé quelqu’un.','Aide à distribuer ou ramasser les feuilles.','Note une échéance à venir dans ton agenda.','Accueille ton enseignant prêt, matériel sorti.','Travaille dix minutes en silence.','Encourage un camarade avant une évaluation.','Vérifie la propreté de ton casier ou de ta table.','Rends à temps un document à signer.','Écris un objectif pour la semaine et montre-le.','Résume un cours en trois phrases.'];
const SEC=['Aide quelqu’un sans lui dire que c’est une mission.','Range quelque chose que tu n’as pas dérangé.','Dis merci à une personne qu’on oublie souvent.','Parle avec un camarade qui est souvent seul.','Fais un compliment sincère, discrètement.','Ramasse trois déchets sans te faire remarquer.','Prépare la salle pour la personne suivante.','Encourage quelqu’un qui a raté quelque chose.'];
const j=jour(),d=new Date(j+'T12:00'),we=d.getDay()%6===0,js=(d.getDay()+6)%7,sem=Math.floor((d/864e5+3)/7);
const prof=MISSIONS.filter(x=>j>=x.du&&j<=x.au&&(!x.niv||x.niv===S.lv)).pop();
const texte=prof?prof.texte:we?'':M[Math.floor(d/864e5)%M.length];
const actif=!S.invite&&!!S.cl;
const C=[[1,'🚲 Vélo'],[3,'🧢 Casquette'],[5,'🥉 Trophée 5 missions'],[7,'🥚 Œuf mystère'],[10,'⛲ Vue sur le Jet d’eau'],[12,'🐣 Poussin'],[15,'🛵 Scooter'],[20,'🥈 Trophée 20 missions'],[25,'🐕 Compagnon'],[30,'🕵️ Poster de l’enquête'],[35,'🧥 Veste de ville'],[40,'🌨️ Vue sous la neige'],[50,'🥇 Trophée 50 missions']];
// opération spéciale : [début, fin, nom, objet rare]
const OPS=[['2027-12-06','2027-12-12','Opération Escalade','🫕 Marmite rare']];
const op=OPS.find(o=>j>=o[0]&&j<=o[1]);
const fete=(pts,mot)=>{navigator.vibrate&&navigator.vibrate([200,80,200,80,400]);const o=el('div','');o.className='appel';o.append(el('h2','⭐ MISSION ACCOMPLIE ⭐'),el('p','+'+pts+' points. Kira : « '+mot+' »'),el('button','Continuer',()=>o.remove()));document.body.append(o);o.animate&&o.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1}],500)};
if(actif){
 const sec=el('section',''),planque=el('section','');$('obj').after(sec);
 const chambre=[...document.querySelectorAll('section')].find(s=>s.textContent.includes('Ma chambre'));chambre?chambre.after(planque):sec.after(planque);
 S.secret=S.secret||{};if(S.secret[sem]===undefined){S.secret[sem]=Math.floor(Math.random()*SEC.length);save()}
 const secret=SEC[S.secret[sem]];
 if(texte)$('obj').append(el('p','⭐ Mission du jour : '+texte));
 if(js===0)$('obj').append(el('p','🤫 Personne ne doit savoir : '+secret));
 const gagne=(cle,pts,mot)=>{if(S.done[cle])return;S.done[cle]=1;S.nm=(S.nm||0)+1;S.xp+=pts;
  if(op){S.op=S.op||{};S.op[op[2]]=(S.op[op[2]]||0)+1}save();carte();dessine();fete(pts,mot)};
 function dessine(){
  sec.replaceChildren(el('h2','⭐ Missions'));
  if(op)sec.append(el('p','🚨 '+op[2]+' : 3 missions cette semaine pour obtenir « '+op[3]+' ».'));
  if(texte){sec.append(el('p',texte));
   if(S.done['mj'+j])sec.append(el('p','✅ Mission du jour faite.'));
   else{const i=el('input',''),msg=el('p','');i.maxLength=4;i.inputMode='numeric';i.placeholder='Code (facultatif)';i.setAttribute('aria-label','Code du jour');
    sec.append(el('button','Je l’ai faite, sur l’honneur (+2)',()=>gagne('mj'+j,2,'Je te crois. Bien joué.')),el('p','Un adulte t’a vu et donne le code ? +10'),i,el('button','Valider le code',()=>{if(i.value.trim()!==codeJour(S.cl,j)){msg.textContent='Code incorrect.';return}gagne('mj'+j,10,'La ville l’a remarqué.')}),msg)}}
  sec.append(el('h3','🤫 Mission secrète de la semaine'),el('p',secret));
  if(S.done['ms'+sem])sec.append(el('p','✅ Accomplie.'));
  else if(js>=4)sec.append(el('button','Je l’ai faite (+5)',()=>gagne('ms'+sem,5,'Ton secret est bien gardé.')));
  else sec.append(el('p','Reviens vendredi pour la déclarer.'));
  const n=S.nm||0,suite=C.find(c=>c[0]>n),rares=OPS.filter(o=>((S.op||{})[o[2]]||0)>=3).map(o=>o[3]);
  planque.replaceChildren(el('h2','🏠 Ta planque ('+n+' missions)'),el('p',[...C.filter(c=>c[0]<=n).map(c=>c[1]),...rares].join(' · ')||'Vide pour l’instant.'),el('p',suite?'Prochain objet à '+suite[0]+' mission(s).':'Collection complète !'))}
 dessine();
 // mode découverte : une seule fois, à la première connexion
 if(S.ps&&!S.tuto&&!S.xp){
  const E=[['📚 1. Le quiz','Sur la carte, ouvre la bibliothèque et réponds au quiz du jour.'],['🎮 2. Le jeu','Toujours sur la carte, joue au jeu du jour. Quiz et jeu réussis ouvrent le quartier libre.'],['⭐ 3. La mission','Dans « Missions », lis la mission du jour, fais-la en vrai, puis valide-la.']];
  const o=el('div','');o.className='appel';o.style.zIndex=999;document.body.append(o);let n=0;
  const fin=()=>{S.tuto=1;save();o.remove()};
  const etape=()=>o.replaceChildren(el('p','📞 Kira : « Nouveau en ville ? Je te montre. »'),el('h2',E[n][0]),el('p',E[n][1]),el('button',n<2?'Suivant':'C’est parti !',()=>{if(n<2){n++;etape()}else fin()}),el('button','Passer',fin));
  etape()}
}
// tram entre la carte et la ville, puis lien léger avec l’enquête
const aller_=window.ouvrir;let roule=false;
window.ouvrir=id=>{if(roule)return;roule=true;const o=el('div','');o.className='appel';const t=el('span','🚋');t.style.cssText='font-size:64px;display:inline-block';o.append(el('h2','Direction '+Q.find(q=>q[0]===id)[2]+'…'),t,el('p','━━━━━━━━━━━━'));document.body.append(o);
 t.animate&&t.animate([{transform:'translateX(45vw)'},{transform:'translateX(-45vw)'}],{duration:1500,fill:'forwards'});
 setTimeout(()=>{o.remove();roule=false;aller_(id);const h=$('zone').querySelector('h2');if(h&&!S.invite)h.after(el('p',id==='biblio'?'🔎 Réussis : Kira a besoin de toi pour décoder un message.':'🔎 Chaque victoire fait avancer l’enquête.'))},1500)};
})();
