#!/bin/bash
# Relecture de toutes les leçons : 25 chapitres sans faute et avec fautes (414×720), puis sans faute à 320×568 et 1280×800. 4 à la fois.
D=${1:-texte4}; mkdir -p $D
un() { L=$1; H=$2; c=$3; f=$4; if [ "$f" = "faute" ]; then LARG=$L HAUT=$H timeout 900 node joue-texte.js $c faute > $D/t-$L-$c-f.log 2>&1; else LARG=$L HAUT=$H timeout 900 node joue-texte.js $c > $D/t-$L-$c.log 2>&1; fi; }
export -f un; export D
( for c in $(seq 0 24); do echo "414 720 $c -"; echo "414 720 $c faute"; echo "320 568 $c -"; echo "1280 800 $c -"; done ) | xargs -P 4 -L 1 bash -c 'un $0 $1 $2 $3'
echo FINI > $D/FINI
