# ───────── chapitre 5 : « La virgule arrive » refait d'après l'audit élève (A05-01 à A05-54) ─────────
bloc("const C5 = [\n", "\n\n/* ═════════ CHAPITRE 6 : LES CENTIMES ═════════ */", lis('corr/ch05.js'))
rep(r"""{id:'virgule', t:'La virgule arrive', d:'Un dixième = 0,1', scenes:C5, defi:D5, seuil:4,
    sait:[`Un dixième : ${fr(1, 10)} = 0,1`, 'Avant la virgule : les unités entières. Après : les dixièmes.', `0,5 = ${fr(5, 10)} = ${fr(1, 2)} : la moitié.`, 'Pour comparer : d’abord les unités entières.'],
    vie:'Dans ta vie : 7,4 cm sur la règle, une bouteille de 1,5 L, 37,5° de fièvre.'},""",
    r"""{id:'virgule', t:'La virgule arrive', d:'Un dixième = 0,1', scenes:C5, defi:D5, seuil:6,
    sait:[`Un dixième : une tablette coupée en 10, 1 part. ${fr(1, 10)} = 0,1`,
      'Deux cases, et la virgule entre les deux. Avant : les unités entières. Après : les dixièmes.' + places(`1,${dx(3)}`, [['1 unité entière'], ['3 dixièmes', 'lh']]),
      '10 dixièmes font 1 unité : après 0,9 vient 1.',
      `0,5 = ${fr(5, 10)} = ${fr(1, 2)} : la moitié. Un cinquième, c’est 0,2.`,
      'Pour comparer : d’abord les unités entières. Pareilles ? Alors les dixièmes.'],
    vie:'Dans ta vie : 7,4 cm sur ta règle, une bouteille de 1,5 L, un saut de 3,1 mètres.<br><b>Ta mission :</b> mesure ta gomme avec ta vraie règle. Dis le nombre tout haut, avec la virgule.',
    mission:'Prends ta vraie règle. Mesure ta gomme, depuis le 0. Compte les centimètres entiers, puis les petites parts. Dis le nombre tout haut, avec la virgule.'},""")
