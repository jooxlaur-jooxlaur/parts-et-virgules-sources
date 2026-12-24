const C4 = [
  /* 1. Le repère de tout le monde : la moitié. */
  sc([p('b', 'Pizza coupée en', 4, 12, 8, {pas:2}), p('a', 'Parts prises', 1, v => v.b, 3)], (S, v) => { const {a, b} = v;
    return qcm(S, {q:`${fr(a, b)} de pizza : plus ou moins que la moitié ?`, opts:MPP, bon:cmpMot(2*a, b), avant:() => pizzasN(S, a, b), garde:true,
      apres:() => S.svg.append(s('line', {x1:170, y1:14, x2:170, y2:266, class:'mi'}), tx(170, 292, `la moitié : ${b/2} parts`, 'etiq', 21)), oui:moitieTxt(a, b, 'Tu as ')}); }),
  /* 2. Le geste de pensée, fait par lui : « la moitié du bas, c'est combien ? », puis la comparaison. Trois fois, dont un bas impair. */
  sc(['Première fraction', ...frP('a1', 'b1', 5, 8, {amax:v => v.b1}), 'Deuxième fraction', ...frP('a2', 'b2', 5, 10, {amax:v => v.b2}), 'Troisième fraction', ...frP('a3', 'b3', 2, 5, {amax:v => v.b3})], (S, v) =>
    tours(S, [[v.a1, v.b1], [v.a2, v.b2], [v.a3, v.b3]], async ([a, b]) => { const m = b/2, ent = Number.isInteger(m), bas = Math.floor(m), bonM = ent ? String(m) : bas + ' et demi', F = B1(S, 0, b);
      await quest(S, {q:`Une tablette de ${b} parts. La moitié, c’est combien de parts ?`, opts:ent ? [String(m - 1), bonM, String(m + 1)] : [String(bas), bonM, String(bas + 1)], bon:bonM, fixe:true, apres:() => moitie(S, F),
        oui:ent ? `${m} parts d’un côté, ${m} de l’autre. La moitié de ${b}, c’est ${m}.` : `De chaque côté : ${plu(bas, 'part')} ${bas > 1 ? 'entières' : 'entière'} et une demi-part. La moitié de ${b}, c’est ${bas} et demi.`});
      F.parts.forEach((part, i) => prendre(part, i < a));
      await quest(S, {q:`Tu prends ${plu(a, 'part')}. ${fr(a, b)} : plus ou moins que la moitié ?`, opts:MPP, bon:cmpMot(2*a, b), fixe:true, oui:moitieTxt(a, b)}); })),
  /* 3. L'autre repère : 1 entier. */
  sc([p('b', 'Chaque pizza coupée en', 2, 8, 4), p('a1', 'Première question : parts', 1, v => 2*v.b, 3), p('a2', 'Deuxième question : parts', 1, v => 2*v.b, 4), p('a3', 'Troisième question : parts', 1, v => 2*v.b, 5)], (S, v) =>
    tours(S, [v.a1, v.a2, v.a3], a => { const b = v.b; return qcm(S, {q:`${fr(a, b)} de pizza : plus ou moins qu’une pizza entière ?`, opts:MPP, bon:cmpMot(a, b), apres:() => pizzasN(S, a, b),
      oui:a < b ? `Une pizza entière, c’est ${b} ${PL(b)}. Tu en as ${a} : il en manque ${b - a}. Moins que 1.` : a === b ? `${b} parts sur ${b} : toute la pizza. Juste 1.` : `${b} ${PL(b)} font 1 pizza entière. Tu en as ${a} : ${a - b} de plus. Le haut dépasse le bas : plus que 1.`}); })),
  /* 4. La ligne : une fraction est un endroit. Avec la tablette, puis sans la tablette, puis sans le compteur, puis deux nombres sur la même ligne. */
  sc([p('n', 'Chaque unité de la droite coupée en', 4, 12, 4, {pas:2}), p('a1', 'Première flèche : haut', 1, v => v.n - 1, 3), p('a3', 'Troisième flèche : haut (plus que 1)', v => v.n + 1, v => 2*v.n - 1, 5)], async (S, v) => { const n = v.n; $('vif').className = 'gros';
    let A = ligne(S, {max:1, n, barre:true, but:v.a1, lire:i => fr(i, n)});
    await essaie(S, A, {but:`Glisse la flèche jusqu’à ${fr(v.a1, n)}.`, indice:`Compte ${plu(v.a1, 'part')} depuis 0.`});
    S.note('Une fraction, c’est aussi un endroit sur la droite.'); await S.suite();
    S.vide(); $('vif').className = 'gros'; A = ligne(S, {max:1, n, but:n/2, lire:i => fr(i, n)});
    await essaie(S, A, {but:`Sans la tablette. Place ${fr(1, 2)}.`, nomme:() => `Là, c’est ${frp(A.i(), n, '.')} Un demi, c’est juste au milieu, entre 0 et 1.`, indice:`De 0 à 1, il y a ${n} pas. La moitié de ${n}, c’est ${n/2} : ${n/2} pas depuis 0.`});
    S.note(`Tu es sur ${frp(n/2, n, '.')} C’est aussi ${fr(1, 2)} : le milieu. Deux noms, un seul endroit sur la droite.`); await S.suite();
    S.vide(); A = ligne(S, {max:2, n, but:v.a3});
    await essaie(S, A, {but:`Sans le compteur. La droite va jusqu’à 2. Place ${fr(v.a3, n)}.`, nomme:() => `Là, c’est ${frp(A.i(), n, '.')} Compte ${v.a3} ${PL(n)} depuis 0 : ça dépasse 1.`, indice:`De 0 à 1, il y a ${n} pas. Va sur 1, puis avance de ${v.a3 - n} pas.`});
    S.vide(); deuxPts(S, n, 2, v.a1, v.a3);
    await quest(S, {q:'Tes deux nombres, sur la même droite. Le plus grand ?', opts:[{h:fr(v.a1, n), v:'x'}, {h:fr(v.a3, n), v:'b'}], fixe:true,
      oui:`${fr(v.a3, n)} est plus à droite : plus loin de 0. Plus on va à droite, plus le nombre est grand.`}); }),
  /* Les signes < et > : ils naissent sur la ligne (le plus petit est à gauche), puis il les choisit lui-même trois fois. */
  sc([p('n', 'Droite coupée en', 2, 8, 4), p('a', 'Premier nombre : haut', 1, v => 2*v.n - 1, 3), p('c', 'Deuxième nombre : haut', 1, v => 2*v.n - 1, 5)], async (S, v) => { const n = v.n, pt = Math.min(v.a, v.c), gd = Math.max(v.a, v.c), P = fr(pt, n), G = fr(gd, n);
    deuxPts(S, n, 2, pt, gd);
    await quest(S, {q:'Deux nombres sur la droite. Le plus petit ?', opts:[{h:P, v:'b'}, {h:G, v:'x'}], oui:`${P} est à gauche : plus près de 0. C’est le plus petit.`});
    $('vif').className = 'gros'; S.vif(`${P}${sg('<')}${G}`); S.ask('Ça s’écrit avec un signe. La pointe montre le plus petit.'); S.note(`On lit : ${P} est plus petit que ${frp(gd, n, '.')}`); await S.suite();
    $('note').textContent = ''; $('note').className = ''; S.vif(`${G}${sg('>')}${P}`); S.ask('Dans l’autre sens, le signe se retourne.'); S.note(`On lit : ${G} est plus grand que ${frp(pt, n, '.')} Le côté ouvert regarde toujours le plus grand.`); await S.suite();
    for(const [f1, f2] of [[[5, 8], [3, 8]], [[1, 3], [2, 3]], [[2, 4], [1, 2]]]){ S.vide(); $('vif').className = 'gros'; const x = f1[0]*f2[1], y = f2[0]*f1[1], bon = x < y ? '<' : x > y ? '>' : '=', A = fr(f1[0], f1[1]), B = fr(f2[0], f2[1]);
      S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.vif(`${A}${trou}${B}`);
      await quest(S, {q:'Quel signe ?', opts:[{h:'<span class="gsg">&lt;</span>', v:'<'}, {h:'<span class="gsg">&gt;</span>', v:'>'}, {h:'<span class="gsg">=</span>', v:'='}], bon, fixe:true, apres:() => { S.svg.textContent = ''; $('vif').className = ''; S.vif(''); c04_signe(S, f1, f2, bon); },
        oui:bon === '=' ? `${A} et ${B} : la même quantité. On met le signe égale.` : `${A} ${SG[bon]} ${frp(f2[0], f2[1], '.')} Le côté ouvert regarde le plus grand.`}); } },
    v => { if(v.a === v.c) v.c += v.c < 2*v.n - 1 ? 1 : -1; }, 'signes'),
  /* Encadrer : il range lui-même les parts dans des pizzas entières (il compte par paquets), puis sans dessin. Le mot arrive à la fin. */
  sc(['Avec les pizzas', p('b', 'Chaque pizza coupée en', 2, 6, 4), p('a', 'Parts', v => v.b + 1, v => 4*v.b - 1, 11), 'Sans dessin', p('b2', 'Bas', 2, 6, 2), p('a2', 'Haut', v => v.b2 + 1, v => 6*v.b2 - 1, 9)], async (S, v) => { const {a, b, a2, b2} = v, q = Math.floor(a/b), q2 = Math.floor(a2/b2);
    const A = rangePizzas(S, a, b);
    await essaie(S, A, {but:`Tu as ${fr(a, b)} de pizza : ${a} ${PL(b)}. Touche une pizza pour la remplir.`, nomme:() => `Tu as posé ${A.k()} ${PL(b)}. Il en reste ${a - A.k()} à poser.`, indice:`Une pizza entière prend ${b} ${PL(b)}. Touche les pizzas, une par une, jusqu’à poser les ${a}.`,
      montre:`${plu(q, 'pizza')} ${q > 1 ? 'pleines' : 'pleine'}, et ${nom(a - q*b, b)} dans la dernière.`});
    await quest(S, {q:`${fr(a, b)} de pizza, ça fait…`, opts:entre(q), bon:'b', fixe:true,
      oui:`${plu(q, 'pizza')} ${q > 1 ? 'entières' : 'entière'} : ${q*b} ${PL(b)}. Il reste ${nom(a - q*b, b)} : pas assez pour une pizza de plus. Donc entre ${q} et ${q + 1}.`});
    S.vide(); { [62, 170, 278].forEach(cx => { const P = pizza({cx, cy:70, r:48, n:b2}); P.parts.forEach(part => prendre(part, true)); S.svg.append(P.g); }); cadre(S, 6, 134);
      await quest(S, {q:`1 pizza, c’est ${b2} ${PL(b2)}. Et 3 pizzas ?`, opts:[String(3*b2), String(3 + b2), '3'], bon:String(3*b2),
        oui:`${b2} ${PL(b2)} par pizza : ${b2}, ${2*b2}, ${3*b2}. 3 pizzas, c’est ${3*b2} ${PL(b2)}.`}); }
    S.vide(); await qcm(S, {q:`Sans dessin. ${frp(a2, b2, ',')} c’est…`, opts:entre(q2), fixe:true,
      apres:() => { surLigne(S, a2, b2); const max = q2 + 1; for(let k = 0; k <= max; k++) S.svg.append(tx(30 + 280*k/max, 238, k*b2, 'etiq doux', 15)); S.svg.append(tx(170, 264, `compté en ${PL(b2)}`, 'etiq doux', 14)); },
      oui:`${plu(q2, 'entier')}, c’est ${q2*b2} ${PL(b2)}. ${q2 + 1} entiers, c’est ${(q2 + 1)*b2}. ${a2} est entre les deux.`});
    $('ans').textContent = ''; S.note(`Trouver les deux entiers autour, ça s’appelle <b>encadrer</b>. On écrit : ${q2}${sg('<')}${fr(a2, b2)}${sg('<')}${q2 + 1}`); await S.suite(); },
    v => { if(v.a % v.b === 0) v.a += v.a + 1 < 4*v.b ? 1 : -1; if(v.a2 % v.b2 === 0) v.a2 += v.a2 + 1 < 6*v.b2 ? 1 : -1; }, 'encadrer'),
  /* Les deux cas faciles, sans dessin d'abord : mêmes parts (on compte), même nombre de parts (les plus grosses gagnent). */
  sc(['Mêmes parts', p('b', 'Bas', 3, 12, 8), p('a1', 'Premier haut', 1, v => v.b - 1, 3), p('a2', 'Deuxième haut', 1, v => v.b - 1, 5), 'Même nombre de parts', p('h', 'Haut', 1, 3, 2), p('b3', 'Premier bas', v => v.h + 1, 10, 3), p('b4', 'Deuxième bas', v => v.h + 1, 10, 5)], async (S, v) => { const {b, a1, a2, h: hh, b3, b4} = v, g1 = a1 > a2;
    await qcm(S, {q:'Les mêmes parts. Le plus grand ?', opts:[{h:fr(a1, b), v:g1 ? 'b' : 'x'}, {h:fr(a2, b), v:g1 ? 'x' : 'b'}], fixe:true, apres:() => B2(S, [a1, b], [a2, b]),
      oui:`Des ${PL(b)} des deux côtés : les mêmes parts. ${Math.max(a1, a2)} parts, c’est plus que ${Math.min(a1, a2)}.`});
    S.vide(); const g3 = b3 < b4;
    await qcm(S, {q:'Autant de parts. Le plus grand ?', opts:[{h:fr(hh, b3), v:g3 ? 'b' : 'x'}, {h:fr(hh, b4), v:g3 ? 'x' : 'b'}], fixe:true, apres:() => B2(S, [hh, b3], [hh, b4]),
      oui:`${plu(hh, 'part')} des deux côtés. Mais coupé en ${Math.min(b3, b4)}, les parts sont plus grosses que coupé en ${Math.max(b3, b4)}. ${fr(hh, Math.min(b3, b4))} gagne.`,
      non:() => `Tu as peut-être regardé le ${Math.max(b3, b4)} : il est plus grand. Mais coupé en ${Math.max(b3, b4)}, les parts sont plus petites. ${fr(hh, Math.min(b3, b4))} gagne.`}); },
    v => { if(v.a1 === v.a2) v.a2 = v.a2 < v.b - 1 ? v.a2 + 1 : v.a2 - 1; if(v.b3 === v.b4) v.b4 = v.b4 < 10 ? v.b4 + 1 : v.b4 - 1; }, 'faciles'),
  /* Parts différentes, cas simple : une seule tablette à recouper (les quarts rentrent dans les huitièmes). */
  sc(['Première fraction', ...frP('a1', 'b1', 3, 4, {bmax:5}), 'Deuxième fraction : parts 2 fois plus petites', p('a2', 'Haut', 1, v => 2*v.b1 - 1, 5)], async (S, v) => { const {a1, b1, a2} = v, b2 = 2*b1;
    await c04_memes(S, [a1, b1], [a2, b2]);
    S.note(`Ici, une seule tablette à recouper : chaque ${PART[b1] || 'part'} donne 2 ${PL(b2)}.`); await S.suite(); },
    v => { if(v.a2 === 2*v.a1) v.a2 += v.a2 < 2*v.b1 - 1 ? 1 : -1; }, 'memes1'),
  /* 5. Parts différentes, cas général : aucune tablette ne rentre dans l'autre. Il cherche le nombre commun aux deux listes, et il dit pourquoi celui-là. */
  sc(['Première fraction', ...frP('a1', 'b1', 2, 3, {bmax:6}), 'Deuxième fraction', ...frP('a2', 'b2', 3, 4, {bmax:6})], (S, v) => c04_memes(S, [v.a1, v.b1], [v.a2, v.b2], {pourquoi:true,
      but:`${fr(v.a1, v.b1)} ou ${fr(v.a2, v.b2)} ? Cette fois, recoupe les deux tablettes pour avoir les mêmes parts.`}),
    v => { if(v.b1 === v.b2) v.b2 += v.b2 < 6 ? 1 : -1; v.a2 = Math.min(v.a2, v.b2 - 1); inegales(v, 'a1', 'b1', 'a2', 'b2'); }),
  /* Encore une paire, seul. Cette fois, c'est lui qui écrit les deux hauts. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 2, {bmax:5}), 'Deuxième fraction', ...frP('a2', 'b2', 2, 5, {bmax:5})], (S, v) => c04_memes(S, [v.a1, v.b1], [v.a2, v.b2], {hauts:true, but:`À toi, encore une paire. ${fr(v.a1, v.b1)} ou ${fr(v.a2, v.b2)} ? Recoupe pour avoir les mêmes parts.`}),
    v => { if(v.b1 === v.b2) v.b2 += v.b2 < 5 ? 1 : -1; v.a2 = Math.min(v.a2, v.b2 - 1); inegales(v, 'a1', 'b1', 'a2', 'b2'); }, 'memes3'),
  /* 6. Le piège des gros nombres. Il parie, la tablette est recoupée sous ses yeux. Puis deux duels où il transforme lui-même ; dans le dernier, ce sont les gros nombres qui gagnent. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 2), 'Deuxième fraction', ...frP('a2', 'b2', 4, 10)], async (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, un = A1 > A2, f1 = fr(v.a1, v.b1), f2 = fr(v.a2, v.b2);
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`Sans dessin. Le plus grand : ${f1} ou ${f2} ?`, opts:[{h:f1, v:un ? 'b' : 'x'}, {h:f2, v:un ? 'x' : 'b'}], fixe:true, apres:async () => { S.svg.textContent = ''; const R = deuxBarres(S, [v.a1, v.b1], [v.a2, v.b2], {listes:false}); if(D <= 36) await R.va(D); },
      oui:`Avec les mêmes parts : ${fr(A1, D)} et ${frp(A2, D, '.')} ${un ? f1 : f2} est plus grand. De gros nombres ne font pas une grosse fraction.`});
    for(const [[a, b], [c, d], fin] of [[[1, 3], [3, 12], 'Encore de gros nombres qui perdent.'], [[1, 2], [7, 10], 'Ici, ce sont les gros nombres qui gagnent. On ne devine pas avec la taille des nombres : on met les mêmes parts.']]){ const k = d/b, F = fr(a, b), G = fr(c, d), g = a*k > c;
      S.vide(); egal(S, a, b, d);
      await c04_haut(S, [a, b], d, {q:`Mets ${F} en ${PL(d)}. Quel nombre manque ?`, apres:() => { S.svg.textContent = ''; c04_une(S, a, b, k); }});
      S.vide(); deuxBarres(S, [a, b], [c, d], {listes:false}).set(k, 1);
      await quest(S, {q:`Alors, le plus grand : ${F} ou ${G} ?`, opts:[{h:F, v:g ? 'b' : 'x'}, {h:G, v:g ? 'x' : 'b'}], fixe:true, oui:`${fr(a*k, d)} contre ${frp(c, d, '.')} ${g ? F : G} est plus grand. ${fin}`}); } },
    v => inegales(v, 'a1', 'b1', 'a2', 'b2')),
  /* Les deux fractions changent, sans tablette : il trouve le nombre commun dans les deux listes écrites, il écrit les deux hauts, il compare. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 4, {bmax:5}), 'Deuxième fraction', ...frP('a2', 'b2', 2, 5, {bmax:5})], async (S, v) => { const f = [[v.a1, v.b1], [v.a2, v.b2]], [b1, b2] = [v.b1, v.b2], D = ppcm(b1, b2), F = fr(v.a1, b1), G = fr(v.a2, b2), A1 = v.a1*D/b1, A2 = v.a2*D/b2, un = A1 > A2, gb = Math.max(b1, b2), su = [D === b1, D === b2];
    c04_listes(S, 110, [[`Liste de ${b1} :`, b1, 6], [`Liste de ${b2} :`, b2, 6]], 0); S.svg.append(fsvg(105, 40, v.a1, b1, 30), tx(170, 58, 'ou', 'etiq doux', 20), fsvg(235, 40, v.a2, b2, 30)); cadre(S, 0, 205);
    await quest(S, {q:'Sans tablette. Quel nombre est dans les deux listes ?', opts:[String(D), String(b1 + b2), String(D > gb ? D - gb : D + 1)], bon:String(D),
      apres:() => { S.svg.querySelectorAll('.c04l').forEach(x => x.remove()); c04_listes(S, 110, [[`Liste de ${b1} :`, b1, 6], [`Liste de ${b2} :`, b2, 6]], D); },
      oui:`${D} est dans les deux listes. On met tout en ${D} parts.`,
      non:r => { const u = +r % b1 === 0, w = +r % b2 === 0; return (u || w ? `${r} est dans la liste de ${u ? b1 : b2}, pas dans celle de ${u ? b2 : b1}.` : `${r} n’est dans aucune des deux listes.`) + ` ${D} est dans les deux.`; }});
    const ecris = () => { S.svg.textContent = ''; cadre(S, 18, 178); f.forEach(([a, b], i) => S.svg.append(fsvg(110, 48 + i*78, a, b, 28), tx(170, 66 + i*78, '=', 'etiq', 28), fsvg(230, 48 + i*78, su[i] ? a*D/b : '?', D, 28))); };
    S.vide(); ecris();
    for(const i of [0, 1]) if(!su[i]) await c04_haut(S, f[i], D, {q:`${i ? 'À l’autre' : 'Mets la première en ' + D + ' parts'} : ${fr(f[i][0], f[i][1])} = ${frp('?', D, '.')} Quel nombre manque ?`, apres:() => { su[i] = true; ecris(); }});
    await quest(S, {q:`Alors, le plus grand : ${F} ou ${G} ?`, opts:[{h:F, v:un ? 'b' : 'x'}, {h:G, v:un ? 'x' : 'b'}], fixe:true, apres:() => { S.svg.textContent = ''; deuxBarres(S, f[0], f[1], {listes:false}).set(D/b1, D/b2); cadre(S, 6, 190); },
      oui:`${fr(A1, D)} contre ${frp(A2, D, '.')} ${un ? F : G} est plus grand.`}); },
    v => { if(v.b1 === v.b2) v.b2 += v.b2 < 5 ? 1 : -1; v.a2 = Math.min(v.a2, v.b2 - 1); inegales(v, 'a1', 'b1', 'a2', 'b2'); }, 'deuxhauts'),
  /* Quatre chemins. Il cherche le plus court ; l'appli dit pourquoi, quelle que soit sa réponse. Puis il compare. */
  sc([], async S => { S.svg.append(tx(170, 150, '4', 'etiq doux', 90));
    S.ask('Pour comparer deux fractions, tu connais quatre chemins.'); S.note('Mêmes parts ? Je compte. Autant de parts ? Les plus grosses gagnent. Une avant la moitié, l’autre après ? Ça suffit. Sinon, je recoupe.'); await S.suite();
    const CHEM = [{h:'Mêmes parts : je compte', v:'bas'}, {h:'Autant de parts : leur taille', v:'haut'}, {h:'Je regarde la moitié', v:'moitie'}, {h:'Je recoupe', v:'recoupe'}];
    for(const [f1, f2, court] of [[[5, 8], [7, 8], 'bas'], [[1, 5], [1, 8], 'haut'], [[2, 5], [5, 8], 'moitie'], [[2, 3], [3, 4], 'recoupe']]){ S.vide(); const [a, b] = f1, [c, d] = f2, F = fr(a, b), G = fr(c, d), D = ppcm(b, d), g = a*d > c*b;
      S.svg.append(fsvg(105, 132, a, b, 46), tx(170, 156, 'ou', 'etiq doux', 24), fsvg(235, 132, c, d, 46));
      const raison = {bas:'Les parts sont déjà les mêmes : il suffit de compter.', haut:`${plu(a, 'part')} de chaque côté : il suffit de regarder la taille des parts.`, moitie:'Une est avant la moitié, l’autre est après : ça suffit.', recoupe:'Les deux dépassent la moitié : ça ne les départage pas. Il faut recouper.'}[court];
      await quest(S, {q:'Le chemin le plus court ?', opts:CHEM, bon:court, fixe:true, oui:raison,
        non:r => (r === 'bas' ? `Des ${PL(b)} et des ${PL(d)} : pas les mêmes parts. ` : r === 'haut' ? `${a} parts et ${c} parts : pas autant. ` : r === 'moitie' && (2*a < b) === (2*c < d) ? `Les deux sont ${2*a < b ? 'avant' : 'après'} la moitié : ça ne les départage pas. ` : court === 'recoupe' ? '' : 'Ton chemin marche, mais il est plus long. ') + raison});
      await quest(S, {q:`Le plus grand : ${F} ou ${G} ?`, opts:[{h:F, v:g ? 'b' : 'x'}, {h:G, v:g ? 'x' : 'b'}], fixe:true,
        apres:() => { S.svg.textContent = ''; if(court === 'recoupe'){ const R = deuxBarres(S, f1, f2, {listes:false}); R.set(D/b, D/d); } else { const [U, V] = B2(S, f1, f2) || []; if(court === 'moitie') S.svg.append(s('line', {x1:145, y1:30, x2:145, y2:240, class:'mi'}), tx(145, 262, 'la moitié', 'etiq', 16)); } },
        oui:court === 'bas' ? `Mêmes parts : ${Math.max(a, c)}, c’est plus que ${Math.min(a, c)}.` : court === 'haut' ? `Coupé en ${Math.min(b, d)}, la part est plus grosse. ${g ? F : G} gagne.` : court === 'moitie' ? `${F} : moins que la moitié. ${G} : plus que la moitié. ${G} gagne.` : `Mêmes parts : ${fr(a*D/b, D)} et ${frp(c*D/d, D, '.')} ${g ? F : G} gagne.`}); } }, undefined, 'chemins'),
  /* 7. Ranger trois fractions. S'il se trompe, il voit les deux tablettes en cause, puis il continue lui-même. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 8), 'Deuxième fraction', ...frP('a2', 'b2', 1, 2), 'Troisième fraction', ...frP('a3', 'b3', 3, 4)], async (S, v) => {
    const fs = [[v.a1, v.b1], [v.a2, v.b2], [v.a3, v.b3]].sort((x, y) => x[0]/x[1] - y[0]/y[1]); let reste = shuffle(fs.map((f, i) => ({h:fr(f[0], f[1]), v:'v' + i}))); const q0 = () => S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); q0();
    for(let i = 0; i < fs.length - 1; i++){ S.ask(i ? 'Et ensuite ?' : 'Du plus petit au plus grand. Le plus petit ?'); const r = await S.choix(reste, 'v' + i);
      if(!S.juste){ const j = +r.slice(1); S.svg.textContent = ''; B2(S, fs[i], fs[j]); S.svg.append(s('line', {x1:145, y1:30, x2:145, y2:240, class:'mi'}), tx(145, 262, 'la moitié', 'etiq', 16)); S.note(`Regarde. ${c04_raison(fs[i], fs[j])}`, true); await S.suite(); S.svg.textContent = ''; q0(); }
      $('note').textContent = ''; $('note').className = ''; reste = reste.filter(o => o.v !== 'v' + i); }
    $('ans').textContent = ''; $('ans').className = ''; S.svg.textContent = ''; B3(S, fs); S.ask('Rangé.', true); S.note(`Du plus petit au plus grand : ${fs.map(f => fr(f[0], f[1])).join(sg('<'))}`); await S.suite(); },
    v => { const F = i => v['a' + i]/v['b' + i];                        // trois fractions différentes : on fait tourner le haut de celle qui fait doublon
      [2, 3].forEach(i => { for(let t = 0; t < 40 && [1, 2, 3].some(j => j < i && Math.abs(F(j) - F(i)) < 1e-9); t++){ const bb = v['b' + i]; v['a' + i] = v['a' + i] % (bb - 1) + 1; if(t % 11 === 10) v['b' + i] = bb < 12 ? bb + 1 : bb - 1; }
        v['a' + i] = Math.min(v['a' + i], v['b' + i] - 1); }); }),
  /* 8. Dans sa vie : le lait. D'abord ce qu'est 1 litre. Il parie ; les deux bouteilles sont recoupées en mêmes parts sous ses yeux. */
  sc(['La recette demande', ...frP('a1', 'b1', 3, 4, {bmax:6}), 'Tu as', ...frP('a2', 'b2', 1, 2, {bmax:6})], async (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, assez = A2 >= A1;
    const L = bouteille({cx:170, cy:150, r:112, n:1}); prendre(L.parts[0], true); S.svg.append(L.g, tx(170, 290, '1 litre de lait', 'etiq', 20)); S.ask('Voici 1 litre de lait : une grande bouteille pleine.'); await S.suite();
    S.vide(); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`Recette : ${litre(v.a1, v.b1)} de lait. Tu as ${litre(v.a2, v.b2)}. Assez ?`, opts:['Oui', 'Non'], bon:assez ? 'Oui' : 'Non', fixe:true,
      apres:async () => { S.svg.textContent = ''; S.svg.dataset.u = 'L'; const R = deuxBouteilles(S, [v.a1, v.b1], [v.a2, v.b2]); await R.va(D); },
      oui:(v.b1 === v.b2 ? 'Les mêmes parts. ' : D === Math.max(v.b1, v.b2) ? `On recoupe en ${PL(D)} : les mêmes parts. ` : `${D} est dans la liste de ${v.b1} et dans celle de ${v.b2} : on recoupe tout en ${D} parts. `) + `Il faut ${fr(A1, D)}, tu as ${frp(A2, D, '.')} ` + (assez ? 'C’est assez.' : `Il manque ${fr(A1 - A2, D)} de litre.`)}); }),
  /* Deux autres situations, avec des paires neuves. */
  sc([], S => tours(S, [0, 1], async i => { S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    if(!i) await quest(S, {q:`Deux pizzas pareilles. Léa mange ${fr(3, 8)} de la sienne. Tom, ${fr(1, 4)} de la sienne. Qui a mangé le plus ?`, opts:['Léa', 'Tom', 'Pareil'], bon:'Léa', fixe:true,
      apres:() => { S.svg.textContent = ''; [[3, 8, 92, 'Léa'], [2, 8, 248, 'Tom']].forEach(([a, b, cx, qui]) => { const P = pizza({cx, cy:150, r:72, n:b}); P.parts.forEach((part, j) => prendre(part, j < a)); S.svg.append(P.g, tx(cx, 252, qui, 'etiq', 19)); }); S.svg.append(fsvg(92, 34, 3, 8, 20), fsvg(226, 34, 1, 4, 20), tx(249, 46, '=', 'etiq', 20), fsvg(272, 34, 2, 8, 20)); },
      oui:`Un quart, c’est 2 huitièmes. Léa : 3 huitièmes. Léa a mangé une part de plus.`, non:r => r === 'Tom' ? `${fr(1, 4)} a l’air gros. Mais un quart, c’est 2 huitièmes seulement. Léa en a 3.` : ''});
    else await quest(S, {q:`Deux verres pareils. Celui de Léa : plein aux ${fr(2, 3)}. Celui de Tom : aux ${fr(3, 5)}. Qui a le plus à boire ?`, opts:['Léa', 'Tom', 'Pareil'], bon:'Léa', fixe:true,
      apres:async () => { S.svg.textContent = ''; await c04_verres(S, [2, 3], [3, 5], 15); },
      oui:`15 est dans la liste de 3 et celle de 5. Léa : 2 × 5, ça fait ${frp(10, 15, '.')} Tom : 3 × 3, ça fait ${frp(9, 15, '.')} Léa a un peu plus.`}); }), undefined, 'vie2')
];
/* ───── deuxième tour : outils du chapitre 4 (c04_…) ───── */
/* le signe posé en grand ENTRE les deux fractions, une pizza sous chacune : on voit de quel côté il s'ouvre */
function c04_signe(S, f1, f2, sig){ [[f1, 80], [f2, 260]].forEach(([[a, b], cx]) => { const P = pizza({cx, cy:156, r:52, n:b}); P.parts.forEach((part, i) => prendre(part, i < a)); S.svg.append(fsvg(cx, 46, a, b, 38), P.g); }); S.svg.append(tx(170, 70, sig, 'etiq', 58)); cadre(S, 6, 216); }
/* des listes de nombres de parts, écrites à part du dessin, avec leur nom ; le nombre commun est entouré */
function c04_listes(S, y, L, D){ const x0 = 22 + Math.max(...L.map(l => l[0].length))*6.4; L.forEach(([nom, b, n], i) => { const g = s('g', {class:'sauts c04l'}), yy = y + i*40, pas = Math.min(34, (322 - x0 - 16)/Math.max(n - 1, 1)); g.append(tx(20, yy, nom, 'ptag', 14));
    for(let k = 1; k <= n; k++){ const x = x0 + 14 + (k - 1)*pas, ici = b*k === D; if(ici) g.append(s('rect', {x:x - 16, y:yy - 21, width:32, height:29, rx:9, class:'saut ok'})); g.append(tx(x, yy, b*k, 'etiq' + (ici ? '' : ' doux'), 18)); } S.svg.append(g); }); }
