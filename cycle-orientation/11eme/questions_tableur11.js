(function () {
  var T = RV.T;
  RV.add("tableur11", "Tableur", "📊", "", { a: "14. Cours de tableur.pdf|Cours de tableur" }, [
    T("a", 3, "À quoi sert un tableur ?", ["À programmer facilement des séries de calculs et à résoudre des opérations répétitives", "À écrire des lettres et les imprimer", "À faire des montages vidéo"], "C'est l'une des plus vieilles applications sur PC."),
    T("a", 5, "Comment est déterminée chaque cellule ?", ["Par une ligne et une colonne, comme A1", "Par sa couleur", "Par son contenu"], "La première cellule s'appelle A1."),
    T("a", 5, "Quelles trois informations peut contenir une cellule ?", ["Une valeur, une formule ou un texte", "Une image, un son ou une vidéo", "Un nom, un prénom ou une adresse"], "Pour écrire dans une cellule, on la sélectionne par un clic."),
    T("a", 7, "À quoi sert la boîte de nom ?", ["À indiquer la cellule active", "À écrire une formule", "À changer la couleur"], "La ligne de saisie, elle, affiche le contenu de la cellule."),
    T("a", 7, "Que fait le bouton Somme ?", ["Il calcule le total des cellules au-dessus", "Il insère une image", "Il supprime la ligne"], "Le bouton Fonction insère un = pour saisir une formule."),
    T("a", 8, "Quels types de valeurs un tableur reconnaît-il ?", ["Nombres, dates, temps, booléens", "Images, sons, vidéos", "Dossiers, fichiers, extensions"], "Le type de valeur change ce qu'on peut faire avec la cellule."),
    T("a", 8, "Une valeur placée à gauche de la cellule est reconnue comme…", ["Du texte", "Un nombre", "Une date"], "Placée à droite, elle est reconnue comme une valeur."),
    T("a", 8, "D'où viennent souvent les erreurs de valeurs ?", ["Des séparateurs : une virgule à la place d'un point", "De la couleur de la cellule", "De la taille de la police"], "Exemple : 2,5 au lieu de 2.5."),
    T("a", 9, "Par quel signe commence toujours une formule ?", ["=", "+", "#"], "Exemple : =SOMME(A1:A3)."),
    T("a", 9, "Comment écrit-on l'addition des cellules A1, A2 et A3 ?", ["=A1+A2+A3 ou =SOMME(A1:A3)", "A1+A2+A3 sans signe égal", "+SOMME A1 A3"], "Les règles mathématiques s'appliquent, donc respecte l'ordre des opérations."),
    T("a", 9, "Que veut dire le signe « : » dans =SOMME(A1:A3) ?", ["« de A1 jusqu'à A3 »", "« divisé par »", "« ou »"], "On additionne toutes les cellules de A1 à A3."),
    T("a", 10, "Qu'est-ce qui est considéré comme du texte dans une cellule ?", ["Tout ce qui ne commence pas par = ou qui n'est pas une valeur", "Seulement les mots de plus de trois lettres", "Seulement le titre du tableau"], "Le texte est justifié à gauche."),
    T("a", 10, "Que devient un texte trop long pour sa cellule ?", ["Il déborde sur les cellules voisines", "Il est coupé définitivement", "Il devient un nombre"], "Chaque cellule se formate individuellement."),
    T("a", 11, "Que se passe-t-il en étirant le coin d'une cellule contenant « lundi » ?", ["La liste se complète : mardi, mercredi…", "La cellule est supprimée", "Elle devient une formule"], "Les listes servent à éviter les opérations répétitives."),
    T("a", 12, "À quoi sert le signe $ dans une référence comme $C$3 ?", ["À garder la même cellule quand on étire la formule", "À afficher des francs", "À mettre en gras"], "Ainsi, on peut copier la formule vers le bas sans que le « 3 » change de place."),
    T("a", 6, "Comment activer une barre d'outils supplémentaire ?", ["Affichage, puis Barre d'outils", "Fichier, puis Imprimer", "Édition, puis Coller"], "Beaucoup de barres d'outils peuvent être utilisées."),
    T("a", 3, "Que dit le cours sur l'apparence du tableur ?", ["Il a gardé la même apparence depuis le départ, et tous les tableurs se ressemblent", "Il change complètement à chaque version", "Chaque tableur est très différent"], "C'est l'une des plus vieilles applications sur PC."),
    T("a", 13, "Comment reprend-on une formule d'une autre feuille ?", ["Avec ='nom de la feuille'!$colonne$ligne", "Avec =nom de la feuille + cellule", "C'est impossible"], "On indique le nom de la feuille entre apostrophes, puis un point d'exclamation, puis la cellule.")
  ]);
})();
