/* ═════════ DES ENTIERS ET UN RESTE : 7/2 = 3 + 1/2 ═════════
   Le fil : une fraction plus grande que 1 cache des unités entières. On les sort, il reste un morceau.
   Puis : entre deux fractions, il y en a toujours une autre (on recoupe).
   Les erreurs visées : « 7/2, c'est 7,2 » ; « entre 1/2 et 3/4 il n'y a rien ». */
/* des tablettes empilées : a parts prises, chaque tablette coupée en b */
function pile(S, a, b, o){ o = o || {}; const n = Math.max(1, Math.ceil(a/b)), h = Math.min(50, (o.h || 196)/n - 12), g = s('g', {class:'pubq'}), Fs = [];
  for(let u = 0; u < n; u++){ const F = barre({x:40, y:(o.y || 34) + u*(h + 12), w:260, h, n:b}); F.parts.forEach((part, i) => prendre(part, u*b + i < a)); g.append(F.g); Fs.push(F); }
  g.__q = () => ({a, b}); S.svg.append(g); return Fs; }
const CMX = [
  /* 1. Le pari : 7 demis, ça fait combien de tablettes ? */
  S => qcm(S, {ico:'🍫', q:'7 demi-tablettes de chocolat. Ça fait…', opts:['3 tablettes et demie', '7 tablettes', '2 tablettes et 7 morceaux'],
    apres:() => pile(S, 7, 2),
    oui:`2 demis font 1 tablette entière. Dans 7 demis : 3 tablettes, et il reste 1 demi. ${fr(7, 2)} = 3 + ${frp(1, 2, '.')}`}),
  /* 2. Le geste : avancer de demi en demi. Les tablettes se remplissent au-dessus de la ligne. */
  sc([p('a', 'Combien de demis', 3, 7, 7)], async (S, v) => { const a = v.a, q = Math.floor(a/2); $('vif').className = 'gros';
    const A = ligne(S, {max:4, n:2, but:a, barre:true, lire:i => plu(i, 'demi')});
    await essaie(S, A, {but:`Avance jusqu’à ${fr(a, 2)}.`, nomme:() => `Là : ${plu(A.i(), 'demi')}. Il en faut ${a}.`, indice:`Compte les demis un par un, depuis 0. Il en faut ${a}.`});
    S.note(`${fr(a, 2)} = ${q} + ${frp(1, 2, ' :')} ${plu(q, 'tablette')} ${q > 1 ? 'entières' : 'entière'}, et un demi. Sur la ligne : entre ${q} et ${q + 1}.`); await S.suite(); },
    v => { if(v.a % 2 === 0) v.a++; }),
  /* 3. Dans l'autre sens : des entiers et un reste → une seule fraction. */
  S => qcm(S, {ico:'🍫', q:'2 tablettes entières et 3 quarts. En quarts, ça fait…', opts:[fr(11, 4), fr(5, 4), fr(23, 4)],
    apres:() => pile(S, 11, 4),
    oui:`1 tablette : 4 quarts. 2 tablettes : 8 quarts. Plus 3 quarts : 11 quarts. 2 + ${fr(3, 4)} = ${frp(11, 4, '.')}`}),
  /* 4. La méthode : combien de fois le bas dans le haut ? */
  S => qcm(S, {q:`${fr(17, 5)}, c’est…`, opts:[`3 + ${fr(2, 5)}`, '17,5', `5 + ${fr(2, 17)}`],
    apres:() => pile(S, 17, 5),
    oui:`Dans 17, combien de fois 5 ? 3 fois (ça fait 15). Il reste 2. Donc 3 entiers et 2 cinquièmes. Et pas 17,5 : le trait de fraction n’est pas une virgule.`}),
  /* 5. Encadrer : entre quels entiers ? */
  S => qcm(S, {q:`${fr(22, 7)} est entre…`, opts:['3 et 4', '2 et 3', '22 et 23'],
    apres:() => marques(S, {max:4, n:7, pts:[[22, '22/7']]}),
    oui:`3 × 7 = 21 et 4 × 7 = 28. 22 septièmes : juste après 3. ${fr(22, 7)} = 3 + ${frp(1, 7, '.')}`}),
  /* 6. Le pari : y a-t-il quelque chose entre deux fractions ? */
  S => qcm(S, {q:`Entre ${fr(1, 2)} et ${fr(3, 4)}, y a-t-il une autre fraction ?`, opts:['Oui, autant qu’on veut', 'Non, aucune', 'Une seule'],
    apres:() => marques(S, {max:1, n:8, pts:[[4, '4/8'], [5, '5/8'], [6, '6/8']]}),
    oui:`En huitièmes : ${fr(1, 2)} = ${fr(4, 8)} et ${fr(3, 4)} = ${frp(6, 8, '.')} Entre les deux : ${frp(5, 8, '.')} Recoupe encore : il y en a d’autres. Toujours.`}),
  /* 7. Le geste : en trouver une. */
  async S => { $('vif').className = 'gros'; const A = ligne(S, {max:1, n:8, but:5, lire:i => fr(i, 8)});
    await essaie(S, A, {but:`Place une fraction entre ${fr(1, 2)} et ${frp(3, 4, '.')}`, nomme:() => `Là, c’est ${frp(A.i(), 8, '.')} ${A.i() <= 4 ? 'Pas plus que un demi.' : 'Pas moins que trois quarts.'}`,
      indice:`${fr(1, 2)} = ${fr(4, 8)} et ${fr(3, 4)} = ${frp(6, 8, '.')} Entre 4 et 6 huitièmes…`});
    S.note(`${fr(5, 8)} est entre ${fr(4, 8)} et ${frp(6, 8, '.')} Pour trouver une fraction entre deux autres : la même coupe, plus fine.`); await S.suite(); },
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'⏰', q:'Tu attends 5 quarts d’heure. C’est…', opts:['1 heure et quart', '5 heures', '1 heure 5 minutes'], oui:`4 quarts d’heure font 1 heure. Il en reste 1 : un quart d’heure. ${fr(5, 4)} = 1 + ${frp(1, 4, '.')}`});
    S.vide(); await qcm(S, {ico:'🥛', q:'Une recette demande 3 demi-litres de lait. C’est…', opts:['1 litre et demi', '3 litres', '3,2 litres'], oui:`2 demi-litres font 1 litre. Il en reste 1. ${fr(3, 2)} L = 1 L + ${fr(1, 2)} L.`}); }
];
const DMX = [
  S => { const [a, b, q, r] = pick([[9, 2, 4, 1], [7, 3, 2, 1], [11, 4, 2, 3], [13, 5, 2, 3]]); return qcm(S, {q:`${fr(a, b)}, c’est…`, opts:[`${q} + ${fr(r, b)}`, `${a},${b}`, `${b} + ${fr(r, a)}`]}); },
  S => { const [q, r, b] = pick([[3, 1, 4], [2, 2, 3], [1, 3, 5], [2, 1, 2]]); return qcm(S, {q:`${q} + ${fr(r, b)}, en une seule fraction :`, opts:[fr(q*b + r, b), fr(q + r, b), fr(q*10 + r, b)]}); },
  S => { const a = pick([3, 5, 7]); return uneFois(S, ligne(S, {max:4, n:2, but:a}), `Place ${fr(a, 2)} sur la ligne.`); },
  S => { const [a, b, q] = pick([[17, 5, 3], [23, 4, 5], [10, 3, 3], [19, 6, 3]]); return qcm(S, {q:`${fr(a, b)} est entre…`, opts:[`${q} et ${q + 1}`, `${q - 1} et ${q}`, `${a} et ${a + 1}`]}); },
  S => { const q = pick([{q:`Une fraction entre ${fr(1, 4)} et ${fr(1, 2)} :`, o:[fr(3, 8), fr(5, 8), fr(1, 8)]}, {q:`Une fraction entre ${fr(1, 2)} et 1 :`, o:[fr(3, 4), fr(1, 4), fr(5, 4)]}, {q:`Une fraction entre ${fr(1, 3)} et ${fr(2, 3)} :`, o:[fr(1, 2), fr(1, 6), fr(5, 6)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'mixte', t:'Des entiers et un reste', d:'7 demis = 3 et demi · entre deux fractions', scenes:CMX, defi:DMX, seuil:4,
  sait:[`Plus grand que 1 : on sort les unités entières. ${fr(7, 2)} = 3 + ${fr(1, 2)}`, 'Combien de fois le bas dans le haut ? Le reste va en haut.', `Dans l’autre sens : 2 + ${fr(3, 4)} = ${fr(8, 4)} + ${fr(3, 4)} = ${fr(11, 4)}`, `${fr(7, 2)} n’est pas 7,2. Le trait de fraction n’est pas une virgule.`, 'Entre deux fractions, il y en a toujours une autre : on recoupe plus fin.'],
  vie:'Dans ta vie : cinq quarts d’heure, trois demi-litres, une pizza et demie.'});
VIE.push({ico:'⏰', q:'7 quarts d’heure de film. C’est…', opts:['1 h 45', '7 heures', '1 h 7 min'], dit:'4 quarts : 1 heure. Il reste 3 quarts d’heure : 45 minutes.'},
  {ico:'🍕', q:'9 parts de pizza. Chaque pizza a 4 parts. Il faut commander…', opts:['3 pizzas', '2 pizzas', '9 pizzas'], dit:'9 quarts : 2 pizzas entières et 1 part. Il en faut une 3e.'});