/* « 1/3 = ?/12 » : il trouve le haut. L'explication part de sa réponse. */
const c04_haut = (S, [a, b], d, o) => { const k = d/b, bon = `Chaque ${PART[b] || 'part'} est recoupé en ${k} : ${a} × ${k} = ${a*k}.`;
  return quest(S, {q:o.q, opts:[String(a*k), String(a + d - b), String(a)], apres:o.apres, oui:bon,
    non:r => (r === 'x1' ? `Tu as ajouté ${d - b} en haut, comme en bas. ` : `Tu as laissé ${a} en haut. `) + bon}); };
/* une seule tablette recoupée : elle ne montre que la fraction dont on parle */
function c04_une(S, a, b, k){ const F = barre({x:20, y:96, w:200, h:60, n:b}); S.svg.append(F.g); grosTraits(S, F, b); F.coupe(b*k); F.parts.forEach((part, i) => prendre(part, i < a*k)); S.svg.append(fsvg(246, 122, a, b, 20), tx(277, 134, '=', 'etiq', 21), fsvg(310, 122, a*k, b*k, 20)); cadre(S, 66, 186); }
/* pourquoi x est plus petit que y : d'abord la moitié, sinon la taille des parts */
function c04_raison(x, y){ const X = fr(x[0], x[1]), Y = fr(y[0], y[1]), p = f => 2*f[0] - f[1], ou = f => p(f) < 0 ? 'avant la moitié' : p(f) > 0 ? 'après la moitié' : 'juste la moitié';
  if(Math.sign(p(x)) !== Math.sign(p(y))) return `${X} : ${ou(x)}. ${Y} : ${ou(y)}.`;
  if(x[1] === y[1]) return `Mêmes parts : ${x[0]}, c’est moins que ${y[0]}. ${X} est plus petit.`;
  if(x[0] === y[0]) return `Autant de parts. Mais coupé en ${x[1]}, les parts sont plus petites. ${X} est plus petit.`;
  const D = ppcm(x[1], y[1]); return `Avec les mêmes parts : ${fr(x[0]*D/x[1], D)} et ${frp(y[0]*D/y[1], D, '.')} ${X} est plus petit.`; }
