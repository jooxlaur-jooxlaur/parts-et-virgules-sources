
/* ═════════ LES PONTS, SUITE : les 12 chapitres de calcul ═════════
   Les mêmes deux pages, juste avant le défi. Ici l'exemple est un calcul écrit ; l'élève pose le résultat lui-même
   sur une droite, dans un tableau ou dans une tablette. Puis « Coup d'œil » : un calcul et un résultat — pareil, ou pas ?
   ⚪ Choix de conception : l'étude de Rau, Aleven & Rummel (2017) porte sur des dessins de fractions, pas sur ces chapitres.
   Les pièges du « Coup d'œil » sont les erreurs connues de chaque chapitre (ajouter les bas, ajouter au lieu de multiplier, « moins » = négatif…). */
{ const F = fr, E = (txt, a, b) => ({type:'ecrit', txt, a:a || 0, b:b || 1}), L2 = (lignes, a, b) => ({type:'ecrit', lignes, a:a || 0, b:b || 1}),
    sp = x => typeof x === 'string' || Array.isArray(x) ? E(x) : x, V = (sp, ...vu) => Object.assign(sp, {vu}), Bv = (a, b, o) => Object.assign({type:'barre', a, b}, o), P = (g, d, pareil, nom) => ({g:sp(g), d:sp(d), pareil:!!pareil, nom}),
    /* une liste « calcul, bon résultat, mauvais résultats » → une paire juste, et une par mauvais résultat */
    duo = L => L.flatMap(([c, bon, ...faux]) => [P(c, bon, true, pTxt(c) + ' = ' + pTxt(bon))].concat(faux.filter(Boolean).map(f => P(c, f, false, pTxt(c) + ' ≠ ' + pTxt(f))))),
    NB = {q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Réponds d’un coup d’œil.'},
    T4 = {type:'tableau', rangs:[0, -1, -2, -3]}, TD = {type:'tableau', rangs:[1, 0, -1, -2]}, E20 = {type:'droite', n:1, U:20, pasLab:5, unite:'€'}, REL = {type:'droite', n:1, U:10, v0:-5, zero:5};
  const PONTS2 = {
  milliemes:[pont([
    {tag:'L’écriture', ex:E([[125, 1000]], 125, 1000), cible:T4, dis:'Écris cette fraction dans le tableau.', aide1:'Pas encore. 125 millièmes : 100 + 20 + 5. Et 100 millièmes font 1 dixième.', aide2:'1 dixième, 2 centièmes, 5 millièmes : 0,125.',
      phrases:[{q:'Le 3e chiffre après la virgule compte', opts:['les millièmes', 'les centièmes', 'les milliers'], non:'Après la virgule : dixièmes, centièmes, puis millièmes.'},
        {q:'100 millièmes, c’est', opts:['1 dixième', '1 centième', '1 unité'], non:'10 millièmes font 1 centième. 100 millièmes font 1 dixième.'}], fin:`${F(125, 1000)} = 0,125.`},
    {tag:'L’écriture', ex:E('7 millièmes', 7, 1000), cible:T4, dis:'Écris 7 millièmes dans le tableau.', aide1:'Pas encore. Dans quelle colonne vont les millièmes ?', aide2:'0 unité, 0 dixième, 0 centième, 7 millièmes : 0,007.',
      phrases:[{q:'7 millièmes s’écrit', opts:['0,007', '0,7', '0,07'], non:'Les millièmes : 3e place après la virgule. Il faut deux zéros avant le 7.'},
        {q:'Le plus grand des deux, c’est', opts:['0,1', '0,007', 'pareil'], non:'0,1 : 100 millièmes. 0,007 : 7 millièmes.'}], fin:'0,007 : 7 millièmes. Les deux zéros gardent la place.'}]),
    oeil(Object.assign({paires:[P('0,5', '0,500', 1), P('0,125', [[125, 1000]], 1), P('0,25', '0,250', 1), P('0,007', [[7, 1000]], 1), P('0,030', '0,03', 1), P('1,250', '1,25', 1), P([[45, 1000]], '0,045', 1),
      P('0,7', '0,007'), P('0,5', '0,005'), P('0,35', '0,305'), P([[125, 1000]], '1,25'), P('0,09', '0,9'), P('0,045', '0,45'), P([[7, 1000]], '0,07'), P('0,50', '0,05'), P('0,250', '0,025'), P('1,20', '1,02')]}, NB, {intro:'Deux écritures. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  fois10:[pont([
    {tag:'Le calcul', ex:E('4,35 × 10', 435, 10), cible:TD, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. × 10 : chaque chiffre vaut 10 fois plus. Il glisse d’une colonne vers la gauche.', aide2:'Le 4 passe aux dizaines, le 3 aux unités, le 5 aux dixièmes : 43,5.',
      phrases:[{q:'Quand on multiplie par 10, chaque chiffre glisse', opts:['d’une colonne vers la gauche', 'd’une colonne vers la droite', 'nulle part'], non:'× 10 : chaque chiffre vaut 10 fois plus. Il monte d’une colonne, vers la gauche.'},
        {q:'4,35 × 10 =', opts:['43,5', '4,350', '40,35'], non:{1:'Ajouter un zéro ne change rien : 4,350 = 4,35.', 2:'Tous les chiffres glissent, pas seulement le 4.'}}], fin:'4,35 × 10 = 43,5. Les chiffres glissent d’une colonne.'},
    {tag:'Le calcul', ex:E('27 ÷ 100', 27, 100), cible:TD, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. ÷ 100 : chaque chiffre vaut 100 fois moins. Il glisse de 2 colonnes vers la droite.', aide2:'Le 2 passe aux dixièmes, le 7 aux centièmes : 0,27.',
      phrases:[{q:'Quand on divise par 100, chaque chiffre glisse', opts:['de 2 colonnes vers la droite', 'de 2 colonnes vers la gauche', 'd’1 colonne vers la droite'], non:'÷ 100 : 100 fois moins. Deux colonnes vers la droite (100 a deux zéros).'},
        {q:'27 ÷ 100 =', opts:['0,27', '2 700', '2,7'], non:{1:'Ça, c’est 27 × 100.', 2:'Ça, c’est 27 ÷ 10.'}}], fin:'27 ÷ 100 = 0,27.'}]),
    oeil(Object.assign({paires:duo([['4,35 × 10', '43,5', '4,350'], ['27 ÷ 100', '0,27', '2,7', '2 700'], ['0,6 × 100', '60', '0,600', '6'], ['350 ÷ 10', '35', '3 500'], ['1,2 × 1 000', '1 200', '1,2000', '120'], ['8 ÷ 10', '0,8', '80'], ['0,05 × 10', '0,5', '0,050', '0,005'], ['63 ÷ 10', '6,3', '630'], ['0,4 × 10', '4', '0,40'], ['150 ÷ 100', '1,5', '15']])}, NB))],
  arrondir:[pont([
    {tag:'Le nombre', ex:E('3,7', 37, 10), cible:{type:'droite', n:10, labs:['3', '4']}, sol:{n:10, k:7}, nom:'3,7', dis:'Place 3,7 sur la droite.', aide1:'Pas encore. 3,7 : on part de 3, puis 7 dixièmes.', aide2:'Pars de 3. Avance de 7 petits pas.',
      phrases:[{q:'3,7 est plus près de', opts:['4', '3', 'pile au milieu'], non:'Le milieu, c’est 3,5. 3,7 l’a dépassé : il est plus près de 4.'},
        {q:'Arrondi à l’unité, 3,7 devient', opts:['4', '3', '3,5'], non:'Arrondir à l’unité : prendre l’entier le plus proche. Ici, 4.'}], fin:'3,7 ≈ 4. On prend le voisin le plus proche.'},
    {tag:'Le nombre', ex:E('2,96', 296, 100), cible:{type:'droite', n:10, labs:['2,9', '3']}, sol:{n:10, k:6}, nom:'2,96', dis:'Place 2,96 sur la droite.', aide1:'Pas encore. On part de 2,9 = 2,90. Chaque petit pas : 1 centième.', aide2:'Pars de 2,90. Avance de 6 petits pas : 2,96.',
      phrases:[{q:'2,96 est plus près de', opts:['3', '2,9', 'pile au milieu'], non:'Le milieu, c’est 2,95. 2,96 l’a dépassé.'},
        {q:'Arrondi au dixième, 2,96 devient', opts:['3,0', '2,9', '2,10'], non:{1:'2,96 a dépassé le milieu (2,95) : on monte.', 2:'Après 2,9 vient 3,0 : dix dixièmes font une unité.'}}], fin:'2,96 ≈ 3,0 au dixième.'}]),
    oeil({q:'Bien arrondi à l’unité ?', intro:'Un nombre, et un arrondi à l’unité. Bien arrondi, ou pas ? Réponds d’un coup d’œil.', oui:'Bien arrondi', non:'Mal arrondi',
      paires:[['3,7', 4, 3], ['6,2', 6, 7], ['12,5', 13, 12], ['0,8', 1, 0], ['9,49', 9, 10], ['7,51', 8, 7], ['19,6', 20, 19], ['4,3', 4, 5], ['15,1', 15, 16], ['2,49', 2, 3]].flatMap(([x, bon, faux]) => [P(x, '≈ ' + bon, true, x + ' ≈ ' + bon), P(x, '≈ ' + faux, false, x + ' ≈ ' + bon + ', pas ' + faux)])})],
  quantite:[pont([
    {tag:'Le calcul', ex:V(E([[3, 4], 'de 20 €'], 15, 1), Bv(3, 4, {tot:'20 €'})), cible:E20, sol:{n:1, k:15}, nom:'15 €', dis:'Place le résultat sur la droite des euros.', aide1:'Pas encore. Coupe 20 € en 4 parts égales. Une part : combien ?', aide2:'20 ÷ 4 = 5 € la part. Trois parts : 3 × 5 = 15 €.',
      phrases:[{q:'Le 4 du bas dit de', opts:['couper 20 en 4', 'multiplier 20 par 4', 'enlever 4'], non:'Le bas dit en combien on coupe : 20 ÷ 4 = 5.'},
        {q:`${F(3, 4)} de 20 €, c’est`, opts:['15 €', '5 €', '60 €'], non:{1:'5 €, c’est un seul quart. Il en faut 3.', 2:'On coupe d’abord en 4. Puis on prend 3 parts.'}}], fin:`${F(3, 4)} de 20 € : 20 ÷ 4 × 3 = 15 €.`},
    {tag:'Le calcul', ex:V(E([[2, 5], 'de 30'], 12, 1), Bv(2, 5, {tot:'30'})), cible:{type:'droite', n:1, U:30, pasLab:5}, sol:{n:1, k:12}, nom:'12', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Coupe 30 en 5 parts égales. Une part : combien ?', aide2:'30 ÷ 5 = 6. Deux parts : 2 × 6 = 12.',
      phrases:[{q:'Un cinquième de 30, c’est', opts:['6', '5', '15'], non:'30 ÷ 5 = 6.'},
        {q:`${F(2, 5)} de 30, c’est`, opts:['12', '6', '75'], non:{1:'6, c’est un seul cinquième. Il en faut 2.', 2:'On divise par le bas (5). On multiplie par le haut (2).'}}], fin:`${F(2, 5)} de 30 : 30 ÷ 5 × 2 = 12.`}]),
    oeil(Object.assign({paires:duo([[[[1, 2], 'de 10'], '5', '2'], [[[3, 4], 'de 20'], '15', '5'], [[[1, 4], 'de 12'], '3', '4'], [[[2, 3], 'de 9'], '6', '3'], [[[2, 5], 'de 30'], '12', '6'], [[[1, 10], 'de 50'], '5', '10'], [[[3, 4], 'de 8'], '6', '12'], [[[1, 3], 'de 12'], '4', '36'], [[[1, 5], 'de 20'], '4', '15'], [[[3, 10], 'de 100'], '30', '10']])}, NB))],
  addvirgule:[pont([
    {tag:'Le calcul', ex:V(E('0,7 + 0,5', 12, 10), Bv(7, 10), Bv(5, 10, {ajout:true})), cible:{type:'droite', n:10, U:2}, nom:'1,2', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Va à 0,7. Puis avance encore de 5 dixièmes.', aide2:'7 dixièmes + 5 dixièmes = 12 dixièmes. Avance de 12 petits pas.',
      phrases:[{q:'7 dixièmes + 5 dixièmes, ça fait', opts:['12 dixièmes', '12 unités', '12 centièmes'], non:'On ajoute des dixièmes à des dixièmes : on obtient des dixièmes.'},
        {q:'12 dixièmes, c’est', opts:['1,2', '0,12', '12,0'], non:{1:'10 dixièmes font 1 unité. Il reste 2 dixièmes : 1,2.', 2:'12 dixièmes, pas 12 unités.'}}], fin:'0,7 + 0,5 = 1,2. Dix dixièmes font une unité.'},
    {tag:'Le calcul', ex:E('2,5 + 0,75', 325, 100), cible:{type:'tableau', cols:3}, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. 2,5, c’est 2,50. Aligne : dixièmes sous dixièmes.', aide2:'50 centièmes + 75 centièmes = 125 centièmes = 1,25. Avec les 2 unités : 3,25.',
      phrases:[{q:'Pour additionner, 2,5 s’écrit aussi', opts:['2,50', '2,05', '25'], non:'Un zéro à droite ne change rien : 2,5 = 2,50.'},
        {q:'2,5 + 0,75 =', opts:['3,25', '2,80', '0,100'], non:{1:'On n’ajoute pas 5 et 75. 5 dixièmes, c’est 50 centièmes.', 2:'On aligne les virgules d’abord.'}}], fin:'2,5 + 0,75 = 3,25.'}]),
    oeil(Object.assign({paires:duo([['0,7 + 0,5', '1,2', '0,12'], ['2,5 + 0,75', '3,25', '2,80'], ['0,4 + 0,6', '1', '0,10'], ['1,6 + 0,7', '2,3', '1,13'], ['0,25 + 0,5', '0,75', '0,30'], ['3 − 0,5', '2,5', '3,5'], ['0,9 + 0,2', '1,1', '0,11'], ['1,5 + 1,5', '3,0', '2,10'], ['0,8 + 0,2', '1,0', '0,10'], ['0,35 + 0,25', '0,60', '0,510']])}, NB))],
  addfrac:[pont([
    {tag:'Le calcul', ex:V(E([[1, 2], '+', [1, 4]], 3, 4), Bv(1, 2), Bv(1, 4, {ajout:true})), cible:{type:'barre', n:4}, dis:'La tablette est coupée en 4. Prends le résultat.', aide1:'Pas encore. Un demi, en quarts, ça fait combien ?', aide2:'Un demi = 2 quarts. Plus 1 quart : prends 3 parts.',
      phrases:[{q:`${F(1, 2)}, en quarts, ça fait`, opts:[F(2, 4), F(1, 4), F(4, 2)], non:'Coupe le demi en 2 : tu obtiens 2 quarts.'},
        {q:`${F(1, 2)} + ${F(1, 4)} =`, opts:[F(3, 4), F(2, 6), F(2, 4)], non:{1:'On n’ajoute pas les bas. Il faut d’abord des parts de même taille.', 2:'2 quarts + 1 quart = 3 quarts.'}}], fin:`${F(1, 2)} + ${F(1, 4)} = ${F(2, 4)} + ${F(1, 4)} = ${F(3, 4)}.`},
    {tag:'Le calcul', ex:V(E([[2, 3], '+', [1, 6]], 5, 6), Bv(2, 3), Bv(1, 6, {ajout:true})), cible:{type:'droite', n:6}, nom:'5/6', dis:'La droite est coupée en 6. Place le résultat.', aide1:'Pas encore. Un tiers, en sixièmes, ça fait combien ?', aide2:'2 tiers = 4 sixièmes. Plus 1 sixième : avance de 5 pas.',
      phrases:[{q:`${F(2, 3)}, en sixièmes, ça fait`, opts:[F(4, 6), F(2, 6), F(3, 6)], non:'Chaque tiers vaut 2 sixièmes. 2 tiers : 4 sixièmes.'},
        {q:`${F(2, 3)} + ${F(1, 6)} =`, opts:[F(5, 6), F(3, 9), F(3, 6)], non:{1:'On n’ajoute pas les bas.', 2:'4 sixièmes + 1 sixième = 5 sixièmes.'}}], fin:`${F(2, 3)} + ${F(1, 6)} = ${F(4, 6)} + ${F(1, 6)} = ${F(5, 6)}.`}]),
    oeil(Object.assign({paires:[P([[1, 2], '+', [1, 4]], {type:'barre', a:3, b:4, n:4}, 1, '1/2 + 1/4 = 3/4'), P([[1, 2], '+', [1, 4]], [[2, 6]], 0, '1/2 + 1/4 ≠ 2/6'), P([[1, 3], '+', [1, 3]], {type:'pizza', a:2, b:3, n:3}, 1, '1/3 + 1/3 = 2/3'), P([[1, 3], '+', [1, 3]], [[2, 6]], 0, '1/3 + 1/3 ≠ 2/6'),
      P([[1, 4], '+', [1, 4]], {type:'barre', a:1, b:2, n:2}, 1, '1/4 + 1/4 = 1/2'), P([[1, 4], '+', [1, 4]], [[2, 8]], 0, '1/4 + 1/4 ≠ 2/8'), P([[2, 5], '+', [1, 5]], [[3, 5]], 1), P([[2, 5], '+', [1, 5]], [[3, 10]], 0),
      P([[1, 2], '+', [1, 2]], '1', 1), P([[1, 2], '+', [1, 2]], [[2, 4]], 0), P([[2, 3], '+', [1, 6]], {type:'droite', a:5, b:6, n:6}, 1, '2/3 + 1/6 = 5/6'), P([[2, 3], '+', [1, 6]], [[3, 9]], 0), P([[1, 2], '+', [1, 3]], [[5, 6]], 1), P([[1, 2], '+', [1, 3]], [[2, 5]], 0),
      /* des « pas pareil » dessinés, et d'autres erreurs que « ajouter les bas » : sinon « un dessin → pareil » suffit pour gagner */
      P([[1, 2], '+', [1, 4]], {type:'barre', a:2, b:6, n:6}, 0, '1/2 + 1/4 ≠ 2/6'), P([[1, 3], '+', [1, 3]], {type:'pizza', a:2, b:6, n:6}, 0, '1/3 + 1/3 ≠ 2/6'), P([[2, 3], '+', [1, 6]], {type:'droite', a:3, b:6, n:6}, 0, '2/3 + 1/6 ≠ 3/6'),
      P([[1, 4], '+', [1, 4]], [[2, 4]], 1), P([[1, 6], '+', [1, 6]], [[1, 3]], 1), P([[1, 2], '+', [1, 3]], [[2, 6]], 0),
      P([[3, 8], '+', [1, 8]], [[4, 8]], 1), P([[3, 8], '+', [1, 8]], [[4, 16]], 0), P([[1, 5], '+', [3, 5]], [[4, 5]], 1), P([[1, 5], '+', [3, 5]], [[4, 10]], 0),
      /* des résultats faux mais « assez grands » : « une somme dépasse ses morceaux » ne suffit plus, il faut compter */
      P([[1, 2], '+', [1, 3]], [[2, 3]], 0), P([[2, 5], '+', [1, 5]], [[4, 5]], 0), P([[1, 2], '+', [1, 4]], '1', 0), P([[1, 4], '+', [1, 4]], [[3, 4]], 0), P([[3, 8], '+', [1, 8]], [[5, 8]], 0), P([[1, 6], '+', [1, 6]], [[2, 3]], 0)]}, NB))],
  multiplier:[pont([
    {tag:'Le calcul', ex:V(E(['3 ×', [2, 5]], 6, 5), Bv(2, 5), Bv(2, 5), Bv(2, 5)), cible:{type:'droite', n:5, U:2}, nom:'6/5', dis:'Place le résultat sur la droite.', aide1:'Pas encore. 3 fois 2 cinquièmes : 3 sauts de 2 pas.', aide2:'3 × 2 = 6 cinquièmes. Avance de 6 pas : tu dépasses 1.',
      phrases:[{q:`3 × ${F(2, 5)}, c’est`, opts:['3 sauts de 2 cinquièmes', '2 sauts de 3', '3 cinquièmes'], non:'On répète 3 fois la même longueur : 2 cinquièmes.'},
        {q:`3 × ${F(2, 5)} =`, opts:[F(6, 5), F(6, 15), F(5, 5)], non:{1:'On ne multiplie pas le bas : les parts gardent leur taille (des cinquièmes).', 2:'3 × 2 = 6 parts.'}}], fin:`3 × ${F(2, 5)} = ${F(6, 5)}. Le haut est multiplié. Le bas ne change pas.`},
    {tag:'Le calcul', ex:V(E([[1, 2], 'de', [1, 3]], 1, 6), Bv(1, 3, {sous:'la moitié de l’orange'})), cible:{type:'barre', libre:true}, sol:{n:6}, dis:'Prends la moitié d’un tiers de la tablette.', aide1:'Pas encore. Coupe d’abord en 3. Puis coupe un tiers en 2.', aide2:'Chaque tiers coupé en 2 : 6 parts en tout. Prends-en 1.',
      phrases:[{q:'La moitié d’un tiers, c’est', opts:['un sixième', 'un cinquième', 'deux tiers'], non:'3 tiers, chacun coupé en 2 : 6 parts égales. Une part : un sixième.'},
        {q:`${F(1, 2)} × ${F(1, 3)} =`, opts:[F(1, 6), F(2, 5), F(1, 5)], non:'« De » veut dire « fois ». Haut × haut, bas × bas : 1 sur 6.'}], fin:`${F(1, 2)} de ${F(1, 3)} = ${F(1, 6)}. Plus petit qu’au départ !`}]),
    oeil(Object.assign({paires:[P(['3 ×', [2, 5]], {type:'droite', a:6, b:5, n:5}, 1, '3 × 2/5 = 6/5'), P(['3 ×', [2, 5]], [[6, 15]], 0), P(['2 ×', [1, 4]], {type:'barre', a:1, b:2, n:4}, 1, '2 × 1/4 = 2/4'), P(['2 ×', [1, 4]], [[2, 8]], 0),
      P([[1, 2], '×', [1, 3]], [[1, 6]], 1), P([[1, 2], '×', [1, 3]], [[2, 5]], 0), P(['4 ×', [1, 2]], '2', 1), P(['4 ×', [1, 2]], [[4, 8]], 0), P([[1, 2], '×', [1, 2]], [[1, 4]], 1), P([[1, 2], '×', [1, 2]], '1', 0),
      P(['3 ×', [1, 3]], '1', 1), P(['3 ×', [1, 3]], [[3, 9]], 0), P(['5 ×', [1, 10]], '0,5', 1), P(['5 ×', [1, 10]], [[5, 50]], 0), P(['2 ×', [3, 4]], [[6, 8]], 0),
      P(['2 ×', [1, 4]], {type:'barre', a:2, b:8, n:8}, 0, '2 × 1/4 ≠ 2/8'), P(['4 ×', [1, 2]], {type:'barre', a:4, b:8, n:8}, 0, '4 × 1/2 ≠ 4/8'), P(['3 ×', [1, 3]], {type:'pizza', a:3, b:9, n:9}, 0, '3 × 1/3 ≠ 3/9'),
      P(['2 ×', [3, 4]], [[6, 4]], 1), P(['6 ×', [1, 2]], '3', 1), P(['6 ×', [1, 2]], '12', 0), P([[1, 3], '×', [1, 3]], [[1, 9]], 1), P([[1, 3], '×', [1, 3]], [[2, 6]], 0)]}, NB))],
  diviser:[pont([
    {tag:'Le calcul', ex:V(E(['3 ÷', [1, 2]], 6, 2), Bv(0, 2), Bv(0, 2), Bv(0, 2)), cible:{type:'droite', libre:true, U:3}, sol:{n:2}, exact:true, exactMot:'Tu es bien à 3. Mais coupe en demis : 2 pas entre 0 et 1.', nom:'6 demis', dis:'Combien de demis dans 3 ? Coupe la droite en demis. Puis va jusqu’à 3.', aide1:'Pas encore. Règle « 2 pas entre 0 et 1 ». Puis avance jusqu’à 3.', aide2:'Coupe en 2. Avance jusqu’à 3, et compte tes pas.',
      phrases:[{q:'De 0 à 3, tu as fait', opts:['6 pas d’un demi', '3 pas d’un demi', '2 pas'], non:'2 demis par unité. 3 unités : 3 × 2 = 6 demis.'},
        {q:`3 ÷ ${F(1, 2)} =`, opts:['6', '1,5', F(3, 2)], non:'Diviser par un demi : compter les demis. Il y en a 6. C’est comme multiplier par 2.'}], fin:`3 ÷ ${F(1, 2)} = 6. Diviser par ${F(1, 2)}, c’est multiplier par 2.`},
    {tag:'Le calcul', ex:V(E(['2 ÷', [1, 4]], 8, 4), Bv(0, 4), Bv(0, 4)), cible:{type:'droite', libre:true, U:2}, sol:{n:4}, exact:true, exactMot:'Tu es bien à 2. Mais coupe en quarts : 4 pas entre 0 et 1.', nom:'8 quarts', dis:'Combien de quarts dans 2 ? Coupe la droite en quarts. Puis va jusqu’à 2.', aide1:'Pas encore. Règle « 4 pas entre 0 et 1 ». Puis avance jusqu’à 2.', aide2:'Coupe en 4. Avance jusqu’à 2, et compte tes pas.',
      phrases:[{q:'Dans 1 unité, il y a', opts:['4 quarts', '1 quart', '2 quarts'], non:'Une unité coupée en 4 : 4 quarts.'},
        {q:`2 ÷ ${F(1, 4)} =`, opts:['8', F(1, 2), F(2, 4)], non:'On compte les quarts dans 2 : 2 × 4 = 8.'}], fin:`2 ÷ ${F(1, 4)} = 8. Diviser par ${F(1, 4)}, c’est multiplier par 4.`}]),
    /* des résultats faux qui grandissent aussi (5, 4, 24…) : « ça grandit → pareil » ne suffit pas, il faut compter les morceaux */
    oeil(Object.assign({paires:duo([[['3 ÷', [1, 2]], '6', '5'], [['2 ÷', [1, 4]], '8', [[1, 2]], '4'], [['1 ÷', [1, 3]], '3', '4'], [['4 ÷', [1, 2]], '8', '2', '6'], [['6 ÷', [3, 4]], '8', '4,5', '24'], [['5 ÷', [1, 10]], '50', '0,5', '15'], [['2 ÷', [1, 3]], '6', '3'],
      [['3 ÷', [1, 3]], '9', '1'], [['1 ÷', [1, 4]], '4', '5'], [['10 ÷', [1, 2]], '20', '5']])}, NB))],
  proportion:[pont([
    {tag:'Le problème', ex:L2(['2 kg coûtent 6 €', '5 kg coûtent ?'], 15, 1), cible:E20, sol:{n:1, k:15}, nom:'15 €', dis:'Place le prix de 5 kg sur la droite des euros.', aide1:'Pas encore. Cherche d’abord le prix de 1 kg.', aide2:'6 ÷ 2 = 3 € le kilo. 5 kg : 5 × 3 = 15 €.',
      phrases:[{q:'1 kg coûte', opts:['3 €', '6 €', '2 €'], non:'2 kg coûtent 6 €. 1 kg : la moitié, 3 €.'},
        {q:'5 kg coûtent', opts:['15 €', '9 €', '30 €'], non:{1:'On n’ajoute pas 3 €. Chaque kilo coûte 3 € : 5 × 3 = 15.', 2:'5 × 3 = 15 €.'}}], fin:'On passe par 1 kg : 3 €. Puis 5 × 3 = 15 €.'},
    {tag:'Le problème', ex:L2(['4 parts : 200 g de farine', '6 parts : ?'], 300, 1), cible:{type:'droite', n:1, U:8, uv:50, pasLab:2, unite:'g'}, sol:{n:1, k:6}, nom:'300 g', dis:'Place la farine pour 6 parts.', aide1:'Pas encore. Pour 1 part, combien de farine ?', aide2:'200 ÷ 4 = 50 g la part. 6 parts : 6 × 50 = 300 g.',
      phrases:[{q:'Pour 1 part, il faut', opts:['50 g', '200 g', '4 g'], non:'200 g pour 4 parts : 200 ÷ 4 = 50 g.'},
        {q:'Pour 6 parts, il faut', opts:['300 g', '202 g', '250 g'], non:{1:'On n’ajoute pas 2. Chaque part demande 50 g.', 2:'6 × 50 = 300 g.'}}], fin:'On passe par 1 part : 50 g. Puis 6 × 50 = 300 g.'}]),
    oeil({q:'La même proportion ?', intro:'Deux situations. La même proportion, ou pas ? Réponds d’un coup d’œil.',
      paires:[['2 kg : 6 €', '5 kg : 15 €', '5 kg : 9 €'], ['3 pour 12', '1 pour 4', '4 pour 13', '6 pour 18'], ['1 L : 2 €', '3 L : 6 €', '3 L : 4 €', '2 L : 6 €'], ['4 parts : 200 g', '6 parts : 300 g', '6 parts : 202 g', '8 parts : 300 g'], ['10 pour 100', '1 pour 10', '11 pour 101'], ['2 pour 3', '4 pour 6', '3 pour 4'], ['5 km en 1 h', '10 km en 2 h', '10 km en 6 h'], ['2 pour 10', '1 pour 5', '3 pour 11'], ['3 kg : 12 €', '1 kg : 4 €', '1 kg : 10 €'], ['100 g : 2 €', '300 g : 6 €', '300 g : 4 €']]
        .flatMap(([a, bon, ...faux]) => [P(a, bon, true, a + ' · ' + bon)].concat(faux.map(f => P(a, f, false, a + ' · ' + f))))})],
  relatifs:[pont([
    {tag:'Le nombre', ex:E('−3', -3, 1), cible:REL, sol:{n:1, k:2}, nom:'−3', dis:'Place −3 sur la droite.', aide1:'Pas encore. Les négatifs sont à gauche de 0. Pars de 0 et recule.', aide2:'Pars de 0. Recule de 3 pas vers la gauche.',
      phrases:[{q:'−3 se trouve', opts:['à gauche de 0', 'à droite de 0', 'sur 3'], non:'Les nombres négatifs sont avant 0 : à gauche.'},
        {q:'Le plus grand des deux, c’est', opts:['−1', '−3', 'pareil'], non:'Le plus à droite est le plus grand. −1 est plus près de 0. (−3 °C, c’est plus froid que −1 °C.)'}], fin:'−3 : 3 pas à gauche de 0.'},
    {tag:'Le calcul', ex:E('3 − 7', -4, 1), cible:REL, sol:{n:1, k:1}, nom:'−4', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Pars de 3. Recule de 7 pas.', aide2:'De 3, recule de 3 : tu es à 0. Il reste 4 pas à reculer : −4.',
      phrases:[{q:'Soustraire 7, sur la droite, c’est', opts:['reculer de 7', 'avancer de 7', 'rester là'], non:'Soustraire : reculer, vers la gauche.'},
        {q:'3 − 7 =', opts:['−4', '4', '−10'], non:{1:'7 est plus grand que 3 : on passe sous 0.', 2:'On part de 3, pas de −3.'}}], fin:'3 − 7 = −4. On passe sous zéro.'}]),
    oeil(Object.assign({paires:duo([['3 − 7', '−4', '4'], ['−2 + 5', '3', '−7'], ['−3 − 2', '−5', '−1'], ['0 − 6', '−6', '6'], ['−1 − 1', '−2', '0'], ['5 − 8', '−3', '3'], ['−4 + 4', '0', '−8'], ['2 − 5', '−3', '3'], ['−6 + 2', '−4', '−8'], ['−4 − 1', '−5', '−3']])}, NB))],
  puissances:[pont([
    {tag:'L’écriture', ex:E('10³', 1000, 1), cible:{type:'tableau', rangs:[3, 2, 1, 0]}, dis:'Écris 10³ dans le tableau.', aide1:'Pas encore. 10³ : 10 × 10 × 10. Trois fois le nombre 10.', aide2:'10 × 10 = 100. 100 × 10 = 1 000 : un 1 dans les milliers.',
      phrases:[{q:'10³ veut dire', opts:['10 × 10 × 10', '10 × 3', '10 + 10 + 10'], non:'Le petit 3 dit combien de fois on écrit 10 dans la multiplication.'},
        {q:'10³ s’écrit avec', opts:['3 zéros', '2 zéros', '30 zéros'], non:'10³ = 1 000 : un 1 suivi de 3 zéros. Le petit nombre compte les zéros.'}], fin:'10³ = 1 000.'},
    {tag:'L’écriture', ex:E('10⁻²', 1, 100), cible:{type:'tableau', cols:3}, dis:'Écris 10⁻² dans le tableau.', aide1:'Pas encore. Le signe moins dit : on divise. 10⁻² : 1 divisé par 100.', aide2:'1 ÷ 100 : un centième. Mets 1 dans les centièmes.',
      phrases:[{q:'10⁻², c’est', opts:['1 divisé par 100', 'moins 100', '10 × (−2)'], non:'Un exposant négatif ne rend pas le nombre négatif. Il divise : 1 ÷ 10 ÷ 10.'},
        {q:'10⁻² =', opts:['0,01', '−100', '0,02'], non:'1 ÷ 100 = 0,01 : un centième.'}], fin:'10⁻² = 0,01. Tout petit, mais pas négatif.'}]),
    oeil(Object.assign({paires:duo([['10³', '1 000', '30', '100'], ['10²', '100', '20', '1 000'], ['10⁻¹', '0,1', '−10', '0,01'], ['10⁻²', '0,01', '−100', '0,1'], ['10⁴', '10 000', '40', '100 000'], ['10⁻³', '0,001', '−1 000', '0,0001'], ['10⁶', '1 000 000', '60', '100 000'], ['10⁵', '100 000', '50', '10 000'], ['10⁻⁴', '0,0001', '−10 000', '0,001'], ['10⁷', '10 000 000', '70', '1 000 000']])}, NB, {intro:'Une puissance, un nombre. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  brevet:[pont([
    {tag:'Le calcul', ex:E('2 + 3 × 4', 14, 1), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:14}, nom:'14', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Lequel passe en premier : le + ou le × ?', aide2:'D’abord 3 × 4 = 12. Puis 2 + 12 = 14.',
      phrases:[{q:'On calcule d’abord', opts:['3 × 4', '2 + 3', 'de gauche à droite'], non:'La multiplication passe avant l’addition, même écrite après.'},
        {q:'2 + 3 × 4 =', opts:['14', '20', '24'], non:{1:'20, c’est (2 + 3) × 4 : avec des parenthèses.', 2:'3 × 4 = 12. Puis 2 + 12.'}}], fin:'2 + 3 × 4 = 2 + 12 = 14. Le × d’abord.'},
    {tag:'Le calcul', ex:E('(2 + 3) × 4', 20, 1), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:20}, nom:'20', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Les parenthèses passent avant tout.', aide2:'D’abord 2 + 3 = 5. Puis 5 × 4 = 20.',
      phrases:[{q:'Les parenthèses disent', opts:['calcule-moi d’abord', 'calcule-moi à la fin', 'ne me calcule pas'], non:'Ce qui est entre parenthèses se calcule en premier.'},
        {q:'(2 + 3) × 4 =', opts:['20', '14', '9'], non:{1:'14, c’est sans les parenthèses.', 2:'5 × 4, pas 5 + 4.'}}], fin:'(2 + 3) × 4 = 5 × 4 = 20. Les parenthèses d’abord.'}]),
    oeil(Object.assign({paires:duo([['2 + 3 × 4', '14', '20'], ['(2 + 3) × 4', '20', '14'], ['10 − 2 × 4', '2', '32'], ['4 + 6 ÷ 2', '7', '5'], ['5 + 2 × 3', '11', '21'], ['√36', '6', '18'], ['25 % de 80 €', '20 €', '25 €'], ['3 × (4 + 1)', '15', '13'], ['20 − 8 ÷ 4', '18', '3'], ['6 + 4 × 2', '14', '20']])}, NB))],
  /* ───────── les 4 chapitres ajoutés ───────── */
  mixte:[pont([
    {ex:{type:'barre', a:7, b:2}, cible:{type:'droite', n:2, U:4}, sol:{n:2, k:7}, nom:'7/2', dis:'Place la même quantité sur la droite.', aide1:'Pas encore. Compte les demis orange dans l’exemple.', aide2:'7 demis orange. Sur la droite : 7 petits pas depuis 0.',
      phrases:[{q:'Dans 7 demis, il y a', opts:['3 entiers et 1 demi', '7 entiers', '2 entiers et 7 demis'], non:'2 demis font 1 entier. 6 demis : 3 entiers. Il reste 1 demi.'},
        {q:`${F(7, 2)} est entre`, opts:['3 et 4', '7 et 8', '2 et 3'], non:'3 entiers et un morceau : après 3, avant 4.'}], fin:`${F(7, 2)} = 3 + ${F(1, 2)}.`},
    {tag:'L’écriture', ex:V(E(['2 +', [3, 4]], 11, 4), Bv(1, 1), Bv(1, 1), Bv(3, 4)), cible:{type:'droite', n:4, U:3}, sol:{n:4, k:11}, nom:'11/4', dis:'Place ce nombre sur la droite.', aide1:'Pas encore. 2 entiers, puis 3 quarts de plus.', aide2:'2 entiers : 8 quarts. Plus 3 : 11 petits pas depuis 0.',
      phrases:[{q:'2 entiers, en quarts, ça fait', opts:['8 quarts', '2 quarts', '6 quarts'], non:'1 entier : 4 quarts. 2 entiers : 8 quarts.'},
        {q:`2 + ${F(3, 4)}, en une seule fraction :`, opts:[F(11, 4), F(5, 4), F(23, 4)], non:{1:'On n’ajoute pas 2 et 3. Les 2 entiers valent 8 quarts.', 2:'2 et 3 ne se collent pas. 8 quarts + 3 quarts = 11 quarts.'}}], fin:`2 + ${F(3, 4)} = ${F(8, 4)} + ${F(3, 4)} = ${F(11, 4)}.`}]),
    oeil(Object.assign({paires:duo([[[[7, 2]], ['3 +', [1, 2]], '7,2', ['2 +', [1, 7]]], [[[5, 4]], ['1 +', [1, 4]], ['5 +', [1, 4]]], [[[11, 4]], ['2 +', [3, 4]], ['3 +', [2, 4]]], [[[9, 2]], ['4 +', [1, 2]], '9,2'], [[[7, 3]], ['2 +', [1, 3]], ['3 +', [1, 3]]],
      [[[13, 5]], ['2 +', [3, 5]], ['3 +', [1, 5]]], [[[8, 3]], ['2 +', [2, 3]], ['2 +', [1, 3]]], [[[3, 2]], '1,5', '3,2'], [[[10, 4]], ['2 +', [1, 2]], ['2 +', [1, 4]]], [[[17, 5]], ['3 +', [2, 5]], '17,5']])}, NB, {intro:'Deux écritures. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  evolution:[pont([
    {tag:'Le calcul', ex:V(E('40 € + 10 %', 44, 1), {type:'evo', pct:10, tot:'40 €'}), cible:{type:'droite', n:1, U:25, uv:2, pasLab:5, unite:'€'}, sol:{n:1, k:22}, nom:'44 €', dis:'Place le nouveau prix sur la droite des euros.', aide1:'Pas encore. 10 % de 40 € : combien d’euros en plus ?', aide2:'10 % de 40 € : 4 €. 40 + 4 = 44 €.',
      phrases:[{q:'10 % de 40 €, c’est', opts:['4 €', '10 €', '0,40 €'], non:'10 % : un dixième. 40 ÷ 10 = 4 €.'},
        {q:'40 € + 10 %, c’est 40 ×', opts:['1,1', '0,1', '10'], non:{1:'× 0,1 donne seulement la hausse : 4 €.', 2:'× 10 donnerait 400 €.'}}], fin:'40 € + 10 % = 40 × 1,1 = 44 €.'},
    {tag:'Le calcul', ex:V(E('60 € − 20 %', 48, 1), {type:'evo', pct:-20, tot:'60 €'}), cible:{type:'droite', n:1, U:30, uv:2, pasLab:5, unite:'€'}, sol:{n:1, k:24}, nom:'48 €', dis:'Place le nouveau prix sur la droite des euros.', aide1:'Pas encore. 20 % de 60 € : combien d’euros en moins ?', aide2:'20 % de 60 € : 12 €. 60 − 12 = 48 €.',
      phrases:[{q:'Après − 20 %, il reste', opts:['80 % du prix', '20 % du prix', '120 % du prix'], non:'On enlève 20 % : il reste 100 − 20 = 80 %.'},
        {q:'60 € − 20 %, c’est 60 ×', opts:['0,8', '0,2', '1,2'], non:{1:'× 0,2 donne la réduction : 12 €.', 2:'× 1,2, c’est une hausse de 20 %.'}}], fin:'60 € − 20 % = 60 × 0,8 = 48 €.'}]),
    oeil({q:'Le même prix ?', intro:'Un calcul, un prix. Le même, ou pas ? Réponds d’un coup d’œil.',
      paires:duo([['40 € + 10 %', '44 €', '50 €'], ['60 € − 20 %', '48 €', '40 €'], ['80 € − 25 %', '60 €', '55 €'], ['50 € + 20 %', '60 €', '70 €'], ['100 € + 50 % − 50 %', '75 €', '100 €'], ['20 € + 100 %', '40 €', '120 €'],
        ['200 € − 10 %', '180 €', '190 €'], ['30 € + 10 %', '33 €', '40 €'], ['10 € − 50 %', '5 €', '−40 €'], ['100 € + 10 % − 10 %', '99 €', '100 €'], ['500 € + 2 %', '510 €', '502 €'], ['20 € − 5 %', '19 €', '15 €']])})],
  fracneg:[pont([
    {tag:'Le nombre', ex:E(['−', [3, 4]], -3, 4), cible:{type:'droite', n:4, U:4, v0:-2, zero:2}, sol:{n:4, k:5}, nom:'−3/4', dis:`Place −${F(3, 4)} sur la droite.`, aide1:'Pas encore. Les négatifs sont à gauche de 0. Chaque petit pas vaut un quart.', aide2:'Pars de 0. Recule de 3 petits pas.',
      phrases:[{q:`−${F(3, 4)} est entre`, opts:['−1 et 0', '0 et 1', '−4 et −3'], non:'3 quarts, c’est moins que 1. De l’autre côté de zéro : entre −1 et 0.'},
        {q:`De −${F(3, 4)} et −${F(1, 4)}, le plus grand est`, opts:[`−${F(1, 4)}`, `−${F(3, 4)}`, 'aucun : pareil'], non:'Le plus à droite est le plus grand. −1/4 est plus près de 0.'}], fin:`−${F(3, 4)} : 3 quarts à gauche de 0.`},
    {tag:'Le calcul', ex:E(['−', [1, 2], '+', [3, 4]], 1, 4), cible:{type:'droite', n:4, U:4, v0:-2, zero:2}, sol:{n:4, k:9}, nom:'1/4', dis:'Place le résultat sur la droite.', aide1:`Pas encore. Pars de −${F(1, 2)} : 2 petits pas à gauche de 0.`, aide2:'De −2 quarts, avance de 3 quarts : tu passes 0, tu arrives à 1 quart.',
      phrases:[{q:`−${F(1, 2)}, en quarts, c’est`, opts:[`−${F(2, 4)}`, `−${F(1, 4)}`, F(2, 4)], non:'Un demi : 2 quarts. Le signe ne change pas.'},
        {q:`−${F(1, 2)} + ${F(3, 4)} =`, opts:[F(1, 4), `−${F(5, 4)}`, `−${F(1, 4)}`], non:{1:'On avance de 3 quarts : on ne recule pas.', 2:'−2 + 3 = 1 : on passe du bon côté de zéro.'}}], fin:`−${F(1, 2)} + ${F(3, 4)} = −${F(2, 4)} + ${F(3, 4)} = ${F(1, 4)}.`}]),
    oeil(Object.assign({paires:duo([[['−', [1, 2], '+', [3, 4]], [[1, 4]], ['−', [1, 4]]], [['−', [1, 4], '−', [1, 4]], ['−', [1, 2]], '0'], ['(−3) ÷ 4', ['−', [3, 4]], [[3, 4]]], ['(−3) ÷ (−4)', [[3, 4]], ['−', [3, 4]]],
      [['−', [1, 2], '×', [1, 2]], ['−', [1, 4]], [[1, 4]]], ['−1,5', ['−', [3, 2]], [[3, 2]], ['−', [1, 5]]],
      [[[1, 2], '−', [3, 2]], '−1', '1'], [['−', [2, 3], '+', [2, 3]], '0', ['−', [4, 3]]]]).concat([
      P(L2(['L’opposé', ['de', [2, 3]]]), ['−', [2, 3]], true, 'L’opposé de 2/3 = −2/3'), P(L2(['L’opposé', ['de', [2, 3]]]), [[3, 2]], false, 'L’opposé de 2/3 ≠ 3/2'),
      P(L2(['L’inverse', ['de', [2, 5]]]), [[5, 2]], true, 'L’inverse de 2/5 = 5/2'), P(L2(['L’inverse', ['de', [2, 5]]]), ['−', [2, 5]], false, 'L’inverse de 2/5 ≠ −2/5')])}, NB))],
  cache:[pont([
    {tag:'Le problème', ex:V(E('? ÷ 4 = 3', 12, 1), Bv(4, 4, {dans:'3', tot:'?'})), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:12}, nom:'12', dis:'Place le nombre caché sur la droite.', aide1:'Pas encore. Coupé en 4, chaque part vaut 3. Le tout ?', aide2:'4 parts de 3 : 4 × 3 = 12.',
      phrases:[{q:'Pour défaire « ÷ 4 », on', opts:['multiplie par 4', 'divise par 4', 'enlève 4'], non:'Le contraire de diviser : multiplier.'},
        {q:'? ÷ 4 = 3. Le nombre caché, c’est', opts:['12', '0,75', '7'], non:{1:'0,75, c’est 3 ÷ 4 : la division refaite, pas défaite.', 2:'On n’ajoute pas : on multiplie. 3 × 4.'}}], fin:'? ÷ 4 = 3, donc ? = 3 × 4 = 12.'},
    {tag:'Le problème', ex:V(L2([['Les', [3, 4], 'd’un prix'], 'font 6 €'], 8, 1), Bv(3, 4, {totK:'6 €'})), cible:E20, sol:{n:1, k:8}, nom:'8 €', dis:'Place le prix entier sur la droite des euros.', aide1:'Pas encore. 3 parts font 6 €. Une part : combien ?', aide2:'Une part : 2 €. Le prix a 4 parts : 8 €.',
      phrases:[{q:'Un quart du prix, c’est', opts:['2 €', '6 €', '1,50 €'], non:'3 quarts font 6 € : un quart fait 6 ÷ 3 = 2 €.'},
        {q:'Le prix entier, c’est', opts:['8 €', '4,50 €', '18 €'], non:{1:'4,50 €, ce sont les trois quarts de 6 €. Ici, 6 € est déjà la partie.', 2:'On ne multiplie pas 6 par 3. Le prix : 4 parts de 2 €.'}}], fin:'3 quarts font 6 € : un quart fait 2 €, le tout fait 8 €.'}]),
    oeil({q:'Le bon nombre caché ?', intro:'Un calcul à trou, un nombre. C’est le bon, ou pas ? Réponds d’un coup d’œil.', oui:'Le bon', non:'Pas le bon',
      paires:[['? × 3 = 12', '4', '36'], ['? ÷ 4 = 3', '12', '0,75'], ['? + 2,5 = 6', '3,5', '8,5'], ['? − 1,5 = 4', '5,5', '2,5'], ['? × 0,5 = 4', '8', '2'], ['? ÷ 2 = 1,5', '3', '0,75'], ['2 × ? + 1 = 7', '3', '4'],
        ['4 × ? = 3', [[3, 4]], [[4, 3]]], ['5 × ? = 2', [[2, 5]], [[5, 2]]], ['? ÷ 10 = 0,3', '3', '0,03'], ['? − 2 = −5', '−3', '−7'], ['3 × ? − 2 = 10', '4', '24']]
        .flatMap(([c, bon, ...faux]) => [P(c, bon, true, c.replace('?', pTxt(bon)))].concat(faux.map(f => P(c, f, false, c + ' : pas ' + pTxt(f)))))})]
  };
  CH.forEach(C => { if(PONTS2[C.id]) C.scenes.push(...PONTS2[C.id]); });
  if(TEST) Object.assign(window.__P.PONTS, PONTS2); }
