# Parts et virgules — sources

Sources, robots de test et fichier de base de l'app « Parts et virgules » (fractions et nombres à virgule, de zéro à la 3e).
L'app en ligne : https://jooxlaur-jooxlaur.github.io/parts-et-virgules/

## Ce qu'il y a ici
- `base/` : la page de départ sur laquelle le montage s'appuie.
- `app/` : le montage (`build4.py`), les morceaux ajoutés (`*.js`, `*.css`) et tous les robots de test.
- `construit/parts-et-virgules.html` : la dernière version montée (une seule page, marche sans réseau).

## Monter l'app
`build4.py` lit `base/…-21-chapitres-18-outils.html`, applique ses remplacements dans l'ordre, ajoute les feuilles de style et les scripts, et écrit la page finale.
Les chemins dans les scripts sont ceux de la machine de travail (`/home/user/jeu-fractions/…` et un dossier temporaire) : à adapter avant de lancer ailleurs.
`bati.sh` monte puis vérifie la syntaxe. Il refuse de monter si des robots tournent.

## Tester
- `tout.sh <dossier>` : la batterie complète (parcours des 25 chapitres sans faute et avec fautes, tricheurs, aide, mise en page à 23 tailles, voix). Environ 80 minutes.
- `texte-tout.sh <dossier>` : relecture de tous les écrans à 3 tailles.
- `inv-tout.sh <dossier>` : inventaire en images de chaque écran.
Les robots utilisent Playwright (Chromium).

## Ce qui n'est pas ici
Le journal de conception et les documents de travail restent privés.
