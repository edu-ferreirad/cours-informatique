(function () {
  var T = RV.T;
  RV.add("thy1", "Découvrir Thymio et le VPL", "🤖", "", { a: "Fiche 1 prof.pdf|Fiche 1 : les modes préprogrammés", b: "Fiche 2.pdf|Fiche 2 : la programmation avec VPL" }, [
    T("a", 2, "Quel mode choisir pour que Thymio suive la ligne ?", ["Le turquoise", "Le rouge", "Le bleu"], "Chaque couleur correspond à un comportement préprogrammé."),
    T("a", 2, "Quel mode permet de faire avancer Thymio en claquant dans les mains ?", ["Le bleu", "Le jaune", "Le vert"], "Thymio réagit au bruit grâce à son microphone."),
    T("a", 2, "Quel mode permet à Thymio de circuler sans renverser les obstacles ?", ["Le jaune (ou le mauve)", "Le turquoise", "Le bleu"], "Les capteurs de proximité détectent les obstacles."),
    T("a", 2, "Quels modes empêchent Thymio de tomber de la table ?", ["Le vert et le jaune", "Le bleu et le rouge", "Le turquoise seulement"], "Les capteurs au-dessous du robot détectent le vide."),
    T("b", 1, "Avec quel logiciel programme-t-on Thymio en VPL ?", ["Thymio Suite, en choisissant le mode VPL", "Word", "Scratch"], "On branche d'abord le robot à l'ordinateur par un câble USB."),
    T("b", 2, "En combien de zones se divise l'interface du VPL ?", ["6", "4", "8"], "Barre d'outils, zone de programme, vérification, événements, actions…"),
    T("b", 2, "Que contient la liste des événements ?", ["Ce qui détermine quand le robot doit démarrer une action", "Ce qui détermine comment le robot réagit", "Les boutons de sauvegarde"], "La liste des actions détermine comment le robot doit réagir."),
    T("b", 3, "Quel bouton programme-t-on toujours en premier ?", ["Le bouton central, pour le STOP", "Le bouton avant", "Le bouton arrière"], "Sans STOP, il est impossible de contrôler le robot sans l'éteindre."),
    T("b", 3, "Pourquoi ne pas donner trop de puissance aux roues ?", ["Pour ne pas perdre le contrôle du robot", "Pour économiser la batterie", "Pour éviter un bug du logiciel"], "On teste le programme en l'envoyant au robot."),
    T("b", 4, "Quelle valeur renvoie un capteur de proximité quand il n'y a pas d'obstacle ?", ["0", "1000", "2000"], "Plus l'objet est proche, plus la valeur est grande."),
    T("b", 4, "Quand un capteur de proximité est blanc, quand le robot exécute-t-il l'action ?", ["Quand la valeur est plus grande qu'un seuil, par exemple 2000", "Quand la valeur est plus petite qu'un seuil", "Jamais : le capteur est ignoré"], "Capteur noir : valeur plus petite qu'un seuil (par exemple 1000). Capteur gris : le robot ne tient pas compte du capteur."),
    T("b", 4, "Que se passe-t-il quand un capteur est gris ?", ["Le robot ne tient pas compte de ce capteur", "Le robot s'arrête", "Le robot recule"], "Blanc : plus grand que le seuil. Noir : plus petit que le seuil.")
  ]);
})();
