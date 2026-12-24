/* ───────── les pages du chapitre 7 ─────────
   Le fil : 1 kilo = 1000 grammes (on les compte), donc 1 gramme = 1 millième de kilo.
   Les poids sont en grammes, l'écran de la balance est en kilos, et il reste éteint jusqu'à « Valider » : c'est l'élève qui fait le lien. */
const C07_ECRAN = 'L’écran s’allume quand tu valides.';
const c07_compte = (n, pas) => Array.from({length:n}, (_, i) => pas*(i + 1)).join(', ');                    // « 100, 200, 300 »
/* d'autres objets de tous les jours */
function c07_sac(S, x, y, mot, sous){ const g = s('g', {class:'c07obj', transform:`translate(${x},${y})`}, s('path', {d:'M-52,-64 L-44,-84 H44 L52,-64Z', class:'blanc'}), s('rect', {x:-52, y:-64, width:104, height:140, rx:6, class:'blanc'}), s('rect', {x:-52, y:-36, width:104, height:40, class:'bleu'}), tx(0, -9, mot, 'etiq', 18), tx(0, 44, sous, 'etiq', 24)); S.svg.append(g); return g; }
function c07_pasteque(S, x, y){ const g = s('g', {transform:`translate(${x},${y})`}, s('ellipse', {cx:0, cy:0, rx:92, ry:66, fill:'#6DB07A', stroke:'#1E2230', 'stroke-width':2.5})); [-58, -30, 0, 30, 58].forEach(d => g.append(s('path', {d:`M${d},${-Math.sqrt(1 - d*d/8464)*62} Q${d*1.25},0 ${d},${Math.sqrt(1 - d*d/8464)*62}`, fill:'none', stroke:'#2F6B41', 'stroke-width':5, 'stroke-linecap':'round'}))); S.svg.append(g); return g; }
function c07_bouteille(S, x, y, mot){ const g = s('g', {class:'c07obj', transform:`translate(${x},${y})`}, s('rect', {x:-10, y:-92, width:20, height:12, rx:3, class:'bleu'}), s('path', {d:'M-9,-80 V-66 Q-30,-52 -30,-30 V76 Q-30,86 -20,86 H20 Q30,86 30,76 V-30 Q30,-52 9,-66 V-80Z', class:'blanc'}), s('path', {d:'M-27,-22 H27 V76 Q27,83 20,83 H-20 Q-27,83 -27,76Z', fill:'#9CC9E8'}), s('rect', {x:-30, y:0, width:60, height:34, class:'bleu'}), tx(0, 23, mot, 'etiq', 15)); S.svg.append(g); return g; }
function c07_chrono(S, y, t, rang){ const [e, d] = t.split(','), T = tx(196, y + 36, '', 'ecranB', 27), ts = (q, c) => { const el = s('tspan', {class:c}); el.textContent = q; return el; }; T.append(e + ',', ts(d[0], 'fh'), ts(d[1], 'fc'), ts(d[2], 'fm'), ' s');
  S.svg.append(s('g', {class:'balance'}, s('rect', {x:108, y, width:176, height:52, rx:10, class:'cadran'})), T, tx(58, y + 34, rang, 'etiq', 20)); }
/* poser des tablettes de 100 g une à une : le compte s'écrit dessus (100, 200… ) */
function c07_tablettes(S){ const G = s('g'); let n = 0, libre = true; cadre(S, 22, 204); S.svg.append(tx(170, 44, 'Il faut 1 kilo : 1000 g', 'etiq', 18), G); S.svg.classList.add('stable'); $('vif').className = 'gros';
  const box = h('div', {class:'bourse'}), bp = h('button', {class:'pb c07b k100', 'aria-label':'Poser une tablette de 100 grammes'}, '+ 1 tablette'), bm = h('button', {class:'pb vider', 'aria-label':'Enlever une tablette'}, 'Enlever');
  const maj = () => { G.textContent = ''; for(let i = 0; i < n; i++) G.append(c07_tablette(27 + (i % 5)*60, 64 + Math.floor(i/5)*48, 100*(i + 1))); S.vif(n ? `${n} ${n > 1 ? 'tablettes' : 'tablette'} : ${100*n} g` : 'Aucune tablette'); bp.disabled = !libre || n >= 15; bm.disabled = !libre || !n; };
  bp.onclick = () => { if(libre && n < 15){ n++; maj(); } }; bm.onclick = () => { if(libre && n){ n--; maj(); } }; box.append(bp, bm); $('outils').append(box); maj();
  const A = {n:() => n, pose(v){ n = v; maj(); }, ok:() => n === 10, gagne(){ A.pose(10); }, rate(){ A.pose(7); }, hasard(){ A.pose(Math.floor(Math.random()*15)); }, fige(){ libre = false; maj(); }}; S.at = A; return A; }
/* pourquoi l'un est plus lourd : on regarde chiffre sous chiffre, de gauche à droite */
const c07_duelDit = (g1, g2) => { const a = chif(g1), b = chif(g2), i = [1, 2, 3].find(j => a[j] !== b[j]); return (i === 3 ? 'Mêmes dixièmes, mêmes centièmes. ' : i === 2 ? 'Mêmes dixièmes. ' : '') + `Les ${C07_NOMS[i - 1]}s : ${Math.max(a[i], b[i])} contre ${Math.min(a[i], b[i])}.`; };

