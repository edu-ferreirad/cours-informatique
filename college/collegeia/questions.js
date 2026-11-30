// Tes questions personnelles : elles s'ajoutent à celles du jeu (pré-test, quiz final, vrai ou faux)
// et aux cartes imprimables (cartes-imprimables.html), sans toucher au jeu.
// Quiz : {q:'Question ?', o:['A','B','C','D'], a:0, e:'Explication courte'}   (a : numéro de la bonne réponse, 0 = A)
// Vrai ou faux : {t:'Affirmation', v:1, e:'Explication courte'}   (v:1 = vrai, v:0 = faux)
// Vocabulaire : celui de ton cours (entraîner, tester, biais, probabilité) et du jeu (péage, réputation, dégâts, exploitation).
// ATTENTION : le jeu ouvert depuis le site du cours est chiffré avec une copie de ces questions.
// Après chaque modification de ce fichier, envoie-le moi pour que je régénère index.html.
window.QUESTIONS={quiz:[],rumeurs:[]};
