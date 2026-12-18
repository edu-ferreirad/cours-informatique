(function () {
  var T = RV.T;
  RV.add("jv_pygame", "Piste Pygame (Python)", "🐍", "", { a: "Cours_pygame_piste.pdf|Piste Pygame (Python)" }, [
    T("a", 3, "Quelle forme a toujours un programme Pygame ?", ["On ouvre une fenêtre, puis une boucle répète événements, mise à jour et dessin", "Un seul bloc de code sans boucle", "Un fichier HTML ouvert dans le navigateur"], "On programme cette piste avec Thonny."),
    T("a", 3, "Quelle instruction dessine un rectangle ?", ["pygame.draw.rect(ecran, couleur, (x, y, largeur, hauteur))", "ecran.fillRect(x, y)", "pygame.rect(x, y)"], "Les couleurs sont données en (rouge, vert, bleu)."),
    T("a", 6, "Où place-t-on x = x + 2 pour faire avancer un objet ?", ["Dans la partie « mise à jour » de la boucle", "Avant pygame.init()", "Dans le dessin uniquement"], "La boucle tourne 60 fois par seconde, donc le carré avance."),
    T("a", 9, "Comment teste-t-on qu'une touche est enfoncée ?", ["pygame.key.get_pressed(), puis touches[pygame.K_LEFT]", "input()", "print(touche)"], "touches[pygame.K_LEFT] vaut vrai tant que la flèche gauche est appuyée."),
    T("a", 9, "Pourquoi l'indentation est-elle cruciale en Pygame ?", ["Ce qui est décalé fait partie de la boucle ou du if", "Elle sert seulement à la décoration", "Pygame l'ignore"], "Les 4 espaces comptent."),
    T("a", 12, "Que fait colliderect ?", ["Dit si deux rectangles pygame.Rect se touchent", "Dessine un rectangle", "Déplace un rectangle"], "Un Rect a des attributs .x et .y."),
    T("a", 12, "Comment la pièce réapparaît-elle ailleurs ?", ["Avec random.randint", "Avec pygame.move", "Elle ne réapparaît pas"], "Le score augmente aussi."),
    T("a", 12, "À quoi sert police.render ?", ["À créer l'image d'un texte à afficher", "À effacer le texte", "À changer la police du système"], "Le texte s'affiche ensuite à l'écran."),
    T("a", 15, "Que fait la touche Espace dans le squelette du cours ?", ["Elle change l'état du jeu : menu, jeu, fin", "Elle quitte le jeu", "Elle met le jeu en pause"], "Garde ce fichier comme point de départ de ton projet."),
    T("a", 18, "Que donne for i in range(5) ?", ["i = 0, 1, 2, 3, 4", "i = 1 à 5", "i = 0 à 5"], "Ce qui est décalé est répété."),
    T("a", 21, "Comment définit-on une fonction en Python ?", ["def nom(paramètres):", "function nom(paramètres)", "func nom():"], "Les commentaires commencent par #.")
  ]);
})();
