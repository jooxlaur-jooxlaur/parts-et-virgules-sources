#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app; F=/home/user/jeu-fractions/parts-et-virgules.html
seq 0 24 | xargs -P 3 -I{} sh -c "timeout 900 node v62/lag-tous.js $F {} 414 740 > v62/lag25/c{}.txt 2>&1"
printf '%s\n' "0 414 740" "1 414 740 1" "2 414 740" "6 320 568 1" "12 414 740" "15 1280 800 1" "19 414 740" "9 320 568" | xargs -P 3 -I{} sh -c 'set -- {}; MAXS=150 timeout 400 node v62/revoir-tour.js /home/user/jeu-fractions/parts-et-virgules.html $1 $2 $3 $4 > v62/rt25/c$1-$2.txt 2>&1'
timeout 200 node v62/reveil.js $F 414 740 > v73/reveil.txt 2>&1
timeout 200 node v62/aide-revoir.js $F 414 740 > v73/aide-revoir.txt 2>&1
echo fini > v73/FINI-C
