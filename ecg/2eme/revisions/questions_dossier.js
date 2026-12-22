/* Banque de questions : Dossier : traitement de texte. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("dossier", "Dossier : traitement de texte", "📝", "projet-ecg-cup/2-dossier/", {"a": "Cours_Texte.pdf", "b": "Texte_W8_eleve.pdf"}, [
    T("a", 3, "Quel format est figé et lisible partout ?", ["pdf", "odt", "docx"], "Le txt est du texte seul, sans mise en forme."),
    T("a", 3, "Quel format contient du texte seul, sans mise en forme ?", ["txt", "pdf", "docx"], "Le pdf est figé, lisible partout."),
    T("a", 4, "Que faut-il éviter pour décaler du texte ?", ["Les espaces et les lignes vides", "Les retraits", "Les espacements"], "On utilise retraits, espacements et tabulations."),
    T("a", 5, "Quel raccourci insère un saut de page ?", ["Ctrl + Entrée", "Ctrl + S", "Ctrl + P"], "Les marges du cours : haut 2,5, bas 2, gauche 3, droite 2 cm."),
    T("a", 5, "Quelle est la marge gauche donnée dans le cours ?", ["3 cm", "2 cm", "2,5 cm"], "Haut 2,5 ; bas 2 ; gauche 3 ; droite 2 cm."),
    T("a", 6, "Comment écrire « Page X sur Y » ?", ["Avec des champs automatiques", "En le tapant à la main", "En le copiant"], "Une page de titre peut avoir un style de page différent."),
    T("a", 7, "À quoi servent les points de suite ?", ["À relier un titre à une valeur : sommaire, programme", "À colorer le texte", "À couper les mots"], "On les place avec une tabulation."),
    T("a", 8, "À quoi sert l'ancrage d'une image ?", ["La rattacher au paragraphe ou à la page", "La colorier", "L'exporter"], "Pense aussi à l'ordre des objets."),
    T("a", 9, "Que se passe-t-il quand on modifie un style ?", ["Tout ce qui l'utilise change d'un coup", "Seul un paragraphe change", "Rien"], "Titre 1, Titre 2 et Corps de texte sont des styles prédéfinis."),
    T("a", 10, "Sur quoi repose la table des matières ?", ["Les styles de titres", "La taille de la police", "Les numéros tapés"], "Un titre fait à la main est absent de la table."),
    T("a", 10, "Un titre mis en forme à la main apparaît-il dans la table ?", ["Non", "Oui", "Seulement en gras"], "Mise à jour : clic droit, Mettre à jour."),
    VF("a", 11, "Le correcteur orthographique comprend le sens des phrases.", false, "Il ne comprend pas le sens : toujours relire."),
    T("a", 12, "Combien de pages pour le dossier du tournoi ?", ["6 à 8", "1 à 2", "20"], "Les sections sont imposées."),
    T("b", 1, "Pour la section Résultats du dossier, quel document utilises-tu ?", ["Le tableau de résultats fourni", "Ton classeur de tableur", "Un tableau inventé"], "Le tableau est fourni : le classeur n'est construit qu'après, dans le chapitre Tableur.")
  ]);
})();
