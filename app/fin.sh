#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=log10; mkdir -p $D
(node joue.js 17 > $D/j17.txt 2>&1; node joue.js 17 faute > $D/f17.txt 2>&1) &
(node joue.js 15 faute > $D/f15.txt 2>&1; node joue.js 3 faute > $D/f3.txt 2>&1) &
echo "ponts-geste oeil-triche2 trois-test vues7 onglets gestes" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 600 node {}.js > $D/{}.txt 2>&1"
echo "adapt outils5 oeil-long" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 600 node {}.js $D/{}-img > $D/{}.txt 2>&1"
wait; timeout 60 node paires-dump.js > $D/paires.txt 2>&1; python3 verif-paires.py $D/paires.txt > $D/verif-paires.txt 2>&1
echo fini > $D/FINI
