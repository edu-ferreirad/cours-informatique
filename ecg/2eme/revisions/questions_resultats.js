/* Banque de questions : Résultats : tableur. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("resultats", "Résultats : tableur", "📊", "projet-ecg-cup/2-resultats/", {"a": "Cours_Tableur_ECG_Cup.pdf", "b": "Tableur_T9_fiche.pdf", "c": "Tableur_T10_fiche.pdf", "d": "Tableur_T11_fiche.pdf", "e": "Tableur_T12_fiche.pdf", "f": "Projet_tableur_ECG_Cup_consignes.pdf"}, [
    T("a", 3, "Que désigne C4:D27 ?", ["Une plage de cellules", "Une seule cellule", "Une formule"], "Une cellule = une colonne + une ligne, par exemple E4."),
    T("a", 4, "Comment s'aligne un nombre par défaut ?", ["À droite", "À gauche", "Au centre"], "Le texte s'aligne à gauche."),
    T("a", 4, "Par quoi commence toujours une formule ?", ["Le signe =", "Le signe +", "Le signe $"], "Le tableur recalcule tout seul quand une donnée change."),
    T("a", 6, "Quel signe sépare les arguments d'une fonction ?", ["Le point-virgule", "La virgule", "Les deux-points"], "=SOMME(E4:F27) : les deux-points désignent une plage."),
    T("a", 7, "=SI(E4>F4;3;SI(E4=F4;1;0)) : combien en cas d'égalité ?", ["1", "3", "0"], "3 pour une victoire, 1 pour un nul, 0 pour une défaite."),
    T("a", 9, "Que fige l'adresse $B$4 ?", ["La colonne et la ligne", "Seulement la colonne", "Seulement la ligne"], "La touche F4 bascule entre les types d'adressage."),
    T("a", 9, "Quelle touche bascule le type d'adressage ?", ["F4", "F2", "F5"], "B4 relative, $B4 colonne fixe, B$4 ligne fixe."),
    T("a", 10, "Quelle fonction compte les cellules qui remplissent un critère ?", ["NB.SI", "SOMME.SI", "MOYENNE.SI"], "SOMME.SI additionne, MOYENNE.SI fait la moyenne."),
    T("a", 11, "Que donne RANG en cas d'égalité ?", ["Le même rang, puis un saut", "Deux rangs différents", "Une erreur"], "Le départage utilise un indice."),
    T("a", 12, "Quel graphique pour des parts d'un tout ?", ["Secteurs", "Colonnes", "Courbe"], "Courbe pour une évolution dans le temps."),
    T("a", 12, "Quel graphique pour une évolution dans le temps ?", ["Courbe", "Secteurs", "Colonnes"], "Colonnes pour comparer des valeurs."),
    T("a", 15, "Où place-t-on tous les nombres d'un modèle ?", ["Dans une feuille Paramètres", "Dans chaque formule", "Dans les titres"], "On change un paramètre : tout se recalcule."),
    T("b", 3, "Que faut-il sélectionner avant de trier ?", ["Toute la plage", "Une seule colonne", "Les titres seulement"], "Trier une colonne seule mélange les lignes."),
    T("b", 4, "Que fait un filtre automatique ?", ["Il masque les lignes qui ne conviennent pas", "Il supprime les lignes", "Il trie les lignes"], "Retirer le filtre fait tout réapparaître."),
    T("b", 5, "À quoi sert de figer les lignes de titres ?", ["À les garder visibles quand on défile", "À les protéger", "À les imprimer"], "Affichage => Figer les lignes et les colonnes."),
    T("c", 3, "Que change une mise en forme conditionnelle ?", ["La couleur selon la valeur", "La valeur selon la couleur", "La largeur des colonnes"], "Elle se recalcule avec les données."),
    T("c", 5, "À quoi sert la validité des données ?", ["À limiter la saisie, par exemple avec une liste déroulante", "À calculer une somme", "À figer les titres"], "Un message d'erreur apparaît si la valeur est refusée."),
    T("d", 4, "Que signifie le 0 en dernier argument de RECHERCHEV ?", ["Une recherche exacte", "Un tri croissant", "La colonne zéro"], "La recherche se fait dans la 1re colonne de la plage."),
    T("d", 5, "Que signifie l'erreur #N/A ?", ["La valeur est introuvable", "Une division par zéro", "Une référence circulaire"], "Vérifie l'orthographe et les espaces."),
    T("e", 3, "Quelle fonction donne la valeur du milieu ?", ["MEDIANE", "MOYENNE", "MAX"], "La médiane est la valeur du milieu."),
    T("e", 4, "Que contient un tableau de bord ?", ["Des chiffres clés et des graphiques tirés des autres feuilles", "Toutes les données brutes", "Uniquement du texte"], "Tout vient des autres feuilles par des formules."),
    T("f", 4, "Combien de feuilles le projet tableur demande-t-il ?", ["6", "3", "12"], "Paramètres, Matchs, Classement, Statistiques, Logistique, Tableau de bord."),
    T("f", 6, "Quels fichiers rend-on pour le projet tableur ?", ["Le .ods et son export PDF", "Un .jpg", "Un .docx"], "Un retard entraîne une pénalité : voir la consigne.")
  ]);
})();
