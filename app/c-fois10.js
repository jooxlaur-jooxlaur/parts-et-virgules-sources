/* ═════════ FOIS 10, DIVISÉ PAR 10 ═════════
   Le fil : le glisse-nombre. La virgule ne bouge pas ; ce sont les chiffres qui glissent d'une colonne.
   L'erreur visée : « × 10, on ajoute un zéro » (4,35 × 10 = 4,350). */
const dixK = (t, k) => String(+(parseFloat(String(t).replace(',', '.'))*10**k).toFixed(8)).replace('.', ',');      // « 4,35 », 1 → « 43,5 »
const milliers = t => { const [e, d] = String(t).split(','); return e.replace(/\B(?=(\d{3})+$)/g, ' ') + (d !== undefined ? ',' + d : ''); };      // 32000 → « 32 000 »
const sup = n => String(n).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''), p10 = n => n === 0 ? '1' : n === 1 ? '10' : '10' + sup(n);
/* o = {n:'4,35', but (nombre de glissades vers la gauche, ou 'sci'), g et dc (colonnes avant / après la virgule), puiss (étiquettes 10³…), muet, sci} */
function glisseN(S, o){ const G = o.g || 4, Dc = o.dc || 3, NC = G + Dc, W = Math.min(44, 308/NC), X0 = (340 - NC*W)/2, [ent, decs = ''] = o.n.split(','), c0 = Array(NC).fill('');
  ent.split('').forEach((c, i) => { c0[G - ent.length + i] = c; }); decs.split('').forEach((c, i) => { c0[G + i] = c; });
  const a = c0.findIndex(c => c && c !== '0'), b = NC - 1 - c0.slice().reverse().findIndex(c => c && c !== '0'), sig = c0.slice(a, b + 1).map(c => c || '0');      // les chiffres qui comptent, et la colonne du premier
  let k = 0, libre = true; const cx0 = i => X0 + i*W + W/2, g = s('g', {class:'glisse'}), zs = s('g'), kmin = b - (NC - 1), kmax = a, fz = Math.min(38, W*.9), but = o.but === 'sci' ? a - (G - 1) : o.but;
  for(let i = 0; i < NC; i++){ const e = G - 1 - i, lab = o.puiss ? p10(e) : e >= 0 ? String(10**e) : '0,' + '0'.repeat(-e - 1) + '1';
    g.append(s('rect', {x:X0 + i*W, y:74, width:W, height:112, class:'gcol' + (e < 0 ? ' dec' : '')}), tx(cx0(i), 64, lab, 'etiq ' + (e > 0 ? 'doux' : e === 0 ? '' : ['fh', 'fc', 'fm'][-e - 1] || 'doux'), W < 40 ? 12 : 13)); }
  const ch = sig.map(d => { const t = s('text', {x:0, y:130 + fz*.42, class:'gch', style:`font-size:${fz}px`}); t.textContent = d; return t; });
  g.append(zs, ...ch, s('line', {x1:X0 + G*W, y1:50, x2:X0 + G*W, y2:204, class:'gvirg'}), tx(X0 + G*W, 226, 'la virgule ne bouge pas', 'etiq doux', 14)); S.svg.append(g);
  const cases = () => { const c = Array(NC).fill(''), f = a - k, l = f + sig.length - 1; sig.forEach((d, j) => { c[f + j] = d; }); const z = []; for(let i = l + 1; i <= G - 1; i++){ c[i] = '0'; z.push(i); } for(let i = G - 1; i < f; i++){ c[i] = '0'; z.push(i); } return {c, z}; };
  const lit = () => { const {c} = cases(), e = c.slice(0, G).join('').replace(/^0+(?=\d)/, '') || '0', d = c.slice(G).join(''); return d ? e + ',' + d : e; };
  const op = () => k > 0 ? ` × ${o.puiss ? p10(k) : milliers(10**k)}` : k < 0 ? (o.puiss ? ` × ${p10(k)}` : ` ÷ ${milliers(10**-k)}`) : '';
  const maj = () => { ch.forEach((t, j) => { t.style.transform = `translateX(${cx0(a - k + j)}px)`; }); zs.textContent = ''; cases().z.forEach(i => { const t = tx(cx0(i), 130 + fz*.42, '0', 'gch gz'); t.style.fontSize = fz + 'px'; zs.append(t); });
    S.vif(o.muet ? milliers(lit()) : o.sci ? (k ? `${milliers(o.n)} = ${milliers(lit())} × ${p10(-k)}` : milliers(o.n)) : k ? `${milliers(o.n)}${op()} = ${milliers(lit())}` : milliers(o.n)); if(o.on) o.on(); mo.disabled = !libre || k <= kmin; pl.disabled = !libre || k >= kmax; };
  const pl = h('button', {'aria-label':'Multiplier par 10 : les chiffres glissent vers la gauche'}, '◀ × 10'), mo = h('button', {'aria-label':'Diviser par 10 : les chiffres glissent vers la droite'}, '÷ 10 ▶');
  pl.onclick = () => { if(libre && k < kmax){ k++; maj(); } }; mo.onclick = () => { if(libre && k > kmin){ k--; maj(); } };
  if(o.ctl) o.ctl.append(pl, mo); else { $('outils').append(h('div', {class:'recol'}, pl, mo)); $('vif').className = 'gros'; } maj();      // o.ctl : le glisse-nombre sert aussi d'outil, ses boutons vont alors dans la fenêtre de l'outil
  /* on peut aussi tirer les chiffres avec le doigt : une colonne de large = une glissade */
  let x0 = null, k0 = 0; const xs = e => S.x(e); S.svg.classList.add('drag');
  S.svg.onpointerdown = e => { if(!libre) return; x0 = xs(e); k0 = k; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} };
  S.svg.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(kmin, Math.min(kmax, k0 + Math.round((x0 - xs(e))/W))); if(v !== k){ k = v; maj(); } };
  S.svg.onpointerup = S.svg.onpointercancel = () => { x0 = null; };
  const A = {k:() => k, lit, avant:() => cases().c.slice(0, G).join('').replace(/^0+/, '').length, pose(v){ k = Math.max(kmin, Math.min(kmax, v)); maj(); }, ok:() => k === but, gagne(){ A.pose(but); }, rate(){ A.pose(-but); if(k === but) A.pose(but + 1); if(k === but) A.pose(but - 1); }, hasard(){ A.pose(kmin + Math.floor(Math.random()*(kmax - kmin + 1))); }, fige(){ libre = false; maj(); }};
  S.at = A; return A; }
