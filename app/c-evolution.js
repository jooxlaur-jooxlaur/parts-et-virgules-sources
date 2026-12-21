/* ═════════ ÇA MONTE, ÇA BAISSE : LES POURCENTAGES QUI CHANGENT UN PRIX ═════════
   Le fil : le prix de départ, c'est 100 %. Augmenter de 20 %, c'est en avoir 120 % : × 1,2. Baisser de 20 % : il en reste 80 %, × 0,8.
   Les erreurs visées : « + 10 % = + 10 € » ; « + 50 % puis − 50 %, on revient au départ » ; calculer sur le mauvais prix. */
/* le prix comme une tablette : 100 % en orange, la hausse en violet (ou la baisse en blanc). N = le prix de départ, en euros. */
function evo(S, pct, N){ const g = Math.abs(pct) % 10 ? 25 : 10, U = 100/g, k = Math.abs(pct)/g, haut = pct > 0, n = haut ? U + k : U, F = barre({x:20, y:112, w:300, h:64, n}); S.svg.append(F.g);
  F.parts.forEach((part, i) => { prendre(part, haut || i < U - k); if(haut && i >= U) part.classList.add('ajout'); });
  const xm = 20 + 300*(haut ? U : U - k)/n, eur = x => nbT(String(Math.round(x*100)/100).replace('.', ',')) + ' €', mot = (haut ? '+ ' : '− ') + Math.abs(pct) + ' %';
  S.svg.append(tx((20 + xm)/2, 98, haut ? '100 %' : (100 + pct) + ' %', 'etiq', 18), tx(Math.min(300, (xm + 320)/2), 98, mot, 'etiq ' + (haut ? 'fc' : 'doux'), 18));
  if(N) S.svg.append(tx((20 + xm)/2, 208, eur(haut ? N : N*(100 + pct)/100), 'etiq', 18), tx(Math.min(300, (xm + 320)/2), 208, (haut ? '+ ' : '− ') + eur(N*Math.abs(pct)/100), 'etiq ' + (haut ? 'fc' : 'doux'), 18));
  return F; }
const fleches = (S, L) => L.forEach((t, i) => S.svg.append(tx(170, 70 + i*52, t, i % 2 ? 'etiq doux' : 'etiq', i % 2 ? 19 : 28)));
/* Une chaîne : des nombres reliés par des flèches. ops = au-dessus des flèches, sous = en dessous. o = {y, inv (flèches vers la gauche), z} */
const maillons = (S, vals, ops, sous, o) => { o = o || {}; const y = o.y || 150, n = vals.length, pasX = n > 2 ? 116 : 150, z = o.z || 22, g = s('g', {class:'chaine'});
  vals.forEach((v, i) => { const x = 170 + (i - (n - 1)/2)*pasX; g.append(tx(x, y + z*.36, v, 'etiq', z));
    if(i < n - 1){ const xm = x + pasX/2, x1 = xm - 13, x2 = xm + 11, d = o.inv ? -1 : 1, xa = o.inv ? x1 : x2;
      g.append(s('line', {x1, y1:y, x2, y2:y, class:'axe'}), s('path', {d:`M${xa + 4*d},${y} l${-10*d},-6 l0,12Z`, class:'marque'}), tx(xm, y - 18, ops[i], 'etiq fc', 16));
      if(sous && sous[i]) g.append(tx(xm, y + 32, sous[i], 'etiq doux', 14)); } });
  S.svg.append(g); return g; };
