const relF = (v, n) => v === 0 ? '0' : (v < 0 ? '−' : '') + (Number.isInteger(v) ? String(Math.abs(v)) : fr(Math.round(Math.abs(v)*n), n));
const CFN = [
  /* 0. −1,5 °C sur un vrai thermomètre. Il parie, il descend demi par demi, puis il écrit ce qu'il a compté. */
  async S => { c21_seul(S); cadre(S, 0, 254); const M = c21_mob(S, {type:'th', min:-3, max:2, n:2}); M.met({pts:[[-3, '−1,5 °C']]});
    const P = await c21_pari(S, 'Il fait −1,5 °C. Et avec une fraction, ça s’écrit comment ? Parie !', [c21_n(3, 2), c21_f(3, 2), c21_n(1, 5)]);
    await c21_trajet(S, M, -3, {but:'Pour savoir, on compte. Pars de 0, descends jusqu’à −1,5. Un pas : 1 demi-degré.', nomme:() => M.k === 0 ? 'Le thermomètre est encore à 0. Touche « plus bas ».' : M.k > 0 ? 'Le thermomètre est au-dessus de 0. Il faut descendre.' : M.k > -3 ? 'Ce n’est pas assez bas. Descends jusqu’au trait −1,5 °C.' : 'C’est trop bas. Remonte jusqu’au trait −1,5 °C.', indice:'Descends jusqu’au trait en pointillé.', montre:'3 petits pas vers le bas.'});
    await c21_quest(S, {q:'De 0 à −1,5, il y a combien de demis ?', opts:['3 demis', '1 demi', '5 demis'], oui:'1 degré entier, c’est 2 demis. Et encore 1 demi : 3 demis.', non:() => 'Compte les flèches sur le thermomètre : 1, 2, 3. Un degré entier, c’est 2 demis. Et encore 1 demi.'});
    c21_vif(S, `−1,5 = −${fr(3, 2)}`);
    if(P.v === 'x2') M.met({trace:false, pts:[[-3, '−3/2'], [-.4, '−1/5']]}); else if(P.v === 'x1') M.met({trace:false, pts:[[-3, '−3/2'], [3, '3/2']]}); else M.met({pts:[[-3, '−3/2']]});
    await c21_dis(S, `3 demis sous zéro : ${c21_n(3, 2, '.')}`, P.v === 'b' ? 'C’était ton pari. Le signe « − » dit : sous zéro. La fraction dit : 3 demis.'
      : P.v === 'x1' ? `Regarde. Ton pari du début, ${c21_f(3, 2)}, est au-dessus de zéro. Il fait −1,5 : c’est en dessous. Il faut garder le signe « − ».`
      : `Regarde. Ton pari du début, ${c21_n(1, 5)}, est tout près de zéro : c’est −0,2. La virgule n’est pas un trait de fraction. 1,5, c’est 1 entier et 1 demi.`, P.v !== 'b'); },

  /* 1. Le geste : placer une fraction négative. Rien ne s'affiche sous le pion : il compte. */
  sc([pList('x', 'Le nombre', ['−3/4', '−1/2', '−5/4', '−3/2'])], async (S, v) => { const [a, b] = v.x.slice(1).split('/').map(Number), k = a*4/b, sec = v.x === '−5/4' ? 7 : 5;
    const entre = (M, x, h) => { const g = Math.floor(-x/4), e = c21_c; return c21_quest(S, {q:`${h} est entre…`, opts:[e(`${rel(g)} et ${rel(g + 1)}`), e(`${-g - 1} et ${-g}`), e('−4 et −3')], anime:() => M.met({trace:false, pts:[[-x, h.includes('>2<') ? `−${a}/${b}` : `−${x}/4`]], pion:false}),
      oui:g === -1 ? `${c21_q(x, 4)}, c’est moins que 1 entier. On n’arrive pas à −1.` : `1 entier, c’est 4 quarts. ${c21_q(x, 4)} : on dépasse −1.`,
      non:r => r === 'x1' ? 'Ça, c’est à droite de zéro. Avec le signe « − », on est à gauche.' : 'Le 4 du bas dit : des quarts. On ne va pas jusqu’à −4. Regarde le point sur la ligne.'}); };
    c21_seul(S); cadre(S, 48, 204); let M = c21_mob(S, {min:-2, max:2, n:4});
    await c21_dis(S, 'Le thermomètre se couche : voilà la ligne des nombres.', 'À gauche de 0 : les nombres négatifs. Entre deux entiers, il y a 4 petites parts : des quarts.');
    await c21_trajet(S, M, -k, {but:`Pars de 0. Place ${c21_n(a, b)} sur la ligne.`, indice:b === 2 ? `1 demi, c’est 2 quarts. ${c21_n(a, 2)} : ${k} petits pas à gauche de 0.` : `${c21_n(a, 4)} : ${c21_q(a, 4)}, à gauche de 0. Compte ${a} petits pas.`, montre:`${k} petits pas à gauche de 0.`});
    await entre(M, k, c21_n(a, b)); 
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:4}); await c21_trajet(S, M, -sec, {but:`Un autre, plus loin. Place ${c21_n(sec, 4, '.')}`, indice:`4 quarts mènent à −1. Il en reste ${sec - 4}.`, montre:`4 quarts jusqu’à −1, puis encore ${sec - 4}.`});
    await entre(M, sec, c21_n(sec, 4)); }),

  /* La ligne n'est pas coupée : c'est lui qui coupe. Le bas dit en combien. */
  sc([], async S => { for(const [a, b, max] of [[2, 3, 2], [4, 5, 1]]){ c21_vide(S, 48, 204); let c = 1; const M = c21_mob(S, {min:-max, max, n:1, sanspion:true});
      await c21_jusqua(S, {min:1, max:6, val:1, mot:'parts entre 0 et 1', on:n => { c = n; M.met({n}); }}, {bon:b, faux:b === 3 ? 2 : 4, but:`On veut placer ${c21_n(a, b, '.')} La ligne n’est pas coupée. Coupe chaque entier en parts égales.`,
        nomme:n => n === 1 ? 'Rien n’est coupé. Touche +.' : `Tu as coupé en ${n}. Regarde le bas de la fraction : ${b}.`, indice:`Le bas dit en combien on coupe. Ici, ${b}.`, montre:`Le bas est ${b} : on coupe en ${b}.`});
      c21_vide(S, 48, 204); const L = c21_mob(S, {min:-max, max, n:b}); await c21_trajet(S, L, -a, {but:`Maintenant, place ${c21_n(a, b, '.')}`, indice:`Le haut dit combien de pas : ${a}. Le signe « − » dit : à gauche de 0.`, montre:`${a} petits pas à gauche de 0.`});
      L.met({trace:false, pion:false, pts:[[-a, `−${a}/${b}`]]}); await c21_dis(S, `${c21_n(a, b)} : ${c21_q(a, b)}, à gauche de 0.`, a === 2 ? 'Le bas : en combien on coupe. Le haut : combien de pas. Le signe : de quel côté.' : 'Encore pareil : je coupe, je compte, à gauche.'); } }, undefined, 'couper'),

  /* 2. Comparer : le piège. L'argent d'abord, puis la ligne. */
  async S => { c21_seul(S); cadre(S, 0, 176); const g = s('g'); S.svg.append(g);
    const papiers = c => { g.textContent = ''; [['Lina', 3, 30], ['Tom', 2, 110]].forEach(([nom, q, y]) => { g.append(tx(12, y + 30, nom, 'etiq g', 18)); for(let j = 0; j < 4; j++) g.append(s('rect', {x:72 + j*42, y, width:42, height:44, class:j < q ? 'c21case pris' : 'c21hors'})); if(c) g.append(tx(254, y + 29, q*25 + ' c', 'etiq g n', 20)); }); };
    papiers(false); const P = await c21_pari(S, `Lina doit ${fr(3, 4)} d’euro : elle est à ${c21_n(3, 4, '.')} Tom doit ${fr(1, 2)} euro : il est à ${c21_n(1, 2, '.')} Le plus grand des deux nombres ? Parie !`, [c21_n(1, 2), c21_n(3, 4)]);
    papiers(true); await c21_quest(S, {q:'1 quart d’euro, c’est 25 centimes. Qui doit le moins d’argent ?', opts:['Tom', 'Lina'], oui:'Tom doit 50 centimes. Lina doit 75 centimes.', non:() => 'Lina doit 3 quarts : 25,\u00a050,\u00a075 centimes. Tom doit 2 quarts : 25,\u00a050 centimes. Tom doit moins.'});
    c21_vide(S, 40, 212); const M = c21_mob(S, {min:-2, max:2, n:4}); M.met({pts:[[-3, '−3/4']]});
    await c21_trajet(S, M, -2, {but:`${c21_n(3, 4)} est déjà posé. Place ${c21_n(1, 2)} sur la même ligne.`, indice:`1 demi, c’est 2 quarts : ${c21_n(1, 2)} = ${c21_n(2, 4, '.')} 2 petits pas à gauche de 0.`, montre:'2 quarts à gauche de 0.'});
    M.met({trace:false, pion:false, pts:[[-3, '−3/4'], [-2, '−1/2']]});
    await c21_quest(S, {q:`Alors, le plus grand : ${c21_n(3, 4)} ou&nbsp;${c21_n(1, 2)} ?`, opts:[c21_n(1, 2), c21_n(3, 4)], oui:`Le plus à droite est le plus grand : ${c21_n(1, 2, '.')}`, non:() => `${fr(3, 4)} est plus grand que ${c21_f(1, 2, '.')} Mais avec le signe « − », on va à gauche. ${c21_n(3, 4)} est plus à gauche : plus petit.`});
    await c21_dis(S, `${c21_n(1, 2)} est plus grand que ${c21_n(3, 4, '.')}`, (P.v === 'b' ? 'C’était ton pari. ' : 'Ton pari disait le contraire. C’est le piège du chapitre. ') + 'Devoir plus d’argent, c’est avoir moins. Tom est moins loin sous zéro.', P.v !== 'b'); },

  /* Comparer encore : dessus et dessous en même temps, trois nombres, puis deux coupes différentes. */
  sc([], async S => { c21_seul(S); cadre(S, 40, 212); let M = c21_mob(S, {min:-1, max:1, n:4, sanspion:true});
    await c21_quest(S, {q:`Le plus grand : ${c21_n(1, 4)} ou&nbsp;${c21_n(3, 4)} ?`, opts:[c21_n(1, 4), c21_n(3, 4)], anime:() => M.met({pts:[[-3, '−3/4'], [-1, '−1/4']]}), oui:`${c21_n(1, 4)} est à 1 pas sous zéro. ${c21_n(3, 4)} est à 3 pas. Le plus à droite : ${c21_n(1, 4, '.')}`});
    M.met({pts:[[-3, '−3/4'], [-1, '−1/4'], [1, '1/4'], [3, '3/4']]}); await c21_dis(S, 'Regarde les deux côtés de zéro.', `À droite : ${c21_f(3, 4)} est plus grand que ${c21_f(1, 4, '.')} À gauche, c’est le contraire : ${c21_n(1, 4)} est plus grand que ${c21_n(3, 4, '.')}`);
    M.met({pts:[]}); await c21_quest(S, {q:`Le plus grand des trois : ${c21_n(1, 2)}, ${c21_f(1, 4)}, ${c21_n(3, 4)} ?`, opts:[c21_f(1, 4), c21_n(3, 4), c21_n(1, 2)], anime:() => M.met({pts:[[-3, '−3/4'], [-2, '−1/2'], [1, '1/4']]}), oui:`${c21_f(1, 4)} est à droite de zéro. Les deux autres sont à gauche.`, non:() => `Regarde la ligne. ${c21_f(1, 4)} n’a pas de signe « − » : il est à droite de zéro. Il est plus grand que tous les négatifs.`});
    c21_vide(S, 40, 212); M = c21_mob(S, {min:-1, max:1, n:3, sanspion:true}); M.met({pts:[[-2, '−2/3'], [-1.5, '−1/2']]});
    await c21_dis(S, `Et ${c21_n(2, 3)} et ${c21_n(1, 2)} ?`, `Des tiers et des demis : ce ne sont pas les mêmes parts. ${c21_n(1, 2)} tombe entre deux traits.`);
    M.met({n:6, pts:[[-4, '−2/3'], [-3, '−1/2']]});
    await c21_quest(S, {q:`On coupe tout en sixièmes. ${c21_n(2, 3)}, c’est combien de sixièmes sous zéro ?`, opts:['4', '2', '3'], oui:`4 petits pas : ${c21_n(2, 3)} = ${c21_n(4, 6, '.')}`, non:() => `Compte les petits pas de 0 à ${c21_n(2, 3)} : 1, 2, 3, 4. ${c21_n(2, 3)} = ${c21_n(4, 6, '.')}`});
    M.met({pts:[[-4, '−4/6'], [-3, '−1/2']]}); c21_vif(S, `−${fr(2, 3)} = −${fr(4, 6)}`);
    await c21_quest(S, {q:`Et ${c21_n(1, 2)}, c’est combien de sixièmes sous zéro ?`, opts:['3', '4', '2'], oui:`3 petits pas : ${c21_n(1, 2)} = ${c21_n(3, 6, '.')}`, non:() => `Compte les petits pas de 0 à ${c21_n(1, 2)} : 1, 2, 3. ${c21_n(1, 2)} = ${c21_n(3, 6, '.')}`});
    M.met({pts:[[-4, '−4/6'], [-3, '−3/6']]}); c21_vif(S, `−${fr(2, 3)} = −${fr(4, 6)}`, `−${fr(1, 2)} = −${fr(3, 6)}`);
    await c21_quest(S, {q:`Le plus grand : ${c21_n(2, 3)} ou&nbsp;${c21_n(1, 2)} ?`, opts:[c21_n(1, 2), c21_n(2, 3)], oui:`3 pas sous zéro, c’est moins loin que 4 pas. ${c21_n(1, 2)} est plus à droite.`}); }, undefined, 'comparer2'),

  /* 3. Où va le signe ? La dette partagée, puis la vérification. */
  async S => { c21_seul(S); cadre(S, 6, 124); const P = c21_papiers(S, {N:3, k:4, noms:'1 €'});
    await c21_dis(S, 'Vous êtes 4 amis. Ensemble, vous devez 3 €.', 'Voilà les 3 papiers de dette. Chacun est coupé en 4 : une part par ami.');
    await c21_geste(S, P.joue(3, [0, 4, 8]), {but:'Prends ta part de la dette : touche 1 part dans chaque papier.', nomme:() => `Tu as pris ${plu(P.pris.size, 'part')}. Il faut 1 part dans chacun des 3 papiers.`, indice:'3 papiers, 1 part dans chacun : 3 parts.', montre:'1 quart, 1 quart, 1 quart.'});
    await c21_quest(S, {q:'Ton compte était à 0. Avec ta part de dette, il passe à…', opts:[c21_n(3, 4), c21_f(3, 4), c21_n(4, 3)], anime:() => c21_vif(S, `(−3) ÷ 4 = −${fr(3, 4)}`), oui:'Tu dois 3 quarts d’euro. Une dette partagée, ça reste une dette.',
      non:r => r === 'x1' ? `C’est bien 3 quarts. Mais c’est une dette : ton compte est à ${c21_n(3, 4, '.')}` : `Les papiers sont coupés en 4 : le 4 va en bas. Tu as pris 3 parts : le 3 va en haut. ${c21_n(3, 4, '.')}`}); },

  /* Positif ÷ négatif : 6 ÷ (−2) d'abord, avec des entiers. Il déchire les dettes, comme au chapitre 20. */
  sc([], async S => { c21_seul(S); cadre(S, 50, 150); S.svg.append(tx(170, 112, '(−2) × ? = 6', 'etiq', 34)); c21_vif(S, '6 ÷ (−2) = ?');
    await c21_dis(S, 'Et 6 ÷ (−2) ?', 'Diviser, c’est chercher : (−2) fois quel nombre, ça redonne 6 ?');
    c21_vif(S, '6 ÷ (−2) = ?'); await c21_quest(S, {q:'« (−2) × » : on t’enlève 2 fois la même chose. Pour gagner 6 €, on t’enlève 2 fois…', opts:['une dette de 3 €', '3 € à toi'], oui:'Enlever une dette, c’est gagner. 3 €, et encore 3 € : 6 €.', non:() => 'Si on t’enlève 3 € à toi, tu perds. Enlever une dette, c’est gagner.'});
    c21_vide(S, 0, 176); c21_vif(S, '(−2) × (−3)'); let D = c21_dettes(S, {n:2, parts:3, euros:6, lab:'−3'});
    await c21_geste(S, D.joue(), {but:'On vérifie. Tes 6 € doivent payer 2 dettes de 3 € : tu es à 0. Touche les dettes pour les déchirer.', nomme:() => `Tu as déchiré ${plu(D.nb(), 'dette')}. Il y en a 2.`, indice:'Touche chaque papier violet.', montre:'Les 2 dettes sont déchirées.'});
    c21_vif(S, '(−2) × (−3) = 6'); await c21_quest(S, {q:'Plus de dettes : tes 6 € sont à toi. Donc 6 ÷ (−2) =', opts:['−3', '3', '−4'], anime:() => c21_vif(S, '6 ÷ (−2) = −3'), oui:'On a enlevé 2 fois −3, et ça redonne 6.', non:r => r === 'x1' ? '3, ce serait 3 € à toi. On a enlevé des dettes de 3 € : c’est −3.' : 'Regarde les papiers déchirés : chacun disait −3. On a enlevé 2 fois −3.'});
    c21_vide(S, 50, 150); S.svg.append(tx(170, 112, '(−4) × ? = 3', 'etiq', 34)); c21_vif(S, '3 ÷ (−4) = ?');
    const P = await c21_pari(S, 'Pareil pour 3 ÷ (−4). On t’enlève 4 fois ce nombre, et tu gagnes 3 €. Quel nombre ? Parie !', [c21_n(3, 4), c21_f(3, 4)]);
    c21_vide(S, 0, 176); c21_vif(S, `(−4) × (−${fr(3, 4)})`); D = c21_dettes(S, {n:4, parts:3, euros:3, lab:'−3/4'});
    await c21_geste(S, D.joue(), {but:`On essaie ${c21_n(3, 4, '.')} Tes 3 € doivent payer 4 dettes de ${c21_f(3, 4)} : tu es à 0. Déchire les 4 dettes.`, nomme:() => `Tu as déchiré ${plu(D.nb(), 'dette')}. Il y en a 4.`, indice:'Touche chaque papier violet.', montre:'Chaque dette déchirée te laisse 3 quarts d’euro.'});
    c21_vif(S, `(−4) × (−${fr(3, 4)}) = 3`); const av = P.v === 'b' ? 'C’était ton pari. ' : `Ton pari du début, ${c21_f(3, 4)}, te faisait perdre : on t’enlevait de l’argent à toi. `;
    await c21_quest(S, {q:'Plus de dettes : tes 3 € sont à toi. Donc 3 ÷ (−4) =', opts:[c21_n(3, 4), c21_f(3, 4), c21_n(4, 3)], anime:() => c21_vif(S, `3 ÷ (−4) = −${fr(3, 4)}`), oui:`${av}On a enlevé 4 fois ${c21_n(3, 4)}, et ça redonne 3.`, non:r => r === 'x1' ? `On a enlevé des dettes, pas de l’argent à toi. Chaque papier disait ${c21_n(3, 4, '.')}` : `Chaque papier disait ${c21_n(3, 4)} : le 3 en haut, le 4 en bas.`});
    c21_vide(S, 10, 194); const x = [60, 170, 280], g = s('g'), M = c21_mob(S, {min:-1, max:1, n:4, sanspion:true, y:150}); S.svg.append(g); const moins = (a, b) => s('line', {x1:a - 8, y1:b, x2:a + 5, y2:b, stroke:'var(--encre)', 'stroke-width':3.2, 'stroke-linecap':'round'});
    g.append(fsvg(x[0] + 8, 50, 3, 4, 30), moins(x[0] - 10, 36), fsvg(x[1] + 8, 50, 3, 4, 30), moins(x[1] - 10, 72), c21_lab(x[2], 50, '−3/4', 30), tx(x[0], 108, '(−3) ÷ 4', 'etiq doux', 18), tx(x[1], 108, '3 ÷ (−4)', 'etiq doux', 18), tx(x[2], 108, 'devant', 'etiq doux', 18));
    await c21_quest(S, {q:'Le trait de fraction veut dire « divisé par ». Le signe est en haut, en bas, ou devant. Ces trois écritures, c’est…', opts:['le même nombre', '3 nombres différents'], anime:() => M.met({pts:[[-3, '']]}), oui:`Les trois valent ${c21_n(3, 4, '.')} D’habitude, on écrit le signe devant.`, non:() => `(−3) ÷ 4 et 3 ÷ (−4) : tu as trouvé ${c21_n(3, 4)} les deux fois. C’est le même endroit sur la ligne.`}); }, undefined, 'divneg'),

  /* Deux signes moins : combien de dettes dans une dette ? */
  sc([], async S => { c21_seul(S); cadre(S, 0, 134); const P = c21_papiers(S, {N:1, k:4, w:272, h:62, y:50, noms:'une dette de 4 €'}); P.plus = (g, x, y, w) => { for(let i = 0; i < 4; i++) g.append(tx(x + (i + .5)*w/4, y + 38, '1 €', 'etiq', 17)); }; P.draw(); c21_vif(S, '(−3) ÷ (−4)');
    await c21_geste(S, P.joue(3, [0, 1, 2]), {but:'Voici une dette de 4 €. Toi, tu dois 3 €. Touche 3 € dans cette dette.', nomme:() => `Tu as colorié ${P.pris.size} €. Il faut 3 €.`, indice:'Touche 3 cases de 1 €.', montre:'3 cases sur 4.'});
    await c21_quest(S, {q:'(−3) ÷ (−4) : ta dette, c’est quelle part de la grande dette ?', opts:[c21_f(3, 4), c21_n(3, 4), c21_f(4, 3)], anime:() => c21_vif(S, `(−3) ÷ (−4) = ${fr(3, 4)}`), oui:'3 cases sur 4. On compte des cases, pas des euros à rendre : c’est positif.',
      non:r => r === 'x1' ? `On compte des cases, pas des euros à rendre : 3 cases sur 4, c’est positif. Vérifie : ${c21_f(3, 4)} d’une dette de 4 €, c’est bien une dette de 3 €.` : '4 cases en tout : le 4 en bas. 3 coloriées : le 3 en haut. On compte des cases, pas des euros à rendre : c’est positif.'});
    await c21_dis(S, 'Pour le signe, compte les « − » dans la division.', `Un seul « − » : négatif, comme ta part d’une dette. Deux « − » : positif, comme ces 3 cases sur 4.`);
    c21_vide(S, 40, 200); const M = c21_mob(S, {min:-1, max:1, n:5, sanspion:true}); c21_vif(S, '2 ÷ (−5)');
    await c21_quest(S, {q:'2 ÷ (−5) = ?', opts:[c21_n(2, 5), c21_f(2, 5), c21_n(5, 2)], anime:() => M.met({pts:[[-2, '−2/5']]}), oui:`Un seul « − » : négatif. Et 2 ÷ 5, c’est ${c21_f(2, 5, '.')}`, non:r => r === 'x1' ? 'Il y a un seul « − » : le résultat est négatif.' : `Le signe est bon. Mais on divise 2 par 5 : le 2 en haut, le 5 en bas. ${c21_n(2, 5, '.')}`});
    c21_vif(S, '(−1) ÷ (−5)'); M.met({pts:[]}); await c21_quest(S, {q:'(−1) ÷ (−5) = ?', opts:[c21_f(1, 5), c21_n(1, 5), '−5'], anime:() => M.met({pts:[[1, '1/5']]}), oui:`Deux « − » : positif. Et 1 ÷ 5, c’est ${c21_f(1, 5, '.')}`, non:r => r === 'x1' ? 'Compte les signes : il y a deux « − ». Le résultat est positif.' : `On divise 1 par 5 : c’est petit, ${c21_f(1, 5, '.')} Et avec deux « − », c’est positif.`}); }, undefined, 'deuxmoins'),

  /* Le même nombre avec un nom plus court : on recolle les parts 2 par 2. Le signe reste. */
  sc([], async S => { c21_seul(S); cadre(S, 40, 200); let M = c21_mob(S, {min:-1, max:1, n:8}); c21_vif(S, `(−6) ÷ 8 = −${fr(6, 8)}`);
    await c21_trajet(S, M, -6, {but:`Un seul « − » : ${c21_n(6, 8, '.')} Place ce nombre.`, indice:'Les parts sont des huitièmes. Compte 6 petits pas à gauche de 0.', montre:'6 huitièmes à gauche de 0.'});
    S.ask('Il y a beaucoup de petites parts. On les recolle 2 par 2.'); await S.bouton('Recoller 2 par 2'); $('ans').textContent = ''; M.met({n:4, k:-3});
    await c21_quest(S, {q:'Le point n’a pas bougé. Les parts sont plus grandes. On est à…', opts:[c21_n(3, 4), c21_f(3, 4), c21_n(4, 6)], anime:() => { c21_vif(S, `−${fr(6, 8)} = −${fr(3, 4)}`); M.met({pion:false, pts:[[-3, '−3/4']]}); }, oui:`6 parts, 2 par 2 : 3 parts. 8 parts, 2 par 2 : 4 parts. Le signe reste.`,
      non:r => r === 'x1' ? 'Le point est resté à gauche de zéro : le signe « − » reste.' : 'On n’enlève pas 2. On recolle 2 par 2 : c’est diviser par 2. 6 ÷ 2 = 3 et 8 ÷ 2 = 4.'});
    c21_vide(S, 40, 200); M = c21_mob(S, {min:-1, max:1, n:6, sanspion:true}); M.met({pts:[[-4, '−4/6']]}); c21_vif(S, `−${fr(4, 6)}`);
    await c21_quest(S, {q:`Recolle ${c21_n(4, 6)} 2 par 2. Ça donne…`, opts:[c21_n(2, 3), c21_n(2, 4), c21_f(2, 3)], anime:() => { M.met({n:3, pts:[[-2, '−2/3']]}); c21_vif(S, `−${fr(4, 6)} = −${fr(2, 3)}`); }, oui:'4 ÷ 2 = 2, et 6 ÷ 2 = 3. Le signe reste.', non:r => r === 'x1' ? 'Tu as enlevé 2 en haut et en bas. Recoller 2 par 2, c’est diviser par 2 : 4 ÷ 2 = 2, et 6 ÷ 2 = 3.' : 'Les nombres sont bons. Mais le point est à gauche de zéro : le signe « − » reste.'}); }, undefined, 'recoller'),

  /* 4. Additionner : avancer. Le départ reste marqué, les pas restent dessinés. */
  async S => { c21_seul(S); cadre(S, 48, 204); let M = c21_mob(S, {min:-2, max:2, n:4, k:-2}); c21_vif(S, `−${fr(1, 2)} + ${fr(3, 4)}`);
    await c21_dis(S, `Tu dois ${c21_f(1, 2)} euro. On te donne ${c21_f(3, 4)} d’euro.`, `Ton compte part de ${c21_n(1, 2, '.')} C’est le point sur la ligne.`);
    await c21_quest(S, {q:`${c21_n(1, 2)}, en quarts, c’est…`, opts:[c21_n(2, 4), c21_n(1, 4), c21_f(2, 4)], anime:() => c21_vif(S, `−${fr(2, 4)} + ${fr(3, 4)}`), oui:'Un demi : 2 quarts. Le signe ne change pas.', non:r => r === 'x1' ? 'Compte les petits pas de 0 au point : il y en a 2. Un demi, c’est 2 quarts.' : 'C’est bien 2 quarts. Mais on est à gauche de zéro : le signe « − » reste.'});
    c21_vif(S, `−${fr(2, 4)} + ${fr(3, 4)}`); await c21_trajet(S, M, 1, {but:'Tu reçois 3 quarts : avance de 3 quarts vers la droite.', indice:`De ${c21_n(1, 2)} à 0 : 2 pas. Il en reste 1.`, montre:'2 pas jusqu’à 0, puis 1 pas après.'});
    c21_vif(S, `−${fr(2, 4)} + ${fr(3, 4)} = ${fr(1, 4)}`); await c21_dis(S, `On arrive à ${c21_f(1, 4, '.')}`, 'En centimes : tu dois 50, on te donne 75. Il te reste 25 centimes.');
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:4, k:-3}); c21_vif(S, `−${fr(3, 4)} + ${fr(1, 4)}`);
    await c21_trajet(S, M, -2, {but:`Et là ? Tu es à ${c21_n(3, 4, '.')} Avance de ${c21_f(1, 4, '.')}`, indice:'Un seul petit pas vers la droite.', montre:'1 quart vers la droite.'});
    await c21_quest(S, {q:'Où est-on ?', opts:[c21_n(2, 4), c21_n(4, 4), c21_f(2, 4)], anime:() => c21_vif(S, `−${fr(3, 4)} + ${fr(1, 4)} = −${fr(2, 4)}`, `−${fr(2, 4)} = −${fr(1, 2)}`), oui:`Encore sous zéro : 2 quarts à gauche. ${c21_n(2, 4)} = ${c21_n(1, 2, '.')}`, non:r => r === 'x1' ? `${c21_n(4, 4)}, ce serait reculer. On avance : ${c21_n(2, 4, '.')} Et ${c21_n(2, 4)} = ${c21_n(1, 2, '.')}` : `Le point est à gauche de zéro : le signe « − » reste. ${c21_n(2, 4)} = ${c21_n(1, 2, '.')}`}); },

  /* Reculer quand on est déjà sous zéro. Le piège : « −1/4 − 1/4, ça fait 0 ». */
  sc([], async S => { c21_seul(S); cadre(S, 48, 204); let M = c21_mob(S, {min:-2, max:2, n:4, k:-1}); c21_vif(S, `−${fr(1, 4)} − ${fr(1, 4)}`);
    const P = await c21_pari(S, `Tu dois ${c21_f(1, 4)} d’euro. Tu empruntes encore ${c21_f(1, 4)} d’euro. Où arrives-tu ? Parie !`, [c21_n(2, 4), '0', c21_f(2, 4)]);
    await c21_trajet(S, M, -2, {but:`Tu es à ${c21_n(1, 4, '.')} Enlève ${c21_f(1, 4)} : recule d’un pas.`, indice:'Enlever : reculer, vers la gauche. 1 quart : 1 petit pas.', montre:'1 pas de plus vers la gauche.'});
    c21_vif(S, `−${fr(1, 4)} − ${fr(1, 4)} = −${fr(2, 4)}`); await c21_dis(S, `On est à ${c21_n(2, 4, '.')} C’est ${c21_n(1, 2, '.')}`, P.v === 'b' ? 'C’était ton pari. Une dette, et encore une dette : on s’enfonce.' : P.v === 'x1' ? `Regarde. Ton pari du début : 0. Pour arriver à 0, il faudrait avancer. Ici, on emprunte encore : on recule.` : 'Regarde. Ton pari du début est au-dessus de zéro. Compter les « − », c’est pour « × » et « ÷ ». Ici, on enlève : on recule.', P.v !== 'b');
    const E = c => { $('vif').className = 'gros'; S.vif(c21_c(`−${fr(1, 4)} <span class="${c ? 'c21ps' : ''}">−</span> ${fr(1, 4)}`)); }; E(0);
    await c21_quest(S, {q:'Il y a deux signes « − ». Lequel dit : « recule » ?', opts:['Celui du milieu', 'Le premier'], anime:() => E(1), oui:'Le premier dit d’où on part : sous zéro. Compter les « − », c’est seulement pour « × » et « ÷ ».', non:() => 'Le premier dit d’où on part : sous zéro. Celui du milieu dit : recule. Compter les « − », c’est seulement pour « × » et « ÷ ».'});
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:4, k:-1}); c21_vif(S, `−${fr(1, 4)} + ${fr(1, 4)}`);
    await c21_quest(S, {q:`Attention au signe du milieu. ${c21_n(1, 4)} + ${c21_f(1, 4)}, ça fait…`, opts:['0', c21_n(2, 4), c21_f(2, 4)], anime:() => M.va(0), oui:'Avec un « + », on avance. Là, oui : on tombe sur 0.', non:() => 'Au milieu, un « + » : on avance d’un pas. On tombe sur 0.'});
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:2, k:1}); c21_vif(S, `${fr(1, 2)} − ${fr(3, 2)}`);
    await c21_trajet(S, M, -2, {but:`À toi. Pars de ${c21_f(1, 2, '.')} Recule de 3 demis.`, indice:'1 pas jusqu’à 0. Il en reste 2.', montre:'1 pas jusqu’à 0, puis 2 pas sous zéro.'});
    c21_vif(S, `${fr(1, 2)} − ${fr(3, 2)} = −1`); await c21_dis(S, 'On arrive à −1.', '1 pas pour arriver à zéro. Encore 2 demis en dessous : 1 entier.');
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:3, k:-1}); c21_vif(S, `−${fr(1, 3)} − ${fr(1, 3)}`);
    await c21_quest(S, {q:`Sans bouger le point : ${c21_n(1, 3)} − ${c21_f(1, 3)} = ?`, opts:[c21_n(2, 3), '0', c21_n(2, 6)], anime:() => M.va(-2), oui:'1 tiers sous zéro, et encore 1 tiers : 2 tiers sous zéro.', non:r => r === 'x1' ? 'On recule : on s’éloigne de zéro. 1 tiers, et encore 1 tiers : 2 tiers sous zéro.' : 'Les parts restent des tiers : le bas ne change pas. On en compte 2.'}); }, undefined, 'reculer'),

  /* 5. L'opposé : traverser zéro. Il le fait. */
  async S => { c21_seul(S); cadre(S, 40, 206); let M = c21_mob(S, {min:-2, max:2, n:3}); M.met({pts:[[2, '2/3']]});
    await c21_trajet(S, M, -2, {but:`L’opposé de ${c21_f(2, 3)} est en face : à la même distance de zéro, de l’autre côté. Place-le.`, indice:`${c21_f(2, 3)} est à 2 pas de zéro. Fais 2 pas de l’autre côté.`, montre:'2 pas à gauche de zéro.'});
    cadre(S, 40, 228); M.met({pion:false, pts:[[2, '2/3', 1], [-2, '−2/3', 1]], sauts:[[0, 2, ''], [0, -2, '']]}); await c21_dis(S, `L’opposé de ${c21_f(2, 3)} est ${c21_n(2, 3, '.')}`, 'Les mêmes chiffres. Seul le signe change.');
    c21_vide(S, 40, 228); M = c21_mob(S, {min:-2, max:2, n:3}); M.met({pts:[[-4, '−4/3']]});
    await c21_trajet(S, M, 4, {but:`Et l’opposé de ${c21_n(4, 3)} ? Place-le.`, indice:`${c21_n(4, 3)} est à 4 pas de zéro. Fais 4 pas de l’autre côté.`, montre:'4 pas à droite de zéro.'});
    await c21_quest(S, {q:`L’opposé de ${c21_n(4, 3)}, c’est…`, opts:[c21_f(4, 3), c21_n(3, 4), c21_f(3, 4)], anime:() => M.met({pion:false, pts:[[-4, '−4/3', 1], [4, '4/3', 1]], sauts:[[0, 4, ''], [0, -4, '']]}), oui:'On traverse zéro : il devient positif. Un opposé peut être positif !', non:() => 'Un opposé garde les mêmes chiffres, à la même place. Il change seulement de côté. Compte : 4 tiers de chaque côté.'}); },

  /* L'inverse : retourner. Le signe, lui, ne bouge pas. */
  sc([], async S => { c21_seul(S); cadre(S, 0, 244); let g0 = null, C = c21_carte(S, {a:2, b:3}), M = c21_mob(S, {min:-2, max:2, n:6, sanspion:true, y:196}); const maj = (C, M, k1, k2, t1, t2) => { C.on = () => M.met({pts:C.tour ? [[k1, t1], [k2, t2]] : [[k1, t1]]}); C.on(); };
    maj(C, M, 4, 9, '2/3', '3/2'); await c21_geste(S, C.joue(), {but:`L’inverse, c’est autre chose : on met la fraction tête en bas. Touche la carte pour retourner ${c21_f(2, 3, '.')}`, nomme:() => 'Touche la carte : elle se retourne.', indice:'Le haut va en bas, le bas va en haut.', montre:'Le 3 passe en haut, le 2 passe en bas.'});
    C.g.remove(); cadre(S, 116, 238); c21_vif(S, `${fr(2, 3)} × ${fr(3, 2)} = ${fr(6, 6)} = 1`); await c21_dis(S, `L’inverse de ${c21_f(2, 3)} est ${c21_f(3, 2, '.')}`, 'Regarde la ligne : on ne traverse pas zéro. Et un nombre fois son inverse, ça fait 1.');
    c21_vide(S, 0, 244); C = c21_carte(S, {a:2, b:3, neg:true}); M = c21_mob(S, {min:-2, max:2, n:6, sanspion:true, y:196}); maj(C, M, -4, -9, '−2/3', '−3/2');
    await c21_geste(S, C.joue(), {but:`Et avec un signe « − » ? Touche la carte pour l’inverse de ${c21_n(2, 3, '.')}`, nomme:() => 'Touche la carte : elle se retourne.', indice:'Le haut va en bas, le bas va en haut. Le signe ne bouge pas.', montre:'Les chiffres se retournent. Le signe reste devant.'});
    c21_vide(S, 0, 124); g0 = c21_carte(S, {a:2, b:3, neg:true}); g0.tour = true; g0.draw();
    await c21_quest(S, {q:`Pourquoi le « − » reste ? Un nombre fois son inverse doit faire 1. Essaie <b>sans</b> le « − » : ${c21_c(`(−${fr(2, 3)}) × ${fr(3, 2)}`)} =`, opts:['−1', '1', '0'], anime:() => c21_vif(S, `(−${fr(2, 3)}) × ${fr(3, 2)} = −1`), oui:'Un seul « − » : négatif. On voulait 1 : ça ne marche pas.', non:() => `Un seul « − » : négatif. Et ${c21_f(6, 6)} = 1. Ça fait −1. On voulait 1 : ça ne marche pas.`});
    await c21_quest(S, {q:`Et <b>avec</b> le « − » : ${c21_c(`(−${fr(2, 3)}) × (−${fr(3, 2)})`)} =`, opts:['1', '−1', '0'], anime:() => c21_vif(S, `(−${fr(2, 3)}) × (−${fr(3, 2)}) = 1`), oui:'Deux « − » : positif. On a bien 1. Donc l’inverse garde le « − ».', non:() => `Deux « − » : positif. Et ${c21_f(6, 6)} = 1. On a bien 1. Donc l’inverse garde le « − ».`});
    c21_vide(S, 0, 176); const g = s('g'); S.svg.append(g); g.append(c21_lab(66, 48, '2/3', 28), tx(138, 56, '→', 'etiq doux', 30), c21_lab(214, 48, '−2/3', 28), tx(292, 56, 'opposé', 'etiq', 17), c21_lab(66, 128, '2/3', 28), tx(138, 136, '→', 'etiq doux', 30), c21_lab(214, 128, '3/2', 28), tx(292, 136, 'inverse', 'etiq', 17));
    await c21_dis(S, 'Fais-le avec ta main.', 'Opposé : ta main passe de l’autre côté, en face. Inverse : ta main se retourne, tête en bas.'); }, undefined, 'inverse'),

  /* Opposé ou inverse ? Mélangés, avec les deux signes. */
  sc([], async S => { const T = [['opposé', 1, 5, 6], ['inverse', 1, 3, 4], ['opposé', -1, 2, 7], ['inverse', -1, 3, 5]];
    for(const [mot, sg, a, b] of T){ c21_vide(S, 0, 176); const g = s('g'); S.svg.append(g); const X = (s0, p, q) => s0 < 0 ? c21_n(p, q) : c21_f(p, q), t = (s0, p, q) => (s0 < 0 ? '−' : '') + p + '/' + q, op = mot === 'opposé'; g.append(c21_lab(84, 84, t(sg, a, b), 42), tx(170, 96, '→', 'etiq doux', 40), tx(256, 100, '?', 'etiq doux', 44));
      const bon = op ? X(-sg, a, b) : X(sg, b, a);
      await c21_quest(S, {q:`L’${mot} de ${X(sg, a, b)}, c’est…`, opts:[bon, op ? X(sg, b, a) : X(-sg, a, b), X(-sg, b, a)], anime:() => { g.lastChild.remove(); g.append(op ? c21_lab(256, 84, t(-sg, a, b), 42) : c21_lab(256, 84, t(sg, b, a), 42)); },
        oui:op ? 'L’opposé est en face : le signe change, les chiffres restent.' : 'L’inverse a la tête en bas : on retourne, et le signe reste.',
        non:r => r === 'x1' ? (op ? 'Ça, c’est l’inverse : tête en bas. L’opposé passe en face : seul le signe change.' : 'Ça, c’est l’opposé : en face. L’inverse se retourne, et garde son signe.') : `Tu as fait les deux gestes. ${op ? 'L’opposé change seulement le signe.' : 'L’inverse retourne seulement les chiffres.'}`}); } }, undefined, 'duel'),

  /* 6. Multiplier : une part d'une dette. */
  async S => { c21_seul(S); cadre(S, 0, 134); const P = c21_papiers(S, {N:1, k:2, tot:1, w:288, h:62, y:42, noms:'1 €'}); c21_vif(S, `−${fr(1, 2)} × ${fr(3, 4)}`);
    await c21_dis(S, `Tu dois ${c21_f(1, 2)} euro : la partie violette.`, `Bonne nouvelle : tu gardes seulement les ${c21_f(3, 4)} de ta dette. Le reste est effacé. Combien dois-tu ?`);
    P.k = 8; P.dette = 4; P.draw(); await c21_geste(S, P.joue(3, [0, 1, 2]), {but:'On coupe ta dette en 4. Touche les 3 parts que tu dois encore.', nomme:() => `Tu as colorié ${plu(P.pris.size, 'part')}. Il en faut 3 sur les 4 de ta dette.`, indice:'Ta dette a 4 parts violettes. Touches-en 3.', montre:'3 parts sur les 4 de ta dette.'}); P.pris = new Set([0, 1, 2]); P.dette = 3; P.draw();
    await c21_quest(S, {q:'Dans l’euro entier, il y a 8 petites parts. Tu en dois encore 3. C’est quelle part de l’euro ?', opts:[c21_f(3, 8), c21_f(3, 4), c21_f(3, 5)], oui:`3 parts sur 8. Et le calcul le dit aussi : 1 × 3 en haut, 2 × 4 en bas.`, non:r => r === 'x1' ? `${c21_f(3, 4)}, c’est la part de ta dette. Pour l’euro entier, compte aussi les parts blanches : 8 parts.` : 'En bas, on met toutes les parts de l’euro : 3 coloriées et 5 autres. Ça fait 8.'});
    c21_vide(S, 40, 200); c21_vif(S, `−${fr(1, 2)} × ${fr(3, 4)}`); const M = c21_mob(S, {min:-1, max:1, n:8});
    await c21_quest(S, {q:`Ces 3 parts, tu les dois encore. Donc ${c21_c(`−${fr(1, 2)} × ${fr(3, 4)}`)} =`, opts:[c21_n(3, 8), c21_f(3, 8), c21_n(4, 6)], anime:() => c21_vif(S, `−${fr(1, 2)} × ${fr(3, 4)} = −${fr(3, 8)}`), oui:'Une part d’une dette, c’est encore une dette. Moins fois plus : moins.', non:r => r === 'x1' ? 'Tu as bien 3 huitièmes. Mais une part de dette reste une dette : c’est sous zéro.' : '1 + 3 et 2 + 4 : tu as ajouté. Pour « × », on multiplie : 1 × 3 en haut, 2 × 4 en bas.'});
    await c21_trajet(S, M, -3, {but:`Vérifie où c’est. Place ${c21_n(3, 8, '.')}`, indice:'3 petits pas à gauche de 0. Un pas vaut 1 huitième.', montre:'3 huitièmes à gauche de 0.'}); },

  /* Et encore : une moitié de dette, puis la moitié d'une dette qu'on enlève. */
  sc([], async S => { c21_seul(S); cadre(S, 0, 134); let P = c21_papiers(S, {N:1, k:3, tot:2, w:288, h:62, y:42, noms:'1 €'}); c21_vif(S, `−${fr(2, 3)} × ${fr(1, 2)}`);
    await c21_dis(S, `Et là ? Tu dois ${c21_f(2, 3)} d’euro. On efface la moitié.`, 'La partie violette, c’est ta dette. On va couper chaque tiers en 2.');
    P.k = 6; P.dette = 4; P.draw(); await c21_geste(S, P.joue(2, [0, 1]), {but:'Touche la moitié que tu dois encore.', nomme:() => `Tu as colorié ${plu(P.pris.size, 'part')}. Ta dette a 4 parts : la moitié, c’est 2.`, indice:'Ta dette a 4 parts violettes. La moitié : 2 parts.', montre:'2 parts sur les 4 de ta dette.'}); P.pris = new Set([0, 1]); P.dette = 2; P.draw();
    await c21_quest(S, {q:`Ces parts, tu les dois encore. Donc ${c21_c(`−${fr(2, 3)} × ${fr(1, 2)}`)} =`, opts:[c21_n(2, 6), c21_f(2, 6), c21_n(3, 5)], anime:() => c21_vif(S, `−${fr(2, 3)} × ${fr(1, 2)} = −${fr(2, 6)}`), oui:`Le signe d’abord : moins. Puis 2 × 1 en haut, 3 × 2 en bas.`, non:r => r === 'x1' ? 'C’est une part de dette : le résultat reste sous zéro.' : 'Tu as ajouté. Pour « × » : 2 × 1 en haut, 3 × 2 en bas.'});
    await c21_dis(S, `Un nom plus court : ${c21_n(1, 3, '.')}`, `On recolle 2 par 2 : 2 ÷ 2 = 1, et 6 ÷ 2 = 3. Donc ${c21_c(`−${fr(2, 6)} = −${fr(1, 3)}`)}.`);
    c21_vide(S, 0, 134); P = c21_papiers(S, {N:1, k:4, tot:2, w:288, h:62, y:42, noms:'1 €'}); c21_vif(S, `(−${fr(1, 2)}) × (−${fr(1, 2)})`);
    await c21_geste(S, P.joue(1, [0]), {but:`Deux signes « − » : cette fois, on t’<b>enlève</b> la moitié d’une dette de ${c21_f(1, 2)} euro. Touche ce qu’on t’enlève.`, nomme:() => `Tu as touché ${plu(P.pris.size, 'part')}. La dette a 2 parts : la moitié, c’est 1.`, indice:'La dette a 2 parts violettes. Touche-en une.', montre:'1 part sur les 2 de la dette.'});
    await c21_quest(S, {q:'Enlever une dette, c’est gagner. Le résultat ?', opts:[c21_f(1, 4), c21_n(1, 4), '−1'], anime:() => c21_vif(S, `(−${fr(1, 2)}) × (−${fr(1, 2)}) = ${fr(1, 4)}`), oui:`Tu gagnes 1 part sur 4 : ${c21_f(1, 4)} d’euro. Moins fois moins, plus.`, non:r => r === 'x1' ? 'On t’enlève une dette : tu gagnes. Moins fois moins, plus.' : `−1, c’est ${c21_n(1, 2)} − ${c21_f(1, 2, '.')} Ici, c’est « × » : ${c21_c('1 × 1')} en haut, ${c21_c('2 × 2')} en bas.`});
    await c21_dis(S, 'Pour multiplier : le signe d’abord, le calcul après.', 'Un seul « − » : négatif. Deux « − » : positif. Puis haut fois haut, bas fois bas.'); }, undefined, 'multiplier2'),

  /* 7. Dans sa vie : la température, puis le compte. */
  async S => { c21_seul(S); cadre(S, 0, 254); const T = c21_mob(S, {type:'th', min:-3, max:2, n:2, k:-5});
    await c21_trajet(S, T, -2, {but:'Il fait −2,5 °C. Ça monte de 1,5 degré : 3 demis. Fais monter le thermomètre.', indice:'1,5 degré, c’est 1 entier et 1 demi : 3 demi-pas vers le haut.', montre:'3 demi-pas vers le haut.'});
    await c21_quest(S, {q:'Maintenant, il fait…', opts:['−1 °C', '−4 °C', '1 °C'], anime:() => c21_vif(S, '−2,5 + 1,5 = −1'), oui:'Il fait moins froid, mais on est toujours sous zéro.', non:r => r === 'x1' ? 'À −4 °C, il ferait plus froid. La température est montée. Regarde le thermomètre : −1.' : 'On n’a pas passé zéro. Regarde le thermomètre : −1.'});
    c21_vide(S, 40, 200); const eu = v => v ? rel(v*2.5).replace(/,5$/, ',50') : '0', L = c21_mob(S, {min:-4, max:2, n:1, k:-3, sanspion:true, nomU:eu, zl:15, y:140}); L.met({pts:[[-3, '']]}); c21_vif(S, '−7,50 + 10');
    await c21_quest(S, {q:'Ton compte est à −7,50 €. Tu mets 10 € sur ton compte. D’abord : combien pour revenir à zéro ?', opts:['7,50 €', '10 €', '2,50 €'], anime:() => L.met({sauts:[[-3, 0, '7,50']]}), oui:'Tu dois 7,50 € : il faut 7,50 € pour revenir à 0.', non:() => 'Regarde la flèche : de −7,50 à 0, il y a 7,50 €.'});
    await c21_quest(S, {q:'Tu as mis 10 €. 7,50 € sont utilisés. Il reste…', opts:['2,50 €', '17,50 €', '3,50 €'], anime:() => { L.met({sauts:[[-3, 0, '7,50'], [0, 1, '2,50']], pts:[[-3, ''], [1, '']]}); c21_vif(S, '−7,50 + 10 = 2,50'); }, oui:'7,50 + 2,50 = 10. Ton compte passe à 2,50 €.', non:r => (r === 'x1' ? 'On n’ajoute pas : une partie des 10 € a servi à payer la dette.' : 'De 7,50 à 8, il y a 0,50. De 8 à 10, il y a 2.') + ' 7,50 + 2,50 = 10. Ton compte passe à 2,50 €.'}); },

  /* Une vraie fraction sous zéro, dans la vie : la dette à sa sœur, puis le niveau du lac. */
  sc([], async S => { c21_seul(S); cadre(S, 48, 204); let M = c21_mob(S, {min:-2, max:2, n:4, sanspion:true});
    await c21_quest(S, {q:`Tu dois 75 centimes à ta sœur : 3 quarts d’euro. Tu es à…`, opts:[c21_n(3, 4), c21_f(3, 4), c21_n(4, 3)], anime:() => M.met({pts:[[-3, '−3/4']]}), oui:'25, 50, 75 : 3 quarts d’euro. Tu les dois : c’est sous zéro.', non:r => r === 'x1' ? 'Tu ne les as pas : tu les dois. C’est sous zéro.' : '3 quarts : le 3 en haut, le 4 en bas.'});
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:4, k:-3}); c21_vif(S, `−${fr(3, 4)} + ${fr(1, 2)}`);
    await c21_trajet(S, M, -1, {but:`Tu lui rends ${c21_f(1, 2)} euro. Va au bon endroit.`, indice:'1 demi, c’est 2 quarts. Avance de 2 petits pas.', montre:'2 quarts vers la droite.'});
    c21_vif(S, `−${fr(3, 4)} + ${fr(1, 2)} = −${fr(1, 4)}`); await c21_dis(S, `Tu es à ${c21_n(1, 4, '.')}`, 'Tu dois encore 1 quart d’euro : 25 centimes.');
    c21_vide(S, 48, 204); M = c21_mob(S, {min:-2, max:2, n:4, k:-3}); c21_vif(S, `−${fr(3, 4)} − ${fr(1, 2)}`);
    await c21_dis(S, `L’eau d’un lac a baissé de ${c21_f(3, 4)} de mètre. Elle est à ${c21_n(3, 4, '.')}`, 'Zéro, c’est l’eau d’avant.');
    c21_vif(S, `−${fr(3, 4)} − ${fr(1, 2)}`); await c21_quest(S, {q:`L’eau descend encore d’un demi-mètre. Elle est à…`, opts:[c21_n(5, 4), c21_n(1, 4), c21_n(4, 6)], anime:() => M.va(-5), oui:'1 demi-mètre, c’est 2 quarts. 3 quarts, et encore 2 quarts : 5 quarts sous zéro.', non:r => r === 'x1' ? 'Ça, ce serait monter. L’eau descend : on recule de 2 quarts.' : 'On n’ajoute pas les bas. 1 demi, c’est 2 quarts. 3 quarts, et encore 2 quarts : 5 quarts.'}); }, undefined, 'vie2')
];

