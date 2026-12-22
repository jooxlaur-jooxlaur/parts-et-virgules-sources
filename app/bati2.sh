#!/bin/bash
# Monte une version de TRAVAIL (travail.html), sans toucher à la page du projet. Vérifie la syntaxe.
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
T=/tmp/claude-0/s/735456945946/scratchpad/app/travail.html
PV_CORR="04,$(tr "\n" "," < corr/valides.txt)" PV_M16=1 PV_DST=$T python3 build4.py | tail -1 || exit 1
python3 - <<'PY'
import re
s = open('/tmp/claude-0/s/735456945946/scratchpad/app/travail.html', encoding='utf-8').read()
open('/tmp/claude-0/s/735456945946/scratchpad/app/xt.js', 'w', encoding='utf-8').write(max(re.findall(r'<script>(.*?)</script>', s, re.S), key=len))
PY
node --check xt.js && echo "syntaxe bonne"
n=$(grep -o "await S\.wait([0-9]\{4,\})" xt.js | wc -l); if [ "$n" != "0" ]; then echo "TEXTE MINUTÉ : $n attente(s) longue(s)"; fi
