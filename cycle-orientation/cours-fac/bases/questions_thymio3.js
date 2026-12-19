(function () {
  var T = RV.T;
  RV.add("thy3", "Programmation en texte (Aseba Studio)", "⌨️", "", { a: "Fiche 5.pdf|Fiche 5 : ligne de commande, partie 1", b: "Fiche 6.pdf|Fiche 6 : révision VPL et ligne de commande", c: "Fiche 7.pdf|Fiche 7 : if … then et variables" }, [
    T("a", 1, "Que permet de démarrer VPL et Aseba Studio en même temps ?", ["Voir les lignes de code se créer en VPL, puis les modifier pour plus de précision", "Éteindre le robot à distance", "Dessiner sur le robot"], "Il faut organiser son bureau pour voir les 2 programmes en même temps."),
    T("a", 2, "Comment les parties du code sont-elles regroupées ?", ["Par chapitres, comme onevent buttons pour les boutons", "Par couleurs", "Par date de création"], "Les capteurs de proximité se trouvent sous onevent prox."),
    T("a", 2, "Que signifie button.center ?", ["Le bouton central", "Le bouton avant", "Un capteur de proximité"], "Autres boutons : backward (arrière), forward (avant), right (droit), left (gauche)."),
    T("a", 2, "Quelle valeur prend un bouton sur lequel on appuie ?", ["1", "0", "2000"], "Il vaut 0 si on n'appuie pas. Exemple : when button.center == 1 do…"),
    T("a", 3, "Que signifie un # au début d'une ligne ?", ["Un commentaire, qui n'est pas exécuté", "Une erreur de programme", "Une variable"], "Les commentaires aident à comprendre le code."),
    T("a", 3, "Que signifie motor.left.target = 0 ?", ["Le moteur gauche a une vitesse cible de 0 : il s'arrête", "Le moteur gauche tourne à fond", "Le moteur gauche s'allume"], "Pour avancer, on fixe une puissance non nulle aux deux moteurs, par exemple 55."),
    T("b", 2, "Que représentent les valeurs de prox ?", ["La quantité de lumière renvoyée (non absorbée) par l'objet ou la couleur", "La température", "La vitesse du robot"], "Plus l'objet est près, plus la valeur est élevée."),
    T("b", 2, "Avec un capteur prox, que donne une couleur claire par rapport à une couleur foncée ?", ["Une valeur plus élevée", "Une valeur plus basse", "La même valeur"], "C'est ce qui permet au robot de fonctionner comme un caméléon."),
    T("b", 2, "À quoi servent or et and dans un when ou un if ?", ["À combiner plusieurs conditions", "À répéter une action", "À stocker une valeur"], "Plusieurs conditions peuvent être associées."),
    T("c", 1, "Quelle différence entre when … do et if … then ?", ["when … do demande un changement d'état pour s'exécuter, if … then ne regarde que l'état actuel", "Il n'y en a aucune", "if … then demande un changement d'état, when … do non"], "Avec when, le bip ne sonne qu'une fois ; avec if, il se répète tant que le doigt appuie."),
    T("c", 2, "Comment définit-on une variable dans Aseba ?", ["Avec var au début du code, par exemple var i = 20", "Avec let i", "Avec un simple i"], "Une variable est une valeur (un nombre) définie par une lettre ou un nom."),
    T("c", 2, "Les variables foo et Foo sont-elles identiques ?", ["Non : le nom différencie majuscules et minuscules", "Oui, c'est la même", "Oui, sauf à la fin du code"], "Le nom d'une variable suit des règles précises."),
    T("c", 3, "Si chat = 200 et a = chat / 4, que vaut a ?", ["50", "200", "800"], "Dans l'activité, le robot est rouge si a < 60 : ici il serait donc rouge.")
  ]);
})();