/* ───────── le défi : 8 questions. La ligne est coupée, mais elle ne montre rien. ───────── */
const c21_D = (S, q, L, o) => { let M = null; return qcm(S, {q, opts:L, garde:true, avant:() => { c21_seul(S); if(!o.n){ S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); cadre(S, 60, 176); return; } cadre(S, 48, 204); M = c21_mob(S, {min:-(o.max || 2), max:o.max || 2, n:o.n, sanspion:true}); }, apres:() => { if(M && o.t){ M.met({pion:true, dep:o.t[0], k:o.t[0]}); M.va(o.t[1], 260).catch(() => {}); } else if(M && o.pts) M.met({pts:o.pts}); }, pq:o.pq, non:o.non}); };
const DFN = [
  QD('Placer une fraction négative', 1, S => { const [a, b] = pick([[4, 3], [5, 3], [1, 3], [1, 4], [6, 4]]); c21_seul(S); cadre(S, 48, 204); const M = c21_mob(S, {min:-2, max:2, n:b, muet:true}), A = M.joue(-a); S.at = A; return c21_uneFois(S, M, A, `Place ${c21_n(a, b)} sur la ligne.`, k => `${k ? `Ton point était sur ${c21_v(k, b, '.')}` : 'Ton point était sur 0.'} ${c21_n(a, b)} : ${c21_q(a, b)}, à gauche de 0. On compte ${plu(a, 'petit pas').replace('petit pass', 'petits pas')}.`); }),
  QD('Comparer sous zéro', 'comparer2', S => { const [n, g, m, p] = pick([[5, 1, 3, 4], [3, 1, 2, 4], [6, 1, 5, 7], [5, 2, 3, 6]]), L = shuffle([g, m, p]).map(x => c21_n(x, n)); return c21_D(S, `Le plus grand des trois : ${L.join(', ')} ?`, [c21_n(g, n), c21_n(p, n), c21_n(m, n)], {n, pts:[[-g, `−${g}/${n}`], [-p, `−${p}/${n}`], [-m, `−${m}/${n}`]], pq:`Le plus grand est le plus à droite. ${c21_n(g, n)} est le moins loin sous zéro.`}); }),
  QD('Le signe dans une division', 'deuxmoins', S => { const [q, a, b, neg] = pick([['(−2) ÷ 7', 2, 7, 1], ['3 ÷ (−8)', 3, 8, 1], ['(−5) ÷ (−6)', 5, 6, 0], ['(−2) ÷ (−9)', 2, 9, 0], ['4 ÷ (−7)', 4, 7, 1]]), X = (s0, p, r) => s0 ? c21_n(p, r) : c21_f(p, r); return c21_D(S, `${c21_c(q)} =`, [X(neg, a, b), X(!neg, a, b), X(neg, b, a)], {pq:`${neg ? 'Un seul « − » : négatif.' : 'Deux « − » : positif.'} Et ${a} ÷ ${b}, c’est ${c21_f(a, b, '.')}`}); }),
  QD('Recoller les parts sous zéro', 'recoller', S => { const [a, b] = pick([[8, 10], [6, 10], [2, 8], [10, 12]]); return c21_D(S, `Recolle ${c21_n(a, b)} 2 par 2. Ça donne…`, [c21_n(a/2, b/2), a > 2 ? c21_n(a - 2, b - 2) : c21_n(1, 6), c21_f(a/2, b/2)], {pq:`${a} ÷ 2 = ${a/2}, et ${b} ÷ 2 = ${b/2}. Le signe reste : ${c21_n(a/2, b/2, '.')}`}); }),
  QD('Avancer ou reculer avec des fractions', 'reculer', S => { const [n, d, k, x1, x2] = pick([[5, -1, -2, 1, -1], [5, -4, 1, -5, 3], [3, -4, 2, -6, 2], [4, 1, -4, 3, 5], [5, -3, -3, 0, 6]]), f = d + k, q = `${d < 0 ? '−' : ''}${fr(Math.abs(d), n)} ${k < 0 ? '−' : '+'} ${fr(Math.abs(k), n)}`; return c21_D(S, `${c21_c(q)} =`, [c21_v(f, n), c21_v(x1, n), c21_v(x2, n)], {n, t:[d, f], pq:`On part de ${c21_v(d, n, '.')} ${k < 0 ? 'On recule' : 'On avance'} de ${c21_q(Math.abs(k), n)}. On arrive à ${c21_v(f, n, '.')}`}); }),
  QD('L’opposé', 5, S => { const [a, b, neg] = pick([[4, 9, 1], [5, 2, 0], [3, 7, 1], [7, 5, 1], [2, 9, 0]]), X = (s0, p, r) => s0 ? c21_n(p, r) : c21_f(p, r); return c21_D(S, `L’opposé de ${X(neg, a, b)}, c’est…`, [X(!neg, a, b), X(neg, b, a), X(!neg, b, a)], {pq:`L’opposé est en face, de l’autre côté de zéro. Seul le signe change : ${X(!neg, a, b)}.`}); }),
  QD('L’inverse', 'inverse', S => { const [a, b, neg] = pick([[2, 5, 1], [2, 7, 0], [4, 9, 1], [5, 8, 1], [3, 8, 0]]), X = (s0, p, r) => s0 ? c21_n(p, r) : c21_f(p, r); return c21_D(S, `L’inverse de ${X(neg, a, b)}, c’est…`, [X(neg, b, a), X(!neg, a, b), X(!neg, b, a)], {pq:`L’inverse a la tête en bas. Le signe reste : ${X(neg, b, a)}.`}); }),
  QD('Multiplier des fractions négatives', 'multiplier2', S => { const [a, b, c, d, deux] = pick([[1, 3, 2, 5, 0], [1, 2, 1, 5, 1], [1, 4, 3, 5, 0], [2, 3, 1, 5, 1], [3, 4, 1, 2, 1]]), neg = !deux, X = (s0, p, r) => s0 ? c21_n(p, r) : c21_f(p, r), q = deux ? `(−${fr(a, b)}) × (−${fr(c, d)})` : `−${fr(a, b)} × ${fr(c, d)}`; return c21_D(S, `${c21_c(q)} =`, [X(neg, a*c, b*d), X(!neg, a*c, b*d), X(neg, a + c, b + d)], {pq:`${neg ? 'Un seul « − » : négatif.' : 'Deux « − » : positif.'} Puis ${a} × ${c} en haut, ${b} × ${d} en bas : ${X(neg, a*c, b*d)}.`}); })
];