/* deux verres debout, remplis par le bas, recoupés en D parts l'un après l'autre */
async function c04_verres(S, f1, f2, D){ const mk = ([a, b], cx, qui) => { const g = s('g', {class:'forme bouteille'}), noms = s('g'), H = 190, yb = 262, W = 84; S.svg.append(tx(cx, 40, qui, 'etiq', 18), g, noms);
    const X = {n:b, maj(){ g.textContent = noms.textContent = ''; const n = X.n, k = n/b, ph = H/n; for(let i = 0; i < n; i++){ const part = s('g', {class:'part'}, s('rect', {x:cx - W/2 + 3, y:yb - (i + 1)*ph + 1, width:W - 6, height:ph - 2, rx:Math.min(4, ph/3), class:'corps'})); prendre(part, i < a*k); g.append(part); }
      g.append(s('path', {class:'verre', style:'fill:none', d:`M${cx - W/2},${yb - H - 10} V${yb - 6} q0,9 9,9 H${cx + W/2 - 9} q9,0 9,-9 V${yb - H - 10}`})); noms.append(fsvg(cx + 68, 120, a, b, 22)); if(k > 1) noms.append(tx(cx + 68, 176, '=', 'etiq', 20), fsvg(cx + 68, 200, a*k, n, 22)); }}; X.maj(); return X; };
  const L = [mk(f1, 72, 'Léa'), mk(f2, 236, 'Tom')]; cadre(S, 16, 276); for(const X of L){ await S.wait(650); X.n = D; X.maj(); } await S.wait(300); }
