(function () {
  var T = RV.T;
  RV.add("jv_godot", "Piste Blender → Godot", "🧊", "", { a: "Cours_godot_piste.pdf|Piste Blender → Godot" }, [
    T("a", 3, "Dans Blender, quelle touche passe en mode édition ?", ["Tab", "E", "G"], "E extrude, S change l'échelle, G déplace."),
    T("a", 3, "Quelle touche change l'échelle d'un objet dans Blender ?", ["S", "E", "Tab"], "G déplace, E extrude."),
    T("a", 5, "Quel format d'export Godot comprend-il ?", ["glTF 2.0 (.glb)", ".docx", ".psd"], "Fichier → Exporter → glTF 2.0, dans le dossier godot du projet."),
    T("a", 5, "Comment sauvegarde-t-on ses modèles Blender ?", ["En versions : objet_v1.blend, objet_v2.blend…", "Dans un seul fichier écrasé à chaque fois", "On ne les sauvegarde pas"], "Le même principe de versions que pour les autres pistes."),
    T("a", 7, "Quel nœud sert de racine de la scène pour importer le modèle ?", ["Node3D", "Control", "Area3D"], "Clic droit → Instancier. Ajoute ensuite une Camera3D et une lumière, puis lance avec F5."),
    T("a", 9, "À quoi sert _process(delta) ?", ["Il est appelé à chaque image : c'est la boucle de jeu", "Il ne s'exécute qu'au démarrage", "Il ferme le jeu"], "Un script (.gd) donne un comportement à un nœud."),
    T("a", 9, "Pourquoi tient-on compte de delta dans un mouvement ?", ["Pour que le mouvement soit indépendant de la vitesse de l'ordinateur", "Pour doubler la vitesse", "Pour éviter les collisions"], "Input.is_action_pressed(\"ui_right\") teste une touche."),
    T("a", 12, "Comment définit-on une fonction en GDScript ?", ["func nom(paramètres):", "def nom(paramètres):", "function nom()"], "Les commentaires commencent par #, et l'indentation compte comme en Python."),
    T("a", 15, "Quel nœud détecte l'entrée d'un corps dans une zone ?", ["Area3D, avec le signal body_entered", "Camera3D", "Button"], "Le signal appelle une fonction : c'est ta collision. On la connecte dans _ready()."),
    T("a", 18, "Comment change-t-on de scène pour la fin de partie ?", ["get_tree().change_scene_to_file(…)", "print('fin')", "Area3D.quit()"], "Le signal pressed d'un Button appelle une fonction qui change de scène.")
  ]);
})();
