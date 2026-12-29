const C6 = [
  /* 0. Le pari : 0,5 € ou 0,25 € ? Le dessin répond avec ce qu'il sait déjà (les dixièmes du chapitre 5). Le « petit bout » ouvre le chapitre. */
  sc([p('d', 'Premier prix : dixièmes', 1, 9, 5, {aff:x => '0,' + x + ' €'}), pCent('c', 'Deuxième prix', 25)], async (S, v) => { const {d, c} = v, D = Math.floor(c/10), r = c % 10, un = 10*d > c, A = `0,${d} €`, B = `0,${CC(c)} €`; c06_seul();
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:'Tu préfères avoir…', opts:[{h:A, v:un ? 'b' : 'x'}, {h:B, v:un ? 'x' : 'b'}], fixe:true,
      apres:async () => { S.svg.textContent = ''; const U = barre({x:20, y:52, w:300, h:54, n:10}), V = barre({x:20, y:176, w:300, h:54, n:10});
        S.svg.append(tx(20, 40, A, 'etiq g', 22), tx(320, 40, 'la bande : 1 euro', 'etiq doux dr', 14), U.g, tx(20, 164, B, 'etiq g', 22), tx(320, 164, 'la bande : 1 euro', 'etiq doux dr', 14), V.g);
        for(let i = 0; i < d; i++){ await S.wait(120); prendre(U.parts[i]); } for(let i = 0; i < D; i++){ await S.wait(120); prendre(V.parts[i]); }
        if(r){ await S.wait(120); const q = V.parts[D]; S.svg.append(s('rect', {x:q.x0 + 1.5, y:176, width:Math.max(3, (q.w - 3)*r/10), height:54, rx:3, style:'fill:var(--pris)'}), s('rect', {x:q.x0 - 3, y:169, width:q.w + 6, height:68, rx:9, style:'fill:none;stroke:var(--cent);stroke-width:3;stroke-dasharray:6 5'})); }
        S.svg.append(tx(170, 130, plu(d, 'dixième'), 'etiq fh', 18), tx(170, 258, plu(D, 'dixième') + (r ? ', et un petit bout' : ''), 'etiq fh', 18)); },
      oui:`Chaque bande, c’est 1 euro coupé en 10. ${A} : ${plu(d, 'dixième')}. ${B} : ${plu(D, 'dixième')}${r ? ', et un petit bout' : ''}. ` + (un ? `${plu(d, 'dixième')}, c’est plus.` : D > d ? `${plu(D, 'dixième')}, c’est plus.` : 'Autant de dixièmes, mais un petit bout en plus.'),
      non:() => un ? `Tu as peut-être lu « ${c} » : plus grand que ${d}. Mais regarde les bandes. Le premier chiffre après la virgule compte les dixièmes : ${d} contre ${D}. ${A} vaut plus.` : ''});
    if(r){ S.ask('Et ce petit bout ?'); S.note(`C’est le ${r} de ${B}. Il compte des parts plus petites qu’un dixième. Tu vas les fabriquer toi-même, avec des pièces.`); await S.suite(); } },
    v => pasPareil(v, 'd', 'c')),

  /* L'euro et ses pièces : 1 euro = 100 centimes. Il le fabrique : 10 pièces de 10 centimes, puis 10 pièces de 1 centime. */
  sc([], async S => { c06_seul();
    S.svg.append(c06_piece(105, 130, 100, 56), c06_piece(245, 130, 1, 26), tx(105, 222, '1 euro', 'etiq', 20), tx(245, 222, '1 centime', 'etiq', 20));
    S.ask('Voici 1 euro. Et voici 1 centime : la plus petite pièce.'); S.note('Il faut 100 centimes pour faire 1 euro. « Cent », comme 100. Sur les dessins, « c » veut dire centime.'); await S.suite();
    S.vide(); c06_seul(); let A = c06_bourse(S, {pieces:[10], but:100, compte:true, max:12, faux:Array(5).fill(10)});
    await essaie(S, A, {but:'Fais 1 euro avec des pièces de 10 centimes. Touche la pièce jaune pour en poser une.',
      nomme:() => A.total() > 100 ? `Tu as posé ${plu(A.n(), 'pièce')} : ${A.total()} centimes. C’est trop : 1 euro, c’est 100 centimes.` : `Tu as posé ${plu(A.n(), 'pièce')} : ${A.total()} centimes. Pour 1 euro, il faut 100 centimes.`,
      indice:'Compte de 10 en 10 : 10, 20, 30… Arrête-toi à 100.', montre:'10 pièces de 10 centimes : 100 centimes. C’est 1 euro.'});
    S.svg.append(tx(170, 262, '10 pièces de 10 centimes = 1 euro', 'etiq', 18));
    await quest(S, {q:'10 pièces pareilles font 1 euro. Alors 1 seule pièce de 10 centimes, c’est…', opts:[{h:`${fr(1, 2)} euro`, v:'x2'}, {h:`${fr(1, 10)} d’euro`, v:'b'}, {h:'10 euros', v:'x1'}], fixe:true,
      oui:'1 euro partagé en 10 pièces pareilles : chaque pièce est un dixième d’euro. Tu connais son écriture : 0,1 €.',
      non:r => r === 'x1' ? '10 euros, ce serait bien plus que 1 euro. Ici, il faut 10 pièces pour faire 1 seul euro : chaque pièce est un dixième d’euro. 0,1 €.' : 'Un demi, ce serait 2 pièces pour faire 1 euro. Ici, il en faut 10 : chaque pièce est un dixième d’euro. 0,1 €.'});
    S.vide(); c06_seul(); A = c06_bourse(S, {pieces:[1], but:10, compte:true, max:12, faux:Array(5).fill(1)});
    await essaie(S, A, {but:'Maintenant, fais 10 centimes avec des pièces de 1 centime.',
      nomme:() => `Tu as posé ${plu(A.n(), 'pièce')} : ${plu(A.total(), 'centime')}. Il en faut 10.`, indice:'Compte : 1, 2, 3… Arrête-toi à 10.', montre:'10 pièces de 1 centime : 10 centimes.'});
    S.svg.append(tx(170, 262, '10 pièces de 1 centime = 10 centimes', 'etiq', 18));
    S.ask('10 pièces de 1 centime valent 1 pièce de 10 centimes.', true); S.note('Oui. Le centime vaut 10 fois moins : il en faut 10 pour faire cette pièce.'); await S.suite();
    S.vide(); c06_seul(); S.svg.append(c06_piece(34, 84, 100, 24), tx(68, 92, '=', 'etiq', 26), c06_piece(34, 204, 10, 21), tx(68, 212, '=', 'etiq', 26));
    for(let i = 0; i < 10; i++) S.svg.append(c06_piece(98 + (i % 5)*50, 62 + Math.floor(i/5)*46, 10, 19), c06_piece(98 + (i % 5)*50, 184 + Math.floor(i/5)*42, 1, 15));
    S.ask('Chaque fois, il en faut 10.'); S.note('1 euro = 10 pièces de 10 centimes. 1 pièce de 10 centimes = 10 pièces de 1 centime.'); await S.suite(); }, undefined, 'euro'),

  /* 1. L'euro dessiné en carré. Il le coupe en 10 (une part = une pièce de 10 centimes), il recoupe une colonne en 10, puis il parie : combien de cases en tout ? */
  sc([], async S => { c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 296);
    const G = c06_carre({x:70, y:44, c:200, cols:1}), P1 = c06_piece(170, 144, 100, 50), lab = tx(170, 284, '1 euro', 'etiq', 19), haut = s('g'); S.svg.append(G.g, P1, lab, haut);
    S.ask('Pour couper 1 euro, on le dessine en carré.'); S.note('Ce carré, c’est 1 euro tout entier : 100 centimes.'); await S.suite(); c06_net(); P1.remove();
    const cp = S.compteur({min:1, max:12, val:1, mot:'parts', on:n => { G.cols = n; G.draw(); }});
    const A1 = {vide(){ cp.set(1); }, ok:() => G.cols === 10, gagne(){ cp.set(10); }, rate(){ cp.set(5); }, hasard(){ cp.set(4); }, fige(){ cp.bloque(true); }}; S.at = c06_vierge(A1);
    await essaie(S, A1, {but:'Coupe l’euro en parts égales : 1 part pour chaque pièce de 10 centimes.',
      nomme:() => `Là, ${plu(G.cols, 'part')}. Rappelle-toi : combien de pièces de 10 centimes pour faire 1 euro ?`, indice:'Il faut 10 pièces de 10 centimes pour faire 1 euro. Coupe en 10 parts.', montre:'10 parts égales. Chaque part vaut 10 centimes.'});
    $('outils').textContent = ''; G.n = 10; G.draw(); haut.append(c06_piece(80, 22, 10, 17)); lab.textContent = '10 colonnes';
    S.ask('Chaque colonne vaut 1 pièce de 10 centimes.', true); S.note('Oui. 1 colonne : 1 dixième d’euro. Ça s’écrit 0,1 €.'); await S.suite(); c06_net();
    const cq = S.compteur({min:1, max:12, val:1, mot:'cases dans la colonne', on:k => { G.cut[0] = k; G.draw(); }});
    const A2 = {vide(){ cq.set(1); }, ok:() => G.cut[0] === 10, gagne(){ cq.set(10); }, rate(){ cq.set(5); }, hasard(){ cq.set(2); }, fige(){ cq.bloque(true); }}; S.at = c06_vierge(A2);
    await essaie(S, A2, {but:'Recoupe la colonne orange : 1 case pour chaque centime.',
      nomme:() => `Là, ${plu(G.cut[0], 'case')} dans la colonne. 1 pièce de 10 centimes vaut 10 pièces de 1 centime.`, indice:'10 centimes : il faut 10 cases. Mets le compteur sur 10.', montre:'10 cases dans la colonne : 10 centimes.'});
    $('outils').textContent = ''; G.num = 0; G.draw(); lab.textContent = '10 cases orange';
    S.ask('10 petites cases. La colonne n’a pas changé de taille.', true); S.note('Oui. 1 pièce de 10 centimes : 10 centimes, 10 petites cases.'); await S.suite(); c06_net();
    await quest(S, {q:'On recoupe pareil les 9 autres colonnes. Combien de petites cases en tout ?', opts:['20', '100', '1 000'], bon:'100', fixe:true,
      apres:async () => { G.num = -1; G.sous[0] = 10; G.draw(); for(let i = 1; i < 10; i++){ await S.wait(C06_T); G.cut[i] = 10; G.sous[i] = 10*(i + 1); G.draw(); lab.textContent = `${10*(i + 1)} cases`; } },
      oui:'10 colonnes de 10 cases. On compte de 10 en 10 : 10, 20, 30… jusqu’à 100.',
      non:r => r === '20' ? 'Tu as peut-être fait 10 + 10. Mais il y a 10 colonnes de 10 cases. On compte de 10 en 10 : 10, 20, 30… jusqu’à 100.' : 'Pas autant. 10 colonnes de 10 cases : on compte de 10 en 10, jusqu’à 100.'});
    c06_net(); haut.textContent = ''; haut.append(c06_piece(50, 54, 1, 14)); G.n = 1; G.sous = []; G.draw(); lab.textContent = '1 case sur 100'; $('vif').className = 'gros'; S.vif(`${fr(1, 100)} d’euro`);
    S.ask('Je garde 1 seule case orange.', true); S.note('1 euro coupé en 100 : cette case est un <b>centième</b> d’euro. « Cent », comme 100. C’est 1 centime.'); await S.suite(); }),

  /* Écrire avec la virgule : une place par sorte de pièce. Il parie sur 0,01, puis il écrit lui-même 0,25, 0,05 (le zéro qui garde la place) et 0,40. */
  sc([], async S => { c06_seul(); S.svg.append(c06_piece(170, 120, 1, 44), tx(170, 214, '1 centime', 'etiq', 20));
    await quest(S, {q:'La pièce de 10 centimes s’écrit 0,1 €. Et 1 centime ?', opts:['0,1 €', '1,0 €', '0,01 €'], bon:'0,01 €', fixe:true,
      apres:() => { S.svg.textContent = ''; cadre(S, 0, 184); c06_cases(S, {c:1, chiffres:true}); },
      oui:'Le centime a sa place à lui : la 2e après la virgule. 0 euro, 0 pièce de 10 centimes, 1 pièce de 1 centime : 0,01 €.',
      non:r => r === '0,1 €' ? '0,1 €, c’est déjà pris : c’est la pièce de 10 centimes. Le centime est plus petit. Il lui faut une place de plus, à droite : 0,01 €.' : '1,0 €, ce serait 1 euro entier. Le centime est tout petit : il se range à la 2e place après la virgule. 0,01 €.'});
    S.ask('Une place par sorte de pièce.'); S.note('Avant la virgule : les euros. 1re place après : les pièces de 10 centimes, les dixièmes. 2e place après : les pièces de 1 centime, les centièmes.'); await S.suite();
    const tour = async (d, c, o) => { S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 232); const A = c06_cases(S, {d, c, ecris:true, faux:o.faux});
      await essaie(S, A, {but:o.but, nomme:() => (o.piege && o.piege(A)) || `Tu as écrit ${A.lu()}. Compte les pièces de chaque boîte.`, indice:o.indice, montre:o.montre}); S.ask(o.dit, true); S.note('Oui. ' + o.note); await S.suite(); };
    await tour(2, 5, {but:'Des pièces, rangées dans 3 boîtes. Écris le prix : un chiffre sous chaque boîte.', faux:[0, 5, 2],
      indice:'2 pièces de 10 centimes : écris 2 à la 1re place après la virgule. 5 pièces de 1 centime : écris 5 à la 2e place.', montre:'0 euro, 2 pièces de 10 centimes, 5 pièces de 1 centime : 0,25 €.', dit:'0,25 € : 25 centimes.',
      note:'10, 20 : les 2 pièces de 10 font 20 centimes. Plus 5 centimes : 25 centimes.' + places(`0,${dx(2)}${cx(5)}`, [['0 euro'], ['2 dixièmes : 20 centimes', 'lh'], ['5 centièmes : 5 centimes', 'lc']])});
    await tour(0, 5, {but:'Et là ? Écris le prix.', faux:[0, 5, 0], piege:A => A.d() === 5 && A.c() === 0 ? 'Tu as écrit 0,50 € : ça, c’est 5 pièces de 10 centimes. Regarde dans quelle boîte sont les 5 pièces.' : '',
      indice:'La boîte des pièces de 10 centimes est vide : écris 0 dessous. Les 5 pièces sont des centimes : écris 5 à la 2e place.', montre:'0 pièce de 10 centimes, 5 pièces de 1 centime : 0,05 €.', dit:'0,05 € : 5 centimes.',
      note:'La boîte des pièces de 10 est vide : on écrit 0. Ce zéro garde la place. Sans lui, on lirait 0,5 € : 5 pièces de 10 centimes.'});
    await tour(4, 0, {but:'Encore un. Écris le prix.', faux:[0, 0, 4], piege:A => A.d() === 0 && A.c() === 4 ? 'Tu as écrit 0,04 € : ça, c’est 4 pièces de 1 centime. Regarde dans quelle boîte sont les 4 pièces.' : '',
      indice:'4 pièces de 10 centimes : écris 4 à la 1re place après la virgule. La boîte des centimes est vide : écris 0.', montre:'4 pièces de 10 centimes, 0 pièce de 1 centime : 0,40 €.', dit:'0,40 € : 40 centimes.',
      note:'4 pièces de 10 centimes : 10, 20, 30, 40 centimes. La boîte des centimes est vide : 0.'}); }, undefined, 'places'),

  /* 2. Payer : du nombre aux pièces. Le total ne s'écrit pas tout seul. Quatre prix, dont 0,07 € (le zéro au milieu) et 2,03 €. */
  sc([p('b1', 'Premier prix (centimes)', 10, 90, 30, {pas:10, aff:x => EURO(x)}), p('b2', 'Deuxième prix (centimes)', 11, 99, 34, {gros:10, aff:x => EURO(x)}), p('b3', 'Troisième prix (centimes)', 1, 9, 7, {aff:x => EURO(x)})], async (S, v) => { const {b1, b2, b3} = v, D = Math.floor(b2/10), C = b2 % 10;
    const paie = async (but, o) => { S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 186); const A = c06_bourse(S, {pieces:o.pieces || [10, 1], but, cases:true, faux:o.faux});
      await essaie(S, A, {but:o.but, nomme:() => !A.n() ? `Tu n’as posé aucune pièce. Je veux ${EURO(but)}.` : (o.piege && o.piege(A)) || `Tu as posé ${A.dit()} : ${EURO(A.total())}. Je veux ${EURO(but)}.`, indice:o.indice, montre:o.montre});
      A.T.chiffres(); S.ask(o.dit, true); S.note('Oui. ' + o.note); await S.suite(); };
    await paie(b1, {but:`Paie ${EURO(b1)} : touche les pièces du bas.`, faux:Array(b1/10).fill(1),
      indice:`Dans ${EURO(b1)}, le ${b1/10} est juste après la virgule : ${plu(b1/10, 'pièce')} de 10 centimes.`, montre:`${plu(b1/10, 'pièce')} de 10 centimes : ${EURO(b1)}.`, dit:`${EURO(b1)} : ${b1} centimes.`,
      note:`${plu(b1/10, 'pièce')} de 10 centimes : ${c06_liste(10, b1/10)} centimes. C’est ${plu(b1/10, 'dixième')} d’euro.`});
    await paie(b2, {but:`Paie ${EURO(b2)}.`, faux:[...Array(C).fill(10), ...Array(D).fill(1)],
      indice:`Dans ${EURO(b2)}, le ${D} compte les pièces de 10 centimes. Le ${C} compte les pièces de 1 centime.`, montre:`${plu(D, 'pièce')} de 10 centimes et ${plu(C, 'pièce')} de 1 centime : ${EURO(b2)}.`, dit:`${EURO(b2)} : ${b2} centimes.`,
      note:`${c06_liste(10, D)} centimes, plus ${C} : ${b2} centimes.` + places(`0,${dx(D)}${cx(C)}`, [['0 euro'], [`${plu(D, 'dixième')} : ${10*D} centimes`, 'lh'], [`${plu(C, 'centième')} : ${plu(C, 'centime')}`, 'lc']])});
    await paie(b3, {but:`Paie ${EURO(b3)}.`, faux:Array(b3).fill(10), piege:A => A.nb(10) === b3 && !A.nb(1) ? `Tu as posé ${plu(b3, 'pièce')} de 10 centimes : ${EURO(10*b3)}. Je veux ${EURO(b3)} : regarde où est le ${b3}.` : '',
      indice:`Dans ${EURO(b3)}, le 0 dit : aucune pièce de 10 centimes. Le ${b3} est à la 2e place : ${plu(b3, 'pièce')} de 1 centime.`, montre:`0 pièce de 10 centimes, ${plu(b3, 'pièce')} de 1 centime : ${EURO(b3)}.`, dit:`${EURO(b3)} : ${plu(b3, 'centime')}.`,
      note:`Aucune pièce de 10 centimes : le zéro garde la place. ${EURO(b3)}, ce n’est pas 0,${b3} €.`});
    await paie(203, {pieces:[100, 10, 1], but:'Paie 2,03 €. Tu as maintenant la pièce de 1 euro.', faux:[100, 100, 10, 10, 10], piege:A => A.nb(100) === 2 && A.nb(10) === 3 && !A.nb(1) ? 'Tu as posé 2 euros et 3 pièces de 10 centimes : 2,30 €. Je veux 2,03 € : regarde où est le zéro.' : '',
      indice:'Avant la virgule : 2 euros. Puis 0 pièce de 10 centimes. Puis 3 pièces de 1 centime.', montre:'2 pièces de 1 euro, aucune pièce de 10 centimes, 3 pièces de 1 centime : 2,03 €.', dit:'2,03 € : 2 euros et 3 centimes.',
      note:'Avant la virgule : les euros.' + places(`2,${dx(0)}${cx(3)}`, [['2 euros'], ['0 dixième : 0 centime', 'lh'], ['3 centièmes : 3 centimes', 'lc']])}); },
    v => { if(v.b2 % 10 === 0) v.b2 += 4; if(v.b2 % 10 === Math.floor(v.b2/10)) v.b2 += v.b2 % 10 < 9 ? 1 : -1; }),

  /* Les vraies pièces : 20, 50, 5 et 2 centimes sont des raccourcis. Puis il lit un tas de vraies pièces et écrit le prix. */
  sc([], async S => { c06_seul(); [1, 2, 5, 10, 20, 50, 100, 200].forEach((c, i) => S.svg.append(c06_piece(50 + (i % 4)*80, 84 + Math.floor(i/4)*104, c, c >= 100 ? 31 : c >= 10 ? 27 : 23)));
    S.ask('Dans un porte-monnaie, il y a 8 sortes de pièces.'); S.note('Le nombre écrit dessus dit combien de centimes. Sauf sur deux pièces : 1 euro et 2 euros.'); await S.suite();
    S.vide(); c06_seul(); S.svg.append(c06_piece(170, 130, 20, 50));
    await quest(S, {q:'1 pièce de 20 centimes, c’est comme…', opts:[{h:'20 pièces de 10 centimes', v:'x1'}, {h:'2 pièces de 10 centimes', v:'b'}, {h:'2 pièces de 1 centime', v:'x2'}], fixe:true,
      apres:() => { S.svg.textContent = ''; S.svg.append(c06_piece(70, 130, 20, 36), tx(128, 141, '=', 'etiq', 32), c06_piece(196, 130, 10, 30), c06_piece(272, 130, 10, 30), tx(196, 190, '10', 'etiq', 18), tx(272, 190, '20', 'etiq', 18)); },
      oui:'10 + 10 = 20. La pièce de 20 centimes vaut 2 pièces de 10 centimes : 2 dixièmes d’euro. 0,20 €.',
      non:r => r === 'x1' ? '20 pièces de 10 centimes, ce serait 2 euros. Le 20 dit : 20 centimes. 10 + 10 = 20 : c’est 2 pièces de 10 centimes. 0,20 €.' : '2 pièces de 1 centime, ça fait 2 centimes seulement. 20 centimes : 10 + 10. C’est 2 pièces de 10 centimes. 0,20 €.'});
    S.vide(); c06_seul(); S.svg.append(c06_piece(170, 130, 50, 50));
    await quest(S, {q:'Et 1 pièce de 50 centimes ?', opts:[{h:'5 pièces de 1 centime', v:'x2'}, {h:'50 pièces de 10 centimes', v:'x1'}, {h:'5 pièces de 10 centimes', v:'b'}], fixe:true,
      apres:async () => { S.svg.textContent = ''; S.svg.append(c06_piece(170, 70, 50, 36), tx(170, 136, '=', 'etiq', 30)); for(let i = 0; i < 5; i++){ await S.wait(C06_T); S.svg.append(c06_piece(50 + i*60, 186, 10, 25), tx(50 + i*60, 240, 10*(i + 1), 'etiq', 18)); } },
      oui:'10, 20, 30, 40, 50. La pièce de 50 centimes vaut 5 pièces de 10 centimes : 5 dixièmes d’euro. 0,50 €.',
      non:r => r === 'x1' ? '50 pièces de 10 centimes, ce serait 5 euros. Compte de 10 en 10 jusqu’à 50 : 10, 20, 30, 40, 50. Il en faut 5.' : '5 pièces de 1 centime, ça fait 5 centimes seulement. Compte de 10 en 10 jusqu’à 50 : 10, 20, 30, 40, 50. C’est 5 pièces de 10 centimes.'});
    S.vide(); c06_seul(); S.svg.append(c06_piece(170, 130, 5, 46));
    await quest(S, {q:'Et 1 pièce de 5 centimes ?', opts:[{h:'5 pièces de 10 centimes', v:'x1'}, {h:'5 pièces de 1 centime', v:'b'}, {h:'1 pièce de 10 centimes', v:'x2'}], fixe:true,
      apres:async () => { S.svg.textContent = ''; cadre(S, 0, 236); S.svg.append(c06_piece(40, 60, 5, 28), tx(82, 70, '=', 'etiq', 28)); for(let i = 0; i < 5; i++){ await S.wait(C06_T); S.svg.append(c06_piece(118 + i*48, 60, 1, 20), tx(118 + i*48, 106, i + 1, 'etiq', 18)); }
        S.svg.append(c06_piece(40, 176, 2, 25), tx(82, 186, '=', 'etiq', 28)); for(let i = 0; i < 2; i++){ await S.wait(C06_T); S.svg.append(c06_piece(118 + i*48, 176, 1, 20), tx(118 + i*48, 222, i + 1, 'etiq', 18)); } },
      oui:'Elle vaut 5 pièces de 1 centime. La pièce de 2 : 2 pièces de 1 centime. Leur place : la 2e après la virgule.',
      non:r => r === 'x1' ? '5 pièces de 10 centimes, ça fait 50 centimes. Ici, il faut 5 pièces de 1 centime. Et pour la pièce de 2 : 2 pièces de 1 centime.' : '1 pièce de 10 centimes, c’est trop. Ici, il faut 5 pièces de 1 centime. Et pour la pièce de 2 : 2 pièces de 1 centime.'});
    await c06_lis(S, [20, 5, 2], {but:'Trois vraies pièces. Combien d’argent ? Écris le prix.', faux:[0, 7, 2], indice:'20, puis 25, puis 27 centimes. C’est 2 pièces de 10 et 7 pièces de 1.', montre:'27 centimes : 0,27 €.',
      note:'La pièce de 20 vaut 2 pièces de 10. Les pièces de 5 et de 2 valent 7 pièces de 1. 27 centimes : 0,27 €.'}); }, undefined, 'vraies'),

  /* Vraie vie 1 : la boulangerie. Deux tas de vraies pièces à écrire (dont 1 € + 5 c = 1,05 €), puis il paie 0,85 € comme il veut. */
  sc([], async S => { c06_seul();
    await c06_lis(S, [50, 10, 2, 2], {but:'Dans ta main : 4 pièces. Combien d’argent ? Écris le prix.', faux:[0, 4, 6], indice:'Compte en montant : 50, puis 60. Puis 62, puis 64 centimes.', montre:'64 centimes : 0,64 €.',
      note:'50 et 10 : 6 pièces de 10 centimes. 2 et 2 : 4 pièces de 1 centime. 64 centimes : 0,64 €.'});
    await c06_lis(S, [100, 5], {but:'Et là : 1 euro et 5 centimes. Écris le prix.', faux:[1, 5, 0], piege:A => A.e() === 1 && A.d() === 5 && A.c() === 0 ? 'Tu as écrit 1,50 € : ça, c’est 1 euro et 50 centimes. La pièce de 5 centimes vaut 5 pièces de 1 centime : regarde sa boîte.' : '',
      indice:'1 euro : avant la virgule. Aucune pièce de 10 centimes : 0. 5 centimes : à la 2e place.', montre:'1 euro, 0 pièce de 10 centimes, 5 centimes : 1,05 €.',
      note:'1 euro et 5 centimes : 1,05 €. Le zéro garde la place des pièces de 10. Sans lui : 1,5 €, c’est 1 euro et 50 centimes.'});
    S.vide(); c06_seul(); const A = c06_bourse(S, {pieces:[50, 20, 10, 5, 2, 1], but:85, compte:true, max:15, faux:[50, 20, 20, 5]});
    await essaie(S, A, {but:'À la boulangerie : un pain au chocolat à 0,85 €. Paie avec les pièces que tu veux.', nomme:() => !A.n() ? 'Tu n’as posé aucune pièce. Je veux 0,85 €.' : `Tu as posé ${A.tas().join(' + ')} : ${plu(A.total(), 'centime')}. Je veux 0,85 € : 85 centimes. ${A.total() > 85 ? 'C’est trop : enlève une pièce.' : 'Il en manque : ajoute une pièce.'}`,
      indice:'Commence par la pièce de 50. Ajoute des pièces plus petites. Lis le compte sous chaque pièce. Arrête-toi à 85.', montre:'50, puis 70, puis 80, puis 85 centimes : 0,85 €.'});
    S.ask('Tu as payé 0,85 € : 85 centimes.', true); S.note(`Oui. Tu as posé ${A.tas().join(' + ')}. Il y a plusieurs façons de payer : toutes font 85 centimes.`); await S.suite(); }, undefined, 'monnaie'),

  /* Le même orange, recoupé : 3 dixièmes = 30 centièmes, donc 0,3 = 0,30. C'est lui qui recoupe. Puis 42 cases (4 colonnes et 2 cases), puis il colorie 0,07. */
  sc([], async S => { c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 292); const G = c06_carre({x:70, y:46, c:200, n:30}), lab = tx(170, 284, '3 colonnes orange', 'etiq', 18), hits = s('g'); S.svg.append(G.g, lab, hits);
    [0, 1, 2].forEach(i => S.svg.append(c06_piece(80 + i*20, 22, 10, 9.5))); let libre = true;
    S.ask('Voici 0,3 € : 3 pièces de 10 centimes.'); S.note('3 colonnes orange : 3 dixièmes d’euro.'); await S.suite(); c06_net();
    const coupes = () => [0, 1, 2].filter(i => G.cut[i] === 10).length, maj = () => { let k = 0; [0, 1, 2].forEach(i => { G.sous[i] = G.cut[i] === 10 ? 10*++k : ''; }); G.draw(); lab.textContent = coupes() ? `${c06_liste(10, coupes())} petites cases` : '3 colonnes orange'; };
    [0, 1, 2].forEach(i => { const r = s('rect', {x:70 + i*20, y:46, width:20, height:200, style:'fill:transparent;cursor:pointer'}); c06_btn(S, r, `Recouper la colonne ${i + 1}`, () => { if(!libre) return; G.cut[i] = G.cut[i] === 10 ? 1 : 10; maj(); }); hits.append(r); });
    const A = {vide(){ [0, 1, 2].forEach(i => G.cut[i] = 1); maj(); }, ok:() => coupes() === 3, gagne(){ [0, 1, 2].forEach(i => G.cut[i] = 10); maj(); }, rate(){ G.cut[0] = 10; G.cut[1] = G.cut[2] = 1; maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; hits.remove(); }}; S.at = c06_vierge(A);
    await essaie(S, A, {but:'Touche chaque colonne orange pour la recouper en 10.', nomme:() => `${plu(coupes(), 'colonne')} recoupée${coupes() > 1 ? 's' : ''} sur 3. Touche les autres colonnes orange.`,
      indice:'Touche une colonne orange : elle se recoupe en 10 petites cases.', montre:'3 colonnes recoupées : 10, 20, 30 petites cases orange.'});
    await quest(S, {q:'Tu as recoupé. L’orange a-t-il grandi ?', opts:[{h:'Oui', v:'x1'}, {h:'Non', v:'b'}], fixe:true, apres:() => { lab.textContent = '3 dixièmes = 30 centièmes'; },
      oui:`Les mêmes 3 colonnes. Seul le compte change : 3 dixièmes, ou 30 centièmes. ${fr(3, 10)} = ${frp(30, 100, '.')}`, non:() => `Regarde l’orange : il n’a pas bougé. On a seulement tracé des traits. 3 grandes parts, ou 30 petites : la même quantité. ${fr(3, 10)} = ${frp(30, 100, '.')}`});
    S.vide(); c06_seul(); cadre(S, 0, 200); c06_pose(S, [{e:0, d:3, c:null, mot:'3 dixièmes'}, {e:0, d:3, c:0, mot:'0 centième en plus'}], {u:'euros'});
    S.ask('Deux écritures, une seule quantité.'); S.note('0,30 : 3 dixièmes, et 0 centième. Le zéro dit : rien de plus. 0,3 = 0,30.'); await S.suite();
    S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 292); const H = c06_carre({x:70, y:30, c:200, n:42, cut:10}), l2 = tx(170, 276, '', 'etiq', 18); S.svg.append(H.g, l2);
    await quest(S, {q:'Combien de petites cases orange ?', opts:['6', '42', '402'], bon:'42', fixe:true,
      apres:async () => { for(let i = 0; i < 4; i++){ await S.wait(C06_T); H.sous[i] = 10*(i + 1); H.draw(); } await S.wait(C06_T); H.sous[4] = '+2'; H.draw(); l2.textContent = '40 + 2 = 42 cases sur 100'; },
      oui:'4 colonnes : 10, 20, 30, 40 cases. Plus 2 : 42 cases sur 100. Ça s’écrit 0,42.' + places(`0,${dx(4)}${cx(2)}`, [['0 unité'], ['4 dixièmes : 40 centièmes', 'lh'], ['2 centièmes', 'lc']]),
      non:r => (r === '6' ? 'Tu as peut-être compté 4 colonnes et 2 cases : 4 + 2. Mais une colonne, c’est 10 cases : 10, 20, 30, 40. Plus 2 : 42 cases sur 100. Ça s’écrit 0,42.' : '402, c’est trop : le carré n’a que 100 cases. 4 colonnes : 10, 20, 30, 40 cases. Plus 2 : 42 cases sur 100. Ça s’écrit 0,42.')});
    S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 10, 262); const K = c06_carre({x:70, y:24, c:200, n:0, cut:10}), l3 = tx(170, 250, '', 'etiq', 18); S.svg.append(K.g, l3); let a = 0, b = 0; const mj = () => { K.n = 10*a + b; K.draw(); l3.textContent = `${plu(a, 'colonne')}, ${plu(b, 'case')}`; };
    $('outils').classList.add('deux'); const ca = S.compteur({id:'A', min:0, max:9, val:0, mot:'colonnes', on:x => { a = x; mj(); }}), cb = S.compteur({id:'B', min:0, max:9, val:0, mot:'cases en plus', on:x => { b = x; mj(); }});
    const A3 = {vide(){ ca.set(0); cb.set(0); }, ok:() => a === 0 && b === 7, gagne(){ ca.set(0); cb.set(7); }, rate(){ ca.set(7); cb.set(0); }, hasard(){ A3.rate(); }, fige(){ ca.bloque(true); cb.bloque(true); }}; S.at = c06_vierge(A3);
    await essaie(S, A3, {but:'Colorie 0,07 € sur le carré. Règle les colonnes, puis les cases en plus.', nomme:() => a === 7 && !b ? 'Là, 7 colonnes : 7 dixièmes, 0,70 €. Je veux 0,07 € : regarde où est le 7.' : `Là, ${plu(a, 'colonne')} et ${plu(b, 'case')} : ${EURO(10*a + b)}. Je veux 0,07 €.`,
      indice:'Dans 0,07, il y a 0 à la place des dixièmes : aucune colonne. Le 7 est à la 2e place : 7 petites cases.', montre:'0 colonne, 7 petites cases : 0,07.'});
    S.vide(); c06_seul(); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:'Le plus grand : 0,07 ou 0,7 ?', opts:[{h:'0,07', v:'x'}, {h:'0,7', v:'b'}], fixe:true, apres:async () => { S.svg.textContent = ''; await c06_deux(S, 7, 70, '0,07', '0,7', {anime:true}); },
      oui:'0,7 : 7 colonnes, 70 petites cases. 0,07 : 7 petites cases seulement. Le zéro pousse le 7 d’une place : il devient bien plus petit.'}); }, undefined, 'recoupe'),

  /* 3. LE piège : le plus long n'est pas le plus grand. Le pari, puis la méthode (même nombre de chiffres), puis trois duels où il ajoute lui-même le zéro. Dans le 2e, c'est le plus long qui gagne. */
  sc([p('d', 'Premier prix : dixièmes', 1, 9, 3, {aff:x => '0,' + x + ' €'}), pCent('c', 'Deuxième prix', 25)], async (S, v) => { const {d, c} = v, D = Math.floor(c/10), C = c % 10, un = 10*d > c, A = `0,${d} €`, B = `0,${CC(c)} €`; c06_seul();
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:'Le plus d’argent, c’est…', opts:[{h:A, v:un ? 'b' : 'x'}, {h:B, v:un ? 'x' : 'b'}], fixe:true, apres:async () => { S.svg.textContent = ''; await c06_deux(S, 10*d, c, `0,${d} = 0,${d}0`, `0,${CC(c)}`, {anime:true, cents:true}); },
      oui:`0,${d} €, c’est 0,${d}0 € : ${10*d} centimes. 0,${CC(c)} € : ${c} centimes. ${Math.max(10*d, c)}, c’est plus que ${Math.min(10*d, c)}.`,
      non:() => un ? `Tu as peut-être vu que ${c} est plus grand que ${d}. Mais 0,${d}, c’est 0,${d}0 : ${10*d} centimes, contre ${c}.` : ''});
    S.vide(); c06_seul(); cadre(S, 0, 200); const T = c06_pose(S, [{e:0, d, c:null}, {e:0, d:D, c:C}], {u:'euros'});
    S.ask('Le nombre le plus long n’est pas toujours le plus grand.'); S.note('La méthode : d’abord, le même nombre de chiffres après la virgule. J’ajoute un zéro tout à droite.'); await S.suite();
    T.rows[0].c = 0; T.rows[0].mot = 10*d + ' centimes'; T.rows[1].mot = c + ' centimes'; T.draw(); S.ask('Ensuite, je compare.', true); S.note(`0,${d} devient 0,${d}0. On compare ${10*d} et ${c} : ${Math.max(10*d, c)}, c’est plus.`); await S.suite();
    await c06_duel(S, {court:[0, 6], long:[0, 4, 5], q:'À toi : 0,6 et 0,45.', fin:'Encore un nombre long qui perd.'});
    await c06_duel(S, {court:[0, 2], long:[0, 2, 7], q:'Encore : 0,2 et 0,27.', fin:'Ici, c’est le plus long qui gagne. On ne devine pas avec la longueur : on met le même nombre de chiffres.'});
    await c06_duel(S, {court:[0, 5], long:[0, 0, 8], seul:true, q:'Un dernier, sans le tableau. Ajoute le zéro dans ta tête. Le plus grand ?', fin:'Dans 0,08, le zéro pousse le 8 chez les centièmes : 8 petites cases seulement.'}); },
    v => pasPareil(v, 'd', 'c')),

  /* 4. La place du chiffre (0,5 et 0,05), puis 0,5 = 0,50 recoupé sous ses yeux, puis LA règle, dite en entier : « après la virgule, tout à droite ». Et quatre cas pour la mettre à l'épreuve, dont 2 et 20. */
  sc([p('k', 'Le chiffre', 1, 9, 5)], async (S, v) => { const k = v.k, a = `0,${k}`, z = `0,0${k}`, az = `0,${k}0`; c06_seul();
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`${a} € ou ${z} € : lequel vaut le plus ?`, opts:[{h:'Pareil', v:'x2'}, {h:`${z} €`, v:'x1'}, {h:`${a} €`, v:'b'}], fixe:true,
      apres:() => { S.svg.textContent = ''; cadre(S, 0, 200); c06_pose(S, [{e:0, d:k, c:null, pieces:Array(k).fill(10)}, {e:0, d:0, c:k, pieces:Array(k).fill(1)}], {u:'euros'}); },
      oui:`${a} € : ${plu(k, 'pièce')} de 10 centimes, ${10*k} centimes. ${z} € : ${plu(k, 'pièce')} de 1 centime, ${plu(k, 'centime')}. La place du chiffre change tout.`,
      non:r => r === 'x2' ? `Pas pareil : regarde les pièces. Dans ${z}, le zéro pousse le ${k} d’une place : ${plu(k, 'pièce')} de 1 centime. Dans ${a} : ${plu(k, 'pièce')} de 10 centimes.` : `${z} a plus de chiffres. Mais son ${k} compte des pièces de 1 centime : ${plu(k, 'centime')}. Dans ${a}, le ${k} compte des pièces de 10 centimes : ${10*k} centimes.`});
    S.vide(); c06_seul(); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`${a} ou ${az} : lequel vaut le plus ?`, opts:[{h:az, v:'x1'}, {h:'Pareil', v:'b'}, {h:a, v:'x2'}], fixe:true,
      apres:async () => { S.svg.textContent = ''; S.svg.classList.add('stable'); cadre(S, 0, 292); const G = c06_carre({x:70, y:34, c:200, n:10*k}), lab = tx(170, 280, `${a} : ${plu(k, 'dixième')}`, 'etiq', 18); S.svg.append(G.g, lab);
        await S.wait(200); for(let i = 0; i < k; i++){ await S.wait(C06_T); G.cut[i] = 10; G.sous[i] = 10*(i + 1); G.draw(); } lab.textContent = `${az} : ${10*k} centièmes`; },
      oui:`Les mêmes ${plu(k, 'colonne')}, recoupées : ${c06_liste(10, k)} petites cases. ${plu(k, 'dixième')} = ${10*k} centièmes. ${a} = ${az}.`,
      non:r => r === 'x1' ? `Tu as peut-être lu « ${k}0 » : plus grand que ${k}. Mais regarde : l’orange n’a pas grandi. ${az}, c’est ${plu(k, 'dixième')} et 0 centième : rien de plus que ${a}.` : `Regarde : l’orange est le même. ${az}, c’est ${plu(k, 'dixième')} et 0 centième : rien de moins que ${a}.`});
    S.vide(); c06_seul(); cadre(S, 0, 262); c06_pose(S, [{e:0, d:k, c:null, mot:`${10*k} centimes`}, {e:0, d:k, c:0, mot:`${10*k} centimes`}, {e:0, d:0, c:k, mot:plu(k, 'centime')}], {u:'euros'});
    S.ask('Le zéro : où est-il ?'); S.note(`Après la virgule, un zéro <b>tout à droite</b> ne change rien : ${a} = ${az}. Un zéro ailleurs change tout : ${z}, ce n’est pas ${a}.`); await S.suite();
    const cas = async (x, y, pareil, dessin, oui, non) => { S.vide(); c06_seul(); S.svg.append(tx(80, 166, x, 'etiq', 46), tx(170, 162, '?', 'etiq doux', 36), tx(260, 166, y, 'etiq', 46));
      await quest(S, {q:`${x} et ${y} : pareil, ou pas pareil ?`, opts:['Pareil', 'Pas pareil'], bon:pareil ? 'Pareil' : 'Pas pareil', fixe:true, apres:() => { S.svg.textContent = ''; dessin(); }, oui, non:() => non}); };
    await cas('2', '20', false, () => { cadre(S, 70, 230); c06_billes(S, 88, 2); c06_billes(S, 252, 20); S.svg.append(tx(88, 206, '2', 'etiq', 34), tx(252, 206, '20', 'etiq', 34)); },
      'Ici, il n’y a pas de virgule. Le zéro pousse le 2 d’une place : 20, c’est 2 paquets de 10. La règle du zéro ne marche qu’après la virgule.',
      'Le zéro qui ne change rien, c’est seulement après la virgule. Ici, pas de virgule : 20, c’est 2 paquets de 10. Bien plus que 2.');
    await cas('0,7', '0,70', true, () => c06_deux(S, 70, 70, '0,7', '0,70', {gauche:1}), 'Après la virgule, le zéro est tout à droite : 0 centième en plus. 0,7 = 0,70.', 'Regarde l’orange : le même des deux côtés. 0,70, c’est 7 dixièmes et 0 centième.');
    await cas('0,4', '0,04', false, () => c06_deux(S, 40, 4, '0,4', '0,04', {gauche:1}), 'Ce zéro-là n’est pas tout à droite : il est au milieu. Il pousse le 4 chez les centièmes. 0,04 est bien plus petit.', 'Ce zéro est au milieu, pas tout à droite. Il pousse le 4 d’une place : 4 colonnes d’un côté, 4 petites cases de l’autre.');
    await cas('1,60', '1,6', true, () => { c06_deux(S, 60, 60, '1,60', '1,6', {droite:1, y:70, c:120}); S.svg.append(c06_piece(92, 36, 100, 20), c06_piece(248, 36, 100, 20)); },
      'Après la virgule, le zéro tout à droite ne change rien. 1 euro et 6 dixièmes des deux côtés : 1,60 = 1,6.', 'Regarde : 1 euro et 6 colonnes des deux côtés. Le zéro tout à droite, après la virgule, ne change rien.'); }),

  /* une pause : c'est un long chapitre */
  sc([], async S => { c06_seul(); cadre(S, 20, 230); S.svg.append(c06_piece(92, 116, 50, 44), c06_piece(248, 116, 5, 34), tx(92, 196, '0,5 €', 'etiq', 26), tx(248, 196, '0,05 €', 'etiq', 26));
    S.ask('La moitié du chapitre est faite. Tu peux faire une pause.'); S.note('Ta page est gardée. Pour t’arrêter, touche la croix, en haut. Tu reprendras ici.'); await S.suite('Je continue'); }, undefined, 'pause'),

  /* 5. Chaque chiffre a sa place. Il parie sur un chiffre, puis il écrit lui-même un prix avec un zéro au milieu. */
  sc([p('e', 'Euros', 1, 5, 2), p('d', 'Dixièmes', 1, 9, 4), p('c', 'Centièmes', 1, 9, 7)], async (S, v) => { const {e, d, c} = v; c06_seul(); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`Dans ${e},${d}${c} €, le ${d} vaut…`, opts:[{h:plu(d, 'centime'), v:'x1'}, {h:`${10*d} centimes`, v:'b'}, {h:plu(d, 'euro'), v:'x2'}], fixe:true,
      apres:() => { S.svg.textContent = ''; cadre(S, 0, 184); c06_cases(S, {e, d, c, chiffres:true}); },
      oui:`Le ${d} est juste après la virgule : ${plu(d, 'pièce')} de 10 centimes. ${c06_liste(10, d)} : ${10*d} centimes.` + places(`${e},${dx(d)}${cx(c)}`, [[plu(e, 'euro')], [`${plu(d, 'dixième')} : ${10*d} centimes`, 'lh'], [`${plu(c, 'centième')} : ${plu(c, 'centime')}`, 'lc']]),
      non:r => (r === 'x1' ? `${plu(d, 'centime')}, ce serait un ${d} à la 2e place. Ici, le ${d} est juste après la virgule : ${plu(d, 'pièce')} de 10 centimes. ${c06_liste(10, d)} : ${10*d} centimes.` : `Les euros sont avant la virgule : c’est le ${e}. Le ${d} est juste après : ${plu(d, 'pièce')} de 10 centimes. ${c06_liste(10, d)} : ${10*d} centimes.`)});
    S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 232); const A = c06_cases(S, {e:2, d:0, c:6, ecris:true, faux:[2, 6, 0]});
    await essaie(S, A, {but:'Dans les boîtes : 2 pièces de 1 euro et 6 pièces de 1 centime. Écris le prix.', nomme:() => A.d() === 6 && !A.c() ? 'Tu as écrit 2,60 € : ça, c’est 6 pièces de 10 centimes. Ici, la boîte des pièces de 10 est vide.' : `Tu as écrit ${A.lu()}. Compte les pièces de chaque boîte.`,
      indice:'2 euros : avant la virgule. Aucune pièce de 10 centimes : écris 0. 6 pièces de 1 centime : écris 6 à la 2e place.', montre:'2 euros, 0 pièce de 10 centimes, 6 centimes : 2,06 €.'});
    S.ask('2,06 € : 2 euros et 6 centimes.', true); S.note('Oui. La boîte du milieu est vide : on écrit 0. Sans ce zéro, on lirait 2,6 € : 2 euros et 60 centimes.'); await S.suite(); },
    v => { if(v.d === v.e) v.d = v.d % 9 + 1; while(v.c === v.d || v.c === v.e) v.c = v.c % 9 + 1; }),

  /* Vraie vie 2 : lire une étiquette. « 2 euros 50 », le prix écrit 3,5 €, le bonbon à 0,05 €. Puis il écrit lui-même « 1 euro et 8 centimes ». */
  sc([], async S => { c06_seul(); const ecran = t => { S.svg.append(c06_etiq(170, 110, t)); };
    ecran('2,50 €');
    await quest(S, {q:'Une étiquette, au magasin. Comment dit-on ce prix ?', opts:['2 euros et 5 centimes', '2 euros et 50 centimes', '250 euros'], bon:'2 euros et 50 centimes', fixe:true,
      apres:() => { S.svg.append(c06_piece(104, 214, 100, 26), c06_piece(164, 214, 100, 26), c06_piece(236, 214, 50, 24)); },
      oui:'Avant la virgule : les euros. Après la virgule : les centimes. On dit aussi : « 2 euros 50 ».',
      non:r => r === '250 euros' ? 'La virgule sépare : 2 euros avant, 50 centimes après. On dit : « 2 euros 50 ».' : 'Le 5 est juste après la virgule : 5 pièces de 10 centimes. 10, 20, 30, 40, 50 centimes. On dit : « 2 euros 50 ».'});
    S.note('Au magasin, un prix a toujours 2 chiffres après la virgule : 2,50 €, et pas 2,5 €.'); await S.suite();
    S.vide(); c06_seul(); S.svg.append(c06_ardoise(170, 100, '3,5 €'));
    await quest(S, {q:'Ici, le prix est écrit à la main : 3,5 €. C’est 3 euros et…', opts:['50 centimes', '35 centimes', '5 centimes'], bon:'50 centimes', fixe:true,
      apres:() => { [0, 1, 2].forEach(i => S.svg.append(c06_piece(70 + i*54, 214, 100, 24))); S.svg.append(c06_piece(256, 214, 50, 23)); },
      oui:'3,5 € = 3,50 €. Le 5 est juste après la virgule : 5 pièces de 10 centimes. 50 centimes.',
      non:r => r === '5 centimes' ? '5 centimes, ça s’écrirait 3,05 €. Ici, le 5 est juste après la virgule : 5 pièces de 10 centimes. 3,5 € = 3,50 €.' : 'Le 3 est avant la virgule : ce sont les euros. Après la virgule, il reste le 5 : 5 pièces de 10 centimes. 3,5 € = 3,50 €.'});
    S.vide(); c06_seul(); ecran('0,05 €');
    await quest(S, {q:'Un bonbon. Comment dit-on ce prix ?', opts:['5 centimes', '5 euros', '50 centimes'], bon:'5 centimes', fixe:true, apres:() => { S.svg.append(c06_piece(170, 214, 5, 24)); },
      oui:'0 euro. 0 pièce de 10 centimes. 5 centimes : une seule petite pièce.', non:r => r === '5 euros' ? 'Avant la virgule, il y a 0 : aucun euro. Le 5 est à la 2e place après la virgule : 5 centimes.' : '50 centimes, ça s’écrirait 0,50 €. Ici, le zéro pousse le 5 à la 2e place : 5 centimes.'});
    S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 232); const A = c06_cases(S, {but:108, ecris:true, faux:[1, 8, 0]});
    await essaie(S, A, {but:'Le pain coûte 1 euro et 8 centimes. Écris le prix pour l’étiquette.', nomme:() => A.e() === 1 && A.d() === 8 && !A.c() ? 'Tu as écrit 1,80 € : ça se dit « 1 euro 80 ». Pour 8 centimes, le 8 va à la 2e place.' : `Tu as écrit ${A.lu()}. Je veux 1 euro et 8 centimes.`,
      indice:'1 euro : avant la virgule. 8 centimes : moins de 10. Donc 0 à la 1re place, et 8 à la 2e place.', montre:'1 euro, 0 pièce de 10 centimes, 8 centimes : 1,08 €.'});
    A.remplis(); S.ask('1,08 € : 1 euro et 8 centimes.', true); S.note('Oui. Moins de 10 centimes : il faut un zéro juste après la virgule. Lui, il compte.'); await S.suite(); }, undefined, 'lire'),

  /* 6. Le pont avec les fractions : la moitié d'abord, puis la moitié de la moitié. Il partage, il compte 25, 50, 75, 100. */
  sc([], async S => { c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 292); const G = c06_carre({x:70, y:26, c:200, cut:10}), lab = tx(170, 276, '1 euro : 100 centimes', 'etiq', 18); G.cases = new Set(); S.svg.append(G.g, lab); const colonne = i => { for(let j = 0; j < 10; j++) G.cases.add(10*i + j); };
    await quest(S, {q:'Partage 1 euro entre 2 amis. Chacun a pareil. Combien de centimes chacun ?', opts:['20', '2', '50'], bon:'50', fixe:true,
      apres:async () => { G.croix = 1; G.draw(); for(let i = 0; i < 5; i++){ await S.wait(C06_T); colonne(i); G.sous[i] = 10*(i + 1); G.draw(); } lab.textContent = '50 centimes chacun : la moitié'; },
      oui:'La moitié des colonnes : 10, 20, 30, 40, 50. Chacun a 50 centimes : 0,50 €. C’est la moitié d’un euro.',
      non:r => r === '2' ? 'Il y a 2 amis. Mais chacun reçoit la moitié des 100 centimes. Compte les colonnes : 10, 20, 30, 40, 50 centimes.' : 'Compte les colonnes d’une moitié : 10, 20, 30, 40, 50. Chacun a 50 centimes.'});
    S.note(`Tu le savais déjà : 0,5, c’est ${fr(1, 2)}. Et 0,5 = 0,50.`); await S.suite(); c06_net(); S.vif(''); G.cases.clear(); G.sous = []; G.croix = 2; G.draw(); lab.textContent = '4 parts égales';
    await quest(S, {q:'Maintenant, 4 amis : on recoupe chaque moitié en 2. Combien de centimes chacun ?', opts:['25', '4', '40'], bon:'25', fixe:true,
      apres:async () => { for(let i = 0; i < 5; i++){ await S.wait(C06_T); for(let j = 0; j < 5; j++) G.cases.add(10*i + j); G.draw(); lab.textContent = c06_liste(5, i + 1) + (i === 4 ? ' centimes' : ''); } },
      oui:'Dans une part : 5 colonnes de 5 cases. 5, 10, 15, 20, 25. Chacun a 25 centimes : 0,25 €.',
      non:r => r === '4' ? 'Il y a 4 amis. Mais chacun reçoit une part des 100 centimes. Compte une part : 5, 10, 15, 20, 25 centimes.' : 'La moitié de 50, c’est dur de tête. Alors compte sur le dessin : 5, 10, 15, 20, 25. Chacun a 25 centimes.'});
    c06_net(); G.cases.clear(); G.draw(); lab.textContent = '25 centimes par part'; const Q = c06_quarts(S, G, lab);
    await essaie(S, Q, {but:'Donne sa part à chaque ami : touche les 4 parts, une par une.', nomme:() => `${plu(Q.k(), 'part')} donnée${Q.k() > 1 ? 's' : ''} : ${25*Q.k()} centimes. Il reste ${plu(4 - Q.k(), 'ami')} à servir.`, indice:'Touche une part blanche du carré : elle devient orange.', montre:'4 parts de 25 centimes : 25, 50, 75, 100.'});
    S.ask('25, 50, 75, 100.', true); S.note('Oui. 4 parts de 25 centimes font 100 centimes : 1 euro. 1 part sur 4 : un quart d’euro.'); await S.suite(); c06_net(); Q.garde(1); lab.textContent = '25 cases sur 100';
    await quest(S, {q:'Alors 0,25 €, c’est quelle part d’un euro ?', opts:[{h:fr(1, 25), v:'x1'}, {h:fr(2, 5), v:'x2'}, {h:fr(1, 4), v:'b'}], fixe:true,
      oui:`1 part, quand on coupe l’euro en 4 parts égales. 25 cases sur 100 : ${fr(25, 100)} = ${frp(1, 4, '.')}`,
      non:r => r === 'x1' ? `${fr(1, 25)} : il faudrait couper l’euro en 25 parts. Ici, il est coupé en 4. 25 cases sur 100 : ${fr(25, 100)} = ${frp(1, 4, '.')}` : `Dans 0,25, le 2 et le 5 sont des chiffres de place. Pas 2 parts sur 5. L’euro est coupé en 4 : ${fr(25, 100)} = ${frp(1, 4, '.')}`});
    c06_net(); S.vif(''); G.croix = 0; G.cases = new Set(Array.from({length:25}, (_, i) => i)); G.draw(); lab.textContent = '2 colonnes et 5 cases';
    S.ask('0,25, tu l’as déjà vu comme ça : 2 dixièmes et 5 centièmes.', true); await S.bouton('Ranger en carré');
    for(const [de, vers] of [[5, 30], [15, 40]]){ await S.wait(300); for(let j = 0; j < 5; j++){ G.cases.delete(de + j); G.cases.add(vers + j); } G.draw(); } G.croix = 2; G.draw(); lab.textContent = 'les mêmes 25 cases';
    S.note('Les mêmes 25 cases, rangées autrement. Elles remplissent 1 part sur 4 : un quart.'); await S.suite(); c06_net(); G.cases.clear(); G.draw(); lab.textContent = '';
    await quest(S, {q:'Et 0,75 € ? Quelle part d’un euro ?', opts:[{h:fr(7, 5), v:'x1'}, {h:fr(3, 4), v:'b'}, {h:fr(1, 75), v:'x2'}], fixe:true,
      apres:async () => { for(let q = 0; q < 3; q++){ await S.wait(C06_T); Q.pose(q + 1); } lab.textContent = '25, 50, 75 centimes'; },
      oui:`25, 50, 75 : 3 parts de 25 centimes. 3 quarts d’euro : ${fr(75, 100)} = ${frp(3, 4, '.')}`,
      non:r => r === 'x1' ? `Dans 0,75, le 7 et le 5 sont des chiffres de place. Compte les parts : 25, 50, 75. 3 parts sur 4 : ${fr(75, 100)} = ${frp(3, 4, '.')}` : `${fr(1, 75)} : il faudrait couper l’euro en 75 parts. Compte les parts de 25 centimes : 25, 50, 75. 3 sur 4 : ${frp(3, 4, '.')}`});
    c06_net(); S.vif(''); G.cases.clear(); Q.pose(0); lab.textContent = '';
    await quest(S, {q:'Dans l’autre sens : un quart d’euro, ça s’écrit…', opts:['0,4 €', '1,4 €', '0,25 €'], bon:'0,25 €', fixe:true, apres:() => { Q.pose(1); lab.textContent = '1 part sur 4 : 25 centimes'; },
      oui:'1 part sur 4 : 25 centimes. 2 pièces de 10 et 5 pièces de 1 : 0,25 €.',
      non:r => r === '0,4 €' ? '0,4 €, c’est 40 centimes. Un quart, c’est 25 centimes : 0,25 €.' : '1,4 €, c’est plus que 1 euro. Un quart, c’est 25 centimes : 0,25 €.'}); }),

  /* 7. Dans sa vie : le moins cher. Le pari, puis trois prix où il ajoute lui-même le zéro. Dans le dernier, c'est le prix le plus court le moins cher. */
  sc([p('e', 'Euros (les deux prix)', 1, 5, 1), p('d', 'Premier prix : dixièmes', 1, 9, 5), p('c', 'Deuxième prix : centimes', 11, 99, 45, {gros:10})], async (S, v) => { const {e, d, c} = v, un = 10*d < c, p1 = `${e},${d} €`, p2 = `${e},${CC(c)} €`; c06_seul();
    S.svg.append(c06_ardoise(90, 130, p1, 142, 30), c06_ardoise(250, 130, p2, 142, 30));
    await quest(S, {q:'Au marché, les prix sont écrits à la main. Deux stylos pareils : lequel est le moins cher ?', opts:[{h:p1, v:un ? 'b' : 'x'}, {h:p2, v:un ? 'x' : 'b'}], fixe:true,
      apres:async () => { S.svg.textContent = ''; cadre(S, 12, 246); for(let i = 0; i < e; i++) S.svg.append(c06_piece(92 + (i - (e - 1)/2)*26, 30, 100, 12), c06_piece(248 + (i - (e - 1)/2)*26, 30, 100, 12)); await c06_deux(S, 10*d, c, `${e},${d} € = ${e},${d}0 €`, p2, {anime:true, y:52, c:130, cents:true}); },
      oui:`${p1}, c’est ${e},${d}0 €. Autant d’euros. Alors on regarde les centimes : ${10*d} contre ${c}.`,
      non:() => un ? '' : `Tu as peut-être lu ${d} contre ${c}. Mais ${p1}, c’est ${e},${d}0 € : ${10*d} centimes, contre ${c}.`});
    await c06_duel(S, {court:[2, 3], long:[2, 2, 8], u:' €', cher:true, q:'Des pommes, sur deux ardoises : 2,3 € et 2,28 €.', fin:'2 centimes de moins : c’est peu, mais c’est moins cher.'});
    await c06_duel(S, {court:[1, 1], long:[1, 0, 5], u:' €', cher:true, q:'Une baguette, sur deux ardoises : 1,1 € et 1,05 €.', fin:'1,05 € : 1 euro et 5 centimes seulement.'});
    await c06_duel(S, {court:[0, 9], long:[0, 9, 5], u:' €', cher:true, seul:true, q:'Un jus de fruits : 0,9 € ou 0,95 €. Cette fois, sans le tableau. Le moins cher ?', fin:'Ici, c’est le prix le plus court le moins cher. On ne devine pas : on ajoute le zéro, puis on compare.'}); },
    v => pasPareil(v, 'd', 'c')),

  /* Hors de l'argent : le mètre. « Centi » veut dire cent. Le même piège avec des longueurs. */
  sc([], async S => { c06_seul(); S.svg.classList.add('stable'); cadre(S, 36, 232); const M = c06_metre(S, 136), haut = s('g'); S.svg.append(haut);
    S.ask('Voici 1 mètre. Il est coupé en 100 centimètres.'); S.note('« Centi » veut dire cent. 100 centimes dans 1 euro. 100 centimètres dans 1 mètre.'); await S.suite(); c06_net();
    await quest(S, {q:'Alors 1 centimètre, c’est quelle part du mètre ?', opts:['Un dixième du mètre', 'Un centième du mètre', '100 mètres'], bon:'Un centième du mètre', fixe:true,
      apres:() => { haut.append(s('rect', {x:M.px(0), y:136, width:M.px(1) - M.px(0), height:40, style:'fill:var(--pris)'}), s('path', {d:`M${M.px(.5)},128 l-7,-14 l14,0Z`, class:'marque'}), tx(M.px(.5) - 6, 102, '1 centimètre = 0,01 m', 'etiq g', 17)); },
      oui:'1 mètre coupé en 100 : chaque centimètre est un centième de mètre. Ça s’écrit 0,01 m. Comme le centime pour l’euro.',
      non:r => r === '100 mètres' ? '100 mètres, c’est bien plus long. Il faut 100 centimètres pour faire 1 mètre : 1 centimètre est un centième de mètre. 0,01 m.' : 'Un dixième de mètre, c’est une grande part : 10 centimètres. 1 centimètre est un centième de mètre. 0,01 m.'});
    c06_net(); haut.textContent = '';
    await quest(S, {q:'Saut en longueur. Léa : 0,7 m. Tom : 0,65 m. Qui saute le plus loin ?', opts:['Tom', 'Léa', 'Pareil'], bon:'Léa', fixe:true,
      apres:async () => { const b1 = s('rect', {x:M.px(0), y:64, width:0, height:14, rx:4, style:'fill:var(--pris)'}), b2 = s('rect', {x:M.px(0), y:108, width:0, height:14, rx:4, style:'fill:var(--pris)'}); haut.append(b1, b2, tx(M.px(0), 58, 'Léa : 0,7 m = 0,70 m', 'etiq g', 15), tx(M.px(0), 102, 'Tom : 0,65 m', 'etiq g', 15));
        for(let i = 1; i <= 7; i++){ await S.wait(100); b1.setAttribute('width', M.px(10*i) - M.px(0)); b2.setAttribute('width', M.px(Math.min(65, 10*i)) - M.px(0)); }
        haut.append(s('line', {x1:M.px(70), y1:60, x2:M.px(70), y2:136, class:'mi'}), s('line', {x1:M.px(65), y1:104, x2:M.px(65), y2:136, class:'mi'})); },
      oui:'0,7 m, c’est 0,70 m : 70 centimètres. Tom : 65 centimètres. Léa saute 5 centimètres plus loin.',
      non:r => r === 'Tom' ? 'Tu as peut-être lu que 65 est plus grand que 7. Mais 0,7 m, c’est 0,70 m : 70 centimètres. Comme pour les euros.' : 'Presque pareil, mais pas tout à fait. 0,7 m, c’est 0,70 m : 70 centimètres. Tom : 65 centimètres.'});
    c06_net(); haut.textContent = '';
    await quest(S, {q:'Une sauterelle mesure 0,04 m. C’est…', opts:['4 centimètres', '4 mètres', '40 centimètres'], bon:'4 centimètres', fixe:true,
      apres:() => { haut.append(s('rect', {x:M.px(0), y:136, width:M.px(4) - M.px(0), height:40, style:'fill:var(--pris)'}), s('path', {d:`M${M.px(4)},128 l-7,-14 l14,0Z`, class:'marque'}), tx(M.px(4) - 10, 102, '0,04 m', 'etiq g', 17)); },
      oui:'0 dixième, 4 centièmes de mètre : 4 centimètres. 40 centimètres, ça s’écrirait 0,40 m.',
      non:r => r === '4 mètres' ? 'Avant la virgule, il y a 0 : aucun mètre entier. Le 4 est à la 2e place : 4 centièmes de mètre. 4 centimètres.' : '40 centimètres, ça s’écrirait 0,40 m. Ici, le zéro pousse le 4 à la 2e place : 4 centièmes de mètre. 4 centimètres.'}); }, undefined, 'metre')
];

