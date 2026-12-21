/* ═════════ MULTIPLIER ═════════
   Le fil : « fois » veut dire « de ». Un tiers de un demi : on recoupe la moitié en 3. Le rectangle montre haut × haut et bas × bas.
   L'erreur visée : « multiplier, ça agrandit toujours ». */
/* le rectangle : b colonnes dont a en orange ; d rangées dont c prises. Les cases prises deux fois : c'est le produit.
   o.libre : il choisit le nombre de rangées (compteur) et touche les rangées. */
function rectFrac(S, o){ const {a, b} = o, X = 56, Y = 62, W = 234, H = 190, g = s('g', {class:'rectf'}); let d = o.d || 1, pris = new Set(Array.from({length:o.c || 0}, (_, i) => i)), libre = !!o.libre, cp = null; S.svg.append(g);
  const maj = () => { g.textContent = ''; const cw = W/b, rh = H/d;
    for(let r = 0; r < d; r++) for(let q = 0; q < b; q++){ const A1 = q < a, B1 = pris.has(r), c = s('rect', {x:X + q*cw, y:Y + r*rh, width:cw, height:rh, class:'rc' + (A1 && B1 ? ' deux' : A1 ? ' ca' : B1 ? ' cb' : '')}); if(libre) c.addEventListener('click', () => { if(!libre) return; pris.has(r) ? pris.delete(r) : pris.add(r); maj(); }); g.append(c); }
    g.append(s('rect', {x:X, y:Y, width:W, height:H, rx:3, class:'rcadre'}), fsvg(X + W*a/b/2, Y - 32, a, b, 17), s('path', {d:`M${X + 2},${Y - 6} h${W*a/b - 4}`, class:'racc h'}));
    if(d > 1 || pris.size) g.append(fsvg(X - 28, Y + H*pris.size/d/2 - 4, pris.size, d, 17), s('path', {d:`M${X - 6},${Y + 2} v${Math.max(0, H*pris.size/d - 4)}`, class:'racc b'}));
    if(o.lire) S.vif(o.lire(pris.size, d)); };
  if(libre){ S.svg.classList.add('touche', 'stable'); cp = S.compteur({min:1, max:6, val:1, mot:'rangées', on:v => { d = v; pris = new Set(); maj(); }}); } else maj();
  const A = {c:() => pris.size, d:() => d, pose(D, C){ cp.set(D); pris = new Set(Array.from({length:C}, (_, i) => i)); maj(); }, ok:() => d === o.but[1] && pris.size === o.but[0], gagne(){ A.pose(o.but[1], o.but[0]); }, rate(){ A.pose(o.but[1], o.but[0] > 1 ? o.but[0] - 1 : 2); }, hasard(){ const D = 1 + Math.floor(Math.random()*6); A.pose(D, Math.floor(Math.random()*(D + 1))); }, fige(){ libre = false; if(cp) cp.bloque(true); }};
  if(libre) S.at = A; return A; }
