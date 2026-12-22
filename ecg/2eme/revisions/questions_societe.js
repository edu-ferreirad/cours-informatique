/* Banque de questions : Société : vrai, droits, écologie. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("societe", "Société : vrai, droits, écologie", "🌍", "satellites/societe/", {"a": "Cours_Societe.pdf"}, [
    T("a", 3, "Quelles sont les cinq questions pour vérifier une information ?", ["Qui, quand, preuve, qui d'autre, qui y gagne", "Quoi, où, combien, comment, pourquoi", "Quand, où, avec qui, combien, quel prix"], "Critères : auteur, date, sources, but, adresse."),
    T("a", 3, "Comment retrouver l'origine d'une image ?", ["Par une recherche d'image inversée", "En zoomant", "En changeant son format"], "Le recoupement avec d'autres sources aide aussi."),
    T("a", 4, "Combien de données personnelles faut-il collecter ?", ["Le minimum", "Le maximum", "Aucune règle"], "On règle aussi la confidentialité."),
    T("a", 5, "Combien de temps les informations publiées restent-elles en ligne ?", ["Longtemps", "Un jour", "Une semaine"], "On utilise un pseudo sans données personnelles."),
    T("a", 6, "Que faire pour faire retirer un contenu ?", ["Demander le retrait à la plateforme", "Supprimer son compte", "Attendre"], "Signaler et garder des preuves."),
    T("a", 7, "Comment calcule-t-on l'énergie en kWh ?", ["kW × heures", "kW ÷ heures", "kW + heures"], "C'est la formule de la feuille Logistique."),
    T("a", 7, "Quelle étape pèse le plus lourd dans l'impact écologique ?", ["La fabrication", "L'utilisation", "Le recyclage"], "Recycler et réutiliser réduit l'impact."),
    T("a", 8, "À partir de quand une œuvre est-elle protégée ?", ["Dès sa création", "Dès son dépôt", "Dès sa publication"], "Creative Commons : BY, BY-SA, BY-NC, BY-ND."),
    T("a", 8, "Que contient un crédit d'image ?", ["Titre, auteur, source, licence", "Seulement le nom", "Seulement la date"], "Les licences peuvent être libres ou restrictives."),
    T("a", 9, "Qu'appelle-t-on piratage ?", ["La copie illégale", "La vente d'ordinateurs", "Un virus"], "Diffamation, calomnie, injure : Code pénal suisse."),
    VF("a", 9, "Un message publié en ligne reste privé.", false, "Un message en ligne est public.")
  ]);
})();
