(function () {
  var T = RV.T;
  RV.add('scratch', 'Scratch', '🧩', '../1ere/cours-exercices/scratch/', {
    a: '8. Eléments de base de programmation - Scratch.pdf', b: '9. Structure conditionnelle-Scratch.pdf',
    c: '10. Structure conditionnelle multiple - Scratch.pdf', d: '14. Boucle-Scratch.pdf', e: '15. Fonction- Scratch.pdf'
  }, [
    T('a', 4, 'Qu\'est-ce que Scratch ?', ['Une plateforme en ligne pour débuter la programmation sans apprendre un langage', 'Un langage de bas niveau', 'Un logiciel de retouche photo'], 'Scratch permet de faire ses propres histoires interactives, jeux et animations.'),
    T('a', 6, 'Comment construit-on un programme dans Scratch ?', ['En glissant des blocs d\'opérations dans la zone de travail', 'En écrivant du code ligne par ligne', 'En important un fichier exécutable'], 'On sélectionne un bloc à gauche, on le glisse, puis on clique dessus pour voir son action.'),
    T('b', 4, 'Quel est le but d\'une structure conditionnelle ?', ['Exécuter une partie de code différente selon qu\'une condition est vérifiée ou non', 'Répéter des instructions', 'Stocker une donnée'], 'La condition donne un booléen (vrai ou faux) grâce à une comparaison.'),
    T('b', 5, 'Que vaut « faux ET (vrai OU vrai) » ?', ['Faux', 'Vrai', 'Cela dépend du langage'], 'Les parenthèses d\'abord : (vrai OU vrai) = vrai, puis faux ET vrai = faux. Sans parenthèses, faux ET vrai OU vrai donnerait vrai.'),
    T('b', 7, 'Pour répondre « majeur » ou « mineur » selon un âge saisi, de quoi a-t-on besoin ?', ['D\'une variable, d\'une saisie, d\'une comparaison et d\'un bloc si / sinon', 'D\'un bloc répéter seulement', 'D\'un bloc fonction vide'], 'La saisie remplit la variable, la comparaison donne vrai ou faux, le si / sinon choisit la réponse.'),
    T('c', 4, 'Quand utilise-t-on une structure conditionnelle multiple ?', ['Quand il y a plus de deux cas possibles, comme négatif, nul ou positif', 'Quand il n\'y a qu\'une seule condition', 'Pour répéter une action'], 'Le cours demande de la faire avec les deux structures vues (conditions imbriquées ou enchaînées).'),
    T('d', 4, 'Quel est le but d\'une boucle ?', ['Répéter l\'exécution d\'une séquence d\'instructions', 'Choisir entre deux cas', 'Stocker une donnée'], 'Elle nécessite une variable de pilotage, une condition d\'arrêt, une mise à jour et des instructions.'),
    T('d', 8, 'Quel bloc permet de tourner de 15° jusqu\'à ce que la barre d\'espace soit pressée ?', ['Répéter jusqu\'à ce que « touche espace pressée »', 'Répéter 10 fois', 'Si touche espace pressée alors'], 'La condition d\'arrêt est « espace pressée » : on répète jusqu\'à ce qu\'elle soit vraie.'),
    T('e', 4, 'Quel est le but d\'une fonction (bloc personnalisé) ?', ['Réunir une séquence d\'instructions pour s\'en servir quand on en a besoin', 'Remplacer une variable', 'Arrêter le programme'], 'Elle nécessite un nom, des paramètres et une séquence d\'instructions.'),
    T('e', 6, 'Quelles sont les étapes pour créer une fonction dans Scratch ?', ['Créer un bloc, y mettre les instructions, puis l\'appeler quand c\'est nécessaire', 'L\'appeler, puis la créer', 'Créer un bloc vide et le supprimer'], 'Même logique qu\'en Python : définir, puis appeler.')
  ]);
})();
