# ───────── chapitre 8 : « Fois 10, divisé par 10 » refait d'après l'audit élève (A08-01 à A08-45) ─────────
bloc("const C10 = [\n", "PLUS.push({id:'fois10'", lis('corr/ch08.js'))
rep(r"""PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:4,
  sait:['× 10 : chaque chiffre glisse d’une colonne vers la gauche. Il vaut 10 fois plus.', '÷ 10 : les chiffres glissent vers la droite.', '× 100 : 2 glissades. × 1000 : 3 glissades.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.'});""",
    r"""PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:6,
  sait:['10 petits s’échangent contre 1 plus gros. Alors chaque colonne vaut 10 fois celle de droite.', 'Multiplier par 10 : chaque chiffre glisse d’une colonne vers la gauche. Diviser par 10 : vers la droite. La virgule ne bouge pas.', 'Je vérifie le sens. Multiplier par 10, 100 ou 1 000 rend plus grand. Diviser par 10, 100 ou 1 000 rend plus petit.', 'Par 100 : 2 glissades. Par 1 000 : 3 glissades. À gauche pour multiplier, à droite pour diviser.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.', 'Le centimètre est plus petit que le mètre : il en faut plus. 1,5 m = 150 cm.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.',
  mission:'Ce soir : prends un prix sur un ticket de caisse. Dis le prix de 10 pareils. Puis mesure ta taille : dis-la en mètres, puis en centimètres.'});""")
# le pont et le Coup d'œil du chapitre (nombres jamais vus dans la leçon ni au défi)
bloc("  fois10:[pont([\n", "  arrondir:[pont([", r"""  fois10:[c08_pont([
    {n:'5,28', k:1, fin:'5,28 × 10 = 52,8. Chaque chiffre a glissé d’une colonne.',
      regle:{q:'Quand on multiplie par 10, chaque chiffre glisse…', opts:['d’une colonne vers la gauche', 'd’une colonne vers la droite', 'nulle part'], oui:'À gauche, chaque colonne vaut 10 fois plus.', non:r => r === 'x1' ? 'Vers la droite, le nombre devient plus petit. Multiplier par 10 rend plus grand : vers la gauche.' : 'Si rien ne bouge, le nombre reste pareil. × 10 : chaque chiffre glisse d’une colonne vers la gauche.'},
      puis:['3,94', '3,940', '30,94'], non:['3,940, c’est encore 3,94 : un zéro au bout ne change rien. Les chiffres glissent : 39,4.', 'Dans 30,94, seul le 3 a glissé. Tous les chiffres glissent : 39,4.']},
    {n:'39', k:-2, fin:'39 ÷ 100 = 0,39. Deux glissades. Le zéro garde la place des unités.',
      regle:{q:'Quand on divise par 100, chaque chiffre glisse…', opts:['de 2 colonnes vers la droite', 'de 2 colonnes vers la gauche', 'd’1 colonne vers la droite'], oui:'÷ 100, c’est ÷ 10, puis encore ÷ 10 : 2 glissades.', non:r => r === 'x1' ? 'Vers la gauche, le nombre grandit. ÷ 100 rend plus petit : vers la droite.' : '1 glissade, c’est ÷ 10. ÷ 100, c’est ÷ 10, puis encore ÷ 10 : 2 glissades.'},
      puis:['81', '8 100', '8,1'], non:['8 100, c’est 81 × 100 : mauvais côté. 81 ÷ 100 = 0,81.', '8,1, c’est 81 ÷ 10. Il faut encore une glissade : 0,81.']}]),
    c08_oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Prends ton temps.', paires:[['5,4 × 10', '54', '5,40', '50,4'], ['83 ÷ 100', '0,83', '8,3', '8 300'], ['0,3 × 100', '30', '0,300', '3'], ['470 ÷ 10', '47', '4 700'], ['2,6 × 1 000', '2 600', '2,6000', '260'], ['6 ÷ 10', '0,6', '60'],
      ['0,04 × 10', '0,4', '0,040', '0,004'], ['71 ÷ 10', '7,1', '710'], ['0,2 × 10', '2', '0,20'], ['350 ÷ 1 000', '0,35', '3,5']].flatMap(([c, bon, ...faux]) => [P(c, bon, true, c + ' = ' + bon)].concat(faux.map(x => P(c, x, false, c + ' = ' + bon + ', pas ' + x))))})],
""")
