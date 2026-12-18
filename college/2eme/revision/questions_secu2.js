(function () {
  var T = RV.T;
  RV.add('secu2', 'Sécurité et chiffrement', '🔐', '', {
    a: 'C09 – Les cinq propriétés de la sécurité', b: 'C10 – César, Vigenère et leurs limites', c: 'C11 – Clés symétriques et asymétriques', d: 'C12 – Information chiffrée et HTTP'
  }, [
    T('a', 3, 'Pourquoi « mettre un mot de passe » ne suffit-il pas à sécuriser ?', ['La sécurité protège cinq propriétés, pas seulement l\'accès', 'Les mots de passe sont interdits', 'Python les refuse'], 'Chaque attaque menace au moins une propriété.'),
    T('a', 4, 'Quelles protections renforcent la disponibilité ?', ['Les sauvegardes et les serveurs de secours', 'Le chiffrement', 'La signature numérique'], 'Menaces : panne et surcharge (déni de service).'),
    T('a', 5, 'Quelle protection permet de détecter qu\'un fichier a été modifié ?', ['Une empreinte (hash)', 'Un nom de fichier plus long', 'Une sauvegarde'], 'Pour l\'intégrité, on limite aussi les droits d\'écriture.'),
    T('a', 7, 'Quelles sont les trois familles de facteurs d\'authentification ?', ['Ce que je sais, ce que je possède, ce que je suis', 'Mon nom, mon prénom, ma classe', 'Trois mots de passe différents'], 'Exemples : mot de passe, téléphone, empreinte digitale.'),
    T('a', 8, 'Quelles protections assurent la non-répudiation ?', ['La signature numérique et les journaux', 'Les sauvegardes', 'Un pare-feu'], 'Elle empêche de nier avoir fait une action.'),
    T('b', 4, 'Pourquoi la force brute casse-t-elle César en quelques secondes ?', ['Il n\'y a que 25 clés à essayer', 'Le texte est trop long', 'La clé est publique'], 'Peu de clés possibles : un défaut majeur.'),
    T('b', 5, 'Sur quoi repose l\'analyse de fréquence ?', ['Sur la lettre la plus fréquente, probablement E en français', 'Sur le nombre de mots du message', 'Sur la longueur de la clé'], 'On calcule ensuite le décalage. Plus le texte est long, mieux ça marche.'),
    T('b', 6, 'Que change Vigenère par rapport à César ?', ['La clé a plusieurs lettres, ce qui lisse les fréquences', 'Il n\'utilise plus de clé', 'Il chiffre les mots entiers'], 'Mais une clé répétée peut tout de même être retrouvée.'),
    T('b', 7, 'Que dit le principe de Kerckhoffs ?', ['La sécurité ne doit reposer que sur la clé : l\'algorithme peut être public', 'L\'algorithme doit rester secret', 'La clé doit être publique'], 'Un secret d\'algorithme finit par fuir.'),
    T('c', 3, 'Quel est le problème du chiffrement symétrique ?', ['Comment transmettre la clé en secret', 'Il est trop lent pour les gros volumes', 'Il ne chiffre que des nombres'], 'En revanche, il est rapide. César et Vigenère sont symétriques.'),
    T('c', 4, 'Pour écrire à Alice en chiffrement asymétrique, avec quelle clé chiffre-t-on ?', ['La clé publique d\'Alice', 'La clé privée d\'Alice', 'Sa propre clé privée'], 'Alice déchiffre ensuite avec sa clé privée.'),
    T('c', 6, 'Que garantit une signature numérique ?', ['Authentification, intégrité et non-répudiation', 'Uniquement la confidentialité', 'La disponibilité du service'], 'On signe l\'empreinte du message.'),
    T('c', 7, 'Que fait une fonction de hachage ?', ['Elle résume un message en une empreinte : si le message change, l\'empreinte change', 'Elle chiffre le message pour le relire plus tard', 'Elle compresse le message sans perte'], 'On ne peut pas retrouver le message à partir de l\'empreinte.'),
    T('c', 8, 'Comment les deux systèmes se combinent-ils en pratique ?', ['L\'asymétrique échange une clé de session, le symétrique chiffre le contenu', 'L\'asymétrique chiffre tout le contenu', 'Le symétrique échange la clé publique'], 'On profite de la rapidité du symétrique.'),
    T('d', 4, 'Que prouve le certificat d\'un site HTTPS ?', ['L\'identité du site', 'Que le site est gratuit', 'Que le site est rapide'], 'Le cadenas du navigateur indique que HTTPS (HTTP + TLS) est utilisé.'),
    T('d', 5, 'Que se passe-t-il à l\'étape de la clé de session dans la poignée de main TLS ?', ['Le navigateur envoie une clé de session chiffrée avec la clé publique du serveur', 'Le serveur envoie sa clé privée', 'L\'utilisateur tape son mot de passe'], 'Ensuite, le chiffrement est symétrique avec cette clé de session.'),
    T('d', 6, 'Qu\'est-ce qu\'une attaque de l\'homme du milieu ?', ['Un intrus se place entre les deux interlocuteurs', 'Une panne de serveur', 'Un virus dans un courriel'], 'Il faut vérifier l\'adresse des sites et éviter les Wi-Fi publics non protégés.'),
    T('d', 6, 'Que fait un VPN ?', ['Il crée un tunnel chiffré jusqu\'à un serveur de confiance', 'Il accélère le Wi-Fi', 'Il supprime les virus'], 'Il protège surtout sur les réseaux peu sûrs.')
  ]);
})();
