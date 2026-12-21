#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=$1; mkdir -p $D
seq 0 24 | xargs -P 5 -I{} sh -c "node joue.js {} > $D/j{}.txt 2>&1"
seq 0 23 | xargs -P 5 -I{} sh -c "node joue.js {} faute > $D/f{}.txt 2>&1"
echo "trois-test lie-test feuille-test outils-test gestes rev robuste balises cote vues7 ponts-geste oeil-triche oeil-triche2 onglets vie-test" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 600 node {}.js > $D/{}.txt 2>&1"
echo "adapt outils5 oeil-long" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 600 node {}.js $D/{}-img > $D/{}.txt 2>&1"
timeout 60 node paires-dump.js > $D/paires.txt 2>&1; python3 verif-paires.py $D/paires.txt > $D/verif-paires.txt 2>&1
mkdir -p $D/aide-img; echo "tel petit tablette pc" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 1500 node aide-test.js {} $D/aide-img > $D/aide-{}.txt 2>&1"
timeout 600 node aide-triche.js > $D/aide-triche.txt 2>&1
timeout 300 node intro-test.js > $D/intro-test.txt 2>&1; timeout 400 node attend-test.js > $D/attend-test.txt 2>&1; timeout 900 node lect-test.js > $D/lect-test.txt 2>&1
# la mise en page : 23 tailles de fenêtre, tous les panneaux ouverts, rien de caché ni de coupé
timeout 900 node mise-test.js > $D/mise-test.txt 2>&1
# les vues liées du chapitre 1 (bouteille, horloge, bouton « Libre ») et la mise en lignes des textes (accueil, boîte, aide, réglages, 19 outils, 4 tailles)
timeout 600 node lien-test.js > $D/lien-test.txt 2>&1; timeout 1500 node texte-ecrans.js > $D/texte-ecrans.txt 2>&1
# le robot qui écoute : au vrai rythme, aucune phrase coupée ni remplacée sans geste
seq 0 24 | xargs -P 5 -I{} sh -c "timeout 1500 node joue.js {} voix > $D/v{}.txt 2>&1"
seq 0 23 | xargs -P 5 -I{} sh -c "timeout 1500 node joue.js {} faute voix > $D/w{}.txt 2>&1"
echo fini > $D/FINI