/* « mêmes parts », faite par l'élève (d'après memesParts du moteur) : l'aide nomme le bouton à toucher, les listes sont écrites à part, et avec o.hauts c'est lui qui trouve les deux hauts */
async function c04_memes(S, f1, f2, o){ o = o || {}; const [a1, b1] = f1, [a2, b2] = f2, F1 = fr(a1, b1), F2 = fr(a2, b2), D = ppcm(b1, b2), su = [!o.hauts, !o.hauts]; $('vif').className = '';
  const A = recoupe2(S, f1, f2, {}), set0 = A.set, cache = () => [A.U, A.V].forEach((X, i) => { if(X.k > 1 && !su[i]){ X.noms.lastChild.remove(); X.noms.append(fsvg(310, X.y + 22, '?', X.f[1]*X.k, 20)); } }); A.set = (x, y) => { set0(x, y); cache(); };
  const geste = () => { const h = A.n1() < A.n2(), X = h ? A.U : A.V, ou = h ? 'en haut' : 'en bas'; return X.k >= 6 ? `Trop loin. Touche − pour revenir.` : `Touche + ${ou} pour recouper.`; };
  await essaie(S, A, {but:o.but || `${F1} ou ${F2} ? Recoupe pour avoir les mêmes parts.`, nomme:() => `${A.n1()} parts en haut, ${A.n2()} parts en bas. ${geste()}`,
    indice:() => `En haut, tu peux avoir ${listeDe(b1, Math.max(D, 2*b1))} parts. En bas : ${listeDe(b2, Math.max(D, 2*b2))}. Touche + jusqu’au même nombre.`, montre:`${D} parts en haut, ${D} parts en bas : les mêmes parts.`});
  $('outils').textContent = ''; $('outils').className = ''; const n = A.n1(), A1 = a1*n/b1, A2 = a2*n/b2, un = A1 > A2;
  cadre(S, 6, 272); c04_listes(S, 218, [['Parts possibles en haut :', b1, n/b1], ['Parts possibles en bas :', b2, n/b2]], n);
  S.ask(`${n} parts en haut, ${n} parts en bas : les mêmes parts.`); S.note(`${n} est dans les deux listes.` + (n !== D ? ` ${D} aussi : avec ${D}, il y a moins de parts à compter.` : '')); await S.suite(); $('note').textContent = ''; $('note').className = '';
  if(o.pourquoi) await quest(S, {q:`Pourquoi ${n} parts ?`, opts:[{h:`${n} est dans la liste de ${b1} et dans celle de ${b2}`, v:'b'}, {h:`On coupe toujours en ${n}`, v:'x1'}, {h:`${n} est un grand nombre`, v:'x2'}],
    oui:`${n} est dans les deux listes. Alors les deux tablettes peuvent avoir ${n} parts : les mêmes parts.`,
    non:r => r === 'x1' ? `Pas toujours : ça dépend des parts de départ. Regarde les deux listes.` : 'Grand ou petit, peu importe. Regarde les deux listes.'});
  S.svg.querySelectorAll('.c04l').forEach(x => x.remove()); cadre(S, 6, 190);
  if(o.hauts) for(const [i, f] of [[0, f1], [1, f2]]) if(n !== f[1]) await c04_haut(S, f, n, {q:`${fr(f[0], f[1])} = ${frp('?', n, '.')} Quel nombre manque ?`, apres:() => { su[i] = true; A.set(A.U.k, A.V.k); }});
  return quest(S, {q:`Compare les parts orange. Le plus grand : ${F1} ou ${F2} ?`, opts:[{h:F1, v:un ? 'b' : 'x'}, {h:F2, v:un ? 'x' : 'b'}], fixe:true,
    oui:`${fr(A1, n)} contre ${frp(A2, n, '.')} Mêmes parts : ${Math.max(A1, A2)}, c’est plus que ${Math.min(A1, A2)}. Donc ${un ? F1 : F2} est plus grand que ${frp(un ? a2 : a1, un ? b2 : b1, '.')}`}); }
