/* Banque de questions : Dossier : plan d'affaires. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("dossier", "Dossier : plan d'affaires", "📝", "projet-film/2-dossier/", {"a": "13._Cours_intro_traitement_de_texte.pdf", "b": "Cours_dictionnaires.pdf", "c": "Cours_insertion_images.pdf", "d": "2.4_Mise_en_page_du_dossier.pdf", "e": "2.5_Les_sept_sections_du_dossier.pdf"}, [
    T("a", 11, "Comment crée-t-on une table des matières automatique ?", ["On applique des styles de titre puis on l'insère par le menu Insertion", "On tape les titres et les numéros à la main", "On copie celle d'un autre document"], "La table se construit à partir des styles de titre."),
    T("a", 6, "Comment les erreurs sont-elles signalées pendant la frappe ?", ["Par un trait ondulé rouge", "Par un surlignage jaune", "Par un son"], "La correction en continu souligne les erreurs en rouge."),
    T("a", 8, "Quelle règle de ponctuation est correcte ?", ["Pas d'espace avant la virgule, un espace après", "Un espace avant la virgule", "Pas d'espace après la virgule"], "Un espace avant et après : ? ! : ;"),
    T("a", 9, "Quel mot ne doit pas être coupé en fin de ligne ?", ["Un nom propre, comme Genève", "Un mot après un trait d'union", "Un mot entre deux syllabes"], "On ne coupe pas les noms propres."),
    T("b", 3, "À quoi servent les dictionnaires du traitement de texte ?", ["À la correction, à la coupure des mots et aux synonymes", "Seulement à traduire", "À compresser le texte"], "Ils servent à trois choses : correction, coupure, synonymes."),
    T("b", 5, "Quel raccourci donne la liste des synonymes sous Windows ?", ["Ctrl + F7", "Ctrl + S", "Ctrl + P"], "On place le curseur sur le mot, puis on utilise le raccourci."),
    T("b", 6, "Où voit-on la langue du dictionnaire en cours ?", ["Dans la barre d'état", "Dans le nom du fichier", "Dans la barre de titre"], "Un mot jugé incorrect peut venir d'une mauvaise langue."),
    T("c", 3, "Quel menu permet d'insérer une image depuis un fichier ?", ["Insertion => Image", "Fichier => Ouvrir", "Format => Cellule"], "Une image est un objet : on peut la déplacer et régler ses propriétés."),
    T("c", 4, "À quoi sert l'ancrage d'une image ?", ["À l'attacher à un élément du texte", "À changer sa couleur", "À l'imprimer"], "L'ancrage garde l'image liée à un paragraphe, par exemple."),
    T("d", 3, "Quelles marges pour le dossier ?", ["3 cm à droite, 2 cm ailleurs", "2 cm à droite, 3 cm ailleurs", "Les marges par défaut"], "Droite : 3 cm. Gauche, haut et bas : 2 cm."),
    T("d", 3, "Quelle police et quelle taille pour les paragraphes ?", ["Arial 12", "Times 14", "Comic Sans 16"], "Et deux polices de caractères au maximum dans le dossier."),
    T("d", 6, "Comment numérote-t-on les pages ?", ["Avec un champ numéro de page dans le pied de page", "En tapant les numéros à la main", "En écrivant sur la copie imprimée"], "Un champ se met à jour tout seul quand le document change."),
    T("d", 7, "Quels styles pour les titres du dossier ?", ["Titre 1 pour les sections, Titre 2 pour les sous-sections", "Gras et taille 30", "Tout en majuscules"], "La table des matières automatique en dépend."),
    T("e", 4, "Quelle section répond à « À qui s'adresse ton film et qui sont tes concurrents ? »", ["L'étude de marché", "La stratégie", "Les opérations"], "L'étude de marché présente le public et la concurrence."),
    T("e", 5, "À quoi sert le résumé ?", ["À accrocher le lecteur avec une vue d'ensemble", "À lister les sources", "À calculer le budget"], "Il présente le concept, le marché et les chiffres clés."),
    T("e", 6, "Que contient la présentation du film ?", ["Le synopsis, la fiche technique et le moyen de distribution", "Le budget détaillé", "La liste des concurrents"], "On y ajoute des images du film."),
    T("e", 10, "Que décrit la section Opérations ?", ["Le personnel, les ressources et les fournisseurs", "Le résumé du film", "Les sources"], "Elle répond à : qui fabrique le film, avec quoi, chez qui ?"),
    VF("e", 11, "Les chiffres du plan financier du dossier doivent être identiques à ceux du tableur.", true, "Le tableur détaille le plan financier : les deux doivent concorder."),
    VF("e", 12, "Toutes les sections, plan financier compris, doivent être rédigées avec ses propres mots.", false, "Le plan financier fait exception. Pour le reste, les citations ne dépassent pas 10 %."),
    T("e", 12, "Quelle part maximale de citations est tolérée dans le dossier ?", ["10 %", "50 %", "Aucune limite"], "Les citations sont correctement attribuées, avec leur source en APA.")
  ]);
})();
