#!/bin/bash
# Sonde : combien d'écrans débordent, ancienne version et nouvelle, à plusieurs tailles de téléphone (chapitres 1, 3, 5, 12)
D=${1:-sonde1}; mkdir -p $D
OLD=/home/user/jeu-fractions/sauvegardes/parts-et-virgules-mise-en-page-23-tailles.html; NEW=/home/user/jeu-fractions/parts-et-virgules.html
un() { v=$1; L=$2; H=$3; c=$4; if [ "$v" = "old" ]; then F=$OLD; else F=$NEW; fi; FICHIER=$F LARG=$L HAUT=$H timeout 900 node joue-texte.js $c > $D/$v-$L-$H-$c.log 2>&1; }
export -f un; export D OLD NEW
( for t in "414 720" "414 640" "390 664" "375 667" "375 560"; do for c in 0 2 4 11; do echo "old $t $c"; echo "new $t $c"; done; done ) | xargs -P 4 -L 1 bash -c 'un $0 $1 $2 $3'
echo FINI > $D/FINI
