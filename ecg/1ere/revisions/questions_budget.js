/* Banque de questions : Budget : tableur. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("budget", "Budget : tableur", "💶", "projet-film/3-budget/", {"a": "14._Cours_de_tableur.pdf", "b": "Cours_d_assistant_de_fonctions.pdf", "c": "3.4_Le_budget_d_un_film.pdf"}, [
    T("a", 5, "Comment s'appelle la première cellule d'un tableur ?", ["A1", "1A", "Z0"], "Une cellule est repérée par sa colonne puis sa ligne."),
    T("a", 9, "Par quoi commence toujours une formule ?", ["Le signe =", "Le signe +", "Le signe #"], "Sans =, le tableur lit un texte."),
    T("a", 9, "Que signifie « : » dans =SOMME(B2:B11) ?", ["Jusqu'à", "Divisé par", "Ou"], "La somme va de B2 jusqu'à B11."),
    T("a", 8, "Si une valeur est alignée à gauche, le tableur la considère comme…", ["Du texte", "Un nombre", "Une date"], "Une valeur reconnue se place à droite."),
    T("b", 5, "Comment arrondir une moyenne au dixième avec l'assistant ?", ["Mettre Multiple à 0.1", "Multiplier par dix", "Utiliser SOMME"], "Le paramètre Multiple règle l'arrondi."),
    T("b", 4, "Dans l'éditeur de fonctions, que fait un double clic sur une fonction ?", ["Elle est insérée dans la formule en cours", "Elle est supprimée", "Elle est copiée dans un autre fichier"], "Un simple clic affiche seulement son descriptif."),
    T("c", 3, "Combien de feuilles contient le classeur du budget ?", ["3 : charges, revenus, bilan", "1", "10"], "Chaque feuille a un nom cohérent et un titre."),
    T("c", 4, "Combien de postes de charges au minimum ?", ["10", "3", "7"], "Les charges sont toutes les dépenses : salaires, matériel, lieux, TVA…"),
    T("c", 5, "Combien de postes de revenus au minimum ?", ["7", "10", "2"], "Par exemple billets, streaming, produits dérivés."),
    T("c", 4, "Comment mensualise-t-on le total annuel des charges ?", ["On le divise par 12", "On le multiplie par 12", "On l'ajoute à 12"], "Le total ÷ 12 donne le montant par mois."),
    T("c", 6, "Quelle formule additionne les cellules B2 à B11 ?", ["=SOMME(B2:B11)", "=B2+B11", "SOMME B2 B11"], "=B2+B11 n'additionne que deux cellules."),
    T("c", 7, "Avec un bénéfice annuel de 20 000, que donne la projection sur 5 ans ?", ["100 000", "25 000", "4 000"], "Bénéfice annuel × 5. Les projections sont sur 2, 5 et 10 ans."),
    T("c", 8, "Quel type de graphique pour comparer les projections à 2, 5 et 10 ans ?", ["Des colonnes", "Aucun graphique", "Un tableau de texte"], "Les colonnes comparent bien des durées."),
    T("c", 9, "Quand les charges dépassent les revenus, le bilan montre…", ["Une perte, donc une dette", "Un bénéfice", "Un équilibre parfait"], "Bénéfice : revenus supérieurs aux charges."),
    T("c", 10, "Où règle-t-on la monnaie, l'arrière-plan et les bordures ?", ["Format => Cellule", "Insertion => Image", "Fichier => Exporter"], "Toutes les options des exercices sont dans Format => Cellule."),
    T("c", 10, "Combien de décimales pour les montants en monnaie suisse ?", ["2", "0", "5"], "Format de monnaie CHF avec deux décimales.")
  ]);
})();
