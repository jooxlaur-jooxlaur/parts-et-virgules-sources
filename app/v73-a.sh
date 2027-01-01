#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=v73; F=/home/user/jeu-fractions/parts-et-virgules.html
seq 0 24 | xargs -P 4 -I{} sh -c "SORTIE=$D/j{} timeout 900 node inv-joue.js {} > $D/j{}.txt 2>&1"
seq 0 24 | xargs -P 4 -I{} sh -c "DEFI=faux SORTIE=$D/f{} timeout 900 node inv-joue.js {} faute > $D/f{}.txt 2>&1"
echo fini > $D/FINI-A
timeout 1500 node mise-test.js > $D/mise-test.txt 2>&1
echo "outils-test tape-test lex-test" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 900 node {}.js $F > $D/{}.txt 2>&1"
SORTIE=$D/prof timeout 900 node prof-test.js $F > $D/prof-test.txt 2>&1
timeout 1700 node texte-ecrans.js > $D/texte-ecrans.txt 2>&1
echo fini > $D/FINI-B
echo "tel petit tablette pc" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 1700 node aide-test.js {} $D/aide-img > $D/aide-{}.txt 2>&1"
echo "balises cote oeil-triche oeil-triche2 aide-triche intro-test attend-test" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 900 node {}.js > $D/vieux-{}.txt 2>&1"
echo "lie-test vues7 onglets lien-test trois-test feuille-test gestes ponts-geste adapt outils5 rev robuste vie-test oeil-long" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 1500 node r2-{}.js $F > $D/r2-{}.txt 2>&1"
echo fini > $D/FINI-R
JSON_SORTIE=$D/lect.json TRAV=4 timeout 900 node r2-lect-test.js $F 2,20,21 > $D/r2-lect-test.txt 2>&1
echo fini > $D/FINI-L
