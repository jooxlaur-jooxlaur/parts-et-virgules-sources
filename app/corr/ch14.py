# ───────── chapitre 14 : « Additionner avec la virgule » refait d'après l'audit élève (A14-01 à A14-52) ─────────
bloc("const CAV = [\n", "PLUS.push({id:'addvirgule'", lis('corr/ch14-outils.js') + lis('corr/ch14.js'))
bloc("PLUS.push({id:'addvirgule'", "VIE.push({ico:'🥖'", r"""PLUS.push({id:'addvirgule', t:'Additionner avec la virgule', d:'0,7 + 0,5 = 1,2 · rendre la monnaie', scenes:CAV, defi:DAV, seuil:6,
  sait:['10 dixièmes font 1 unité : 0,7 + 0,5 = 1,2', 'Les virgules l’une sous l’autre. On part de la droite.', 'Il en manque en haut ? On casse 1 en 10.', 'La monnaie : jusqu’à l’euro d’après, puis jusqu’au billet.'],
  vie:'Dans ta vie : le total de tes courses, ce qu’il reste de ton argent de poche.',
  mission:'Prends deux prix sur un ticket de caisse. Pose l’addition sur une feuille. Tu paies avec 10 € ou 20 € : combien te rend-on ?'});
""")
rep("dit:'1,20 + 1,10 = 2,30. De 2,30 à 5 : 2,70 €.'", "dit:'1,20 + 1,10 = 2,30. De 2,30 à 3 : 70 centimes. De 3 à 5 : 2 €. On te rend 2,70 €.'")
bloc("  addvirgule:[pont([\n", "  addfrac:[pont([\n", r"""  addvirgule:[pont([
    {tag:'Le calcul', ex:V(E('0,8 + 0,9', 17, 10), Bv(8, 10), Bv(9, 10, {ajout:true})), cible:{type:'droite', n:10, U:2}, nom:'1,7', dis:'Orange : 0,8. Violet : 0,9. Marron : des places vides. Place le total sur la droite.', aide1:'Pas encore. Va à 0,8. Puis avance encore de 9 petits pas.', aide2:'8 dixièmes + 9 dixièmes = 17 dixièmes. Va à 1 : 10 petits pas. Puis encore 7.',
      phrases:[{q:'8 dixièmes + 9 dixièmes, ça fait', opts:['17 dixièmes', '17 unités', '17 centièmes'], non:'On ajoute des dixièmes à des dixièmes : on obtient des dixièmes. 17 dixièmes.'},
        {q:'17 dixièmes, c’est', opts:['1,7', '0,17', '17,0'], non:{1:'10 dixièmes font 1 unité. Il reste 7 dixièmes : 1,7.', 2:'17 dixièmes, pas 17 unités.'}}], fin:'0,8 + 0,9 = 1,7. Dix dixièmes font une unité.'},
    {tag:'Le calcul posé', ex:{type:'c14pose', nombres:['1,60', '2,75'], gris:0, a:435, b:100}, cible:{type:'tableau', cols:3}, nom:'4,35', dis:'1,6 + 2,75 est posé en haut. Écris le total dans le tableau. Pars de la droite.', get aide1(){ return c14_aidePont(435); }, get aide2(){ return c14_aidePont(435) + ' Dixièmes : pars de 7, avance de 6 : 8, 9, 10, 11, 12, 13. On écrit 3, on retient 1.'; },
      phrases:[{q:'Le zéro gris est là parce que 1,6, c’est aussi', opts:['1,60', '1,06', '160'], non:'Un zéro au bout ne change rien : 1,6 = 1,60.'},
        {q:'6 + 7 = 13 dixièmes. Dans la case des dixièmes, on écrit', opts:['3, et on retient 1', '13', '1, et on retient 3'], non:{1:'Une case garde un seul chiffre. 10 dixièmes partent : 1 unité. Il reste 3.', 2:'13 dixièmes : 1 unité et 3 dixièmes. C’est le 3 qui reste.'}}], fin:'1,6 + 2,75 = 4,35.'}]),
    oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Réponds d’un coup d’œil.', paires:C14_OEIL})],
""")
