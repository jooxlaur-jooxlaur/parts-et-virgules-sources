# ───────── chapitre 12 : « Les pourcentages » refait d'après l'audit élève (A12-01 à A12-46) ─────────
bloc("const C7 = [\n", "/* ═════════ CHAPITRE 8 : UNE PART DE QUELQUE CHOSE ═════════ */", lis('corr/ch12-outils.js') + lis('corr/ch12.js'))
rep(r"""{id:'pourcent', t:'Les pourcentages', d:'50 % = la moitié', scenes:C7, defi:D7, seuil:4,
    sait:['« Pour cent » veut dire « sur 100 ».', `50 % = ${fr(1, 2)} · 25 % = ${fr(1, 4)} · 75 % = ${fr(3, 4)} · 10 % = ${fr(1, 10)}`, '0,5 = 50 %. 0,25 = 25 %.', '−25 % : on enlève un quart du prix.'],
    vie:'Dans ta vie : la batterie, les soldes, un téléchargement.'},""",
    r"""{id:'pourcent', t:'Les pourcentages', d:'50 % = la moitié', scenes:C7, defi:D7, seuil:6,
    sait:['Le signe % se lit « pour cent » : sur 100. 0 % : rien. 100 % : tout.', `50 % = ${fr(1, 2)} · 25 % = ${fr(1, 4)} · 75 % = ${fr(3, 4)} · 10 % = ${fr(1, 10)} · 20 % = ${fr(1, 5)}`, 'De la virgule au pourcentage : je lis les centièmes. 0,5 = 0,50 : 50 %. Et 0,05 : 5 %.', '−25 % sur 40 € : je coupe en 4, une part fait 10 €. Je l’enlève : je paie 30 €.', '50 % de 40 €, ce n’est pas 50 % de 10 €. Toujours se demander : de quoi ?'],
    vie:'Dans ta vie : la batterie, les soldes, un téléchargement, tes notes.', mission:'Regarde la batterie de ton téléphone. Plus ou moins que la moitié ? Dis-le aussi avec une fraction : presque un quart, presque trois quarts…'},""")
# ───────── le pont et le Coup d'œil (A12-28 à A12-38) ─────────
bloc("  pourcent:[pont([\n", "  };\n  CH.forEach(C => { if(PONTS[C.id]) C.scenes.push(...PONTS[C.id]); });", r"""  pourcent:[c12_pont([
    {ex:{type:'c12blocs', a:25, b:100, lab:'25 %'}, cible:{type:'barre', libre:true}, sol:{n:4}, dis:'25 % du carré est orange. Prends la même part de la tablette.', aide1:'Pas encore. Regarde les traits bleus du carré : il y a combien de blocs ? Coupe la tablette pareil.', aide2:'25, 50, 75, 100 : il faut 4 blocs. Coupe en 4, prends 1 part.',
      phrases:[{q:'« 25 % » veut dire 25 sur', opts:['100', '25', '4'], non:{1:'25 sur 25, ce serait tout. « Pour cent » : sur 100. 25 cases sur 100.', 2:'4, c’est le nombre de blocs. « Pour cent » : sur 100. 25 cases sur 100.'}},
        {q:'25 % de la tablette, c’est', opts:['le quart', 'la moitié', '25 tablettes'], non:{1:'La moitié, c’est 50 %. 25 %, c’est 1 bloc sur 4 : le quart.', 2:'Il n’y a qu’une tablette. 25 %, c’est 1 part sur 4 : le quart.'}}], fin:`25 % = ${F(25, 100)} = ${F(1, 4)}.`},
    {ex:{type:'carre', a:40, b:100, lab:'40 %'}, cible:{type:'droite', libre:true, labs:['0 %', '100 %']}, sol:{n:10, k:4}, nom:'40 %', dis:'40 % du carré est orange. Coupe la droite en morceaux égaux. Puis place 40 %.', aide1:'Pas encore. Regarde le carré : il y a combien de colonnes en tout ? Combien sont orange ?', aide2:'10 colonnes : coupe la droite en 10. 4 sont orange : avance de 4 morceaux. 10, 20, 30, 40 %.',
      phrases:[{q:'40 %, c’est', opts:[F(4, 10), F(1, 40), F(4, 100)], non:{1:'Ici, on ne coupe pas en 40. Le carré a 10 colonnes, 4 sont orange : 4 sur 10.', 2:'4 sur 100, ce serait 4 petites cases : 4 %. Ici, 4 colonnes sur 10.'}},
        {q:`${F(4, 10)} : recolle les morceaux 2 par 2. Ça fait`, opts:[F(2, 5), F(2, 10), F(4, 5)], non:{1:'Les 10 morceaux se recollent aussi, 2 par 2 : il en reste 5. Et 4 orange, 2 par 2 : 2. Donc 2 sur 5.', 2:'Les 4 morceaux orange se recollent aussi, 2 par 2 : il en reste 2. Donc 2 sur 5.'}},
        {q:'40 %, avec une virgule, c’est', opts:['0,4', '40,0', '0,04'], non:{1:'40,0, ce serait 40 carrés entiers. 40 centièmes : 0,40. Et 0,40 = 0,4.', 2:'0,04, c’est 4 centièmes : 4 %. 40 centièmes : 0,40. Et 0,40 = 0,4.'}}], fin:`40 % = ${F(4, 10)} = ${F(2, 5)} = 0,4.`}]),
    /* un pourcentage d'un côté ; de l'autre un dessin vu dans la leçon, une fraction ou un nombre à virgule. Seulement ce que la leçon a fait. */
    c12_oeil({intro:'Un pourcentage. À côté : un dessin, une fraction, ou un nombre à virgule. La même quantité, ou pas ?', paires:c12_paires()})]
""")
