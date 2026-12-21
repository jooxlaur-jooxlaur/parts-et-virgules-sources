/* ═════════ DES FRACTIONS SOUS ZÉRO ═════════
   Le fil : tout ce qu'on sait des fractions marche aussi à gauche de zéro. Mais l'ordre s'inverse.
   Les erreurs visées : « −3/4 est plus grand que −1/2, car 3/4 est plus grand » ; confondre opposé et inverse ; perdre le signe. */
const relF = (v, n) => v === 0 ? '0' : (v < 0 ? '−' : '') + (Number.isInteger(v) ? String(Math.abs(v)) : fr(Math.round(Math.abs(v)*n), n));
const CFN = [
  /* 1. Le pari : un nombre à virgule négatif est aussi une fraction. */
  S => qcm(S, {ico:'🥶', q:'Il fait −1,5 °C. En fraction, c’est…', opts:[`−${fr(3, 2)}`, fr(3, 2), `−${fr(1, 5)}`],
    apres:() => { const L = axeR(S, -3, 3); L.pt(-1.5, '−3/2'); L.pt(1.5, '3/2'); },
    oui:`1,5 = ${frp(3, 2, '.')} De l’autre côté de zéro : −${frp(3, 2, '.')} Chaque fraction a son opposé, à la même distance de zéro.`}),
  /* 2. Le geste : placer une fraction négative. */
  sc([pList('x', 'Le nombre', ['−3/4', '−1/2', '−5/4', '−3/2'])], async (S, v) => { const [a, b] = v.x.slice(1).split('/').map(Number), x = -a/b; $('vif').className = 'gros';
    const A = ligneR(S, {min:-2, max:2, n:4, but:x, lire:w => relF(w, 4)});
    await essaie(S, A, {but:`Place −${fr(a, b)} sur la ligne.`, nomme:() => `Là, c’est ${relF(A.val(), 4)}.`, indice:`À gauche de zéro. Chaque petit pas vaut un quart. −${fr(a, b)} : ${a*4/b} pas vers la gauche.`});
    S.note(`−${fr(a, b)} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x) === 0 ? 0 : Math.ceil(x))}. Avec une virgule : ${rel(x)}.`); await S.suite(); }),
  /* 3. Comparer : le piège. */
  S => qcm(S, {q:`Le plus grand : −${fr(3, 4)} ou −${fr(1, 2)} ?`, opts:[`−${fr(1, 2)}`, `−${fr(3, 4)}`],
    apres:() => { const L = axeR(S, -2, 1); L.pt(-.75, '−3/4'); L.pt(-.5, '−1/2', true); },
    oui:`−${fr(1, 2)} est plus à droite : plus grand. Sous zéro, l’ordre s’inverse : devoir 75 centimes, c’est pire que devoir 50.`}),
  /* 4. Où va le signe ? */
  async S => { await qcm(S, {q:'(−3) ÷ 4 et 3 ÷ (−4), ça donne…', opts:['le même nombre', 'deux nombres opposés', 'deux nombres positifs'],
      apres:() => { const L = axeR(S, -2, 2); L.pt(-.75, '−3/4'); },
      oui:`Moins divisé par plus : moins. Plus divisé par moins : moins. Les deux font −${frp(3, 4, '.')} On écrit le signe devant la fraction.`});
    S.vide(); await qcm(S, {q:'(−3) ÷ (−4) =', opts:[fr(3, 4), `−${fr(3, 4)}`, `−${fr(4, 3)}`],
      apres:() => { const L = axeR(S, -2, 2); L.pt(.75, '3/4'); },
      oui:`Moins divisé par moins : plus. Les deux signes s’annulent : ${frp(3, 4, '.')}`}); },
  /* 5. Additionner : on se déplace, comme avec les entiers. */
  async S => { $('vif').className = 'gros'; const A = ligneR(S, {min:-2, max:2, n:4, but:.25, depart:-.5, lire:w => relF(w, 4)});
    await essaie(S, A, {but:`Tu es à −${frp(1, 2, '.')} Avance de ${frp(3, 4, '.')} Où arrives-tu ?`, nomme:() => `Là, c’est ${relF(A.val(), 4)}. Pars de −${fr(1, 2)} et avance de 3 petits pas.`, indice:`Un petit pas vaut un quart. De −${fr(1, 2)} à 0 : 2 pas. Il en reste 1.`});
    S.note(`−${fr(1, 2)} + ${fr(3, 4)} = −${fr(2, 4)} + ${fr(3, 4)} = ${frp(1, 4, '.')} La même coupe d’abord, comme toujours. Puis on compte : −2 + 3 = 1.`); await S.suite(); },
  /* 6. Opposé ou inverse : deux gestes différents. */
  S => qcm(S, {q:`L’opposé de ${fr(2, 3)}, c’est…`, opts:[`−${fr(2, 3)}`, fr(3, 2), `−${fr(3, 2)}`],
    apres:() => { const L = axeR(S, -2, 2); L.pt(-2/3, '−2/3'); L.pt(2/3, '2/3'); L.pt(1.5, '3/2', true); },
    oui:`L’opposé change le signe : −${frp(2, 3, '.')} L’inverse, c’est autre chose : il retourne la fraction, ${frp(3, 2, '.')}`}),
  /* 7. Multiplier : le signe d'abord, le calcul ensuite. */
  S => qcm(S, {q:`−${fr(1, 2)} × ${fr(3, 4)} =`, opts:[`−${fr(3, 8)}`, fr(3, 8), `−${fr(4, 6)}`],
    apres:() => { S.svg.append(tx(170, 92, 'Le signe :  −  ×  +  =  −', 'etiq', 21), tx(52, 178, '−', 'etiq', 30), fsvg(92, 160, '1 × 3', '2 × 4', 22), tx(154, 178, '=', 'etiq', 26), tx(196, 178, '−', 'etiq', 30), fsvg(226, 160, 3, 8, 26)); },
    oui:`Le signe d’abord : moins fois plus, moins. Puis le calcul : haut fois haut, bas fois bas. Résultat : −${frp(3, 8, '.')}`}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🌡️', q:'Il fait −2,5 °C. La température monte de 1,5 degré. Il fait…', opts:['−1 °C', '−4 °C', '1 °C'], apres:() => { const L = axeR(S, -4, 2); L.pt(-2.5, '−2,5'); L.pt(-1); L.saut(-2.5, -1, '+ 1,5'); }, oui:'On avance de 1,5 vers la droite : −2,5 + 1,5 = −1. Toujours sous zéro.'});
    S.vide(); await qcm(S, {ico:'💳', q:'Ton compte est à −7,50 €. Tu déposes 10 €. Il passe à…', opts:['2,50 €', '−17,50 €', '−2,50 €'], oui:'7,50 € pour revenir à zéro. Il reste 2,50 € : le compte est à 2,50 €.'}); }
];
const DFN = [
  S => { const q = pick([{q:`Le plus grand : −${fr(3, 4)} ou −${fr(1, 4)} ?`, o:[`−${fr(1, 4)}`, `−${fr(3, 4)}`]}, {q:`Le plus grand : −${fr(2, 3)} ou −${fr(1, 3)} ?`, o:[`−${fr(1, 3)}`, `−${fr(2, 3)}`]}, {q:`Le plus grand : −${fr(1, 2)} ou −${fr(3, 2)} ?`, o:[`−${fr(1, 2)}`, `−${fr(3, 2)}`]}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b] = pick([[3, 2], [1, 2], [5, 4], [1, 4]]); return uneFois(S, ligneR(S, {min:-2, max:2, n:4, but:-a/b}), `Place −${fr(a, b)} sur la ligne.`); },
  S => { const q = pick([{q:`−${fr(1, 4)} + ${fr(3, 4)} =`, o:[fr(2, 4), `−${fr(4, 4)}`, `−${fr(2, 4)}`]}, {q:`${fr(1, 2)} − ${fr(3, 2)} =`, o:['−1', '1', '−2']}, {q:`−${fr(1, 3)} − ${fr(1, 3)} =`, o:[`−${fr(2, 3)}`, '0', fr(2, 3)]}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'(−6) ÷ 8 =', o:[`−${fr(3, 4)}`, fr(3, 4), `−${fr(4, 3)}`]}, {q:`−${fr(2, 3)} × ${fr(1, 2)} =`, o:[`−${fr(1, 3)}`, fr(1, 3), `−${fr(3, 5)}`]}, {q:`(−${fr(1, 2)}) × (−${fr(1, 2)}) =`, o:[fr(1, 4), `−${fr(1, 4)}`, '−1']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`L’opposé de −${fr(3, 5)} :`, o:[fr(3, 5), `−${fr(5, 3)}`, fr(5, 3)]}, {q:`L’inverse de ${fr(2, 7)} :`, o:[fr(7, 2), `−${fr(2, 7)}`, `−${fr(7, 2)}`]}, {q:`L’opposé de ${fr(5, 2)} :`, o:[`−${fr(5, 2)}`, fr(2, 5), `−${fr(2, 5)}`]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'fracneg', t:'Des fractions sous zéro', d:`−3/4 · comparer · opposé ou inverse`, scenes:CFN, defi:DFN, seuil:4,
  sait:[`Chaque fraction a son opposé : ${fr(3, 4)} et −${fr(3, 4)}, à la même distance de zéro.`, `Sous zéro, l’ordre s’inverse : −${fr(1, 2)} est plus grand que −${fr(3, 4)}.`, 'Un seul signe moins, en haut ou en bas : la fraction est négative. Deux : elle est positive.', 'Additionner : la même coupe d’abord, puis on se déplace sur la ligne.', 'L’opposé change le signe. L’inverse retourne la fraction.'],
  vie:'Dans ta vie : −2,5 °C, un compte à −7,50 €, une plongée à −1,5 m.'});
VIE.push({ico:'🤿', q:'Tu plonges à −1,5 m. Puis tu descends encore d’un demi-mètre. Tu es à…', opts:['−2 m', '−1 m', '2 m'], dit:'Descendre : reculer. −1,5 − 0,5 = −2.'},
  {ico:'🥶', q:'Le plus froid : −0,5 °C ou −0,75 °C ?', opts:['−0,75 °C', '−0,5 °C'], dit:'−0,75 est plus loin sous zéro : plus froid.'});
