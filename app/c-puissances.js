/* ═════════ PUISSANCES DE 10 ═════════
   Le fil : l'exposant compte les glissades du glisse-nombre. Positif : vers la gauche. Négatif : vers la droite.
   L'erreur visée : 10³ = 30, et « 10⁻² est un nombre négatif ». */
const CPU = [
  /* 1. Le pari. */
  S => qcm(S, {q:'10³, c’est…', opts:['1 000', '30', '13'], apres:() => S.svg.append(tx(170, 90, '10 × 10 × 10', 'etiq', 30), tx(170, 160, '= 1 000', 'etiq', 40), tx(170, 220, '3 fois le nombre 10 · 3 zéros', 'etiq doux', 17)),
    oui:'10³ : on multiplie 10 par lui-même, 3 fois. Le petit 3 s’appelle l’exposant. Il compte les zéros.'}),
  /* 2. Le geste : l'exposant dit le nombre de glissades. */
  sc([pList('n', 'Le nombre', ['2,5', '0,48', '7', '1,25']), p('k', 'L’exposant', 2, 4, 3)], async (S, v) => { const {n, k} = v, A = glisseN(S, {n, but:k, puiss:true, g:6, dc:3});
    await essaie(S, A, {but:`Calcule ${n} × ${p10(k)}.`, nomme:() => `Là, c’est ${milliers(A.lit())}. L’exposant est ${k} : ${k} glissades vers la gauche.`, indice:`× ${p10(k)} : c’est × 10, ${k} fois de suite.`});
    S.note(`${n} × ${p10(k)} = ${milliers(dixK(n, k))}. L’exposant dit le nombre de glissades.`); await S.suite(); }),
  /* 3. L'exposant négatif : ce n'est pas un nombre négatif. */
  S => qcm(S, {q:'10⁻¹, c’est…', opts:['0,1', '−10', '−1'],
    oui:`Exposant négatif : on divise par 10. 10⁻¹ = ${fr(1, 10)} = 0,1 et 10⁻² = ${fr(1, 100)} = 0,01. Ce n’est pas un nombre négatif : c’est un petit nombre.`}),
  /* 4. Le geste, vers la droite. */
  sc([pList('n', 'Le nombre', ['45', '3', '128', '6,5']), p('k', 'L’exposant', -3, -1, -2, {aff:x => '−' + (-x)})], async (S, v) => { const {n, k} = v, A = glisseN(S, {n, but:k, puiss:true, g:4, dc:5});
    await essaie(S, A, {but:`Calcule ${n} × ${p10(k)}.`, nomme:() => `Là, c’est ${milliers(A.lit())}. Exposant ${rel(k)} : ${-k} glissade${k < -1 ? 's' : ''} vers la droite.`, indice:`× ${p10(k)} : c’est ÷ 10, ${-k} fois de suite.`});
    S.note(`${n} × ${p10(k)} = ${dixK(n, k)}. Exposant négatif : les chiffres glissent vers la droite.`); await S.suite(); }),
  /* 5. Kilo, méga, giga. */
  S => qcm(S, {ico:'📱', q:'Un téléphone de 128 Go. « Giga » veut dire…', opts:['Un milliard : 10⁹', 'Un million : 10⁶', 'Mille : 10³'],
    oui:'Kilo : 10³, mille. Méga : 10⁶, un million. Giga : 10⁹, un milliard. Dans l’autre sens, milli : 10⁻³, un millième.'}),
  /* 6. La notation scientifique : un seul chiffre avant la virgule. */
  sc([pList('n', 'Le nombre', ['32000', '4500', '150000', '0,0032'], '32000', milliers)], async (S, v) => { const n = v.n, A = glisseN(S, {n, but:'sci', sci:true, puiss:true, g:6, dc:4});
    await essaie(S, A, {but:`Écris ${milliers(n)} avec un seul chiffre avant la virgule.`, nomme:() => A.avant() ? `Là, il y a ${plu(A.avant(), 'chiffre')} avant la virgule. Il en faut un seul.` : 'Là, il y a zéro avant la virgule. Il faut un chiffre qui n’est pas zéro.', indice:'Fais glisser : le premier chiffre doit arriver dans la colonne des unités.'});
    S.note(`${milliers(n)} = ${A.lit()} × ${p10(-A.k())}. Un nombre entre 1 et 10, fois une puissance de 10 : c’est la notation scientifique.`); await S.suite(); }),
  /* 7. Les petits nombres. */
  S => qcm(S, {q:'La notation scientifique de 0,005, c’est…', opts:['5 × 10⁻³', '0,5 × 10⁻²', '5 × 10³'], oui:'5 millièmes : 5 × 10⁻³. Un petit nombre : un exposant négatif. Et un seul chiffre avant la virgule, pas zéro.'}),
  /* 8. Multiplier deux puissances. */
  S => qcm(S, {q:'10² × 10³ =', opts:['10⁵', '10⁶', '100⁵'], apres:() => S.svg.append(tx(170, 100, '100 × 1 000', 'etiq', 30), tx(170, 170, '= 100 000', 'etiq', 38), tx(170, 226, '2 zéros + 3 zéros : 5 zéros', 'etiq doux', 17)),
    oui:'2 glissades, puis 3 glissades : 5 glissades. On additionne les exposants. On ne les multiplie pas.'}),
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'☀️', q:'La distance de la Terre au Soleil : 1,5 × 10⁸ km. C’est…', opts:['150 000 000 km', '15 000 000 km', '1 500 000 000 km'], oui:'8 glissades : 150 millions de kilomètres. La notation scientifique évite d’écrire tous les zéros.'});
    S.vide(); await qcm(S, {ico:'🦠', q:'Une bactérie mesure 2 × 10⁻⁶ m. C’est…', opts:['0,000002 m', '2 000 000 m', '0,0002 m'], oui:'6 glissades vers la droite : 2 millionièmes de mètre.'}); }
];
const DPU = [
  S => { const n = pick([2, 3, 4, 6]); return qcm(S, {q:`${p10(n)} =`, opts:[milliers(10**n), String(10*n), milliers(10**(n + 1))]}); },
  S => { const [n, k] = pick([['3,2', 2], ['0,47', 3], ['650', -2], ['8', -3], ['1,25', 4]]); return uneFois(S, glisseN(S, {n, but:k, muet:true, puiss:true, g:5, dc:4}), `Calcule ${n} × ${p10(k)}.`); },
  S => { const q = pick([{q:'10⁻² =', o:['0,01', '−100', '−20']}, {q:'10⁻³ =', o:['0,001', '−1 000', '−30']}, {q:'10⁻¹ =', o:['0,1', '−10', '−1']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'La notation scientifique de 7 300 :', o:['7,3 × 10³', '73 × 10²', '0,73 × 10⁴']}, {q:'La notation scientifique de 0,06 :', o:['6 × 10⁻²', '0,6 × 10⁻¹', '6 × 10²']}, {q:'La notation scientifique de 250 000 :', o:['2,5 × 10⁵', '25 × 10⁴', '2,5 × 10⁶']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'10³ × 10⁴ =', o:['10⁷', '10¹²', '100⁷']}, {q:'3 × 10⁶, c’est…', o:['3 millions', '3 milliards', '3 mille']}, {q:'« Kilo » veut dire…', o:['Mille : 10³', 'Un million : 10⁶', 'Cent : 10²']}, {q:'5 × 10⁻³ =', o:['0,005', '5 000', '0,0005']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'puissances', t:'Puissances de 10', d:'10³ = 1 000 · 10⁻² = 0,01', scenes:CPU, defi:DPU, seuil:4,
  sait:['10³ = 10 × 10 × 10 = 1 000. L’exposant compte les zéros.', 'Multiplier par 10³ : 3 glissades vers la gauche.', '10⁻² = 0,01. Exposant négatif : un petit nombre, pas un nombre négatif.', 'Notation scientifique : un seul chiffre avant la virgule. 32 000 = 3,2 × 10⁴', '10² × 10³ = 10⁵ : on additionne les exposants.'],
  vie:'Dans ta vie : les gigaoctets du téléphone, les distances dans l’espace, la taille d’un microbe.'});
VIE.push({ico:'💾', q:'Une clé USB de 64 Go. « Giga », c’est…', opts:['Un milliard', 'Un million', 'Mille'], dit:'Giga : 10⁹, un milliard.'},
  {ico:'🌍', q:'Sur Terre : environ 8 × 10⁹ habitants. C’est…', opts:['8 milliards', '8 millions', '80 milliards'], dit:'10⁹ : un milliard. 8 milliards.'});
