# ───────── chapitre 22 : « Puissances de 10 » refait d'après l'audit élève (A22-01 à A22-34) ─────────
bloc("const CPU = [\n", "PLUS.push({id:'puissances'", lis('corr/ch22.js'))
bloc("PLUS.push({id:'puissances'", "VIE.push({ico:'💾'", r"""PLUS.push({id:'puissances', t:'Puissances de 10', d:'10³ = 1 000 · 10⁻² = 0,01', scenes:CPU, defi:DPU, seuil:6,
  sait:['10³ se lit « dix puissance trois ». Le 10 est écrit 3 fois : 10 × 10 × 10 = 1 000.',
    'L’escalier, ÷ 10 à chaque marche : 10² = 100, 10¹ = 10, 10⁰ = 1, 10⁻¹ = 0,1, 10⁻² = 0,01. Petit, mais jamais sous zéro.',
    '10³ tout seul : 3 zéros. Avec un nombre devant, compte les glissades. 2,5 × 10³ = 2 500.',
    '× 10⁻² : on divise 2 fois par 10. 2 glissades vers la droite.',
    'Notation scientifique : un chiffre de 1 à 9 avant la virgule, puis la puissance qui rattrape. 32 000 = 3,2 × 10⁴. L’exposant montre tout de suite le plus grand.',
    '10² × 10³ = 10⁵ : on ajoute les exposants, parce qu’on ajoute les glissades.'],
  vie:'Tu les connais déjà : 1 centime, c’est 10⁻² €. 1 kilomètre, c’est 10³ m. 1 millimètre, c’est 10⁻³ m.',
  mission:'Cherche chez toi un « k » ou un petit « m » devant une unité : kg, km, mm, mL, mg. Trouves-en 3. Pour chacun, dis tout haut : 10³, ou 10⁻³.'});
""")
rep("'Un nombre multiplié plusieurs fois par lui-même. 10³ est une puissance de 10.'", "'Un 10 avec un exposant : 10², 10³, 10⁴. 10³ se lit « dix puissance trois ». C’est 10 × 10 × 10.'")
rep("'Le petit nombre écrit en haut à droite. Il dit combien de fois on multiplie : 10³ = 10 × 10 × 10.'", "'Le petit nombre écrit en haut à droite. Il dit combien de fois on écrit 10 dans la multiplication : 10³ = 10 × 10 × 10.'")
# le pont et le Coup d'œil
bloc("  puissances:[pont([\n", "  brevet:[pont([\n", r"""  puissances:[pont([
    {tag:'L’écriture', ex:E('4 × 10³', 4000, 1), cible:{type:'tableau', rangs:[3, 2, 1, 0]}, dis:'Écris 4 × 10³ dans le tableau.', aide1:'Pas encore. 10³, c’est 10 × 10 × 10 : mille. Ici, il y en a 4.', aide2:'4 × 1 000 : mets 4 dans les milliers, et 0 dans les autres colonnes.',
      phrases:[{q:'10³ veut dire', opts:['10 × 10 × 10', '10 × 3', '10 + 10 + 10'], non:{1:'10 × 3, ça fait 30. Le petit 3 dit combien de fois on écrit 10 dans la multiplication.', 2:'10 + 10 + 10, ça fait 30. On multiplie : 10 × 10 × 10.'}},
        {q:'4 × 10³ =', opts:['4 000', '120', '43'], non:{1:'120, c’est 4 × 10 × 3. L’exposant ne se multiplie pas : 3 glissades, 4 000.', 2:'On ne colle pas les chiffres. 4, puis 3 glissades vers la gauche : 4 000.'}}], fin:'4 × 10³ = 4 000. 3 glissades vers la gauche.'},
    {tag:'L’écriture', ex:E('7 × 10⁻²', 7, 100), cible:{type:'tableau', cols:3}, dis:'Écris 7 × 10⁻² dans le tableau.', aide1:'Pas encore. Le signe moins dit : on divise. 7 divisé 2 fois par 10.', aide2:'7 ÷ 10 ÷ 10 : 7 centièmes. Mets 7 dans les centièmes, et 0 ailleurs.',
      phrases:[{q:'10⁻², c’est', opts:['1 ÷ 10 ÷ 10', 'moins 100', '10 × (−2)'], non:'Un exposant négatif ne rend pas le nombre négatif. Il divise : 1\u00a0÷\u00a010\u00a0÷\u00a010.'},
        {q:'7 × 10⁻² =', opts:['0,07', '−700', '700'], non:{1:'Rien ne passe sous zéro. Le moins de l’exposant dit : on divise 2 fois par 10. 0,07.', 2:'700, c’est 7 × 10². Avec −2, on divise : 0,07.'}}], fin:'7 × 10⁻² = 0,07. Tout petit, mais pas négatif.'}]),
    /* des exposants de −3 à 4 seulement : pas de zéros à compter un par un. Les pièges sont des idées fausses, avec leur raison. */
    oeil({q:'Le même nombre ?', intro:'Une puissance, un nombre. Le même nombre, ou pas ? Prends ton temps.', paires:c22_PAIRES.flatMap(([c, bon, oui, ...F]) => [[bon, true, oui], ...F.map(([f, pq]) => [f, false, pq])].map(([d, pareil, pq]) => Object.assign(P(c, d, pareil, (c + ' = ' + bon + (pareil ? '' : ', pas ' + d)).replace(/(\d) (\d{3})/g, '$1\u00a0$2')), {d:{type:'ecrit', txt:d, c22:pq}})))})],
""")
