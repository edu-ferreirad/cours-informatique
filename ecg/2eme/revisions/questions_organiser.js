/* Banque de questions : Organiser : fichiers et données. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("organiser", "Organiser : fichiers et données", "🗂️", "projet-ecg-cup/0-organiser/", {"a": "Cours_Info.pdf", "b": "Cours_Projet_ECG_Cup.pdf"}, [
    T("a", 3, "Quelle extension désigne une archive ?", ["zip", "exe", "csv"], "Un fichier .exe est un programme : on ne l'ouvre jamais sans raison."),
    T("a", 3, "Quel type de fichier ne faut-il jamais ouvrir sans raison ?", ["Un programme .exe", "Un texte .txt", "Une image .png"], "Un programme peut contenir un virus."),
    T("a", 5, "Que dit la règle de sauvegarde 3-2-1 ?", ["3 copies, 2 supports différents, 1 copie hors site", "3 supports, 2 copies, 1 copie hors site", "1 copie sur 3 supports"], "Il faut aussi tester la restauration."),
    T("a", 5, "Comment être sûr qu'une sauvegarde est utile ?", ["En testant la restauration", "En la copiant sur le même disque", "En l'effaçant après un mois"], "Une sauvegarde jamais testée ne prouve rien."),
    T("a", 6, "Combien de versions existe-t-il d'un document partagé en ligne ?", ["Une seule", "Une par personne", "Aucune"], "Les droits peuvent être en lecture ou en écriture."),
    T("a", 7, "Que faire pour envoyer un très gros fichier ?", ["Utiliser un lien de partage ou une archive", "L'envoyer en pièce jointe quand même", "Le renommer"], "La limite de taille est souvent de 10 à 25 Mo."),
    T("a", 8, "Combien d'octets occupe un pixel en 24 bits ?", ["3 octets", "1 octet", "24 octets"], "24 bits = 3 octets, soit 16,7 millions de couleurs."),
    T("a", 9, "Quel format est sans perte et gère la transparence ?", ["png", "jpg", "gif"], "Le gif est limité à 256 couleurs ; le jpg compresse avec perte."),
    T("a", 9, "Quel format convient aux photos, avec perte de qualité ?", ["jpg", "bmp", "png"], "Le bmp est brut, sans compression."),
    T("a", 10, "Quel code binaire représente la lettre G (71) ?", ["01000111", "01000011", "01001111"], "Chaque caractère est un nombre."),
    T("a", 10, "Quelle norme code toutes les écritures ?", ["Unicode (UTF-8)", "ASCII", "ISO 8859-1"], "L'ASCII n'a que 128 caractères, sans accents."),
    T("a", 11, "Comment s'écrit AAAAB compressé par répétitions ?", ["4A1B", "5AB", "A4B1"], "On repère les séries et on les remplace par un code plus court."),
    T("a", 12, "Quelle compression pour un programme ou un texte ?", ["Sans perte", "Avec perte", "Peu importe"], "Jamais avec perte pour un programme ou un texte."),
    T("a", 13, "Que se passe-t-il quand on compresse un fichier déjà compressé ?", ["Il y a peu de gain", "Il devient deux fois plus petit", "Il est corrompu"], "Plus de compression = moins de qualité."),
    T("b", 4, "Combien d'équipes participent à l'ECG Cup ?", ["16 équipes de 2 joueurs", "8 équipes de 4 joueurs", "4 équipes de 16 joueurs"], "Elles sont réparties en 4 poules de 4 équipes."),
    T("b", 4, "Combien de points rapporte une victoire ?", ["3", "1", "2"], "Égalité : 1 point ; défaite : 0 point."),
    T("b", 8, "Que prévoit le projet en cas de retard au rendu ?", ["Une pénalité (voir la consigne)", "Rien", "Un bonus"], "Les règles communes valent pour tous les livrables."),
    T("b", 3, "De quel projet de 1ère l'ECG Cup reprend-il la structure ?", ["Je lance mon film", "Le tournoi de Noël", "Aucun"], "Même structure, autres contenus.")
  ]);
})();
