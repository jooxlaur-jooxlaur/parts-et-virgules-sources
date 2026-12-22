# ───────── chapitre 17 : « Diviser » refait d'après l'audit élève (A17-01 à A17-43) ─────────
bloc("/* ═════════ DIVISER ═════════", "PLUS.push({id:'diviser'", lis('corr/ch17.js'))
bloc("PLUS.push({id:'diviser'", "VIE.push({ico:'🥤', q:'Une bouteille de 1 L. Des verres de 0,25 L.", r"""PLUS.push({id:'diviser', t:'Diviser', d:'Combien de demis dans 3 ?', scenes:CDI, defi:DDI, seuil:6,
  sait:['Diviser a deux histoires : partager, ou « combien de fois ça rentre ? »', `Il y a 6 demis dans 3 : ${c17_eg(`3 ÷ ${fr(1, 2)}`, '6.')} Mais 3 ÷ 2, c’est 1 et demi.`,
    `Des morceaux de ${fr(2, 3)} : je coupe en 3 (× 3), puis je prends 2 par 2 (÷ 2). C’est × ${frp(3, 2, ',')} l’inverse.`, `Diviser par une fraction, c’est multiplier par son inverse. ${c17_eg(`2 ÷ ${fr(2, 3)}`, `2 × ${fr(3, 2)}`, '3.')}`,
    'Un morceau plus petit que 1 rentre beaucoup de fois : le résultat est plus grand.'],
  vie:'Dans ta vie : combien de verres dans une bouteille, combien de morceaux dans un ruban, un reste de gâteau à partager.',
  mission:'Ce soir, prends une bouteille d’eau et un verre. Parie : combien de verres pleins ? Puis verse, et compte. Le dernier verre est-il plein ?'});
""")
# ───────── le pont et le Coup d'œil (A17-29 à A17-37) ─────────
bloc("  diviser:[pont([\n", "  proportion:[pont([\n", r"""  diviser:[pont([
    {tag:'Le calcul', ex:V(E(['4 ÷', [2, 3]], 12, 3), Bv(0, 3), Bv(0, 3), Bv(0, 3), Bv(0, 3)), cible:{type:'droite', libre:true, U:4, labs:['0', '1', '2', '3', '4']}, sol:{n:3, k:12}, exact:true, nom:' ',
      exactMot:'Tu es bien à 4. Mais on veut des tiers : 3 pas entre 0 et 1.', dis:'Combien de fois 2 tiers dans 4 ? Coupe la droite en tiers, avec +. Puis glisse le point orange jusqu’à 4.',
      get aide1(){ return c17_aide(3, 12, 'Des tiers', '4'); }, get aide2(){ return c17_aide(3, 12, 'Des tiers', '4'); },
      phrases:[{q:'De 0 à 4, tu as fait', opts:['12 pas d’un tiers', '4 pas d’un tiers', '7 pas d’un tiers'], non:{1:'4, ce sont les unités. 3 tiers par unité : 3, 6, 9, 12.', 2:'On n’ajoute pas 4 et 3. 3 tiers par unité : 3, 6, 9, 12.'}},
        {q:'Un morceau prend 2 tiers. Dans 12 tiers, il y a', opts:['6 morceaux', '12 morceaux', '24 morceaux'], non:{1:'12, ce sont les tiers. On les prend 2 par 2 : 2, 4, 6, 8, 10, 12. 6 morceaux.', 2:'On prend les tiers 2 par 2 : il y a moins de morceaux que de tiers. 6 morceaux.'}}], fin:`<span class="nw">4 ÷ ${F(2, 3)} = 4 × ${F(3, 2)} = 6.</span> On coupe en 3, on prend 2 par 2.`},
    {tag:'Le calcul', ex:V(E('1,25 ÷ 0,25', 5, 4), Bv(4, 4), Bv(1, 4)), cible:{type:'droite', libre:true, U:2, labs:['0', '1', '2']}, sol:{n:4, k:5}, exact:true, nom:' ',
      exactMot:'Tu es au bon endroit. Mais on veut des quarts : 4 pas entre 0 et 1.', dis:'Combien de fois 0,25 dans 1,25 ? 0,25, c’est un quart. Coupe la droite en quarts. Puis glisse le point orange jusqu’à 1 et un quart.',
      get aide1(){ return c17_aide(4, 5, 'Des quarts', '1 et un quart'); }, get aide2(){ return c17_aide(4, 5, 'Des quarts', '1 et un quart'); },
      phrases:[{q:'De 0 à 1,25, tu as fait', opts:['5 pas de 0,25', '4 pas de 0,25', '1 pas de 0,25'], non:{1:'4 pas, c’est pour aller à 1. Il y a encore 1 pas : 5.', 2:'1 pas, c’est la fin, de 1 à 1,25. Compte depuis 0 : 5.'}},
        {q:'1,25 ÷ 0,25 =', opts:['5', '1', '0,5'], non:{1:'1, c’est 1,25 − 0,25. Ici, on compte combien de fois 0,25 rentre : 5 pas, 5 fois.', 2:'Le morceau est plus petit que 1 : il rentre beaucoup de fois. 5 pas, 5 fois.'}}], fin:'1,25 ÷ 0,25 = 5. 4 quarts pour 1, et encore 1 quart.'}]),
    oeil({q:'Le même nombre ?', intro:'Deux calculs, ou un calcul et un résultat. Le même nombre, ou pas ? Prends ton temps : tu as le droit de calculer.', paires:C17_OEIL})],
""")
