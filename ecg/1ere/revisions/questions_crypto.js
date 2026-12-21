/* Banque de questions : Code secret : cryptographie. T(f,p,q,[bonne réponse, fausses…],explication) : f = code du PDF, p = numéro de diapositive. */
(function () {
  var T = RV.T, VF = RV.VF;
  RV.add("crypto", "Code secret : cryptographie", "🔐", "satellites/crypto/", {"a": "4.1_Cours_de_cryptologie.pdf", "b": "4.2_Cours_de_cryptoanalyse.pdf", "c": "C.1_Le_defi_du_code_secret.pdf"}, [
    T("a", 3, "Quelles sont les deux branches de la cryptologie ?", ["La cryptographie et la cryptanalyse", "Le chiffrement seul", "Le hachage et la compression"], "Cryptographie : protéger l'information. Cryptanalyse : essayer de casser la protection."),
    T("a", 3, "Quels sont les trois buts de la cryptographie ?", ["Confidentialité, intégrité, authentification", "Vitesse, taille, coût", "Sauvegarde, copie, archivage"], "Seul le destinataire lit, le message n'est pas modifié, l'expéditeur est vérifié."),
    T("a", 4, "Comment fonctionne le chiffre de César ?", ["Chaque lettre est décalée d'un nombre fixe dans l'alphabet", "Les lettres sont rangées dans une grille", "Le message est écrit sur une bande enroulée"], "Avec un décalage de 3, A devient D."),
    T("a", 5, "Le chiffre ADFGVX combine…", ["Une substitution et une transposition", "Seulement un décalage", "Aucun chiffrement"], "Les lettres sont remplacées, puis leurs positions sont mélangées."),
    T("a", 6, "La scytale est un chiffre de…", ["Transposition : les lettres sont déplacées", "Substitution : les lettres sont remplacées", "Hachage"], "Les lettres restent les mêmes, leur ordre change."),
    T("b", 2, "Quelle stratégie teste toutes les combinaisons possibles d'un mot de passe ?", ["La force brute", "L'hameçonnage", "La sauvegarde"], "Plus le mot de passe est long, plus le nombre de combinaisons explose."),
    T("b", 5, "Quelle stratégie teste des mots probables un à un ?", ["L'attaque par dictionnaire", "La force brute", "Le chiffrement symétrique"], "D'où l'intérêt d'éviter prénoms et dates."),
    T("c", 4, "Que se passe-t-il quand un groupe casse ton code ?", ["Tu perds ton bonus", "Tu gagnes un bonus", "Rien"], "Le bonus de communication est perdu. Les valeurs exactes sont dans la consigne."),
    T("c", 4, "Que gagne-t-on en cassant le code d'un autre groupe ?", ["Un bonus", "Un malus", "Rien"], "Casser le code d'un autre groupe rapporte un bonus."),
    T("c", 6, "Quel critère fait un bon chiffre ?", ["Facile à utiliser sans ordinateur", "Réservé aux experts", "Utilisable une seule fois"], "Facile, très sûr et réutilisable."),
    T("c", 7, "Dans une substitution, que fait-on ?", ["On remplace les lettres", "On déplace les lettres", "On supprime les lettres"], "Dans une transposition, on déplace les lettres."),
    T("c", 7, "Pourquoi le chiffre de César est-il facile à casser ?", ["Il n'a que 25 clés possibles", "Il utilise un ordinateur", "Il change à chaque lettre"], "On peut tester les 25 décalages."),
    T("c", 8, "Quelle lettre est la plus fréquente en français ?", ["E", "Z", "K"], "On compte les lettres du message codé : la plus fréquente correspond sans doute au E."),
    T("c", 8, "Qu'est-ce qu'une transposition garde ?", ["Les fréquences des lettres", "Les positions des lettres", "Rien du tout"], "Les lettres sont les mêmes, seul leur ordre change : c'est un indice."),
    T("c", 9, "Dans un texte aux lettres mélangées, qu'est-ce qui reste à sa place ?", ["La première et la dernière lettre de chaque mot", "Les voyelles", "Le milieu du mot"], "Le cerveau lit le mot comme un tout."),
    VF("c", 10, "Plus un mot de passe est long, plus il est solide.", true, "Il est plus long à deviner par force brute.")
  ]);
})();
