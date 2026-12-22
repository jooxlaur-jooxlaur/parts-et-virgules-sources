# ───────── chapitre 16 : « Multiplier » refait d'après l'audit élève (A16-01 à A16-44) ─────────
bloc("/* le rectangle : b colonnes dont a en orange ; d rangées dont c prises.", "PLUS.push({id:'multiplier'", lis('corr/ch16-outils.js') + lis('corr/ch16.js'))
bloc("PLUS.push({id:'multiplier'", "VIE.push({ico:'🍬', q:'Des bonbons à 12 € le kilo.", r"""PLUS.push({id:'multiplier', t:'Multiplier', d:'La moitié d’un tiers · 20 × 0,5', scenes:CMU, defi:DMU, seuil:6,
  sait:[`${c16_eg(`3 × ${fr(2, 5)}`, fr(6, 5))} : 3 fois 2 cinquièmes. Le bas ne change pas.`, `« De » veut dire « fois ». La moitié d’un tiers : ${c16_eg(c16_x([1, 2], [1, 3]), fr(1, 6))}`,
    `Haut fois haut : les cases que je prends. Bas fois bas : toutes les cases. ${c16_eg(c16_x([2, 3], [3, 4]), fr(6, 12))}` + C16_IMG,
    'Pour ajouter : d’abord les mêmes parts. Pour multiplier : pas besoin, je recoupe.', 'Multiplier par moins que 1 : je prends moins d’une fois, donc c’est plus petit. 0,5 × 20 = 10.', 'Des dixièmes de dixièmes : des centièmes. 0,2 × 0,3 = 0,06.'],
  vie:'Dans ta vie : un demi-kilo à 20 € le kilo, une recette pour deux fois moins de monde, deux réductions de suite.',
  mission:'Prends une feuille. Plie-la en 3, puis en 2 dans l’autre sens. Ouvre-la. Compte les cases : une case, c’est la moitié d’un tiers.'});
""")
# ───────── le pont et le Coup d'œil (A16-30 à A16-39) ─────────
bloc("  multiplier:[pont([\n", "  diviser:[pont([\n", r"""  multiplier:[c16_pont([
    {tag:'Le calcul', ex:V(E(['3 ×', [3, 4]], 9, 4), Bv(3, 4), Bv(3, 4), Bv(3, 4)), cible:{type:'droite', n:4, U:3, labs:['0', '1', '2', '3']}, nom:' ', dis:'Place le résultat sur la droite. Un petit pas, c’est un quart.', get aide1(){ return c16_ou(); }, aide2:'3 sauts de 3 petits pas : 3, 6, 9. Avance de 9 pas : tu dépasses 2.',
      get phrases(){ c16_sauts(); return [{q:`3 × ${F(3, 4)}, c’est`, opts:['3 sauts de 3 quarts', '1 saut de 3 quarts', '3 sauts de 1 quart'], non:{1:'Compte les sauts dessinés : il y en a 3. Chacun fait 3 quarts.', 2:'Regarde un saut : il passe 3 petits pas, donc 3 quarts. Et il y a 3 sauts.'}},
        {q:`3 × ${F(3, 4)} =`, opts:[F(9, 4), F(9, 12), F(6, 4)], non:{1:'On ne multiplie pas le bas : les parts gardent leur taille, des quarts. 3, 6, 9 quarts.', 2:'6, c’est 3 + 3. Ici, 3 sauts de 3 quarts : 3, 6, 9 quarts.'}}]; }, fin:`<span class="nw">3 × ${F(3, 4)} = ${F(9, 4)}.</span> 3 fois 3 quarts font 9 quarts. Le bas ne change pas.`}]),
    oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Prends ton temps : tu as le droit de calculer.', paires:C16_OEIL})],
""")
