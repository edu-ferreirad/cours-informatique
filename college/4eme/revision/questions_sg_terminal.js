(function () {
  var T = RV.T;
  RV.add("sg_terminal", "Terminal et Linux", "💻", "", { a: "Cours_de_Terminal.pdf|Cours Commandes du terminal", b: "memento_linux.pdf|Mémento Linux" }, [
    T("a", 3, "Que fait la commande sudo ?", ["Elle élève ses droits", "Elle supprime un dossier", "Elle liste les fichiers"], "Elle exécute une commande avec les droits d'administrateur."),
    T("a", 3, "Que fait la commande cd ?", ["Elle déplace dans les dossiers", "Elle copie un dossier", "Elle compte les fichiers"], "Même nom sous Linux et sous Windows."),
    T("a", 4, "Quel est l'équivalent Windows de la commande Linux ls ?", ["dir", "findstr", "cat"], "cd est identique. cat affiche un fichier."),
    T("a", 4, "Quel est l'équivalent Windows de grep ?", ["findstr", "dir", "sudo"], "Il cherche un mot dans le contenu des fichiers."),
    T("a", 4, "Que fait findstr /s /i \"SECRET\" C:\\Users\\user\\* ?", ["Il cherche SECRET dans le dossier et ses sous-dossiers, sans tenir compte des majuscules", "Il cherche SECRET seulement dans le dossier actuel", "Il cherche un fichier nommé SECRET"], "/s : sous-dossiers. /i : ignore la casse."),
    T("a", 6, "Comment décode-t-on un bloc de 8 bits en lettre ?", ["On le convertit en décimal, puis on cherche le caractère ASCII correspondant", "On l'ajoute à 16", "On le lit à l'envers"], "Dans PowerShell, [convert]::ToInt32(bloc,2) donne le nombre, et [char] donne le caractère."),
    T("b", 1, "Quelle commande affiche le répertoire courant ?", ["pwd", "cd ..", "ls -l"], "cd .. revient au répertoire précédent."),
    T("b", 1, "Que fait ls > liste.txt ?", ["Envoie la liste des fichiers dans liste.txt", "Affiche liste.txt", "Supprime liste.txt"], "> envoie la sortie d'une commande dans un fichier."),
    T("b", 1, "Quelle différence entre > et >> ?", [">> ajoute à la fin du fichier, > écrit à la place du contenu", "Aucune", "> ajoute, >> remplace"], "Le mémento : >> « c'est copié au bout » du fichier."),
    T("b", 1, "Que fait ls | wc -l ?", ["Elle compte les fichiers du répertoire", "Elle efface les fichiers", "Elle trie les fichiers"], "Le | envoie la sortie d'une commande dans l'entrée de la suivante."),
    T("b", 1, "Que fait rm prog1.c ?", ["Elle efface le fichier", "Elle le copie", "Elle le renomme"], "cp copie, mkdir crée un répertoire."),
    T("b", 1, "Comment demander de l'aide sur une commande ?", ["man ls ou ls --help", "aide ls", "help me ls"], "Pour ls, l'aide s'appelle avec man ls."),
    T("b", 2, "Que fait la commande ping ?", ["Elle teste l'accessibilité d'une machine", "Elle envoie un mail", "Elle copie un fichier"], "host demande au DNS l'adresse IP d'un nom."),
    T("b", 2, "Que fait ps aux ?", ["Elle liste les processus en cours d'exécution", "Elle liste les fichiers", "Elle redémarre la machine"], "Gestion des processus.")
  ]);
})();
