(function () {
  var T = RV.T;
  RV.add("thy2", "VPL : couleurs, sons, états et timer", "🎨", "", { a: "Fiche 3.pdf|Fiche 3 : VPL, partie 2 (couleurs et sons)", b: "Fiche 4.pdf|Fiche 4 : VPL, partie 3 (mode avancé)" }, [
    T("a", 1, "Quel code définit les couleurs de Thymio ?", ["Le code RGB : rouge, vert, bleu", "Le code CMJN", "Le code Morse"], "On fait varier l'intensité de ces 3 valeurs entre 0 et 32."),
    T("a", 1, "Quelle valeur RGB correspond au noir ?", ["(0, 0, 0)", "(32, 32, 32)", "(32, 0, 0)"], "Le noir est l'absence de couleur."),
    T("a", 1, "Quelle valeur RGB correspond au blanc ?", ["(32, 32, 32)", "(0, 0, 0)", "(0, 0, 32)"], "Le blanc est le mélange des 3 couleurs au maximum de leur intensité."),
    T("a", 1, "Quelle valeur RGB correspond au rouge ?", ["(32, 0, 0)", "(0, 32, 0)", "(0, 0, 32)"], "Vert : (0, 32, 0). Bleu : (0, 0, 32)."),
    T("a", 3, "Comment produit-on un son avec le VPL ?", ["On associe un événement au bloc d'action Musique et on clique sur les notes", "On branche un haut-parleur", "On tape un code dans Aseba Studio"], "On peut associer des sons à tous les événements, comme un choc ou un bouton."),
    T("b", 1, "À quoi sert le mode avancé du VPL ?", ["À construire des programmes avec un état interne", "À changer la batterie", "À connecter plusieurs robots"], "Il propose aussi des versions avancées de certains blocs et de nouveaux blocs."),
    T("b", 1, "Que permet l'état interne du robot ?", ["La réponse à un événement peut dépendre de l'état du robot", "Le robot répond toujours de la même façon", "Le robot s'éteint tout seul"], "Exemple du cours : « il est midi et il fait froid » donne une soupe, « il fait chaud » une salade de fruits."),
    T("b", 3, "À quoi sert le timer ?", ["À effectuer une action pendant un temps limité ou à retarder son exécution", "À mesurer la température", "À régler le volume"], "Exemple : après avoir appuyé sur AVANT, le robot attend 2 secondes avant d'avancer."),
    T("b", 3, "Quelle icône définit l'action à faire une fois le temps écoulé ?", ["TIMER OUT", "STOP", "START"], "On associe d'abord l'action TIMER à un événement et on règle le temps."),
    T("b", 2, "Où reste le programme si on débranche le robot pour le tester ?", ["Dans le robot, tant qu'on ne l'éteint pas", "Il disparaît tout de suite", "Dans le câble USB"], "Une fois éteint, il retrouve ses propres programmes.")
  ]);
})();