/* ───────── les outils du chapitre 6 (préfixe c06_) ───────── */
/* « À toi d'abord » : pendant ces pages, les vues du bas se taisent (elles montraient la réponse et le mot « centièmes » avant l'heure) */
const c06_seul = () => { lie.moi = true; lie.sale(); };
/* efface l'explication d'avant, rend la place aux outils et sa taille au dessin */
const c06_net = () => { $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('ans').className = ''; $('outils').hidden = false; $('scene').classList.remove('petit'); };
const C06_T = 240;      /* un cran d'un compte qu'on suit des yeux (10, 20, 30…) */
/* « Montre-moi » : le moteur fait le geste (gagne), puis défait (rate). Après une démonstration, on repart de rien (A.vide), pas d'une erreur toute faite. */
const c06_vierge = A => { const g = A.gagne, f = A.rate; let vu = false; A.gagne = () => { vu = true; g(); }; A.rate = () => vu ? A.vide() : f(); return A; };
/* un morceau du dessin qu'on peut toucher, au doigt comme au clavier */
const c06_btn = (S, el, label, fn) => { el.setAttribute('role', 'button'); el.setAttribute('tabindex', 0); el.setAttribute('aria-label', label); el.addEventListener('click', fn);
  el.addEventListener('keydown', e => { if(e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); S.svg.dispatchEvent(new Event('pointerdown')); fn(e); }); return el; };
