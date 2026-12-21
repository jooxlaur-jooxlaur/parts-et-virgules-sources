/* ═════════ ADDITIONNER DES FRACTIONS ═════════
   Le fil : on ne peut compter ensemble que des parts de la même taille. D'abord la même coupe, ensuite on compte.
   L'erreur visée : 1/2 + 1/3 = 2/5 (on additionne les hauts et les bas). */
const lisF = t => t.split('/').map(Number);
/* la même coupe pour deux tablettes : un seul compteur. Une tablette ne se recoupe que si ça tombe juste. */
function memeCoupe(S, f1, f2){ const [a, b] = f1, [c, d] = f2, U = barre({x:20, y:44, w:250, h:58}), V = barre({x:20, y:150, w:250, h:58}), L = s('g'); let N = 1;
  S.svg.append(U.g, V.g, L); S.svg.classList.add('stable'); grosTraits(S, U, b); grosTraits(S, V, d);
  const une = (F, x, y, yy) => { const juste = N % y === 0, n = juste ? N : y, k = juste ? x*N/y : x; F.coupe(n); F.parts.forEach((q, i) => prendre(q, i < k)); L.append(fsvg(305, yy, k, n, 21)); if(!juste && N > 1) L.append(tx(145, yy + 52, `en ${N} : ça ne tombe pas juste`, 'etiq doux', 14)); };
  const maj = () => { L.textContent = ''; une(U, a, b, 68); une(V, c, d, 174); };
  const cp = S.compteur({min:1, max:12, val:1, mot:'parts dans chaque tablette', on:v => { N = v; maj(); }});
  const A = {N:() => N, pose(v){ cp.set(v); }, ok:() => N % b === 0 && N % d === 0, gagne(){ cp.set(ppcm(b, d)); }, rate(){ cp.set(b !== ppcm(b, d) ? b : d + 1); }, hasard(){ cp.set(1 + Math.floor(Math.random()*12)); }, fige(){ cp.bloque(true); }};
  S.at = A; return A; }
