// Fiction. Repères réels : Drize, canal de Carouge, moulins, rattachement de 1816, CO ouvert en 2010.
const HISTOIRES={
10:['L’Ombre du Rondeau',[
['La montre arrêtée','Au CO Drize, Nora trouve dans son casier une montre de gousset arrêtée à 18 h 16. Au dos : « Ce qu’on t’a pris coule encore. » Le soir même, la vitrine de l’horloger de Carouge est vide. Et la caméra montre… le père de Nora.'],
['Le faux coupable','Son père jure qu’il réparait une serrure. Sami, le voisin, remarque un détail : sur la vidéo, l’homme est gaucher. Le père de Nora est droitier. Quelqu’un porte son visage. Et ce quelqu’un vient de leur envoyer un ticket de tram.'],
['Arrêt Rondeau','Au Rondeau, une vieille dame, Irène, les attend. « Mon grand-père était meunier. On lui a volé son nom. » Elle parle d’un carnet caché près de l’ancien canal de la Drize. Puis elle disparaît dans la foule, son sac oublié sur le banc.'],
['Sous les pavés','La Drize passait ici avant d’être enterrée. Derrière une grille, Nora découvre le carnet. Toutes les pages sont blanches, sauf une : le nom de Delorme, riche mécène du quartier, qui finance justement la fête de l’école.'],
['Le bal masqué','Pendant la fête, Delorme expose « sa » collection. Nora se déguise en serveuse, Sami coupe la musique. La montre volée est là. Mais quand la lumière revient, elle a disparu, et c’est le sac de Nora qu’on fouille.'],
['La trahison','La montre est dans son sac. Seul Sami l’a touché. Il baisse les yeux : Delorme menaçait d’expulser sa mère. Nora ne crie pas. Elle lui dit seulement : « Alors aide-moi à réparer. » Sami hésite, puis sort une clé.'],
['Le deuxième visage','La clé ouvre un atelier plein de masques. Sur la table, un visage de latex : celui du père. Et une photo d’Irène jeune, au bras de Delorme. La vieille dame les aurait-elle menés ici exprès ?'],
['Minuit à 18 h 16','1816 : l’année où Carouge rejoignit Genève, voilà l’heure de la montre. Dans son boîtier, l’acte qui prouve que le moulin était à la famille d’Irène. Devant tous, Nora le lit. Delorme tombe, son père est libre. Irène sourit : « Il reste un autre moulin… »']]],
11:['Le Code de la Drize',[
['Le chêne gravé','Léo trouve dans la médiathèque un livre creux. Dedans, un chêne dessiné sur une vague et ces mots : « Cherche mon nom. » Drize viendrait du celtique : chêne et ruisseau. La première porte est la rivière elle-même.'],
['Les douze roues','Sur un vieux plan, les moulins forment une ligne. Maya voit que leurs initiales composent un mot : SILENCE. Au même instant, son téléphone affiche : « Arrêtez, ou le prof d’histoire perdra son poste. »'],
['Le canal perdu','Il reste sous Carouge un tronçon du canal. Une pierre y porte un compas et le nombre 1784. Derrière, un cylindre à lettres. Trois essais seulement. Léo en gâche deux. Maya compte les années comme des rangs d’alphabet…'],
['La salonnière','Le cylindre livre une lettre signée « G. », près d’un pavillon où l’on admirait Madame de Staël. « Une idée libre vaut plus qu’un trésor. » Le prof d’histoire reconnaît l’écriture. Trop vite. Comment la connaît-il ?'],
['Le traître utile','M. Favre avoue : il a envoyé le message. Il voulait les éloigner d’un collectionneur, Van Holt, qui détruit tout ce qu’il ne peut acheter. Trop tard : Van Holt a suivi Maya jusqu’à la Vieille-Ville.'],
['La cathédrale','À Saint-Pierre, les marches donnent les chiffres. Au sommet, le soleil projette le chêne sur le lac, vers Carouge. Ils se sont trompés de ville : le trésor n’a jamais quitté la Drize.'],
['Le faux trésor','Van Holt force un coffre sous l’ancien moulin. Vide. Maya l’avait compris : la carte se lit à l’envers. SILENCE devient ECNELIS, et « ECN » marque trois pierres juste sous leur propre école.'],
['La dernière page','Pas d’or : le registre des élèves pauvres à qui le meunier payait des leçons. La dernière ligne est blanche, avec cette note : « À toi qui lis. » Van Holt repart furieux. Léo écrit son nom. Et une nouvelle encre apparaît…']]]};
(()=>{
const lundi=d=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toLocaleDateString('sv')};
const aller=(c)=>{const z=$('zone');z.className='plein entre';$('retour').hidden=false;z.replaceChildren(...c)};
window.livre=()=>{const [titre,ch]=HISTOIRES[S.lv],n=Math.max(1,Math.min(ch.length,Math.floor((Date.parse(lundi(jour()))-Date.parse('2027-01-11'))/6048e5)+1));
 aller([el('h2','📖 '+titre),el('p','Un nouveau chapitre chaque semaine. Tout reste à relire.'),...ch.slice(0,n).map(([t,x],i)=>{const d=el('details','');d.open=i===n-1;d.append(el('summary',(i+1)+'. '+t),el('p',x));
  d.addEventListener('toggle',()=>{const k='chap'+S.lv+i;if(d.open&&!S.done[k]&&jour()>='2027-01-11'){S.done[k]=1;S.xp+=5;save()}});return d})])};
const cle=()=>lundi(jour());
window.codeCoffre=(cl,d)=>String(1000+somme('coffre'+cl+lundi(d))%9000);
window.coffre_=()=>{const ch=el('input',''),m=el('p','');ch.placeholder='Code à 4 chiffres';ch.setAttribute('aria-label','Code du coffre');
 aller([el('h2','🔐 Grand coffre'),...(S.done['gc'+cle()]?[el('p','🔓 Ouvert cette semaine. Bravo à la classe !')]:[el('p','Bloqué jusqu’à la maîtrise de classe. Quand la classe l’ouvre, tape le code.'),ch,el('button','Ouvrir',()=>{if(ch.value.trim()===codeCoffre(S.cl,jour())){S.done['gc'+cle()]=1;S.xp+=20;save();carte();coffre_()}else m.textContent='Code incorrect.'}),m])])};
// énergie du jour, ambiance de la carte et mission urgente du vendredi
const barre=el('progress','');barre.max=3;barre.className='energie';barre.setAttribute('aria-label','Énergie du jour');document.querySelector('.hud').after(barre);
setInterval(()=>{const n=['biblio',duJour(),'metier'].filter(k=>S.done[jour()+k]).length;barre.value=n;if(n===3&&!S.done[jour()+'nuit']){S.done[jour()+'nuit']=1;save();document.body.classList.add('fete');setTimeout(()=>document.body.classList.remove('fete'),4000)}},1000);
const md=jour().slice(5),m=document.querySelector('.monde');if(new Date().getHours()>=18)m.classList.add('nuit');if(md>='12-05'&&md<='12-13')m.dataset.fete='🍲 Escalade';else if(md>='12-01'||md<'03-01')m.dataset.fete='❄️ Hiver';
if(new Date(jour()+'T12:00').getDay()===5){const b=el('button','🚨 Mission urgente : 3 questions en 60 secondes',()=>{if(S.done[jour()+'urgent'])return alert('Déjà jouée aujourd’hui.');S.done[jour()+'urgent']=1;save();
  const l=mix([1,2,3,4].flatMap(k=>{const d=new Date(jour()+'T12:00');d.setDate(d.getDate()-k);return questions(d.toLocaleDateString('sv')).l})).slice(0,3),boite=el('div','');let i=0,ok=0;const fin_=Date.now()+60000;aller([el('h2','🚨 Mission urgente'),boite]);
  (function suite(){if(i===3||Date.now()>fin_){S.xp+=ok*2;save();carte();boite.replaceChildren(el('p',ok+' sur 3 : +'+ok*2+' points'));return}const [q,r]=l[i++];boite.replaceChildren(el('p',q),...mix(r).map(c=>el('button',c,()=>{if(c===r[0])ok++;suite()})))})()});$('defi').append(b)}
})();
