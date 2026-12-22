# ───────── chapitre 10 : « Partager » refait d'après l'audit élève (A10-01 à A10-50) ─────────
bloc("const enw = (a, b, t) =>", "PLUS.push({id:'division'", lis('corr/ch10.js'))
rep(r"""scenes:CDV, defi:DDV, seuil:4,
  sait:[`Le trait de fraction veut dire « divisé par » : ${fr(3, 4)} = 3 ÷ 4.`, `Pour écrire avec une virgule : fabriquer un bas de 10 ou de 100. ${fr(3, 5)} = ${fr(6, 10)} = 0,6`, `${enw(1, 2, '0,5')} · ${enw(1, 4, '0,25')} · ${enw(1, 5, '0,2')} · ${enw(1, 10, '0,1')}`, `${fr(1, 3)} = 0,333… : ça ne s’arrête jamais. 0,33 est une valeur approchée.`],
  vie:'Dans ta vie : partager une addition, une note sur 20, la touche ÷ de la calculatrice.'});""",
r"""scenes:CDV, defi:DDV, seuil:6,
  sait:[`3 pizzas pour 4 amis : on coupe chaque pizza en 4, chacun prend 1 part de chaque. <span class="nw">3 ÷ 4 = ${frp(3, 4, '.')}</span>`,
    'Le premier nombre : ce qu’on partage. Le deuxième : entre combien. Moins de pizzas que d’amis ? Moins d’une pizza chacun.',
    `Avec une virgule : on fabrique 10 parts, ou 100. <span class="nw">${fr(3, 5)} = ${fr(6, 10)} = 0,6.</span> <span class="nw">${fr(3, 4)} = ${fr(75, 100)} = 0,75.</span>`,
    `Parfois, il reste toujours quelque chose. <span class="nw">1 ÷ 3 = 0,333…</span> Le nom exact : ${frp(1, 3, '.')}`],
  vie:'Dans ta vie : partager la note du restaurant, un paquet de biscuits, une bouteille de jus.',
  mission:'Ce soir, partage 3 biscuits (ou 3 tranches de pain) entre 4 personnes. Tout le monde doit avoir pareil. Demain, raconte comment tu as coupé.'});""")
# le pont et le Coup d'œil du chapitre 10 (contenu)
bloc("  division:[pont([\n", "  pourcent:[pont([\n", r"""  division:[c10_pont(), c10_oeil()],
""")
