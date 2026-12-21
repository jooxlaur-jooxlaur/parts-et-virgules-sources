/* ═════════ PROPORTIONS ═════════
   Le fil : « 2 fois plus de l'un, 2 fois plus de l'autre ». On passe par « pour 1 ».
   L'erreur visée : ajouter au lieu de multiplier (4 personnes → 200 g, donc 6 personnes → 202 g). */
/* un tableau à deux lignes : cols = [[haut, bas], …]. La dernière colonne est celle qu'on cherchait. */
function tabProp(S, noms, cols, o){ o = o || {}; const X = 112, W = 212, y = o.y || 96, cw = W/cols.length, g = s('g', {class:'tabp'}), f = x => String(x).replace('.', ',');
  noms.forEach((n, r) => g.append(s('rect', {x:14, y:y + r*56, width:X - 14, height:56, class:'tcn'}), tx(14 + (X - 14)/2, y + r*56 + 34, n, 'etiq', 14)));
  cols.forEach((c, i) => c.forEach((v, r) => g.append(s('rect', {x:X + i*cw, y:y + r*56, width:cw, height:56, class:'tcc' + (i === cols.length - 1 ? ' fin' : '')}), tx(X + (i + .5)*cw, y + r*56 + 36, f(v), 'etiq', 21))));
  if(o.titre) g.append(tx(170, y - 20, o.titre, 'etiq doux', 16)); S.svg.append(g); return g; }
