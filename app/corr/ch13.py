# ───────── chapitre 13 : « Une part de quelque chose » refait d'après l'audit élève (A13-01 à A13-37) ─────────
# la ligne « CHAPITRE 8 : UNE PART DE QUELQUE CHOSE » reste : corr/ch12.py s'en sert comme repère de fin
bloc("const partMot = b => b === 2", "/* ═════════ LE BILAN : DANS LA VRAIE VIE", lis('corr/ch13-outils.js') + lis('corr/ch13.js'))
bloc("  {id:'quantite', t:'Une part de quelque chose', d:'Trois quarts de 20 € · soldes'", "  {id:'vie', t:'Dans la vraie vie'", r"""  {id:'quantite', t:'Une part de quelque chose', d:'Trois quarts de 20 € · soldes', scenes:C8, defi:D8, seuil:6,
    sait:['On partage par le bas, puis on prend le haut.', `${fr(3, 4)} de 20 € : 20 en 4, ça fait 5. Trois parts : 5, 10, 15 €.`, '12 en 3 : 4. Donc 120 en 3 : 40.', '−25 % sur 60 € : un quart, c’est 15 €. On l’enlève, il reste 3 parts : 45 €.', `3 pizzas pour 4 : une assiette, c’est ${fr(1, 4)} des 3 pizzas. Dedans : ${fr(3, 4)} d’une pizza.`, `Toujours se demander : une part de quoi ? ${fr(1, 4)} de 40 €, c’est plus que ${fr(1, 2)} de 10 €.`],
    vie:'Dans ta vie : une recette, un pourboire, des soldes, un partage entre amis.', mission:'Prends 12 pâtes. Fais 3 tas égaux. Prends 2 tas. Tu as pris deux tiers de 12. Compte : combien de pâtes ?'},
""")
bloc("  quantite:[pont([\n", "  addvirgule:[pont([\n", r"""  quantite:[c13_pont([
    {a:3, b:4, N:20, vu:true, phrases:[{q:'Le 4 du bas dit de…', opts:[{h:'partager 20 en 4', v:'b'}, {h:'multiplier 20 par 4', v:'x1'}, {h:'enlever 4', v:'x2'}], oui:'Le bas dit en combien on partage. 20 en 4 : 5.', non:r => (r === 'x1' ? '20 × 4, ça ferait 80 : bien plus que 20.' : 'Enlever 4, ce serait 20 − 4 = 16.') + ' Le bas dit en combien on partage. 20 en 4 : 5.'}]},
    {a:2, b:5, N:20, phrases:[{q:`${F(1, 5)} de 20 €, c’est…`, opts:[{h:'4 €', v:'b'}, {h:'5 €', v:'x1'}, {h:'15 €', v:'x2'}], oui:'20 en 5 parts : 4 € par part. 4, 8, 12, 16, 20.', non:r => (r === 'x1' ? '5, c’est le nombre de parts.' : '15, c’est 20 − 5. On partage, on n’enlève pas.') + ' 20 en 5 : 4 € par part.'}]}]),
    c13_oeil()],
""")
