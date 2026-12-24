#!/bin/bash
# ./valide2.sh NN : monte le chapitre NN corrigé (tour 2) avec les autres chapitres figés, le rejoue avec fautes (défi raté) puis sans faute, résume.
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
N=$1; I=$((10#$N - 1)); D=v30
PV_MOI=$N PV_DST=$PWD/$D/m$N.html python3 build4.py | tail -1
SORTIE=$D/m${N}f IMAGES=1 DEFI=faux FICHIER=$PWD/$D/m$N.html timeout 1500 node inv-joue.js $I faute > $D/m${N}f.txt 2>&1
SORTIE=$D/m${N}j FICHIER=$PWD/$D/m$N.html timeout 900 node inv-joue.js $I > $D/m${N}j.txt 2>&1
echo "ch$N faute: $(tail -1 $D/m${N}f.txt | cut -c1-40) · défi raté $(grep -c 'DEFI RATE' $D/m${N}f.txt) · juste: $(tail -1 $D/m${N}j.txt | cut -c1-40)"
grep -h "^TEXTE\|^DEBORDE\|^CACHE\|^DOUBLON" $D/m${N}f.txt $D/m${N}j.txt | sed 's/ · image.*//' | sort | uniq -c | cut -c1-150
echo "statut: $(cut -f2 /home/user/jeu-fractions/audit/statut/zc-ch$N.tsv 2>/dev/null | sort | uniq -c | tr '\n' ' ') · remarques: $(grep -c "^- \[C$N-" /home/user/jeu-fractions/audit/lecteur-C/ch$N.md)"
