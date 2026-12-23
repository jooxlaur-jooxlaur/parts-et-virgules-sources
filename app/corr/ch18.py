# ───────── chapitre 18 : « Proportions » refait d'après l'audit élève (A18-01 à A18-52) ─────────
bloc("/* ═════════ PROPORTIONS ═════════", "PLUS.push({id:'proportion'", "/* ═════════ PROPORTIONS ═════════ */\n" + lis('corr/ch18-outils.js') + lis('corr/ch18.js'))
bloc("PLUS.push({id:'proportion'", "VIE.push({ico:'🥞', q:'Crêpes pour 4", r"""PLUS.push({id:'proportion', t:'Proportions', d:'Recette, prix au kilo, échelle', scenes:CPR, defi:DPR, seuil:6,
  sait:['Proportionnel : 2 fois plus de l’un, 2 fois plus de l’autre. Ce qu’on fait en haut, on le fait en bas.', 'Pour calculer : passer par « pour 1 », ou par la moitié.', 'On peut ajouter un morceau entier (2 personnes avec leur riz). Jamais un nombre tout seul.', 'Pour comparer deux prix : le même poids des deux côtés.', 'Échelle : 1 cm du plan vaut tant de mètres en vrai.', 'Un pourcentage : la même part, comptée sur 100.', '« 1 pour 4 » ne veut pas dire « 1 sur 4 ».'],
  vie:'Dans ta vie : adapter une recette, comparer des prix au kilo, lire un plan, doser un sirop.',
  mission:'Au magasin, ou dans ton placard : prends deux paquets de pâtes ou de riz. Cherche le prix au kilo de chacun. Lequel est le moins cher ?'});
""")
bloc("  proportion:[pont([\n", "  relatifs:[pont([\n", r"""  proportion:[c18_pont([
    {haut:'les kilos', bas:'le prix, en euros', a:2, b:5, r:4, pas:1, U:6, u:' €', mot:'pour 1 kg', but:'2 kg de cerises coûtent 8 €. Combien coûtent 5 kg ? Cherche d’abord le prix de 1 kg, avec +.', dit:b => b + ' kg',
      fin:{q:'1 kg : 4 €. Alors 5 kg coûtent…', opts:['20 €', '11 €', '40 €'], oui:'5 fois 4 € : 4, 8, 12, 16, 20.', non:r => (r === 'x1' ? '11, c’est 8 + 3 : on n’ajoute pas des kilos à des euros.' : '40, c’est 5 × 8. Mais 8 €, c’est le prix de 2 kg.') + ' 5 fois 4 € : 4, 8, 12, 16, 20.'}},
    {haut:'les personnes', bas:'le beurre, en grammes', a:4, b:6, r:30, pas:10, U:7, u:' g', mot:'pour 1 personne', but:'Un gâteau pour 4 personnes : 120 g de beurre. Et pour 6 ? Cherche d’abord pour 1 personne.', dit:b => b + ' personnes',
      fin:{q:'Pour 1 personne : 30 g. Alors pour 6 personnes…', opts:['180 g', '122 g', '240 g'], oui:'6 fois 30 g : 30, 60, 90, 120, 150, 180.', non:r => (r === 'x1' ? '122, c’est 120 + 2. 2 personnes de plus, c’est 2 fois 30 g de plus.' : '240 g, c’est pour 8 personnes, le double de 4.') + ' 30, 60, 90, 120, 150, 180.'}}]),
    c18_oeil()],
""")
# ───────── l'outil « Proportion » : deux signes à la suite, un total faux, un titre qui touche les bords (A18-52) ; il ne s'ouvre plus sur les nombres de la leçon (A18-51) ─────────
rep("monte(ob, e){\n    const {svg, txt, ctl} = plan(ob, 340, 200); svg.setAttribute('viewBox', '0 6 340 200');\n    const CAS = {recette:", "monte(ob, e){\n    const {svg, txt, ctl} = plan(ob, 340, 200); svg.setAttribute('viewBox', '0 6 340 200'); const juste = v => Math.abs(Math.round(v*100)/100 - v) < 1e-9;\n    const CAS = {recette:")
rep("e:{cas:'recette', a:4, b:200, c:6}", "e:{cas:'recette', a:2, b:100, c:5}")
rep("tx(52, y1 + rh + 29, `${K[1]} (${K[2]})`, 'etiq', 13)", "tx(52, y1 + rh + 21, K[1], 'etiq', 13), tx(52, y1 + rh + 38, `(${K[2]})`, 'etiq doux', 13)")
rep("${b} ÷ ${a} = <b>${f2(u)} ${K[2]}</b>.</p><p>Pour ${c} : ${c} × ${f2(u).replace('≈ ', '')} = <b class=\"lh\">${f2(res)} ${K[2]}</b>.", "${b} ÷ ${a} ${juste(u) ? '=' : '≈'} <b>${f2(u).replace('≈ ', '')} ${K[2]}</b>.</p><p>Pour ${c} : ${juste(u) ? `${c} × ${f2(u)}` : `${c} × ${b} ÷ ${a}`} ${juste(res) ? '=' : '≈'} <b class=\"lh\">${f2(res).replace('≈ ', '')} ${K[2]}</b>.")
