(function () {
  var T = RV.T;
  RV.add('algo', 'Algorithmique et encodage', '🧠', '../1ere/cours-exercices/algorithmique/', {
    a: '5. Elément d\'algorithimique-débranchée.pdf', b: '6. Ordinogramme-pseudo code.pdf', c: '7. Variables-Encodage.pdf'
  }, [
    T('a', 3, 'Qu\'est-ce qu\'un algorithme ?', ['Une méthode pour résoudre un problème en un nombre fini d\'étapes non ambiguës', 'Un programme écrit en Python', 'Un composant de l\'ordinateur'], 'Exemples du cours : recette de cuisine, partition de musique, manuel de montage.'),
    T('a', 4, 'Que signifie « débranchée » ?', ['Apprendre une notion sans outil numérique', 'Un ordinateur sans connexion Internet', 'Un programme éteint'], 'Une activité débranchée se fait sans ordinateur, par exemple guider un camarade dans un labyrinthe.'),
    T('a', 5, 'Dans le labyrinthe débranché, pourquoi faut-il être précis ?', ['Parce que l\'élève 2 exécute exactement ce qui est dit', 'Pour finir plus vite', 'Parce que le labyrinthe change'], 'Un ordinateur aussi exécute exactement ce qu\'on lui dit, sans deviner.'),
    T('b', 3, 'Quels sont les trois formants algorithmiques de base ?', ['Séquence, alternative, itération', 'Entrée, sortie, mémoire', 'Variable, fonction, classe'], 'Séquence : étapes à la suite. Alternative : choix selon une condition. Itération : répétition.'),
    T('b', 8, 'Dans « Durant 20 minutes : chauffer le four », quel formant reconnaît-on ?', ['Une itération', 'Une alternative', 'Une séquence simple'], 'Une action répétée pendant une durée est une itération (boucle).'),
    T('b', 8, 'Quels mots encadrent un algorithme en pseudo-code ?', ['Début et Fin', 'Start et Stop', 'Ouvrir et Fermer'], 'Exemple du cours : Début … Fin.'),
    T('c', 3, 'Information = ?', ['Donnée + Sens', 'Donnée + Mémoire', 'Bit + Octet'], 'Une donnée seule (« 12 ») n\'est pas encore une information tant qu\'on ne sait pas ce qu\'elle représente.'),
    T('c', 4, 'Que faut-il pour utiliser une variable ?', ['La déclarer, lui donner un nom significatif et un type', 'Seulement lui donner une valeur au hasard', 'L\'écrire en majuscules'], 'Nom en minuscules, sans caractères spéciaux ; type : nombre, chaîne, liste, booléen.'),
    T('c', 4, 'Quelle différence entre x = 0 et x = \'0\' ?', ['Le premier est un nombre, le second une chaîne de caractères', 'Aucune', 'Le second est un booléen'], 'Les guillemets créent du texte : le type change.'),
    T('c', 5, 'Quelles valeurs peut prendre un booléen ?', ['Vrai ou faux', 'Tout nombre entier', 'N\'importe quel texte'], 'Il vaut 1 (vrai) ou 0 (faux).'),
    T('c', 9, 'Pour activer l\'arme, il faut que le président ET le vice-président tournent leur clé. Quand « P ET V » vaut-il 1 ?', ['Seulement quand les deux entrées valent 1', 'Quand au moins une entrée vaut 1', 'Quand aucune entrée ne vaut 1'], 'ET exige les deux. OU suffit d\'une seule entrée à 1.'),
    T('c', 9, 'Quand « P OU V » vaut-il 0 ?', ['Seulement quand les deux entrées valent 0', 'Quand une seule entrée vaut 0', 'Quand les deux entrées valent 1'], 'Un OU est faux seulement si toutes ses entrées sont fausses.'),
    T('c', 13, 'À quoi sert l\'encodage de l\'information ?', ['À faire correspondre l\'information externe à sa représentation binaire', 'À compresser les fichiers', 'À effacer des données'], 'C\'est la définition du cours.'),
    T('c', 18, 'Combien de bits y a-t-il dans un octet (byte) ?', ['8', '4', '16'], 'Un octet est un paquet de 8 bits, par exemple 01101010.'),
    T('c', 16, 'Combien vaut 1011 (base 2) en base 10 ?', ['11', '13', '9'], '8 + 0 + 2 + 1 = 11 (poids : 8, 4, 2, 1).'),
    T('c', 20, 'Comment convertit-on 1001101 (base 2) en hexadécimal ?', ['Groupes de 4 bits depuis la droite : 0100 1101, soit 4D', 'Groupes de 3 bits : 115', 'On le lit tel quel'], 'Chaque groupe de 4 bits correspond à un chiffre hexadécimal : 0100 = 4, 1101 = D.'),
    T('c', 25, 'let a = 8, b = 32, c = \'CEC\' ; b = b - a ; c = c + b. Que vaut c ?', ['\'CEC24\'', '\'CEC32\'', '56'], 'b vaut 24 après b - a ; ajouter un nombre à une chaîne concatène : \'CEC24\'.')
  ]);
})();