/* ───────── « Refais-le ici » : chaque pas reste dessiné, le point reste à sa place pendant la correction ───────── */
const c21_pont = L => Object.assign(async S => { for(let t = 0; t < L.length; t++){ const T = L[t]; c21_vide(S, 0, 254); lie.moi = true; lie.sale(); const J = s('g'), haut = [tx(12, 16, T.tag, 'ptag', 13), J, s('line', {x1:8, y1:92, x2:332, y2:92, class:'psep'}), tx(12, 110, 'À toi', 'ptag toi', 13)]; S.svg.append(...haut); J.append(typeof T.ex === 'string' ? c21_lab(170, 50, T.ex, 34) : pExpr(T.ex, 170, 50, 36, 300)); S.vif(['Refais-le ici', 'Refais-le ici · un deuxième', 'Refais-le ici · un troisième'][t]);
    /* pendant une correction, le modèle du haut s'efface : la ligne garde toute sa taille */
    const loupe = on => { haut.forEach(x => { x.style.display = on ? 'none' : ''; }); cadre(S, on ? 104 : 0, on ? 240 : 254); };
    const P = T.papiers, M = P ? c21_papiers(S, {N:1, k:P.k, tot:P.dette, w:288, h:62, y:148, noms:'1 €'}) : c21_mob(S, {min:-2, max:2, n:T.n, k:T.de, y:178});
    if(P) await c21_geste(S, M.joue(P.bon.length, P.bon), {but:T.but, nomme:() => { loupe(true); return P.nomme(M.pris.size); }, indice:T.indice, montre:T.indice}); else await c21_trajet(S, M, T.vers, {but:T.but, nomme:() => { loupe(true); return c21_nomme(M); }, indice:T.indice, montre:T.indice}); loupe(false); if(P){ M.pris = new Set(P.bon); M.dette = P.bon.length; M.draw(); }
    for(const q of T.phrases){ await c21_quest(S, Object.assign({}, q, {anime:ok => { if(q.pts) M.met({pts:q.pts, pion:false}); if(!ok) loupe(true); }})); loupe(false); } await c21_dis(S, T.fin); } }, {id:'pont', pont:L});