/* deux nombres sur la même ligne, chacun écrit en fraction au-dessus de son point */
function deuxPts(S, n, max, i1, i2){ marques(S, {max, n, pts:[[i1, ''], [i2, '']]}); const px = i => 30 + 280*i/(max*n), pres = Math.abs(px(i1) - px(i2)) < 40;
  S.svg.append(fsvg(px(i1), 108, i1, n, 21), fsvg(px(i2), pres ? 58 : 108, i2, n, 21)); }
/* a parts à ranger dans des pizzas de b parts : il touche une pizza, elle se remplit (b parts, ou ce qui reste). Le compte s'écrit au milieu : 4, 8, 11. */
function rangePizzas(S, a, b){ const U = Math.ceil(a/b), M = unites({forme:'pizza', U, n:b}), bad = s('g'); S.svg.append(M.g, bad); S.svg.classList.add('touche'); let ordre = [], libre = true;
  const k = () => Math.min(a, ordre.length*b);
  const maj = () => { bad.textContent = ''; const nb = {}; ordre.forEach((u, i) => { nb[u] = Math.min(b, a - i*b); const F = M.F[u], c = Math.min(a, (i + 1)*b); bad.append(s('circle', {cx:F.o.cx, cy:F.o.cy, r:19, class:'badge'}), tx(F.o.cx, F.o.cy + 7, c, 'etiq', 19)); });
    M.F.forEach((F, u) => F.parts.forEach((part, i) => prendre(part, i < (nb[u] || 0)))); };
  M.touche = part => { if(!libre || ordre.includes(part.u) || k() >= a) return; ordre.push(part.u); maj(); };
  const A = {k, ok:() => k() === a, gagne(){ ordre = M.F.map((_, u) => u); maj(); }, rate(){ ordre = [0]; maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; }}; maj(); S.at = A; return A; }
