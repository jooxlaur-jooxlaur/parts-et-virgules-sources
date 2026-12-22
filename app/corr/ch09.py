# ───────── chapitre 9 : « À peu près » refait d'après l'audit élève (A09-01 à A09-46) ─────────
bloc("const repere = (S, x10, max) =>", "PLUS.push({id:'arrondir'", lis('corr/ch09.js'))
rep(r"""PLUS.push({id:'arrondir', t:'À peu près', d:'Arrondir · 3,95 € ≈ 4 €', scenes:CA, defi:DA, seuil:4,
  sait:['Arrondir : prendre le nombre rond le plus proche.', 'Le chiffre juste après décide : 5 ou plus, on monte.', '2,96 arrondi au dixième : 3,0.', 'Le signe ≈ veut dire « à peu près égal ».'],
  vie:'Dans ta vie : estimer un total de courses, payer l’essence au centime près.'});""",
    r"""PLUS.push({id:'arrondir', t:'À peu près', d:'Arrondir · 3,95 € ≈ 4 €', scenes:CA, defi:DA, seuil:6,
  sait:['Arrondir : remplacer un nombre par un nombre plus simple, tout près. 3,95 € ≈ 4 €. Le vrai prix reste 3,95 €.',
    'Le signe ≈ se lit « à peu près égal » : tout près, mais pas pareil.',
    'On va au voisin le plus près. Avant le milieu : on reste. Au milieu ou après : on va au-dessus.' + c09_SOUV,
    'Le raccourci : un seul chiffre décide, celui juste après l’endroit où on coupe. 0 à 4 : on reste. 5 à 9 : on va au-dessus. 9,49 arrondi à l’unité : 9. Pas 10.',
    'On dit toujours à quoi on arrondit. 2,37 : à l’unité, 2. Au dixième, 2,4. Et 2,96 au dixième : 3,0.',
    'Arrondi au-dessus : le vrai total est un peu moins. Arrondi en dessous : un peu plus.'],
  vie:'Dans ta vie : savoir si tu as assez d’argent avant la caisse, lire le prix de l’essence, vérifier une calculatrice.',
  mission:'Prends un ticket de caisse, ou regarde 3 prix dans un magasin. Cache le total. Arrondis chaque prix à l’euro et additionne de tête. Puis compare avec le vrai total : de combien tu t’es trompé ?'});""")
# le pont et le Coup d'œil du chapitre 9 (contenu)
bloc("  arrondir:[pont([\n", "  quantite:[pont([\n", r"""  arrondir:[c09_pont(),
    oeil({q:'Bien arrondi ?', intro:'Un nombre, et son arrondi. Lis d’abord à quoi on arrondit : à l’unité, ou au dixième. Bien arrondi, ou mal arrondi ?', oui:'Bien arrondi', non:'Mal arrondi', paires:C09_OEIL})],
""")
