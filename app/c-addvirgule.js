/* ═════════ ADDITIONNER ET SOUSTRAIRE AVEC LA VIRGULE ═════════
   Le fil : on ajoute des dixièmes avec des dixièmes. 10 dixièmes font 1. Pour poser : les virgules l'une sous l'autre.
   L'erreur visée : 0,7 + 0,5 = 0,12 (on additionne comme deux entiers séparés par une virgule). */
const PW = 36;
/* écrire un nombre chiffre par chiffre, la virgule à xv. « ~0 » : un zéro qu'on ajoute (gris). */
function ecritCol(g, t, xv, y, cls){ const cs = []; let gris = false, virg = -1;
  for(const c of t){ if(c === '~'){ gris = true; continue; } if(c === ','){ virg = cs.length; continue; } cs.push([c, gris]); gris = false; }
  const vu = virg >= 0; if(!vu) virg = cs.length;
  cs.forEach(([c, gr], i) => g.append(tx(xv + (i - virg)*PW + PW/2, y, c, 'pch' + (gr ? ' gz' : '') + (cls ? ' ' + cls : ''), 38)));
  if(vu) g.append(tx(xv, y, ',', 'pch pv', 38)); }
const mil = t => Math.round(parseFloat(String(t).replace(',', '.'))*1000), nbDec = t => (String(t).split(',')[1] || '').length;
const ecrisMil = (n, d) => (n/1000).toFixed(d).replace('.', ',');
const zeros = (t, d) => { let r = String(t); if(nbDec(r) < d && !r.includes(',')) r += ','; for(let i = nbDec(t); i < d; i++) r += '~0'; return r; };
/* une opération posée : les virgules l'une sous l'autre, le résultat en dessous */
function posee(S, a, b, signe, o){ o = o || {}; const xv = o.xv || 196, y = o.y || 84, d = Math.max(nbDec(a), nbDec(b)), g = s('g'), r = signe === '+' ? mil(a) + mil(b) : mil(a) - mil(b);
  ecritCol(g, zeros(a, d), xv, y); ecritCol(g, zeros(b, d), xv, y + 58);
  g.append(tx(xv - 3.4*PW, y + 58, signe, 'pch', 38), s('line', {x1:xv - 3.9*PW, y1:y + 76, x2:xv + Math.max(1, d)*PW + 8, y2:y + 76, class:'ptrait'}));
  ecritCol(g, ecrisMil(r, d), xv, y + 130, 'res'); S.svg.append(g); return g; }
/* le geste : le nombre du bas glisse. Il faut sa virgule sous celle du haut. Au départ, il est rangé « comme des entiers » : les derniers chiffres alignés. */
function aligne(S, a, b, signe){ const xv = 196, y = 84, g1 = s('g'), g2 = s('g', {class:'pglisse'}), da = nbDec(a), db = nbDec(b); let k = da - db || 1, libre = true;
  ecritCol(g1, a, xv, y); ecritCol(g2, b, xv, y + 58); S.svg.append(g1, g2, s('line', {x1:xv - 3.9*PW, y1:y + 76, x2:xv + 3*PW + 8, y2:y + 76, class:'ptrait'}), tx(xv - 3.4*PW, y + 58, signe || '+', 'pch', 38));
  const g = h('button', {'aria-label':'Glisser le nombre du bas vers la gauche'}, '◀ Gauche'), d = h('button', {'aria-label':'Glisser le nombre du bas vers la droite'}, 'Droite ▶');
  const maj = () => { g2.style.transform = `translateX(${k*PW}px)`; g.disabled = !libre || k <= -2; d.disabled = !libre || k >= 2; };
  g.onclick = () => { if(libre && k > -2){ k--; maj(); } }; d.onclick = () => { if(libre && k < 2){ k++; maj(); } };
  $('outils').append(h('div', {class:'recol'}, g, d)); maj();
  let x0 = null, k0 = 0; const xs = e => S.x(e); S.svg.classList.add('drag');
  S.svg.onpointerdown = e => { if(!libre) return; x0 = xs(e); k0 = k; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} };
  S.svg.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(-2, Math.min(2, k0 + Math.round((xs(e) - x0)/PW))); if(v !== k){ k = v; maj(); } };
  S.svg.onpointerup = S.svg.onpointercancel = () => { x0 = null; };
  const A = {k:() => k, pose(v){ k = v; maj(); }, ok:() => k === 0, gagne(){ A.pose(0); }, rate(){ A.pose(k === 0 ? 1 : k); }, hasard(){ A.pose(Math.floor(Math.random()*5) - 2); }, fige(){ libre = false; maj(); },
    resultat(){ g1.remove(); g2.remove(); [...S.svg.querySelectorAll('.ptrait, .pch')].forEach(x => x.remove()); posee(S, a, b, signe || '+'); }};
  S.at = A; return A; }
