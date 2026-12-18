(function () {
  var T = RV.T;
  RV.add("jv_canvas", "Piste Canvas (JavaScript)", "🟦", "", { a: "Cours_canvas_piste.pdf|Piste Canvas (JavaScript)" }, [
    T("a", 3, "Où se trouve le point (0, 0) d'un canvas ?", ["En haut à gauche, et y augmente vers le bas", "En bas à gauche", "Au centre"], "On dessine avec ctx : fillStyle choisit la couleur, fillRect(x, y, largeur, hauteur) dessine un rectangle."),
    T("a", 6, "À quoi sert requestAnimationFrame(boucle) ?", ["À rappeler la fonction environ 60 fois par seconde : c'est une animation", "À attendre une seconde", "À arrêter l'animation"], "Pour qu'un objet bouge, sa position doit être dans une variable."),
    T("a", 7, "Que fait x = x + 2 dans la boucle ?", ["L'objet avance de 2 à chaque image", "L'objet double de taille", "L'objet est effacé"], "Comme la boucle tourne ~60 fois par seconde, le carré avance."),
    T("a", 7, "Pourquoi appelle-t-on ctx.clearRect avant de dessiner ?", ["Pour effacer l'image précédente, sinon l'objet laisse une traînée", "Pour changer la couleur", "Pour accélérer le jeu"], "Dans la boucle : on efface, on dessine, on met à jour, on recommence."),
    T("a", 9, "Que fait la fonction update() ?", ["Elle change les données : positions, score", "Elle dessine à l'écran", "Elle écoute la souris uniquement"], "draw() dessine, et la boucle appelle les deux."),
    T("a", 9, "Pourquoi séparer update() et draw() ?", ["Le code est plus lisible, et c'est évalué", "Le jeu va deux fois plus vite", "C'est obligatoire en JavaScript"], "Même structure pour tous les jeux."),
    T("a", 12, "Comment écoute-t-on le clavier ?", ["document.addEventListener('keydown', fonction)", "keyboard.read()", "window.keys()"], "e.key donne la touche. Il faut cliquer sur le jeu pour lui donner le focus."),
    T("a", 15, "Quand deux rectangles se touchent-ils ?", ["Quand leurs intervalles se chevauchent sur x et sur y", "Quand ils ont la même couleur", "Quand l'un est plus grand que l'autre"], "En JavaScript, && signifie « et »."),
    T("a", 15, "À quoi sert Math.random() dans l'exemple de la pièce ?", ["À déplacer la pièce ailleurs une fois prise", "À calculer le score", "À arrêter le jeu"], "Quand le joueur touche la pièce : score + 1."),
    T("a", 18, "Quels sont les trois états du jeu dans le cours ?", ["menu, jeu, fin", "début, milieu, fin", "jouer, quitter, sauvegarder"], "Une variable etat dit où on est, et la boucle fait if / else if."),
    T("a", 21, "Que fait for(var i=0; i<5; i++) ?", ["Répète 5 fois, avec i = 0, 1, 2, 3, 4", "Répète 6 fois", "Répète à l'infini"], "i part de 0, la boucle continue tant que i<5, et i augmente de 1 à chaque tour."),
    T("a", 24, "Comment définit-on une fonction en JavaScript ?", ["function nom(paramètres){ … }", "def nom(paramètres):", "func nom():"], "On la définit une fois et on l'appelle autant de fois qu'on veut."),
    T("a", 24, "Quel symbole commence un commentaire en JavaScript ?", ["//", "#", "--"], "Les commentaires expliquent le code, et ils sont évalués.")
  ]);
})();