const CM = [
  /* Avant tout : le kilo et le gramme, avec des objets qu'on a tenus en main. 1 kilo = 1000 grammes, compté par tablettes de 100 g. */
  sc([], async S => { c07_sansVues(); cadre(S, 58, 246); c07_sucre(S, 95, 140); c07_trombone(S, 245, 122);
    await c07_q(S, {q:'Un paquet de sucre pèse 1 kilo. Un trombone pèse 1 gramme. Combien de trombones pour peser autant que le paquet ?', opts:['10', '100', '1000'], bon:'1000',
      apres:() => S.svg.append(tx(170, 236, '1 kilo = 1000 grammes', 'etiq', 22)), oui:'Il en faut 1000. 1 kilo, c’est 1000 grammes. Le mot « kilo » veut dire mille.',
      non:r => `${r} trombones, ça ne pèse que ${r} grammes. Bien trop léger. Il en faut 1000 : le mot « kilo » veut dire mille.`});
    S.vide(); c07_sansVues(); const A = c07_tablettes(S);
    await essaie(S, A, {but:'Une tablette de chocolat pèse 100 grammes. Pose des tablettes jusqu’à faire 1 kilo.', nomme:() => A.n() < 10 ? `Tu as ${100*A.n()} g. Il manque ${1000 - 100*A.n()} g pour arriver à 1000 g.` : `Tu as ${100*A.n()} g. C’est ${100*A.n() - 1000} g de trop.`,
      indice:'Compte de 100 en 100 : 100, 200, 300… jusqu’à 1000.', montre:'10 tablettes de 100 g : 100, 200, 300… jusqu’à 1000 g.'});
    S.note('10 tablettes de 100 g font 1000 g : 1 kilo. On écrit <b>kg</b> pour kilo et <b>g</b> pour gramme. 1 kg = 1000 g.'); await S.suite(); }, null, 'kilo'),
  /* 1. Le pari : 0,5 kg ou 0,125 kg ? (le piège « 125 est plus grand que 5 »). Les cases de 100 g se remplissent une à une. */
  sc([p('d', 'Premier sachet : dixièmes', 1, 9, 5, {aff:x => '0,' + x + ' kg'}), pGr('m', 'Deuxième sachet', 125)], async (S, v) => { const {d, m} = v, un = 100*d > m, [, D] = chif(m), T = kg3(m); c07_sansVues();
    cadre(S, 48, 240); c07_etiquette(S, 62, `0,${d} kg`, 'bonbons'); c07_etiquette(S, 168, `${T} kg`, 'bonbons');
    const fin = `0,${d} kg : ${d} ${d > 1 ? 'cases' : 'case'} de 100 g. ${100*d} g. ${T} kg : ${D === 1 ? '1 seule case' : `${D} cases`}, et un petit bout. Ses autres chiffres comptent des bouts plus petits.`;
    await c07_q(S, {q:'Deux sachets de bonbons. Le plus lourd ?', opts:[{h:`0,${d} kg`, v:un ? 'b' : 'x'}, {h:`${T} kg`, v:un ? 'x' : 'b'}], fixe:true,
      anime:async () => { S.svg.textContent = ''; cadre(S, 0, 206); S.svg.append(tx(170, 14, '1 kilo, coupé en 10 cases de 100 g', 'etiq doux', 14)); const J1 = c07_jauge(S, 46, `0,${d} kg`), J2 = c07_jauge(S, 140, `${T} kg`); await J1.va(100*d, true); await J2.va(m, true); },
      oui:fin, non:() => (un ? `${m} a l’air plus grand que ${d}. Mais regarde les cases. ` : `0,${d} est plus court. Mais regarde les cases. `) + fin}); },
    v => { if(v.m % 10 === 0) v.m++; }),
  /* 2. Le geste : couper en 10, toucher une part, la voir grossir, la recouper en 10… Avant chaque coupe, il prédit le poids d'une part. */
  sc([], async S => { c07_sansVues(); cadre(S, 0, 76); const R1 = c07_rang(S, 26, 38); S.svg.append(tx(170, 17, '1 kilo de chocolat : 1000 g', 'etiq', 15)); S.svg.classList.add('stable');
    S.ask('Voici 1 kilo de chocolat : 1000 grammes. Coupe-le en 10 parts égales.'); await S.bouton('Couper en 10'); await R1.coupe();
    await c07_q(S, {q:'1000 g partagés en 10 parts égales. 1 part pèse…', opts:['1 g', '10 g', '100 g'], bon:'100 g', anime:() => R1.ecris('100'), oui:'10 parts de 100 g : 100, 200, 300… jusqu’à 1000 g. Le compte est bon.',
      non:r => `10 parts de ${r}, ça ne ferait que ${r === '10 g' ? 100 : 10} g. Il faut arriver à 1000 g : 10 parts de 100 g.`});
    c07_vues(S, {a:1, b:10, u:'kg'}); await c07_dis(S, '1 part sur 10 : 1 dixième de kilo. Tu sais l’écrire : 0,1 kg. 1 dixième de kilo pèse 100 g.', '', '1 kilo coupé en 10 : 1 part pèse 100 g.');
    S.ask('Touche une part. On va la regarder de plus près.'); const p1 = await c07_touche(S, R1.parts); cadre(S, 0, 154); await c07_grossit(S, p1, 26, 38, 104, 'ta part de 100 g, en grand'); const R2 = c07_rang(S, 104, 38, true);
    S.ask('Voici ta part de 100 g, en grand. Coupe-la en 10.'); await S.bouton('Couper en 10'); c07_sansVues(); await R2.coupe();
    await c07_q(S, {q:'100 g partagés en 10 parts égales. 1 petite part pèse…', opts:['1 g', '10 g', '100 g'], bon:'10 g', anime:() => R2.ecris('10'), oui:'10 petites parts de 10 g : 10, 20, 30… jusqu’à 100 g.',
      non:r => r === '1 g' ? '10 parts de 1 g, ça ne ferait que 10 g. Il faut arriver à 100 g : 10 parts de 10 g.' : '100 g, c’est la part entière. Coupée en 10, chaque morceau est plus petit : 10 g.'});
    c07_vues(S, [{a:1, b:10, u:'kg'}, {a:1, b:100, u:'kg'}]); await c07_dis(S, 'Un dixième coupé en 10 : ça donne des centièmes. 1 centième de kilo : 0,01 kg. Il pèse 10 g.', '', '100 g coupés en 10 : 1 petite part pèse 10 g.');
    S.ask('Touche une petite part de 10 g.'); const p2 = await c07_touche(S, R2.parts); cadre(S, 0, 232); await c07_grossit(S, p2, 104, 38, 182, 'ta part de 10 g, en grand'); const R3 = c07_rang(S, 182, 38, true);
    S.ask('Voici ta part de 10 g, en grand. Coupe-la encore en 10.'); await S.bouton('Couper en 10'); c07_sansVues(); await R3.coupe();
    await c07_q(S, {q:'10 g partagés en 10 parts égales. 1 miette pèse…', opts:['1 g', '10 g', '100 g'], bon:'1 g', anime:() => R3.ecris('1'), oui:'10 miettes de 1 g : 10 g. Le compte est bon.',
      non:r => (r === '10 g' ? '10 g, c’est la part entière. ' : '100 g, c’est plus que la part entière. ') + '10 miettes de 1 g font 10 g.'});
    S.ask('10 g coupés en 10 : 1 miette pèse 1 g.', true); S.note('Tu as coupé 3 fois en 10 : 100 g, puis 10 g, puis 1 g. Combien de miettes de 1 g dans tout le kilo ? Tu vas les compter.'); await S.suite(); }),
  /* Les 1000 miettes, comptées de 100 en 100. Le mot « millième » et son écriture arrivent après. */
  sc([], async S => { c07_sansVues(); const K = c07_plaques(S);
    S.ask('Tout le kilo, en miettes de 1 g. Dans un carré : 100 miettes. Touche les carrés un par un pour les compter.'); await K.compte(); $('vif').textContent = '';
    S.svg.append(s('rect', {x:K.P[0].x, y:K.P[0].y, width:K.c/10, height:K.c/10, class:'c07mil'}), s('path', {d:`M${K.P[0].x + 3},${K.P[0].y + 6} L21,172`, class:'c07acc'}), s('rect', {x:14, y:172, width:14, height:14, class:'c07mil'}), tx(36, 185, '1 miette : 1 g. Il y en a 1000.', 'etiq g', 16));
    await c07_q(S, {q:'1 part sur 10 : un dixième. 1 part sur 100 : un centième. Et 1 miette sur 1000 : c’est un…', opts:['centième', 'millier', 'millième'], bon:'millième', oui:'Dix, dixième. Cent, centième. Mille, <b>millième</b>. 1 gramme, c’est 1 millième de kilo.',
      non:r => r === 'millier' ? 'Un millier, c’est 1000 choses. Ici, c’est 1 seule miette sur 1000 : un <b>millième</b>. 1 gramme, c’est 1 millième de kilo.' : 'Un centième, c’est 1 sur 100. Ici, il y a 1000 miettes : 1 sur 1000, un <b>millième</b>. 1 gramme, c’est 1 millième de kilo.'});
    const carte = places(`0,${dx(0)}${cx(0)}${mx(1)}`, [['0 kilo'], ['0 dixième', 'lh'], ['0 centième', 'lc'], ['1 millième : 1 gramme', 'lm']]);
    await c07_q(S, {q:'Un dixième : 0,1. Un centième : 0,01. Un millième s’écrit…', opts:['0,100', '0,001', '0,0001'], bon:'0,001', oui:'Chaque fois qu’on coupe en 10, le 1 va une place plus à droite.' + carte,
      non:r => (r === '0,100' ? '0,100, c’est 1 dixième : 100 g.' : 'Un zéro de trop.') + ' Chaque fois qu’on coupe en 10, le 1 va une place plus à droite.' + carte});
    c07_vues(S, {a:1, b:1000, u:'kg'}); S.ask('Un millième s’écrit 0,001.', true); S.note(`1 g, c’est 1 miette sur 1000 : ${c07_fr(1)} de kilo. Ça s’écrit 0,001 kg.`); await S.suite(); }, null, 'mille'),
  /* 3. Il pèse. D'abord il dit combien de grammes, puis il pose les poids sans voir l'écran. Des dixièmes, puis des centièmes. */
  sc([p('b1', 'Premier poids', 100, 900, 300, {pas:100, aff:x => kgc(x) + ' kg'}), p('b2', 'Deuxième poids', 110, 990, 250, {pas:10, gros:100, aff:x => kgc(x) + ' kg'})], async (S, v) => { const {b1, b2} = v, d1 = b1/100, T1 = kgc(b1); c07_sansVues();
    cadre(S, 56, 236); c07_sac(S, 170, 150, 'FARINE', T1 + ' kg'); const fin = `Dans ${T1}, le ${d1} est juste après la virgule : ${plu(d1, 'dixième')}. ${d1 > 1 ? `${d1} fois 100 g : ${c07_compte(d1, 100)} g.` : '1 fois 100 g.'}`;
    await c07_q(S, {q:`La recette demande ${T1} kg de farine. 1 dixième de kilo pèse 100 g. ${T1} kg, ça fait combien de grammes ?`, opts:[gram(d1), gram(10*d1), gram(b1)], bon:gram(b1),
      apres:() => { S.svg.textContent = ''; cadre(S, 90, 184); c07_rangP(S, Array(d1).fill(100), 150, `${d1} poids de 100 g : ${b1} g`, 'c07h'); }, oui:fin,
      non:r => (r === gram(d1) ? `${d1} g, ce serait ${d1} poids de 1 g : des millièmes. ` : `${10*d1} g, ce serait ${d1} poids de 10 g : des centièmes. `) + fin});
    S.vide(); let A = c07_balance(S, {but:b1});
    await c07_pese(S, A, b1, `Pèse ${T1} kg de farine. ${C07_ECRAN} Pour enlever un poids, touche-le.`);
    await c07_dis(S, `${b1} g. L’écran écrit ${kg3(b1)} kg : ${plu(d1, 'dixième')}, 0 centième, 0 millième. C’est bien ${T1} kg.`);
    S.vide(); A = c07_balance(S, {but:b2});
    await c07_pese(S, A, b2, `Pèse ${kgc(b2)} kg de sucre. Regarde bien la place de chaque chiffre.`);
    S.note(`${b2} g.` + places(kgCoul(b2), lignesKg(b2))); await S.suite(); },
    v => { if(v.b2 % 100 === 0) v.b2 += 50; }),
  /* 4. Trois chiffres après la virgule : chaque chiffre compte une sorte de poids. */
  sc([pGr('g', 'Le poids', 125)], async (S, v) => { const g = v.g, [, D, C, M] = chif(g), A = c07_balance(S, {but:g});
    await c07_pese(S, A, g, `Pèse ${kg3(g)} kg de beurre. Cette fois, 3 chiffres après la virgule.`);
    S.ask('Chaque chiffre après la virgule compte une sorte de poids. Le 1er : ceux de 100 g. Le 2e : ceux de 10 g. Le 3e : ceux de 1 g.', true); await c07_dis(S, places(kgCoul(g), lignesKg(g)));
    await c07_q(S, {q:`${100*D} g, ${10*C} g et ${M} g. En tout, ça fait…`, opts:[gram(D + C + M), gram(g), gram(10*g)], bon:gram(g), oui:`${c07_som(`${100*D} + ${10*C} + ${M} : ${g} g.`)} ${kg3(g)} kg, c’est ${g} g.`,
      non:r => r === gram(D + C + M) ? `${D + C + M}, c’est le nombre de poids. Mais ils ne pèsent pas tous pareil. ${c07_som(`${100*D} + ${10*C} + ${M} : ${g} g.`)}` : `${10*g} g, ce serait plus d’1 kilo. ${c07_som(`${100*D} + ${10*C} + ${M} : ${g} g.`)}`}); },
    v => { if(v.g % 10 === 0) v.g++; }),
  /* Les échanges, sans la balance : 10 millièmes = 1 centième, 100 millièmes = 1 dixième. Puis 0,132 = 132 millièmes = 132/1000. */
  sc([], async S => { c07_sansVues(); const K = c07_plaque(S);
    S.ask('Voici encore tout le kilo : 10 carrés de 100 miettes. Touche un carré pour le voir en grand.'); await K.ouvre();
    S.ask('Ce carré, c’est 1 dixième de kilo : 100 g. Une petite case : 1 millième, 1 g. Touche les colonnes pour compter les cases.'); await K.compte(); K.teinte(1, 'cent');
    await c07_q(S, {q:'Regarde la colonne violette : 10 millièmes. 10 millièmes, ça fait un…', opts:['millième', 'centième', 'dixième'], bon:'centième', oui:'10 millièmes = 1 centième. Comme 10 poids de 1 g pèsent autant qu’1 poids de 10 g. 0,010 = 0,01.',
      non:r => (r === 'dixième' ? '1 dixième de kilo, ici, c’est tout le carré : 100 cases.' : '1 millième, c’est 1 seule petite case.') + ' La colonne a 10 cases : 10 millièmes = 1 centième. Comme 10 poids de 1 g pèsent autant qu’1 poids de 10 g.'});
    K.teinte(10, 'pris');
    await c07_q(S, {q:'Tout le carré : 100 millièmes. 100 millièmes, ça fait un…', opts:['centième', 'dixième', 'kilo'], bon:'dixième', oui:'100 millièmes = 1 dixième. Comme 100 poids de 1 g pèsent autant qu’1 poids de 100 g. 0,100 = 0,1.',
      non:r => (r === 'kilo' ? '1 kilo, ce serait 1000 millièmes : les 10 carrés.' : '1 centième, c’est 1 seule colonne : 10 cases.') + ' Le carré a 100 cases : 100 millièmes = 1 dixième. 0,100 = 0,1.'});
    S.vide(); c07_sansVues(); cadre(S, 28, 166); c07_blocs(S, 132); const somme = '1 dixième : 100 millièmes. 3 centièmes : 30 millièmes. Et 2 millièmes. ' + c07_som('100 + 30 + 2 : 132.');
    await c07_q(S, {q:'0,132 kg : 1 dixième, 3 centièmes, 2 millièmes. En tout, ça fait combien de millièmes ?', opts:['6', '132', '1320'], bon:'132', oui:somme,
      non:r => (r === '6' ? '6, c’est le nombre de morceaux. Mais ils n’ont pas la même taille. ' : '1320 millièmes, ce serait plus d’1 kilo. ') + somme});
    c07_vues(S, {a:132, b:1000, u:'kg'}); S.note(`0,132 se lit aussi « 132 millièmes ». En fraction : ${c07_fr(132)}. Sur la balance : 132 g.`); await S.suite(); }, null, 'echanges'),
  /* Dans l'autre sens : des grammes vers les kilos. Il écrit le nombre chiffre par chiffre. Les zéros gardent les places vides. */
  sc([], S => tours(S, [[234, 'Une assiette de pâtes'], [65, 'Un œuf'], [6, 'Un morceau de sucre']], async ([g, quoi]) => { const [, D, C, M] = chif(g); c07_sansVues(); const A = c07_ecris(S, {but:g});
    if(g > 100) await c07_q(S, {q:`${quoi} : ${g} g. C’est plus ou moins qu’1 kilo ?`, opts:['Moins d’1 kilo', 'Plus d’1 kilo'], bon:'Moins d’1 kilo', oui:`1 kilo, c’est 1000 g. ${g} g, c’est moins. Donc 0 avant la virgule.`});
    await c07_ecrit(S, A, g, `${quoi} : ${g} g. Écris ce poids en kilos` + (g > 100 ? ' avec les + et les −.' : '.'));
    S.note(g > 100 ? `${g} g = ${kg3(g)} kg. ${D} poids de 100 g, ${C} poids de 10 g, ${M} poids de 1 g : les 3 chiffres après la virgule.` : g > 10 ? `${g} g = ${kg3(g)} kg. Aucun poids de 100 g : le 0 garde la place des dixièmes. Sans lui, on lirait 0,${g} kg : ${10*g} g.` : `${g} g = ${kg3(g)} kg. Deux places vides : deux zéros les gardent. ${g} g, c’est ${plu(g, 'millième')} de kilo.`); await S.suite(); }), null, 'envers'),
  /* 5. Lire chiffre par chiffre : ce que vaut chaque chiffre, l'un après l'autre. Puis les millièmes ailleurs que sur la balance : le chronomètre. */
  sc([p('d', 'Dixièmes', 1, 9, 1), p('c', 'Centièmes', 1, 9, 2), p('m', 'Millièmes', 1, 9, 5)], async (S, v) => { const {d, c, m} = v, g = 100*d + 10*c + m, T = kg3(g), CL = ['c07h', 'c07c', 'c07m']; c07_sansVues();
    cadre(S, 96, 182); let E = c07_etiquette(S, 110, T + ' kg', 'bonbons');
    const tour = (i, ch, y, haut, bas) => { const fin = `Le ${ch} est à la ${C07_RANG[i]} place après la virgule : des ${C07_NOMS[i]}s, des poids de ${POIDS[i]} g. ${ch} fois ${POIDS[i]} g : ${POIDS[i]*ch} g.`;
      return c07_q(S, {q:`Un sachet de bonbons : ${T} kg. Dans ${T}, le ${ch} vaut…`, opts:[gram(ch), gram(10*ch), gram(100*ch)], bon:gram(POIDS[i]*ch),
        apres:() => { if(E){ E.remove(); E = null; } cadre(S, haut, bas); c07_rangP(S, Array(ch).fill(POIDS[i]), y, `${ch} poids de ${POIDS[i]} g : ${POIDS[i]*ch} g`, CL[i]); }, oui:fin,
        non:r => { const j = [gram(100*ch), gram(10*ch), gram(ch)].indexOf(r); return `${r}, ce serait ${ch} poids de ${POIDS[j]} g : le ${C07_RANG[j]} chiffre. ` + fin; }}); };
    await tour(1, c, 150, 92, 182); await tour(2, m, 232, 92, 262); await tour(0, d, 66, 8, 262);
    await c07_dis(S, `${c07_som(`${100*d} + ${10*c} + ${m} : ${g} g.`)} Chaque chiffre a sa place, et sa sorte de poids.` + places(kgCoul(g), lignesKg(g)));
    S.vide(); c07_sansVues(); cadre(S, 58, 214); c07_chrono(S, 70, '9,784', '1er'); c07_chrono(S, 150, '9,789', '2e'); 
    await c07_q(S, {q:'Jeux olympiques de Paris, finale du 100 mètres : les temps des deux premiers. Dans 9,784 s, le 4, c’est…', opts:['4 dixièmes de seconde', '4 centièmes de seconde', '4 millièmes de seconde'], bon:'4 millièmes de seconde',
      oui:'Le 3e chiffre après la virgule : des millièmes. Ici, des millièmes de seconde. Ils ne servent pas qu’aux kilos.', non:r => (r[2] === 'd' ? 'Les dixièmes, c’est le 1er chiffre après la virgule : le 7.' : 'Les centièmes, c’est le 2e chiffre après la virgule : le 8.') + ' Le 4 est le 3e : des millièmes de seconde.'});
    await c07_q(S, {q:'9,784 et 9,789 : seul le dernier chiffre change. L’écart entre les deux coureurs, c’est…', opts:['5 millièmes de seconde', '5 centièmes de seconde', '5 secondes'], bon:'5 millièmes de seconde',
      oui:'Le dernier chiffre : les millièmes. 4 pour l’un, 9 pour l’autre. De 4 à 9 : 5 millièmes de seconde. Moins qu’un clin d’œil.', non:() => 'Le dernier chiffre, c’est celui des millièmes. 4 pour l’un, 9 pour l’autre. De 4 à 9 : 5 millièmes de seconde.'}); },
    v => { if(v.d === v.c) v.c = v.c % 9 + 1; while(v.m === v.c || v.m === v.d) v.m = v.m % 9 + 1; }),
  /* 6. Les zéros : à la fin, ils ne changent rien. Devant le chiffre, ils le poussent d'une place : 0,5 puis 0,05 puis 0,005. */
  sc([p('k', 'Le chiffre', 1, 9, 5)], async (S, v) => { const k = v.k; c07_sansVues(); cadre(S, 48, 240); c07_etiquette(S, 62, `0,${k} kg`); c07_etiquette(S, 168, `0,${k}00 kg`);
    const fin = `Les deux zéros de 0,${k}00 disent : aucun centième, aucun millième. Aucun poids en plus. ${100*k} g des deux côtés.`;
    await c07_q(S, {q:`Deux sachets : 0,${k} kg et 0,${k}00 kg. Le plus lourd ?`, opts:[`0,${k} est plus lourd`, 'Pareil', `0,${k}00 est plus lourd`], bon:'Pareil',
      apres:() => { S.svg.textContent = ''; cadre(S, 38, 238); c07_rangP(S, Array(k).fill(100), 96, `0,${k} kg : ${k} poids de 100 g`, 'c07h'); c07_rangP(S, Array(k).fill(100), 206, `0,${k}00 kg : ${k} poids de 100 g, et rien d’autre`, 'c07h'); },
      oui:fin, non:r => (r.includes('00 est') ? `${k}00 a l’air plus grand que ${k}. ` : `0,${k} est plus court, mais il ne lui manque rien. `) + fin});
    S.vide(); const A = c07_balance(S, {but:10*k});
    await c07_pese(S, A, 10*k, `Maintenant, le zéro passe devant le ${k}. Pèse 0,0${k} kg.`);
    await c07_dis(S, `0,0${k} kg : 0 dixième, ${plu(k, 'centième')}. ${k} poids de 10 g : ${10*k} g. Ce zéro-là change tout : il pousse le ${k} d’une place.`);
    S.vide(); c07_sansVues(); cadre(S, 6, 264); c07_rangP(S, Array(k).fill(100), 64, `0,${k} kg : ${100*k} g`, 'c07h'); c07_rangP(S, Array(k).fill(10), 148, `0,0${k} kg : ${10*k} g`, 'c07c'); S.svg.append(tx(170, 236, `0,00${k} kg : ?`, 'etiq c07m', 20)); const fin3 = `Le ${k} est à la 3e place : ${plu(k, 'millième')}, ${k} poids de 1 g. Le même chiffre ${k}, trois poids différents : c’est sa place qui décide.`;
    await c07_q(S, {q:`Et avec deux zéros devant : 0,00${k} kg, c’est…`, opts:[gram(k), gram(10*k), gram(100*k)], bon:gram(k),
      apres:() => { S.svg.textContent = ''; c07_rangP(S, Array(k).fill(100), 64, `0,${k} kg : ${100*k} g`, 'c07h'); c07_rangP(S, Array(k).fill(10), 148, `0,0${k} kg : ${10*k} g`, 'c07c'); c07_rangP(S, Array(k).fill(1), 232, `0,00${k} kg : ${k} g`, 'c07m'); },
      oui:fin3, non:r => (r === gram(10*k) ? `${10*k} g, c’est 0,0${k} kg : un seul zéro devant. ` : `${100*k} g, c’est 0,${k} kg : aucun zéro devant. `) + fin3});
    S.note(`Après la virgule, un zéro à la fin ne change rien : 0,${k} = 0,${k}0 = 0,${k}00. Un zéro devant le ${k} le pousse d’une place : 10 fois plus léger.`); await S.suite(); }),
  /* 7. Comparer : il pose lui-même les zéros pour avoir 3 chiffres partout, puis il compare chiffre sous chiffre. Trois duels, trois pièges. */
  sc(['Première question', p('c1', 'Premier poids : centièmes', 11, 99, 35, {aff:x => '0,' + x + ' kg'}), pGr('m2', 'Deuxième poids', 125), 'Deuxième question', p('d3', 'Premier poids : dixièmes', 1, 9, 4, {aff:x => '0,' + x + ' kg'}), pGr('m4', 'Deuxième poids', 405)], async (S, v) => {
    const duel = async (t1, g1, g2, phrase, montre, plus) => { const t2 = kg3(g2), T1 = kg3(g1), un = g1 > g2, G = Math.max(g1, g2), P = Math.min(g1, g2), vides = 3 - t1.split(',')[1].length; c07_sansVues(); const L = c07_aligne(S, t1, t2);
      S.ask(`${phrase} ${t1} kg et ${t2} kg. Pour comparer : 3 chiffres partout. Touche ${vides > 1 ? 'les cases vides pour y poser des zéros' : 'la case vide pour y poser un zéro'}.`); await L.fini();
      S.ask(`${t1} = ${T1}. Pars de la gauche. Touche la première colonne où les deux chiffres sont différents.`); await L.differe();
      const fin = `${c07_duelDit(g1, g2)} ${plus || ''}${G} g contre ${P} g.`;
      await c07_q(S, {q:'Voilà le premier chiffre différent. On s’arrête là : c’est lui qui décide. Le plus lourd ?', opts:[{h:`${T1} kg`, v:un ? 'b' : 'x'}, {h:`${t2} kg`, v:un ? 'x' : 'b'}], fixe:true,
        anime:async () => { S.svg.textContent = ''; cadre(S, montre === 'poids' ? 38 : 6, montre === 'poids' ? 238 : montre === 'loupe' ? 262 : 216); if(montre === 'poids'){ c07_rangP(S, enPieces(g1, POIDS), 96, `${T1} kg : ${g1} g`); c07_rangP(S, enPieces(g2, POIDS), 206, `${t2} kg : ${g2} g`); return; }
          const J1 = c07_jauge(S, 34, `${T1} kg : ${g1} g`), J2 = c07_jauge(S, montre === 'loupe' ? 122 : 150, `${t2} kg : ${g2} g`); await J1.va(g1); await J2.va(g2); if(montre === 'loupe') J2.loupe(g2); },
        oui:fin, non:() => (un ? `Plus de chiffres ne veut pas dire plus lourd. ` : `Moins de chiffres ne veut pas dire plus lourd. `) + fin}); };
    await duel('0,' + v.c1, 10*v.c1, v.m2, 'Deux poids.'); S.vide(); await duel('0,' + v.d3, 100*v.d3, v.m4, 'Encore deux poids.', 'loupe'); S.vide(); await duel('0,01', 10, 9, 'Dernier duel.', 'poids', 'Le 9 vient après : 9 millièmes, c’est moins qu’1\u00a0centième. ');
    S.note('Pour comparer deux nombres à virgule : le même nombre de chiffres partout après la virgule. Ici, 3. Puis on part de la gauche. Au premier chiffre différent, c’est fini : le plus grand des deux gagne.'); await S.suite(); },
    v => { if(v.c1 % 10 === 0) v.c1++; ['m2', 'm4'].forEach(k => { if(v[k] % 10 === 0) v[k]++; }); }),
  /* 8. Entre deux nombres : la règle des poids, qu'on regarde de plus en plus près. Il nomme un trait, il place un nombre sans aide, et il recommence une fois de plus. */
  sc([p('c', 'Premier poids : centièmes', 11, 98, 12, {aff:x => '0,' + x + ' kg'}), p('k', 'Millièmes en plus', 1, 9, 5)], async (S, v) => { const {c, k} = v, D = Math.floor(c/10), j = c % 10, n1 = x => x === 0 ? '0' : x === 10 ? '1' : '0,' + x, n2 = x => x % 10 ? '0,' + x : n1(x/10);
    const lo = n2(c), hi = n2(c + 1), bD = n1(D), bD1 = n1(D + 1), v1 = lo + k, v2 = k < 9 ? lo + (k + 1) : hi; c07_sansVues();
    const R = c07_regle(S, {lo:0, hi:10000, pas:1000}), q0 = D === 9 ? 7 : D - 1, entre = x => `${n1(x)} et ${n1(x + 1)}`, fin1 = `${lo} : ${plu(D, 'dixième')} et ${plu(j, 'centième')}. Un peu plus que ${bD}. Pas encore ${bD1}.`;
    await c07_q(S, {q:`La règle des poids, de 0 à 1 kg. Chaque trait : 1 dixième. ${lo} kg, c’est entre…`, opts:[entre(q0), entre(q0 + 1), entre(q0 + 2)], bon:entre(D), oui:fin1, non:() => fin1});
    const b1 = R.bande(1000*D); S.ask(`${lo} est quelque part dans le bout orange. Touche-le pour le regarder de plus près.`); await R.touche(b1); await R.zoom(1000*D); R.etiq('bouts'); R.pointe(j);
    const fin2 = `${plu(j, 'trait')} après ${bD} : ${plu(D, 'dixième')} et ${plu(j, 'centième')}. C’est ${lo}.`;
    await c07_q(S, {q:`Le bout entre ${bD} et ${bD1}, en grand. Il est coupé en 10 : chaque trait, 1 centième. La flèche montre…`, opts:[`0,${D}0${j}`, lo, n2(c + (j < 9 ? 1 : -1))].sort(), bon:lo, apres:() => { R.sansPointe(); R.etiq('tous'); R.pointe(j, lo); },
      oui:fin2, non:r => (r === `0,${D}0${j}` ? `${r}, ce serait ${plu(j, 'millième')} après ${bD} : bien plus près de ${bD}. Ici, chaque trait est 1 centième. ` : 'Compte les traits depuis le bord gauche. ') + fin2});
    const fin3 = `Entre ${lo} et ${hi}, encore 9 traits : ${lo}1, ${lo}2… jusqu’à ${lo}9. Ce sont des millièmes.`;
    await c07_q(S, {q:`${lo} et ${hi} : deux traits voisins. Entre les deux, y a-t-il d’autres nombres ?`, opts:['Oui', 'Non'], bon:'Oui', anime:async () => { R.sansPointe(); R.bande(100*c); await R.zoom(100*c); }, oui:fin3, non:() => 'Regarde de plus près. ' + fin3});
    R.etiq('bouts'); const A = R.curseur(k);
    await essaie(S, A, {but:`Place ${v1} sur la règle. Aucun nombre ne s’affiche : compte les traits.`, nomme:() => `Ta flèche est sur ${R.nom(A.i())}. Je veux ${v1}.`, indice:`Chaque trait : 1 millième de plus. ${v1}, c’est ${plu(k, 'trait')} après ${lo}.`, montre:`${plu(k, 'trait')} après ${lo} : ${v1}.`});
    R.sansCurseur(); R.etiq('tous'); R.pointe(k, v1); const fin4 = `Entre ${v1} et ${v2}, encore 9 traits : ${v1}1, ${v1}2… Il suffit d’écrire un chiffre de plus.`;
    await c07_q(S, {q:`Et entre ${v1} et ${v2}, deux traits voisins ?`, opts:['Il n’y a plus rien', 'Il y a encore des nombres'], bon:'Il y a encore des nombres', anime:async () => { R.sansPointe(); R.bande(100*c + 10*k); await R.zoom(100*c + 10*k); }, oui:fin4, non:() => 'Regarde encore de plus près. ' + fin4});
    S.note('Entre deux nombres à virgule, on peut toujours en trouver d’autres. Il suffit de regarder de plus près.'); await S.suite(); },
    v => { if(v.c % 10 === 0) v.c++; }),
  /* Plus d'1 kilo : le chiffre avant la virgule compte les kilos entiers. 1,250 kg = 1250 g, et dans l'autre sens. */
  sc([], async S => { c07_sansVues(); cadre(S, 28, 250); c07_pasteque(S, 170, 104); c07_etiquette(S, 196, '1,250 kg');
    await c07_q(S, {q:'Une pastèque : 1,250 kg. Elle pèse…', opts:['moins d’1 kilo', 'juste 1 kilo', 'plus d’1 kilo'], bon:'plus d’1 kilo', oui:'Avant la virgule : 1. C’est 1 kilo entier. Après la virgule : ce qu’il y a en plus.',
      non:() => 'Regarde le chiffre avant la virgule : 1. 1 kilo entier. Et il y a encore 250 g après. Donc plus d’1 kilo.'});
    S.vide(); const A = c07_balance(S, {but:1250, poids:[1000, 100, 10, 1]});
    await c07_pese(S, A, 1250, 'Pèse 1,25 kg. Tu as un nouveau poids : 1 kg.');
    await c07_q(S, {q:'1 poids de 1 kg, et 250 g. En grammes, ça fait…', opts:['350 g', '1025 g', '1250 g'], bon:'1250 g', oui:'1 kilo : 1000 g. ' + c07_som('1000 + 250 : 1250 g.') + ' 1,250 kg = 1250 g.',
      non:r => (r === '350 g' ? '350, c’est 100 + 250. Mais le gros poids pèse 1 kilo : 1000 g.' : '1025, ce serait 1000 + 25. Ici, après la virgule : 250 g.') + ' ' + c07_som('1000 + 250 : 1250 g.')});
    S.vide(); c07_sansVues(); cadre(S, 78, 184); c07_etiquette(S, 110, '2300 g', 'un poulet');
    await c07_q(S, {q:'Dans l’autre sens. Un poulet : 2300 g. En kilos…', opts:['0,23 kg', '2,3 kg', '23 kg'], bon:'2,3 kg', apres:() => { S.svg.textContent = ''; c07_rangP(S, [1000, 1000, 100, 100, 100], 150, '2 poids de 1 kg, 3 poids de 100 g'); },
      oui:'2000 g : 2 kilos entiers. Il reste 300 g : 3 dixièmes de kilo. 2,3 kg.', non:r => (r === '23 kg' ? '23 kg, c’est le poids d’un enfant de 7 ans.' : '0,23 kg, c’est moins d’1 kilo : 230 g.') + ' 2000 g : 2 kilos entiers. Il reste 300 g : 3 dixièmes de kilo. 2,3 kg.'}); }, null, 'entier'),
  /* 9. Dans sa vie : la recette (le zéro après la virgule, à produire), puis le marché : un demi-kilo, un quart de kilo. */
  sc([p('g', 'Beurre', 15, 95, 75, {pas:5, aff:x => kg3(x) + ' kg'})], async (S, v) => { const g = v.g, A = c07_balance(S, {but:g});
    await c07_pese(S, A, g, `Recette de gâteau : ${kg3(g)} kg de beurre. Pèse-le.`);
    await c07_dis(S, `${kg3(g)} kg : 0 dixième. Donc moins de 100 g. C’est ${g} g, pas ${10*g}.`);
    S.vide(); c07_sansVues(); cadre(S, 20, 234); const J1 = c07_jauge(S, 50, 'Un demi-kilo'); let J2;
    await c07_q(S, {q:'Au marché, tu demandes un demi-kilo de cerises. 1 kilo : 1000 g. La moitié de 1000 g, c’est…', opts:['50 g', '250 g', '500 g'], bon:'500 g',
      anime:async () => { await J1.va(500, true); S.svg.append(s('line', {x1:170, y1:47, x2:170, y2:95, class:'mi'})); }, oui:`500 + 500 : 1000. Un demi-kilo : 500 g. ${fr(1, 2)} kg = 0,500 kg = 0,5 kg.`,
      non:r => (r === '50 g' ? '50 + 50, ça ne fait que 100.' : '250 + 250, ça ne fait que 500.') + ` 500 + 500 font 1000. <span class="colle">${fr(1, 2)} kg = 0,5 kg.</span>`});
    J2 = c07_jauge(S, 168, 'Un quart de kilo');
    await c07_q(S, {q:'Puis un quart de kilo de fraises. Un quart : la moitié de la moitié. La moitié de 500 g, c’est…', opts:['25 g', '250 g', '400 g'], bon:'250 g',
      anime:async () => { await J2.va(250, true); S.svg.append(s('line', {x1:100, y1:165, x2:100, y2:213, class:'mi'})); }, oui:`250 + 250 : 500. Un quart de kilo : 250 g. ${fr(1, 4)} kg = 0,250 kg = 0,25 kg.`,
      non:r => (r === '25 g' ? '25 + 25, ça ne fait que 50.' : '400 + 400, ça fait 800 : trop.') + ` 250 + 250 font 500. ${fr(1, 4)} kg = 0,250 kg = 0,25 kg.`});
    S.note(`Tu le savais déjà : ${fr(1, 2)} = 0,5. Et ${fr(1, 4)} = 0,25. En kilos : 500 g et 250 g.`); await S.suite(); }),
  /* Les litres : « milli » veut dire millième. 1 L = 1000 mL. La canette, le verre mesureur (il verse), la petite bouteille. */
  sc([], async S => { c07_sansVues(); const V = c07_verre(S, {nu:true, muet:true}); V.set(1000);
    await c07_q(S, {q:'Voici 1 litre d’eau. « Milli » veut dire millième. Dans 1 litre, il y a combien de millilitres ?', opts:['10', '100', '1000'], bon:'1000', anime:() => V.gradue(),
      oui:'1000 millilitres dans 1 litre. Comme 1000 grammes dans 1 kilo. On écrit : 1 L = 1000 mL.', non:r => `Avec ${r}, 1 millilitre serait 1 ${r === '10' ? 'dixième' : 'centième'} de litre. Un millième, c’est 1 sur 1000 : il y en a 1000. 1 L = 1000 mL.`});
    S.vide(); c07_sansVues(); c07_canette(S, 170, 150, '0,33 L'); cadre(S, 74, 222);
    await c07_q(S, {q:'Une canette : 0,33 L. En millilitres, ça fait…', opts:['33 mL', '330 mL', '3300 mL'], bon:'330 mL', anime:async () => { S.svg.textContent = ''; const V2 = c07_verre(S, {muet:true}); await V2.va(330); V2.trait(330, '0,33 L'); },
      oui:'0,33 = 0,330. 3 dixièmes de litre : 300 mL. 3 centièmes : 30 mL. En tout : 330 mL.',
      non:r => (r === '33 mL' ? '33 mL, ce serait 0,033 L : un fond de verre.' : '3300 mL, ce serait plus de 3 litres. Une canette, c’est moins d’1 litre.') + ' 0,33 = 0,330. 3 dixièmes de litre : 300 mL. 3 centièmes : 30 mL. En tout : 330 mL.'});
    S.vide(); const V3 = c07_verre(S, {geste:true, but:250}), A = V3.A;
    await essaie(S, A, {but:'La recette demande 0,25 L de lait. Verse-le dans le verre mesureur.', nomme:() => { const t = A.total(); return `Tu as versé ${t} mL : ${kg3(t)} L. ` + (t > 250 ? `C’est ${t - 250} mL de trop.` : `Il manque ${250 - t} mL.`); },
      indice:'0,25 L : 2 dixièmes de litre, 2 fois 100 mL. Et 5 centièmes : 5 fois 10 mL.', montre:'2 fois 100 mL, puis 5 fois 10 mL : 250 mL.'});
    await c07_dis(S, `250 mL. C’est un quart de litre : <span class="colle">${fr(1, 4)} L</span>. Ça s’écrit 0,25 L.`);
    S.vide(); c07_sansVues(); cadre(S, 48, 246); c07_bouteille(S, 170, 150, '500 mL');
    await c07_q(S, {q:'Dans l’autre sens. Une petite bouteille d’eau : 500 mL. En litres…', opts:['0,05 L', '0,5 L', '5 L'], bon:'0,5 L', anime:async () => { S.svg.textContent = ''; const V4 = c07_verre(S, {muet:true}); await V4.va(500); V4.trait(500, 'la moitié'); },
      oui:'500 mL : la moitié de 1000 mL. Un demi-litre : 0,500 L = 0,5 L.', non:r => (r === '5 L' ? '5 L, ce serait 5 grandes bouteilles. 500 mL, c’est moins d’1 litre.' : '0,05 L, ce serait 5 centièmes de litre : 50 mL.') + ' 500 mL : 5 fois 100 mL, 5 dixièmes de litre. 0,5 L.'}); }, null, 'litre'),
  /* Quelques millilitres : 1 mL = 0,001 L. Il remplit une petite cuillère, 5 mL, goutte de 1 mL par goutte de 1 mL. */
  sc([], async S => { c07_sansVues(); const V = c07_verre(S, {cx:104, muet:true}); V.set(1000); S.svg.append(c07_dose(294, 130, '1 mL', 1.3, 'c07eau'));
    await c07_q(S, {q:'Dans 1 litre, il y a 1000 mL. 1 mL, c’est 1 part sur 1000. En litres, ça s’écrit…', opts:['0,1 L', '0,01 L', '0,001 L'], bon:'0,001 L', oui:'1 mL : 1 millième de litre. 0,001 L. Comme 1 gramme : 0,001 kg.',
      non:r => (r === '0,1 L' ? '0,1 L, c’est 1 dixième de litre : 100 mL.' : '0,01 L, c’est 1 centième de litre : 10 mL.') + ' 1 mL : 1 millième de litre. 0,001 L.'});
    S.vide(); c07_sansVues(); const A = c07_cuillere(S, {but:5});
    await essaie(S, A, {but:'Il faut 0,005 L de sirop. Verse-le dans la petite cuillère.', nomme:() => { const t = A.total(); return t ? `Tu as versé ${t} mL : ${kg3(t)} L. ` + (t > 5 ? `C’est ${t - 5} mL de trop.` : `Il manque ${5 - t} mL.`) : 'La cuillère est vide.'; },
      indice:'0,005 L : le 5 est à la 3e place. 5 millièmes de litre. 1 millième de litre : 1 mL.', montre:'5 fois 1 mL : 5 mL.'});
    await c07_dis(S, 'Une petite cuillère : 5 mL. Ça s’écrit 0,005 L.');
    S.vide(); c07_sansVues(); cadre(S, 48, 246); c07_bouteille(S, 170, 150, '0,03 L');
    await c07_q(S, {q:'Un petit flacon de sirop : 0,03 L. C’est…', opts:['3 mL', '30 mL', '300 mL'], bon:'30 mL', apres:() => { S.svg.textContent = ''; cadre(S, 84, 200); [70, 170, 270].forEach(x => S.svg.append(c07_dose(x, 136, '10 mL', 1.5))); S.svg.append(tx(170, 192, '3 fois 10 mL : 30 mL', 'etiq', 17)); },
      oui:'Le 3 est à la 2e place : 3 centièmes de litre. 1 centième de litre : 10 mL. 10, 20, 30 mL.', non:r => (r === '3 mL' ? '3 mL, ce serait 0,003 L.' : '300 mL, ce serait 0,3 L.') + ' Ici, 3 centièmes de litre. 1 centième de litre : 10 mL. 10, 20, 30 mL.'}); }, null, 'cuillere'),
  /* Les kilomètres : « kilo » veut dire mille. 1 km = 1000 m. Puis 1,5 km pas à pas : 1 km entier, 5 dixièmes de km, le tout. */
  sc([], async S => { c07_sansVues(); cadre(S, 78, 182); const J = c07_jauge(S, 110, 'Une route de 1 kilomètre', {u:'m', fin:' '});
    await c07_q(S, {q:'Kilo veut dire mille : 1 kilo, c’est 1000 grammes. Et 1 kilomètre, c’est combien de mètres ?', opts:['10 m', '100 m', '1000 m'], bon:'1000 m', anime:() => J.va(1000, true),
      oui:'1 km = 1000 m. Sur la route : 100 m, 200 m… jusqu’à 1000 m. 1 mètre, c’est 1 millième de kilomètre.', non:r => `Kilo veut toujours dire mille : 1 kilomètre, c’est 1000 mètres, pas ${r.replace(' m', '')}. 1 mètre, c’est 1 millième de kilomètre.`});
    S.vide(); c07_sansVues(); cadre(S, 20, 234); const J1 = c07_jauge(S, 50, '1er kilomètre', {u:'m', fin:' '}), J2 = c07_jauge(S, 168, '2e kilomètre', {u:'m', fin:' '});
    await c07_q(S, {q:'Le collège est à 1,5 km de chez toi. Avant la virgule : 1. Tu marches d’abord…', opts:['1 dixième de kilomètre', '1 kilomètre entier', '15 kilomètres'], bon:'1 kilomètre entier', anime:() => J1.va(1000, true),
      oui:'Le 1 avant la virgule : 1 kilomètre entier. 1000 m.', non:r => (r[1] === '5' ? '15, ce serait sans virgule.' : 'Les dixièmes sont après la virgule.') + ' Le 1 est avant la virgule : 1 kilomètre entier. 1000 m.'});
    await c07_q(S, {q:'Après la virgule : 5. Ce sont 5 dixièmes de kilomètre. 1 dixième de kilomètre : 100 m. 5 dixièmes, c’est…', opts:['5 m', '50 m', '500 m'], bon:'500 m', anime:() => J2.va(500, true),
      oui:'5 fois 100 m : 100, 200, 300, 400, 500 m.', non:r => `${r}, ce serait 5 ${r === '5 m' ? 'millièmes' : 'centièmes'} de kilomètre. Ici, ce sont des dixièmes : 5 fois 100 m. 100, 200, 300, 400, 500 m.`});
    await c07_q(S, {q:'1000 m, puis 500 m. En tout, 1,5 km, c’est…', opts:['150 m', '1005 m', '1500 m'], bon:'1500 m', oui:'1000 + 500 : 1500 m. 1,5 km = 1,500 km = 1500 m.',
      non:r => (r === '150 m' ? '150 m, c’est moins qu’un seul kilomètre. Le 1er kilomètre fait déjà 1000 m.' : '1005, ce serait 1000 m et 5 m. Le 5 de 1,5 est un dixième : 500 m.') + ' ' + c07_som('1000 + 500 : 1500 m.')});
    S.vide(); c07_sansVues(); cadre(S, 78, 182); const J3 = c07_jauge(S, 110, 'La piscine : 800 m', {u:'m', fin:' '});
    await c07_q(S, {q:'Dans l’autre sens. La piscine est à 800 m. En kilomètres…', opts:['0,08 km', '0,8 km', '8 km'], bon:'0,8 km', anime:() => J3.va(800, true),
      oui:'800 m : moins de 1000 m, donc moins d’1 km. 8 fois 100 m : 8 dixièmes de kilomètre. 0,8 km.', non:r => (r === '8 km' ? '8 km, ce serait 8000 m.' : '0,08 km, ce serait 8 centièmes : 80 m.') + ' 800 m : 8 fois 100 m, 8 dixièmes de kilomètre. 0,8 km.'}); }, null, 'km')
];