const CAF = [
  /* 1. Le pari : le piège 2/6. */
  S => qcm(S, {ico:'🍕', q:`Tu manges ${fr(1, 2)} pizza, puis encore ${fr(1, 4)} de pizza. En tout…`, opts:[fr(3, 4), fr(2, 6), fr(2, 4)],
    apres:() => { const P = pizza({cx:170, cy:145, r:112, n:4}); P.parts.forEach((q, i) => prendre(q, i < 3)); S.svg.append(P.g); },
    oui:`Un demi, c’est 2 quarts. 2 quarts + 1 quart : 3 quarts. ${fr(2, 6)} ? Impossible : c’est moins qu’un demi.`}),
  /* 2. Le geste : les mêmes parts, on les compte. */
  sc([p('b', 'Coupée en', 5, 10, 8), p('a', 'Déjà mangé', 1, v => v.b - 2, 2), p('c', 'On ajoute', 1, v => v.b - v.a, 3)], async (S, v) => { const {a, b, c} = v, F = B1(S, a, b);
    S.ask(`Tu as mangé ${frp(a, b, '.')} Mange encore ${fr(c, b)} : touche ${plu(c, 'part')}.`); await touchePour(S, [F], a + c); S.svg.classList.remove('touche'); S.cible = null;
    S.note(`${fr(a, b)} + ${fr(c, b)} = ${frp(a + c, b, '.')} Des ${PL(b)} plus des ${PL(b)} : on compte les parts. Le bas ne change pas.`); await S.suite(); }),
  /* 3. Des parts de tailles différentes : on recoupe d'abord. */
  sc([pList('q', 'Le calcul', ['1/2 + 1/4', '1/2 + 1/8', '1/3 + 1/6', '1/2 + 3/10'])], async (S, v) => { const [[a, b], [c, d]] = v.q.split(' + ').map(lisF), k = d/b; $('vif').className = 'gros';
    const A = recoupe(S, a, b, {but:k, max:6, lire:m => fr(a*m, b*m)});
    await essaie(S, A, {but:`Pour ajouter ${frp(c, d, ',')} recoupe ${fr(a, b)} en ${PL(d)}.`, nomme:() => `Là, ce sont des ${PL(b*A.k())}. Il faut des ${PL(d)}.`, indice:`${b} parts, et il en faut ${d} : chaque part en ${k} morceaux.`});
    S.note(`Les mêmes parts : on peut compter. <span class="nw">${fr(a, b)} + ${fr(c, d)} = ${fr(a*k, d)} + ${fr(c, d)} = ${frp(a*k + c, d, '.')}</span>`); await S.suite(); }),
  /* 4. Quand aucun bas ne va dans l'autre : une coupe qui marche pour les deux. */
  S => qcm(S, {q:`${fr(1, 2)} + ${fr(1, 3)} : des demis et des tiers. Quelle coupe marche pour les deux ?`, opts:['En 6 parts', 'En 5 parts', 'En 4 parts'],
    apres:() => { const [U, V] = B2(S, [3, 6], [2, 6]); grosTraits(S, U, 2); grosTraits(S, V, 3); },
    oui:`6 se partage en 2 et en 3. 3 sixièmes + 2 sixièmes : <span class="nw">${fr(1, 2)} + ${fr(1, 3)} = ${frp(5, 6, '.')}</span> Pas ${frp(2, 5, '.')}`}),
  /* 5. Le geste : il cherche lui-même la coupe commune. */
  sc([pList('q', 'Le calcul', ['1/3 + 1/4', '1/2 + 1/3', '1/2 + 2/5', '2/3 + 1/4', '1/4 + 1/6'])], async (S, v) => { const [[a, b], [c, d]] = v.q.split(' + ').map(lisF), A = memeCoupe(S, [a, b], [c, d]);
    await essaie(S, A, {but:`${fr(a, b)} + ${fr(c, d)} : trouve une coupe qui marche pour les deux.`, nomme:() => `En ${A.N()} parts : ça ne tombe pas juste pour ${A.N() % b ? fr(a, b) : fr(c, d)}.`, indice:`Cherche un nombre qui est dans la table de ${b} et dans la table de ${d}.`});
    const N = A.N(); S.note(`${N} est dans la table de ${b} et dans celle de ${d}. <span class="nw">${fr(a*N/b, N)} + ${fr(c*N/d, N)} = ${frp(a*N/b + c*N/d, N, '.')}</span> À l’école, on dit : mettre au même dénominateur.`); await S.suite(); }),
  /* 6. Soustraire : la même règle. */
  S => qcm(S, {ico:'🍕', q:`Il reste ${fr(3, 4)} de pizza. Tu en manges ${frp(1, 2, '.')} Il reste…`, opts:[fr(1, 4), fr(2, 2), fr(2, 4)],
    apres:() => { const P = pizza({cx:170, cy:145, r:104, n:4}); P.parts.forEach((q, i) => { prendre(q, i < 1); if(i === 1 || i === 2){ q.style.opacity = .35; P.sors(q); } }); S.svg.append(P.g); },
    oui:'Même règle : les mêmes parts d’abord. Un demi, c’est 2 quarts. 3 quarts − 2 quarts : 1 quart.'}),
  /* 7. La même coupe sert aussi à comparer. */
  S => qcm(S, {q:`Le plus grand : ${fr(2, 3)} ou ${fr(3, 4)} ?`, opts:[{h:fr(2, 3), v:'x'}, {h:fr(3, 4), v:'b'}], fixe:true,
    apres:() => { const [U, V] = B2(S, [8, 12], [9, 12]); grosTraits(S, U, 3); grosTraits(S, V, 4); },
    oui:'La même coupe pour les deux : en 12. 8 douzièmes contre 9 douzièmes. La même coupe sert aussi à comparer.'}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🚌', q:'Une demi-heure de bus, puis un quart d’heure à pied. En tout…', opts:['Trois quarts d’heure', 'Deux sixièmes d’heure', 'Une heure'], oui:'30 minutes + 15 minutes : 45 minutes. Un demi + un quart : trois quarts.'});
    S.vide(); await qcm(S, {ico:'🥛', q:`Recette : ${fr(1, 2)} L de lait et ${fr(1, 3)} L de crème. Ça tient dans un bol de 1 L ?`, opts:['Oui', 'Non'], bon:'Oui', oui:`${fr(1, 2)} + ${fr(1, 3)} = ${fr(5, 6)} : un peu moins de 1 L.`}); }
];
const DAF = [
  S => { const [a, c, b] = pick([[3, 2, 7], [2, 5, 9], [4, 3, 11], [3, 5, 13]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, b)} =`, opts:[fr(a + c, b), fr(a + c, 2*b), fr(a*c, b)]}); },
  S => { const [a, b, c, d, n] = pick([[1, 2, 1, 8, 5], [1, 2, 1, 4, 3], [1, 3, 1, 6, 3], [1, 2, 3, 10, 8]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(n, d), fr(a + c, b + d), fr(a + c, d)]}); },
  S => { const [a, b, c, d] = pick([[1, 2, 1, 3], [1, 3, 1, 4], [1, 2, 2, 5], [1, 4, 1, 6]]); return uneFois(S, memeCoupe(S, [a, b], [c, d]), `Trouve une coupe qui marche pour ${fr(a, b)} et ${frp(c, d, '.')}`); },
  S => { const [a, b, c, d, n, D] = pick([[1, 3, 1, 4, 7, 12], [1, 2, 1, 5, 7, 10], [2, 3, 1, 4, 11, 12], [1, 2, 1, 3, 5, 6]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(n, D), fr(a + c, b + d), fr(a + c, b*d)]}); },
  S => { const [a, b, c, d, n, D] = pick([[5, 6, 1, 2, 1, 3], [3, 4, 1, 2, 1, 4], [7, 8, 1, 4, 5, 8], [9, 10, 1, 2, 2, 5]]); return qcm(S, {q:`${fr(a, b)} − ${fr(c, d)} =`, opts:[fr(n, D), fr(a - c, b - d), fr(a - c, b)]}); }
];
PLUS.push({id:'addfrac', t:'Additionner des fractions', d:'Un demi + un quart = trois quarts', scenes:CAF, defi:DAF, seuil:4,
  sait:['On ne compte ensemble que des parts de la même taille.', `Même bas : on additionne les hauts. ${fr(2, 8)} + ${fr(3, 8)} = ${fr(5, 8)}`, `Bas différents : d’abord la même coupe. ${fr(1, 2)} + ${fr(1, 3)} = ${fr(3, 6)} + ${fr(2, 6)} = ${fr(5, 6)}`, 'On n’additionne jamais les bas.', 'Soustraire et comparer : la même coupe d’abord, là aussi.'],
  vie:'Dans ta vie : une demi-heure plus un quart d’heure, les doses d’une recette, ce qu’il reste d’une pizza.'});
VIE.push({ico:'⏱️', q:'Un quart d’heure de vélo, puis une demi-heure de bus. En tout…', opts:['Trois quarts d’heure', 'Deux sixièmes d’heure', 'Une heure et quart'], dit:'15 minutes + 30 minutes : 45 minutes. Trois quarts d’heure.'},
  {ico:'🍕', q:`Tu manges ${fr(1, 4)} de pizza. Ton ami, ${frp(1, 2, '.')} Il reste…`, opts:[fr(1, 4), fr(2, 6), fr(3, 4)], dit:'Un quart + deux quarts : trois quarts. Il reste un quart.'});