const CMU = [
  /* 1. Le pari : multiplier peut rendre plus petit. */
  S => qcm(S, {ico:'🍬', q:'Des bonbons à 20 € le kilo. Tu en prends 0,5 kg. Tu paies…', opts:['10 €', '100 €', '20,50 €'],
    apres:() => S.svg.append(tx(170, 80, '0,5 kg : un demi-kilo', 'etiq', 19), tx(170, 128, 'la moitié du prix', 'etiq', 19), tx(170, 216, '20 × 0,5 = 10', 'etiq', 36)),
    oui:'Un demi-kilo : la moitié du prix. Multiplier par un nombre plus petit que 1 : le résultat est plus petit.'}),
  /* 2. Un entier fois une fraction : on répète la même part. */
  sc([p('n', 'Nombre de jours', 2, 5, 3), p('b', 'Bas', 3, 6, 5), p('a', 'Haut', 1, v => v.b - 1, 2)], (S, v) => { const {n, a, b} = v;
    return qcm(S, {ico:'🥤', q:`Tu bois ${fr(a, b)} de litre par jour. En ${n} jours, combien de litres ?`, opts:[fr(n*a, b), fr(n*a, n*b), fr(a, n*b)],
      apres:() => { for(let i = 0; i < n; i++){ const F = barre({x:20, y:24 + i*50, w:240, h:36, n:b}); F.parts.forEach((q, j) => prendre(q, j < a)); S.svg.append(F.g, fsvg(300, 38 + i*50, a, b, 15)); } },
      oui:`${n} fois ${a} ${PL(b)} : ${n*a} ${PL(b)}. On multiplie le haut. Le bas ne change pas : ce sont toujours des ${PL(b)}.`}); }),
  /* 3. « De » veut dire « fois » : une part d'une part. */
  S => qcm(S, {ico:'🍫', q:`Il reste ${fr(1, 2)} tablette. Tu en manges ${frp(1, 3, '.')} C’est quelle part de la tablette entière ?`, opts:[fr(1, 6), fr(1, 5), fr(2, 5)],
    apres:() => rectFrac(S, {a:1, b:2, c:1, d:3}),
    oui:`La moitié, recoupée en 3 : chaque morceau est ${fr(1, 6)} de la tablette. « De » veut dire « fois » : <span class="nw">${fr(1, 3)} × ${fr(1, 2)} = ${frp(1, 6, '.')}</span>`}),
  /* 4. Le geste : il colorie une part d'une part. */
  sc([pList('q', 'Le calcul', ['2/3 de 3/4', '1/2 de 3/5', '3/4 de 1/2', '2/5 de 2/3'])], async (S, v) => { const [[c, d], [a, b]] = v.q.split(' de ').map(lisF);
    const A = rectFrac(S, {a, b, libre:true, but:[c, d]});
    await essaie(S, A, {but:`Colorie ${fr(c, d)} de ${frp(a, b, '.')}`, nomme:() => A.c() ? `Là, tu as pris ${fr(A.c(), A.d())} de la partie orange.` : 'Coupe en rangées avec + et −. Puis touche les rangées que tu prends.', indice:`${fr(c, d)} : coupe en ${plu(d, 'rangée')}, puis touche ${plu(c, 'rangée')}.`});
    S.note(`${c*a} cases foncées sur ${d*b} : <span class="nw">${fr(c, d)} × ${fr(a, b)} = ${frp(c*a, d*b, '.')}</span> Haut fois haut : ${c} × ${a}. Bas fois bas : ${d} × ${b}.`); await S.suite(); }),
  /* 5. La règle, sans geste. */
  S => qcm(S, {q:`${fr(2, 3)} × ${fr(4, 5)} =`, opts:[fr(8, 15), fr(6, 8), fr(8, 8)], apres:() => rectFrac(S, {a:4, b:5, c:2, d:3}),
    oui:'Haut fois haut : 2 × 4 = 8. Bas fois bas : 3 × 5 = 15. Pour multiplier, pas besoin de la même coupe.'}),
  /* 6. Avec des nombres à virgule. */
  async S => { await qcm(S, {q:'0,5 × 0,5 =', opts:['0,25', '2,5', '1'], apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, quart:true, n:25}).g), oui:'La moitié de la moitié : un quart. 0,25. Deux nombres plus petits que 1 : le résultat est encore plus petit.'});
    S.vide(); await qcm(S, {q:'0,1 × 0,1 =', opts:['0,01', '0,1', '1'], apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, n:1}).g), oui:'Un dixième de un dixième : une seule case sur 100. 0,01.'}); },
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'🏷️', q:'Soldes : −50 %. Puis encore −50 % sur le prix soldé. Tu paies…', opts:['Un quart du prix', 'Rien du tout', 'La moitié du prix'], oui:`La moitié de la moitié : <span class="nw">${fr(1, 2)} × ${fr(1, 2)} = ${frp(1, 4, '.')}</span> Ce n’est pas gratuit !`});
    S.vide(); await qcm(S, {ico:'🥛', q:`Recette pour 4 : ${fr(3, 4)} L de lait. Vous êtes 2. Il faut…`, opts:[fr(3, 8) + ' L', fr(3, 2) + ' L', fr(1, 4) + ' L'], oui:`La moitié de ${fr(3, 4)} : <span class="nw">${fr(1, 2)} × ${fr(3, 4)} = ${frp(3, 8, '.')}</span>`}); }
];
const DMU = [
  S => { const [n, a, b] = pick([[3, 2, 7], [4, 2, 9], [2, 3, 5], [5, 1, 6]]); return qcm(S, {q:`${n} × ${fr(a, b)} =`, opts:[fr(n*a, b), fr(n*a, n*b), fr(a, n*b)]}); },
  S => { const [d, b] = pick([[2, 4], [3, 2], [2, 5], [4, 3]]); return qcm(S, {q:`${fr(1, d)} de ${frp(1, b, ',')} c’est…`, opts:[fr(1, b*d), fr(1, b + d), fr(2, b + d)]}); },
  S => { const [c, d, a, b] = pick([[2, 3, 1, 2], [1, 2, 3, 4], [3, 4, 1, 3], [1, 3, 2, 5]]); return uneFois(S, rectFrac(S, {a, b, libre:true, but:[c, d]}), `Colorie ${fr(c, d)} de ${frp(a, b, '.')}`); },
  S => { const [a, b, c, d] = pick([[2, 3, 4, 5], [3, 4, 1, 2], [2, 5, 3, 7], [1, 3, 5, 6]]); return qcm(S, {q:`${fr(a, b)} × ${fr(c, d)} =`, opts:[fr(a*c, b*d), fr(a + c, b + d), fr(a*c, b + d)]}); },
  S => { const q = pick([{q:'0,2 × 0,3 =', o:['0,06', '0,6', '0,5']}, {q:'0,5 × 0,4 =', o:['0,2', '2', '0,9']}, {q:'8 × 0,5 =', o:['4', '40', '8,5']}, {q:'Soldes : −50 %, puis encore −50 %. Tu paies…', o:['Un quart du prix', 'Rien du tout', 'La moitié du prix']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'multiplier', t:'Multiplier', d:'La moitié d’un tiers · 20 × 0,5', scenes:CMU, defi:DMU, seuil:4,
  sait:[`3 × ${fr(2, 5)} = ${fr(6, 5)} : on multiplie le haut, le bas ne change pas.`, `« De » veut dire « fois » : ${fr(1, 3)} de ${fr(1, 2)} = ${fr(1, 3)} × ${fr(1, 2)} = ${fr(1, 6)}`, 'Deux fractions : haut fois haut, bas fois bas.', 'Multiplier par un nombre plus petit que 1 : le résultat est plus petit.'],
  vie:'Dans ta vie : un demi-kilo à 20 € le kilo, une recette pour deux fois moins de monde, deux réductions de suite.'});
VIE.push({ico:'🍬', q:'Des bonbons à 12 € le kilo. Tu en prends 0,5 kg. Tu paies…', opts:['6 €', '60 €', '12,50 €'], dit:'Un demi-kilo : la moitié de 12 €.'},
  {ico:'🍫', q:'Tu as une demi-tablette. Tu en donnes la moitié. Quelle part de la tablette entière ?', opts:[fr(1, 4), fr(2, 4), '1'], dit:'La moitié de la moitié : un quart.'});
