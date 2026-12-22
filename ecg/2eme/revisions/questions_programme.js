/* Banque de questions : Programme : Python. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("programme", "Programme : Python", "🐍", "projet-ecg-cup/5-programme/", {"a": "Cours_Python.pdf"}, [
    T("a", 3, "Quel type pour un entier ?", ["int", "float", "str"], "float : réel ; str : chaîne ; bool : booléen."),
    T("a", 3, "Que fait l'opérateur // ?", ["Une division entière", "Un reste", "Un commentaire"], "% donne le reste."),
    T("a", 4, "Que renvoie toujours input() ?", ["Une chaîne", "Un entier", "Un réel"], "int() et float() convertissent."),
    T("a", 5, "Python est…", ["Interprété : traduit au fur et à mesure", "Compilé : traduit tout avant l'exécution", "Ni l'un ni l'autre"], "Erreurs : syntaxe, indentation, type…"),
    T("a", 6, "Qu'est-ce qui définit les blocs en Python ?", ["L'indentation", "Les accolades", "Les points-virgules"], "if, elif, else et match choisissent."),
    T("a", 7, "Quelle boucle compte de 1 à 10 ?", ["for i in range(1, 11)", "while i == 10", "if i < 10"], "La borne de fin de range est exclue."),
    T("a", 7, "Comment faire « répéter jusqu'à » ?", ["while True avec break", "for sans fin", "if else"], "while condition : tant que."),
    T("a", 8, "Quelle instruction renvoie une valeur depuis une fonction ?", ["return", "print", "input"], "Une procédure fait une action, sans retour."),
    T("a", 8, "Une variable locale…", ["N'existe que dans la fonction", "Existe partout", "Est constante"], "Les paramètres transmettent des valeurs."),
    T("a", 9, "Que donne equipes[-1] ?", ["Le dernier élément", "Le premier", "Une erreur"], "equipes[:3] donne les trois premiers."),
    T("a", 9, "Comment copier une liste ?", ["liste[:]", "liste2 = liste", "liste.append"], "liste2 = liste ne copie pas : les deux noms désignent la même liste."),
    T("a", 10, "Que donne texte[::-1] ?", ["Le texte inversé", "Le premier caractère", "La longueur"], "len(texte) donne la longueur."),
    T("a", 11, "Combien de comparaisons maximum pour un tri à bulle ?", ["n(n − 1) ÷ 2", "n", "log₂ n"], "sorted() est beaucoup plus rapide."),
    T("a", 12, "Quelle condition pour la recherche dichotomique ?", ["Une liste triée", "Une liste vide", "Une liste de textes"], "On coupe la liste en deux à chaque étape."),
    T("a", 12, "Combien de comparaisons environ pour 2 000 éléments en dichotomie ?", ["11", "2 000", "1 000"], "Environ log₂ n comparaisons."),
    T("a", 13, "Quel module permet de faire des fenêtres graphiques ?", ["tkinter", "turtle", "random"], "Label, Entry, Button, Listbox."),
    T("a", 13, "Que gère try / except ValueError ?", ["Une saisie invalide", "Une division par zéro", "Un fichier absent"], "command=fonction relie un bouton à une action.")
  ]);
})();
