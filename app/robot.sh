#!/bin/bash
# Lance un robot existant sur UN fichier monté, sans toucher au robot : ./robot.sh outils-test.js w/ch90.html [arguments du robot…]
cd /tmp/claude-0/s/735456945946/scratchpad/app || exit 1
R=$1; F=$(readlink -f "$2"); shift 2
T="_r-$$-$R"; sed "s#/home/user/jeu-fractions/parts-et-virgules.html#$F#g" "$R" > "$T"
node "$T" "$@"; c=$?; mv "$T" w/"$T".fait 2>/dev/null; exit $c
