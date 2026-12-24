# ───────── chapitre 21 : « Des fractions sous zéro » refait d'après l'audit élève (A21-01 à A21-34) ─────────
bloc("const relF = (v, n) =>", "PLUS.push({id:'fracneg'", lis('corr/ch21-outils.js') + lis('corr/ch21.js'))
bloc("PLUS.push({id:'fracneg'", "VIE.push({ico:'🤿'", r"""PLUS.push({id:'fracneg', t:'Des fractions sous zéro', d:`−3/4 · comparer · opposé ou inverse`, scenes:CFN, defi:DFN, seuil:6,
  sait:[`Dans ta vie : 75 centimes à rendre, c’est ${c21_n(3, 4)} d’euro. −1,5 °C, c’est ${c21_n(3, 2)} de degré. (Ta mission est tout en bas ↓)`,
    `${c21_n(3, 4)} : je coupe en 4, je compte 3 pas, à gauche de zéro.` + c21_mini(4, -1, 1, [-3]),
    `Le plus à droite est le plus grand : ${c21_n(1, 2)} est plus grand que ${c21_n(3, 4, '.')}`,
    'Pour « × » et « ÷ », compte les signes. Un seul « − » : négatif. Deux « − » : positif.',
    `Opposé : en face. ${c21_f(2, 3)} et ${c21_n(2, 3, '.')} Inverse : tête en bas. ${c21_f(2, 3)} et ${c21_f(3, 2, '.')}`],
  vie:'La phrase à dire, avec les gestes : « Opposé, en face. Inverse, tête en bas. »',
  mission:`Regarde un thermomètre de congélateur, ou la météo. Montre du doigt où seraient ${c21_n(1, 2)} et ${c21_n(3, 4, '.')} Lequel est le plus froid ? Explique-le à quelqu’un.`});
""")
bloc("  fracneg:[pont([\n", "  cache:[pont([\n", r"""  fracneg:[c21_pont([
    {tag:'Le nombre', ex:'−3/4', n:4, de:0, vers:-3, but:`Pars de 0. Place ${c21_n(3, 4)} sur la ligne.`, indice:'Compte : 3 petits pas à gauche de 0.', fin:`${c21_n(3, 4)} : 3 quarts à gauche de 0.`, phrases:[
      {q:`${c21_n(3, 4)} est entre…`, opts:['−1 et 0', '0 et 1', '−4 et −3'], oui:'3 quarts, c’est moins que 1 entier. On n’arrive pas à −1.', non:r => r === 'x1' ? '0 et 1, c’est à droite de zéro. Avec le signe « − », on est à gauche : entre −1 et 0.' : 'Le 4 du bas dit : des quarts. Regarde le point : il est entre −1 et 0.'},
      {q:`Le plus grand : ${c21_n(3, 4)} ou&nbsp;${c21_n(1, 4)} ?`, opts:[c21_n(1, 4), c21_n(3, 4)], pts:[[-3, '−3/4'], [-1, '−1/4']], oui:`Le plus à droite est le plus grand : ${c21_n(1, 4, '.')}`}]},
    {tag:'Le calcul', ex:['−', [2, 3], '+', [4, 3]], n:3, de:-2, vers:2, but:`Tu es à ${c21_n(2, 3, '.')} Avance de ${c21_f(4, 3, '.')}`, indice:'2 petits pas jusqu’à 0. Il en reste 2.', fin:`${c21_c(`−${F(2, 3)} + ${F(4, 3)} = ${F(2, 3)}`)}`, phrases:[
      {q:`Ajouter ${c21_f(4, 3)}, sur la ligne, c’est…`, opts:['avancer de 4 tiers', 'reculer de 4 tiers', `aller sur ${c21_f(4, 3)}`], oui:'Ajouter : on avance, vers la droite.', non:r => r === 'x1' ? 'Reculer, c’est enlever. Ajouter : on avance, vers la droite.' : `${c21_f(4, 3)} est un endroit. Ici, on fait 4 pas, en partant de ${c21_n(2, 3, '.')}`},
      {q:'On arrive à…', opts:[c21_f(2, 3), c21_n(6, 3), c21_n(2, 3)], pts:[[-2, '−2/3'], [2, '2/3']], oui:'2 pas jusqu’à 0, puis 2 pas après : 2 tiers.', non:r => r === 'x1' ? `${c21_n(6, 3)}, ce serait reculer. On avance : 2 pas jusqu’à 0, puis 2 pas après.` : 'C’est l’endroit du départ. 2 pas jusqu’à 0, puis 2 pas après : 2 tiers, à droite.'}]},
    {tag:'Le calcul', ex:['−', [1, 2], '×', [1, 4]], papiers:{k:8, dette:4, bon:[0], nomme:n => `Tu as colorié ${plu(n, 'part')}. Il en faut 1 sur les 4 de ta dette.`}, but:`Tu dois ${c21_f(1, 2)} euro. Tu gardes ${c21_f(1, 4)} de cette dette. Touche ce que tu dois encore.`, indice:'Ta dette a 4 parts violettes. Un quart : touches-en 1.', fin:`${c21_c(`−${F(1, 2)} × ${F(1, 4)} = −${F(1, 8)}`)}`, phrases:[
      {q:`Donc ${c21_c(`−${F(1, 2)} × ${F(1, 4)}`)} =`, opts:[c21_n(1, 8), c21_f(1, 8), c21_n(2, 6)], oui:'1 part sur 8, et tu la dois encore : c’est négatif.', non:r => r === 'x1' ? 'C’est bien 1 huitième. Mais tu le dois encore : c’est négatif.' : 'Tu as ajouté. Pour « × » : 1 × 1 en haut, 2 × 4 en bas.'},
      {q:'Et une division : 1 ÷ (−8) =', opts:[c21_n(1, 8), c21_f(1, 8), '−8'], oui:`Un seul « − » : négatif. Et 1 ÷ 8, c’est ${c21_f(1, 8, '.')}`, non:r => r === 'x1' ? 'Il y a un seul « − » : le résultat est négatif.' : `Le signe est bon. Mais 1 partagé en 8, c’est petit : ${c21_n(1, 8, '.')}`}]}]),
    c21_oeil()],
""")
