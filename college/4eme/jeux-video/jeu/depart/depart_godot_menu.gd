# CODE DE DÉPART – menu (à attacher au nœud Control racine de la scène menu).
# Connecte le signal "pressed" de chaque bouton à la fonction correspondante.
extends Control

func _on_jouer_pressed():
	get_tree().change_scene_to_file("res://niveau1.tscn")

func _on_quitter_pressed():
	get_tree().quit()
