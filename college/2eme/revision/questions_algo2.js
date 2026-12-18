(function () {
  var T = RV.T;
  RV.add('algo2', 'Algorithmique', '🧠', '', {
    a: 'C02 – Stratégie gloutonne', b: 'C03 – Diviser pour régner', c: 'C04 – Dijkstra', d: 'C05 – Portée des variables', e: 'C06 – La récursion', g: 'C07 – Débogage pas à pas'
  }, [
    T('a', 3, 'Que fait une stratégie gloutonne à chaque étape ?', ['Elle prend le meilleur choix local, sans jamais revenir en arrière', 'Elle essaie toutes les possibilités', 'Elle coupe le problème en deux'], 'Rapide et simple, mais sans garantie d\'optimum.'),
    T('a', 8, 'Quel est le risque d\'un algorithme glouton ?', ['Un choix bon localement peut être mauvais globalement', 'Il ne termine jamais', 'Il est toujours très lent'], 'Il faut toujours chercher un contre-exemple.'),
    T('a', 6, 'Pour faire le plus d\'activités possible sans chevauchement, laquelle choisit-on en premier ?', ['Celle qui finit le plus tôt', 'Celle qui commence le plus tôt', 'La plus longue'], 'Cette stratégie gloutonne fonctionne ici, et on peut le démontrer.'),
    T('b', 3, 'Quelles sont les trois étapes de « diviser pour régner » ?', ['Diviser, régner, combiner', 'Trier, chercher, copier', 'Boucler, tester, afficher'], 'On coupe en morceaux, on résout chacun, puis on recolle les solutions.'),
    T('b', 4, 'Que doit être vrai de la liste pour une recherche dichotomique ?', ['Elle doit être triée', 'Elle doit contenir moins de 16 éléments', 'Elle doit contenir des nombres premiers'], 'On regarde au milieu, puis on garde la bonne moitié.'),
    T('b', 5, 'Comment fonctionne le tri fusion ?', ['On coupe la liste en deux, on trie chaque moitié, puis on fusionne deux listes triées', 'On échange les voisins jusqu\'à ce que tout soit trié', 'On compare chaque élément à tous les autres'], 'La méthode est récursive.'),
    T('b', 7, 'Quelle méthode est la plus efficace pour trier une grande liste ?', ['Le tri fusion (environ n × log₂ n)', 'Le tri à bulle (environ n²)', 'La recherche séquentielle (n)'], 'La recherche séquentielle sert à chercher, pas à trier.'),
    T('c', 3, 'Que représente le poids d\'une arête dans un graphe ?', ['Une valeur comme des minutes ou des kilomètres', 'Le nombre de sommets voisins', 'La couleur du sommet'], 'Dijkstra cherche le chemin dont la somme des poids est la plus petite.'),
    T('c', 4, 'Quelles distances Dijkstra initialise-t-il au départ ?', ['0 pour la source et ∞ pour les autres', '0 pour tous les sommets', '∞ pour la source'], 'Puis on choisit le sommet non visité le plus proche et on améliore les voisins.'),
    T('c', 6, 'Comment retrouve-t-on le chemin après avoir appliqué Dijkstra ?', ['On garde le précédent de chaque sommet et on remonte depuis l\'arrivée', 'On relit le tableau de haut en bas', 'On refait l\'algorithme à l\'envers'], 'Exemple du cours : A → C → F → E.'),
    T('c', 7, 'Quelle condition les poids doivent-ils respecter pour Dijkstra ?', ['Être positifs', 'Être tous égaux', 'Être des nombres pairs'], 'Dijkstra utilise une idée gloutonne.'),
    T('d', 3, 'Que devient une variable locale à la fin de la fonction ?', ['Elle disparaît', 'Elle devient globale', 'Elle est sauvegardée dans un fichier'], 'La portée est la partie du programme où la variable est visible.'),
    T('d', 5, 'Que fait-on pour modifier une variable globale depuis une fonction ?', ['On la déclare avec le mot-clé global', 'On l\'affecte simplement', 'On la renomme'], 'Sans global, l\'affectation crée une variable locale. Mieux vaut préférer paramètres et return.'),
    T('d', 6, 'Quelle portée utilisent Python et JavaScript ?', ['La portée lexicale, lue dans le texte du programme', 'La portée dynamique, qui dépend de l\'appelant', 'Aucune règle de portée'], 'Certains langages utilisent la portée dynamique : même code, résultat parfois différent.'),
    T('e', 6, 'Pourquoi la récursion convient-elle pour compter les fichiers d\'un dossier ?', ['Un dossier peut contenir d\'autres dossiers : le même problème se répète en plus petit', 'Parce que les fichiers sont triés', 'Parce que Python ne sait pas faire de boucle'], 'Si c\'est un dossier, on recommence à l\'intérieur.'),
    T('e', 7, 'Que dit le cours du Fibonacci récursif ?', ['Il est très lent', 'Il est instantané', 'Il ne marche qu\'en JavaScript'], 'Python limite aussi la profondeur des appels (RecursionError).'),
    T('g', 3, 'Quels sont les trois types d\'erreurs ?', ['Syntaxe, exécution, sémantique', 'Python, Java, C', 'Lecture, écriture, copie'], 'Les erreurs sémantiques (ça tourne, mais le résultat est faux) sont les plus difficiles à trouver.'),
    T('g', 5, 'Quelle erreur classique crée un décalage d\'un dans une boucle ?', ['Écrire <= au lieu de <', 'Oublier un commentaire', 'Utiliser print'], 'Il faut contrôler la première et la dernière itération.'),
    T('g', 6, 'Quelle est la première étape de la méthode de débogage ?', ['Reproduire l\'erreur', 'Réécrire tout le programme', 'Supprimer les tests'], 'Ensuite : lire le message, isoler avec print ou le pas à pas, corriger et retester.')
  ]);
})();
