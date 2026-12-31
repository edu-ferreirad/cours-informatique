// Fiction. Repères réels : Drize, canal de Carouge, moulins, rattachement de 1816, CO ouvert en 2010.
const HISTOIRES={
10:['L’Ombre du Rondeau',[
['La montre arrêtée','Au CO Drize, Ondine trouve dans son casier une montre de gousset arrêtée à 18 h 16. Au dos : « Ce qu’on t’a pris coule encore. » Le soir même, la vitrine de l’horloger de Carouge est vide. Et la caméra montre… le père d’Ondine.'],
['Le faux coupable','Son père jure qu’il réparait une serrure. Sami, le voisin, remarque un détail : sur la vidéo, l’homme est gaucher. Le père d’Ondine est droitier. Quelqu’un porte son visage. Et ce quelqu’un vient de leur envoyer un ticket de tram.'],
['Arrêt Rondeau','Au Rondeau, une vieille dame, Irène, les attend. « Mon grand-père était meunier. On lui a volé son nom. » Elle parle d’un carnet caché près de l’ancien canal de la Drize. Puis elle disparaît dans la foule, son sac oublié sur le banc.'],
['Sous les pavés','La Drize passait ici avant d’être enterrée. Derrière une grille, Ondine découvre le carnet. Toutes les pages sont blanches, sauf une : le nom de Delorme, riche mécène du quartier, qui finance justement la fête de l’école.'],
['Le bal masqué','Pendant la fête, Delorme expose « sa » collection. Ondine se déguise en serveuse, Sami coupe la musique. La montre volée est là. Mais quand la lumière revient, elle a disparu, et c’est le sac d’Ondine qu’on fouille.'],
['La trahison','La montre est dans son sac. Seul Sami l’a touché. Il baisse les yeux : Delorme menaçait d’expulser sa mère. Ondine ne crie pas. Elle lui dit seulement : « Alors aide-moi à réparer. » Sami hésite, puis sort une clé.'],
['Le deuxième visage','La clé ouvre un atelier plein de masques. Sur la table, un visage de latex : celui du père. Et une photo d’Irène jeune, au bras de Delorme. La vieille dame les aurait-elle menés ici exprès ?'],
['Minuit à 18 h 16','1816 : l’année où Carouge rejoignit Genève, voilà l’heure de la montre. Dans son boîtier, l’acte qui prouve que le moulin était à la famille d’Irène. Devant tous, Ondine le lit. Delorme tombe, son père est libre. Irène sourit : « Il reste un autre moulin… »']]],
11:['Le Code de la Drize',[
['Le chêne gravé','Léo trouve dans la médiathèque un livre creux. Dedans, un chêne dessiné sur une vague et ces mots : « Cherche mon nom. » Drize viendrait du celtique : chêne et ruisseau. La première porte est la rivière elle-même.'],
['Les douze roues','Sur un vieux plan, les moulins forment une ligne. Maya voit que leurs initiales composent un mot : SILENCE. Au même instant, son téléphone affiche : « Arrêtez, ou le prof d’histoire perdra son poste. »'],
['Le canal perdu','Il reste sous Carouge un tronçon du canal. Une pierre y porte un compas et le nombre 1784. Derrière, un cylindre à lettres. Trois essais seulement. Léo en gâche deux. Maya compte les années comme des rangs d’alphabet…'],
['La salonnière','Le cylindre livre une lettre signée « G. », près d’un pavillon où l’on admirait Madame de Staël. « Une idée libre vaut plus qu’un trésor. » Le prof d’histoire reconnaît l’écriture. Trop vite. Comment la connaît-il ?'],
['Le traître utile','M. Favre avoue : il a envoyé le message. Il voulait les éloigner d’un collectionneur, Van Holt, qui détruit tout ce qu’il ne peut acheter. Trop tard : Van Holt a suivi Maya jusqu’à la Vieille-Ville.'],
['La cathédrale','À Saint-Pierre, les marches donnent les chiffres. Au sommet, le soleil projette le chêne sur le lac, vers Carouge. Ils se sont trompés de ville : le trésor n’a jamais quitté la Drize.'],
['Le faux trésor','Van Holt force un coffre sous l’ancien moulin. Vide. Maya l’avait compris : la carte se lit à l’envers. SILENCE devient ECNELIS, et « ECN » marque trois pierres juste sous leur propre école.'],
['La dernière page','Pas d’or : le registre des élèves pauvres à qui le meunier payait des leçons. La dernière ligne est blanche, avec cette note : « À toi qui lis. » Van Holt repart furieux. Léo écrit son nom. Et une nouvelle encre apparaît…']]]};
const LONGUES={10:[
`Lundi matin, casier 214. Ondine tire la porte et une montre de gousset tombe dans sa main. Elle est froide, lourde, arrêtée à 18 h 16. Au dos, quelqu’un a gravé : « Ce qu’on t’a pris coule encore. »
— Elle n’est pas à toi, ça, dit Sami, son voisin.
Ondine la glisse dans sa poche. Elle en parlera ce soir à son père, serrurier, qui sait ouvrir tout ce qui résiste.
Mais le soir, deux policiers sont déjà dans la cuisine. La vitrine de l’horloger de Carouge a été vidée. Ils posent une tablette sur la table et lancent la vidéo. Un homme force la porte, se retourne, regarde la caméra.
C’est son père.
Dans la poche d’Ondine, la montre fait un seul tic.`,
`« J’étais chez un client, une serrure bloquée. » Le père d’Ondine le répète, mais le client reste introuvable. La nuit, Ondine et Sami repassent la vidéo, image par image.
— Stop, souffle Sami. Regarde sa main.
L’homme tient son outil de la gauche. Il ouvre la porte de la gauche. Il remet sa capuche de la gauche.
Le père d’Ondine est droitier. Il ne sait même pas couper du pain de l’autre main.
Quelqu’un porte donc son visage. Mais qui peut copier un visage, et pourquoi le sien ?
On glisse quelque chose sous la porte. Ondine ouvre : le palier est vide. Par terre, un ticket de tram, encore valable vingt minutes, avec deux mots au stylo : « Venez seuls. »`,
`Ils descendent au Rondeau. Sur un banc, une vieille dame serre un grand sac contre elle. Elle sait leurs prénoms.
— Je m’appelle Irène. Mon grand-père était meunier. On lui a volé son moulin, puis son nom.
— Et la montre ? demande Ondine.
— Elle était à lui. Celui qui accuse ton père cherche la même chose que moi : un carnet, caché près de l’ancien canal de la Drize.
Sami se méfie. Comment savait-elle pour le casier ? Irène sourit sans répondre.
Un tram arrive, les portes s’ouvrent, la foule passe entre eux. Une seconde plus tard, le banc est vide. Seul le sac est resté. Dedans : une lampe, une vieille carte et une clé rouillée qui n’ouvre rien… pour l’instant.`,
`La carte d’Irène montre une ligne bleue là où il n’y a plus que du goudron. La Drize passait ici avant d’être enterrée.
Derrière un immeuble, une grille basse. La clé rouillée tourne. En bas, on entend l’eau. Ondine avance avec la lampe pendant que Sami fait le guet, le téléphone à la main. Il tape un message, puis le cache quand elle se retourne.
Dans une niche : un carnet enveloppé de toile. Elle tourne les pages. Blanches. Blanches. Toutes blanches.
Sauf la dernière, où un seul nom est écrit : Delorme.
Ondine le connaît. Tout le monde le connaît. C’est le riche mécène du quartier, celui dont l’affiche est collée à l’entrée de l’école. La fête de vendredi, c’est lui qui la paie.`,
`Vendredi soir, le préau est plein de masques. Delorme expose « sa » collection sous verre et serre des mains.
Ondine a emprunté un tablier et un plateau. Personne ne regarde une serveuse. Sami attend près des câbles.
Au troisième rang de la vitrine, elle la voit : la montre de l’horloger, celle qui devrait accuser Delorme.
Elle lève deux doigts. La musique s’arrête, les lumières aussi. Des cris, des rires. Ondine sort son téléphone pour photographier la vitrine.
Quand la lumière revient, le verre est intact mais la montre a disparu.
— La serveuse ! crie Delorme. Fouillez son sac !
Le sac d’Ondine est resté dans un coin, gardé par une seule personne.`,
`La montre sort du sac, devant tout le monde. Ondine ne regarde pas Delorme. Elle regarde Sami.
Lui seul a touché ce sac. Il baisse les yeux.
Plus tard, derrière le gymnase, il parle enfin.
— Delorme est notre propriétaire. Il a dit que ma mère serait dehors à la fin du mois. Je lui ai tout écrit : le Rondeau, la grille, la fête.
Ondine a envie de hurler. Elle pense à son père, convoqué lundi. Puis elle pense à la mère de Sami.
— Alors aide-moi à réparer, dit-elle seulement.
Sami hésite longtemps. Puis il fouille sa chaussette et sort une petite clé.
— Il me l’a confiée pour arroser ses plantes. Il n’a pas de plantes.`,
`La clé ouvre un atelier au fond d’une cour. Aux murs, des dizaines de masques regardent les deux intrus. Des pinceaux, des perruques, des pots de colle.
Sur la table, un visage de latex posé sur une tête en bois. Le nez, les rides, le menton : le père d’Ondine. Elle le photographie, les mains tremblantes. Voilà la preuve.
— Attends, dit Sami. Viens voir.
Un cadre ancien. Un jeune homme élégant, c’est Delorme. À son bras, une jeune femme qui rit. Le même regard, le même grand sac : Irène.
La vieille dame connaissait donc Delorme. Les a-t-elle menés jusqu’ici pour les aider, ou pour se venger à leur place ?
Dans la cour, une porte claque.`,
`C’est Irène, seule.
— J’ai aimé cet homme. Je lui ai montré le carnet de mon grand-père. Il m’a tout pris. J’aurais dû vous le dire.
Ondine reprend la montre. 18 h 16. Et si ce n’était pas une heure ? 1816 : l’année où Carouge rejoignit Genève. Elle force le fond du boîtier avec la pointe du compas. Un papier plié tombe : l’acte qui prouve que le moulin appartenait à la famille d’Irène.
Le lendemain, devant tout le quartier, Ondine le lit à haute voix. Sami montre le masque et raconte tout, sa propre faute aussi. Delorme ne sourit plus. Le père d’Ondine est libre.
Irène l’embrasse, puis murmure : « Il reste un autre moulin… »`],
11:[
`La médiathèque va fermer. Léo remet un vieux volume en rayon, mais il sonne creux. À l’intérieur, les pages ont été découpées en cachette. Au fond, un dessin à l’encre : un chêne posé sur une vague, et trois mots : « Cherche mon nom. »
Maya, qui ne croit à rien sans preuve, tape déjà sur son téléphone.
— Le nom Drize viendrait du celtique, dit-elle. Quelque chose comme chêne et ruisseau.
Léo regarde le dessin. Le chêne, l’eau. Le livre ne parle pas d’un arbre : il parle de la rivière qui passe sous leurs pieds.
En sortant, il remarque une fiche coincée dans la couverture. La dernière personne à avoir emprunté le livre a signé d’une seule lettre : G.`,
`Aux archives, un vieux plan montre douze moulins alignés le long de l’eau. Léo recopie leurs noms sans comprendre. Maya, elle, n’en lit que les premières lettres. Elle barre les doublons, déplace, recommence.
— S, I, L, E, N, C, E. Silence.
— Silence sur quoi ? demande Léo.
La réponse arrive aussitôt, sur le téléphone de Maya. Numéro masqué : « Arrêtez, ou le prof d’histoire perdra son poste. »
Ils lèvent la tête. La salle est vide, à part un homme au fond qui referme lentement un journal et sort sans les regarder.
Qui sait qu’ils sont là ? Ils n’ont prévenu qu’une seule personne ce matin : M. Favre, leur prof d’histoire.`,
`Ils continuent quand même. Sous Carouge, un tronçon de l’ancien canal dort derrière une porte de service. Sur une pierre humide : un compas gravé et le nombre 1784.
La pierre bouge. Derrière, un cylindre de laiton à quatre molettes, couvertes de lettres. Une plaque prévient : trois essais.
Léo essaie EAU. Il manque une lettre, il ajoute un S. Clac. Il essaie LOUP, au hasard. Clac.
— Stop ! Tu devines, tu ne réfléchis pas.
Maya fixe le nombre. 1, 7, 8, 4. La première lettre de l’alphabet, la septième, la huitième, la quatrième. A, G, H, D.
Elle tourne les molettes, retient son souffle. Le cylindre s’ouvre.`,
`Dans le cylindre, une feuille roulée, signée « G. ». La même lettre que sur la fiche de la médiathèque. L’auteur raconte des soirées près d’un pavillon où l’on admirait Madame de Staël, et finit par cette phrase : « Une idée libre vaut plus qu’un trésor. »
Ils montrent la lettre à M. Favre. Il ajuste ses lunettes, lit deux mots et pâlit.
— C’est son écriture, dit-il. Sans aucun doute.
Maya plisse les yeux. La lettre a plus de deux siècles. Il ne l’a jamais vue, ils viennent de la sortir de terre.
— Comment pouvez-vous la reconnaître aussi vite ?
M. Favre se lève, ferme la porte de la classe et tire les stores.`,
`— Le message, c’était moi, avoue M. Favre. J’ai une autre lettre de G., héritée de ma famille. Un collectionneur, Van Holt, l’a découvert. Ce qu’il ne peut pas acheter, il le détruit. Je voulais vous faire peur pour vous protéger.
— Vous auriez pu nous le dire, répond Léo.
— Vous auriez arrêté ?
Silence.
Favre regarde par la fenêtre et se fige. En bas, un homme au manteau clair range ses jumelles : le lecteur des archives.
Le téléphone de Léo vibre. Une photo de Maya, partie acheter à boire, prise de dos, dans une ruelle de la Vieille-Ville. Sous l’image : « Elle marche vers la cathédrale. Moi aussi. »`,
`Léo retrouve Maya devant Saint-Pierre. Van Holt est dans la file, derrière un groupe de touristes. Ils montent les premiers.
Dans l’escalier, certaines marches portent une petite entaille en forme de feuille de chêne. Maya les compte : la septième, puis la huitième, puis la quatrième. Encore 1784.
Au sommet, le vent leur coupe le souffle. Le soleil traverse une grille ouvragée et dessine sur la pierre une ombre : un chêne, pointé à travers le lac… puis qui glisse, minute après minute, vers Carouge.
Ils se sont trompés de ville. Le trésor n’a jamais quitté la Drize.
Derrière eux, des pas lents. Van Holt a tout vu, lui aussi.`,
`Van Holt arrive le premier sous l’ancien moulin. Il brise la serrure d’un coffre de fer, plonge les deux mains dedans et les ressort vides. De rage, il renverse sa lampe.
Cachée derrière un pilier, Maya déplie le plan contre la vitre de son téléphone, à l’envers, en transparence.
— La carte se lit dans l’autre sens, chuchote-t-elle. SILENCE devient ECNELIS.
Les trois premières lettres, E, C, N, correspondent à trois pierres marquées d’un compas. Léo les reporte sur le plan d’aujourd’hui et reste bouche bée. Les trois points tombent exactement sous leur propre école.
Ils passaient dessus tous les matins.`,
`Trois pierres, une dalle, une caisse. M. Favre soulève le couvercle. Pas une pièce d’or. Un registre.
Page après page, des noms d’enfants, et à côté : « leçons payées par le meunier ». Des élèves trop pauvres pour étudier, à qui quelqu’un a ouvert la porte.
Van Holt arrache le livre, le feuillette, cherche une valeur. « Des noms ! » Il le jette et s’en va, furieux.
Léo ramasse le registre. La dernière ligne est blanche, avec cette note : « À toi qui lis. »
Il hésite, sort son stylo et écrit son nom. Alors, lentement, sous ses lettres, une encre brune apparaît : « Bienvenue. Maintenant, à qui ouvriras-tu la porte ? »`]};
(()=>{
const lundi=d=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toLocaleDateString('sv')};
const aller=(c)=>{const z=$('zone');z.className='plein entre';$('retour').hidden=false;z.replaceChildren(...c)};
const numero=()=>Math.max(1,Math.min(HISTOIRES[S.lv][1].length,Math.floor((Date.parse(lundi(jour()))-Date.parse('2027-01-11'))/6048e5)+1));
const lu=i=>{const k='chap'+S.lv+i;(S.lu=S.lu||{})[k]=1;if(!S.done[k]&&jour()>='2027-01-11'){S.done[k]=1;S.xp+=5}save()};
const longue=i=>{const b=el('button','📚 Envie d’en savoir plus ? Version longue',()=>{const t=el('p',LONGUES[S.lv][i]);t.style.cssText='white-space:pre-line;text-align:left;max-width:36em';b.replaceWith(t)});return b};
const ENIGMES={10:[['À quelle heure la montre est-elle arrêtée ?','1816'],['Avec quelle main l’homme de la vidéo ouvre-t-il la porte ?','gauche'],['Quel était le métier du grand-père d’Irène ?','meunier'],['Quel nom est écrit dans le carnet ?','delorme'],['En quoi Ondine se déguise-t-elle à la fête ?','serveu'],['Qui est Delorme pour la famille de Sami ?','proprietaire'],['En quelle matière est le faux visage ?','latex'],['Avec quoi Ondine force-t-elle le boîtier ?','compas']],
11:[['De quelle lettre est signée la fiche ?','g'],['Quel mot forment les moulins ?','silence'],['Quel nombre est gravé sur la pierre ?','1784'],['Qui admirait-on près du pavillon ? (Madame de …)','stael'],['Comment s’appelle le collectionneur ?','vanholt'],['De quel arbre les marches portent-elles la feuille ?','chene'],['Quel mot obtient-on en lisant SILENCE à l’envers ?','ecnelis'],['Qui payait les leçons des enfants ?','meunier']]};
const enigme=i=>{const k='en'+S.lv+i,[q,r]=ENIGMES[S.lv][i],d=el('div',''),c=el('input',''),m=el('p',S.done[k]?'✅ Énigme résolue.':'');c.setAttribute('aria-label',q);
 d.append(el('p','🧩 Énigme bonus (indice : la version longue) : '+q),c,el('button','Répondre',()=>{const v=c.value.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'').replace(/(\d)h(\d)/,'$1$2');if(!(r.length<2?v===r:v.includes(r))){m.textContent='Pas encore, relis bien.';return}if(!S.done[k]){S.done[k]=1;S.xp+=3;save();carte()}m.textContent='✅ Bien lu ! +3 points.'}),m);return d};
