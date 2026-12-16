(function () {
  var T = RV.T;
  RV.add('crypto', 'Cryptologie', '🔐', '../1ere/cours-exercices/informatique-societe/', {
    a: '4.1. Cours de cryptologie.pdf', b: '4.2 Cours de crytoanalyse.pdf'
  }, [
    T('a', 3, 'Quelles sont les deux branches de la cryptologie ?', ['La cryptographie et la cryptanalyse', 'Le chiffrement seul', 'Le hachage et la compression'], 'Cryptographie : protéger l\'information. Cryptanalyse : essayer de casser la protection.'),
    T('a', 3, 'Quels sont les trois buts de la cryptographie ?', ['Confidentialité, intégrité, authentification', 'Vitesse, taille, coût', 'Sauvegarde, copie, archivage'], 'Confidentialité : seul le destinataire lit. Intégrité : le message n\'est pas modifié. Authentification : l\'expéditeur est vérifié.'),
    T('a', 4, 'Comment fonctionne le chiffre de César ?', ['Chaque lettre est décalée d\'un nombre fixe dans l\'alphabet', 'Les lettres sont rangées dans une grille de lettres', 'Le message est écrit sur une bande enroulée'], 'Avec un décalage de 3, A devient D. Il est très facile à casser, puisqu\'il n\'y a que 25 clés possibles.'),
    T('a', 5, 'Le chiffre ADFGVX combine…', ['Une substitution et une transposition', 'Seulement un décalage', 'Aucun chiffrement'], 'Les lettres sont d\'abord remplacées, puis leurs positions sont mélangées.'),
    T('a', 6, 'Le scytale est un chiffre de…', ['Transposition : les lettres sont déplacées', 'Substitution : les lettres sont remplacées', 'Hachage'], 'Les lettres du texte clair restent les mêmes, mais leur ordre change (grille lue en lignes puis colonnes).'),
    T('a', 6, 'Avec 21 lettres, pourquoi essaie-t-on des grilles comme 2×11, 3×7 ou 5×5 ?', ['Pour placer toutes les lettres, puis lire dans l\'autre sens et voir si un texte clair apparaît', 'Parce que 21 est un nombre premier', 'Pour compter les voyelles'], 'On remplit ligne par ligne et on lit colonne par colonne, pour chaque taille de grille.'),
    T('b', 2, 'Quelle stratégie consiste à tester toutes les combinaisons possibles pour casser un mot de passe ?', ['La force brute', 'L\'hameçonnage', 'La sauvegarde'], 'Plus le mot de passe est long, plus le nombre de combinaisons explose.'),
    T('b', 5, 'Dans l\'exercice du pendu, quelle stratégie teste des mots probables un à un ?', ['L\'attaque par dictionnaire', 'La force brute', 'Le chiffrement symétrique'], 'Elle teste d\'abord les mots courants, d\'où l\'intérêt d\'éviter prénoms et dates.')
  ]);
})();