const c06_liste = (pas, n) => Array.from({length:n}, (_, i) => pas*(i + 1)).join(', ');
const c06_nomP = c => c >= 100 ? (c/100) + (c >= 200 ? ' euros' : ' euro') : c + (c > 1 ? ' centimes' : ' centime');
/* une pièce : sa valeur dessus, « c » pour centimes (les toutes petites n'ont que le nombre) */
function c06_piece(x, y, c, r){ r = r || (c >= 100 ? 21 : c >= 10 ? 18 : 15); const court = r < 15, t = c >= 100 ? (c/100) + (court ? '€' : ' €') : court ? String(c) : c + ' c';
  return s('g', {class:'piece ' + (c >= 100 ? 'p1' : c >= 10 ? 'p10' : 'p1c'), transform:`translate(${x},${y})`}, s('circle', {r}), tx(0, r*.33, t, 'ptx', r*(court ? (t.length > 1 ? .92 : 1.1) : t.length > 3 ? .64 : .76))); }
/* le carré : 1 euro. cols parts ; chaque colonne peut être recoupée (cut[i] cases) ; n centièmes orange, colonne après colonne, du haut vers le bas.
   cases (un Set) : les cases orange une par une. croix : 1 = la moitié, 2 = les quarts. sous[i] : un nombre écrit sous la colonne i. num : la colonne dont les cases sont numérotées. */
