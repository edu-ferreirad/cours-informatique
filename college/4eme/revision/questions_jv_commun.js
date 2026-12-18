(function () {
  var T = RV.T;
  RV.add("jv_commun", "Boucle de jeu et projet", "🎮", "", {
    a: "Cours_Module4_Jeu_video_lancement.pdf|Lancement du module", b: "Cours_commun_boucle_code_projet.pdf|La boucle de jeu, le code et le projet", c: "Fiche_projet_cahier_des_charges.pdf|Fiche projet"
  }, [
    T("a", 3, "Quel est l'objectif du module ?", ["Programmer un jeu vidéo 2D ou 3D de petite envergure en réutilisant variables, if, boucles et fonctions", "Apprendre un seul langage par cœur", "Jouer à des jeux vidéo en classe"], "Un semestre : on va vite et tu travailles en autonomie."),
    T("a", 4, "Quelles sont les trois pistes au choix ?", ["Canvas JavaScript, Pygame (Python), Blender → Godot", "Scratch, Excel, Word", "C, Java, PHP"], "Même exigences et même grille pour les trois pistes."),
    T("a", 6, "Où trouve-t-on tous les critères d'évaluation ?", ["Sur le site du module, onglet « Critères »", "Ils restent secrets jusqu'à l'oral", "Dans un mail envoyé le dernier jour"], "Le cours le dit : pas de surprise."),
    T("a", 7, "Quelle bonne pratique de sauvegarde le cours demande-t-il ?", ["Enregistrer souvent en versions (jeu_v1, jeu_v2…) et copier sur clé USB ou cloud à chaque séance", "Garder un seul fichier sur le bureau", "Sauvegarder une fois, à la fin du projet"], "Dossier NOM_Prénom_Jeu, et export de la sauvegarde depuis le site."),
    T("b", 3, "Quelles sont les trois étapes de la boucle de jeu ?", ["Événements, mise à jour, dessin", "Menu, jeu, fin", "Chargement, compilation, exécution"], "Elle se répète environ 60 fois par seconde."),
    T("b", 3, "Que fait-on à l'étape « mise à jour » ?", ["On déplace les objets, teste les collisions et change le score", "On lit le clavier et la souris", "On efface l'écran et on redessine"], "Lire les touches, c'est l'étape « événements » ; redessiner, c'est l'étape « dessin »."),
    T("b", 4, "À quoi sert une variable d'état ?", ["À dire où l'on est : menu, jeu, pause ou fin", "À stocker le score", "À donner la vitesse du joueur"], "La boucle fait if / elif / else selon l'état."),
    T("b", 4, "Que faut-il faire pour permettre de rejouer ?", ["Repasser de « fin » à « menu » en réinitialisant les variables", "Relancer l'ordinateur", "Supprimer la boucle de jeu"], "Menu, jeu et fin sont trois états de la même boucle."),
    T("b", 5, "Quel nom de variable le cours recommande-t-il ?", ["vitesse_joueur", "v2", "x1y"], "Des noms clairs. Une fonction = une tâche."),
    T("b", 5, "Que doit expliquer un commentaire ?", ["Le pourquoi, sans répéter le code", "Chaque ligne mot à mot", "Uniquement le nom de l'auteur"], "Les commentaires sont évalués."),
    T("b", 6, "Que fait-on d'abord face à un bug ?", ["Lire le message d'erreur : il indique la ligne", "Réécrire tout le programme", "Supprimer la fonction"], "Ensuite : tester une petite chose à la fois, afficher des valeurs (print, console.log) et noter le bug résolu dans le cahier de suivi."),
    T("b", 7, "Que faut-il définir dans le cahier des charges avant de rêver aux bonus ?", ["Trois fonctionnalités minimales", "Vingt idées de bonus", "Le code complet"], "Jalon 1 (sem. 5) : cahier des charges. Jalon 2 (sem. 8) : menu + déplacement. Jalon 3 (sem. 12) : jeu complet."),
    T("c", 1, "Que doit contenir au minimum un jeu ?", ["Un menu, un objet qui se déplace, une interaction ou collision, un score ou un objectif, une fin de partie", "Des graphismes en 3D", "Un mode multijoueur"], "Mieux vaut un jeu simple qui marche qu'un grand jeu inachevé."),
    T("b", 8, "Comment se déroule l'oral ?", ["Environ 10 minutes : démonstration, explication d'un extrait de code tiré au sort, questions, bilan", "Un QCM de 10 questions", "Une présentation sans montrer le code"], "L'extrait est tiré au sort : il faut comprendre tout son code.")
  ]);
})();
