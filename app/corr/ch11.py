# ───────── chapitre 11 : « Des entiers et un reste » refait d'après l'audit élève (A11-01 à A11-44) ─────────
bloc("/* ═════════ DES ENTIERS ET UN RESTE : 7/2 = 3 + 1/2 ═════════", "PLUS.push({id:'mixte'", lis('corr/ch11.js'))
bloc("PLUS.push({id:'mixte'", "VIE.push({ico:'⏰', q:'7 quarts d’heure de film.", r"""PLUS.push({id:'mixte', t:'Des entiers et un reste', d:'7 demis = 3 et demi · entre deux fractions', scenes:CMX, defi:DMX, seuil:6,
  sait:[`Dans 17, combien de fois 5 ? 3 fois, il reste 2. Donc ${c11_eg(fr(17, 5), c11_mix(3, 2, 5, '.'))} Le bas ne change pas.`,
    `Des fois, ça tombe juste : ${c11_eg(fr(8, 4), '2.')}`,
    `Dans l’autre sens, je recoupe les entiers. 2 entiers : 8 quarts. Et encore 3 : 11. ${c11_eg(c11_mix(2, 3, 4), fr(11, 4))}`,
    `3 et demi : ${c11_eg(fr(7, 2), c11_mix(3, 1, 2), '3,5.')} Pas 7,2 : le trait n’est pas une virgule.`,
    'Entre deux fractions, il y en a toujours une autre : on recoupe plus fin.'],
  vie:'Dans ta vie : cinq quarts d’heure, trois demi-litres, combien de carafes pour 12 verres.',
  mission:'Prends un verre et une bouteille de 1 litre vide. Remplis le verre à moitié, et verse. Compte les demi-verres jusqu’à la bouteille pleine. Ça fait combien de verres entiers ? Et il reste un demi, ou rien ?'});
""")
# ───────── le pont et le Coup d'œil du chapitre 11 (A11-28 à A11-36) ─────────
bloc("  mixte:[pont([\n", "  evolution:[pont([\n", r"""  mixte:[c11_pont(pont([
    {ex:{type:'barre', a:10, b:3}, cible:{type:'droite', n:3, U:4}, sol:{n:3, k:10}, nom:'10/3', dis:'Place la même quantité sur la droite. Un petit pas, c’est un tiers.', aide1:'Il faut autant de petits pas que de tiers orange. Compte-les dans l’exemple.', aide2:'10 tiers orange : 10 petits pas depuis 0.',
      phrases:[{q:'Dans 10 tiers, il y a', opts:['3 entiers et 1 tiers', '10 entiers', '1 entier et 3 tiers'], non:{1:'Un tiers n’est pas un entier : il en faut 3 pour faire 1 entier. 3, 6, 9 : 3 entiers. Il reste 1 tiers.', 2:'Tu as échangé les deux. 3, 6, 9 : ça fait 3 entiers. Il reste 1 tiers.'}},
        {q:`${F(10, 3)} est entre les gros nombres`, opts:['3 et 4', '10 et 11', '2 et 3'], non:{1:'10, ce sont des tiers. Regarde le point : juste après 3.', 2:'Il y a 3 entiers, et encore un morceau. Regarde le point : juste après 3.'}}], fin:`<span class="nw">${F(10, 3)} = 3 + ${F(1, 3)}.</span>`},
    {tag:'L’écriture', ex:V(E(['3 +', [1, 4]], 13, 4), Bv(1, 1), Bv(1, 1), Bv(1, 1), Bv(1, 4)), cible:{type:'droite', n:4, U:4}, sol:{n:4, k:13}, nom:'13/4', dis:'Place ce nombre sur la droite. Un petit pas, c’est un quart.', aide1:'3 entiers : va d’abord au 3. Puis 1 quart de plus.', aide2:'3 entiers : 12 petits pas. Et encore 1 : 13.',
      phrases:[{q:'3 entiers, en quarts, ça fait', opts:['12 quarts', '3 quarts', '7 quarts'], non:{1:'1 entier, ce n’est pas 1 quart : c’est 4 quarts. 4, 8, 12.', 2:'3 fois 4, pas 3 et 4. Compte les quarts : 4, puis 8, puis 12.'}},
        {q:`3 + ${F(1, 4)}, en une seule fraction :`, opts:[F(13, 4), F(4, 4), F(31, 4)], non:{1:'Le 3 compte des entiers : 12 quarts. Et encore 1 : 13 quarts.', 2:'3 et 1 ne se collent pas. 12 quarts et 1 quart : 13 quarts.'}}], fin:`3 entiers, c’est 12 quarts. Et encore 1 quart. <span class="nw">3 + ${F(1, 4)} = ${F(13, 4)}.</span>`}]),
      [{q:'3 entiers, en quarts', vues:[1, 2, 3].map(m => [0, 1, 2].map(u => u < m ? Bv(4, 4, {sous:u < 2 ? String(4*(u + 1)) : '?'}) : Bv(1, 1)).concat(Bv(1, 4)))}]),
    c11_oeil(oeil({q:'Le même nombre ?', intro:'Deux nombres. Le même, ou pas ? Prends ton temps : tu as le droit de calculer.', paires:C11_PAIRES}))],
""")