function c06_carre(o){ const g = s('g', {class:'grille'}), G = {g, x:o.x, y:o.y, c:o.c, cols:o.cols || 10, cut:Array(12).fill(o.cut || 1), n:o.n || 0, cases:null, croix:0, num:-1, sous:[]};
  G.draw = () => { g.textContent = ''; const c = G.c, w = c/G.cols;
    for(let i = 0; i < G.cols; i++){ const k = G.cut[i], x = G.x + i*w, hh = c/k, plein = k === 1;
      for(let j = 0; j < k; j++){ const on = G.cases ? k === 10 && G.cases.has(i*10 + j) : G.cols === 10 && i*10 + (j + 1)*10/k <= G.n + 1e-9;
        g.append(s('rect', {x:x + (plein ? 1 : 0), y:G.y + j*hh, width:w - (plein ? 2 : 0), height:hh, rx:plein ? 3 : 0, class:'gcase' + (on ? ' pris' : '')})); }
      if(plein && G.cols === 10 && !G.cases){ const r = G.n - i*10; if(r > 0 && r < 10) g.append(s('rect', {x:x + 1, y:G.y, width:w - 2, height:c*r/10, rx:3, class:'gcase pris'})); }
      if(i === G.num && k > 1) for(let j = 0; j < k; j++) g.append(tx(x + w/2, G.y + (j + .5)*hh + 4.5, j + 1, 'etiq pdans', Math.min(13, hh*.62))); }
    g.append(s('rect', {x:G.x, y:G.y, width:c, height:c, rx:G.cols === 1 ? 6 : 2, class:'gcadre'}));
    if(G.croix) g.append(s('line', {x1:G.x + c/2, y1:G.y - 7, x2:G.x + c/2, y2:G.y + c + 7, class:'mi'})); if(G.croix > 1) g.append(s('line', {x1:G.x - 7, y1:G.y + c/2, x2:G.x + c + 7, y2:G.y + c/2, class:'mi'}));
    G.sous.forEach((t, i) => { if(t !== undefined && t !== '') g.append(tx(G.x + (i + .5)*w, G.y + c + 14, t, 'etiq', Math.min(12, w*.5))); });
    return G; };
  return G.draw(); }
