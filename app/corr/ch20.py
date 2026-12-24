# ───────── chapitre 20 : « En dessous de zéro » refait d'après l'audit élève (A20-01 à A20-58) ─────────
# rel, axeR et ligneR restent en place : le chapitre 21 s'en sert.
bloc("const CRE = [\n", "PLUS.push({id:'relatifs'", lis('corr/ch20-outils.js') + lis('corr/ch20.js'))
bloc("PLUS.push({id:'relatifs'", "VIE.push({ico:'🌡️', q:'Il fait 3 °C.", r"""PLUS.push({id:'relatifs', t:'En dessous de zéro', d:'−3 °C · les nombres négatifs', scenes:CRE, defi:DRE, seuil:6,
  sait:['À gauche de zéro : les nombres négatifs. −3 se lit « moins trois » : 3 pas à gauche de zéro.' + c20_mini(-4, 4, [-3]),
    'Le plus à droite est le plus grand. −2 est plus grand que −5 : il fait moins froid.' + c20_mini(-6, 2, [-5, -2]),
    'Deux opposés : la même distance de zéro, chacun de son côté.' + c20_mini(-4, 4, [-3, 3]),
    'Ajouter, c’est avancer. −3 + 5 = 2' + c20_mini(-4, 4, [2], [-3, 2]),
    'Enlever, c’est reculer. Ajouter une dette aussi. 2 − 5 = 2 + (−5) = −3' + c20_mini(-4, 4, [-3], [2, -3]),
    'Enlever une dette, c’est gagner : on ajoute l’opposé. −1 − (−4) = −1 + 4 = 3' + c20_mini(-4, 4, [3], [-1, 3]),
    'Multiplier : poser 3 dettes de 2, c’est −6. Enlever 3 dettes de 2, c’est gagner 6. L’ordre ne change rien : (−2) × 3 = 3 × (−2).'],
  vie:'Dans ta vie : la météo en hiver, le parking sous un immeuble, un compte à découvert.',
  mission:'Ce soir, regarde la météo de plusieurs villes, même loin. Trouve un nombre avec un moins, et lis-le tout haut. Puis cherche l’écart entre la ville la plus froide et la plus chaude.'});
""")
bloc("  relatifs:[pont([\n", "  puissances:[pont([\n", r"""  relatifs:[c20_pont([
    {tag:'Le nombre', nom:'−5', de:0, vers:-5, but:'Pars de 0. Place −5 sur la ligne.', fin:'−5 : 5 pas à gauche de zéro.', phrases:[
      {q:'−5 se trouve…', opts:['à gauche de zéro', 'à droite de zéro', 'sur 5'], oui:'Les nombres négatifs sont à gauche de zéro.'},
      {q:'Le plus grand : −5 ou −1 ?', opts:['−1', '−5'], pts:[[-5], [-1]], oui:'−1 est plus à droite : plus grand. −1 °C, c’est moins froid que −5 °C.'}]},
    {tag:'Le calcul', nom:'5 − 9', de:5, vers:-4, but:'Le pion est déjà sur 5. Fais le trajet de 5 − 9.', fin:'5 − 9 = −4. On passe zéro, et on continue.', phrases:[
      {q:'Enlever 9, sur la ligne, c’est…', opts:['reculer de 9', 'avancer de 9', 'aller sur −9'], oui:'Enlever : reculer, vers la gauche.', non:r => r === 'x1' ? 'Avancer, c’est ajouter. Enlever 9 : 9 pas vers la gauche.' : '−9 est un endroit. Ici, on fait 9 pas vers la gauche.'},
      {q:'5 − 9 =', opts:['−4', '4', '−14'], oui:'5 pas jusqu’à zéro, puis encore 4 : −4.', non:r => (r === 'x1' ? '4, c’est 9 − 5. Ici, on part de 5 et on enlève plus que 5 : on passe sous zéro.' : '−14, ce serait partir de −5. On part de 5.') + ' 5 pas jusqu’à zéro, puis encore 4 : −4.'}]}]),
    c20_oeil()],
""")