const CPR = [
  /* 1. Le pari : ajouter ou multiplier ? */
  sc([p('n', 'Nombre de personnes', 6, 12, 6, {pas:2})], (S, v) => { const n = v.n;
    return qcm(S, {ico:'🥞', q:`Recette pour 4 personnes : 200 g de farine. Pour ${n} personnes ?`, opts:[`${50*n} g`, `${200 + n - 4} g`, `${n === 8 ? 600 : 400} g`],
      apres:() => tabProp(S, ['personnes', 'farine (g)'], [[4, 200], [1, 50], [n, 50*n]], {titre:'on passe par « pour 1 personne »'}),
      oui:`Pour 1 personne : 200 ÷ 4 = 50 g. Pour ${n} : ${n} × 50 = ${50*n} g. Ajouter ${n - 4} g ne marche pas : la pâte serait ratée.`}); }),
  /* 2. Le geste : le prix suit le poids. */
  sc([p('k', 'Prix du kilo (€)', 2, 4, 2), p('n', 'Nombre de kilos', 2, 6, 5)], async (S, v) => { const {k, n} = v; $('vif').className = 'gros';
    const A = ligne(S, {max:6, n:1, but:n, etiq:i => i + ' kg', lire:i => `${i} kg : ${k*i} €`});
    await essaie(S, A, {but:`Les pommes : ${k} € le kilo. Tu as ${k*n} €. Glisse : combien de kilos ?`, nomme:() => `${A.i()} kg, ça coûte ${k*A.i()} €. Tu as ${k*n} €.`, indice:`Chaque kilo en plus : ${k} € en plus.`});
    S.note(`${n} kg pour ${k*n} €. 2 fois plus de kilos : 2 fois plus cher. On dit : le prix est proportionnel au poids.`); await S.suite(); }),
  /* 3. Passer par l'unité. */
  sc([p('a', 'Kilos achetés', 2, 4, 3), p('u', 'Prix du kilo (€)', 2, 5, 2), p('b', 'Kilos voulus', 5, 9, 5)], (S, v) => { const {a, u, b} = v;
    return qcm(S, {ico:'🍊', q:`${a} kg d’oranges coûtent ${a*u} €. Combien coûtent ${b} kg ?`, opts:[`${b*u} €`, `${a*u + b - a} €`, `${b*a*u} €`],
      apres:() => tabProp(S, ['kilos', 'prix (€)'], [[a, a*u], [1, u], [b, b*u]], {titre:'d’abord le prix de 1 kg'}),
      oui:`D’abord 1 kg : ${a*u} ÷ ${a} = ${u} €. Puis ${b} kg : ${b} × ${u} = ${b*u} €.`}); }),
  /* 4. Tout n'est pas proportionnel. */
  S => qcm(S, {ico:'📏', q:'À 10 ans, Léa mesure 1,40 m. À 20 ans, elle mesurera…', opts:['On ne peut pas le calculer', '2,80 m', '1,50 m'],
    oui:'La taille ne double pas quand l’âge double. Tout n’est pas proportionnel. Il faut que « 2 fois plus » d’un côté donne « 2 fois plus » de l’autre.'}),
  /* 5. Un pourcentage : une proportion ramenée à 100. */
  S => qcm(S, {ico:'🚌', q:'18 élèves sur 30 viennent en bus. Ça fait…', opts:['60 %', '18 %', '48 %'],
    apres:() => tabProp(S, ['en bus', 'élèves'], [[18, 30], [6, 10], [60, 100]], {titre:'la même proportion, sur 100'}),
    oui:'18 sur 30, c’est comme 6 sur 10. Donc 60 sur 100 : 60 %. Un pourcentage, c’est une proportion ramenée à 100.'}),
  /* 6. L'échelle d'un plan. */
  S => qcm(S, {ico:'🗺️', q:'Sur un plan, 1 cm représente 2 m. La chambre mesure 2,5 cm sur le plan. En vrai…', opts:['5 m', '2,5 m', '4,5 m'],
    apres:() => tabProp(S, ['plan (cm)', 'en vrai (m)'], [[1, 2], [2, 4], [2.5, 5]], {titre:'tout est multiplié par 2'}),
    oui:'Toutes les longueurs sont multipliées par le même nombre. 2,5 × 2 = 5 m. C’est ça, une échelle.'}),
  /* 7. « 1 pour 4 » n'est pas « 1 sur 4 ». */
  S => qcm(S, {ico:'🧃', q:'Sirop : 1 dose de sirop pour 4 doses d’eau. Quelle part du verre est du sirop ?', opts:[fr(1, 5), fr(1, 4), fr(4, 5)],
    apres:() => { B1(S, 1, 5); S.svg.append(tx(170, 80, '1 dose de sirop + 4 doses d’eau', 'etiq', 17), tx(170, 226, '5 doses en tout', 'etiq', 19)); },
    oui:`1 + 4 = 5 doses en tout. Le sirop : ${fr(1, 5)} du verre. « 1 pour 4 » ne veut pas dire « 1 sur 4 ».`}),
  /* 8. La technique de l'école : le produit en croix. */
  S => qcm(S, {avant:() => tabProp(S, ['cahiers', 'prix (€)'], [[4, 10], [6, '?']]), garde:true, q:'4 cahiers coûtent 10 €. Et 6 cahiers ?', opts:['15 €', '12 €', '16 €'],
    oui:'Pour 1 cahier : 10 ÷ 4 = 2,50 €. Pour 6 : 6 × 2,50 = 15 €. À l’école, on dit « produit en croix » : 6 × 10 ÷ 4.'}),
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'🚗', q:'Une voiture fait 60 km en 1 heure. En 1 h 30, elle fait…', opts:['90 km', '61,30 km', '120 km'], oui:'Une heure et demie : 60 km + la moitié de 60 km. 90 km.'});
    S.vide(); await qcm(S, {ico:'🛒', q:'Le moins cher au kilo ?', opts:[{h:'500 g à 2 €', v:'x'}, {h:'1 kg à 3,50 €', v:'b'}], fixe:true, oui:'500 g à 2 € : ça fait 4 € le kilo. 1 kg à 3,50 € est moins cher.'}); }
];
const DPR = [
  S => { const [a, x, b, r, f1, f2] = pick([[4, 200, 6, 300, 202, 400], [2, 150, 6, 450, 154, 300], [4, 100, 10, 250, 106, 200], [3, 60, 5, 100, 62, 120]]); return qcm(S, {q:`Pour ${a} personnes : ${x} g de riz. Pour ${b} personnes ?`, opts:[`${r} g`, `${f1} g`, `${f2} g`]}); },
  S => { const [a, x, b, r, f1, f2] = pick([[3, 6, 5, 10, 8, 30], [2, 8, 5, 20, 11, 40], [4, 12, 3, 9, 11, 36], [5, 10, 8, 16, 13, 80]]); return qcm(S, {q:`${a} kg coûtent ${x} €. Combien coûtent ${b} kg ?`, opts:[`${r} €`, `${f1} €`, `${f2} €`]}); },
  S => { const q = pick([{q:'À 10 ans, Tom pèse 30 kg. À 30 ans, il pèsera…', o:['On ne peut pas le calculer', '90 kg', '50 kg']}, {q:'Une pizza cuit en 12 minutes. Dans un grand four, 3 pizzas ensemble cuisent en…', o:['12 minutes', '36 minutes', '4 minutes']}, {q:'À 2 ans, un enfant a 16 dents. À 4 ans, il en aura…', o:['On ne peut pas le calculer', '32 dents', '18 dents']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b, r] = pick([[18, 30, 60], [12, 20, 60], [15, 60, 25], [9, 45, 20], [40, 50, 80]]); return qcm(S, {q:`${a} élèves sur ${b} mangent à la cantine. Ça fait…`, opts:[`${r} %`, `${a} %`, `${b - a} %`]}); },
  S => { const q = pick([{q:'Sirop : 1 dose pour 3 doses d’eau. Quelle part du verre est du sirop ?', o:[fr(1, 4), fr(1, 3), fr(3, 4)]}, {q:'Plan : 1 cm représente 3 m. Un mur mesure 4 cm sur le plan. En vrai…', o:['12 m', '7 m', '4,3 m']}, {q:'Peinture : 2 pots de bleu pour 3 pots de blanc. Quelle part du mélange est bleue ?', o:[fr(2, 5), fr(2, 3), fr(3, 5)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'proportion', t:'Proportions', d:'Recette, prix au kilo, échelle', scenes:CPR, defi:DPR, seuil:4,
  sait:['Proportionnel : 2 fois plus de l’un, 2 fois plus de l’autre.', 'Pour calculer : passer par « pour 1 ».', 'On multiplie. On n’ajoute pas.', 'Un pourcentage : une proportion ramenée à 100.', '« 1 pour 4 » ne veut pas dire « 1 sur 4 ».'],
  vie:'Dans ta vie : adapter une recette, comparer des prix au kilo, lire un plan, doser un sirop.'});
VIE.push({ico:'🥞', q:'Crêpes pour 4 : 250 g de farine. Pour 8 personnes ?', opts:['500 g', '254 g', '1 000 g'], dit:'2 fois plus de monde : 2 fois plus de farine.'},
  {ico:'🛒', q:'Le moins cher au kilo ?', opts:[{h:'500 g à 1,50 €', v:'x'}, {h:'2 kg à 5 €', v:'b'}], fixe:true, dit:'2 kg à 5 € : 2,50 € le kilo. 500 g à 1,50 € : 3 € le kilo.'});
