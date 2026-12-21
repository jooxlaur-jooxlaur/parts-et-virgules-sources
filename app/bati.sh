#!/bin/bash
# reconstruit, vérifie la syntaxe, compte les chapitres
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
if pgrep -x node > /dev/null; then echo "ROBOTS EN COURS"; exit 1; fi
python3 build4.py | tail -1 || exit 1
python3 - <<'PY'
import re
s = open('/home/user/jeu-fractions/parts-et-virgules.html', encoding='utf-8').read()
open('/tmp/claude-0/s/735456945946/scratchpad/app/x.js', 'w', encoding='utf-8').write(max(re.findall(r'<script>(.*?)</script>', s, re.S), key=len))
PY
node --check x.js && node err.js | tail -1
# garde-fou : aucun texte ne doit partir tout seul (une attente d'1 seconde ou plus = un texte minuté)
n=$(grep -o "await S\.wait([0-9]\{4,\})" x.js | wc -l); if [ "$n" != "0" ]; then echo "TEXTE MINUTÉ : $n attente(s) longue(s)"; grep -o ".\{80\}await S\.wait([0-9]\{4,\})" x.js; fi
