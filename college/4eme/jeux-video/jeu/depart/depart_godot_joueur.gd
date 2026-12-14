# CODE DE DÉPART – déplacement du joueur (à attacher à ton Node3D joueur).
extends Node3D

var vitesse = 5.0

func _process(delta):
	# Boucle de jeu : appelée à chaque image
	var direction = Vector3.ZERO
	if Input.is_action_pressed("ui_right"):
		direction.x += 1
	if Input.is_action_pressed("ui_left"):
		direction.x -= 1
	if Input.is_action_pressed("ui_up"):
		direction.z -= 1
	if Input.is_action_pressed("ui_down"):
		direction.z += 1
	position += direction * vitesse * delta