window.livre=()=>{const [titre,ch]=HISTOIRES[S.lv],n=numero();
 aller([el('h2','📖 '+titre),el('p','Un nouveau chapitre chaque semaine. Tout reste à relire.'),...ch.slice(0,n).map(([t,x],i)=>{const d=el('details','');d.open=i===n-1;d.append(el('summary',(i+1)+'. '+t),el('p',x),longue(i),enigme(i));
  d.addEventListener('toggle',()=>{if(d.open)lu(i)});return d})])};
// après l’appel : proposer le chapitre de la semaine tant qu’il n’est pas lu
window.proposerHistoire=()=>{const i=numero()-1,[t,x]=HISTOIRES[S.lv][1][i];if((S.lu||{})['chap'+S.lv+i])return $('map').scrollIntoView({behavior:'smooth'});
 const d=el('div','');d.className='appel';document.body.append(d);const fermer=()=>{d.remove();$('map').scrollIntoView({behavior:'smooth'})};
 d.append(el('h2','📖 Un nouveau chapitre est sorti'),el('p','Le lire ?'),el('button','Oui',()=>{lu(i);d.style.justifyContent='flex-start';d.replaceChildren(el('h2',t),el('p',x),longue(i),el('button','Fermer',fermer))}),
  el('button','Plus tard',()=>d.replaceChildren(el('p','Tu le retrouveras dans « Le livre », sur la carte.'),el('button','OK',fermer))))};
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
