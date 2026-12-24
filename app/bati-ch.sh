#!/bin/bash
# Monte la version de travail d'UN chapitre : w/chNN.html (+ w/chNN.js pour lire le code monté). Ne touche à rien d'autre.
# Usage : ./bati-ch.sh 07      (prend corr/ch04.* comme modèle déjà validé, plus corr/ch07.*, plus les chapitres listés dans corr/valides.txt)
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
N=$1; [ -z "$N" ] && { echo "usage : ./bati-ch.sh NN"; exit 1; }
mkdir -p w
V=$(tr '\n' ',' < corr/valides.txt 2>/dev/null)
PV_MOI=$N PV_CORR="04,$V$N" PV_DST=$PWD/w/ch$N.html python3 build4.py | tail -1 || exit 1
python3 - "$N" <<'PY'
import re, sys
n = sys.argv[1]; d = '/tmp/claude-0/s/735456945946/scratchpad/app/w/'
s = open(d + 'ch' + n + '.html', encoding='utf-8').read()
open(d + 'ch' + n + '.js', 'w', encoding='utf-8').write(max(re.findall(r'<script>(.*?)</script>', s, re.S), key=len))
PY
node --check w/ch$N.js && echo "syntaxe bonne : w/ch$N.html"
n=$(grep -o "await S\.wait([0-9]\{4,\})" w/ch$N.js | wc -l); if [ "$n" != "0" ]; then echo "TEXTE MINUTÉ : $n attente(s) longue(s) — interdit"; fi