const pList = (k, t, l, d, aff) => po(k, t, l, d || l[0], aff);
const glisser = async (S, n, but, phrase, indice) => { const A = glisseN(S, {n, but}), fois = milliers(10**Math.abs(but));
  await essaie(S, A, {but:phrase, nomme:() => (but > 0) !== (A.k() > 0) && A.k() ? `Là, c’est ${milliers(A.lit())} : c’est ${A.k() > 0 ? 'plus grand' : 'plus petit'}. Glisse dans l’autre sens.` : `Là, c’est ${milliers(A.lit())}. Je veux ${fois} fois ${but > 0 ? 'plus' : 'moins'} que ${n}.`, indice}); return A; };
const C10 = [
  /* 1. Le pari : 10 paquets à 1,35 €. Le piège : écrire un zéro au bout. */
  sc([p('e', 'Euros', 1, 9, 1), p('c', 'Centimes', 11, 99, 35, {gros:10})], (S, v) => { const c = 100*v.e + v.c, t = EURO(c).replace(' €', ''), D = Math.floor(v.c/10), U = v.c % 10;
    return qcm(S, {ico:'🃏', q:`10 paquets de cartes à ${t} € le paquet. Tu paies…`, opts:[EURO(10*c), t + '0 €', EURO(1000 + v.c)],
      apres:() => S.svg.append(tx(170, 62, `10 fois ${plu(v.e, 'euro')} : ${10*v.e} €`, 'etiq', 19), tx(170, 112, `10 fois ${10*D} centimes : ${D} €`, 'etiq', 19), tx(170, 162, `10 fois ${plu(U, 'centime')} : ${10*U} centimes`, 'etiq', 19), tx(170, 236, EURO(10*c), 'etiq', 40)),
      oui:`10 fois plus de tout. Attention : ${t}0 €, c’est encore ${t} €. Écrire un zéro au bout ne multiplie pas.`}); },
    v => { if(v.c % 10 === 0) v.c += 5; }),
  /* 2. Le geste : il fait glisser les chiffres lui-même. */
  sc([pList('n', 'Le nombre', ['1,35', '4,2', '0,75', '12,5'])], async (S, v) => {
    await glisser(S, v.n, 1, `Multiplie ${v.n} par 10 : fais glisser les chiffres.`, 'Une glissade vers la gauche. Chaque chiffre vaut 10 fois plus.');
    S.note(`${v.n} × 10 = ${dixK(v.n, 1)}. Chaque chiffre a glissé d’une colonne : il vaut 10 fois plus. La virgule, elle, n’a pas bougé.`); await S.suite(); }),
  /* 3. Diviser : l'addition partagée entre 10. Pari, puis vérification par le geste. */
  sc([pList('n', 'L’addition', ['43,5', '27,5', '61,2', '18,4'], '43,5', x => x + '0 €')], async (S, v) => { const c = Math.round(parseFloat(v.n.replace(',', '.'))*100);
    await qcm(S, {ico:'🍽️', q:`Au restaurant : ${EURO(c)} pour 10 amis. Chacun paie…`, opts:[EURO(c/10), EURO(c - 45), EURO(c*10)], oui:'Partager entre 10 : chacun paie 10 fois moins. Vérifie avec les chiffres.'});
    S.vide(); await glisser(S, v.n, -1, `Divise ${v.n} par 10.`, 'Une glissade vers la droite. Chaque chiffre vaut 10 fois moins.');
    S.note(`${v.n} ÷ 10 = ${dixK(v.n, -1)}. Diviser par 10 : les chiffres glissent vers la droite.`); await S.suite(); }),
  /* 4. × 100, × 1000 : autant de glissades que de zéros. Une colonne vide devant la virgule : on écrit 0. */
  sc([pList('n1', 'Premier nombre', ['2,5', '0,36', '7,4']), pList('n2', 'Deuxième nombre', ['0,075', '0,125', '1,25'])], async (S, v) => {
    await glisser(S, v.n1, 2, `Multiplie ${v.n1} par 100.`, '× 100, c’est × 10, puis encore × 10 : 2 glissades.');
    S.note(`${v.n1} × 100 = ${dixK(v.n1, 2)}. Une colonne vide avant la virgule ? On y écrit un zéro.`); await S.suite();
    S.vide(); await glisser(S, v.n2, 3, `Multiplie ${v.n2} par 1000.`, '× 1000 : 3 glissades. Autant que de zéros dans 1000.');
    S.note('× 10 : 1 glissade. × 100 : 2 glissades. × 1000 : 3 glissades. Autant que de zéros.'); await S.suite(); }),
  /* 5. Les entiers : la virgule est cachée juste après les unités. */
  sc([pList('n1', 'Premier nombre', ['36', '48', '250', '7']), pList('n2', 'Deuxième nombre', ['7', '3', '45'])], async (S, v) => {
    await glisser(S, v.n1, -1, `Divise ${v.n1} par 10.`, 'Une glissade vers la droite : le dernier chiffre passe après la virgule.');
    S.note(`${v.n1} ÷ 10 = ${dixK(v.n1, -1)}. Un nombre entier a une virgule cachée, juste après les unités.`); await S.suite();
    S.vide(); await glisser(S, v.n2, -2, `Divise ${v.n2} par 100.`, '÷ 100 : 2 glissades vers la droite.');
    S.note(`${v.n2} ÷ 100 = ${dixK(v.n2, -2)}. Les colonnes vides se remplissent avec des zéros.`); await S.suite(); }),
  /* 6. Changer d'unité, c'est multiplier ou diviser par 10, 100, 1000. */
  async S => { await qcm(S, {ico:'📏', q:'1,5 m, c’est combien de centimètres ?', opts:['150 cm', '15 cm', '1 500 cm'], oui:'1 mètre : 100 centimètres. Donc × 100 : 1,5 × 100 = 150.'});
    S.vide(); await qcm(S, {ico:'⚖️', q:'250 g, c’est combien de kilos ?', opts:['0,25 kg', '2,5 kg', '2 500 kg'], oui:'Il faut 1000 grammes pour faire 1 kilo. Donc ÷ 1000 : 250 ÷ 1000 = 0,25.'}); },
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'⛽', q:'10 litres d’essence à 1,859 € le litre.', opts:['18,59 €', '1,8590 €', '185,90 €'], oui:'× 10 : une glissade. 1,859 devient 18,59.'});
    S.vide(); await qcm(S, {ico:'🪙', q:'100 pièces de 2 centimes (0,02 €), ça fait…', opts:['2 €', '0,0200 €', '20 €'], oui:'× 100 : deux glissades. 0,02 devient 2.'}); }
];
const D10 = [
  S => { const [n, k] = pick([['3,07', 2], ['0,45', 1], ['12,5', -1], ['64', -2], ['0,008', 3]]); return uneFois(S, glisseN(S, {n, but:k, muet:true}), `Calcule ${n} ${k > 0 ? '×' : '÷'} ${milliers(10**Math.abs(k))}. Fais glisser les chiffres.`); },
  S => { const n = pick(['4,35', '2,08', '7,5', '0,64']); return qcm(S, {q:`${n} × 10 =`, opts:[dixK(n, 1), n + '0', dixK(n, 2)]}); },
  S => { const n = pick(['52', '8', '306', '4,5']); return qcm(S, {q:`${n} ÷ 100 =`, opts:[dixK(n, -2), dixK(n, -1), dixK(n, -3)]}); },
  S => { const q = pick([{q:'2,4 km, c’est…', o:['2 400 m', '240 m', '24 000 m']}, {q:'35 cm, c’est…', o:['0,35 m', '3,5 m', '350 m']}, {q:'1,2 kg, c’est…', o:['1 200 g', '120 g', '12 000 g']}, {q:'75 cL, c’est…', o:['0,75 L', '7,5 L', '750 L']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'10 baguettes à 1,15 €, ça fait…', o:['11,50 €', '1,150 €', '115 €']}, {q:'100 timbres à 1,39 €, ça fait…', o:['139 €', '13,90 €', '1 390 €']}, {q:'27,50 € partagés entre 10, ça fait…', o:['2,75 €', '0,275 €', '27,05 €']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:4,
  sait:['× 10 : chaque chiffre glisse d’une colonne vers la gauche. Il vaut 10 fois plus.', '÷ 10 : les chiffres glissent vers la droite.', '× 100 : 2 glissades. × 1000 : 3 glissades.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.'});
VIE.push({ico:'🧾', q:'10 cahiers à 2,35 €, ça fait…', opts:['23,50 €', '2,350 €', '235 €'], dit:'× 10 : les chiffres glissent d’une colonne. 2,35 devient 23,5.'},
  {ico:'📏', q:'Une table de 1,2 m. En centimètres :', opts:['120 cm', '12 cm', '1 200 cm'], dit:'1 mètre : 100 cm. 1,2 × 100 = 120.'});


/* ═════════ À PEU PRÈS : ARRONDIR ═════════
   Le fil : le nombre « rond » le plus proche, vu sur la ligne. La règle (5 ou plus, on monte) arrive après. */
const repere = (S, x10, max) => { const X = 30 + 280*x10/(10*max); S.svg.append(s('path', {d:`M${X},204 l-8,14 l16,0Z`, class:'marque'}), tx(X, 240, dec(x10), 'etiq fh', 19)); };       // un nombre posé sous la ligne
const zoomL = (S, lo, hi, i, lab) => { S.svg.append(tx(170, 70, `Zoom entre ${lo} et ${hi}`, 'etiq doux', 17)); marques(S, {max:1, n:10, etiq:j => j ? hi : lo, pts:[[i, lab]]}); };
const CA = [
  /* 1. Le pari : ai-je assez ? On n'a pas besoin du total exact. */
  sc([p('a', 'Argent en poche (€)', 5, 15, 10)], (S, v) => qcm(S, {ico:'🛒', q:`Trois articles : 1,95 €, 2,90 € et 4,05 €. Tu as ${v.a} €. Assez ?`, opts:['Oui', 'Non'], bon:v.a >= 9 ? 'Oui' : 'Non',
    apres:() => S.svg.append(tx(170, 62, '1,95 € : à peu près 2 €', 'etiq', 19), tx(170, 110, '2,90 € : à peu près 3 €', 'etiq', 19), tx(170, 158, '4,05 € : à peu près 4 €', 'etiq', 19), tx(170, 232, 'à peu près 9 €', 'etiq', 34)),
    oui:'Pas besoin de tout calculer. 2 + 3 + 4 : à peu près 9 €. Arrondir, ça sert à ça.'})),
  /* 2. Le plus proche, sur la ligne. Puis le cas du milieu : une décision, pas une évidence. */
  sc([pDix('x', 'Le nombre', 11, 89, 37)], async (S, v) => { const x = v.x, U = Math.floor(x/10), D = x % 10, bon = String(D >= 5 ? U + 1 : U);
    await qcm(S, {q:`${dec(x)} est plus près de…`, opts:[String(U), String(U + 1)], bon, apres:() => zoomL(S, U, U + 1, D, dec(x)),
      oui:`${dec(x)} est à ${plu(D, 'dixième')} de ${U}, et à ${plu(10 - D, 'dixième')} de ${U + 1}. Le plus proche : ${bon}. On dit : ${dec(x)} arrondi à l’unité, c’est ${bon}.`});
    S.vide(); await qcm(S, {q:`Et ${U},5 ? Juste au milieu. On l’arrondit à…`, opts:[String(U), String(U + 1)], bon:String(U + 1), apres:() => zoomL(S, U, U + 1, 5, U + ',5'), oui:'Au milieu, il fallait décider. La règle : 5 ou plus, on monte.'}); },
    v => { if(v.x % 10 === 0) v.x += 3; if(v.x % 10 === 5) v.x++; }),
  /* 3. Il arrondit lui-même : la flèche va sur l'entier le plus proche. */
  sc([pDix('x', 'Le nombre', 2, 98, 62)], async (S, v) => { const x = v.x, U = Math.floor(x/10), D = x % 10, A = ligne(S, {max:10, n:1, but:D >= 5 ? U + 1 : U}); repere(S, x, 10);
    await essaie(S, A, {but:`Arrondis ${dec(x)} à l’unité : glisse la flèche sur l’entier le plus proche.`, nomme:() => `Là, c’est ${A.i()}. ${dec(x)} est entre ${U} et ${U + 1}.`, indice:`Après la virgule : ${D}. ${D >= 5 ? '5 ou plus : on monte.' : 'Moins de 5 : on reste.'}`});
    S.note('Le chiffre juste après décide. 0, 1, 2, 3, 4 : on reste. 5, 6, 7, 8, 9 : on monte.'); await S.suite(); },
    v => { if(v.x % 10 === 0) v.x += 2; }),
  /* 4. Arrondir au dixième : même idée, un zoom plus loin. */
  sc([p('x', 'Le nombre (en centièmes)', 111, 989, 237, {gros:100, aff:x => dec(x, 100)})], (S, v) => { const x = v.x, T = Math.floor(x/10), C = x % 10, lo = dec(T), hi = dec(T + 1);
    return qcm(S, {q:`${dec(x, 100)} arrondi au dixième, c’est…`, opts:[lo, hi], bon:C >= 5 ? hi : lo, apres:() => zoomL(S, lo, hi, C, dec(x, 100)),
      oui:`Au dixième : on garde 1 chiffre après la virgule. Le chiffre suivant est ${C} : ${C >= 5 ? '5 ou plus, on monte.' : 'moins de 5, on reste.'}`}); },
    v => { if(v.x % 10 === 0) v.x += 7; }),
  /* 5. Le piège : quand « on monte » fait changer le chiffre d'avant. */
  async S => { await qcm(S, {q:'2,96 arrondi au dixième, c’est…', opts:['3,0', '2,9', '2,10'], apres:() => zoomL(S, '2,9', '3,0', 6, '2,96'), oui:'Le 6 fait monter. 9 dixièmes et 1 de plus : 10 dixièmes, donc 1 unité de plus. 3,0.'});
    S.vide(); await qcm(S, {q:'9,5 arrondi à l’unité, c’est…', opts:['10', '9', '9,6'], apres:() => zoomL(S, 9, 10, 5, '9,5'), oui:'5 ou plus : on monte. Après 9, c’est 10.'}); },
  /* 6. La calculatrice et le signe ≈. */
  S => qcm(S, {avant:() => S.svg.append(s('rect', {x:40, y:92, width:260, height:84, rx:14, class:'gcol dec'}), tx(170, 150, '0,666666…', 'ecranB', 40)), q:'La calculatrice affiche 0,666666… Arrondi au centième, c’est…', opts:['0,67', '0,66', '0,7'], oui:'On garde 2 chiffres. Le suivant est un 6 : on monte. On écrit 0,666… ≈ 0,67. Le signe ≈ veut dire « à peu près égal ».'}),
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'⛽', q:'L’essence : 1,859 € le litre. Pour 1 litre, tu paies…', opts:['1,86 €', '1,85 €', '1,859 €'], oui:'On ne peut pas payer des millièmes d’euro. On arrondit au centime : le 9 fait monter. 1,86 €.'});
    S.vide(); await qcm(S, {ico:'👕', q:'5 tee-shirts à 19,90 €. C’est à peu près…', opts:['100 €', '50 €', '200 €'], oui:'19,90 €, c’est presque 20 €. 5 fois 20 : 100 €.'}); }
];
const DA = [
  S => { const x = pick([62, 37, 84, 16, 48, 73]), U = Math.floor(x/10), bon = x % 10 >= 5 ? U + 1 : U; return qcm(S, {q:`${dec(x)} arrondi à l’unité, c’est…`, opts:[String(bon), String(2*U + 1 - bon), String(x)], apres:() => zoomL(S, U, U + 1, x % 10, dec(x))}); },
  S => { const x = pick([27, 43, 58, 71, 86, 34]), A = ligne(S, {max:10, n:1, but:Math.round(x/10)}); repere(S, x, 10); return uneFois(S, A, `Arrondis ${dec(x)} à l’unité : place la flèche.`); },
  S => { const [n, bon, faux, autre] = pick([['2,37', '2,4', '2,3', '3'], ['5,82', '5,8', '5,9', '6'], ['0,45', '0,5', '0,4', '1'], ['7,96', '8,0', '7,9', '7,10']]); return qcm(S, {q:`${n} arrondi au dixième, c’est…`, opts:[bon, faux, autre]}); },
  S => { const q = pick([{q:'1,95 € + 3,10 € + 4,90 €, c’est à peu près…', o:['10 €', '8 €', '12 €']}, {q:'4 cahiers à 2,95 €, c’est à peu près…', o:['12 €', '8 €', '30 €']}, {q:'9,80 € + 20,15 €, c’est à peu près…', o:['30 €', '20 €', '40 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'0,333… arrondi au centième, c’est…', o:['0,33', '0,34', '0,3']}, {q:'Essence à 1,744 € le litre. Pour 1 litre, tu paies…', o:['1,74 €', '1,75 €', '1,744 €']}, {q:'Le signe ≈ veut dire…', o:['À peu près égal', 'Égal', 'Plus grand que']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'arrondir', t:'À peu près', d:'Arrondir · 3,95 € ≈ 4 €', scenes:CA, defi:DA, seuil:4,
  sait:['Arrondir : prendre le nombre rond le plus proche.', 'Le chiffre juste après décide : 5 ou plus, on monte.', '2,96 arrondi au dixième : 3,0.', 'Le signe ≈ veut dire « à peu près égal ».'],
  vie:'Dans ta vie : estimer un total de courses, payer l’essence au centime près.'});
VIE.push({ico:'🛒', q:'2,95 € + 6,10 €, c’est à peu près…', opts:['9 €', '8 €', '10 €'], dit:'À peu près 3 € et 6 € : 9 €.'});
