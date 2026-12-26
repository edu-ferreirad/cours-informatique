const DISC=['Français','Mathématiques','Allemand','Anglais','Informatique','Histoire','Géographie','Biologie','Physique','Citoyenneté','Médias et images','Arts visuels','Musique','Éducation physique','Orientation (IOSP)','Expression orale','Maîtrise de classe'];
// grille par cours ; catégories reprises du barème de comportement
const GRILLE=[['Participation positive',3],['Entraide',3],['Travail soigné',2],['Attitude exemplaire',5],['Oubli (matériel, signature, devoirs)',-3],['Arrivée tardive',-3],['Ordre, propreté ou soin',-2],['Directives non respectées',-3],['Bavardage',-5],['Impertinence',-5],['Insulte',-10],['Renvoi',-10],['Absent',0]];
const telecharger=(nom,o)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=nom;a.click()};
const fichiers=async(e,f)=>{let ok=0,non=0;for(const x of e.target.files){try{if(f(JSON.parse(await x.text()))===false)throw 0;ok++}catch(err){non++}}e.target.value='';return ok+' fichier(s) importé(s), '+non+' refusé(s).'};
const rappel=(id,txt)=>{const j=Math.ceil((Date.parse(quinzaine())-Date.parse(jour()))/864e5);if(j>=0&&j<=3){$(id).hidden=false;$(id).textContent='⏰ '+txt+' La quinzaine se termine '+(j?'dans '+j+' jour(s).':'aujourd’hui.')}};
// prix de classe : moyenne du comportement et des défis, en pourcentage du maximum possible
// [score minimum, prix, défis minimum] : un bon comportement ne suffit pas
const PRIX_CLASSE=[[65,'🎯 Kahoot',40],[78,'🎮 30 min de jeux pédagogiques',60],[90,'🎬 Film ou sortie',80]];
const PAR_JOUR=50;
function joursQ(q){const V=[['2026-10-19','2026-10-23'],['2026-12-24','2027-01-08'],['2027-02-15','2027-02-19'],['2027-03-26','2027-04-09']],i=QB.indexOf(q),d=new Date((i>0?QB[i-1]:'2026-08-14')+'T12:00');let n=0;
 for(d.setDate(d.getDate()+1);d.toLocaleDateString('sv')<=q;d.setDate(d.getDate()+1)){const x=d.toLocaleDateString('sv');if(d.getDay()%6&&!V.some(v=>x>=v[0]&&x<=v[1]))n++}return n||1}
// ouvre un mail déjà adressé au maître de classe (la pièce jointe reste à ajouter à la main)
function ecrireAuMaitre(classe){const a=(typeof CONTACTS!=='undefined'&&CONTACTS[classe])||'';
 if(!a)return alert('Adresse du maître de classe pas encore publiée : saisis-la toi-même dans le mail.');
 location.href='mailto:'+a+'?subject='+encodeURIComponent('GVA Missions '+classe+', quinzaine au '+quinzaine())+'&body='+encodeURIComponent('Bonjour, voici mon fichier en pièce jointe (dossier Téléchargements).')}
// téléphone : partage avec le fichier déjà joint ; sinon téléchargement puis mail
async function envoyer(nom,o,classe){const f=new File([JSON.stringify(o)],nom.replace(/json$/,'txt'),{type:'text/plain'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'GVA Missions '+classe,text:'Pour le maître de classe : '+((typeof CONTACTS!=='undefined'&&CONTACTS[classe])||'')});return}catch(e){if(e.name==='AbortError')return}}
 telecharger(nom,o);ecrireAuMaitre(classe)}
// rappels à ajouter dans l'agenda du téléphone (fichier .ics, aucune donnée envoyée)
const CONGES=[['2026-09-10','2026-09-10'],['2026-10-19','2026-10-23'],['2026-12-24','2027-01-08'],['2027-02-15','2027-02-19'],['2027-03-26','2027-04-09'],['2027-05-06','2027-05-07'],['2027-05-17','2027-05-17']];
function fichierAgenda(defis){const lien=location.protocol.startsWith('http')?new URL('jeu.html',location.href).href:'',ev=[];
 const ajoute=(j,h,titre,id)=>{const d=j.replace(/-/g,'');ev.push('BEGIN:VEVENT','UID:gva-'+id+'-'+d+'@gva-missions','DTSTAMP:'+d+'T000000Z','DTSTART:'+d+'T'+h+'00','DURATION:PT15M','SUMMARY:'+titre,...(lien&&defis?['URL:'+lien,'DESCRIPTION:'+lien]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+titre,'TRIGGER:PT0M','END:VALARM','END:VEVENT')};
 if(defis)for(const d=new Date(jour()+'T12:00');d.toLocaleDateString('sv')<=QB.at(-1);d.setDate(d.getDate()+1)){const j=d.toLocaleDateString('sv');if(d.getDay()%6&&!CONGES.some(v=>j>=v[0]&&j<=v[1]))ajoute(j,'1700','🎮 GVA Missions : ton défi du jour','defi')}
 QB.filter(q=>q>=jour()).forEach(q=>ajoute(q,'1600',defis?'📤 GVA : envoie ton fichier au maître de classe':'📤 GVA : envoie ton export au maître de classe','envoi'));
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GVA Missions//FR','CALSCALE:GREGORIAN',...ev,'END:VCALENDAR',''].join('\r\n')}
function ajouterAgenda(defis){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fichierAgenda(defis)],{type:'text/calendar'}));a.download='gva-rappels.ics';a.click()}
