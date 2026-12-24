#!/bin/bash
# Batterie de la version refaite (25 chapitres + zones). ./tout2.sh <dossier>   — lit la vraie page du projet.
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=$1; mkdir -p $D
# 1. le robot joueur : chaque chapitre, sans faute, puis avec une faute par question et un défi raté
seq 0 24 | xargs -P 5 -I{} sh -c "SORTIE=$D/j{} timeout 900 node inv-joue.js {} > $D/j{}.txt 2>&1"
seq 0 24 | xargs -P 5 -I{} sh -c "DEFI=faux SORTIE=$D/f{} timeout 900 node inv-joue.js {} faute > $D/f{}.txt 2>&1"
# 2. les robots adaptés à la nouvelle app
echo "outils-test prof-test lex-test tape-test" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 900 node {}.js > $D/{}.txt 2>&1"
mkdir -p $D/aide-img; echo "tel petit tablette pc" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 1700 node aide-test.js {} $D/aide-img > $D/aide-{}.txt 2>&1"
timeout 1500 node mise-test.js > $D/mise-test.txt 2>&1
timeout 1700 node texte-ecrans.js > $D/texte-ecrans.txt 2>&1
# 3. les anciens robots : ceux qui visent encore quelque chose qui existe
echo "trois-test lie-test feuille-test gestes rev robuste balises cote vues7 ponts-geste oeil-triche oeil-triche2 onglets vie-test aide-triche intro-test attend-test lect-test lien-test" | tr ' ' '\n' | xargs -P 4 -I{} sh -c "timeout 600 node {}.js > $D/vieux-{}.txt 2>&1"
echo "adapt outils5 oeil-long" | tr ' ' '\n' | xargs -P 3 -I{} sh -c "timeout 600 node {}.js $D/{}-img > $D/vieux-{}.txt 2>&1"
# 4. le robot qui écoute : au vrai rythme, aucune phrase coupée ni remplacée sans geste
seq 0 24 | xargs -P 5 -I{} sh -c "SORTIE=$D/v{} timeout 1700 node inv-joue.js {} voix > $D/v{}.txt 2>&1"
seq 0 24 | xargs -P 5 -I{} sh -c "DEFI=faux SORTIE=$D/w{} timeout 1700 node inv-joue.js {} faute voix > $D/w{}.txt 2>&1"
echo fini > $D/FINI