const CEV = [
  /* 1. Le pari : + 10 %, ce n'est pas + 10 €. */
  S => qcm(S, {ico:'👖', q:'Un jean coûte 40 €. Son prix augmente de 10 %. Nouveau prix :', opts:['44 €', '50 €', '40,10 €'],
    apres:() => evo(S, 10, 40),
    oui:'10 % de 40 € : un dixième, 4 €. On les ajoute : 44 €. « + 10 % » ne veut pas dire « + 10 € ».'}),
  /* 2. D'un seul coup : 100 % + 10 % = 110 %. */
  S => qcm(S, {q:'Augmenter de 10 %, c’est multiplier par…', opts:['1,1', '0,1', '10'],
    apres:() => evo(S, 10),
    oui:'On garde tout le prix (100 %) et on ajoute 10 % : 110 %. Et 110 % = 1,10. Donc 40 × 1,1 = 44. Un seul calcul.'}),
  /* 3. La baisse : ce qui reste. */
  S => qcm(S, {ico:'🎧', q:'Un casque à 60 €. Soldes : − 20 %. Nouveau prix :', opts:['48 €', '40 €', '58 €'],
    apres:() => evo(S, -20, 60),
    oui:'20 % de 60 € : 12 €. 60 − 12 = 48 €. D’un seul coup : il reste 80 % du prix, donc 60 × 0,8 = 48.'}),
  /* 4. Le bon multiplicateur. */
  S => tours(S, [{q:'Baisser de 25 %, c’est multiplier par…', o:['0,75', '0,25', '1,25'], p:-25, oui:'On enlève 25 % : il reste 75 %. 75 % = 0,75.'},
    {q:'Augmenter de 50 %, c’est multiplier par…', o:['1,5', '0,5', '50'], p:50, oui:'100 % + 50 % = 150 % = 1,5. Le prix et encore sa moitié.'}],
    t => qcm(S, {q:t.q, opts:t.o, apres:() => evo(S, t.p), oui:t.oui})),
  /* 5. Le piège : monter puis descendre du même pourcentage. */
  S => qcm(S, {q:'Un prix de 100 € monte de 50 %. Puis il baisse de 50 %. Il vaut…', opts:['75 €', '100 €', '50 €'],
    apres:() => maillons(S, ['100 €', '150 €', '75 €'], ['+ 50 %', '− 50 %'], ['+ 50 €', '− 75 €']),
    oui:'+ 50 % : 150 €. Puis − 50 % de 150 € : on enlève 75 €, pas 50 €. La baisse se calcule sur le nouveau prix, qui est plus gros.'}),
  /* 6. Retrouver le pourcentage. */
  S => qcm(S, {ico:'📱', q:'Un forfait passe de 50 € à 60 €. Il a augmenté de…', opts:['20 %', '10 %', '60 %'],
    apres:() => evo(S, 20, 50),
    oui:'La hausse : 10 €. On la compare au prix de départ : 10 ÷ 50 = 0,2. Donc 20 %. Toujours le prix de départ en bas.'}),
  /* 7. Retrouver le prix d'avant. */
  S => qcm(S, {ico:'🧥', q:'Après − 25 %, un pull coûte 60 €. Avant, il coûtait…', opts:['80 €', '75 €', '85 €'],
    apres:() => evo(S, -25, 80),
    oui:'60 €, c’est 75 % du prix. Trois quarts font 60 € : un quart, 20 €. Le prix entier : 80 €. (75 €, ce serait + 25 % de 60 € : mauvais départ.)'}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🏠', q:'Un loyer de 500 €. Il augmente de 2 %. Nouveau loyer :', opts:['510 €', '502 €', '600 €'], oui:'1 % de 500 € : 5 €. 2 % : 10 €. Nouveau loyer : 510 €.'});
    S.vide(); await qcm(S, {ico:'🏷️', q:'« − 30 %, puis − 10 % en plus à la caisse. » Sur 100 €, tu paies…', opts:['63 €', '60 €', '70 €'],
      apres:() => maillons(S, ['100 €', '70 €', '63 €'], ['− 30 %', '− 10 %'], ['− 30 €', '− 7 €']), oui:'− 30 % : 70 €. Puis − 10 % de 70 € : 7 €. Tu paies 63 €. Deux baisses ne s’additionnent pas : ce n’est pas − 40 %.'}); }
];
const DEV = [
  S => { const [N, p] = pick([[40, 10], [50, 20], [80, 25], [200, 5]]); return qcm(S, {q:`${N} €, + ${p} %. Nouveau prix :`, opts:[`${N + N*p/100} €`, `${N + p} €`, `${N*p/100} €`]}); },
  S => { const [N, p] = pick([[60, 20], [80, 25], [30, 10], [150, 20]]); return qcm(S, {q:`${N} €, − ${p} %. Nouveau prix :`, opts:[`${N - N*p/100} €`, `${N - p} €`, `${N*p/100} €`]}); },
  S => { const q = pick([{q:'Augmenter de 30 %, c’est multiplier par', o:['1,3', '0,3', '30']}, {q:'Baisser de 30 %, c’est multiplier par', o:['0,7', '0,3', '1,3']}, {q:'Multiplier par 1,05, c’est', o:['augmenter de 5 %', 'augmenter de 105 %', 'baisser de 5 %']}, {q:'Multiplier par 0,9, c’est', o:['baisser de 10 %', 'baisser de 90 %', 'augmenter de 9 %']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'De 20 € à 25 €. La hausse :', o:['25 %', '5 %', '20 %']}, {q:'De 80 € à 60 €. La baisse :', o:['25 %', '20 %', '75 %']}, {q:'De 10 € à 15 €. La hausse :', o:['50 %', '5 %', '15 %']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'100 €, + 10 %, puis − 10 %. Le prix final :', o:['99 €', '100 €', '90 €']}, {q:'Après − 50 %, un jeu coûte 30 €. Avant :', o:['60 €', '45 €', '80 €']}, {q:'Après + 100 %, un prix vaut 40 €. Avant :', o:['20 €', '0 €', '80 €']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'evolution', t:'Ça monte, ça baisse', d:'+ 20 % · − 30 % · le prix d’avant', scenes:CEV, defi:DEV, seuil:4,
  sait:['+ 10 % : on ajoute un dixième du prix. Pas 10 €.', 'D’un seul coup : + 20 %, c’est × 1,2. − 20 %, c’est × 0,8.', 'Le pourcentage se calcule toujours sur le prix de départ.', '+ 50 % puis − 50 % : on ne revient pas au départ.', 'Retrouver le prix d’avant : repartir de ce qui reste (75 %, 80 %…).'],
  vie:'Dans ta vie : les soldes, un loyer qui monte, un forfait, les prix qui grimpent.'});
VIE.push({ico:'🛍️', q:'Des baskets à 80 €. Soldes : − 25 %. Tu paies…', opts:['60 €', '55 €', '20 €'], dit:'Un quart de 80 € : 20 €. 80 − 20 = 60 €.'},
  {ico:'📈', q:'Ton argent de poche passe de 20 € à 22 €. Il a augmenté de…', opts:['10 %', '2 %', '22 %'], dit:'+ 2 € sur 20 € : un dixième. 10 %.'},
  {ico:'🏷️', q:'Un prix monte de 10 %, puis baisse de 10 %. À la fin, il est…', opts:['un peu plus bas qu’au départ', 'pareil qu’au départ', 'un peu plus haut'], dit:'100 € → 110 € → 99 €. La baisse porte sur un prix plus gros.'});
