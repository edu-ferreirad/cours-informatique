# CODE DE DÉPART – menu + déplacement. À modifier pour faire TON jeu.
import pygame
pygame.init()
ecran = pygame.display.set_mode((480, 270))
horloge = pygame.time.Clock()
police = pygame.font.Font(None, 32)

etat = 'menu'                                   # 'menu' ou 'jeu'
joueur = pygame.Rect(220, 120, 40, 40)
vitesse = 4
bouton = pygame.Rect(160, 150, 160, 40)

def dessiner_texte(texte, x, y, couleur=(255, 255, 255)):
    ecran.blit(police.render(texte, True, couleur), (x, y))

en_cours = True
while en_cours:
    # 1. Événements
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            en_cours = False
        if e.type == pygame.MOUSEBUTTONDOWN and etat == 'menu':
            if bouton.collidepoint(e.pos):
                etat = 'jeu'

    # 2. Mise à jour
    if etat == 'jeu':
        touches = pygame.key.get_pressed()
        if touches[pygame.K_LEFT]:
            joueur.x = joueur.x - vitesse
        if touches[pygame.K_RIGHT]:
            joueur.x = joueur.x + vitesse
        if touches[pygame.K_UP]:
            joueur.y = joueur.y - vitesse
        if touches[pygame.K_DOWN]:
            joueur.y = joueur.y + vitesse
        joueur.clamp_ip(ecran.get_rect())       # reste dans l'écran

    # 3. Dessin
    ecran.fill((27, 27, 58))
    if etat == 'menu':
        dessiner_texte('TITRE DE MON JEU', 130, 90)
        pygame.draw.rect(ecran, (0, 255, 255), bouton)
        dessiner_texte('JOUER', 200, 160, (0, 0, 0))
    else:
        pygame.draw.rect(ecran, (0, 255, 255), joueur)
    pygame.display.flip()
    horloge.tick(60)
pygame.quit()