/* deux carrés côte à côte, pour comparer deux quantités (en centièmes). gauche / droite : ce carré reste en colonnes. anime : les colonnes se remplissent une à une. */
async function c06_deux(S, n1, n2, t1, t2, o){ o = o || {}; const c = o.c || 140, y = o.y || 40, mk = (x, n, col) => { const G = c06_carre({x, y, c, n:0, cut:col ? 1 : 10}); if(n % 10 === 0 && !col && !o.cases) G.cut.fill(10); S.svg.append(G.g); return G; };
  const G1 = mk(92 - c/2, n1, o.gauche), G2 = mk(248 - c/2, n2, o.droite); S.svg.append(tx(92, y + c + 26, t1, 'etiq', 19), tx(248, y + c + 26, t2, 'etiq', 19));
  for(const [G, n] of [[G1, n1], [G2, n2]]){ if(!o.anime){ G.n = n; G.draw(); continue; } for(let k = 10; k < n + 10; k += 10){ await S.wait(110); G.n = Math.min(k, n); G.draw(); } }
  if(o.cents) S.svg.append(tx(92, y + c + 50, n1 + ' centimes', 'etiq', 16), tx(248, y + c + 50, n2 + ' centimes', 'etiq', 16)); return [G1, G2]; }
/* des billes par rangées de 10 : pour voir 2 et 20 */
function c06_billes(S, cx, n){ const g = s('g', {class:'jetons'}); for(let i = 0; i < n; i++) g.append(s('circle', {cx:cx - 54 + (i % 10)*12, cy:120 + Math.floor(i/10)*16, r:5, class:'jeton'})); S.svg.append(g); return g; }
/* une étiquette de magasin */
function c06_etiq(x, y, t, w, z){ w = w || 190; z = z || 40; return s('g', null, s('rect', {x:x - w/2, y:y - z, width:w, height:z*1.6, rx:10, style:'fill:var(--carte);stroke:var(--encre);stroke-width:2.5'}), s('circle', {cx:x - w/2 + 13, cy:y - z*.2, r:4.5, style:'fill:var(--fond);stroke:var(--encre);stroke-width:2'}), tx(x + 8, y + z*.14, t, 'etiq', z)); }
/* une ardoise : un prix écrit à la main, à la craie (là, on écrit parfois 3,5 € au lieu de 3,50 €) */
function c06_ardoise(x, y, t, w, z){ w = w || 190; z = z || 42; const H = z*2.1; return s('g', null, s('rect', {x:x - w/2, y:y - H/2, width:w, height:H, rx:8, style:'fill:#33413C;stroke:#B98A56;stroke-width:7'}), (e => { e.setAttribute('style', 'fill:#fff;stroke:none;font-weight:600;font-style:italic;transform-box:fill-box;transform-origin:center;transform:rotate(-3deg)'); return e; })(tx(x, y + z*.34, t, 'etiq', z))); }
/* le mètre : 100 centimètres, un trait par centimètre, un grand trait tous les 10 */
function c06_metre(S, y){ const X0 = 30, W = 280, px = i => X0 + W*i/100, g = s('g', {class:'ligne'}, s('rect', {x:X0 - 4, y, width:W + 8, height:40, rx:4, class:'reglecorps'}));
  for(let i = 0; i <= 100; i++){ const maj = i % 10 === 0; g.append(s('line', {x1:px(i), y1:y, x2:px(i), y2:y + (maj ? 22 : i % 5 === 0 ? 14 : 8), class:maj ? 'tmaj' : 'tmin', style:maj ? 'stroke-width:2' : 'stroke-width:1'})); if(maj) g.append(tx(px(i), y + 58, i, 'etiq', 13)); }
  g.append(tx(170, y + 84, 'centimètres', 'etiq doux', 15)); S.svg.append(g); return {g, px}; }

