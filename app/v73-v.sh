#!/bin/bash
cd /tmp/claude-0/s/735456945946/scratchpad/app; D=v73
(seq 0 24 | xargs -P 6 -I{} sh -c "SORTIE=$D/v{} timeout 1700 node inv-joue.js {} voix > $D/v{}.txt 2>&1") &
(seq 0 24 | xargs -P 6 -I{} sh -c "DEFI=faux SORTIE=$D/w{} timeout 1700 node inv-joue.js {} faute voix > $D/w{}.txt 2>&1") &
wait; echo fini > $D/FINI-V
