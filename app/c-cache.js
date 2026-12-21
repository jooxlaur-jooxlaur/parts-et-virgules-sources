/* ═════════ LE NOMBRE CACHÉ ═════════
   Le fil : trouver un nombre caché, c'est défaire l'opération. Défaire « × », c'est « ÷ ». Et une fraction, c'est la réponse à « 4 fois combien font 3 ? ».
   Les erreurs visées : refaire l'opération au lieu de la défaire ; défaire dans le mauvais ordre ; prendre « les 3/4 font 6 » pour « 3/4 de 6 ». */
/* une tablette en n parts ; k parts prises, chacune porte la même étiquette */
function sacs(S, n, k, mot, tout){ const F = barre({x:20, y:112, w:300, h:72, n}); S.svg.append(F.g);
  F.parts.forEach((part, i) => { prendre(part, i < k); S.svg.append(tx(part.cx, part.cy + 7, i < k ? mot : '?', 'etiq pnum' + (i < k ? ' on' : ''), n > 4 ? 15 : 19)); });
  if(tout) S.svg.append(tx(170, 96, tout, 'etiq', 20)); return F; }
const CCA = [
  /* 1. Le pari : défaire une division. */
  S => qcm(S, {ico:'🤔', q:'Je pense à un nombre. Je le divise par 4. Je trouve 3. Mon nombre :', opts:['12', '0,75', '7'],
    apres:() => sacs(S, 4, 4, '3', 'Le nombre : 4 parts de 3'),
    oui:'Coupé en 4, chaque part vaut 3. Le nombre entier : 4 × 3 = 12. Pour défaire « diviser par 4 », on multiplie par 4.'}),
  /* 2. Les 3/4 font 6 : le tout ? */
  S => qcm(S, {ico:'🏷️', q:'Les trois quarts d’un prix font 6 €. Le prix entier :', opts:['8 €', '4,50 €', '18 €'],
    apres:() => sacs(S, 4, 3, '2 €', '3 parts font 6 €'),
    oui:`3 parts font 6 € : une part fait 2 €. Le prix a 4 parts : 8 €. (4,50 €, ce serait ${fr(3, 4)} de 6 € : la question à l’envers.)`}),
  /* 3. Chaque opération a son contraire. */
  S => tours(S, [{q:'? + 2,5 = 6. Le nombre caché :', o:['3,5', '8,5', '4,5'], oui:'Défaire « + 2,5 » : enlever 2,5. 6 − 2,5 = 3,5.', L:['? + 2,5 = 6', 'on enlève 2,5', '? = 6 − 2,5 = 3,5']},
    {q:'? × 0,5 = 4. Le nombre caché :', o:['8', '2', '4,5'], oui:'Défaire « × 0,5 » : diviser par 0,5. Et diviser par un demi, c’est multiplier par 2 : 8. Vérifie : la moitié de 8, c’est 4.', L:['? × 0,5 = 4', 'on divise par 0,5', '? = 4 ÷ 0,5 = 8']}],
    t => qcm(S, {q:t.q, opts:t.o, apres:() => fleches(S, t.L), oui:t.oui})),
  /* 4. Le geste : le chercher sur la ligne. */
  async S => { $('vif').className = 'gros'; const A = ligne(S, {max:3, n:2, but:3, lire:i => i % 2 ? fr(i, 2) : String(i/2)});
    await essaie(S, A, {but:`? + ${fr(1, 2)} = 2. Place le nombre caché.`, nomme:() => `Là : ${plu(A.i(), 'demi')}. Plus un demi : ${plu(A.i() + 1, 'demi')}. Il en faut 4.`, indice:`Pars de 2, et recule d’un demi.`});
    S.note(`2 − ${fr(1, 2)} = ${frp(3, 2, '.')} On vérifie : ${fr(3, 2)} + ${fr(1, 2)} = ${fr(4, 2)} = 2. Ça marche.`); await S.suite(); },
  /* 5. Une fraction à trou. */
  S => qcm(S, {q:'Trouve le haut qui manque.', opts:['6', '8', '3'], avant:() => egal(S, 3, 5, 10),
    apres:() => B2(S, [3, 5], [6, 10]),
    oui:`Le bas est multiplié par 2 : le haut aussi. 3 × 2 = 6. Autre façon, en croix : 3 × 10 = 30, et 30 ÷ 5 = 6.`}),
  /* 6. Deux opérations : on défait la dernière d'abord. */
  S => qcm(S, {ico:'🎩', q:'Je double un nombre. J’ajoute 1. Je trouve 7. Mon nombre :', opts:['3', '4', '15'],
    apres:() => { maillons(S, ['?', '?', '7'], ['× 2', '+ 1'], null, {y:104, z:26}); S.svg.append(tx(170, 152, 'On revient en arrière', 'etiq doux', 15)); maillons(S, ['3', '6', '7'], ['÷ 2', '− 1'], null, {y:204, z:26, inv:true}); },
    oui:'Comme des chaussettes et des chaussures : on enlève d’abord ce qu’on a mis en dernier. 7 − 1 = 6. Puis 6 ÷ 2 = 3.'}),
  /* 7. Le mot de l'école : x. Et la fraction comme réponse. */
  S => qcm(S, {q:'Le nombre caché s’appelle souvent x. Si 4 × x = 3, alors x =', opts:[fr(3, 4), fr(4, 3), '12'],
    apres:() => { pile(S, 12, 4, {y:66, h:126}); S.svg.append(tx(170, 44, '4 fois trois quarts : 12 quarts = 3', 'etiq doux', 18)); },
    oui:`Défaire « × 4 » : diviser par 4. x = 3 ÷ 4 = ${frp(3, 4, '.')} Vérifie : 4 fois trois quarts font 3.`}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🎟️', q:'3 places de cinéma coûtent 27 €. Une place :', opts:['9 €', '24 €', '81 €'], oui:'3 × ? = 27. On défait : 27 ÷ 3 = 9 €.'});
    S.vide(); await qcm(S, {ico:'⛽', q:'Un plein coûte 60 €. Le litre est à 2 €. Combien de litres ?', opts:['30 L', '120 L', '58 L'], oui:'? × 2 = 60. On défait : 60 ÷ 2 = 30 litres.'}); }
];
const DCA = [
  S => { const q = pick([{q:'? ÷ 5 = 4. Le nombre caché :', o:['20', '0,8', '9']}, {q:'? × 3 = 12. Le nombre caché :', o:['4', '36', '9']}, {q:'? − 1,5 = 4. Le nombre caché :', o:['5,5', '2,5', '6']}, {q:'? + 0,75 = 2. Le nombre caché :', o:['1,25', '2,75', '1,75']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`Les ${fr(2, 3)} d’un nombre font 10. Le nombre :`, o:['15', '20', '5']}, {q:'La moitié d’un nombre fait 3,5. Le nombre :', o:['7', '1,75', '5,5']}, {q:'Le quart d’un prix fait 5 €. Le prix :', o:['20 €', '1,25 €', '9 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b, d, bon, f1, f2] = pick([[2, 3, 12, '8', '11', '6'], [1, 4, 20, '5', '17', '4'], [3, 4, 8, '6', '7', '4']]); return qcm(S, {q:'Trouve le haut qui manque.', opts:[bon, f1, f2], avant:() => egal(S, a, b, d)}); },
  S => { const q = pick([{q:'Je triple un nombre. J’enlève 2. Je trouve 10. Mon nombre :', o:['4', '24', '36']}, {q:'Je divise un nombre par 2. J’ajoute 3. Je trouve 8. Mon nombre :', o:['10', '22', '2,5']}, {q:'Je double un nombre. J’ajoute 5. Je trouve 11. Mon nombre :', o:['3', '8', '32']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'5 × x = 2. Alors x =', o:[fr(2, 5), fr(5, 2), '10']}, {q:'x ÷ 2 = 1,5. Alors x =', o:['3', '0,75', '3,5']}, {q:`x + ${fr(1, 4)} = 1. Alors x =`, o:[fr(3, 4), fr(5, 4), fr(1, 4)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'cache', t:'Le nombre caché', d:'4 × ? = 3 · défaire une opération', scenes:CCA, defi:DCA, seuil:4,
  sait:['Trouver un nombre caché : défaire l’opération.', 'Défaire +, c’est −. Défaire ×, c’est ÷. Et dans l’autre sens aussi.', 'Deux opérations : on défait la dernière d’abord.', `4 × x = 3 : x = ${fr(3, 4)}. Une fraction répond à « 4 fois combien font 3 ? ».`, 'On vérifie toujours : on remet le nombre trouvé dans le calcul.'],
  vie:'Dans ta vie : le prix d’une place, les litres d’un plein, le prix avant les soldes.'});
VIE.push({ico:'🍰', q:'Les deux tiers d’un gâteau pèsent 300 g. Le gâteau entier :', opts:['450 g', '200 g', '900 g'], dit:'2 parts font 300 g : une part fait 150 g. Trois parts : 450 g.'},
  {ico:'🚲', q:'Tu roules à 15 km/h. Tu as fait 5 km. Tu roules depuis…', opts:['20 minutes', '3 heures', '75 minutes'], dit:'15 × ? = 5. ? = 5 ÷ 15 : un tiers d’heure, 20 minutes.'});
