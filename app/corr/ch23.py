# ───────── chapitre 23 : « Le nombre caché » refait d'après l'audit élève (A23-01 à A23-36) ─────────
bloc("/* ═════════ LE NOMBRE CACHÉ ═════════", "PLUS.push({id:'cache'", lis('corr/ch23-outils.js') + lis('corr/ch23.js'))
bloc("PLUS.push({id:'cache'", "VIE.push({ico:'🍰'", r"""PLUS.push({id:'cache', t:'Le nombre caché', d:'4 × ? = 3 · défaire une opération', scenes:CCA, defi:DCA, seuil:6,
  sait:['Un nombre est caché ? Reviens en arrière : fais le contraire.' + c23_mini(['4', '6'], ['+ 2'], ['− 2']) + 'On a ajouté : on enlève. On a enlevé : on remet.',
    'On a partagé : on recolle. On a pris 3 fois : on partage en 3.' + c23_mini(['12', '3'], ['÷ 4'], ['× 4']),
    'Deux opérations : comme les chaussettes et les chaussures. On défait d’abord la dernière.' + c23_mini(['3', '6', '7'], ['× 2', '+ 1'], ['÷ 2', '− 1']),
    `<span class="nw">4 × ? = 3.</span> Une fraction répond à « 4 fois combien font 3 ? » : ${frp(3, 4, '.')}` + c23_mini4(),
    'On vérifie toujours : on remet le nombre trouvé dans le calcul.'],
  vie:'Dans ta vie : le prix d’une place, l’argent que tu avais avant, le poids d’un fromage entier.',
  mission:'Ce soir, dis à quelqu’un : « Pense à un nombre. Double-le. Ajoute 1. Dis-moi ce que tu trouves. » Toi, enlève 1, puis prends la moitié. Dis-lui son nombre !'});
""")
# ───────── le pont et le Coup d'œil (A23-25 à A23-32) ─────────
bloc("  cache:[pont([\n", "  };\n  CH.forEach(C => { if(PONTS2[C.id]) C.scenes.push(...PONTS2[C.id]); });", "  cache:[c23_pont(), c23_oeil()]\n")
