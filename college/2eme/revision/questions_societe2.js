(function () {
  var T = RV.T;
  RV.add('societe2', 'Données, société et bonnes pratiques', '🧰', '', {
    a: 'C18 – Données, statistiques et société', b: 'C20 – Gérer ses données', c: 'C21 – Citoyenneté numérique et bilan'
  }, [
    T('a', 4, 'Qu\'est-ce que le profilage ?', ['Déduire les goûts d\'une personne à partir de ses données', 'Créer un profil sur un réseau social', 'Copier une base de données'], 'Il sert à la publicité ciblée et aux recommandations.'),
    T('a', 5, 'Que s\'est-il passé dans le cas Cambridge Analytica (2018) ?', ['Des profils de dizaines de millions d\'utilisateurs ont été exploités pour cibler des campagnes', 'Une panne géante a touché des serveurs', 'Des cartes bancaires ont été piratées'], 'Exemple d\'usage politique des données.'),
    T('a', 6, 'Pourquoi la moyenne et la médiane peuvent-elles donner une image différente ?', ['Elles ne disent pas la même chose, la moyenne est sensible aux valeurs extrêmes', 'Elles sont toujours égales', 'La médiane est une erreur de calcul'], 'Il faut aussi regarder le minimum et le maximum.'),
    T('a', 6, 'Quelles questions se poser devant une statistique ?', ['Qui a collecté, comment, pourquoi ?', 'Quelle est la couleur du graphique ?', 'Combien de pages fait le rapport ?'], 'Petit échantillon et échantillon biaisé sont deux pièges classiques.'),
    T('a', 7, 'Que permet la loi fédérale sur la protection des données ?', ['Demander l\'accès, la rectification ou la suppression de ses données', 'Revendre ses données à des entreprises', 'Rester totalement anonyme en ligne'], 'On ne doit collecter que ce qui est nécessaire.'),
    T('b', 3, 'Quel nom de fichier est bien choisi ?', ['projet_bd_nom1_nom2.sql', 'Mon projet final (v2) été.sql', 'projet bd!!.sql'], 'Noms clairs, sans espaces ni accents, avec une version ou une date.'),
    T('b', 4, 'Que dit la règle de sauvegarde 3-2-1 ?', ['3 copies, sur 2 supports, dont 1 ailleurs', '3 copies, 2 minutes, 1 mot de passe', '3 supports, 2 copies, 1 cloud'], 'Il faut aussi tester la restauration.'),
    T('b', 5, 'À quoi sert Git ?', ['À garder l\'historique de chaque modification', 'À écrire des pages web', 'À compresser des images'], 'GitHub est un dépôt Git en ligne.'),
    T('b', 6, 'Que fait git commit -m « message » ?', ['Il enregistre une version avec un message', 'Il envoie vers GitHub', 'Il récupère les changements distants'], 'git add prépare, git push envoie, git pull récupère.'),
    T('b', 6, 'Quelle commande récupère les modifications depuis GitHub ?', ['git pull', 'git push', 'git init'], 'git push fait l\'inverse : il envoie vers GitHub.'),
    T('b', 7, 'Que ne faut-il jamais publier ?', ['Des données personnelles et des mots de passe', 'Du code commenté', 'Une licence'], 'Une licence dit ce que les autres peuvent faire.'),
    T('c', 3, 'Pourquoi la longueur d\'un mot de passe compte-t-elle plus que les symboles ?', ['Chaque caractère ajouté multiplie fortement le nombre de possibilités', 'Les symboles sont interdits', 'Un mot de passe court se tape plus vite'], 'Exemple du cours : 8 lettres minuscules donnent déjà plus de 200 milliards de possibilités.'),
    T('c', 3, 'Quelle combinaison de bonnes pratiques recommande le cours ?', ['Phrase de passe, un mot de passe par compte, double authentification', 'Le même mot de passe partout', 'Sa date de naissance'], 'La longueur compte plus que la complexité.'),
    T('c', 4, 'Que font les services avec les données de plusieurs sources ?', ['Ils les croisent', 'Ils les effacent', 'Ils les chiffrent'], 'Tout ce que tu publies peut être copié : règle la confidentialité et limite les données.')
  ]);
})();
