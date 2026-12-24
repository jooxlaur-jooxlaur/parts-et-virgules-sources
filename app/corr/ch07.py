# ───────── chapitre 7 : « Les millièmes » refait d'après l'audit élève (A07-01 à A07-54) ─────────
# Les outils (préfixe c07_) sont dans corr/ch07-outils.js, les pages et le défi dans corr/ch07.js.
bloc("const POIDS = [100, 50, 10, 5, 1];\n", "\n\n\n/* ═════════ LES POURCENTAGES", lis('corr/ch07-outils.js') + lis('corr/ch07.js').rstrip('\n'))
rep(r"""{id:'milliemes', t:'Les millièmes', d:'1 gramme = 0,001 kg', scenes:CM, defi:DM, seuil:4,
    sait:['1 gramme : 1 millième de kilo. 0,001 kg', '0,125 kg : 1 dixième, 2 centièmes, 5 millièmes. 125 grammes.', '0,5 = 0,50 = 0,500 : les zéros à la fin ne changent rien.', 'Pour comparer : le même nombre de chiffres après la virgule.', 'Entre deux nombres à virgule, il y en a toujours un autre.'],
    vie:'Dans ta vie : la balance de cuisine, une canette de 0,33 L, le prix de l’essence.'},""",
    r"""{id:'milliemes', t:'Les millièmes', d:'1 gramme = 0,001 kg', scenes:CM, defi:DM, seuil:6,
    sait:['1 kilo = 1000 grammes. 1 gramme : 1 millième de kilo. 0,001 kg', '0,125 kg : 1 dixième (100 g), 2 centièmes (20 g), 5 millièmes (5 g). 125 grammes.', 'Après la virgule, un zéro à la fin ne change rien : 0,5 = 0,50 = 0,500. Mais 0,05 n’est pas 0,5.', 'Pour comparer : 3 chiffres partout après la virgule, puis de gauche à droite. Le premier chiffre différent décide.', '1,250 kg : 1 kilo entier et 250 g. 1250 grammes.', `Un demi-kilo : ${fr(1, 2)} kg = 0,5 kg = 500 g. Un quart de kilo : ${fr(1, 4)} kg = 0,25 kg = 250 g.`, 'Pareil ailleurs : 1 L = 1000 mL, 1 km = 1000 m.', 'Entre deux nombres à virgule, il y en a toujours d’autres.'],
    vie:'Dans ta vie : la balance de cuisine, une canette de 0,33 L, le chemin du collège en kilomètres, un chronomètre.', mission:'Dans la cuisine, prends un paquet. Lis son poids en grammes sur l’étiquette, et dis-le en kilos. Par exemple : 250 g, c’est 0,250 kg.'},""")

