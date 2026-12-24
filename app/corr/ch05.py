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
    vie:'Dans ta vie : 7,4 cm sur ta règle, une bouteille de 1,5 L, un saut de 3,1 mètres.',
    mission:'Prends ta vraie règle. Mesure ta gomme, depuis le 0. Compte les centimètres entiers, puis les petites parts. Dis le nombre tout haut, avec la virgule.'},""")
# ───────── le pont et le Coup d'œil du chapitre 5 (A05-38 à A05-47) ─────────
bloc("  virgule:[pont([\n", "  centimes:[pont([\n", r"""  virgule:[pont([
    {ex:{type:'barre', a:17, b:10}, cible:{type:'droite', n:10, U:2, labs:['0', '1', '2'], c05:[10, 17]}, dis:'Place la même quantité sur la ligne.', nom:'1,7',
      aide1:'Pas encore. La première tablette est toute orange : va d’abord au 1. Puis compte les parts orange de l’autre.', aide2:'Va au 1 : c’est 10 petits pas. Puis avance encore de 7 : 17.',
      phrases:[{q:'Ce point s’appelle 1,7. Il est', opts:['entre 1 et 2', 'entre 0 et 1', 'entre 7 et 8'], non:{1:'Entre 0 et 1, il n’y a aucune unité entière. Ici, 1 tablette est toute orange : on a dépassé 1.', 2:'Le 7 est après la virgule : ce sont 7 dixièmes, de petites parts. L’unité entière, c’est le 1. Donc entre 1 et 2.'}},
        {q:'Le 7 de 1,7, ce sont', opts:['7 dixièmes', '7 unités entières', '7 dizaines'], non:{1:'7 unités, ce serait 7 tablettes entières. Ici, il n’y en a qu’une. Et 7 dixièmes.', 2:'Une dizaine : 10 tablettes entières. Un dixième : une petite part. Ici, 7 petites parts.'}}], fin:'1,7 : 1 unité entière, et encore 7 dixièmes.'},
    {ex:{type:'barre', a:15, b:10}, cible:{type:'tableau', cols:2}, dis:'Écris cette quantité dans le tableau.',
      aide1:'Pas encore. À gauche : combien de tablettes toutes orange ? À droite : combien de parts orange dans l’autre tablette ?', aide2:'1 tablette toute orange : mets 1 dans les unités. Dans l’autre, 5 parts orange : mets 5 dans les dixièmes.',
      phrases:[{q:'Le chiffre juste après la virgule compte', opts:['les dixièmes', 'les unités entières', 'les dizaines'], non:{1:'Les unités entières sont avant la virgule : ici, 1. Juste après la virgule : les dixièmes, ici 5.', 2:'Une dizaine : 10 tablettes entières. Un dixième : une petite part, quand on coupe la tablette en 10.'}},
        {q:'Dans 1,5, il y a en tout', opts:['15 dixièmes', '5 dixièmes', '6 dixièmes'], non:{1:'5, ce sont seulement les dixièmes après la virgule. La tablette entière compte aussi : 10 dixièmes. 10, et encore 5 : 15.', 2:'1 et 5 ne comptent pas la même chose. 1 tablette entière, c’est 10 dixièmes. 10, et encore 5 : 15.'}}], fin:`${F(15, 10)} = 1,5. Une unité entière, cinq dixièmes.`}]),
    /* toujours un nombre à virgule en haut, un dessin en bas. [dixièmes écrits, type du dessin, haut, bas (10 si absent)] */
    c05_oeil({intro:'Un nombre à virgule, et un dessin. La même quantité, ou pas ? Réponds d’un coup d’œil.', paires:(L => [true, false].flatMap(pareil => L[pareil].map(([k, type, a, b = 10]) =>
        ({g:{type:'ecrit', a:k, b:10, txt:(k/10).toFixed(1).replace('.', ',')}, d:{type, a, b, n:b}, pareil}))))({
      true:[[2, 'barre', 1, 5], [3, 'barre', 3], [4, 'droite', 4], [5, 'pizza', 1, 2], [7, 'droite', 7], [9, 'barre', 9], [10, 'barre', 10], [12, 'barre', 12], [13, 'barre', 13], [15, 'droite', 15], [16, 'droite', 16], [25, 'droite', 25]],
      false:[[1, 'barre', 10], [2, 'barre', 1, 2], [4, 'pizza', 1, 4], [5, 'barre', 1, 5], [6, 'barre', 2], [8, 'droite', 18], [10, 'barre', 1], [12, 'barre', 21], [13, 'barre', 3], [14, 'droite', 4], [15, 'droite', 25], [17, 'droite', 7], [20, 'barre', 2]]})})],
""")
