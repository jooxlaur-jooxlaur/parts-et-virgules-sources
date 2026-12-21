/* ═════════ TOUT ENSEMBLE ═════════
   Le fil : plusieurs opérations dans le même calcul. L'ordre compte. Un problème long : une étape à la fois. */
const etapes = (S, L) => { const z = Math.min(21, ...L.map(t => 520/t.length)); L.forEach((t, i) => { const e = tx(170, 84 + i*46, t, 'etiq', z); if(i < L.length - 1) e.setAttribute('font-weight', 500); else e.setAttribute('fill', 'var(--accent)'); S.svg.append(e); }); };
const CBR = [
  /* 1. Le pari : la multiplication passe avant. */
  S => qcm(S, {ico:'🧾', q:'1 cahier à 2 € et 3 stylos à 4 €. Le total : 2 + 3 × 4 =', opts:['14', '20', '24'], apres:() => etapes(S, ['3 stylos à 4 € : 3 × 4 = 12', '1 cahier : 2', '2 + 12 = 14']),
    oui:'D’abord les stylos : 3 × 4 = 12. Puis 2 + 12 = 14. La multiplication passe avant l’addition.'}),
  /* 2. Les parenthèses passent en premier. */
  S => qcm(S, {q:'(2 + 3) × 4 =', opts:['20', '14', '24'], apres:() => etapes(S, ['la parenthèse : 2 + 3 = 5', '5 × 4 = 20']),
    oui:'Les parenthèses d’abord. L’ordre : 1. les parenthèses. 2. × et ÷. 3. + et −.'}),
  /* 3. Pareil avec des fractions. */
  S => qcm(S, {q:`${fr(1, 2)} + ${fr(1, 2)} × ${fr(1, 2)} =`, opts:[fr(3, 4), fr(1, 2), '1'],
    oui:`La multiplication d’abord : <span class="nw">${fr(1, 2)} × ${fr(1, 2)} = ${frp(1, 4, '.')}</span> Puis <span class="nw">${fr(1, 2)} + ${fr(1, 4)} = ${frp(3, 4, '.')}</span>`}),
  /* 4. Un problème à étapes. */
  S => qcm(S, {ico:'👖', q:'Un jean à 40 €, soldé à −25 %. Tu paies avec un billet de 50 €. On te rend…', opts:['20 €', '10 €', '15 €'],
    apres:() => etapes(S, ['25 % de 40 € : 10 €', 'prix soldé : 40 − 10 = 30 €', 'monnaie : 50 − 30 = 20 €']),
    oui:'Trois étapes : la réduction, le prix soldé, la monnaie. Écris chaque étape : c’est la moitié du travail.'}),
  /* 5. Les familles de nombres. */
  S => qcm(S, {q:'Lequel n’est pas un nombre décimal ?', opts:[fr(1, 3), fr(1, 4), fr(7, 10)],
    oui:`Un nombre décimal s’écrit avec une virgule, et il s’arrête : ${fr(1, 4)} = 0,25. Mais ${fr(1, 3)} = 0,333… ne s’arrête jamais. Lui ne s’écrit bien qu’en fraction.`}),
  /* 6. Deux fractions égales ? Les produits en croix. */
  S => qcm(S, {q:`${fr(6, 9)} et ${frp(10, 15, '.')} Le même nombre ?`, opts:['Oui', 'Non'], bon:'Oui', apres:() => etapes(S, ['6 × 15 = 90', '9 × 10 = 90', 'les mêmes : fractions égales']),
    oui:`Les deux se simplifient en ${frp(2, 3, '.')} Pour vérifier vite : les produits en croix. 6 × 15 et 9 × 10 donnent tous les deux 90.`}),
  /* 7. La racine carrée : le côté du carré. */
  sc([p('c', 'Côté du carré', 3, 9, 7)], (S, v) => { const c = v.c, u = 200/c, carre = () => { for(let i = 0; i < c*c; i++) S.svg.append(s('rect', {x:70 + (i % c)*u, y:44 + Math.floor(i/c)*u, width:u, height:u, class:'rc ca'})); };
    return qcm(S, {avant:carre, garde:true, q:`Un carré de ${c*c} carreaux. Combien de carreaux sur un côté ?`, opts:[String(c), String(c*c/2).replace('.', ','), String(c + 2)],
      oui:`${c} × ${c} = ${c*c}. On dit : la racine carrée de ${c*c}, c’est ${c}. On écrit √${c*c} = ${c}.`}); }),
  /* 8. Quand la racine ne tombe pas juste. */
  S => qcm(S, {q:'√20 est entre…', opts:['4 et 5', '9 et 11', '2 et 3'], apres:() => etapes(S, ['4 × 4 = 16', '5 × 5 = 25', '20 est entre 16 et 25']),
    oui:'√20 est entre 4 et 5. La calculatrice donne 4,47… et les chiffres ne s’arrêtent jamais.'}),
  /* 9. Un calcul comme au brevet. */
  S => qcm(S, {q:`${fr(2, 3)} + ${fr(1, 3)} × ${fr(5, 2)} =`, opts:[fr(3, 2), fr(5, 2), fr(7, 6)],
    oui:`La multiplication d’abord : <span class="nw">${fr(1, 3)} × ${fr(5, 2)} = ${frp(5, 6, '.')}</span> Puis <span class="nw">${fr(4, 6)} + ${fr(5, 6)} = ${fr(9, 6)} = ${frp(3, 2, '.')}</span> On simplifie à la fin.`})
];
const DBR = [
  S => { const q = pick([{q:'5 + 2 × 3 =', o:['11', '21', '10']}, {q:'10 − 2 × 4 =', o:['2', '32', '4']}, {q:'4 + 6 ÷ 2 =', o:['7', '5', '8']}, {q:'(4 + 6) ÷ 2 =', o:['5', '7', '8']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`${fr(1, 2)} + ${fr(1, 2)} × ${fr(1, 2)} =`, o:[fr(3, 4), fr(1, 2), '1']}, {q:`${fr(1, 4)} + ${fr(3, 4)} × 2 =`, o:[fr(7, 4), '2', fr(5, 4)]}, {q:`1 − ${fr(1, 2)} × ${fr(1, 2)} =`, o:[fr(3, 4), fr(1, 4), '0']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'Un pull à 60 €, soldé à −50 %. Tu paies avec 50 €. On te rend…', o:['20 €', '30 €', '10 €']}, {q:'3 cahiers à 2,50 € et 1 stylo à 1,50 €. Le total :', o:['9 €', '4 €', '12 €']}, {q:'Un jeu à 80 €, soldé à −25 %. Le prix soldé :', o:['60 €', '55 €', '20 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'Lequel n’est pas un nombre décimal ?', o:[fr(2, 3), fr(1, 2), fr(3, 10)]}, {q:'Lequel est un nombre décimal ?', o:[fr(3, 4), fr(1, 3), fr(2, 7)]}, {q:`${fr(3, 4)} et ${frp(4, 5, '.')} Le même nombre ?`, o:['Oui', 'Non'], bon:'Non'}, {q:`${fr(4, 6)} et ${frp(6, 9, '.')} Le même nombre ?`, o:['Oui', 'Non'], bon:'Oui'}]); return qcm(S, {q:q.q, opts:q.o, bon:q.bon}); },
  S => { const q = pick([{q:'√36 =', o:['6', '18', '9']}, {q:'√81 =', o:['9', '40,5', '8']}, {q:'√50 est entre…', o:['7 et 8', '24 et 26', '5 et 6']}, {q:'Un carré de 64 carreaux. Son côté :', o:['8', '32', '16']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'brevet', t:'Tout ensemble', d:'Priorités · problèmes à étapes · racine carrée', scenes:CBR, defi:DBR, seuil:4,
  sait:['L’ordre : 1. les parenthèses. 2. × et ÷. 3. + et −.', 'Un problème long : une étape à la fois, et on écrit chaque étape.', `${fr(1, 4)} = 0,25 est un nombre décimal. ${fr(1, 3)} = 0,333… n’en est pas un.`, '√49 = 7, parce que 7 × 7 = 49.'],
  vie:'Dans ta vie : un ticket de caisse, des soldes puis la monnaie, la surface d’une pièce.'});
VIE.push({ico:'🧾', q:'2 menus à 9 € et 1 dessert à 4 €. Le total :', opts:['22 €', '15 €', '26 €'], dit:'D’abord 2 × 9 = 18. Puis 18 + 4 = 22 €.'},
  {ico:'🏷️', q:'Des baskets à 80 €, soldées à −25 %. Tu paies…', opts:['60 €', '55 €', '20 €'], dit:'Un quart de 80 € : 20 €. 80 − 20 = 60 €.'});
