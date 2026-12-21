#!/bin/bash
# Sonde 2 : fenêtres d'ordinateur et de tablette (le panneau d'artifact à côté de la discussion est étroit et bas)
D=${1:-sonde2}; mkdir -p $D
OLD=/home/user/jeu-fractions/sauvegardes/parts-et-virgules-mise-en-page-23-tailles.html; NEW=/home/user/jeu-fractions/parts-et-virgules.html
un() { v=$1; L=$2; H=$3; c=$4; if [ "$v" = "old" ]; then F=$OLD; else F=$NEW; fi; FICHIER=$F LARG=$L HAUT=$H timeout 900 node joue-texte.js $c > $D/$v-$L-$H-$c.log 2>&1; }
export -f un; export D OLD NEW
( for t in "700 600" "600 700" "1280 650" "1024 700" "820 1180" "900 560"; do for c in 0 2 4; do echo "old $t $c"; echo "new $t $c"; done; done ) | xargs -P 4 -L 1 bash -c 'un $0 $1 $2 $3'
echo FINI > $D/FINI
