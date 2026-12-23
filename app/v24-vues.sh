#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app
for i in 0 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23; do COMPTE=1 SORTIE=v24/vues/s$i FICHIER=$PWD/travail.html timeout 400 node inv-joue.js $i > v24/vues/c$i.txt 2>&1; echo "$i $(grep -c '· PAUSE' v24/vues/c$i.txt) $(grep -c 'VUES' v24/vues/c$i.txt) $(tail -1 v24/vues/c$i.txt | cut -c1-40)"; done
