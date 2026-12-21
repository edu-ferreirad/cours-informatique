/* Banque de questions : Affiche : GIMP et résolution. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("affiche", "Affiche : GIMP et résolution", "🖼️", "projet-film/1-affiche/", {"a": "12._Cours_intro_gimp.pdf", "b": "1.5_Tutoriel_Gimp.pdf", "c": "1.6_Resolution_et_impression.pdf"}, [
    T("a", 4, "Qu'est-ce qu'un calque dans GIMP ?", ["Un élément transparent que l'on peut mettre sur une image", "Une extension de fichier", "Une couleur de remplissage"], "Les calques s'empilent comme des feuilles transparentes."),
    T("a", 4, "De quoi est composée une image ?", ["De petits carrés : les pixels", "De lignes seulement", "De calques seulement"], "Une image est une grille de pixels, avec une extension comme .png ou .jpg."),
    T("a", 8, "Comment change-t-on la taille réelle d'une image ?", ["Image => Échelle et taille de l'image", "Avec le zoom à droite", "Fichier => Ouvrir"], "Le zoom ne touche pas à la taille réelle de l'image."),
    T("a", 9, "Quel outil permet de recadrer une image ?", ["Outils de transformation => Découpage", "Retourner", "Tracer une ligne"], "On sélectionne la partie à garder puis on valide."),
    T("a", 10, "Comment inverser une image comme dans un miroir ?", ["Image => Transformation => Miroir", "Image => Transformer => Rotation", "Fichier => Exporter sous"], "La rotation, elle, fait tourner l'image."),
    T("a", 12, "Comment tracer une ligne droite avec un outil de dessin ?", ["Maintenir Majuscule et cliquer là où le trait doit finir", "Maintenir Ctrl pendant le tracé", "Double-cliquer sur l'image"], "On prend un outil de dessin, on appuie sur Majuscule et on clique."),
    T("b", 2, "Dans quel format se sauvegardent les projets GIMP ?", [".xcf", ".png", ".docx"], "Fichier => Enregistrer sous crée un .xcf qui garde les calques."),
    T("b", 3, "Quelle commande permet d'obtenir une image PNG ?", ["Fichier => Exporter sous", "Fichier => Enregistrer sous", "Image => Échelle et taille de l'image"], "Exporter crée l'image finale ; enregistrer garde le projet modifiable."),
    T("b", 4, "Que ne faut-il pas oublier pour valider une action dans GIMP ?", ["Appuyer sur Entrée", "Fermer le logiciel", "Changer de calque"], "Tant qu'on ne change pas d'outil, on reste avec l'outil actuel."),
    T("c", 4, "Que signifie ppp ?", ["Pixels par pouce", "Pages par pochette", "Photos par page"], "C'est le nombre de pixels imprimés sur chaque pouce de papier (2,54 cm)."),
    T("c", 4, "Quelle résolution convient pour une affiche tenue en main ?", ["300 ppp", "10 ppp", "1 ppp"], "150 ppp peut suffire pour une grande affiche vue de loin."),
    T("c", 5, "À 300 ppp, quelle taille imprimée donne une image de 2480 × 3508 px ?", ["21 × 29,7 cm (A4)", "9,1 × 6,1 cm", "42 × 59,4 cm"], "Taille en cm = pixels ÷ ppp × 2,54."),
    T("c", 6, "Que se passe-t-il quand on agrandit trop une image ?", ["Elle devient floue ou pixélisée", "Elle devient plus nette", "Rien du tout"], "GIMP doit inventer des pixels. Mieux vaut partir d'une grande image."),
    T("c", 7, "Quel format est compressé avec perte ?", [".jpg", ".png", ".xcf"], "Le JPG est léger mais perd des détails ; le PNG est sans perte."),
    T("c", 8, "Quelle taille minimale pour l'affiche ?", ["1080 × 720 px", "100 × 100 px", "640 × 480 px"], "L'affiche doit aussi être imprimable."),
    T("c", 8, "Quels fichiers rend-on pour l'affiche ?", ["Un PNG et un XCF", "Un seul JPG", "Un PDF et un DOCX"], "Le PNG pour montrer l'affiche, le XCF pour pouvoir la modifier."),
    VF("c", 8, "Quand on prend une image sur Internet, on doit citer sa source.", true, "La source de chaque image est citée.")
  ]);
})();
