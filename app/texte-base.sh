#!/bin/bash
# Point de comparaison : l'ancienne version (celle en ligne) à 320×568, pour compter les pages dont le texte dépasse
D=${1:-base320}; mkdir -p $D
export FICHIER=/home/user/jeu-fractions/sauvegardes/parts-et-virgules-mise-en-page-23-tailles.html
un() { c=$1; LARG=320 HAUT=568 timeout 900 node joue-texte.js $c > $D/t-320-$c.log 2>&1; }
export -f un; export D
seq 0 24 | xargs -P 2 -L 1 bash -c 'un $0'
echo FINI > $D/FINI
