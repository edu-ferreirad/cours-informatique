// pôle : [image, école à Genève]
const POLES={com:['🛍️','CFP Commerce'],con:['🏗️','CFP Construction'],art:['🎨','CFP Arts'],nat:['🌿','CFP Nature et environnement (Lullier)'],san:['🩺','CFP Santé ou CFP Social, selon le métier'],ser:['🍽️','CFP Services et hôtellerie-restauration'],tec:['⚙️','CFP Technique']};
// métier|voie|pôle|« Ce métier consiste à … »
const METIERS=`Employé·e de commerce|CFC 3 ans|com|gérer le courrier, les factures et les dossiers, et renseigner les clients
Employé·e de commerce|AFP 2 ans|com|classer, saisir des données et accueillir les clients
Gestionnaire du commerce de détail|CFC 3 ans|com|conseiller les clients, vendre et gérer les produits d’un magasin
Assistant·e du commerce de détail|AFP 2 ans|com|mettre les articles en rayon et servir les clients
Logisticien·ne|CFC 3 ans|com|réceptionner, stocker et expédier des marchandises
Logisticien·ne|AFP 2 ans|com|préparer les commandes et charger les marchandises
Maçon·ne|CFC 3 ans|con|construire les murs et les dalles d’un bâtiment
Aide-maçon·ne|AFP 2 ans|con|préparer les matériaux et aider à construire sur le chantier
Peintre|CFC 3 ans|con|préparer et peindre murs, façades et boiseries
Aide-peintre|AFP 2 ans|con|poncer, protéger et appliquer les premières couches
Menuisier·ère|CFC 4 ans|con|fabriquer et poser meubles, portes et fenêtres
Aide-menuisier·ère|AFP 2 ans|con|préparer les pièces de bois et aider à la pose
Charpentier·ère|CFC 4 ans|con|construire et monter des structures en bois
Carreleur·euse|CFC 3 ans|con|poser des carrelages sur les sols et les murs
Ferblantier·ère|CFC 3 ans|con|façonner et poser les éléments métalliques des toits
Installateur·trice sanitaire|CFC 3 ans|con|installer les conduites d’eau et les appareils sanitaires
Installateur·trice en chauffage|CFC 3 ans|con|monter et régler les installations de chauffage
Dessinateur·trice en architecture|CFC 4 ans|con|dessiner les plans d’un bâtiment avec un logiciel, à partir des idées de l’architecte
Constructeur·trice métallique|CFC 4 ans|con|fabriquer et monter des structures en métal
Installateur·trice-électricien·ne|CFC 4 ans|tec|poser et contrôler les installations électriques
Informaticien·ne|CFC 4 ans|tec|installer, programmer et dépanner des systèmes informatiques
Opérateur·trice en informatique|CFC 3 ans|tec|assister les utilisateurs et entretenir les postes de travail
Automaticien·ne|CFC 4 ans|tec|construire et régler des systèmes automatisés
Polymécanicien·ne|CFC 4 ans|tec|usiner et assembler des pièces mécaniques précises
Mécanicien·ne de production|CFC 3 ans|tec|régler des machines et fabriquer des pièces en série
Mécanicien·ne praticien·ne|AFP 2 ans|tec|fabriquer et assembler des pièces simples
Mécatronicien·ne d’automobiles|CFC 4 ans|tec|diagnostiquer et réparer les voitures, électronique comprise
Mécanicien·ne en maintenance d’automobiles|CFC 3 ans|tec|entretenir et réparer les véhicules
Assistant·e en maintenance d’automobiles|AFP 2 ans|tec|faire les services simples : huile, pneus, freins
Horloger·ère|CFC 4 ans|tec|assembler et régler des montres
Médiamaticien·ne|CFC 4 ans|art|créer des sites, des vidéos et des images
Graphiste|CFC 4 ans|art|concevoir des affiches, des logos et des mises en page
Bijoutier·ère-joaillier·ère|CFC 4 ans|art|créer et réparer des bijoux
Horticulteur·trice|CFC 3 ans|nat|cultiver des plantes et aménager des jardins
Horticulteur·trice|AFP 2 ans|nat|planter, arroser et entretenir les végétaux
Fleuriste|CFC 3 ans|nat|composer des bouquets et conseiller les clients
Assistant·e en soins et santé communautaire|CFC 3 ans|san|accompagner des patients dans les soins et la vie quotidienne
Aide en soins et accompagnement|AFP 2 ans|san|aider les personnes à se laver, manger et se déplacer
Assistant·e socio-éducatif·ve|CFC 3 ans|san|s’occuper d’enfants, de personnes âgées ou en situation de handicap
Assistant·e dentaire|CFC 3 ans|san|assister le dentiste et accueillir les patients
Assistant·e en pharmacie|CFC 3 ans|san|servir et conseiller à la pharmacie avec le pharmacien
Cuisinier·ère|CFC 3 ans|ser|préparer les plats et organiser le travail en cuisine
Employé·e en cuisine|AFP 2 ans|ser|préparer les légumes, aider au service des plats et nettoyer
Spécialiste en restauration|CFC 3 ans|ser|accueillir et servir les clients d’un restaurant
Employé·e en hôtellerie-intendance|AFP 2 ans|ser|entretenir les chambres et le linge
Boulanger·ère-pâtissier·ère|CFC 3 ans|ser|fabriquer pains, pâtisseries et confiseries
Coiffeur·euse|CFC 3 ans|ser|couper, colorer et conseiller sur la coiffure
Coiffeur·euse|AFP 2 ans|ser|laver, soigner les cheveux et aider au salon
Agent·e de propreté|CFC 3 ans|ser|entretenir des bâtiments avec des méthodes adaptées`.split('\n').map(l=>l.split('|'));
function ficheMetier([nom,voie,pole,desc]){const [ico,ecole]=POLES[pole],c=el('div','');c.className='metier';
 const lien=el('a','Fiche officielle sur orientation.ch');lien.href='https://www.orientation.ch';lien.target='_blank';lien.rel='noopener';
 const commerce=pole==='com'&&voie.startsWith('CFC')&&nom.startsWith('Employé');
 c.append(el('div',ico),el('h3',nom+' ('+voie+')'),el('p','Le métier de '+nom.toLowerCase()+' consiste à '+desc+'.'),el('p','🏫 École : '+ecole+' (cours ou école à plein temps, selon le métier).'),
 el('p','🤝 En apprentissage en entreprise : il faut d’abord trouver un patron qui t’engage.'),
 el('p',commerce?'🎓 Plein temps, élève de CT promu : moyenne générale 5,0 au minimum, une seule moyenne sous 4,0 (ni français ni maths) et disciplines principales 4,5.':'🎓 Plein temps, si la filière existe : places limitées, concours d’entrée et conditions propres à la filière.'),lien);
 return c}
