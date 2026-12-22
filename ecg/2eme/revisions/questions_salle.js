/* Banque de questions : La salle : systèmes et réseaux. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("salle", "La salle : systèmes et réseaux", "🖥️", "projet-ecg-cup/1-salle/", {"a": "Cours_Sys.pdf", "b": "Sys_C3_fiche.pdf"}, [
    T("a", 3, "Quel composant relie tous les autres ?", ["La carte mère", "Le processeur", "Le disque"], "Le processeur exécute les instructions."),
    T("a", 3, "Quelle est la mémoire de travail temporaire ?", ["La mémoire vive", "Le disque dur", "La carte mère"], "Elle se vide à l'extinction."),
    T("a", 5, "Combien de Ko dans 1 Mo ?", ["1 000", "100", "8"], "1 Mo = 1 000 Ko ; 1 Go = 1 000 Mo."),
    T("a", 5, "Combien de bits dans un octet ?", ["8", "10", "16"], "1 octet = 8 bits."),
    T("a", 5, "Quelle unité mesure un débit ?", ["Mbit/s", "Hz", "W"], "Hz : fréquence ; W : puissance."),
    T("a", 6, "Quel matériel convient pour jouer ?", ["De la mémoire, une carte graphique, un écran rapide", "Peu de mémoire, pas de carte dédiée", "Du stockage, pas d'écran"], "Le second profil correspond à la bureautique."),
    T("a", 7, "Quel appareil relie le réseau local à Internet ?", ["Le routeur", "Le commutateur", "Le serveur"], "Le commutateur relie les appareils d'un réseau local."),
    T("a", 8, "Que signifie LAN ?", ["Réseau local", "Réseau étendu", "Réseau personnel"], "Exemples de LAN : une salle, une école."),
    T("a", 9, "En quoi les données sont-elles découpées pour voyager ?", ["En paquets", "En fichiers", "En câbles"], "Chaque paquet porte une adresse IP."),
    T("a", 10, "Que traduit le DNS ?", ["Un nom en adresse IP", "Une adresse IP en nom de fichier", "Un mot de passe en code"], "ping, nslookup et tracert aident à tester le réseau."),
    T("a", 10, "Une adresse IPv4 est formée de…", ["Quatre nombres de 0 à 255", "Six nombres", "Trois lettres"], "Par exemple quatre nombres séparés par des points."),
    T("a", 11, "Quel programme se propage seul par le réseau ?", ["Un ver", "Un virus", "Un cheval de Troie"], "Un virus se copie dans des fichiers."),
    T("a", 11, "Qu'est-ce que le phishing ?", ["Un faux message pour voler des données", "Un virus", "Un pare-feu"], "On ne clique pas sur les liens douteux."),
    T("a", 12, "Quelle est la première faille de sécurité selon le cours ?", ["Le facteur humain", "Le routeur", "L'antivirus"], "Mot de passe solide et double authentification protègent."),
    T("b", 3, "Que faire avant d'ouvrir un ordinateur ?", ["L'éteindre et le débrancher", "Le laisser allumé", "Le secouer"], "Se décharger aussi de l'électricité statique."),
    T("b", 5, "Quel élément se monte en dernier ?", ["Les câbles", "Le processeur", "La carte mère"], "Ordre indicatif : suivre la notice du fabricant.")
  ]);
})();
