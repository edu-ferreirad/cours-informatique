# Données fictives du tournoi ECG Cup – identiques au fichier tournoi_donnees_eleve.xlsx
equipes = ["Pixel Pirates", "Neon Foxes", "Turbo Tigers", "Quantum Owls", "Cyber Wolves", "Laser Llamas", "Glitch Geckos", "Byte Bears", "Magma Moles", "Storm Sparrows", "Echo Eagles", "Jade Jaguars", "Nova Narwhals", "Rocket Rabbits", "Pulse Pandas", "Vortex Vipers"]
poules = ["A", "A", "A", "A", "B", "B", "B", "B", "C", "C", "C", "C", "D", "D", "D", "D"]
pseudos = [["Vexa", "Dash"], ["Echo", "Kiro"], ["Ivo", "Orbit"], ["Taz", "Hex"], ["Indy", "Juno"], ["Wren", "Sable"], ["Rue", "Rhea"], ["Ember", "Fable"], ["Jett", "Nyx"], ["Boltz", "Luma"], ["Tiko", "Quill"], ["Zeph", "Lux"], ["Axel", "Kyra"], ["Gigi", "Cleo"], ["Flux", "Pixie"], ["Bram", "Mox"]]
heures_jeu = [21, 6, 8, 12, 7, 11, 7, 12, 21, 4, 17, 17, 3, 14, 13, 16]
# matchs : (poule, équipe A, équipe B, score A, score B, durée en minutes)
matchs = [
    ("A", "Pixel Pirates", "Neon Foxes", 0, 4, 11),
    ("A", "Pixel Pirates", "Turbo Tigers", 0, 6, 15),
    ("A", "Pixel Pirates", "Quantum Owls", 2, 4, 12),
    ("A", "Neon Foxes", "Turbo Tigers", 6, 4, 19),
    ("A", "Neon Foxes", "Quantum Owls", 6, 6, 12),
    ("A", "Turbo Tigers", "Quantum Owls", 0, 0, 11),
    ("B", "Cyber Wolves", "Laser Llamas", 2, 2, 10),
    ("B", "Cyber Wolves", "Glitch Geckos", 2, 5, 16),
    ("B", "Cyber Wolves", "Byte Bears", 0, 2, 12),
    ("B", "Laser Llamas", "Glitch Geckos", 1, 5, 10),
    ("B", "Laser Llamas", "Byte Bears", 5, 3, 10),
    ("B", "Glitch Geckos", "Byte Bears", 5, 5, 17),
    ("C", "Magma Moles", "Storm Sparrows", 4, 0, 11),
    ("C", "Magma Moles", "Echo Eagles", 5, 6, 12),
    ("C", "Magma Moles", "Jade Jaguars", 3, 1, 8),
    ("C", "Storm Sparrows", "Echo Eagles", 5, 5, 15),
    ("C", "Storm Sparrows", "Jade Jaguars", 2, 1, 19),
    ("C", "Echo Eagles", "Jade Jaguars", 4, 5, 20),
    ("D", "Nova Narwhals", "Rocket Rabbits", 3, 3, 14),
    ("D", "Nova Narwhals", "Pulse Pandas", 2, 2, 14),
    ("D", "Nova Narwhals", "Vortex Vipers", 2, 2, 17),
    ("D", "Rocket Rabbits", "Pulse Pandas", 6, 4, 15),
    ("D", "Rocket Rabbits", "Vortex Vipers", 3, 2, 15),
    ("D", "Pulse Pandas", "Vortex Vipers", 2, 3, 10),
]
