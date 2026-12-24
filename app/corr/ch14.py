# ───────── chapitre 14 : « Additionner avec la virgule » refait d'après l'audit élève (A14-01 à A14-52) ─────────
bloc("const CAV = [\n", "PLUS.push({id:'addvirgule'", lis('corr/ch14-outils.js') + lis('corr/ch14.js'))
bloc("PLUS.push({id:'addvirgule'", "VIE.push({ico:'🥖'", r"""PLUS.push({id:'addvirgule', t:'Additionner avec la virgule', d:'0,7 + 0,5 = 1,2 · rendre la monnaie', scenes:CAV, defi:DAV, seuil:6,
  sait:['10 dixièmes font 1 unité : 0,7 + 0,5 = 1,2', 'Les virgules l’une sous l’autre. On part de la droite.', 'Il en manque en haut ? On casse 1 en 10.', 'La monnaie : jusqu’à l’euro d’après, puis jusqu’au billet.'],
  vie:'Dans ta vie : le total de tes courses, ce qu’il reste de ton argent de poche.',
  mission:'Prends deux prix sur un ticket de caisse. Pose l’addition sur une feuille. Tu paies avec 10 € ou 20 € : combien te rend-on ?'});
""")
rep("dit:'1,20 + 1,10 = 2,30. De 2,30 à 5 : 2,70 €.'", "dit:'1,20 + 1,10 = 2,30. De 2,30 à 3 : 70 centimes. De 3 à 5 : 2 €. On te rend 2,70 €.'")
bloc("  addvirgule:[pont([\n", "  addfrac:[pont([\n", r"""  addvirgule:[pont([
    {tag:'Le calcul', ex:{type:'c14ote', q:'2,3 − 0,8', u:2, d:3, a:15, b:10}, cible:{type:'droite', n:10, U:3}, nom:'1,5', dis:'2,3 est dessiné en haut. Enlève 0,8 : place le résultat sur la droite.', aide1:'Pas encore. Va d’abord à 2,3. Puis recule de 8 petits pas.', aide2:'De 2,3, recule de 3 petits pas : tu es à 2. Recule encore de 5 petits pas.',
      phrases:[{q:'2,3 − 0,8 : en haut, 3 dixièmes. C’est trop peu pour en enlever 8. Alors je casse', opts:['1 unité en 10 dixièmes', '1 dixième en 10 centièmes', '1 unité en 8 dixièmes'], non:{1:'Il manque des dixièmes, pas des centièmes. On casse 1 unité : 10 dixièmes de plus.', 2:'1 unité, c’est toujours 10 dixièmes.'}},
        {q:'10 et 3 : j’ai 13 dixièmes. J’en enlève 8. Il reste', opts:['5 dixièmes', '5 unités', '11 dixièmes'], non:{1:'Des dixièmes moins des dixièmes : il reste 5 dixièmes.', 2:'Pars de 13. Recule de 8 : 12, 11, 10, 9, 8, 7, 6, 5. Il reste 5 dixièmes.'}}], fin:'2,3 − 0,8 = 1,5. Il reste 1 unité et 5 dixièmes.'},
    {tag:'Le calcul posé', ex:{type:'c14pose', nombres:['1,60', '2,75'], gris:0, a:435, b:100}, cible:{type:'tableau', cols:3}, nom:'4,35', dis:'1,6 + 2,75 est posé en haut. Écris le total dans le tableau. Pars de la droite.', get aide1(){ return c14_aidePont(435); }, get aide2(){ return c14_aidePont(435) + ' Dixièmes : pars de 7, avance de 6 : 8, 9, 10, 11, 12, 13. On écrit 3, on retient 1.'; },
      phrases:[{q:'Le zéro gris est là parce que 1,6, c’est aussi', opts:['1,60', '1,06', '160'], non:'Après la virgule, un zéro au bout ne change rien : 1,6 = 1,60.'},
        {q:'6 + 7 = 13 dixièmes. Dans la case des dixièmes, on écrit', opts:['3, et on retient 1', '13', '1, et on retient 3'], non:{1:'Une case garde un seul chiffre. 10 dixièmes partent : 1 unité. Il reste 3.', 2:'13 dixièmes : 1 unité et 3 dixièmes. C’est le 3 qui reste.'}}], fin:'1,6 + 2,75 = 4,35.'}]),
    oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Prends ton temps.', paires:C14_OEIL})],
""")
