#!/bin/bash
# Inventaire en images : chaque écran des 25 chapitres, sans faute puis avec une faute à chaque question. 4 à la fois.
D=${1:-../audit/inv}; mkdir -p $D
un() { c=$1; m=$2; n=$(printf "ch%02d" $((c+1))); mkdir -p $D/$n; if [ "$m" = "faute" ]; then IMAGES=1 SORTIE=$D/$n/faute timeout 900 node inv-joue.js $c faute > $D/$n/parcours-faute.txt 2>&1; else IMAGES=1 SORTIE=$D/$n/juste timeout 900 node inv-joue.js $c > $D/$n/parcours-juste.txt 2>&1; fi; }
export -f un; export D
( for c in $(seq 0 24); do echo "$c juste"; echo "$c faute"; done ) | xargs -P 4 -L 1 bash -c 'un $0 $1'
echo FINI > $D/FINI
