# ───────── chapitre 8 : « Fois 10, divisé par 10 » refait d'après l'audit élève (A08-01 à A08-45) ─────────
bloc("const C10 = [\n", "PLUS.push({id:'fois10'", lis('corr/ch08.js'))
rep(r"""PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:4,
  sait:['× 10 : chaque chiffre glisse d’une colonne vers la gauche. Il vaut 10 fois plus.', '÷ 10 : les chiffres glissent vers la droite.', '× 100 : 2 glissades. × 1000 : 3 glissades.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.'});""",
    r"""PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:6,
  sait:['10 petits s’échangent contre 1 plus gros. Alors chaque colonne vaut 10 fois celle de droite.', 'Multiplier par 10 : chaque chiffre glisse d’une colonne vers la gauche. Diviser par 10 : vers la droite. La virgule ne bouge pas.', 'Je vérifie le sens. Multiplier rend plus grand. Diviser rend plus petit.', 'Multiplier par 100 : 2 glissades. Par 1 000 : 3 glissades.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.', 'Unité plus petite : il en faut plus. 1,5 m = 150 cm.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.',
  mission:'Ce soir : prends un prix sur un ticket de caisse. Dis le prix de 10 pareils. Puis mesure ta taille : dis-la en mètres, puis en centimètres.'});""")
