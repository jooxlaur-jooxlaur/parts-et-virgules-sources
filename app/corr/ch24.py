# ───────── chapitre 24 : « Tout ensemble » refait d'après l'audit élève (A24-01 à A24-43) ─────────
bloc("const etapes = (S, L) =>", "PLUS.push({id:'brevet'", lis('corr/ch24-outils.js') + lis('corr/ch24.js'))
bloc("PLUS.push({id:'brevet'", "VIE.push({ico:'🧾', q:'2 menus", r"""PLUS.push({id:'brevet', t:'Tout ensemble', d:'L’ordre des calculs · les longs problèmes · la racine carrée', scenes:CBR, defi:DBR, seuil:6,
  sait:['L’ordre : 1. les parenthèses. 2. les × et les ÷. 3. les + et les −. Dans une même famille : de gauche à droite. ' + c24_c('5 + 2 × 3 = 11.'),
    'Un long problème : une étape à la fois. Sur ta feuille, écris un nom devant chaque nombre.',
    `Un nombre décimal s’arrête : ${c24_c(`${fr(1, 4)} = 0,25.`)} Mais ${c24_c(`${fr(1, 3)} = 0,333…`)} ne s’arrête jamais.`,
    `Deux fractions, le même nombre ? Recolle les parts, ou fais les produits en croix. ${c24_c(`${fr(2, 4)} = ${fr(3, 6)}`)}, parce que ${c24_c('2 × 6 = 3 × 4.')}`,
    `La racine carrée, c’est le côté du carré. ${c24_c(`${c24_r(16)} = 4`)}, parce que ${c24_c('4 × 4 = 16.')} Ce n’est pas la moitié.` + c24_mini()],
  vie:'Dans ta vie : 2 sandwichs et 1 jus, c’est un paquet, puis on ajoute. Des soldes, puis la monnaie : deux étapes. Une chambre carrée de 16 dalles : 4 dalles le long du mur.',
  mission:'Prends un vrai ticket de caisse. Cherche une ligne avec plusieurs fois la même chose, comme « 3 × ». Calcule ce paquet, puis ajoute une autre ligne. Ou bien : trouve un sol carrelé, et fais un carré plein de dalles avec ton doigt. Combien de dalles en tout ? Combien sur un côté ?'});
""")
rep("'Un nombre qui peut s’écrire avec une virgule, comme 2,5.'", "'Un nombre qu’on peut écrire avec une virgule, et qui s’arrête : 2,5. Un quart aussi : 0,25. Un entier aussi : 3 = 3,0. Mais pas un tiers : 0,333… ne s’arrête jamais.'")
bloc("  brevet:[pont([\n", "  /* ───────── les 4 chapitres ajoutés ───────── */", r"""  brevet:[c24_pont(C24_PONT), c24_oeil()],
""")
