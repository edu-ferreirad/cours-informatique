// une étape par jour : on avance à son rythme, rien n’est perdu en cas d’absence
const ETAPES={10:['Note tes coordonnées et ta date de naissance','Liste tes écoles et années','Écris 3 qualités avec un exemple chacune','Note tes langues et loisirs','Note tes petites expériences (aide, baby-sitting, club)','Choisis 2 métiers qui t’intéressent','Trouve 3 entreprises près de chez toi','Note le contact d’une personne dans une entreprise','CV : écris la partie identité','CV : ajoute la formation','CV : ajoute expériences, langues et qualités','Fais relire ton CV par un adulte','Lettre : écris l’introduction (pourquoi ce stage)','Lettre : deuxième paragraphe (tes qualités)','Lettre : troisième paragraphe (pourquoi cette entreprise)','Lettre : conclusion et formule de politesse','Relis la lettre et corrige les fautes','Envoie ou dépose ta première demande','Relance une entreprise poliment','Prépare 3 questions pour ton stage'],
11:['Raconte en 3 phrases ce que ton stage t’a appris','Mets à jour ton CV avec ce stage','Choisis 2 formations possibles','Note les conditions d’entrée de chacune','Trouve 3 entreprises formatrices','Lettre : introduction adaptée à une entreprise','Lettre : tes atouts avec des exemples','Lettre : ta motivation et la conclusion','Fais relire ton dossier','Envoie une candidature','Prépare 5 réponses d’entretien','Entraîne-toi à un entretien avec un proche','Relance ou remercie une entreprise']};
// semaines de stage (calendrier Drize 2026-2027)
const STAGE={'1011CT':['2027-04-15','2027-04-22'],'1012CT':['2027-05-31','2027-06-04'],'1013CT':['2027-05-24','2027-05-28'],'11':['2026-11-23','2026-11-27']};
const JOURNAL=['Note l’heure d’arrivée et la tâche principale','Décris un geste du métier que tu as appris','Note une question posée et la réponse','Qu’est-ce qui t’a plu, et moins plu ?','Remercie la personne qui t’a encadré'];
const DECOUVERTE=['Cite 3 choses que tu aimes faire','Demande à un proche son métier et son parcours','Regarde la fiche d’un métier sur orientation.ch','Note 2 métiers à découvrir','Cite une qualité que les autres te reconnaissent'];
const CHOIX=['Note ce que le stage t’a appris sur toi','Ce métier te plaît-il ? Donne 2 raisons','Compare-le avec un autre métier','Cherche ses conditions d’entrée','Choisis 2 métiers à explorer encore','Parle de ton choix avec un adulte'];
const TAF=['Français : écris une thèse et 2 arguments','Français : relie 3 phrases avec des connecteurs','Maths : 5 calculs avec priorités des opérations','Maths : 3 additions de fractions','Maths : un problème de pourcentage','Maths : une application de Pythagore','Allemand : lis un texte court et note 3 informations','Allemand : écris 5 phrases au présent sur toi'];
const EVACOM=['Français : repère le narrateur d’une nouvelle fantastique','Français : écris 5 phrases au passé simple','Français : accorde 5 participes passés','Maths : 3 calculs avec nombres relatifs et fractions','Maths : un volume de solide','Maths : une proportion ou une vitesse moyenne','Allemand : présente-toi à voix haute pendant 1 minute','Allemand : parle de ton école et de tes loisirs','Informatique : explique une boucle avec un exemple','Informatique : convertis 3 nombres en binaire'];
const SUITE=['Relance une candidature','Prépare un entretien avec 3 questions','Note ce dont tu es fier cette année'];
const debutStage=()=>STAGE[S.lv==='11'?'11':S.cl]||STAGE['1013CT'];
function phase(){const d=jour(),[a,b]=debutStage(),dans=x=>Math.ceil((Date.parse(x)-Date.parse(d))/864e5);
 if(d>=a&&d<=b)return['journal','📓 Mon journal de stage',JOURNAL,true];
 if(S.lv==='11'){if(d<a)return['prepa','🧱 Préparer mon stage (dans '+dans(a)+' j)',ETAPES[11],false];
  if(d<='2027-03-11')return['taf','✏️ Cap sur les TAF (dans '+Math.max(0,dans('2027-03-09'))+' j)',TAF,true];
  if(d<='2027-06-04')return['evacom','🎓 Cap sur les EVACOM (dans '+Math.max(0,dans('2027-05-31'))+' j)',EVACOM,true];
  return['suite','🚀 Après le CO',SUITE,true]}
 if(d>b)return['choix','🧭 Choisir mon métier',CHOIX,true];
 if(d<'2027-01-11')return['decouverte','🔎 Découvrir les métiers',DECOUVERTE,true];
 return['cv','🧱 Vers mon stage (dans '+dans(a)+' j)',ETAPES[10],false]}
