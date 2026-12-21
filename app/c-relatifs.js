/* ═════════ EN DESSOUS DE ZÉRO : LES NOMBRES NÉGATIFS ═════════
   Le fil : la ligne continue à gauche de zéro. Additionner, c'est se déplacer. Plus à droite : plus grand.
   L'erreur visée : « −5 est plus grand que −2, parce que 5 est plus grand que 2 ». */
const rel = x => (x < 0 ? '−' : '') + String(Math.abs(x)).replace('.', ',');
/* la ligne avec des négatifs, déjà dessinée : des points, des sauts */
function axeR(S, min, max, o){ o = o || {}; const X0 = 30, W = 280, y = o.y || 180, px = v => X0 + W*(v - min)/(max - min), g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'}));
  for(let v = min; v <= max; v++) g.append(s('line', {x1:px(v), y1:y - (v ? 9 : 15), x2:px(v), y2:y + (v ? 9 : 15), class:'tmaj'}), tx(px(v), y + 34, rel(v), 'etiq' + (v ? '' : ' fb'), max - min > 12 ? 12.5 : 14));
  S.svg.append(g);
  return {px, pt(v, lab, haut){ g.append(s('path', {d:`M${px(v)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(v), y - 40 - (haut ? 26 : 0), lab === undefined ? rel(v) : lab, 'etiq', 19)); },
    saut(a, b, lab){ const x1 = px(a), x2 = px(b), hh = Math.min(64, 26 + Math.abs(x2 - x1)*.3), d = x2 > x1 ? 1 : -1; g.append(s('path', {d:`M${x1},${y - 62} Q${(x1 + x2)/2},${y - 62 - 2*hh} ${x2 - 3*d},${y - 64}`, class:'saut'}), s('path', {d:`M${x2},${y - 60} l${-11*d},-3 l${7*d},-9Z`, class:'marque'}), tx((x1 + x2)/2, y - 72 - hh, lab, 'etiq fh', 19)); }}; }
/* la même ligne, avec une flèche à glisser. o = {min, max, n (traits par unité), but, depart, lire} */
function ligneR(S, o){ const n = o.n || 1, T = (o.max - o.min)*n;
  const A = ligne(S, {max:o.max - o.min, n, but:Math.round((o.but - o.min)*n), etiq:i => i % n ? '' : rel(i/n + o.min), lire:o.lire ? i => o.lire(i/n + o.min) : null});
  S.svg.append(s('line', {x1:30 + 280*(-o.min)/(o.max - o.min), y1:143, x2:30 + 280*(-o.min)/(o.max - o.min), y2:177, class:'zero'}));
  A.pose(Math.round(((o.depart || 0) - o.min)*n)); A.val = () => A.i()/n + o.min; A.hasard = () => A.pose(Math.floor(Math.random()*(T + 1))); return A; }
const CRE = [
  /* 1. Le pari : la température passe sous zéro. */
  sc([p('t', 'Température de départ', 1, 4, 2), p('d', 'Elle baisse de', 5, 8, 5)], (S, v) => { const {t, d} = v;
    return qcm(S, {ico:'🌡️', q:`Il fait ${t} °C. La nuit, la température baisse de ${d} degrés. Il fait…`, opts:[`${rel(t - d)} °C`, `${d - t} °C`, '0 °C'],
      apres:() => { const L = axeR(S, -8, 5); L.pt(t); L.pt(t - d); L.saut(t, t - d, '− ' + d); },
      oui:`On passe zéro et on continue : −1, −2, −3… Il fait ${rel(t - d)} °C. Ce sont les nombres négatifs.`}); },
    v => { if(v.d <= v.t) v.d = v.t + 1; }),
  /* 2. Le geste : placer un nombre négatif. */
  sc([p('x', 'Le nombre', -6, -1, -4, {aff:rel})], async (S, v) => { const x = v.x; $('vif').className = 'gros'; const A = ligneR(S, {min:-6, max:6, but:x, lire:rel});
    await essaie(S, A, {but:`Place ${rel(x)} sur la ligne.`, nomme:() => `Là, c’est ${rel(A.val())}.`, indice:`Les nombres négatifs sont à gauche de zéro. ${rel(x)} : ${-x} pas vers la gauche.`});
    S.note(`${rel(x)} est à ${-x} pas de zéro, à gauche. ${-x} est à ${-x} pas de zéro, à droite. On dit : ${rel(x)} et ${-x} sont opposés.`); await S.suite(); }),
  /* 3. Comparer : le piège. */
  async S => { const dessin = () => { const L = axeR(S, -6, 6); L.pt(-5); L.pt(-2); };
    await qcm(S, {ico:'🥶', q:'Le plus froid : −5 °C ou −2 °C ?', opts:['−5 °C', '−2 °C'], bon:'−5 °C', apres:dessin, oui:'−5 °C : 5 degrés sous zéro. C’est plus froid que 2 degrés sous zéro.'});
    S.vide(); await qcm(S, {q:'Et le plus grand nombre : −5 ou −2 ?', opts:['−5', '−2'], bon:'−2', apres:dessin, oui:'Plus à droite sur la ligne : plus grand. −2 est plus grand que −5. Même si 5 est plus grand que 2.'}); },
  /* 4. L'opposé (et pas l'inverse). */
  S => qcm(S, {q:'L’opposé de 4, c’est…', opts:['−4', fr(1, 4), '0'], apres:() => { const L = axeR(S, -6, 6); L.pt(-4); L.pt(4); },
    oui:`L’opposé : à la même distance de zéro, de l’autre côté. À ne pas confondre avec l’inverse de 4, qui est ${frp(1, 4, '.')}`}),
  /* 5. Additionner, c'est avancer. */
  sc([p('a', 'Départ', -5, -1, -3, {aff:rel}), p('b', 'On avance de', 2, 8, 5)], async (S, v) => { const {a, b} = v; $('vif').className = 'gros'; const A = ligneR(S, {min:-6, max:6, but:a + b, depart:a, lire:rel});
    await essaie(S, A, {but:`Tu es à ${rel(a)}. Avance de ${b}. Où arrives-tu ?`, nomme:() => `Là, c’est ${rel(A.val())}. Pars de ${rel(a)}, et avance de ${b} pas vers la droite.`, indice:`De ${rel(a)} à 0 : ${-a} pas. Il en reste ${b + a >= 0 ? b + a : 0}.`});
    S.note(`${rel(a)} + ${b} = ${rel(a + b)}. Additionner un nombre positif : avancer vers la droite.`); await S.suite(); },
    v => { if(v.a + v.b > 6) v.b = 6 - v.a; }),
  /* 6. Ajouter un négatif, c'est reculer. */
  S => qcm(S, {ico:'💶', q:'Tu as 2 €. Tu dois 6 € à ton frère. Quand tu l’auras payé, il te restera…', opts:['−4 €', '4 €', '8 €'],
    apres:() => { const L = axeR(S, -6, 6); L.pt(2); L.pt(-4); L.saut(2, -4, '− 6'); },
    oui:'2 + (−6) = −4. Ajouter une dette, c’est reculer. Il te manque encore 4 €.'}),
  /* 7. Soustraire un négatif, c'est avancer. */
  S => qcm(S, {ico:'💳', q:'Ton compte est à −3 €. On t’efface une dette de 5 €. Ton compte passe à…', opts:['2 €', '−8 €', '−2 €'],
    apres:() => { const L = axeR(S, -6, 6); L.pt(-3); L.pt(2); L.saut(-3, 2, '+ 5'); },
    oui:'Enlever une dette, c’est gagner. −3 − (−5) = −3 + 5 = 2. Soustraire un nombre : ajouter son opposé.'}),
  /* 8. Les négatifs ont aussi des virgules et des fractions. */
  sc([pList('x', 'Le nombre', ['−1,5', '−2,5', '−0,5'])], async (S, v) => { const x = -parseFloat(v.x.slice(1).replace(',', '.')); $('vif').className = 'gros'; const A = ligneR(S, {min:-3, max:3, n:2, but:x, lire:rel});
    await essaie(S, A, {but:`Place ${v.x} sur la ligne.`, nomme:() => `Là, c’est ${rel(A.val())}.`, indice:`${v.x} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x))}, juste au milieu.`});
    S.note(`${v.x} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x))}. Les fractions aussi ont un opposé : l’opposé de ${fr(1, 2)}, c’est −${fr(1, 2)} = −0,5.`); await S.suite(); }),
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'🛗', q:'Tu es au parking, étage −2. Tu montes de 5 étages. Tu arrives à l’étage…', opts:['3', '7', '−7'], oui:'−2 + 5 = 3. Deux étages pour revenir à zéro, puis encore 3.'});
    S.vide(); await qcm(S, {ico:'🌡️', q:'Le matin : −4 °C. L’après-midi : 6 °C. La température a monté de…', opts:['10 degrés', '2 degrés', '−10 degrés'], apres:() => { const L = axeR(S, -6, 6); L.pt(-4); L.pt(6); L.saut(-4, 6, '+ 10'); }, oui:'De −4 à 0 : 4 degrés. De 0 à 6 : 6 degrés. En tout : 10 degrés.'}); }
];
const DRE = [
  S => { const [t, d] = pick([[3, 7], [1, 4], [2, 8], [4, 5]]); return qcm(S, {q:`Il fait ${t} °C. La température baisse de ${d} degrés. Il fait…`, opts:[`${rel(t - d)} °C`, `${d - t} °C`, `${t + d} °C`]}); },
  S => { const x = pick([-5, -3, -2, -4]); return uneFois(S, ligneR(S, {min:-6, max:6, but:x}), `Place ${rel(x)} sur la ligne.`); },
  S => { const [a, b] = shuffle(pick([[-7, -3], [-1, -6], [-4, 2], [-8, -5]])); return qcm(S, {q:`Le plus grand nombre : ${rel(a)} ou ${rel(b)} ?`, opts:[rel(a), rel(b)], bon:rel(Math.max(a, b))}); },
  S => { const q = pick([{q:'−3 + 5 =', o:['2', '−8', '8']}, {q:'4 + (−7) =', o:['−3', '3', '11']}, {q:'−2 + (−4) =', o:['−6', '6', '2']}, {q:'−6 + 2 =', o:['−4', '4', '−8']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'3 − 8 =', o:['−5', '5', '11']}, {q:'−2 − (−6) =', o:['4', '−8', '−4']}, {q:'L’opposé de −7, c’est…', o:['7', fr(1, 7), '−7']}, {q:'Étage −3. Tu montes de 4 étages. Tu arrives à l’étage…', o:['1', '7', '−7']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'relatifs', t:'En dessous de zéro', d:'−3 °C · les nombres négatifs', scenes:CRE, defi:DRE, seuil:4,
  sait:['À gauche de zéro : les nombres négatifs. −1, −2, −3…', 'Plus à droite sur la ligne : plus grand. −2 est plus grand que −5.', '4 et −4 sont opposés : à la même distance de zéro.', 'Additionner, c’est se déplacer. Ajouter un négatif : reculer.', 'Soustraire un nombre, c’est ajouter son opposé.'],
  vie:'Dans ta vie : la température en hiver, un compte dans le rouge, les étages du parking.'});
VIE.push({ico:'🌡️', q:'Il fait 3 °C. La température baisse de 8 degrés. Il fait…', opts:['−5 °C', '5 °C', '11 °C'], dit:'3 − 8 : on passe sous zéro. −5 °C.'},
  {ico:'💳', q:'Ton compte est à 20 €. Tu paies 35 €. Ton compte passe à…', opts:['−15 €', '15 €', '55 €'], dit:'20 − 35 = −15. Tu dois 15 € à la banque.'});