# le pont et le Coup d'œil (contenu) : nombres jamais vus dans la leçon, une raison pour chaque erreur
bloc("\n  milliemes:[pont([", "\n  fois10:[", r"""
  milliemes:[c07_pont([
    {tag:'L’écriture', ex:E([[248, 1000]], 248, 1000), cible:T4, dis:'Écris cette fraction avec une virgule.', get aide1(){ return c07_pontAide(248); }, aide2:'200 + 40 + 8. 200 millièmes : 2 dixièmes. 40 millièmes : 4 centièmes. Et 8 millièmes. 0,248.',
      phrases:[{q:'Le 3e chiffre après la virgule compte', opts:['les millièmes', 'les centièmes', 'les milliers'], non:['', 'Les centièmes, c’est le 2e chiffre. Après la virgule : dixièmes, centièmes, puis millièmes.', 'Un millier, c’est 1000 choses : c’est grand. Un millième, c’est 1 part sur 1000 : tout petit. Après la virgule, il n’y a que des morceaux.']},
        {q:'100 millièmes, ça fait 1', opts:['dixième', 'centième', 'unité'], non:['', '1 centième, c’est seulement 10 millièmes. 100 millièmes : 1 dixième.', '1 unité, c’est 1000 millièmes. 100 millièmes : 1 dixième.']}], fin:`${F(248, 1000)} = 0,248. Des millièmes : 3 chiffres après la virgule.`},
    {tag:'L’écriture', ex:E('7 millièmes', 7, 1000), cible:T4, dis:'Écris 7 millièmes avec une virgule.', get aide1(){ return c07_pontAide(7); }, aide2:'0 unité, 0 dixième, 0 centième, 7 millièmes : 0,007.',
      phrases:[{q:'7 millièmes s’écrit', opts:['0,007', '0,7', '0,07'], non:['', '0,7, c’est 7 dixièmes. Les millièmes : 3e place après la virgule. Il faut deux zéros avant le 7.', '0,07, c’est 7 centièmes. Les millièmes : 3e place après la virgule. Il faut deux zéros avant le 7.']},
        {q:'Le plus grand des deux, c’est', opts:['0,1', '0,007', 'pareil'], non:'3 chiffres partout : 0,100 et 0,007. 100 millièmes contre 7 millièmes.'}], fin:'0,007 : 7 millièmes. Les deux zéros gardent la place.'}]),
    c07_oeil(Object.assign({paires:[
      ['0,6', '0,600', 1, '0,6 = 0,600', 'Les zéros à la fin n’ajoutent rien. 6 dixièmes des deux côtés.'],
      ['0,48', '0,480', 1, '0,48 = 0,480', 'Le zéro à la fin dit : aucun millième. Il n’ajoute rien.'],
      ['0,314', [[314, 1000]], 1, '314 millièmes = 0,314', '0,314 se lit « 314 millièmes ». C’est la fraction.'],
      ['0,008', [[8, 1000]], 1, '8 millièmes = 0,008', '8 millièmes : le 8 va à la 3e place. Donc 0,008.'],
      ['0,070', '0,07', 1, '0,070 = 0,07', 'Le zéro devant le 7 est là des deux côtés. Celui de la fin n’ajoute rien.'],
      ['2,150', '2,15', 1, '2,150 = 2,15', 'Le zéro à la fin n’ajoute rien. 2 unités et 15 centièmes des deux côtés.'],
      [[[62, 1000]], '0,062', 1, '62 millièmes = 0,062', '62 millièmes : 6 centièmes et 2 millièmes. Le zéro garde la place des dixièmes. 0,062.'],
      ['0,8', '0,008', 0, '0,8 = 0,800 et 0,008', '0,8 = 0,800 : 800 millièmes. L’autre : 8 millièmes.'],
      ['0,3', '0,003', 0, '0,3 = 0,300 et 0,003', '0,3 = 0,300 : 300 millièmes. L’autre : 3 millièmes.'],
      ['0,47', '0,407', 0, '0,47 = 0,470 et 0,407', '0,47 = 0,470 : 470 millièmes. L’autre : 407 millièmes.'],
      [[[314, 1000]], '3,14', 0, '314 millièmes = 0,314. Pas 3,14', '314 millièmes, c’est moins que 1 : 0,314. Et 3,14, c’est plus que 3.'],
      ['0,06', '0,6', 0, '0,06 et 0,6 = 0,60', '0,06 : 6 centièmes. 0,6 : 6 dixièmes. Le zéro devant le 6 change tout.'],
      ['0,062', '0,62', 0, '0,062 et 0,62 = 0,620', '0,62 = 0,620 : 620 millièmes. L’autre : 62 millièmes.'],
      [[[8, 1000]], '0,08', 0, '8 millièmes = 0,008. Pas 0,08', '8 millièmes : le 8 va à la 3e place, 0,008. Dans 0,08, il est à la 2e : des centièmes.'],
      ['0,40', '0,04', 0, '0,40 et 0,04', '0,40 : 4 dixièmes. 0,04 : 4 centièmes. Le zéro n’est pas du même côté du 4.'],
      ['0,180', '0,018', 0, '0,180 et 0,018', '180 millièmes d’un côté, 18 millièmes de l’autre.'],
      ['1,30', '1,03', 0, '1,30 et 1,03', '1 unité des deux côtés. Mais 3 dixièmes d’un côté, 3 centièmes de l’autre.']
    ].map(([g, d, oui, nom, dit]) => Object.assign(P(g, d, oui, nom), {dit}))}, NB, {intro:'Deux écritures. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],""")
