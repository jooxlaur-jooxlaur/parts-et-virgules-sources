# ───────── chapitre 4 : « Qui est le plus grand ? » refait d'après l'audit élève (A04-01 à A04-50) ─────────
bloc("const C4 = [\n", "\n\n/* ═════════ CHAPITRE 5 : LA VIRGULE ARRIVE ═════════ */", lis('corr/ch04.js'))
rep(r"""{id:'comparer', t:'Qui est le plus grand ?', d:'Comparer sans dessin', scenes:C4, defi:D4, seuil:5,""", r"""{id:'comparer', t:'Qui est le plus grand ?', d:'Comparer sans dessin', scenes:C4, defi:D4, seuil:6,""")
rep(r"""'De gros nombres ne font pas une grosse fraction.'],
    vie:'Dans ta vie : ai-je assez de lait pour la recette ? Qui a mangé le plus ?'},""",
    r"""'Parts différentes ? Recoupe pour avoir les mêmes parts : cherche un nombre qui est dans les deux listes. Puis compare les hauts.', 'De gros nombres ne font pas une grosse fraction. Ni une petite : on vérifie avec les mêmes parts.', `Le signe : ${fr(1, 2)} &lt; ${fr(3, 4)}. Le côté ouvert regarde le plus grand.`],
    vie:'Dans ta vie : ai-je assez de lait pour la recette ? Qui a mangé le plus ?', mission:'Remplis un verre à moitié, et un autre verre pareil aux trois quarts. Lequel a le plus ? De combien ?'},""")
# ───────── deuxième tour (relecture C04-01 à C04-18) ─────────
rep("'Une fraction est un endroit sur la ligne. Plus à droite : plus grand.'", "'Une fraction est un endroit sur la droite. Plus loin de 0 : plus grand.', 'Autant de parts ? Coupé en moins de parts, chaque part est plus grosse.'")