/* les 3 boîtes : une par sorte de pièce (1 €, 10 c, 1 c), le chiffre de chacune écrit dessous.
   o.ecris : les pièces sont données, il règle les chiffres avec − et +. o.tas : de vraies pièces posées au-dessus, qu'on échange ensuite (range). o.ote(i) : toucher une pièce de la boîte i l'enlève. */
const C06_X = [54, 162, 262], C06_NOM = ['euros', 'dixièmes', 'centièmes'], C06_SOUS = ['pièces de 1 €', 'pièces de 10 c', 'pièces de 1 c'], C06_CL = ['etiq', 'etiq fh', 'etiq fc'];
function c06_cases(S, o){ o = o || {}; const tas0 = (o.tas || []).slice(), y = o.y !== undefined ? o.y : tas0.length ? 96 : 44, H = 84, W = 92, yc = y + H + 44, yb = y + H + 56;
  const g = s('g'), gt = s('g'), gp = s('g'), gc = s('g'), gb = s('g'); S.svg.append(g, gt, gp, gc, gb);
  let P = [o.e || 0, o.d || 0, o.c || 0], Dg = [0, 0, 0], tas = tas0.slice(), libre = true, aff = o.ecris ? 'D' : o.chiffres ? 'P' : '';
  const but = o.but !== undefined ? o.but : tas0.length ? tas0.reduce((a, b) => a + b, 0) : 100*P[0] + 10*P[1] + P[2], bon = [Math.floor(but/100), Math.floor(but/10) % 10, but % 10], bts = [];
  C06_X.forEach((x, i) => g.append(tx(x, y - 24, C06_NOM[i], C06_CL[i], 15), tx(x, y - 8, C06_SOUS[i], 'etiq doux', 12.5), s('rect', {x:x - W/2, y, width:W, height:H, rx:10, style:'fill:var(--carte);stroke:var(--trait2);stroke-width:2'})));
  if(o.ecris) C06_X.forEach((x, i) => [-1, 1].forEach(d => { const x0 = x + (d < 0 ? -44 : 4), b = s('g', {style:'cursor:pointer'}, s('rect', {x:x0, y:yb, width:40, height:36, rx:10, style:'fill:var(--carte);stroke:var(--trait2);stroke-width:1.5'}), tx(x0 + 20, yb + 27, d < 0 ? '−' : '+', 'etiq uv', 26));
    c06_btn(S, b, (d < 0 ? 'Un de moins : ' : 'Un de plus : ') + C06_NOM[i], () => { if(!libre) return; Dg[i] = Math.max(0, Math.min(9, Dg[i] + d)); maj(); }); b.__i = i; b.__d = d; bts.push(b); gb.append(b); }));
  const maj = () => { gp.textContent = ''; gc.textContent = ''; gt.textContent = '';
    tas.forEach((c, k) => gt.append(c06_piece(170 + (k - (tas.length - 1)/2)*52, 32, c, c >= 100 ? 23 : c >= 10 ? 21 : 18)));
    P.forEach((n, i) => { for(let k = 0; k < n; k++){ const pc = c06_piece(C06_X[i] + (k % 3 - 1)*28, y + 16 + Math.floor(k/3)*26, [100, 10, 1][i], 12); if(o.ote){ pc.style.cursor = 'pointer'; c06_btn(S, pc, 'Enlever une pièce de ' + c06_nomP([100, 10, 1][i]), () => o.ote(i)); } gp.append(pc); } });
    if(aff){ (aff === 'D' ? Dg : P).forEach((n, i) => gc.append(tx(C06_X[i], yc, n, C06_CL[i], 40))); gc.append(tx(108, yc, ',', 'etiq', 40), tx(323, yc, '€', 'etiq', 26)); }
    bts.forEach(b => { const off = b.__d < 0 ? Dg[b.__i] <= 0 : Dg[b.__i] >= 9; b.style.opacity = off ? .3 : 1; b.style.display = libre ? '' : 'none'; }); };
  const A = {e:() => Dg[0], d:() => Dg[1], c:() => Dg[2], lu:() => `${Dg[0]},${Dg[1]}${Dg[2]} €`, pose(l){ P = l.slice(); maj(); }, chiffres(){ aff = 'P'; maj(); }, remplis(){ P = bon.slice(); maj(); },
    ecrit(l){ Dg = l.slice(); maj(); }, vide(){ A.ecrit([0, 0, 0]); },
    juge(){ const [e, d, c] = bon; return Dg[0] !== e ? (e ? `Compte les pièces d’euro : ${e}. Ce chiffre va avant la virgule.` : 'Il n’y a aucun euro : 0 avant la virgule.') : Dg[1] === d ? `Le ${d} est bon. Recompte les centimes en plus : les pièces de 5, de 2 et de 1.` : Dg[2] === c ? `Le ${c} est bon. Recompte les pièces de 10 centimes : la pièce de 20 en vaut 2, celle de 50 en vaut 5.` : 'Compte d’abord tous les centimes.'; },
    ok:() => 100*Dg[0] + 10*Dg[1] + Dg[2] === but, gagne(){ A.ecrit(bon); }, rate(){ A.ecrit(o.faux || (bon[1] !== bon[2] ? [bon[0], bon[2], bon[1]] : [bon[0], (bon[1] + 1) % 10, bon[2]])); }, hasard(){ A.rate(); }, fige(){ libre = false; maj(); },
    /* les vraies pièces s'échangent une à une contre des pièces de 1 €, 10 c et 1 c, chacune dans sa boîte */
    async range(){ for(const c of tas.slice().sort((a, b) => b - a)){ await S.wait(C06_T); tas.splice(tas.indexOf(c), 1); const i = c >= 100 ? 0 : c >= 10 ? 1 : 2; P[i] += c/[100, 10, 1][i]; maj(); } await S.wait(200); }};
  maj(); c06_vierge(A); if(o.ecris) S.at = A; return A; }
/* un tas de vraies pièces : il écrit le prix, puis les pièces s'échangent sous ses yeux contre des pièces de 10 c et de 1 c */
async function c06_lis(S, tas, o){ S.vide(); c06_seul(); S.svg.classList.add('stable'); cadre(S, 0, 284); const A = c06_cases(S, {tas, ecris:true, faux:o.faux});
  await essaie(S, A, {but:o.but, nomme:() => (o.piege && o.piege(A)) || `Tu as écrit ${A.lu()}. ${A.juge()}`, indice:o.indice, montre:o.montre});
  S.ask('Regarde : chaque pièce s’échange.', true); await A.range(); /* la phrase reste : on ajoute le prix dessous (aucun texte ne part tout seul) */ S.ask(`Regarde : chaque pièce s’échange. ${A.lu()}.`, true); S.note('Oui. ' + o.note); await S.suite(); }
/* les pièces : un plateau en bas, on touche pour poser. Une pièce posée qu'on touche repart. Le total ne s'écrit pas : c'est à lui de le savoir.
   o.cases : les pièces vont dans les 3 boîtes (9 au plus par boîte). o.compte : le compte qui monte est écrit sous chaque pièce (10, 20, 30…). */
function c06_bourse(S, o){ const tray = o.pieces, max = o.max || 20, zone = s('g'); S.svg.append(zone); let tas = [], libre = true; const total = () => tas.reduce((x, y) => x + y, 0), nbDe = c => tas.filter(x => x === c).length;
  const AIDE = 'Pour enlever une pièce : touche-la.', msg = h('p', {style:'flex-basis:100%;margin:0;text-align:center;font-size:15px;color:var(--doux);min-height:1.3em'}, AIDE);
  const ote = c => { if(!libre) return; const k = tas.lastIndexOf(c); if(k >= 0){ tas.splice(k, 1); msg.textContent = AIDE; maj(); } };
  const T = o.cases ? c06_cases(S, {y:o.y, ote:i => ote([100, 10, 1][i])}) : null;
  const maj = () => { if(T){ T.pose([nbDe(100), nbDe(10), nbDe(1)]); return; }
    zone.textContent = ''; const L = o.compte ? tas.slice() : tas.slice().sort((a, b) => b - a), n = L.length, R = Math.ceil(n/5), pasY = o.compte ? 78 : 60, y0 = 140 - (R - 1)*pasY/2 - (o.compte ? 14 : 0); let cum = 0;
    L.forEach((c, k) => { const row = Math.floor(k/5), m = Math.min(5, n - row*5), x = 170 + (k % 5 - (m - 1)/2)*62, yy = y0 + row*pasY, pc = c06_piece(x, yy, c, c >= 100 ? 27 : c >= 10 ? 24 : 21); cum += c;
      pc.style.cursor = 'pointer'; c06_btn(S, pc, 'Enlever une pièce de ' + c06_nomP(c), () => ote(c)); zone.append(pc); if(o.compte) zone.append(tx(x, yy + 44, cum, 'etiq', 17)); }); };
  const box = h('div', {class:'bourse'});
  tray.forEach(c => { const b = h('button', {class:'pb ' + (c >= 100 ? 'p1' : c >= 10 ? 'p10' : 'p1c'), 'aria-label':'Poser une pièce de ' + c06_nomP(c)}, c >= 100 ? (c/100) + ' €' : c + ' c');
    b.onclick = () => { if(!libre) return; if(T && nbDe(c) >= 9){ msg.textContent = 'Déjà 9 dans cette boîte : pas plus.'; return; } if(tas.length >= max){ msg.textContent = 'Ça fait déjà beaucoup de pièces.'; return; } tas.push(c); msg.textContent = AIDE; maj(); }; box.append(b); });
  $('outils').append(box, msg); maj();
  const desc = l => l.slice().sort((a, b) => b - a);
  const A = {T, total, n:() => tas.length, nb:nbDe, tas:() => tas.slice(), pose(l){ tas = l.slice(); maj(); }, vide(){ A.pose([]); }, ok:() => total() === o.but, gagne(){ A.pose(o.bon || enPieces(o.but, desc(tray))); }, rate(){ A.pose(o.faux || enPieces(o.but + desc(tray)[0], desc(tray))); }, hasard(){ A.rate(); }, fige(){ libre = false; box.remove(); msg.remove(); },
    dit(){ const m = [...new Set(tas)].sort((a, b) => b - a).map(c => plu(nbDe(c), 'pièce') + ' de ' + c06_nomP(c)); return !m.length ? 'aucune pièce' : m.length === 1 ? m[0] : m.slice(0, -1).join(', ') + ' et ' + m[m.length - 1]; }};
  S.at = c06_vierge(A); return A; }
