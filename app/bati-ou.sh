#!/bin/bash
# Monte la version de travail « outils / accueil / aide » : w/chNN.html (NN = 90 pour les outils, 91 pour accueil-aide-leçon), AVEC le moteur 16 (profils, lexique…).
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
N=$1; [ -z "$N" ] && { echo "usage : ./bati-ou.sh 90|91"; exit 1; }
mkdir -p w
V=$(tr '\n' ',' < corr/valides.txt 2>/dev/null)
PV_M16=1 PV_CORR="04,$V$N" PV_DST=$PWD/w/ch$N.html python3 build4.py | tail -1 || exit 1
python3 - "$N" <<'PY'
import re, sys
n = sys.argv[1]; d = '/tmp/claude-0/s/735456945946/scratchpad/app/w/'
s = open(d + 'ch' + n + '.html', encoding='utf-8').read()
open(d + 'ch' + n + '.js', 'w', encoding='utf-8').write(max(re.findall(r'<script>(.*?)</script>', s, re.S), key=len))
PY
node --check w/ch$N.js && echo "syntaxe bonne : w/ch$N.html"