/* deux bouteilles d'un litre : ce qu'il faut, ce que j'ai. On peut les regraduer en D parts, l'une après l'autre. */
function deuxBouteilles(S, f1, f2){ const mk = (f, cx, titre) => { const F = bouteille({cx, cy:158, r:100, n:f[1]}), noms = s('g'); S.svg.append(tx(cx, 42, titre, 'etiq doux', 16), F.g, noms); return {F, f, cx, noms, n:f[1]}; };
  const U = mk(f1, 72, 'Il faut'), V = mk(f2, 232, 'Tu as');
  const maj = () => [U, V].forEach(X => { const [a, b] = X.f, k = X.n/b; X.F.coupe(X.n); X.F.parts.forEach((part, i) => prendre(part, i < a*k)); X.noms.textContent = ''; X.noms.append(fsvg(X.cx + 72, 132, a, b, 20)); if(k > 1) X.noms.append(tx(X.cx + 72, 184, '=', 'etiq', 20), fsvg(X.cx + 72, 206, a*k, X.n, 20)); });
  maj(); return {async va(D){ for(const X of [U, V]) if(X.n !== D){ await S.wait(650); X.n = D; maj(); } await S.wait(300); }}; }
const D4 = [
  QD('Comparer à la moitié', 1, S => { const [a, b, bon] = pick([[3, 8, 'Moins'], [5, 8, 'Plus'], [4, 8, 'Pareil'], [2, 6, 'Moins'], [4, 6, 'Plus'], [3, 10, 'Moins'], [7, 10, 'Plus'], [5, 12, 'Moins'], [7, 12, 'Plus']]);
    return qcm(S, {q:`${fr(a, b)} : plus ou moins que la moitié ?`, opts:MPP, bon, apres:() => moitie(S, B1(S, a, b)), pq:moitieTxt(a, b)}); }),
  QD('Comparer à 1 entier', 2, S => { const [a, b, bon] = pick([[5, 6, 'Moins'], [7, 6, 'Plus'], [9, 8, 'Plus'], [7, 8, 'Moins'], [3, 3, 'Pareil'], [4, 5, 'Moins'], [6, 5, 'Plus']]);
    return qcm(S, {q:`${fr(a, b)} : plus ou moins que 1 ?`, opts:MPP, bon, apres:() => pizzasN(S, a, b), pq:`1 entier, c’est ${b} ${PL(b)}. Ici, il y en a ${a} : ${a < b ? 'il en manque' : a === b ? 'juste ce qu’il faut' : 'il y en a en plus'}.`}); }),
  QD('Placer une fraction sur la droite', 3, S => { const [n, but, max, t, pq] = pick([[4, 3, 1, fr(3, 4), 'De 0 à 1, il y a 4 pas : des quarts. Trois quarts, c’est 3 pas depuis 0.'], [8, 4, 1, fr(1, 2), 'La moitié de 8 pas, c’est 4 pas. Un demi : juste au milieu.'], [6, 2, 1, fr(1, 3), '6 pas en 3 paquets pareils : 2 pas par paquet. Un tiers, c’est 2 pas depuis 0.'], [4, 5, 2, fr(5, 4), 'De 0 à 1, il y a 4 pas : des quarts. Cinq quarts, c’est 1 pas après 1.'], [10, 5, 1, fr(1, 2), 'La moitié de 10 pas, c’est 5 pas. Un demi : juste au milieu.']]), A = ligne(S, {max, n, but});
    return uneFois(S, A, `Place ${t}.`, () => `Tu étais à ${A.i()} pas de 0. ${pq}`); }),
  QD('Lire et choisir les signes plus petit, plus grand', 'signes', S => { const [f1, f2] = pick([[[3, 5], [4, 5]], [[5, 6], [1, 6]], [[3, 6], [1, 2]], [[2, 7], [5, 7]], [[7, 10], [3, 10]]]), x = f1[0]*f2[1], y = f2[0]*f1[1], bon = x < y ? '<' : x > y ? '>' : '=';
    return qcm(S, {q:'Quel signe va entre les deux ?', opts:[{h:'<span class="gsg">&lt;</span>', v:'<'}, {h:'<span class="gsg">&gt;</span>', v:'>'}, {h:'<span class="gsg">=</span>', v:'='}], bon, fixe:true, avant:() => S.svg.append(fsvg(100, 132, f1[0], f1[1], 50), tx(170, 158, '?', 'etiq doux', 44), fsvg(240, 132, f2[0], f2[1], 50)), apres:() => c04_signe(S, f1, f2, bon),
      pq:bon === '=' ? `${fr(f1[0], f1[1])} et ${fr(f2[0], f2[1])} : la même quantité.` : `${fr(f1[0], f1[1])} ${SG[bon]} ${frp(f2[0], f2[1], '.')} Le côté ouvert regarde le plus grand.`}); }),
  QD('Recouper pour avoir les mêmes parts', 4, S => { const [g, pt] = pick([[[2, 3], [5, 9]], [[1, 2], [5, 12]], [[7, 10], [3, 5]], [[5, 6], [3, 4]], [[1, 3], [2, 9]], [[3, 4], [7, 12]], [[4, 5], [3, 4]], [[2, 5], [1, 3]]]), D = ppcm(g[1], pt[1]);
    return qcm(S, {q:'Le plus grand ?', opts:[{h:fr(g[0], g[1]), v:'b'}, {h:fr(pt[0], pt[1]), v:'x'}], apres:() => { const R = deuxBarres(S, g, pt, {listes:false}); R.set(D/g[1], D/pt[1]); },
      pq:`Avec les mêmes parts : ${D === g[1] ? '' : fr(g[0], g[1]) + ' = '}${fr(g[0]*D/g[1], D)} et ${D === pt[1] ? '' : fr(pt[0], pt[1]) + ' = '}${frp(pt[0]*D/pt[1], D, '.')}`}); }),
  QD('Encadrer entre deux entiers', 'encadrer', S => { const [a, b] = pick([[7, 2], [5, 3], [9, 4], [11, 5], [7, 3], [5, 2]]), q = Math.floor(a/b);
    return qcm(S, {q:`${frp(a, b, ',')} c’est…`, opts:entre(q), fixe:true, apres:() => surLigne(S, a, b), pq:`${plu(q, 'entier')}, c’est ${q*b} ${PL(b)}. ${q + 1} entiers, c’est ${(q + 1)*b}. ${a} est entre les deux.`}); }),
  QD('Ranger des fractions', 6, async S => { const fs = pick([[[1, 6], [1, 3], [5, 6]], [[1, 4], [1, 2], [7, 8]], [[1, 10], [1, 2], [9, 10]], [[1, 5], [1, 2], [4, 5]]]), ok = await ranger(S, fs);
    if(!ok) S.pourquoi = `Du plus petit au plus grand : ${fs.map(f => fr(f[0], f[1])).join(sg('<'))}`; return ok; })
];