/* des nombres posés l'un sous l'autre, virgule sous virgule. Une place vide se voit : une case en pointillés. À droite : un mot, ou des pièces. */
function c06_pose(S, rows, o){ o = o || {}; const g = s('g'), X = [28, 88, 152], y0 = o.y || 84, pas = o.pas || 62, z = 44, T = {g, rows}; S.svg.append(g);
  T.draw = () => { g.textContent = ''; [[o.u || 'unités', 'etiq'], ['dixièmes', 'etiq fh'], ['centièmes', 'etiq fc']].forEach(([t, cl], i) => g.append(tx(X[i], y0 - 50, t, cl, 12)));
    rows.forEach((r, k) => { const y = y0 + k*pas; g.append(tx(X[0], y, r.e, 'etiq', z), tx(56, y, ',', 'etiq', z), tx(X[1], y, r.d, 'etiq fh', z));
      if(r.c === null || r.c === undefined) g.append(s('rect', {x:X[2] - 17, y:y - 36, width:34, height:42, rx:7, style:'fill:none;stroke:var(--doux);stroke-width:2;stroke-dasharray:5 4'})); else g.append(tx(X[2], y, r.c, 'etiq fc', z));
      if(r.mot) g.append(tx(184, y - 8, r.mot, 'etiq g', 14));
      (r.pieces || []).forEach((c, q) => g.append(c06_piece(198 + (q % 5)*25, y - 26 + Math.floor(q/5)*24, c, 11.5))); }); return T; };
  return T.draw(); }
/* le duel : deux nombres posés virgule sous virgule. Il dit où va le zéro qui manque, puis il compare. o.cher : on cherche le moins cher. o.seul : il compare tout de suite, le zéro vient après. */
async function c06_duel(S, o){ const [e, d] = o.court, [E, D, C] = o.long, u = o.u || '', nC = `${e},${d}${u}`, nL = `${E},${D}${C}${u}`, zC = `${e},${d}0${u}`, vC = 10*d, vL = 10*D + C, gagneC = o.cher ? vC < vL : vC > vL, mot = o.cher ? 'moins cher' : 'plus grand', cent = u ? ' centimes' : ' centièmes';
  S.vide(); c06_seul(); let T; const table = () => { S.svg.textContent = ''; cadre(S, 0, 200); T = c06_pose(S, [{e, d, c:null}, {e:E, d:D, c:C}], {u:u ? 'euros' : 'unités'}); };
  if(!o.seul) table(); else if(u) S.svg.append(c06_ardoise(90, 130, nC, 142, 30), c06_ardoise(250, 130, nL, 142, 30)); else S.svg.append(tx(92, 150, nC, 'etiq', 44), tx(248, 150, nL, 'etiq', 44));
  const zero = {q:o.q + ` D’abord, écris ${nC} avec 2 chiffres après la virgule.`, opts:[`${e},0${d}${u}`, zC, `${e || ''}${d},0${u}`], bon:zC, fixe:true, apres:() => { T.rows[0].c = 0; T.draw(); },
    oui:`Après la virgule, un zéro tout à droite ne change rien : ${plu(d, 'dixième')}, 0 centième. ${nC} = ${zC}.`,
    non:r => r === `${e},0${d}${u}` ? `Dans ${e},0${d}, le zéro est au milieu : il pousse le ${d} chez les centièmes. Le zéro qui ne change rien se met tout à droite : ${zC}.` : `${e || ''}${d},0, ce serait ${e || ''}${d} ${u ? 'euros entiers' : 'unités entières'}. Le zéro se met tout à droite, après la virgule : ${zC}.`};
  if(!o.seul) await quest(S, zero);
  await quest(S, {q:o.seul ? o.q : `Alors, le ${mot} : ${nC} ou ${nL} ?`, opts:[{h:nC, v:gagneC ? 'b' : 'x'}, {h:nL, v:gagneC ? 'x' : 'b'}], fixe:true, apres:() => { if(o.seul) table(); T.rows[0].c = 0; T.rows[0].mot = vC + cent; T.rows[1].mot = vL + cent; T.draw(); },
    oui:`${zC} contre ${nL} : ${vC}${cent} contre ${vL}. ${gagneC ? nC : nL} est ${mot}. ${o.fin}`,
    non:() => `Tu as choisi ${gagneC ? nL : nC}. ${nC}, c’est ${zC}. ${vC}${cent} contre ${vL} : ${gagneC ? nC : nL} est ${mot}.`}); }
/* les 4 quarts du carré de 100 : il touche une part, elle se donne. Le compte qui monte s'écrit dessus : 25, 50, 75, 100. */
function c06_quarts(S, G, lab){ const hits = s('g'), bad = s('g'); S.svg.append(bad, hits); let ordre = [], libre = true; const u = G.c/10;
  const maj = () => { G.cases = new Set(); bad.textContent = ''; ordre.forEach((q, k) => { const c0 = q % 2 ? 5 : 0, r0 = q > 1 ? 5 : 0; for(let i = 0; i < 5; i++) for(let j = 0; j < 5; j++) G.cases.add(10*(c0 + i) + r0 + j);
      const cx = G.x + (c0 + 2.5)*u, cy = G.y + (r0 + 2.5)*u; bad.append(s('circle', {cx, cy, r:20, class:'badge'}), tx(cx, cy + 7, 25*(k + 1), 'etiq', 19)); }); G.croix = 2; G.draw(); if(lab) lab.textContent = ordre.length ? c06_liste(25, ordre.length) + ' centimes' : '25 centimes par part'; };
  [0, 1, 2, 3].forEach(q => { const r = s('rect', {x:G.x + (q % 2)*G.c/2, y:G.y + (q > 1 ? G.c/2 : 0), width:G.c/2, height:G.c/2, style:'fill:transparent;cursor:pointer'}); c06_btn(S, r, `Part ${q + 1}`, () => { if(!libre) return; ordre.includes(q) ? ordre.splice(ordre.indexOf(q), 1) : ordre.push(q); maj(); }); hits.append(r); });
  const A = {vide(){ A.pose(0); }, k:() => ordre.length, pose(n){ ordre = [0, 1, 2, 3].slice(0, n); maj(); }, garde(n){ ordre = ordre.slice(0, 0); bad.textContent = ''; G.cases = new Set(); for(let i = 0; i < 5; i++) for(let j = 0; j < 5; j++) G.cases.add(10*i + j); G.draw(); },
    ok:() => ordre.length === 4, gagne(){ A.pose(4); }, rate(){ A.pose(2); }, hasard(){ A.pose(1); }, fige(){ libre = false; hits.remove(); }};
  S.at = c06_vierge(A); return A; }

const D6 = [
  /* deux comparaisons : une où le plus long perd, une où le plus long gagne. « Toujours le plus long » ou « toujours le plus court » : l'une des deux tombe. */
  QD('Le nombre le plus long n’est pas toujours le plus grand', 3, S => { const [a, b] = pick([['0,8', '0,72'], ['0,6', '0,57'], ['1,4', '1,38'], ['0,9', '0,81']]), va = c06_cent(a), vb = c06_cent(b), inv = Math.random() < .5;
    return qcm(S, {q:'Le plus grand ?', opts:inv ? [{h:b, v:'x'}, {h:a, v:'b'}] : [{h:a, v:'b'}, {h:b, v:'x'}], fixe:true, apres:() => c06_defiPose(S, a, b), pq:`${a}, c’est ${a}0 : ${va % 100} centièmes, contre ${vb % 100}. Le plus long n’est pas toujours le plus grand.`}); }),
  QD('Ajouter le zéro, puis comparer', 3, S => { const [a, b] = pick([['0,6', '0,64'], ['0,2', '0,29'], ['1,3', '1,36'], ['0,7', '0,78']]), va = c06_cent(a), vb = c06_cent(b), inv = Math.random() < .5;
    return qcm(S, {q:'Le plus grand ?', opts:inv ? [{h:b, v:'b'}, {h:a, v:'x'}] : [{h:a, v:'x'}, {h:b, v:'b'}], fixe:true, apres:() => c06_defiPose(S, a, b), pq:`${a}, c’est ${a}0 : ${va % 100} centièmes, contre ${vb % 100}. Ici, c’est le plus long le plus grand. On met le même nombre de chiffres, puis on compare.`}); }),
  QD('Écrire un prix avec la virgule', 'places', async S => { const l = pick([[5, 2, 2], [5, 1], [2, 2], [100, 2, 1], [200, 5, 2], [20, 20, 5, 1]]), t = l.reduce((x, y) => x + y, 0); S.svg.classList.add('stable'); cadre(S, 0, 284); const A = c06_cases(S, {tas:l, ecris:true});
    const ok = await uneFois(S, A, 'Combien d’argent ? Écris le prix.', () => `Tu avais écrit ${A.lu()}. ${l.map(c06_nomP).join(' + ')} : ${t >= 100 ? Math.floor(t/100) + (t >= 200 ? ' euros et ' : ' euro et ') : ''}${plu(t % 100, 'centime')}. Ça s’écrit ${EURO(t)}.`); await A.range(); return ok; }),
  QD('Payer un prix écrit avec une virgule', 2, async S => { const but = pick([6, 53, 104, 90, 209]); S.svg.classList.add('stable'); cadre(S, 0, 186); const A = c06_bourse(S, {pieces:[100, 10, 1], but, cases:true}), E = Math.floor(but/100), D = Math.floor(but/10) % 10, C = but % 10;
    const ok = await uneFois(S, A, `Paie ${EURO(but)}.`, () => (A.n() ? `Tu avais posé ${A.dit()} : ${EURO(A.total())}.` : 'Tu n’avais posé aucune pièce.') + ` Pour ${EURO(but)} : ${plu(E, 'euro')}, ${plu(D, 'pièce')} de 10 centimes, ${plu(C, 'pièce')} de 1 centime.`); A.T.chiffres(); return ok; }),
  QD('Le zéro après la virgule : tout à droite, ou au milieu', 4, S => { const [a, b] = pick([[1, 8], [3, 6], [4, 2], [5, 9], [7, 3]]);
    return qcm(S, {q:`${a},${b} est égal à…`, opts:[`${a},${b}0`, `${a},0${b}`, `${a}${b},0`], apres:() => { cadre(S, 0, 200); c06_pose(S, [{e:a, d:b, c:null, mot:plu(b, 'dixième')}, {e:a, d:b, c:0, mot:'0 centième en plus'}]); },
      non:r => r === 'x2' ? `Dans ${a}${b},0, la virgule a bougé : ça fait ${a}${b} unités entières. ${a},${b}, c’est ${plu(a, 'unité')} et ${plu(b, 'dixième')}. Le zéro va tout à droite : ${a},${b}0.` : '',
      pq:`Après la virgule, un zéro tout à droite ne change rien : ${a},${b} = ${a},${b}0. Dans ${a},0${b}, le zéro est au milieu : il pousse le ${b} chez les centièmes.`}); }),
  QD('La valeur d’un chiffre selon sa place', 5, S => { const [e, d, c] = pick([[3, 5, 8], [4, 9, 2], [1, 7, 6], [6, 2, 4]]), dix = Math.random() < .5, x = dix ? d : c;
    return qcm(S, {q:`Dans ${e},${d}${c} €, le ${x} vaut…`, opts:[{h:dix ? `${10*x} centimes` : plu(x, 'centime'), v:'b'}, {h:dix ? plu(x, 'centime') : `${10*x} centimes`, v:'x1'}, {h:plu(x, 'euro'), v:'x2'}], apres:() => { cadre(S, 0, 184); c06_cases(S, {e, d, c, chiffres:true}); },
      pq:dix ? `Le ${d} est juste après la virgule : ${plu(d, 'pièce')} de 10 centimes. ${10*d} centimes.` : `Le ${c} est à la 2e place après la virgule : ${plu(c, 'pièce')} de 1 centime. ${plu(c, 'centime')}.`}); }),
  QD('Lire un prix : les euros, puis les centimes', 'lire', S => { const [e, d] = pick([[4, 2], [6, 3], [8, 4], [5, 7], [9, 6]]), zero = Math.random() < .5, prix = zero ? `${e},0${d} €` : `${e},${d} €`;
    return qcm(S, {q:`${prix}, c’est ${plu(e, 'euro')} et…`, opts:[{h:zero ? plu(d, 'centime') : `${10*d} centimes`, v:'b'}, {h:zero ? `${10*d} centimes` : plu(d, 'centime'), v:'x1'}, {h:`${e}${d} centimes`, v:'x2'}], avant:() => S.svg.append(zero ? c06_etiq(170, 150, prix) : c06_ardoise(170, 140, prix)), garde:true,
      apres:() => { S.svg.textContent = ''; cadre(S, 0, 184); c06_cases(S, {e, d:zero ? 0 : d, c:zero ? d : 0, chiffres:true}); },
      pq:zero ? `Juste après la virgule, il y a 0 : aucune pièce de 10 centimes. Le ${d} est à la 2e place : ${plu(d, 'centime')}.` : `${prix}, c’est ${e},${d}0 €. Le ${d} est juste après la virgule : ${plu(d, 'pièce')} de 10 centimes. ${10*d} centimes.`}); }),
  /* la raison suit la réponse donnée : les chiffres de 0,25 sont des places, pas une fraction ; et l'inverse */
  QD('La moitié, le quart, les trois quarts d’un euro', 6, S => { const pas = (c, d, fin) => ({x1:`${c} centimes, c’est ${fin} Dans 0,${c}, les chiffres sont des places. Ils ne font pas ${d}`, x2:`${c} centimes, c’est ${fin} ${fr(1, c)} : il faudrait couper l’euro en ${c} parts.`}),
      trois3 = '3 parts de 25 centimes : 25, 50, 75. Trois quarts.', un1 = '1 part, quand on coupe l’euro en 4 : un quart.', deux2 = 'la moitié de 100 centimes.', cher = (p, c, fin) => `${p}, c’est ${c}. ${fin}`,
      Q4 = 'L’euro coupé en 4 : 25 centimes la part. Un quart : 0,25 €.', T4 = 'Trois quarts : 3 parts de 25 centimes. 25, 50, 75 : 0,75 €.', M2 = 'La moitié de 100 centimes : 50 centimes. 0,50 €.';
    const [q, o, n, pq] = pick([['0,75 €, c’est…', [`${fr(3, 4)} d’euro`, `${fr(7, 5)} d’euro`, `${fr(1, 75)} d’euro`], 3, pas(75, frp(7, 5, '.'), trois3)], ['0,25 €, c’est…', [`${fr(1, 4)} d’euro`, `${fr(2, 5)} d’euro`, `${fr(1, 25)} d’euro`], 1, pas(25, frp(2, 5, '.'), un1)],
      ['0,50 €, c’est…', [`${fr(1, 2)} euro`, `${fr(1, 5)} d’euro`, `${fr(1, 50)} d’euro`], 2, pas(50, frp(1, 5, '.'), deux2)],
      ['Un quart d’euro, c’est…', ['0,25 €', '0,4 €', '0,14 €'], 1, {x1:cher('0,4 €', '40 centimes', Q4), x2:cher('0,14 €', '14 centimes', Q4)}], ['Trois quarts d’euro, c’est…', ['0,75 €', '0,34 €', '3,4 €'], 3, {x1:cher('0,34 €', '34 centimes', T4), x2:cher('3,4 €', 'plus que 3 euros', T4)}],
      ['La moitié d’un euro, c’est…', ['0,50 €', '0,2 €', '0,12 €'], 2, {x1:cher('0,2 €', '20 centimes', M2), x2:cher('0,12 €', '12 centimes', M2)}]]);
    return qcm(S, {q, opts:o, apres:() => { cadre(S, 0, 262); const G = c06_carre({x:70, y:26, c:200, cut:10}); S.svg.append(G.g); const Q = c06_quarts(S, G); Q.pose(n); Q.fige(); S.at = null; }, non:r => pq[r]}); })
];
const c06_cent = t => Math.round(parseFloat(t.replace(',', '.'))*100);
/* pour le défi : les deux nombres posés virgule sous virgule, le zéro écrit */
function c06_defiPose(S, a, b){ cadre(S, 0, 200); const [e, d] = a.split(','), [E, r] = b.split(','); c06_pose(S, [{e, d, c:0, mot:c06_cent(a) % 100 + ' centièmes'}, {e:E, d:r[0], c:r[1], mot:c06_cent(b) % 100 + ' centièmes'}]); }

