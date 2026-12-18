(function () {
  var T = RV.T;
  RV.add('bdd', 'Bases de données (SQL)', '🗄️', '', {
    a: 'C13 – Découvrir une base de données', b: 'C14 – SELECT, WHERE, ORDER BY', c: 'C15 – Compter et regrouper', d: 'C16 – Relier des tables (JOIN)', e: 'C17 – INSERT, UPDATE, DELETE'
  }, [
    T('a', 4, 'Quelle différence entre un tableur et une base de données ?', ['Une base contient plusieurs tables liées, beaucoup de données et plusieurs utilisateurs', 'Un tableur gère plusieurs tables liées', 'Une base ne contient jamais de tables'], 'Un tableur : une feuille, un utilisateur.'),
    T('a', 4, 'Quel est le rôle d\'un SGBD ?', ['Gérer la base (SQLite, MySQL, PostgreSQL…)', 'Dessiner des graphiques', 'Chiffrer le disque dur'], 'SQL est le langage utilisé pour l\'interroger.'),
    T('a', 5, 'Dans personnes(id, prenom, nom, role, classe, age), qu\'est-ce qu\'une ligne ?', ['Un enregistrement : un élément de la table', 'Une propriété avec un type', 'Une table liée'], 'Une colonne (champ) est une propriété, avec un type.'),
    T('a', 6, 'À quoi sert une clé primaire ?', ['À identifier chaque ligne de façon unique', 'À relier deux bases', 'À trier la table'], 'Exemple : la colonne id.'),
    T('a', 6, 'Que fait une clé étrangère ?', ['Elle relie une table à une autre, comme badges.personne_id vers personnes.id', 'Elle chiffre une colonne', 'Elle supprime les doublons automatiquement'], 'Elle évite de répéter les informations.'),
    T('b', 3, 'Quelle requête affiche toutes les colonnes de la table personnes ?', ['SELECT * FROM personnes;', 'SELECT ALL personnes;', 'GET * FROM personnes;'], 'Le point-virgule termine la requête.'),
    T('b', 4, 'Que fait WHERE nom LIKE \'A%\' ?', ['Garde les noms qui commencent par A', 'Garde les noms qui finissent par A', 'Garde les noms égaux à « A% »'], 'Autres outils : BETWEEN a AND b, IS NULL, AND, OR, NOT.'),
    T('b', 4, 'Quel opérateur SQL signifie « différent de » ?', ['<>', '==', '=!'], 'Les autres : =, <, >, <=, >=.'),
    T('b', 5, 'Quelle clause trie du plus grand au plus petit ?', ['ORDER BY age DESC', 'GROUP BY age DESC', 'LIMIT age DESC'], 'ORDER BY nom, prenom trie selon plusieurs critères.'),
    T('b', 5, 'Dans quel ordre écrit-on les clauses d\'une requête ?', ['SELECT, FROM, WHERE, ORDER BY, LIMIT', 'FROM, SELECT, ORDER BY, WHERE, LIMIT', 'WHERE, SELECT, FROM, LIMIT, ORDER BY'], 'LIMIT 3 garde seulement 3 lignes.'),
    T('c', 3, 'Que renvoie COUNT(*) ?', ['Le nombre de lignes', 'La somme des valeurs', 'La plus grande valeur'], 'Autres fonctions d\'agrégation : SUM, AVG, MIN, MAX.'),
    T('c', 4, 'Que fait GROUP BY ?', ['Il forme un groupe par valeur d\'une colonne : une ligne de résultat par groupe', 'Il trie les lignes', 'Il supprime seulement les doublons'], 'Toute colonne affichée doit être groupée ou agrégée.'),
    T('c', 5, 'Quelle différence entre WHERE et HAVING ?', ['WHERE filtre les lignes avant le regroupement, HAVING filtre les groupes après', 'HAVING filtre avant le regroupement, WHERE après', 'Il n\'y en a aucune'], 'Exemple : GROUP BY coureur_id HAVING total < 3000.'),
    T('d', 3, 'Que relie un JOIN ?', ['Une clé étrangère à une clé primaire', 'Deux colonnes de la même table', 'Deux bases de données'], 'Exemple : badges.personne_id = personnes.id.'),
    T('d', 5, 'Comment relie-t-on trois tables ?', ['Avec un JOIN pour chaque table ajoutée', 'Un seul JOIN suffit toujours', 'On copie les tables dans une seule'], 'Le résultat est une grande table temporaire.'),
    T('d', 6, 'Quand les alias de table (p, b, s) sont-ils obligatoires ?', ['Quand deux colonnes ont le même nom, comme id', 'Toujours', 'Jamais'], 'Ils rendent aussi la requête plus lisible.'),
    T('e', 3, 'Que fait INSERT INTO … VALUES … ?', ['Il ajoute une ligne, avec une valeur pour chaque colonne dans l\'ordre', 'Il supprime une ligne', 'Il crée une table'], 'La clé primaire doit être unique, et le texte va entre apostrophes.'),
    T('e', 4, 'Que se passe-t-il avec UPDATE si on oublie le WHERE ?', ['Toutes les lignes sont modifiées', 'Aucune ligne n\'est modifiée', 'La table est supprimée'], 'WHERE dit quelles lignes sont concernées.'),
    T('e', 5, 'Quelle précaution prendre avant de supprimer des lignes ?', ['Vérifier avec un SELECT et faire une sauvegarde', 'Aucune : on peut annuler', 'Supprimer sans WHERE pour aller vite'], 'DELETE ne s\'annule pas. Sans WHERE, toute la table est vidée.')
  ]);
})();
