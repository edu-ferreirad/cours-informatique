/* Banque de questions : Animation : Python Turtle. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("python", "Animation : Python Turtle", "🐢", "satellites/python-turtle/", {"a": "13._Boucle-Python.pdf", "b": "14._Fonction-_Python.pdf", "c": "14.1_Cours_de_debogage.pdf", "d": "15.Turtle-Intro.pdf", "e": "16._Python_-_Turtle-Formes.pdf", "f": "17._Python_-_Turtle-Transformation.pdf", "g": "P.1_Projet_Turtle_et_oral.pdf"}, [
    T("a", 4, "À quoi sert une boucle ?", ["À répéter une séquence d'instructions", "À afficher du texte", "À créer une image"], "La sortie est définie par une condition choisie par le programmeur."),
    T("b", 4, "Que nécessite une fonction ?", ["Un nom, des paramètres et des instructions", "Seulement une image", "Un fichier"], "Elle réunit une séquence d'instructions sous un nom."),
    T("b", 6, "Quel mot-clé définit une fonction en Python ?", ["def", "for", "import"], "On écrit def, puis le nom, puis les instructions."),
    T("c", 3, "Qu'est-ce que le débogage ?", ["Détecter et diagnostiquer les erreurs", "Écrire un programme", "Compresser un programme"], "On cherche pourquoi le programme ne fait pas ce qu'on veut."),
    T("c", 4, "Quel conseil aide à déboguer ?", ["Exécuter son code à chaque petit changement", "Tout écrire sans tester", "Ignorer les messages d'erreur"], "Utiliser aussi print et lire les messages d'erreur."),
    T("d", 4, "À quoi sert Turtle ?", ["À dessiner des éléments graphiques", "À jouer de la musique", "À envoyer des e-mails"], "La taille de la fenêtre est personnalisable."),
    T("e", 5, "Que fait turtle.up() ?", ["Lève le crayon", "Efface l'écran", "Fait avancer la tortue"], "down() baisse le crayon pour recommencer à dessiner."),
    T("e", 6, "Que fait turtle.circle(120) ?", ["Trace un cercle de rayon 120 px", "Trace un carré", "Efface le dessin"], "On peut aussi tracer un arc avec un deuxième paramètre."),
    T("e", 7, "Quelles instructions encadrent un remplissage ?", ["begin_fill() et end_fill()", "up() et down()", "clear() et goto()"], "On choisit la couleur avec fillcolor()."),
    T("e", 8, "Que dessine : for i in range(4): forward(120) puis left(90) ?", ["Un carré", "Un triangle", "Un cercle"], "Quatre côtés égaux et quatre angles de 90 degrés."),
    T("f", 3, "Quelle méthode écrit du texte ?", ["turtle.write()", "turtle.text()", "turtle.print()"], "On peut régler la police avec font."),
    T("g", 3, "Si on rend plusieurs fichiers, lequel est évalué ?", ["Le premier rendu", "Le dernier", "Le meilleur"], "Mieux vaut tester avant de rendre."),
    T("g", 4, "Combien de méthodes de dessin Turtle différentes sont demandées ?", ["10", "3", "1"], "Elles doivent être différentes."),
    T("g", 4, "Quelles structures le projet exige-t-il ?", ["Une boucle for et une fonction", "Un while et une classe", "Aucune"], "Le code doit aussi être commenté."),
    T("g", 7, "Comment utilise-t-on une fonction après l'avoir définie ?", ["On l'appelle par son nom, avec ses valeurs", "On l'écrit avec for", "On ne peut pas la réutiliser"], "carre(100) puis carre(50) : le paramètre change la taille."),
    T("g", 10, "Comment commence un commentaire en Python ?", ["Par #", "Par //", "Par %"], "Python ignore tout ce qui suit le #."),
    T("g", 12, "Que faut-il prévoir pour l'oral ?", ["Expliquer sa boucle, sa fonction et les méthodes utilisées", "Réciter tout le cours", "Ne rien préparer"], "On peut aussi raconter un bug rencontré et comment on l'a corrigé.")
  ]);
})();