const dixBarres = (S, n) => { const U = barre({x:20, y:78, w:300, h:54, n:10}), V = barre({x:20, y:168, w:300, h:54, n:10}); U.parts.forEach(q => prendre(q)); V.parts.forEach((q, i) => prendre(q, i < n - 10)); S.svg.append(U.g, V.g); };
const CAV = [
  /* 1. Le pari : le piège 0,12. */
  sc([p('a', 'Premier nombre (dixièmes)', 5, 9, 7, {aff:x => dec(x)}), p('b', 'Deuxième nombre (dixièmes)', 5, 9, 5, {aff:x => dec(x)})], (S, v) => { const {a, b} = v, bon = dec(a + b);
    return qcm(S, {q:`${dec(a)} + ${dec(b)} =`, opts:[bon, `0,${a + b}`, `0,${a}${b}`],
      apres:() => { dixBarres(S, a + b); S.svg.append(tx(170, 52, `${a} dixièmes + ${b} dixièmes = ${a + b} dixièmes`, 'etiq', 17), tx(170, 258, `1 unité et ${plu(a + b - 10, 'dixième')} : ${bon}`, 'etiq', 19)); },
      oui:`${a} dixièmes + ${b} dixièmes : ${a + b} dixièmes. 10 dixièmes font 1 unité. Donc ${bon}. Pas 0,${a + b}.`}); },
    v => { if(v.a + v.b < 11) v.b = 11 - v.a; }),
  /* 2. Le geste, avec des pièces : 70 centimes + 50 centimes font plus de 1 €. */
  sc([p('x', 'Le cahier', 110, 190, 170, {pas:10, aff:EURO}), p('y', 'Le stylo', 30, 90, 50, {pas:10, aff:EURO})], async (S, v) => { const {x, y} = v, cx = x % 100, A = monnaie(S, {pieces:[100, 50, 20, 10], but:x + y, lire:true});
    await essaie(S, A, {but:`Un cahier à ${EURO(x)} et un stylo à ${EURO(y)}. Pose le total avec les pièces.`, nomme:() => `Là, tu as ${EURO(A.total())}.`, indice:`${cx} centimes + ${y} centimes : ${cx + y} centimes. C’est ${cx + y === 100 ? '' : 'plus que '}1 €.`});
    S.note(`${EURO(x)} + ${EURO(y)} = ${EURO(x + y)}. ${cx} centimes + ${y} centimes : ${cx + y} centimes, donc 1 €${cx + y > 100 ? ' et ' + (cx + y - 100) + ' centimes' : ''}.`); await S.suite(); },
    v => { if(v.x % 100 + v.y < 100) v.y = 100 - v.x % 100; }),
  /* 3. Poser : les virgules l'une sous l'autre. */
  sc([pList('a', 'Premier nombre', ['2,5', '3,4', '12,5']), pList('b', 'Deuxième nombre', ['1,25', '0,75', '2,05'])], async (S, v) => { const {a, b} = v, A = aligne(S, a, b);
    await essaie(S, A, {but:`Pour poser ${a} + ${b} : mets les virgules l’une sous l’autre.`, nomme:() => 'Regarde les deux virgules : elles ne sont pas l’une sous l’autre.', indice:'Fais glisser le nombre du bas : sa virgule sous celle du haut.'});
    A.resultat(); S.note(`Les unités sous les unités, les dixièmes sous les dixièmes. ${a} = ${a}0 : on peut écrire le zéro. ${a} + ${b} = ${ecrisMil(mil(a) + mil(b), 2)}.`); await S.suite(); }),
  /* 4. Quand on dépasse l'unité suivante. */
  sc([pDix('x', 'Premier nombre', 16, 48, 48), p('y', 'On ajoute (dixièmes)', 3, 9, 5, {aff:x => dec(x)})], (S, v) => { const {x, y} = v, U = Math.floor(x/10), D = x % 10, bon = dec(x + y);
    return qcm(S, {q:`${dec(x)} + ${dec(y)} =`, opts:[bon, `${U},${D + y}`, `${dec(x)}${y}`],
      apres:() => { S.svg.append(tx(170, 56, `+ ${dec(y)}`, 'etiq fh', 22)); marques(S, {max:2, n:10, etiq:i => U + i/10, pts:[[x - 10*U, dec(x)], [x + y - 10*U, bon]]}); },
      oui:`${D} dixièmes + ${y} dixièmes : ${D + y} dixièmes. 10 dixièmes font 1 : on passe ${U + 1}. ${dec(x)} + ${dec(y)} = ${bon}.`}); },
    v => { if(v.x % 10 === 0) v.x += 8; if(v.x % 10 + v.y < 11) v.y = 11 - v.x % 10; }),
  /* 5. Soustraire : rendre la monnaie, en avançant. */
  sc([p('c', 'Le prix', 120, 480, 320, {pas:10, gros:100, aff:EURO})], (S, v) => { const c = v.c, U = Math.floor(c/100), cc = c % 100, bon = EURO(500 - c);
    return qcm(S, {ico:'💶', q:`Tu paies avec 5 €. Ça coûte ${EURO(c)}. On te rend…`, opts:[bon, EURO(600 - c), EURO((5 - U)*100 + cc)],
      apres:() => { S.svg.append(tx(170, 70, `De ${EURO(c)} à ${U + 1} € : ${100 - cc} centimes`, 'etiq', 18)); if(U < 4) S.svg.append(tx(170, 122, `De ${U + 1} € à 5 € : ${4 - U} €`, 'etiq', 18)); S.svg.append(tx(170, 216, bon, 'etiq', 42)); },
      oui:`Pour rendre la monnaie, on avance : jusqu’à l’euro suivant, puis jusqu’à 5 €. C’est une soustraction : 5 − ${EURO(c).replace(' €', '')} = ${bon.replace(' €', '')}.`}); },
    v => { if(v.c % 100 === 0) v.c += 20; }),
  /* 6. La soustraction posée : même règle, et on écrit le zéro. */
  sc([pList('q', 'Le calcul', ['2,5 − 1,25', '4,3 − 2,75', '6,1 − 0,45'])], (S, v) => { const [a, b] = v.q.split(' − '), F = {'2,5 − 1,25':['1,35', '1,3'], '4,3 − 2,75':['1,65', '2,45'], '6,1 − 0,45':['5,75', '6,55']}[v.q], bon = ecrisMil(mil(a) - mil(b), 2);
    return qcm(S, {q:`${a} − ${b} =`, opts:[bon, ...F], apres:() => posee(S, a, b, '−'), oui:`On met les virgules l’une sous l’autre. On écrit le zéro : ${a} = ${a}0. Puis on soustrait : ${bon}.`}); }),
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'🛒', q:'Courses : 2,95 € + 1,50 € + 0,80 €. Le total :', opts:['5,25 €', '4,125 €', '3,60 €'], oui:'À peu près 3 + 1,50 + 1 : dans les 5 €. Le total exact : 5,25 €.'});
    S.vide(); await qcm(S, {ico:'💶', q:'Tu as 10 €. Tu dépenses 6,45 €. Il te reste…', opts:['3,55 €', '4,55 €', '4,45 €'], oui:'De 6,45 à 7 : 0,55. De 7 à 10 : 3. Il te reste 3,55 €.'}); }
];
const DAV = [
  S => { const [a, b] = pick([[8, 6], [7, 9], [6, 5], [9, 4]]); return qcm(S, {q:`${dec(a)} + ${dec(b)} =`, opts:[dec(a + b), `0,${a + b}`, `0,${a}${b}`]}); },
  S => { const [a, b] = pick([['3,4', '1,25'], ['12,5', '0,75'], ['2,05', '1,5'], ['0,8', '2,45']]); return uneFois(S, aligne(S, a, b), `Pose ${a} + ${b} : place bien le nombre du bas.`); },
  S => { const [a, b, bon, f1, f2] = pick([['3,4', '1,25', '4,65', '1,59', '4,29'], ['2,5', '0,75', '3,25', '1,00', '2,80'], ['1,2', '0,35', '1,55', '0,47', '1,37']]); return qcm(S, {q:`${a} + ${b} =`, opts:[bon, f1, f2]}); },
  S => { const [B, c] = pick([[10, 630], [5, 270], [20, 1250], [10, 415]]); return qcm(S, {q:`Tu paies avec ${B} €. Ça coûte ${EURO(c)}. On te rend…`, opts:[EURO(100*B - c), EURO(100*B - c + 100), EURO((B - Math.floor(c/100))*100 + c % 100)]}); },
  S => { const [q, bon, f1, f2] = pick([['2,5 − 1,25', '1,25', '1,35', '1,3'], ['4,3 − 2,75', '1,55', '1,65', '2,45'], ['6,1 − 0,45', '5,65', '5,75', '6,55'], ['5 − 2,4', '2,6', '3,4', '3,6']]); return qcm(S, {q:q + ' =', opts:[bon, f1, f2]}); }
];
PLUS.push({id:'addvirgule', t:'Additionner avec la virgule', d:'0,7 + 0,5 = 1,2 · rendre la monnaie', scenes:CAV, defi:DAV, seuil:4,
  sait:['On ajoute les dixièmes avec les dixièmes, les centièmes avec les centièmes.', '10 dixièmes font 1 unité : 0,7 + 0,5 = 1,2. Pas 0,12.', 'Pour poser : les virgules l’une sous l’autre. On peut écrire un zéro : 2,5 = 2,50.', 'Rendre la monnaie : avancer jusqu’à l’euro suivant, puis jusqu’au billet.'],
  vie:'Dans ta vie : le total des courses, la monnaie qu’on te rend, ce qu’il reste sur ton compte.'});
VIE.push({ico:'🥖', q:'Une baguette à 1,20 € et un croissant à 1,10 €. Tu donnes 5 €. On te rend…', opts:['2,70 €', '3,70 €', '2,30 €'], dit:'1,20 + 1,10 = 2,30. De 2,30 à 5 : 2,70 €.'},
  {ico:'📏', q:'Tu mesures 1,48 m. Tu grandis de 0,07 m. Tu mesures…', opts:['1,55 m', '1,415 m', '2,18 m'], dit:'8 centièmes + 7 centièmes : 15 centièmes. 1,55 m.'});
