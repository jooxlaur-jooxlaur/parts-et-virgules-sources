#!/bin/bash
# Batterie finale (24/12). ./tout3.sh <dossier>   — lit la vraie page du projet. Les vieux robots périmés sont remplacés par les r2-*.
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=$1; mkdir -p $D; F=/home/user/jeu-fractions/parts-et-virgules.html
# 1. le robot joueur : chaque chapitre, sans faute, puis avec une faute par question et un défi raté
seq 0 24 | xargs -P 5 -I{} sh -c "SORTIE=$D/j{} timeout 900 node inv-joue.js {} > $D/j{}.txt 2>&1"
seq 0 24 | xargs -P 5 -I{} sh -c "DEFI=faux SORTIE=$D/f{} timeout 900 node inv-joue.js {} faute > $D/f{}.txt 2>&1"
# 2. les robots des zones
echo "outils-test tape-test" | tr ' ' '\n' | xargs -P 2 -I{} sh -c "timeout 900 node {}.js $F > $D/{}.txt 2>&1"
SORTIE=$D/prof timeout 900 node prof-test.js $F > $D/prof-test.txt 2>&1
timeout 900 node lex-test.js $F > $D/lex-test.txt 2>&1
mkdir -p $D/aide-img; echo "tel petit tablette pc" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 1700 node aide-test.js {} $D/aide-img > $D/aide-{}.txt 2>&1"
timeout 1500 node mise-test.js > $D/mise-test.txt 2>&1
timeout 1700 node texte-ecrans.js > $D/texte-ecrans.txt 2>&1
# 3. les robots encore justes, puis les robots refaits (r2)
echo "balises cote oeil-triche oeil-triche2 aide-triche intro-test attend-test" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 900 node {}.js > $D/vieux-{}.txt 2>&1"
echo "lie-test vues7 onglets lien-test trois-test feuille-test gestes ponts-geste adapt outils5 rev robuste vie-test lect-test oeil-long" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 1500 node r2-{}.js $F > $D/r2-{}.txt 2>&1"
# 4. le robot qui écoute : au vrai rythme, aucune phrase coupée ni remplacée sans geste
seq 0 24 | xargs -P 5 -I{} sh -c "SORTIE=$D/v{} timeout 1700 node inv-joue.js {} voix > $D/v{}.txt 2>&1"
seq 0 24 | xargs -P 5 -I{} sh -c "DEFI=faux SORTIE=$D/w{} timeout 1700 node inv-joue.js {} faute voix > $D/w{}.txt 2>&1"
echo fini > $D/FINI