// formation préqualifiante (réforme en vigueur depuis la rentrée 2026-2027, source ge.ch)
function prequalifiant(){const d=el('details','');d.className='metier';
 d.append(el('summary','🪜 Pas encore prêt·e ? La formation préqualifiante'),
 el('p','Elle aide à construire puis réaliser un projet avant un CFC, une AFP ou une école : un tronc commun et une option, qu’on peut changer chaque semestre.'),
 el('p','Elle s’adresse principalement aux élèves de CT (promus ou non), de LC non promus et de classe atelier.'),
 ...['A · Stage de longue durée en entreprise : je cherche moi-même mon stage avant la rentrée.','B · Découverte des métiers dans les CFP : je n’ai pas encore de projet précis.','C · Orientation vers l’ECG ou le CFP Commerce.','D · Préparatoire professionnelle : j’ai un projet défini et je prépare mon entrée en apprentissage.'].map(t=>el('p',t)),
 el('p','Parles-en avec la ou le conseiller en orientation de ton école : les conditions dépendent de l’option.'));
 const a=el('a','Page officielle : formation préqualifiante (ge.ch)');a.href='https://www.ge.ch/dossier/se-former-apres-cycle-orientation/preparation-entree-formation/formation-prequalifiante';a.target='_blank';a.rel='noopener';d.append(a);return d}
