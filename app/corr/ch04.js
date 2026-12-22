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
  sc([p('n', 'Chaque unité de la ligne coupée en', 4, 12, 4, {pas:2}), p('a1', 'Première flèche : haut', 1, v => v.n - 1, 3), p('a3', 'Troisième flèche : haut (plus que 1)', v => v.n + 1, v => 2*v.n - 1, 5)], async (S, v) => { const n = v.n; $('vif').className = 'gros';
    let A = ligne(S, {max:1, n, barre:true, but:v.a1, lire:i => fr(i, n)});
    await essaie(S, A, {but:`Glisse la flèche jusqu’à ${fr(v.a1, n)}.`, indice:`Compte ${plu(v.a1, 'part')} depuis 0.`});
    S.note('Une fraction, c’est aussi un endroit sur la ligne.'); await S.suite();
    S.vide(); $('vif').className = 'gros'; A = ligne(S, {max:1, n, but:n/2, lire:i => fr(i, n)});
    await essaie(S, A, {but:`Sans la tablette. Place ${fr(1, 2)}.`, nomme:() => `Là, c’est ${fr(A.i(), n)}. Je veux ${fr(1, 2)}.`, indice:'Un demi : juste au milieu, entre 0 et 1.'});
    S.note(`Tu es sur ${frp(n/2, n, '.')} C’est aussi ${fr(1, 2)} : le milieu. Deux noms, un seul endroit sur la ligne.`); await S.suite();
    S.vide(); A = ligne(S, {max:2, n, but:v.a3});
    await essaie(S, A, {but:`Sans le compteur. La ligne va jusqu’à 2. Place ${fr(v.a3, n)}.`, nomme:() => `Là, c’est ${fr(A.i(), n)}. Je veux ${fr(v.a3, n)}.`, indice:`Compte ${v.a3} ${PL(n)} depuis 0. Ça dépasse 1.`});
    S.vide(); deuxPts(S, n, 2, v.a1, v.a3);
    await quest(S, {q:'Tes deux nombres, sur la même ligne. Le plus grand ?', opts:[{h:fr(v.a1, n), v:'x'}, {h:fr(v.a3, n), v:'b'}], fixe:true,
      oui:`${fr(v.a3, n)} est plus à droite : plus loin de 0. Plus on va à droite, plus le nombre est grand.`}); }),
  /* Les signes < et > : ils naissent sur la ligne (le plus petit est à gauche), puis il les choisit lui-même trois fois. */
  sc([p('n', 'Ligne coupée en', 2, 8, 4), p('a', 'Premier nombre : haut', 1, v => 2*v.n - 1, 3), p('c', 'Deuxième nombre : haut', 1, v => 2*v.n - 1, 5)], async (S, v) => { const n = v.n, pt = Math.min(v.a, v.c), gd = Math.max(v.a, v.c), P = fr(pt, n), G = fr(gd, n);
    deuxPts(S, n, 2, pt, gd);
    await quest(S, {q:'Deux nombres sur la ligne. Le plus petit ?', opts:[{h:P, v:'b'}, {h:G, v:'x'}], oui:`${P} est à gauche : plus près de 0. C’est le plus petit.`});
    $('vif').className = 'gros'; S.vif(`${P}${sg('<')}${G}`); S.ask('Ça s’écrit avec un signe. La pointe montre le plus petit.'); S.note(`On lit : ${P} est plus petit que ${frp(gd, n, '.')}`); await S.suite();
    $('note').textContent = ''; $('note').className = ''; S.vif(`${G}${sg('>')}${P}`); S.ask('Dans l’autre sens, le signe se retourne.'); S.note(`On lit : ${G} est plus grand que ${frp(pt, n, '.')} Le côté ouvert regarde toujours le plus grand.`); await S.suite();
    for(const [f1, f2] of [[[5, 8], [3, 8]], [[1, 3], [2, 3]], [[2, 4], [1, 2]]]){ S.vide(); $('vif').className = 'gros'; const x = f1[0]*f2[1], y = f2[0]*f1[1], bon = x < y ? '<' : x > y ? '>' : '=', A = fr(f1[0], f1[1]), B = fr(f2[0], f2[1]);
      S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.vif(`${A}${trou}${B}`);
      await quest(S, {q:'Quel signe ?', opts:[{h:'<span class="gsg">&lt;</span>', v:'<'}, {h:'<span class="gsg">&gt;</span>', v:'>'}, {h:'<span class="gsg">=</span>', v:'='}], bon, fixe:true, apres:() => { S.svg.textContent = ''; B2(S, f1, f2); S.vif(`${A}${sg(bon)}${B}`); },
        oui:bon === '=' ? `${A} et ${B} : la même quantité. On met le signe égale.` : `${A} ${SG[bon]} ${frp(f2[0], f2[1], '.')} Le côté ouvert regarde le plus grand.`}); } },
    v => { if(v.a === v.c) v.c += v.c < 2*v.n - 1 ? 1 : -1; }, 'signes'),
  /* Encadrer : il range lui-même les parts dans des pizzas entières (il compte par paquets), puis sans dessin. Le mot arrive à la fin. */
  sc(['Avec les pizzas', p('b', 'Chaque pizza coupée en', 2, 6, 4), p('a', 'Parts', v => v.b + 1, v => 4*v.b - 1, 11), 'Sans dessin', p('b2', 'Bas', 2, 6, 2), p('a2', 'Haut', v => v.b2 + 1, v => 6*v.b2 - 1, 9)], async (S, v) => { const {a, b, a2, b2} = v, q = Math.floor(a/b), q2 = Math.floor(a2/b2);
    const A = rangePizzas(S, a, b);
    await essaie(S, A, {but:`Tu as ${fr(a, b)} de pizza : ${a} ${PL(b)}. Touche une pizza pour la remplir.`, nomme:() => `Tu as posé ${A.k()} ${PL(b)}. Il en reste ${a - A.k()} à poser.`, indice:`Une pizza entière prend ${b} ${PL(b)}. Touche les pizzas, une par une, jusqu’à poser les ${a}.`,
      montre:`${plu(q, 'pizza')} ${q > 1 ? 'pleines' : 'pleine'}, et ${nom(a - q*b, b)} dans la dernière.`});
    await quest(S, {q:`${fr(a, b)} de pizza, ça fait…`, opts:entre(q), bon:'b', fixe:true,
      oui:`${plu(q, 'pizza')} ${q > 1 ? 'entières' : 'entière'} : ${q*b} ${PL(b)}. Il reste ${nom(a - q*b, b)} : pas assez pour une pizza de plus. Donc entre ${q} et ${q + 1}.`});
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
    await memesParts(S, [a1, b1], [a2, b2]);
    S.note(`Ici, une seule tablette à recouper : chaque ${PART[b1] || 'part'} donne 2 ${PL(b2)}.`); await S.suite(); },
    v => { if(v.a2 === 2*v.a1) v.a2 += v.a2 < 2*v.b1 - 1 ? 1 : -1; }, 'memes1'),
  /* 5. Parts différentes, cas général : aucune tablette ne rentre dans l'autre. Il cherche le nombre commun aux deux listes, et il dit pourquoi celui-là. */
  sc(['Première fraction', ...frP('a1', 'b1', 2, 3, {bmax:6}), 'Deuxième fraction', ...frP('a2', 'b2', 3, 4, {bmax:6})], (S, v) => memesParts(S, [v.a1, v.b1], [v.a2, v.b2], {pourquoi:true,
      but:`${fr(v.a1, v.b1)} ou ${fr(v.a2, v.b2)} ? Cette fois, recoupe les deux tablettes pour avoir les mêmes parts.`}),
    v => { if(v.b1 === v.b2) v.b2 += v.b2 < 6 ? 1 : -1; v.a2 = Math.min(v.a2, v.b2 - 1); inegales(v, 'a1', 'b1', 'a2', 'b2'); }),
  /* Encore une paire, seul. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 2, {bmax:5}), 'Deuxième fraction', ...frP('a2', 'b2', 2, 5, {bmax:5})], (S, v) => memesParts(S, [v.a1, v.b1], [v.a2, v.b2], {but:`À toi, encore une paire. ${fr(v.a1, v.b1)} ou ${fr(v.a2, v.b2)} ? Recoupe pour avoir les mêmes parts.`}),
    v => { if(v.b1 === v.b2) v.b2 += v.b2 < 5 ? 1 : -1; v.a2 = Math.min(v.a2, v.b2 - 1); inegales(v, 'a1', 'b1', 'a2', 'b2'); }, 'memes3'),
  /* 6. Le piège des gros nombres. Il parie, la tablette est recoupée sous ses yeux. Puis deux duels où il transforme lui-même ; dans le dernier, ce sont les gros nombres qui gagnent. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 2), 'Deuxième fraction', ...frP('a2', 'b2', 4, 10)], async (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, un = A1 > A2, f1 = fr(v.a1, v.b1), f2 = fr(v.a2, v.b2);
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
    await quest(S, {q:`Sans dessin. Le plus grand : ${f1} ou ${f2} ?`, opts:[{h:f1, v:un ? 'b' : 'x'}, {h:f2, v:un ? 'x' : 'b'}], fixe:true, apres:async () => { S.svg.textContent = ''; const R = deuxBarres(S, [v.a1, v.b1], [v.a2, v.b2], {listes:false}); if(D <= 36) await R.va(D); },
      oui:`Avec les mêmes parts : ${fr(A1, D)} et ${frp(A2, D, '.')} ${un ? f1 : f2} est plus grand. De gros nombres ne font pas une grosse fraction.`});
    for(const [[a, b], [c, d], fin] of [[[1, 3], [3, 12], 'Encore de gros nombres qui perdent.'], [[1, 2], [7, 10], 'Ici, ce sont les gros nombres qui gagnent. On ne devine pas avec la taille des nombres : on met les mêmes parts.']]){ const k = d/b, F = fr(a, b), G = fr(c, d), g = a*k > c;
      S.vide(); egal(S, a, b, d);
      await quest(S, {q:`Mets ${F} en ${PL(d)}. Quel nombre manque ?`, opts:[String(a*k), String(a + d - b), String(a)], apres:() => { S.svg.textContent = ''; const R = deuxBarres(S, [a, b], [c, d], {listes:false}); R.set(k, 1); },
        oui:`Chaque ${PART[b]} est recoupé en ${k}. ${F} = ${frp(a*k, d, '.')}`, non:r => r === 'x1' ? `Tu as ajouté ${d - b} en haut, comme en bas. Mais chaque ${PART[b]} est recoupé en ${k} : ${a} devient ${a*k}.` : ''});
      await quest(S, {q:`Alors, le plus grand : ${F} ou ${G} ?`, opts:[{h:F, v:g ? 'b' : 'x'}, {h:G, v:g ? 'x' : 'b'}], fixe:true, oui:`${fr(a*k, d)} contre ${frp(c, d, '.')} ${g ? F : G} est plus grand. ${fin}`}); } },
    v => inegales(v, 'a1', 'b1', 'a2', 'b2')),
  /* Trois chemins. Il choisit le sien (rien n'est jugé) ; l'appli dit si ce chemin mène au bout, et lequel est le plus court. Puis il répond. */
  sc([], async S => { S.svg.append(tx(170, 150, '3', 'etiq doux', 90));
    S.ask('Pour comparer deux fractions, tu connais trois chemins.'); S.note('Mêmes parts ? Je compte les parts. Sinon, je regarde la moitié, ou 1 entier. Sinon encore, je recoupe pour avoir les mêmes parts.'); await S.suite();
    const CHEM = [{h:'Mêmes parts : je compte', v:'bas'}, {h:'Je regarde la moitié', v:'moitie'}, {h:'Je recoupe', v:'recoupe'}], NOMC = {bas:'compter les parts', moitie:'regarder la moitié', recoupe:'recouper'};
    for(const [f1, f2, court] of [[[3, 8], [5, 8], 'bas'], [[2, 5], [5, 8], 'moitie'], [[2, 3], [3, 4], 'recoupe']]){ S.vide(); const [a, b] = f1, [c, d] = f2, F = fr(a, b), G = fr(c, d), D = ppcm(b, d), g = a*d > c*b;
      S.svg.append(fsvg(105, 132, a, b, 46), tx(170, 156, 'ou', 'etiq doux', 24), fsvg(235, 132, c, d, 46));
      const r = await avis(S, 'Quel chemin prends-tu ?', CHEM);
      const dit = r === court ? 'Bon chemin : le plus court ici.'
        : r === 'bas' ? `Pas possible tout de suite : des ${PL(b)} et des ${PL(d)}, ce ne sont pas les mêmes parts. Plus court : ${NOMC[court]}.`
        : r === 'recoupe' ? `Ça marche, mais c’est long. Plus court : ${NOMC[court]}.`
        : court === 'bas' ? 'Ça marche. Encore plus court : les parts sont déjà les mêmes, il suffit de compter.' : 'Les deux dépassent la moitié : ça ne suffit pas pour les départager. Il faut recouper.';
      S.note(dit); await S.suite(); $('note').textContent = ''; $('note').className = '';
      await quest(S, {q:`Le plus grand : ${F} ou ${G} ?`, opts:[{h:F, v:g ? 'b' : 'x'}, {h:G, v:g ? 'x' : 'b'}], fixe:true,
        apres:() => { S.svg.textContent = ''; if(court === 'recoupe'){ const R = deuxBarres(S, f1, f2, {listes:false}); R.set(D/b, D/d); } else { const [U, V] = B2(S, f1, f2) || []; if(court === 'moitie') S.svg.append(s('line', {x1:145, y1:30, x2:145, y2:240, class:'mi'}), tx(145, 262, 'la moitié', 'etiq', 16)); } },
        oui:court === 'bas' ? `Mêmes parts : ${Math.max(a, c)}, c’est plus que ${Math.min(a, c)}.` : court === 'moitie' ? `${F} : moins que la moitié. ${G} : plus que la moitié. ${G} gagne.` : `Mêmes parts : ${fr(a*D/b, D)} et ${frp(c*D/d, D, '.')} ${g ? F : G} gagne.`}); } }, undefined, 'chemins'),
  /* 7. Ranger trois fractions. S'il se trompe, il voit les deux tablettes en cause, puis il continue lui-même. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 8), 'Deuxième fraction', ...frP('a2', 'b2', 1, 2), 'Troisième fraction', ...frP('a3', 'b3', 3, 4)], async (S, v) => {
    const fs = [[v.a1, v.b1], [v.a2, v.b2], [v.a3, v.b3]].sort((x, y) => x[0]/x[1] - y[0]/y[1]); let reste = shuffle(fs.map((f, i) => ({h:fr(f[0], f[1]), v:'v' + i}))); const q0 = () => S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); q0();
    for(let i = 0; i < fs.length - 1; i++){ S.ask(i ? 'Et ensuite ?' : 'Du plus petit au plus grand. Le plus petit ?'); const r = await S.choix(reste, 'v' + i);
      if(!S.juste){ const j = +r.slice(1); S.svg.textContent = ''; B2(S, fs[i], fs[j]); S.note(`Regarde. ${fr(fs[i][0], fs[i][1])} est plus petit que ${frp(fs[j][0], fs[j][1], '.')} Compare les deux longueurs orange.`, true); await S.suite(); S.svg.textContent = ''; q0(); }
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
      apres:async () => { S.svg.textContent = ''; const R = deuxBarres(S, [2, 3], [3, 5], {listes:false, titres:['Le verre de Léa', 'Le verre de Tom']}); await R.va(15); },
      oui:`15 est dans la liste de 3 et dans celle de 5. Léa : ${fr(10, 15)}. Tom : ${frp(9, 15, '.')} Léa a un tout petit peu plus.`}); }), undefined, 'vie2')
];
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
  QD('Placer une fraction sur la ligne', 3, S => { const [n, but, max, t] = pick([[4, 3, 1, fr(3, 4)], [8, 4, 1, fr(1, 2)], [6, 2, 1, fr(1, 3)], [4, 5, 2, fr(5, 4)], [10, 5, 1, fr(1, 2)]]);
    return uneFois(S, ligne(S, {max, n, but}), `Place ${t}.`, `La flèche est maintenant au bon endroit. De 0 à 1, il y a ${n} pas : on compte les pas depuis 0.`); }),
  QD('Lire et choisir les signes plus petit, plus grand', 'signes', S => { const [f1, f2] = pick([[[3, 5], [4, 5]], [[5, 6], [1, 6]], [[3, 6], [1, 2]], [[2, 7], [5, 7]], [[7, 10], [3, 10]]]), x = f1[0]*f2[1], y = f2[0]*f1[1], bon = x < y ? '<' : x > y ? '>' : '=';
    return qcm(S, {q:'Quel signe va entre les deux ?', opts:[{h:'<span class="gsg">&lt;</span>', v:'<'}, {h:'<span class="gsg">&gt;</span>', v:'>'}, {h:'<span class="gsg">=</span>', v:'='}], bon, fixe:true, avant:() => S.svg.append(fsvg(100, 132, f1[0], f1[1], 50), tx(170, 158, '?', 'etiq doux', 44), fsvg(240, 132, f2[0], f2[1], 50)), apres:() => B2(S, f1, f2),
      pq:bon === '=' ? `${fr(f1[0], f1[1])} et ${fr(f2[0], f2[1])} : la même quantité.` : `${fr(f1[0], f1[1])} ${SG[bon]} ${frp(f2[0], f2[1], '.')} Le côté ouvert regarde le plus grand.`}); }),
  QD('Recouper pour avoir les mêmes parts', 4, S => { const [g, pt] = pick([[[2, 3], [5, 9]], [[1, 2], [5, 12]], [[7, 10], [3, 5]], [[5, 6], [3, 4]], [[1, 3], [2, 9]], [[3, 4], [7, 12]]]), D = ppcm(g[1], pt[1]);
    return qcm(S, {q:'Le plus grand ?', opts:[{h:fr(g[0], g[1]), v:'b'}, {h:fr(pt[0], pt[1]), v:'x'}], apres:() => { const R = deuxBarres(S, g, pt, {listes:false}); R.set(D/g[1], D/pt[1]); },
      pq:`Avec les mêmes parts : ${fr(g[0]*D/g[1], D)} et ${frp(pt[0]*D/pt[1], D, '.')}`}); }),
  QD('Encadrer entre deux entiers', 'encadrer', S => { const [a, b] = pick([[7, 2], [5, 3], [9, 4], [11, 5], [7, 3], [5, 2]]), q = Math.floor(a/b);
    return qcm(S, {q:`${frp(a, b, ',')} c’est…`, opts:entre(q), fixe:true, apres:() => surLigne(S, a, b), pq:`${plu(q, 'entier')}, c’est ${q*b} ${PL(b)}. ${q + 1} entiers, c’est ${(q + 1)*b}. ${a} est entre les deux.`}); }),
  QD('Ranger des fractions', 6, async S => { const fs = pick([[[1, 6], [1, 3], [5, 6]], [[1, 4], [1, 2], [7, 8]], [[1, 10], [1, 2], [9, 10]], [[1, 5], [1, 2], [4, 5]]]), ok = await ranger(S, fs);
    if(!ok) S.pourquoi = `Du plus petit au plus grand : ${fs.map(f => fr(f[0], f[1])).join(sg('<'))}`; return ok; })
];
