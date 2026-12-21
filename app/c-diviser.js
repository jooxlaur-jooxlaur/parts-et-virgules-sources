/* ═════════ DIVISER ═════════
   Le fil : diviser, c'est demander « combien de fois ça rentre ? ». Combien de demis dans 3 ? 6.
   L'erreur visée : « diviser, ça rend toujours plus petit ». */
const CDI = [
  /* 1. Le pari. */
  S => qcm(S, {avant:() => [60, 170, 280].forEach(cx => S.svg.append(pizza({cx, cy:140, r:50, n:1}).g)), q:`3 pizzas. Chacun mange ${fr(1, 2)} pizza. Il y en a pour combien de personnes ?`, opts:['6', '1 et demi', '3'],
    apres:() => [60, 170, 280].forEach((cx, u) => { const P = pizza({cx, cy:140, r:50, n:2}); S.svg.append(P.g); P.parts.slice().sort((x, y) => x.cx - y.cx).forEach((q, i) => S.svg.append(tx(q.cx, q.cy + 7, 2*u + i + 1, 'numero', 20))); }),
    oui:`Combien de demis dans 3 ? 6. On écrit : 3 ÷ ${fr(1, 2)} = 6. Diviser, c’est demander : « combien de fois ça rentre ? »`}),
  /* 2. Le geste : il coupe et il compte. */
  sc([p('n', 'Tablettes', 1, 3, 2), p('b', 'Des morceaux de', 2, 6, 4, {aff:x => '1/' + x})], async (S, v) => { const {n, b} = v, Fs = Array.from({length:n}, (_, i) => barre({x:20, y:(n === 1 ? 110 : n === 2 ? 60 : 24) + i*88, w:300, h:60})); Fs.forEach(F => S.svg.append(F.g)); let k = 1; $('vif').className = 'gros';
    const cp = S.compteur({min:1, max:8, val:1, mot:'parts par tablette', on:x => { k = x; Fs.forEach(F => F.coupe(x)); S.vif(plu(n*x, 'morceau').replace(/morceaus$/, 'morceaux')); }});
    const A = {ok:() => k === b, gagne(){ cp.set(b); }, rate(){ cp.set(b === 2 ? 3 : b - 1); }, hasard(){ cp.set(1 + Math.floor(Math.random()*8)); }, fige(){ cp.bloque(true); }}; S.at = A;
    await essaie(S, A, {but:`Combien de ${PL(b)} dans ${plu(n, 'tablette')} ? Coupe pour voir.`, nomme:() => `Là, ce sont des ${k === 1 ? 'tablettes entières' : PL(k)}. Je veux des ${PL(b)}.`, indice:`Des ${PL(b)} : chaque tablette en ${b} parts.`});
    S.note(`${plu(n, 'tablette')}, ${b} ${PL(b)} dans chacune : ${n*b} ${PL(b)}. <span class="nw">${n} ÷ ${fr(1, b)} = ${n*b}.</span>`); await S.suite(); }),
  /* 3. Diviser par un quart, c'est multiplier par 4. */
  S => qcm(S, {q:`Diviser par ${frp(1, 4, ',')} c’est comme…`, opts:['Multiplier par 4', 'Diviser par 4', 'Enlever 4'],
    apres:() => { [50, 150].forEach(y => { const F = barre({x:20, y, w:300, h:60, n:4}); S.svg.append(F.g); }); S.svg.append(tx(170, 250, '2 tablettes : 2 × 4 quarts', 'etiq', 19)); },
    oui:`Dans 1 tablette : 4 quarts. Dans 2 tablettes : 2 × 4. Diviser par ${fr(1, 4)}, c’est multiplier par 4. On dit : 4 est l’inverse de ${frp(1, 4, '.')}`}),
  /* 4. L'inverse d'une fraction. */
  S => qcm(S, {q:`L’inverse de ${frp(2, 3, ',')} c’est…`, opts:[fr(3, 2), fr(1, 3), fr(2, 6)],
    oui:`L’inverse : on retourne la fraction. Un nombre fois son inverse, ça fait 1 : <span class="nw">${fr(2, 3)} × ${fr(3, 2)} = ${fr(6, 6)} = 1.</span>`}),
  /* 5. Une fraction divisée par une fraction : toujours « combien de fois ça rentre ». */
  S => qcm(S, {avant:() => B1(S, 3, 4), q:`${fr(3, 4)} de tablette. Tu fais des morceaux de ${frp(1, 8, '.')} Combien de morceaux ?`, opts:['6', '3', '24'],
    apres:() => { const F = B1(S, 6, 8); grosTraits(S, F, 4); F.parts.forEach((q, i) => { if(i < 6) S.svg.append(tx(q.cx, q.cy + 7, i + 1, 'numero', 20)); }); },
    oui:`Chaque quart : 2 huitièmes. 3 quarts : 6 huitièmes. <span class="nw">${fr(3, 4)} ÷ ${fr(1, 8)} = ${fr(3, 4)} × 8 = 6.</span>`}),
  /* 6. La règle. */
  S => qcm(S, {q:`Diviser par ${frp(2, 5, ',')} c’est multiplier par…`, opts:[fr(5, 2), fr(2, 5), '5'],
    oui:`Diviser par une fraction : multiplier par son inverse. <span class="nw">${fr(3, 4)} ÷ ${fr(2, 5)} = ${fr(3, 4)} × ${fr(5, 2)} = ${frp(15, 8, '.')}</span>`}),
  /* 7. Avec des nombres à virgule. */
  async S => { await qcm(S, {ico:'🎀', q:'Un ruban de 3 m. Tu coupes des morceaux de 0,5 m. Combien de morceaux ?', opts:['6', '1,5', '3,5'],
      apres:() => { marques(S, {max:3, n:2, pts:[]}); for(let i = 0; i < 6; i++) S.svg.append(s('rect', {x:32 + i*280/6, y:120, width:280/6 - 4, height:34, rx:6, class:'ruban'}), tx(30 + (i + .5)*280/6, 144, i + 1, 'numero', 18)); },
      oui:'3 ÷ 0,5 = 6. Diviser par 0,5, c’est multiplier par 2. Diviser par un nombre plus petit que 1 : le résultat est plus grand.'});
    S.vide(); await qcm(S, {q:'5 ÷ 0,1 =', opts:['50', '0,5', '5,1'], oui:'Combien de dixièmes dans 5 ? 10 dans chaque unité : 50.'}); },
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🥤', q:'Une bouteille de 1,5 L. Des verres de 0,25 L. Combien de verres ?', opts:['6', '4', '3'], oui:'Un quart de litre par verre : 4 verres par litre. 1,5 L : 6 verres.'});
    S.vide(); await qcm(S, {ico:'🍬', q:`${fr(1, 2)} kg de bonbons, en sachets de ${fr(1, 8)} kg. Combien de sachets ?`, opts:['4', '16', '2'], oui:`Un demi, c’est 4 huitièmes. <span class="nw">${fr(1, 2)} ÷ ${fr(1, 8)} = 4.</span>`}); }
];
const DDI = [
  S => { const [n, b] = pick([[3, 4], [2, 5], [4, 3], [5, 2]]); return qcm(S, {q:`${n} ÷ ${fr(1, b)} =`, opts:[String(n*b), fr(n, b), fr(1, n*b)]}); },
  S => { const [a, b, o] = pick([[2, 3, [fr(3, 2), fr(1, 3), fr(2, 6)]], [3, 5, [fr(5, 3), fr(1, 5), fr(3, 10)]], [1, 4, ['4', fr(1, 8), fr(4, 4)]], [5, 2, [fr(2, 5), fr(1, 2), fr(5, 4)]]]); return qcm(S, {q:`L’inverse de ${frp(a, b, ',')} c’est…`, opts:o}); },
  S => { const [a, b, d, r] = pick([[1, 2, 4, 2], [3, 4, 8, 6], [2, 3, 6, 4], [1, 2, 6, 3]]); return qcm(S, {q:`Combien de ${PL(d)} dans ${fr(a, b)} ?`, opts:[String(r), String(d), String(d*b)]}); },
  S => { const [a, b] = pick([[2, 5], [3, 4], [1, 3], [5, 6]]); return qcm(S, {q:`Diviser par ${frp(a, b, ',')} c’est multiplier par…`, opts:[a === 1 ? String(b) : fr(b, a), fr(a, b), a === 1 ? fr(1, 2*b) : String(b)]}); },
  S => { const q = pick([{q:'4 ÷ 0,5 =', o:['8', '2', '4,5']}, {q:'2 ÷ 0,1 =', o:['20', '0,2', '2,1']}, {q:'Une bouteille de 2 L. Des verres de 0,25 L. Combien de verres ?', o:['8', '4', '6']}, {q:'Un ruban de 6 m, en morceaux de 0,5 m. Combien de morceaux ?', o:['12', '3', '6,5']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'diviser', t:'Diviser', d:'Combien de demis dans 3 ?', scenes:CDI, defi:DDI, seuil:4,
  sait:['Diviser, c’est demander : « combien de fois ça rentre ? »', `3 ÷ ${fr(1, 2)} = 6 : il y a 6 demis dans 3.`, `L’inverse de ${fr(2, 3)}, c’est ${fr(3, 2)} : on retourne la fraction.`, 'Diviser par une fraction : multiplier par son inverse.', 'Diviser par un nombre plus petit que 1 : le résultat est plus grand.'],
  vie:'Dans ta vie : combien de verres dans une bouteille, combien de parts, combien de morceaux dans un ruban.'});
VIE.push({ico:'🥤', q:'Une bouteille de 1 L. Des verres de 0,25 L. Combien de verres ?', opts:['4', '25', '2'], dit:'Un quart de litre par verre : 4 verres dans 1 L.'},
  {ico:'🍕', q:`2 pizzas. Chacun en mange ${frp(1, 4, '.')} Pour combien de personnes ?`, opts:['8', '2', '4'], dit:'4 quarts par pizza. 2 pizzas : 8 quarts.'});
