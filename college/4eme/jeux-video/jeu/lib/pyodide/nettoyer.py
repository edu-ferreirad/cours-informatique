import os, shutil

poubelle = "../pyodide_retire"
os.makedirs(poubelle, exist_ok=True)
garde = ("pygame_ce", "pygame-ce")
n = 0
for f in os.listdir("."):
    inutile = f.endswith(".whl") or f.endswith("-tests.tar")
    if os.path.isfile(f) and inutile and not f.lower().startswith(garde):
        shutil.move(f, os.path.join(poubelle, f))
        n += 1
print(n, "fichiers déplacés")