function parcours(){const z=$('stage'),auj=jour(),[cle,titre,n,tourne]=phase(),k=S.lv+cle,i=(S.etape||{})[k]||0,fait=S.done[auj+'stage'];
 const champ=el('input','');champ.placeholder='Ce que j’ai fait, en quelques mots';champ.setAttribute('aria-label','Ma preuve');champ.style.width='90%';
 const texte=n[i%n.length];
 z.replaceChildren(el('h3',titre),...(!tourne&&i>=n.length?[el('p','🎉 Parcours terminé, tu es prêt·e !')]:fait?[el('p','✅ Défi du jour fait. La suite demain.')]:[el('p',texte),champ,el('button','Valider (+3)',()=>{const t=champ.value.trim();if(t.length<5||!confirm('Je certifie que c’est vrai. Une fausse déclaration coûte 5 points.'))return;S.carnet=S.carnet||[];S.carnet.push([auj,texte,t]);S.etape=S.etape||{};S.etape[k]=i+1;S.done[auj+'stage']=1;S.xp+=3;save();carte();parcours()})]),
 ...(Array.isArray(S.carnet)?S.carnet:[]).slice(-3).map(([d,q,t])=>el('p','• '+q+' : '+t)))}
// ajoute au calendrier les semaines propres à la classe
function ajusterAgenda(){const [a,b]=debutStage();if(S.lv==='10')AGENDA.push([a.slice(5),b.slice(5),'10','Stage '+(S.cl||''),'Arriver à l’heure et poser des questions'])}
const boiteMetier=el('div','');
function metier(){const auj=jour(),m=METIERS[(Math.floor(Date.parse(auj)/864e5)*7)%METIERS.length];S.gouts=S.gouts||{};
 const nomDe=x=>x[0]+' ('+x[1]+')';
 const votes=nom=>{const d=el('div','');[['👍 J’aime',true],['👎 Pas pour moi',false]].forEach(([t,v])=>d.append(el('button',(S.gouts[nom]===v?'✅ ':'')+t,()=>{S.gouts[nom]=v;if(!S.done[auj+'metier']){S.done[auj+'metier']=1;S.xp+=2}save();carte();metier()})));return d};
 const aimes=Object.keys(S.gouts).filter(k=>S.gouts[k]),choix=el('select',''),autre=el('div','');choix.setAttribute('aria-label','Explorer un métier');
 choix.append(el('option','🔍 Explorer tous les métiers…'),...METIERS.map((x,i)=>{const o=el('option',nomDe(x));o.value=i;return o}));
 choix.onchange=()=>autre.replaceChildren(...(METIERS[choix.value]?[ficheMetier(METIERS[choix.value]),votes(nomDe(METIERS[choix.value]))]:[]));
 boiteMetier.replaceChildren(el('h2','🧭 Le métier du jour'),ficheMetier(m),votes(nomDe(m)),el('h3','⭐ Mon album : '+aimes.length+' métier(s) aimé(s)'),...aimes.map(a=>el('p','• '+a)),choix,autre,prequalifiant())}
