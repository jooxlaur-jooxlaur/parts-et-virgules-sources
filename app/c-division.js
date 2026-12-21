/* ═════════ PARTAGER : UNE FRACTION EST UNE DIVISION ═════════
   Le fil : 3 ÷ 4, 3/4 et 0,75 sont trois écritures du même nombre. Pour passer à la virgule : fabriquer un bas de 10 ou de 100. */
const enw = (a, b, t) => `<span class="nw">${fr(a, b)} = ${t}</span>`;        // une égalité qui ne se coupe pas en fin de ligne
const CDV = [
  /* 1. Le pari : 3 € pour 4. Moins d'euros que d'amis : chacun a moins de 1 €. */
  S => qcm(S, {ico:'🪙', q:'3 € partagés entre 4 amis. Chacun reçoit…', opts:['0,75 €', '1,33 €', '0,34 €'],
    apres:() => { S.svg.append(tx(170, 50, '3 € = 300 centimes', 'etiq doux', 17)); [[90, 100], [250, 100], [90, 200], [250, 200]].forEach(([x, y]) => pieces(S, [50, 20, 5], x, y, '0,75 €', 120)); },
    oui:'300 centimes en 4 : 75 centimes chacun. 3 ÷ 4 = 0,75. Moins de 1 € : il y a moins d’euros que d’amis.'}),
  /* 2. Le trait de fraction veut dire « divisé par ». */
  S => qcm(S, {avant:() => { [60, 170, 280].forEach(cx => { const P = pizza({cx, cy:120, r:50, n:4}); prendre(P.parts[0]); S.svg.append(P.g); }); S.svg.append(tx(170, 220, '3 pizzas pour 4 : un quart de chaque', 'etiq doux', 16)); }, garde:true,
    q:`3 pizzas pour 4 amis : chacun a ${fr(3, 4)} de pizza. Donc ${frp(3, 4, ',')} c’est aussi…`, opts:['3 ÷ 4', '4 ÷ 3', '3 × 4'],
    oui:`Le trait de fraction veut dire « divisé par ». ${fr(3, 4)} = 3 ÷ 4 = 0,75. Trois écritures, un seul nombre.`}),
  /* 3. Le geste : fabriquer des dixièmes pour écrire avec une virgule. */
  sc([pList('f', 'La fraction', ['3/5', '1/5', '2/5', '4/5', '1/2'])], async (S, v) => { const [a, b] = v.f.split('/').map(Number), k = 10/b; $('vif').className = 'gros';
    const A = recoupe(S, a, b, {but:k, max:5, lire:m => fr(a*m, b*m)});
    await essaie(S, A, {but:`${fr(a, b)} avec une virgule ? Fabrique des dixièmes.`, nomme:() => `Là, ce sont des ${PL(b*A.k())}. Il faut des dixièmes.`, indice:`${b} parts, et il en faut 10 : chaque part en ${k} morceaux.`});
    S.note(`<span class="nw">${fr(a, b)} = ${fr(a*k, 10)} = 0,${a*k}.</span> Pour écrire avec une virgule : on fabrique un bas de 10, de 100 ou de 1000.`); await S.suite(); }),
  /* 4. Quand 10 ne marche pas : on prend 100. */
  sc([p('a', 'Nombre de quarts', 1, 3, 3)], (S, v) => { const a = v.a, bon = dec(25*a, 100);
    return qcm(S, {q:`${fr(a, 4)} avec une virgule, c’est…`, opts:[bon, `0,${a}4`, `${a},4`],
      apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, quart:true, n:25*a}).g, tx(170, 272, `${plu(a, 'quart')} : ${25*a} cases sur 100`, 'etiq', 17)),
      oui:`10 ne se partage pas en 4. Mais 100, oui : 25 cases par quart. <span class="nw">${fr(a, 4)} = ${fr(25*a, 100)} = ${bon}.</span>`}); }),
  /* 5. Le piège : 1/5 n'est pas 0,5. */
  S => qcm(S, {q:`${fr(1, 5)} avec une virgule, c’est…`, opts:['0,2', '0,5', '1,5'], apres:() => { const F = B1(S, 2, 10); grosTraits(S, F, 5); S.svg.append(tx(170, 80, '1 cinquième = 2 dixièmes', 'etiq', 18)); },
    oui:`Un cinquième : 2 dixièmes. 0,2. Le piège : 0,5, c’est un demi. À connaître : ${enw(1, 2, '0,5')} · ${enw(1, 4, '0,25')} · ${enw(1, 5, '0,2')} · ${enw(1, 10, '0,1')}`}),
  /* 6. Quand ça ne s'arrête jamais : 1/3. */
  S => qcm(S, {ico:'🪙', q:'1 € partagé entre 3 amis. Chacun reçoit…', opts:['33 centimes, et il reste 1 centime', '30 centimes, pile', '35 centimes, pile'],
    apres:() => { [60, 170, 280].forEach(x => pieces(S, [20, 10, 2, 1], x, 90, '0,33 €', 100)); S.svg.append(piece(170, 210, 1, 1.5), tx(170, 258, 'il reste 1 centime', 'etiq doux', 16)); },
    oui:`1 ÷ 3 = 0,333… Les 3 ne s’arrêtent jamais. ${fr(1, 3)} est le nom exact. 0,33 est une valeur approchée.`}),
  /* 7. Dans l'autre sens : de la virgule à la fraction. */
  sc([pList('x', 'Le nombre', ['0,6', '0,4', '0,8', '0,5', '0,2'])], (S, v) => { const n = +v.x.slice(2), g = pgcd(n, 10), a = n/g, b = 10/g;
    return qcm(S, {q:`${v.x} en fraction, la plus simple possible :`, opts:[fr(a, b), fr(n, 100), fr(1, n)], apres:() => { const F = B1(S, n, 10); grosTraits(S, F, b); },
      oui:`${v.x}, c’est ${plu(n, 'dixième')} : ${frp(n, 10, '.')} On recolle les parts ${g} par ${g} : ${frp(a, b, '.')}`}); }),
  /* 8. Dans sa vie : une note est une fraction. */
  async S => { await qcm(S, {ico:'📝', q:'Tu as 15 sur 20 au contrôle. En pourcentage :', opts:['75 %', '15 %', '35 %'], oui:`Une note, c’est une fraction : ${frp(15, 20, '.')} 15 ÷ 20 = 0,75. Donc 75 %.`});
    S.vide(); await qcm(S, {ico:'🍕', q:'2 pizzas pour 3 amis. Quelle part de pizza pour chacun ?', opts:[fr(2, 3), fr(3, 2), '0,23'], oui:`2 ÷ 3 : ${frp(2, 3, '.')} Sur la calculatrice : 0,666…`}); }
];
const DDV = [
  S => { const [a, b] = pick([[2, 5], [3, 8], [5, 6], [4, 7], [3, 10]]); return qcm(S, {q:`${a} ÷ ${b}, c’est…`, opts:[fr(a, b), fr(b, a), `${a},${b}`]}); },
  S => { const [a, b, bon, f1, f2] = pick([[1, 2, '0,5', '1,2', '0,2'], [1, 4, '0,25', '1,4', '0,4'], [3, 4, '0,75', '3,4', '0,34'], [1, 5, '0,2', '0,5', '1,5'], [2, 5, '0,4', '2,5', '0,25'], [3, 5, '0,6', '3,5', '0,35'], [1, 10, '0,1', '1,10', '0,01']]); return qcm(S, {q:`${fr(a, b)} avec une virgule, c’est…`, opts:[bon, f1, f2]}); },
  S => { const [a, b] = pick([[1, 5], [2, 5], [4, 5], [1, 2], [3, 5]]); $('vif').className = 'gros'; return uneFois(S, recoupe(S, a, b, {but:10/b, max:5, lire:m => fr(a*m, b*m)}), `Fabrique des dixièmes pour écrire ${fr(a, b)} avec une virgule.`); },
  S => { const [x, a, b, f1, f2] = pick([['0,5', 1, 2, [5, 100], [1, 5]], ['0,25', 1, 4, [25, 10], [2, 5]], ['0,2', 1, 5, [1, 2], [2, 100]], ['0,75', 3, 4, [7, 5], [75, 10]], ['0,4', 2, 5, [1, 4], [4, 100]]]); return qcm(S, {q:`${x} en fraction, c’est…`, opts:[fr(a, b), fr(f1[0], f1[1]), fr(f2[0], f2[1])]}); },
  S => { const q = pick([{q:'2 ÷ 3 =', o:['0,666…', '6,666…', '0,23']}, {q:'1 ÷ 3 =', o:['0,333…', '3,333…', '0,13']}, {q:'6 € partagés entre 8. Chacun reçoit…', o:['0,75 €', '1,33 €', '0,68 €']}, {q:'Tu as 12 sur 20. En pourcentage :', o:['60 %', '12 %', '32 %']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'division', t:'Partager', d:'3 ÷ 4 = trois quarts = 0,75', scenes:CDV, defi:DDV, seuil:4,
  sait:[`Le trait de fraction veut dire « divisé par » : ${fr(3, 4)} = 3 ÷ 4.`, `Pour écrire avec une virgule : fabriquer un bas de 10 ou de 100. ${fr(3, 5)} = ${fr(6, 10)} = 0,6`, `${enw(1, 2, '0,5')} · ${enw(1, 4, '0,25')} · ${enw(1, 5, '0,2')} · ${enw(1, 10, '0,1')}`, `${fr(1, 3)} = 0,333… : ça ne s’arrête jamais. 0,33 est une valeur approchée.`],
  vie:'Dans ta vie : partager une addition, une note sur 20, la touche ÷ de la calculatrice.'});
VIE.push({ico:'📝', q:'16 sur 20 au contrôle. En pourcentage :', opts:['80 %', '16 %', '36 %'], dit:'16 ÷ 20 = 0,8. Donc 80 %.'},
  {ico:'🍫', q:'3 tablettes pour 4 amis. Quelle part de tablette pour chacun ?', opts:[fr(3, 4), fr(4, 3), fr(1, 4)], dit:'3 ÷ 4 : trois quarts de tablette.'});