/* ───────── le défi : ce que la leçon a fait faire, avec des nombres jamais vus ───────── */
const DM = [
  QD('Comparer deux poids', 6, S => { c07_sansVues(); const [g, pt] = pick([['0,705', '0,7'], ['0,81', '0,8'], ['0,256', '0,2'], ['0,109', '0,09'], ['0,6', '0,512'], ['0,45', '0,208'], ['0,3', '0,275'], ['0,31', '0,309'], ['0,02', '0,008']]), G = Math.round(1000*parseFloat(g.replace(',', '.'))), P = Math.round(1000*parseFloat(pt.replace(',', '.')));
    return qcm(S, {q:'Le plus lourd ?', opts:[{h:g + ' kg', v:'b'}, {h:pt + ' kg', v:'x'}], avant:() => { cadre(S, 48, 240); c07_etiquette(S, 62, g + ' kg'); c07_etiquette(S, 168, pt + ' kg'); },
      apres:() => { c07_etiquette(S, 62, kg3(G) + ' kg', G + ' g'); c07_etiquette(S, 168, kg3(P) + ' kg', P + ' g'); }, pq:`Avec 3 chiffres partout : ${kg3(G)} et ${kg3(P)}. ${c07_duelDit(G, P)} ${G} g contre ${P} g.`}); }),
  QD('Peser un poids écrit en kilos', 3, S => { const but = pick([340, 260, 180, 205, 35, 95, 410, 62]), A = c07_balance(S, {but});
    return uneFois(S, A, `Pèse ${kgc(but)} kg. L’écran reste éteint.`, () => `Tu avais posé ${A.total()} g. ${kgc(but)} kg, c’est ${but} g : ${c07_recette(but)}`); }),
  QD('Écrire des grammes en kilos', 'envers', S => { c07_sansVues(); const but = pick([85, 40, 9, 320, 406, 56, 3]), A = c07_ecris(S, {but, nu:true});
    return uneFois(S, A, `Un sachet pèse ${but} g. Écris ce poids en kilos.`, () => `Tu avais écrit ${kg3(A.val())} kg : ça ferait ${A.val()} g. ${but} g : ${c07_recette(but)} Donc ${kg3(but)} kg.`); }),
  /* les zéros, dans les trois sens : la bonne réponse n'est ni toujours la plus grosse, ni toujours la plus petite */
  QD('Les zéros', 5, S => { c07_sansVues(); const k = pick([3, 4, 6, 7, 8]), cas = pick([0, 1, 2]);
    const T = ['0,' + k + '00', '0,0' + k, '0,00' + k][cas], gz = [100*k, 10*k, k][cas], dz = {avant:() => { cadre(S, 96, 168); c07_etiquette(S, 110, T + ' kg'); }, apres:() => { cadre(S, 96, 180); c07_rangP(S, Array(k).fill([100, 10, 1][cas]), 150, `${T} kg : ${k} poids de ${[100, 10, 1][cas]} g. ${gz} g.`, 'etiq'); }};
    return cas === 0 ? qcm(S, {...dz, q:`0,${k}00 kg, c’est le même poids que…`, opts:[`0,${k} kg`, `0,0${k} kg`, `0,00${k} kg`], pq:`Après la virgule, les zéros à la fin n’ajoutent rien : 0,${k}00 = 0,${k}. ${100*k} g des deux côtés.`})
      : cas === 1 ? qcm(S, {...dz, q:`0,0${k} kg, c’est…`, opts:[gram(10*k), gram(100*k), gram(k)], pq:`Le ${k} est à la 2e place après la virgule : ${k} centièmes. ${k} poids de 10 g : ${10*k} g.`})
      : qcm(S, {...dz, q:`0,00${k} kg, c’est…`, opts:[gram(k), gram(10*k), gram(100*k)], pq:`Le ${k} est à la 3e place après la virgule : ${k} millièmes. ${k} poids de 1 g : ${k} g.`}); }),
  QD('Ce que vaut chaque chiffre', 4, S => { c07_sansVues(); const ch = pick([[3, 4, 7], [2, 6, 8], [4, 7, 3], [6, 3, 9], [8, 2, 4], [7, 9, 2]]), i = pick([0, 1, 2]), c = ch[i], T = '0,' + ch.join('');
    return qcm(S, {q:`Dans ${T} kg, le ${c} vaut…`, opts:[gram(POIDS[i]*c), gram(POIDS[(i + 1) % 3]*c), gram(POIDS[(i + 2) % 3]*c)], avant:() => { cadre(S, 96, 168); c07_etiquette(S, 110, T + ' kg'); },
      apres:() => { cadre(S, 96, 180); c07_rangP(S, Array(c).fill(POIDS[i]), 150, `${c} poids de ${POIDS[i]} g : ${POIDS[i]*c} g`, ['c07h', 'c07c', 'c07m'][i]); },
      pq:`Le ${c} est à la ${C07_RANG[i]} place après la virgule : des ${C07_NOMS[i]}s, des poids de ${POIDS[i]} g. ${c} fois ${POIDS[i]} g : ${POIDS[i]*c} g.`}); }),
  QD('Plus d’1 kilo, plus d’1 kilomètre', 'entier', S => { c07_sansVues(); const [q, bon, f1, f2, pq, sous] = pick([
      ['2,5 km, c’est…', '2500 m', '250 m', '2005 m', '2 km entiers : 2000 m. 5 dixièmes de km : 500 m. 2000 + 500 : 2500 m.', '2000 m + 500 m'], ['3,2 kg, c’est…', '3200 g', '320 g', '3002 g', '3 kilos entiers : 3000 g. 2 dixièmes de kilo : 200 g. 3000 + 200 : 3200 g.', '3000 g + 200 g'],
      ['1,05 kg, c’est…', '1050 g', '1500 g', '105 g', '1 kilo entier : 1000 g. 0 dixième, 5 centièmes : 50 g. 1000 + 50 : 1050 g.', '1000 g + 50 g'], ['1400 g, c’est…', '1,4 kg', '14 kg', '0,14 kg', '1000 g : 1 kilo entier. Il reste 400 g : 4 dixièmes de kilo. 1,4 kg.', '1000 g + 400 g'],
      ['2080 m, c’est…', '2,08 km', '2,8 km', '20,8 km', '2000 m : 2 km entiers. Il reste 80 m : 0 dixième, 8 centièmes de km. 2,08 km.', '2000 m + 80 m'], ['1,75 L, c’est…', '1750 mL', '175 mL', '1075 mL', '1 litre entier : 1000 mL. 0,75 L : 750 mL. 1000 + 750 : 1750 mL.', '1000 mL + 750 mL']]), mot = q.replace(', c’est…', '');
    return qcm(S, {q, opts:[bon, f1, f2], pq, avant:() => { cadre(S, 96, 168); c07_etiquette(S, 104, mot); }, apres:() => { c07_etiquette(S, 104, mot, sous); }}); }),
  QD('Litres et millilitres', 'litre', S => { c07_sansVues(); const [q, bon, f1, f2, pq] = pick([
      ['Un verre : 0,2 L. C’est…', '200 mL', '20 mL', '2 mL', '0,2 L : 2 dixièmes de litre. 1 dixième de litre : 100 mL. 2 fois 100 : 200 mL.'], ['Une cuillère de sirop : 0,005 L. C’est…', '5 mL', '50 mL', '500 mL', '0,005 L : 5 millièmes de litre. 1 millième de litre : 1 mL. Donc 5 mL.'],
      ['Un petit flacon : 0,05 L. C’est…', '50 mL', '500 mL', '5 mL', '0,05 L : 5 centièmes de litre. 1 centième de litre : 10 mL. 5 fois 10 : 50 mL.'], ['Une tasse : 150 mL. C’est…', '0,15 L', '1,5 L', '0,015 L', '150 mL : 100 mL et 50 mL. 1 dixième de litre et 5 centièmes : 0,15 L.'],
      ['Une brique de jus : 0,75 L. C’est…', '750 mL', '75 mL', '7500 mL', '0,75 = 0,750. 7 dixièmes de litre : 700 mL. 5 centièmes : 50 mL. 750 mL.'], ['Un fond de verre : 20 mL. C’est…', '0,02 L', '0,2 L', '0,002 L', '20 mL : 2 fois 10 mL. 10 mL, c’est 1 centième de litre. 2 centièmes : 0,02 L.']]), mot = q.match(/: (.+?)\. /)[1], ml = parseInt(/mL$/.test(bon) ? bon : mot, 10);
    return qcm(S, {q, opts:[bon, f1, f2], pq, avant:() => { cadre(S, 96, 168); c07_etiquette(S, 110, mot); }, apres:() => { S.svg.textContent = ''; if(ml < 10){ c07_cuillere(S, {but:ml, vue:true}); return; } const V = c07_verre(S, {muet:true}); V.set(ml); V.trait(ml, /mL$/.test(bon) ? mot : bon); }}); }),
  QD('Placer un nombre sur la règle', 7, S => { c07_sansVues(); const [c, k] = pick([[47, 3], [26, 8], [81, 4], [63, 7], [38, 2], [54, 6]]), R = c07_regle(S, {lo:100*c, hi:100*c + 100, pas:10}); R.etiq('bouts'); const A = R.curseur(k);
    return uneFois(S, A, `Place 0,${c}${k} sur la règle.`, () => `Ta flèche était sur ${R.nom(A.i())}. 0,${c}${k} : ${plu(k, 'millième')} après 0,${c}. Le ${k}e trait.`).then(ok => { R.sansCurseur(); R.pointe(k, '0,' + c + k); return ok; }); })
];