/* ───────── le Coup d'œil ───────── */
{ const avant = pDessin; pDessin = (sp, B) => { if(sp.c21e && Array.isArray(sp.txt) && sp.txt[0] === '−' && sp.txt.length === 2) return {g:s('g', {class:'pdes'}, c21_lab(B.x + B.w/2, B.y + B.h/2, '−' + sp.txt[1].join('/'), Math.min(38, B.h*.36))), sp, num(){}}; if(!sp.c21) return avant(sp, B); const [k, n] = sp.c21, g = s('g', {class:'pdes ligne'}), y = B.y + B.h/2 + 2, X = i => B.x + 8 + (B.w - 16)*(i/n + 2)/4; g.append(s('line', {x1:B.x, y1:y, x2:B.x + B.w, y2:y, class:'axe'}));
    for(let i = -2*n; i <= 2*n; i++){ const e = i % n === 0; g.append(s('line', {x1:X(i), y1:y - (i ? e ? 10 : 5 : 14), x2:X(i), y2:y + (i ? e ? 10 : 5 : 14), class:e ? 'tmaj' : 'tmin', style:i ? '' : 'stroke:var(--bas);stroke-width:4'})); if(e) g.append(tx(X(i), y + 30, rel(i/n), 'etiq', 15)); }
    g.append(s('circle', {cx:X(k), cy:y, r:9, style:`fill:var(--${k < 0 ? 'cent' : 'haut'});stroke:#fff;stroke-width:3`})); return {g, sp, num(){}}; }; }
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c21pq ? (p.pareil ? 'C’était pareil. ' : 'Ce n’était pas pareil. ') + p.d.c21pq : avant(p); }
const c21_oeil = () => { const E = (x, pq) => Object.assign({type:'ecrit', a:0, b:1, c21e:true, c21pq:pq}, Array.isArray(x) && x.lignes ? {lignes:x} : {txt:x}), LL = (...x) => Object.assign(x, {lignes:true}), Dr = (k, n) => ({type:'droite', a:0, b:1, c21:[k, n]}), P = [];
  const mets = (g, bon, faux, nom, vrai, autre, pq) => { P.push({g, d:E(bon, pq), pareil:true, nom:nom ? `${nom} : ${vrai}` : vrai}, {g, d:E(faux, pq), pareil:false, nom:nom === 'Ici' ? `Ici : ${vrai}` : `${nom} : ${vrai} et pas ${autre}`}); };
  const m = (a, b) => ['−', [a, b]], f = (a, b) => [[a, b]];
  mets(E(LL('L’opposé', ['de', [2, 3]])), m(2, 3), f(3, 2), 'Opposé  de 2/3', '− 2/3', '3/2', `L’opposé de ${c21_f(2, 3)} est en face : ${c21_n(2, 3, '.')}`);
  mets(E(LL('L’opposé', ['de', '−', [5, 4]])), f(5, 4), m(4, 5), 'Opposé  de − 5/4', '5/4', '− 4/5', `L’opposé de ${c21_n(5, 4)} est en face : ${c21_f(5, 4, '.')}`);
  mets(E(LL('L’inverse', ['de', [2, 5]])), f(5, 2), m(2, 5), 'Inverse de 2/5', '5/2', '− 2/5', `L’inverse de ${c21_f(2, 5)} a la tête en bas : ${c21_f(5, 2, '.')} Pas de signe à changer.`);
  mets(E(LL('L’inverse', ['de', '−', [3, 4]])), m(4, 3), f(4, 3), 'Inverse de − 3/4', '− 4/3', '4/3', `L’inverse de ${c21_n(3, 4)} a la tête en bas, et garde son signe : ${c21_n(4, 3, '.')}`);
  mets(E('(−3) ÷ 5'), m(3, 5), f(3, 5), '(−3) ÷ 5', '− 3/5', '3/5', `(−3) ÷ 5 : un seul « − », donc négatif : ${c21_n(3, 5, '.')}`);
  mets(E('(−2) ÷ (−3)'), f(2, 3), m(2, 3), '(−2) ÷ (−3)', '2/3', '− 2/3', `(−2) ÷ (−3) : deux « − », donc positif : ${c21_f(2, 3, '.')}`);
  mets(E('1 ÷ (−4)'), m(1, 4), f(1, 4), '1 ÷ (−4)', '− 1/4', '1/4', `1 ÷ (−4) : un seul « − », donc négatif : ${c21_n(1, 4, '.')}`);
  mets(E(m(6, 8)), m(3, 4), m(4, 6), '− 6/8', '− 3/4', '− 4/6', `On recolle 2 par 2, sans enlever 2 : ${c21_n(6, 8)} = ${c21_n(3, 4, '.')}`);
  mets(E('−1,5'), m(3, 2), m(1, 5), '−1,5', '− 3/2', '− 1/5', `1,5, c’est 3 demis : −1,5 = ${c21_n(3, 2, '.')}`);
  mets(Dr(-3, 4), m(3, 4), f(3, 4), 'Ici', '− 3/4', '3/4', `3 petits pas à gauche de zéro : ${c21_n(3, 4, '.')}`);
  mets(Dr(-4, 3), m(4, 3), m(1, 3), 'Ici', '− 4/3', '− 1/3', `4 petits pas à gauche de zéro : ${c21_n(4, 3, '.')}`);
  mets(Dr(-1, 2), m(1, 2), m(3, 2), 'Ici', '− 1/2', '− 3/2', `1 petit pas à gauche de zéro : ${c21_n(1, 2, '.')}`);
  const o = {q:'Le même nombre ?', intro:'Deux cartes. Le même nombre, ou pas ? Prends ton temps.', paires:P}, f0 = oeil(o); return Object.assign(async S => { c21_seul(S); return f0(S); }, {id:'oeil', oeil:o}); };
