# ───────── chapitre 15 : « Additionner des fractions » refait d'après l'audit élève (A15-01 à A15-44) ─────────
bloc("/* la même coupe pour deux tablettes : un seul compteur.", "PLUS.push({id:'addfrac'", lis('corr/ch15-outils.js') + lis('corr/ch15.js'))
bloc("PLUS.push({id:'addfrac'", "VIE.push({ico:'⏱️', q:'Un quart d’heure de vélo", r"""PLUS.push({id:'addfrac', t:'Additionner des fractions', d:'Un demi + un quart = trois quarts', scenes:CAF, defi:DAF, seuil:6,
  sait:['On ne compte ensemble que des parts de la même taille.', `Même bas : on compte les parts, le bas ne change pas. ${c15_eg(`${fr(2, 8)} + ${fr(3, 8)}`, fr(5, 8))}`,
    `Bas différents : d’abord la même coupe. Je cherche un nombre qui est dans les deux listes. De 3 en 3 : 3, 6, 9, 12. De 4 en 4 : 4, 8, 12. C’est 12.`,
    `${c15_eg(`${fr(1, 3)} + ${fr(1, 4)}`, `${fr(4, 12)} + ${fr(3, 12)}`, fr(7, 12))}`, 'Enlever, comparer : la même coupe d’abord, là aussi.', 'Je vérifie : le total est plus gros que chaque morceau. Et on n’ajoute jamais les bas.'],
  vie:'Dans ta vie : une demi-heure plus un quart d’heure, les doses d’une recette, ce qu’il reste d’une pizza.',
  mission:'Prends un verre. Remplis-le d’eau à moitié. Ajoute un quart de verre. Où arrive l’eau ? Dis l’addition tout haut.'});
""")
# ───────── le pont et le Coup d'œil (A15-31 à A15-38) ─────────
bloc("  addfrac:[pont([\n", "  multiplier:[pont([\n", r"""  addfrac:[pont([
    {tag:'Le calcul', ex:V(E([[1, 4], '+', [3, 8]], 5, 8), Bv(1, 4), Bv(3, 8, {ajout:true})), cible:{type:'barre', n:8}, dis:`Colorie en bas ce que ça fait en tout : ${F(1, 4)} + ${F(3, 8)}.`,
      get aide1(){ return c15_aide([[2, 'C’est le quart tout seul. Ajoute les 3 huitièmes violets.'], [3, 'Ce sont les 3 huitièmes tout seuls. Ajoute le quart orange.'], [4, 'Un quart, ce n’est pas 1 huitième. En huitièmes, ça fait combien ?']], 'Un quart, en huitièmes, ça fait combien ?'); }, aide2:'Un quart = 2 huitièmes. Plus 3 huitièmes : prends 5 parts.',
      phrases:[{q:`${F(1, 4)}, en huitièmes, ça fait`, opts:[F(2, 8), F(1, 8), F(4, 8)], non:{1:'1 huitième, c’est plus petit qu’un quart. Chaque quart est recoupé en 2 : 2 huitièmes.', 2:'4 huitièmes, c’est la moitié. Chaque quart est recoupé en 2 : 2 huitièmes.'}},
        {q:`${F(1, 4)} + ${F(3, 8)} =`, opts:[F(5, 8), F(4, 12), F(4, 8)], non:{1:'On n’ajoute pas les bas. Il faut d’abord des parts de la même taille : 2 huitièmes + 3 huitièmes.', 2:'Un quart, c’est 2 huitièmes, pas 1. 2 + 3 = 5 huitièmes.'}}], fin:`<span class="nw">${F(1, 4)} + ${F(3, 8)} = ${F(2, 8)} + ${F(3, 8)} = ${F(5, 8)}.</span>`},
    {tag:'Le calcul', ex:V(E([[2, 5], '+', [1, 2]], 9, 10), Bv(2, 5), Bv(1, 2, {ajout:true})), cible:{type:'droite', n:10, c15:true}, nom:' ', dis:`Cette fois, on recoupe les deux, en 10. Place le total sur la droite : ${F(2, 5)} + ${F(1, 2)}.`,
      get aide1(){ return c15_aide([[4, 'Tu as placé 2 cinquièmes tout seuls. Ajoute encore le demi violet.'], [5, 'Tu as placé le demi tout seul. Ajoute encore les 2 cinquièmes.'], [3, 'Tu as ajouté les hauts : 2 + 1. Mais ce ne sont pas les mêmes parts. Un demi, en dixièmes, ça fait combien ?']], `Ce n’est pas le total. ${F(2, 5)}, c’est combien de dixièmes ? Et ${F(1, 2)} ?`); }, aide2:'2 cinquièmes = 4 dixièmes. Un demi = 5 dixièmes. Avance de 9 pas.',
      phrases:[{q:`${F(2, 5)}, en dixièmes, ça fait`, opts:[F(4, 10), F(2, 10), F(5, 10)], non:{1:'Tu as gardé le haut. Chaque cinquième est recoupé en 2 : 2, 4. 4 dixièmes.', 2:'5 dixièmes, c’est la moitié. Chaque cinquième est recoupé en 2 : 2, 4. 4 dixièmes.'}},
        {q:`${F(1, 2)}, en dixièmes, ça fait`, opts:[F(5, 10), F(1, 10), F(2, 10)], non:'La moitié de 10, c’est 5. Un demi : 5 dixièmes.'},
        {q:`${F(2, 5)} + ${F(1, 2)} =`, opts:[F(9, 10), F(3, 7), F(9, 20)], non:{1:'On n’ajoute pas les bas. 3 septièmes, c’est même plus petit qu’un demi : impossible.', 2:'Les parts restent des dixièmes. 4 + 5 = 9 dixièmes.'}}], fin:`<span class="nw">${F(2, 5)} + ${F(1, 2)} = ${F(4, 10)} + ${F(5, 10)} = ${F(9, 10)}.</span>`}]),
    oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Prends ton temps : tu as le droit de calculer.', paires:C15_OEIL})],
""")
