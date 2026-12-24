# ───────── chapitre 6 : « Les centimes » refait d'après l'audit élève (A06-01 à A06-57) ─────────
bloc("const C6 = [\n", "\n\n\n/* ═════════ CHAPITRE 7 : LES MILLIÈMES ═════════", lis('corr/ch06.js'))
rep(r"""{id:'centimes', t:'Les centimes', d:'0,25 € · 0,5 = 0,50', scenes:C6, defi:D6, seuil:4,
    sait:['1 centime : 1 centième d’euro. 0,01 €', '0,5 = 0,50 : un zéro à la fin ne change rien.', '0,3 est plus grand que 0,25 : 30 centimes contre 25.', `0,25 = ${fr(1, 4)} · 0,50 = ${fr(1, 2)} · 0,75 = ${fr(3, 4)}`],
    vie:'Dans ta vie : tous les prix. 1,45 € est moins cher que 1,5 €.'},""",
    r"""{id:'centimes', t:'Les centimes', d:'0,25 € · 0,5 = 0,50', scenes:C6, defi:D6, seuil:6,
    sait:['1 euro = 100 centimes. 1 centime : 1 centième d’euro. 0,01 €', 'Un prix se lit en deux fois : 2,50 €, c’est 2 euros et 50 centimes.', 'La place du chiffre compte : 0,5 €, c’est 50 centimes. 0,05 €, c’est 5 centimes.', 'Après la virgule, un zéro tout à droite ne change rien : 0,5 = 0,50. Ailleurs, il change tout : 2 n’est pas 20.', 'Pour comparer : le même nombre de chiffres après la virgule. 0,3 devient 0,30 : plus grand que 0,25.', `0,50 = ${fr(1, 2)} · 0,25 = ${fr(1, 4)} · 0,75 = ${fr(3, 4)}`, '« Centi » veut dire cent : 100 centimes dans 1 euro, 100 centimètres dans 1 mètre.'],
    vie:'Dans ta vie : tous les prix. 1,45 € est moins cher que 1,5 €.', mission:'Prends un ticket de caisse, ou regarde 3 étiquettes dans un magasin. Lis chaque prix à voix haute : « tant d’euros et tant de centimes ». Lequel est le moins cher ?'},""")
# la carte de fin : le piège n° 1 avec ses deux pièces dessinées (A06-55)
rep("'La place du chiffre compte : 0,5 €, c’est 50 centimes. 0,05 €, c’est 5 centimes.'", "'La place du chiffre compte : 0,5 €, c’est 50 centimes. 0,05 €, c’est 5 centimes.' + c06_minip([[50, '0,5 €'], [5, '0,05 €']])")
# ───────── le pont et le Coup d'œil du chapitre 6 (A06-39 à A06-49) ─────────
bloc("  centimes:[pont([\n", "  division:[pont([\n", r"""  centimes:[c06_pont,
    /* toujours un nombre à virgule d'un côté ; de l'autre, des pièces, un carré qu'on peut compter, ou un autre nombre */
    oeil({intro:'Un nombre à virgule. À côté : des pièces, un carré de 100 cases, ou un autre nombre. La même quantité, ou pas ?', paires:c06_paires()})],
""")