/* ───── le pont et le Coup d'œil du chapitre 6 ───── */
/* « Refais-le ici » : le grand carré des pages d'avant (traits visibles, 10, 20, 30 dessous). Après une erreur : ce qui est bon, puis où recompter, entouré sur le dessin. */
const c06_pont = Object.assign(async S => { const C = {x:90, y:4, c:160};
  const debut = vif => { S.vide(); c06_seul(); S.svg.classList.add('stable'); S.vif(vif); };
  /* 1. lire le dessin, écrire le nombre */
  debut('Refais-le ici · 1 sur 2'); cadre(S, -2, 314);
  const G = c06_carre({...C, n:35, cut:10}), rond = s('g'), P = pCible(S, {type:'tableau', cols:3}, {x:20, y:184, w:300, h:122}); [10, 20, 30].forEach((x, i) => G.g.append(tx(C.x + 16*i + 8, C.y + 175, x, 'etiq', 10.5))); S.svg.append(G.g, rond, P.g); P.prends();
  const entoure = (c0, n, r) => { rond.textContent = ''; if(n) rond.append(s('rect', {x:C.x + c0*16 - 2, y:C.y - 2, width:n*16 + 4, height:r*16 + 4, rx:5, style:'fill:none;stroke:var(--accent);stroke-width:4;pointer-events:none'})); };
  const lu = () => { const k = String(P.k()).padStart(3, '0'); return [+k[0], +k[1], +k[2]]; };
  const A = c06_vierge({vide(){ P.pose(100, 0); entoure(); }, ok:() => P.k() === 35, gagne(){ P.pose(100, 35); entoure(); }, rate(){ P.pose(100, 34); }, hasard(){ P.pose(100, 53); }, fige(){ P.fige(); entoure(); }}); S.at = A;
  await essaie(S, A, {but:'Le carré entier, c’est 1. Écris le nombre orange.', nomme(){ const [u, d, c] = lu(), t = `Tu as écrit ${u},${d}${c}. `; if(u){ entoure(); return t + 'Avant la virgule : les carrés entiers. Ici, le carré n’est pas plein : 0.'; }
      if(d === 3){ entoure(3, 1, 5); return t + 'Le 3 est bon. Recompte les petites cases entourées en bleu.'; } entoure(0, 3, 10);
      return t + (c === 5 ? 'Le 5 est bon. Recompte les colonnes pleines, entourées en bleu.' : d === 5 && c === 3 ? 'Les deux chiffres sont inversés. Juste après la virgule : les colonnes pleines, entourées en bleu.' : 'Compte d’abord les colonnes pleines, entourées en bleu. Ce nombre va juste après la virgule.'); },
    indice:'Les colonnes pleines : des dixièmes. Les petites cases en plus : des centièmes.', montre:'3 colonnes pleines : 3 dixièmes. 5 petites cases en plus : 5 centièmes. 0,35.'});
  await quest(S, {q:'3 colonnes pleines, ce sont…', opts:['3 centièmes', '3 dixièmes', '3 unités'], bon:'3 dixièmes', fixe:true, oui:'Il faut 10 colonnes pour tout le carré : une colonne, c’est un dixième.',
    non:r => r === '3 centièmes' ? 'Un centième, c’est 1 seule petite case. Une colonne pleine est plus grande : il en faut 10 pour tout le carré. C’est un dixième.' : '3 unités, ce seraient 3 carrés entiers. Ici, on a 3 colonnes d’un seul carré. Une colonne : un dixième.'});
  await quest(S, {q:'En tout, les cases orange sont…', opts:['8 sur 100', '305 sur 100', '35 sur 100'], bon:'35 sur 100', fixe:true, oui:`10, 20, 30, plus 5 : 35 petites cases sur 100. ${fr(35, 100)} = 0,35.`,
    non:r => r === '8 sur 100' ? 'Une colonne, c’est 10 petites cases. 3 colonnes : 10, 20, 30. Plus 5 : 35.' : '305, c’est plus que tout le carré : il a 100 cases. 3 colonnes : 10, 20, 30. Plus 5 : 35.'});
  /* 2. lire le nombre, colorier le carré */
  debut('Refais-le ici · 2 sur 2'); cadre(S, 0, 268); const K = c06_carre({x:70, y:44, c:200, n:0, cut:10}); S.svg.append(tx(170, 32, '0,08', 'etiq', 34), K.g); let libre = true;
  const cp = S.compteur({min:0, max:100, val:0, mot:'petites cases', on:v => { K.n = v; K.sous = Array.from({length:Math.floor(v/10)}, (_, i) => 10*(i + 1)); K.draw(); }});
  const ou = e => { const q = ptSvg(S.svg, e), col = Math.floor((q.x - 70)/20), row = Math.floor((q.y - 44)/20); return col < 0 || col > 9 || row < -1 || row > 10 ? -1 : 10*col + Math.max(0, Math.min(9, row)); };
  let bas = false; const sv = S.svg; sv.classList.add('drag'); sv.onpointerdown = e => { if(!libre) return; const i = ou(e); if(i < 0) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} cp.set(i + 1 === K.n ? i : i + 1); };
  sv.onpointermove = e => { if(!bas || !libre) return; const i = ou(e); if(i >= 0) cp.set(i + 1); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; };
  const B = c06_vierge({vide(){ cp.set(0); }, ok:() => K.n === 8, gagne(){ cp.set(8); }, rate(){ cp.set(80); }, hasard(){ cp.set(7); }, fige(){ libre = false; cp.bloque(true); sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; sv.classList.remove('drag'); }}); S.at = B;
  await essaie(S, B, {but:'Colorie 0,08 dans le carré. Glisse ton doigt, ou touche + et −.', nomme:() => K.n === 80 ? 'Là, 8 colonnes : c’est 0,80. Dans 0,08, le 8 n’est pas juste après la virgule.' : `Là, ${K.n > 1 ? K.n + ' petites cases' : K.n + ' petite case'} : ${EURO(K.n).replace(' €', '').replace(/\u00a0$/, '')}. Je veux 0,08.`,
    indice:'0 dixième : aucune colonne pleine. Le 8 est à la 2e place : il compte les petites cases.', montre:'8 petites cases sur 100 : 0,08.'}); $('outils').textContent = '';
  await quest(S, {q:'0,08 ou 0,8 : le plus grand, c’est…', opts:['0,08', '0,8', 'aucun : c’est pareil'], bon:'0,8', fixe:true, apres:async () => { sv.textContent = ''; cadre(S, 20, 236); await c06_deux(S, 8, 80, '0,08', '0,8', {anime:true}); }, oui:'0,08 : 8 petites cases. 0,8 : 8 colonnes, donc 80 petites cases.',
    non:r => r === '0,08' ? 'Le zéro pousse le 8 chez les petites cases. 0,08 : 8 petites cases. 0,8 : 8 colonnes.' : 'Le 8 n’est pas à la même place : 8 petites cases d’un côté, 8 colonnes de l’autre.'}); }, {id:'pont', pont:[]});
/* des pièces dans une phrase : [[centimes, étiquette], …] */
function c06_minip(L){ const g = s('svg', {viewBox:`0 0 ${L.length*130} 84`, style:'display:block;margin:8px auto 2px;width:min(100%,250px);height:auto', 'aria-hidden':'true'});
  L.forEach(([c, t], q) => g.append(c06_piece(q*130 + 65, 30, c, c >= 10 ? 27 : 21), tx(q*130 + 65, 79, t, 'etiq', 18))); return g.outerHTML; }
/* une carte du Coup d'œil peut montrer des pièces : {type:'pieces', pieces:[20, 5]} */
{ const avant = pDessin; pDessin = function(sp, B){ if(sp.type !== 'pieces') return avant(sp, B);
    const g = s('g', {class:'pdes'}), L = sp.pieces, m = L.length, r = m === 1 ? 38 : m === 2 ? 27 : 24, X = m === 1 ? [0] : m === 2 ? [-32, 32] : [-28, 28, 0], Y = m === 3 ? [-26, -26, 26] : [0, 0, 0];
    L.forEach((c, i) => g.append(c06_piece(B.x + B.w/2 + X[i], B.y + B.h/2 + Y[i], c, c >= 10 ? r : r*.85))); return {g, sp, num(){}}; }; }
/* après une erreur : ce que vaut chaque carte, pas seulement « pas pareil » */
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.pq ? (p.pareil ? 'C’était pareil. ' : 'Ce n’était pas pareil. ') + p.d.pq : avant(p); }
/* les paires : [nombre écrit, sa valeur en centièmes, pièces (liste) | cases du carré (nombre) | autre nombre écrit (texte)] */
const c06_paires = () => { const v = t => Math.round(parseFloat(t.replace(',', '.'))*100), cases = n => plu(n, 'petite case').replace('petite cases', 'petites cases'), nomN = t => `${t.replace(' €', '')}`;
  const dit = t => { const n = v(t), eu = t.includes('€'); return `${t}, c’est ${eu ? plu(n, 'centime') : `${n} ${n > 1 ? 'centièmes' : 'centième'}`}`; };
  const fais = pareil => ([t, a]) => { const g = {type:'ecrit', txt:t}, n = v(t);
    if(Array.isArray(a)){ const k = a.reduce((x, y) => x + y, 0); return {g, d:{type:'pieces', pieces:a, pq:`${dit(t)}. ${a.length > 1 ? `Les pièces : ${a.join(' + ')} = ${k} centimes.` : `La pièce : ${k} centimes.`}`}, pareil, nom:pareil ? `${nomN(t)} : ${n} c` : `${n} c et ${k} c`}; }
    if(typeof a === 'number') return {g, d:{type:'carre', a, b:100, pq:`${dit(t)}. Le carré : ${a >= 10 && a % 10 === 0 ? `${plu(a/10, 'colonne')}, ${cases(a)}` : cases(a)} sur 100.`}, pareil, nom:pareil ? `${n} cases` : `${n} et ${a} cases`};
    return {g, d:{type:'ecrit', txt:a, pq:`${dit(t)}. ${dit(a)}.`}, pareil, nom:pareil ? `${t} = ${a}` : `${t} et ${a}`}; };
  return [...[['0,05 €', [5]], ['0,20 €', [20]], ['0,2 €', [10, 10]], ['0,5 €', [50]], ['0,25 €', [20, 5]], ['0,30 €', [20, 10]], ['0,07 €', [5, 2]], ['0,7 €', [50, 20]], ['0,4', 40], ['0,08', 8], ['0,35', 35], ['0,6', 60], ['0,50', '0,5'], ['0,3', '0,30']].map(fais(true)),
    ...[['0,5 €', [5]], ['0,05 €', [50]], ['0,2 €', [2]], ['0,02 €', [20]], ['0,30 €', [2, 1]], ['0,07 €', [50, 20]], ['0,7 €', [5, 2]], ['0,25 €', [20, 20, 5]], ['0,6', 6], ['0,08', 80], ['0,03', 30], ['0,40', 4], ['0,9', '0,09'], ['0,10', '0,01']].map(fais(false))]; };
