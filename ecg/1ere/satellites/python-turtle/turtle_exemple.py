import turtle                       # bibliothèque de dessin
turtle.setup(800, 600)              # taille de la fenêtre
turtle.title("Mon film")            # titre de la fenêtre
turtle.bgcolor("black")             # couleur de fond

def rectangle(l, h, couleur):       # FONCTION : rectangle rempli
    turtle.fillcolor(couleur)       # couleur de remplissage
    turtle.begin_fill()             # début du remplissage
    for i in range(2):              # BOUCLE for : 2 fois
        turtle.forward(l)           # avance
        turtle.left(90)             # tourne
        turtle.forward(h)
        turtle.left(90)
    turtle.end_fill()               # fin du remplissage

turtle.up()                         # lève le crayon
turtle.goto(-100, -50)              # va au point sans dessiner
turtle.down()                       # baisse le crayon
turtle.pencolor("yellow")           # couleur du trait
turtle.pensize(3)                   # épaisseur du trait
rectangle(200, 100, "gold")         # appelle la fonction
turtle.up()
turtle.goto(0, 80)
turtle.down()
turtle.circle(30)                   # trace un cercle
turtle.write("Clap !", font=("Arial", 18, "bold"))  # écrit du texte
turtle.exitonclick()                # ferme au clic
