# ───────── chapitre 1 : « Une part » corrigé d'après l'audit élève (A01-01 à A01-49) ─────────
bloc("const C1 = [\n", "\n\n/* ═════════ CHAPITRE 2 : PLUSIEURS PARTS ═════════ */", lis('corr/ch01.js').rstrip('\n'))
rep(r"""{id:'part', t:'Une part', d:'Un quart, c’est quoi ?', scenes:C1, defi:D1, seuil:4,
    sait:[`${fr(1, 4)} : <b>1 part</b>, quand on coupe en <b>4 parts égales</b>.`, 'Plus le nombre du bas est grand, plus la part est petite.', '4 morceaux pas égaux : ce ne sont pas des quarts.'],
    vie:'Dans ta vie : un quart d’heure, une demi-heure, la moitié d’une pizza.'},""",
    r"""{id:'part', t:'Une part', d:'Un quart, c’est quoi ?', scenes:C1, defi:D1, seuil:6, titre:'Chapitre 1 réussi. Tu\u00a0sais\u00a0maintenant\u00a0:',
    sait:[`${fr(1, 4)} : <b>1 part</b>, quand on coupe en <b>4 parts égales</b>.` + c01_mini(4), 'Une fraction : en bas, en combien de parts égales on coupe. En haut, combien de parts on prend.', 'Plus le nombre du bas est grand, plus la part est petite.', '4 morceaux pas égaux : ce ne sont pas des quarts.' + c01_mini(4, [.13, .2, .29, .38]), 'Un quart de quoi ? Un quart d’une grande pizza est plus gros qu’un quart d’une petite.'],
    vie:'Dans ta vie : un quart d’heure, c’est 15 minutes. Une demi-heure, c’est 30 minutes. La moitié d’une pizza, c’est un demi.',
    mission:'Prends une feuille. Plie-la en 2, puis encore en 2. Ouvre-la : 4 parts égales. Colorie une part, et dis tout haut : « un quart ».'},""")
# ───────── le pont et le Coup d'œil du chapitre 1 ─────────
bloc("  part:[pont([\n", "  parts:[pont([\n", r"""  part:[c01_pont([
    {ex:{type:'pizza', a:1, b:4, c01:true}, cible:{type:'barre', libre:true}, exact:true, dis:'Refais cette part dans la tablette. Choisis le nombre de parts, puis touche ta part.', aide2:'Il faut 4 parts, dont 1 seule orange. Touche une part pour la prendre, ou pour la rendre.',
      phrases:[{q:'La pizza est coupée en 4. Alors la tablette aussi, en', opts:['4 parts égales', '1 part', '4 tablettes'], non:{1:'1, c’est la part que tu prends. Mais on coupe en 4 parts égales, comme la pizza.', 2:'Il y a une seule tablette. On la coupe en 4 parts égales.'}},
        {q:'1 part sur 4, ça s’écrit', opts:[F(1, 4), F(4, 1), F(1, 3)], non:{1:'C’est inversé. En bas : en combien on coupe, 4. En haut : combien on prend, 1.', 2:'En bas, il faut toutes les parts, même l’orange : 4. Pas seulement les 3 autres.'}}], fin:`Pizza ou tablette : c’est ${F(1, 4)}. En bas : coupé en 4. En haut : 1 part prise.`},
    {ex:{type:'barre', a:1, b:6, c01:true}, cible:{type:'pizza', libre:true}, exact:true, dis:'Refais cette part dans la pizza. Choisis le nombre de parts, puis touche ta part.', aide2:'Il faut 6 parts, dont 1 seule orange. Touche une part pour la prendre, ou pour la rendre.',
      phrases:[{q:'La tablette est coupée en 6. Alors la pizza aussi, en', opts:['6 parts égales', '1 part', '6 pizzas'], non:{1:'1, c’est la part que tu prends. Mais on coupe en 6 parts égales, comme la tablette.', 2:'Il y a une seule pizza. On la coupe en 6 parts égales.'}},
        {q:'1 part sur 6, ça s’écrit', opts:[F(1, 6), F(6, 1), F(1, 5)], non:{1:'C’est inversé. En bas : en combien on coupe, 6. En haut : combien on prend, 1.', 2:'En bas, il faut toutes les parts, même l’orange : 6. Pas seulement les 5 autres.'}}], fin:`Tablette ou pizza : c’est ${F(1, 6)}. En bas : coupé en 6. En haut : 1 part prise.`}]),
    oeil({q:'La même fraction ?', intro:'Deux cartes. La même fraction, ou pas ? Compte toutes les parts, puis les parts orange.', paires:c01_paires()})],
""")
