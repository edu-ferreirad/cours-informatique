(function () {
  var T = RV.T;
  RV.add('base', 'Hardware, classification, types', '💾', '../1ere/cours-exercices/base/', {
    a: '2.1 Cours hardware.pdf', b: '3.1. Cours sur la classification.pdf', c: 'typage et couleurs.pdf'
  }, [
    T('a', 5, 'Parmi ces éléments, lequel est un périphérique d\'entrée ?', ['Le clavier', 'L\'écran', 'Le haut-parleur'], 'Entrées : clavier, souris. Sorties : écran, haut-parleurs.'),
    T('a', 6, 'Quel composant dirige et organise les autres composants de l\'ordinateur ?', ['La carte mère', 'Le disque dur', 'La carte graphique'], 'Tous les composants lui sont connectés.'),
    T('a', 7, 'Quelle unité mesure la vitesse d\'un processeur ?', ['Le GHz (gigahertz)', 'Le Go (gigaoctet)', 'Le dpi'], 'Le processeur est le « cerveau » : il calcule, transforme et interprète les informations.'),
    T('a', 8, 'Que stocke la mémoire vive (RAM) ?', ['Les données et programmes, temporairement, pendant la séance de travail', 'Définitivement tous les fichiers', 'Uniquement les photos'], 'À l\'extinction, son contenu disparaît ; c\'est le disque dur qui conserve.'),
    T('a', 9, 'À quoi sert le disque dur ?', ['À stocker de très grandes quantités d\'informations', 'À calculer', 'À afficher l\'image'], 'Il conserve les données même éteint.'),
    T('a', 10, 'Plus la carte graphique est récente et dotée de mémoire, plus l\'utilisateur peut afficher…', ['Une grande résolution avec beaucoup de couleurs', 'Plus de sons', 'Plus de mémoire vive'], 'La carte graphique gère l\'affichage.'),
    T('b', 2, 'Quel est l\'objectif de la classification ?', ['L\'organisation du travail', 'Le chiffrement', 'La compression'], 'Exemple du cours : ranger des films par genre, ou faire l\'arborescence du lecteur C sur trois niveaux.'),
    T('b', 2, 'Comment organise-t-on une arborescence ?', ['Par niveaux, du plus général au plus précis', 'Tout au même niveau', 'Au hasard'], 'Exemple : cinéma → genre → film.'),
    T('c', 1, 'Avec x = 10 puis nom = \'Alice\', quel typage utilise Python ?', ['Dynamique : le type est déduit de la valeur', 'Explicite obligatoire', 'Aucun type'], 'On n\'a pas besoin de déclarer le type.'),
    T('c', 1, 'Que changent les annotations de type (x: int = 10) à l\'exécution ?', ['Rien : elles servent à la documentation et aux outils de vérification', 'Elles forcent la conversion', 'Elles accélèrent le programme'], 'Elles existent depuis Python 3.5.'),
    T('c', 2, 'Quel triplet donne du rouge pur en RGB ?', ['255, 0, 0', '0, 255, 0', '255, 255, 255'], 'Chaque valeur va de 0 (absence) à 255 (intensité maximale). Blanc : 255, 255, 255. Noir : 0, 0, 0.')
  ]);
})();
