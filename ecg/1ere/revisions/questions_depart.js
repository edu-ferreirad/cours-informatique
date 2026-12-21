/* Banque de questions : Départ : arborescence et rendu. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("depart", "Départ : arborescence et rendu", "🎞️", "projet-film/0-depart/", {"a": "0.1_Le_projet_Je_lance_mon_film.pdf", "b": "0.2_Ranger_et_rendre_son_travail.pdf", "c": "3.1_Cours_sur_la_classification.pdf"}, [
    T("a", 3, "Dans « Je lance mon film », que représente chaque travail de l'année ?", ["Un maillon d'une même chaîne : le suivant réutilise le précédent", "Un projet indépendant des autres", "Un exercice sans lien avec le film"], "Le film reste le même du début à la fin : l'affiche, le dossier, le budget et la présentation s'enchaînent."),
    T("a", 4, "Quel outil sert à créer l'affiche du film ?", ["GIMP", "Impress", "Calc"], "L'affiche est le maillon 1 et se réalise avec GIMP."),
    T("a", 4, "Quel maillon se réalise avec le tableur ?", ["Le budget", "L'affiche", "La présentation"], "Le budget (maillon 3) se construit dans le tableur."),
    T("a", 5, "Quels sont les deux satellites du projet ?", ["La cryptographie et Python Turtle", "GIMP et le tableur", "Le budget et la présentation"], "Les satellites tournent autour du même film : le code secret et le dessin Turtle."),
    T("a", 6, "Le budget détaille quelle section du dossier ?", ["Le plan financier", "Le résumé", "Les sources"], "Le tableur détaille le plan financier annoncé dans le dossier."),
    VF("a", 7, "On peut utiliser autant de polices de caractères qu'on veut dans les travaux du projet.", false, "Deux polices de caractères au maximum, pour tous les maillons."),
    T("b", 3, "Qu'est-ce qu'une arborescence ?", ["Des dossiers rangés en niveaux, du général au particulier", "Une liste alphabétique de tous les fichiers", "Une copie de sauvegarde"], "Un dossier contient des fichiers et d'autres dossiers : on retrouve tout sans chercher."),
    T("b", 5, "Quel nom de fichier est le plus pertinent ?", ["affiche_monfilm_v2.xcf", "Sans titre 1.xcf", "FINAL final (2).xcf"], "Un bon nom se comprend sans ouvrir le fichier, sans espaces ni caractères spéciaux."),
    T("b", 6, "Quelle extension correspond à un projet GIMP modifiable ?", [".xcf", ".png", ".pdf"], "Le .xcf garde les calques. Le .png est l'image exportée."),
    T("b", 6, "Quelle extension correspond à un programme Python ?", [".py", ".ods", ".png"], ".ods est un classeur du tableur, .png une image."),
    T("b", 7, "Que vérifie-t-on avant d'envoyer un e-mail de rendu ?", ["Que le fichier s'ouvre et que c'est la bonne version", "Que le fichier est le plus lourd possible", "Rien, on envoie tout de suite"], "On contrôle aussi les formats demandés et l'heure limite."),
    VF("b", 7, "Envoyer son travail après l'heure limite ne change rien à la note.", false, "Un retard entraîne une pénalité."),
    T("c", 2, "À quoi sert la classification ?", ["À organiser le travail", "À accélérer l'ordinateur", "À compresser les fichiers"], "L'exemple du cinéma : classer les films par genre pour les retrouver.")
  ]);
})();
