(function () {
  var T = RV.T;
  RV.add("crypto10", "Cryptologie", "🔐", "", { a: "5. Cours de cryptologie.pdf|Cours de cryptographie" }, [
    T("a", 3, "Quelles sont les deux branches de la cryptologie ?", ["La cryptographie et la cryptanalyse", "Le chiffrement seul", "Le hachage et la compression"], "La cryptographie protège l'information, la cryptanalyse essaie de casser la protection."),
    T("a", 3, "Quels sont les trois buts de la cryptographie ?", ["Confidentialité, intégrité, authentification", "Vitesse, taille, coût", "Sauvegarde, copie, archivage"], "Confidentialité : seul le destinataire lit. Intégrité : le message n'est pas modifié. Authentification : l'expéditeur est vérifié."),
    T("a", 4, "Comment fonctionne le chiffre de César ?", ["Chaque lettre est décalée d'un nombre fixe dans l'alphabet", "Les lettres sont rangées dans une grille de lettres", "Le message est écrit sur une bande enroulée"], "Avec un décalage de 3, A devient D."),
    T("a", 5, "Le chiffre ADFGVX combine…", ["Une substitution et une transposition", "Seulement un décalage", "Aucun chiffrement"], "Les lettres sont remplacées, puis leurs positions sont mélangées."),
    T("a", 6, "Le scytale est un chiffre de…", ["Transposition : les lettres sont déplacées", "Substitution : les lettres sont remplacées", "Hachage"], "Le texte clair garde les mêmes lettres, mais leur ordre change."),
    T("a", 6, "Avec 21 lettres, pourquoi essaie-t-on des grilles comme 2×11, 3×7 ou 5×5 ?", ["Pour placer toutes les lettres, puis lire dans l'autre sens et voir si un texte clair apparaît", "Parce que 21 est un nombre premier", "Pour compter les voyelles"], "On remplit ligne par ligne, puis on lit colonne par colonne."),
    T("a", 9, "Quelles conditions doit remplir un bon chiffre ?", ["Facile à utiliser sans ordinateur, très sûr et réutilisable plusieurs fois", "Très long et compliqué à écrire", "Valable une seule fois"], "Le texte en clair ne doit pas être retrouvé par quelqu'un qui intercepte le message.")
  ]);
})();
