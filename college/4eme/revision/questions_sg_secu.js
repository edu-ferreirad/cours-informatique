(function () {
  var T = RV.T;
  RV.add("sg_secu", "Sécurité et investigation", "🕵️", "", { a: "|Lexique du jeu SWISS SHIELD" }, [
    T("a", 0, "Quelle lettre représente 01001000 en ASCII ?", ["H", "A", "M"], "01001000 = 72, et 72 correspond à H dans la table ASCII."),
    T("a", 0, "Comment décode-t-on une chaîne hexadécimale en texte ?", ["On la coupe en paires, convertit chaque paire en décimal, puis cherche dans la table ASCII", "On la lit de droite à gauche", "On remplace chaque lettre par son rang dans l'alphabet"], "Exemple : 48 = 4×16 + 8 = 72, soit la lettre H."),
    T("a", 0, "Quel est l'UID du super-utilisateur root ?", ["0", "1", "1000"], "L'UID est l'identifiant numérique d'un utilisateur sous Unix/Linux."),
    T("a", 0, "Qu'est-ce que le salage (salt) d'un mot de passe ?", ["Une donnée aléatoire ajoutée avant le hachage, qui protège contre les rainbow tables", "Un chiffrement du disque", "Un mot de passe plus long"], "Il se combine avec SHA-256."),
    T("a", 0, "Pourquoi MD5 est-il déconseillé ?", ["Il est obsolète et vulnérable aux collisions", "Il est trop lent", "Il chiffre en 256 bits"], "Il ne protège pas non plus des attaques par dictionnaire."),
    T("a", 0, "Qu'est-ce qu'AES-256 ?", ["Un chiffrement symétrique quasi impossible à casser par force brute", "Une fonction de hachage", "Un protocole réseau"], "Il est utilisé par des gouvernements."),
    T("a", 0, "Que sont les logs ?", ["Des fichiers qui tracent chaque action d'un système, preuve principale d'une expertise", "Des mots de passe", "Des virus"], "Sous Linux, ils ont l'extension .log. La commande tail permet de suivre leur fin en direct."),
    T("a", 0, "Que révèlent les métadonnées d'un document ?", ["L'auteur, la date ou les coordonnées GPS", "Son mot de passe", "Son contenu chiffré"], "Exemples : données EXIF et propriétés du fichier."),
    T("a", 0, "En quoi consiste l'analyse forensique ?", ["Récupérer et analyser des preuves numériques sans altérer l'original", "Supprimer des preuves", "Casser un mot de passe"], "Exemple : l'examen d'un memory.dump."),
    T("a", 0, "À quoi sert traceroute (tracert sous Windows) ?", ["À cartographier les sauts d'un paquet jusqu'à un hôte distant", "À effacer les logs", "À chiffrer un message"], "Il s'appuie sur le protocole ICMP."),
    T("a", 0, "À quoi sert iptables ?", ["À filtrer le trafic réseau sous Linux, par exemple avec des règles DROP", "À éditer du texte", "À compiler du code"], "C'est un pare-feu natif de Linux."),
    T("a", 0, "À quoi sert le protocole ARP ?", ["À faire correspondre une adresse IP à une adresse MAC", "À chiffrer le trafic", "À résoudre un nom de domaine"], "Il agit entre les couches 2 et 3."),
    T("a", 0, "Que font les commandes ss et netstat ?", ["Elles listent les sockets réseau actifs et les ports en écoute", "Elles copient des fichiers", "Elles chiffrent un disque"], "lsof liste tous les fichiers ouverts, y compris des connexions réseau."),
    T("a", 0, "Quelle différence entre les couches OSI 3 et 4 ?", ["La couche 3 gère l'adressage et le routage IP, la couche 4 héberge TCP et UDP", "La couche 3 héberge TCP, la couche 4 l'IP", "Aucune"], "Réseau = couche 3, Transport = couche 4."),
    T("a", 0, "Quel port est standard pour HTTPS ?", ["443", "21", "25"], "Les communications web sécurisées passent par le port 443."),
    T("a", 0, "Qu'est-ce qu'un dépassement de tampon (buffer overflow) ?", ["Une écriture hors de la mémoire allouée, corrigée par des copies bornées comme strncpy", "Une panne de réseau", "Un virus qui efface le disque"], "strcpy est dangereuse, strncpy est sécurisée."),
    T("a", 0, "Qu'est-ce qu'une faille zéro-day ?", ["Une faille critique inconnue des développeurs, sans correctif disponible", "Un virus très ancien", "Une sauvegarde du jour"], "Elle est exploitée avant d'être corrigée."),
    T("a", 0, "Qu'est-ce que l'hameçonnage (phishing) ?", ["Une attaque d'ingénierie sociale par e-mails frauduleux pour voler des identifiants", "Une panne de serveur", "Un pare-feu"], "Il faut se méfier de l'urgence et des liens surprenants.")
  ]);
})();
