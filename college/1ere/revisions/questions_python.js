(function () {
  var T = RV.T, VF = RV.VF;
  RV.add('python', 'Python', '🐍', '../1ere/cours-exercices/python/', {
    a: '10. Eléments de base de programmation - Python.pdf', b: '11. Structure conditionnelle-Python.pdf',
    c: '12. Structure conditionnelle multiple - Python.pdf', d: '13. Boucle-Python.pdf', e: '14. Fonction- Python.pdf',
    g: '14.1 Cours de débogage.pdf', h: '15.Turtle-Intro.pdf', i: '16. Python - Turtle-Formes.pdf', j: '17. Python - Turtle-Transformation.pdf'
  }, [
    T('a', 5, 'Quel symbole introduit un commentaire sur une ligne en Python ?', ['#', '//', '<!-- -->'], 'Tout ce qui suit # sur la ligne est ignoré par l\'interpréteur.'),
    T('a', 6, 'À quoi sert l\'indentation en Python ?', ['À délimiter les blocs d\'instructions', 'Uniquement à rendre le code plus joli', 'À écrire un commentaire'], 'Le décalage des lignes définit les blocs (après if, while, def…). Une mauvaise indentation provoque une erreur.'),
    T('a', 8, 'Que fait input(\'Entrez un pays : \') ?', ['Demande une saisie à l\'utilisateur et la renvoie', 'Affiche le texte sans rien attendre', 'Déclare une variable de type nombre'], 'input demande une saisie, print affiche un résultat.'),
    T('a', 7, 'Quel opérateur donne le reste d\'une division entière ?', ['%', '/', '*'], 'a % b renvoie le reste : 7 % 3 vaut 1.'),
    T('b', 4, 'Une condition (if) produit quel type de résultat ?', ['Un booléen : vrai ou faux', 'Un nombre entier', 'Une chaîne de caractères'], 'La condition repose sur une comparaison dont le résultat est vrai ou faux.'),
    T('b', 5, 'En Python, comment écrit-on « et », « ou », « non » ?', ['and, or, not', '&&, ||, !', 'et, ou, non'], 'Python utilise and, or, not. Les symboles && et || sont ceux d\'autres langages (JavaScript, Java).'),
    T('b', 5, 'Que vaut False and (True or True) ?', ['False', 'True', 'Une erreur'], 'Les parenthèses passent d\'abord : (True or True) = True, puis False and True = False. D\'où l\'importance des parenthèses.'),
    T('b', 7, 'Quelle est la bonne suite d\'étapes pour une saisie suivie d\'un if ?', ['Initialiser la variable, l\'affecter à la saisie, écrire le if', 'Écrire le if, puis initialiser la variable', 'Afficher, puis déclarer la variable'], 'Étapes du cours : 1) initialiser, 2) affecter à l\'entrée de l\'utilisateur, 3) implémenter le if.'),
    T('c', 9, 'Pour tester si un nombre est négatif, nul ou positif, quelle structure utilise-t-on ?', ['if … elif … else', 'for … in range', 'def …'], 'Une structure conditionnelle multiple enchaîne plusieurs conditions.'),
    T('d', 4, 'Que faut-il pour une boucle ?', ['Une variable de pilotage initialisée, une condition d\'arrêt, une mise à jour de la variable et des instructions', 'Seulement des instructions à répéter', 'Seulement une condition d\'arrêt'], 'Ce sont les quatre éléments listés dans le cours.'),
    T('d', 4, 'Dans while x > 0, que se passe-t-il si x n\'est jamais modifié ?', ['Boucle infinie', 'La boucle s\'exécute une seule fois', 'Python corrige tout seul'], 'Sans mise à jour de la variable de pilotage, la condition d\'arrêt n\'est jamais atteinte.'),
    T('d', 6, 'Que fait for i in range(3): print(i) ?', ['Affiche 0, 1 puis 2', 'Affiche 1, 2 puis 3', 'Affiche 3'], 'range(3) donne 0, 1, 2 : on commence à 0 et on s\'arrête avant 3.'),
    T('e', 3, 'Quel mot-clé crée une fonction en Python ?', ['def', 'function', 'fun'], 'On écrit def nom_fonction(paramètres): suivi du bloc d\'instructions.'),
    T('e', 4, 'Que faut-il pour une fonction ?', ['Un nom (différent de toute autre variable ou fonction), des paramètres et une séquence d\'instructions', 'Seulement un nom', 'Un nom identique à celui d\'une variable existante'], 'Le nom doit être unique.'),
    T('e', 6, 'Après avoir défini une fonction, que faut-il faire pour qu\'elle s\'exécute ?', ['L\'appeler, par exemple ndp()', 'Rien : elle s\'exécute toute seule', 'La redéfinir à chaque fois'], 'Définir n\'exécute rien : l\'appel déclenche la fonction.'),
    T('g', 3, 'Qu\'est-ce que le débogage ?', ['Détecter et diagnostiquer les erreurs dans les logiciels', 'Accélérer un programme', 'Traduire un programme dans une autre langue'], 'Définition du cours.'),
    T('g', 4, 'Quel est un bon conseil de débogage ?', ['Exécuter le code à chaque petit changement et bien lire les messages d\'erreur', 'Écrire 200 lignes puis tester', 'Ignorer les messages d\'erreur'], 'Tester souvent et lire les erreurs permet de localiser vite le problème.'),
    T('g', 4, 'En quoi consiste la recherche dichotomique avec des points d\'arrêt ?', ['À couper le code en deux pour localiser la partie qui contient l\'erreur', 'À relire toutes les lignes une par une', 'À supprimer le code'], 'On vérifie à mi-chemin : l\'erreur est avant ou après, et on recommence dans la bonne moitié.'),
    T('h', 8, 'Quelle ligne permet d\'utiliser la bibliothèque de dessin ?', ['import turtle', 'include turtle', 'use turtle'], 'Après l\'import, on règle la fenêtre (setup, title, bgcolor) puis on dessine.'),
    T('i', 5, 'Quelle instruction lève le crayon pour se déplacer sans dessiner ?', ['turtle.up()', 'turtle.down()', 'turtle.clear()'], 'up lève le crayon, down l\'abaisse, clear nettoie l\'écran.'),
    T('i', 4, 'Après turtle.goto(100, 100) puis turtle.setx(20), où se trouve le crayon ?', ['En (20, 100)', 'En (100, 20)', 'En (20, 20)'], 'setx ne change que l\'abscisse x ; y reste à 100.'),
    T('i', 6, 'Que trace turtle.circle(70, 180) ?', ['Un demi-cercle de rayon 70 px', 'Un cercle complet de 70 px de diamètre', 'Un arc de 70 degrés'], 'Le premier paramètre est le rayon, le second l\'angle de l\'arc.'),
    T('i', 8, 'Comment remplir un carré de rouge ?', ['fillcolor(\'red\'), begin_fill(), le tracé, puis end_fill()', 'Seulement pencolor(\'red\')', 'end_fill() avant le tracé'], 'begin_fill et end_fill encadrent le contour à remplir.'),
    T('j', 4, 'Quelle instruction demande un texte à l\'utilisateur dans la fenêtre Turtle ?', ['turtle.textinput(\'titre\', \'texte\')', 'turtle.write(\'texte\')', 'turtle.circle(\'texte\')'], 'write affiche du texte, textinput en demande.')
  ]);
})();
