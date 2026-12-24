/* ═════════ FOIS 10, DIVISÉ PAR 10 — refait d'après l'audit élève (A08-01 à A08-45) ═════════
   Le fil : 10 petits s'échangent contre 1 plus gros (pièces), donc une colonne à gauche vaut 10 fois plus, donc × 10 fait glisser chaque chiffre d'une colonne.
   L'erreur visée : « × 10, j'écris un zéro au bout » (4,35 × 10 = 4,350). Le repère de sens : × rend plus grand (vers la gauche), ÷ rend plus petit (vers la droite).
   Les outils de ce chapitre portent le préfixe c08_. */
if(typeof document !== 'undefined' && !document.getElementById('c08css')) document.head.append(h('style', {id:'c08css'},
  '.c08fant{font-family:var(--corps);font-weight:600;fill:var(--doux);opacity:.8;text-anchor:middle;font-variant-numeric:tabular-nums}' +
  '.c08sep{stroke:var(--trait2);stroke-width:1.2;stroke-dasharray:4 4}' +
  '.c08arc{fill:none;stroke:var(--accent);stroke-width:2.2;stroke-linecap:round}.c08pointe{fill:var(--accent)}' +
  '.c08arct{font-family:var(--corps);font-weight:700;fill:var(--accent);text-anchor:middle;paint-order:stroke;stroke:var(--carte);stroke-width:4px;stroke-linejoin:round}' +
  '.c08billet rect{fill:#DCE6F5;stroke:#5F77A8;stroke-width:2.5}' +
  '.c08zone{fill:transparent}.touche .c08rang,.touche .c08don{cursor:pointer}.c08don.pris{opacity:.16}' +
  '.c08boite{fill:var(--carte);stroke:var(--accent);stroke-width:2.5}' +
  '.c08bois{fill:#C98B3C;stroke:#7A4A2A;stroke-width:2}.c08surbois{font-family:var(--corps);font-weight:700;fill:#fff;text-anchor:middle}' +
  '.c08plein{fill:var(--prisdoux)}.c08vide{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}.c08case{cursor:pointer}' +
  '.c08clav{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;width:100%}' +
  '.c08clav button{min-height:42px;border-radius:12px;border:1.5px solid var(--trait2);background:var(--carte);font-size:22px;font-weight:700;color:var(--encre);box-shadow:var(--ombre);padding:0}' +
  '.c08clav button:disabled{opacity:.4;box-shadow:none}' +
  '.c08clav button.aide{grid-column:1/-1;min-height:38px;font-size:15.5px;font-weight:600;color:var(--accent)}' +
  '.c08clav .recol{grid-column:1/-1;gap:12px}' +
  '.c08clav .recol button{min-height:46px;min-width:120px;padding:0 12px;font-size:18px;font-weight:600;color:var(--accent)}'));
lexAjoute('dizaine', 'dizaines?', 'Une dizaine', 'Un paquet de 10 choses entières. À ne pas mélanger avec un dixième, une petite part.');
lexAjoute('centaine', 'centaines?', 'Une centaine', '10 dizaines, c’est 100. À ne pas mélanger avec un centième, une toute petite part.');
lexAjoute('centimetre', 'centimètres?', 'Un centimètre', 'Le mètre coupé en 100 parts égales : une part, c’est 1 centimètre. On écrit cm. C’est à peu près la largeur d’un doigt.');
const c08_NOMS = {3:'milliers', 2:'centaines', 1:'dizaines', 0:'unités', '-1':'dixièmes', '-2':'centièmes', '-3':'millièmes'};
const c08_esp = t => milliers(t).replace(/ /g, '\u00a0');                                     // « 1 000 » qui ne se coupe pas en fin de ligne
const c08_val = e => e >= 0 ? c08_esp(10**e) : '0,' + '0'.repeat(-e - 1) + '1';
const c08_num = t => parseFloat(String(t).replace(/[\s\u00a0]/g, '').replace(',', '.'));
const c08_fois = (n, k) => c08_esp(String(+(c08_num(n)*10**k).toFixed(6)).replace('.', ','));  // « 4,35 », 1 → « 43,5 »
const c08_op = k => (k > 0 ? '×' : '÷') + '\u00a0' + c08_esp(10**Math.abs(k));
/* les têtes de colonnes : le nombre ET le mot (10 · dizaines, 0,1 · dixièmes). Colonnes étroites : les mots sur deux étages. */
function c08_tetes(g, X0, W, G, NC, yN){ const serre = W < 50;
  for(let i = 0; i < NC; i++){ const e = G - 1 - i, x = X0 + i*W + W/2, cls = 'etiq' + (e >= 0 ? '' : ' ' + (['fh', 'fc', 'fm'][-e - 1] || 'doux'));
    g.append(tx(x, yN, c08_val(e), cls, W < 48 ? 12.5 : 14.5), tx(x, yN + (serre && i % 2 ? 26 : 14), c08_NOMS[e] || '', cls, serre ? 10.5 : Math.min(11.5, W/5.4))); }
  return yN + (serre ? 33 : 21); }
/* une flèche courbe d'une colonne à sa voisine, avec son étiquette (« × 10 ») */
function c08_fleche(x1, x2, y, txt){ const xm = (x1 + x2)/2, ux = x2 - xm, n = Math.hypot(ux, 22), a = ux/n, b = 22/n, bx = x2 - 8*a, by = y - 8*b;
  const out = [s('path', {d:`M${x1},${y} Q${xm},${y - 22} ${x2},${y}`, class:'c08arc'}), s('path', {d:`M${x2},${y} L${bx - 4*b},${by + 4*a} L${bx + 4*b},${by - 4*a}Z`, class:'c08pointe'})];
  if(txt) out.push(tx(xm, y - 14, txt, 'c08arct', 10.5)); return out; }
function c08_billet(x, y, v, k){ k = k || 1; return s('g', {class:'c08billet', transform:`translate(${x},${y})`}, s('rect', {x:-23*k, y:-14*k, width:46*k, height:28*k, rx:4*k}), tx(0, 4.5*k, v + ' €', 'ptx', (v >= 100 ? 11.5 : 13)*k)); }

/* LE TABLEAU À GLISSADES de ce chapitre.
   o = {n:'1,35', but (glissades vers la gauche ; négatif = vers la droite), g et dc (colonnes avant / après la virgule),
        zeros:'eleve' (c'est lui qui écrit les zéros, en touchant les cases vides), mots (avant la page de la division : pas encore le signe ÷),
        stat (dessin seul), k0, muet (défi), on(k), et pour l'aide du clavier : dy, parent, ctl, sansVif, sansAt, sansDrag, legende:false}
   Ce qu'il montre de plus que l'ancien : le nom des colonnes en mots, le nombre de départ resté en petit au-dessus, une flèche « × 10 » par glissade,
   et des boutons qui ne disent que le côté (à gauche / à droite) : choisir le sens, c'est le travail de l'élève. */
function c08_glisse(S, o){ const G = o.g || 2, Dc = o.dc || 3, NC = G + Dc, W = Math.min(62, 308/NC), X0 = (340 - NC*W)/2, [ent, decs = ''] = o.n.split(','), c0 = Array(NC).fill('');
  ent.split('').forEach((c, i) => { c0[G - ent.length + i] = c; }); decs.split('').forEach((c, i) => { c0[G + i] = c; });
  const a = c0.findIndex(c => c && c !== '0'), b = NC - 1 - c0.slice().reverse().findIndex(c => c !== ''), sig = c0.slice(a, b + 1), L = sig.length;      // les chiffres qui glissent (les zéros du milieu et du bout en font partie)
  const kmin = b - (NC - 1), kmax = a, but = o.but, eleve = o.zeros === 'eleve', cx = i => X0 + i*W + W/2, fz = Math.min(40, W*.82), yN = 44, dy = o.dy || 0;
  const g = s('g', {class:'glisse', transform:`translate(0,${dy})`}), arcs = s('g'), zs = s('g'), yT = c08_tetes(g, X0, W, G, NC, yN), yM = yT + 26, yB = yM + 60, yc = yM + 30 + fz*.36;
  let k = Math.max(kmin, Math.min(kmax, o.k0 || 0)), libre = !o.stat, montre = false, nr = 0;
  /* les colonnes vides où il faut un zéro pour garder la place : entre les chiffres et la virgule */
  const besoin = kk => { const f = a - kk, l = f + L - 1, z = []; for(let i = l + 1; i <= G - 1; i++) z.push(i); for(let i = G - 1; i < f; i++) z.push(i); return z; };
  let Z = new Set(besoin(k));
  for(let i = 0; i < NC; i++) g.insertBefore(s('rect', {x:X0 + i*W, y:yT, width:W, height:yB - yT, class:'gcol' + (i >= G ? ' dec' : '')}), g.firstChild);
  g.append(s('line', {x1:X0, y1:yM, x2:X0 + NC*W, y2:yM, class:'c08sep'}));
  c0.forEach((c, i) => { if(c !== '' && i >= Math.min(a, G - 1)) g.append(tx(cx(i), yT + 20, c, 'c08fant', 18)); });                                       // le nombre de départ, en petit
  const ch = sig.map(d => { const t = s('text', {x:0, y:yc, class:'gch', style:`font-size:${fz}px;transition:transform .6s cubic-bezier(.3,1.1,.5,1)`}); t.textContent = d; return t; });
  const xv = X0 + G*W; g.append(arcs, zs, ...ch, s('line', {x1:xv, y1:yT - 16, x2:xv, y2:yB + 12, class:'gvirg'}), tx(Math.max(96, Math.min(244, xv)), yB + 28, 'la virgule ne bouge pas', 'etiq doux', 13.5));
  if(o.legende) g.append(tx(170, yB + 46, o.legende === true ? 'en petit, en gris : le nombre de départ' : o.legende, 'etiq doux', 12.5));
  (o.parent || S.svg).append(g); if(!o.parent) cadre(S, 0, yB + (o.legende ? 56 : 38) + (o.bas || 0));
  const cases = () => { const c = Array(NC).fill(''), f = a - k; sig.forEach((d, j) => { c[f + j] = d; }); return c; };
  const manque = () => besoin(k).filter(i => !Z.has(i)), trop = () => { const c = cases(), B = besoin(k); return [...Z].filter(i => !c[i] && !B.includes(i)); };
  const complet = () => !eleve || (!manque().length && !trop().length);
  const lit = () => { const c = cases(); besoin(k).forEach(i => { c[i] = '0'; }); const e = c.slice(0, G).join('').replace(/^0+(?=\d)/, '') || '0', d = c.slice(G).join(''); return c08_esp(d ? e + ',' + d : e); };
  const bg = h('button', {'aria-label':'Faire glisser les chiffres d’une colonne vers la gauche'}, '← à gauche'), bd = h('button', {'aria-label':'Faire glisser les chiffres d’une colonne vers la droite'}, 'à droite →');
  const maj = () => { const c = cases(); if(k === (o.k0 || 0) && !eleve) Z = new Set(besoin(k)); c.forEach((d, i) => { if(d) Z.delete(i); });
    ch.forEach((t, j) => { t.style.transform = `translateX(${cx(a - k + j)}px)`; });
    zs.textContent = ''; (eleve ? [...Z] : besoin(k)).forEach(i => { const t = tx(cx(i), yc, '0', 'gch gz'); t.style.fontSize = fz + 'px'; if(eleve) t.style.opacity = .85; zs.append(t); });
    arcs.textContent = ''; const sg2 = Math.sign(k); for(let j = 1; j <= Math.abs(k); j++) arcs.append(...c08_fleche(cx(a - sg2*(j - 1)), cx(a - sg2*j), yN - 13, k > 0 ? '× 10' : o.mots ? '' : '÷ 10'));
    if(!o.sansVif && !o.muet && !o.stat){ const n = c08_esp(o.n); S.vif(!k ? n : !complet() ? `${n} ${c08_op(k)} = …` : k < 0 && o.mots ? `${c08_esp(10**-k)} fois moins : ${lit()}` : `${n} ${c08_op(k)} = ${lit()}`); }
    bg.disabled = !libre || k >= kmax; bd.disabled = !libre || k <= kmin; if(o.on) o.on(k); };
  bg.onclick = () => { if(libre && k < kmax){ k++; maj(); } }; bd.onclick = () => { if(libre && k > kmin){ k--; maj(); } };
  if(!o.stat){ const box = o.ctl || h('div', {class:'recol'}); box.append(bg, bd); if(!o.ctl){ $('outils').append(box); if(!o.muet && !o.sansVif) $('vif').className = 'gros'; } }
  /* au doigt : tirer les chiffres (une colonne de large = une glissade) ; toucher une case vide pour y écrire ou enlever un zéro */
  if(!o.stat && !o.sansDrag){ const sv = S.svg; let x0 = null, k0 = 0, bouge = false; sv.classList.add('drag');
    const pt = e => { const q = sv.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; return q.matrixTransform(sv.getScreenCTM().inverse()); };
    sv.onpointerdown = e => { if(!libre) return; x0 = pt(e).x; k0 = k; bouge = false; try { sv.setPointerCapture(e.pointerId); } catch(_){} };
    sv.onpointermove = e => { if(x0 === null || !libre) return; const d = x0 - pt(e).x; if(Math.abs(d) > 7) bouge = true; const v = Math.max(kmin, Math.min(kmax, k0 + Math.round(d/W))); if(v !== k){ k = v; maj(); } };
    sv.onpointerup = e => { if(x0 !== null && !bouge && eleve && libre){ const q = pt(e), i = Math.floor((q.x - X0)/W), yy = q.y - dy; if(i >= 0 && i < NC && yy > yM && yy < yB && !cases()[i]){ Z.has(i) ? Z.delete(i) : Z.add(i); maj(); } } x0 = null; };
    sv.onpointercancel = () => { x0 = null; }; }
  const A = {k:() => k, lit, complet, besoin, yB,
    /* ce qui cloche avec les zéros, dit avec le nom de la colonne */
    zeros(){ const m = manque(), t = trop(), f = a - k;
      if(m.length) return `Bien glissé. Mais la colonne des ${c08_NOMS[G - 1 - m[0]]} est vide. Touche-la : tu y écris un zéro. Il garde la place.`;
      if(t.length) return t[0] < f ? 'Un zéro tout devant ne sert à rien : on ne l’écrit pas. Touche-le pour l’enlever.' : 'Un zéro au bout, après la virgule, ne change rien : on ne l’écrit pas. Touche-le pour l’enlever.';
      return ''; },
    pose(v, z){ k = Math.max(kmin, Math.min(kmax, v)); if(z) Z = new Set(z); maj(); },
    ok:() => k === but && complet(), manque:() => manque().length,
    gagne(){ montre = true; A.pose(but, besoin(but)); },
    /* pour les robots : d'abord le mauvais sens, puis « bien glissé mais zéros oubliés » (ou une glissade de moins). Après « Montre-moi » : retour au départ. */
    rate(){ if(montre){ montre = false; A.pose(0, besoin(0)); return; } nr++;
      const autre = [-but, -Math.sign(but), but + 1, but - 1].find(v => v >= kmin && v <= kmax && v !== but);
      if(nr % 2 === 0 && eleve && besoin(but).length) A.pose(but, []);
      else if(nr % 2 === 0 && Math.abs(but) > 1) A.pose(but - Math.sign(but), besoin(but - Math.sign(but)));
      else A.pose(autre, eleve ? [] : null); },
    hasard(){ A.pose(kmin + Math.floor(Math.random()*(kmax - kmin + 1))); }, fige(){ libre = false; maj(); }};
  maj(); if(!o.sansAt && !o.stat) S.at = A; return A; }
/* le geste complet, avec des aides qui partent toujours de ce que l'élève a sous les yeux */
async function c08_glisser(S, o, phrase){ const A = c08_glisse(S, o), {n, but} = o, F = c08_esp(10**Math.abs(but)), gd = but > 0 ? 'grand' : 'petit', cote = d => d > 0 ? 'gauche' : 'droite';
  await essaie(S, A, {but:phrase,
    nomme:() => { const k = A.k();
      if(k === 0) return `Là, c’est ${n} : le nombre de départ. Il doit devenir ${F} fois plus ${gd}.`;
      if((but > 0) !== (k > 0)) return `Là, c’est ${A.lit()} : plus ${k > 0 ? 'grand' : 'petit'} que ${n}. Il faut plus ${gd}. Glisse dans l’autre sens.`;
      if(k !== but) return `Là, c’est ${A.lit()} : ${c08_esp(10**Math.abs(k))} fois plus ${gd}. ` + (o.geste ? 'Fais encore ÷ 10.' : `Je veux ${F} fois plus ${gd} que ${n}.`);
      return A.zeros(); },
    /* jamais « 2 glissades » pour × 10 : s'il est parti du mauvais côté, les chiffres reviennent d'abord au départ */
    indice:() => { const k = A.k(), d = but - k, regle = `${o.geste || c08_op(but)} : ${plu(Math.abs(but), 'glissade')} vers la ${cote(but)}.`; if(!d) return A.zeros();
      if(k*but > 0) return Math.abs(k) < Math.abs(but) ? `Là, c’est ${A.lit()}. Encore ${plu(Math.abs(d), 'glissade')} vers la ${cote(d)}.` : `Là, c’est ${A.lit()}. C’est ${plu(Math.abs(d), 'glissade')} de trop. ${regle}`;
      if(k === 0) return regle; const l = A.lit(); A.pose(0, A.besoin(0)); return `${l}, c’est trop ${gd === 'grand' ? 'petit' : 'grand'}. Les chiffres sont revenus au départ. ${regle}`; },
    montre:`${plu(Math.abs(but), 'glissade')} vers la ${cote(but)} : ${F} fois plus ${gd}.` + (o.zeros === 'eleve' && A.besoin(but).length ? ' Et un zéro dans chaque colonne vide entre les chiffres et la virgule.' : '')});
  return A; }

/* un pari qui n'est pas jugé tout de suite : l'élève parie, PUIS il fait le geste qui donne la réponse, PUIS on revient sur son pari */
async function c08_pari(S, q, opts, bon){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = bon; lie.pari = true; lie.sale();
  const r = await new Promise(res => { opts.forEach(o => { const b = h('button', {html:nb(o)}); b.dataset.v = o; b.onclick = () => res(o); $('ans').append(b); }); if(opts.some(x => x.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; lie.pari = false; lie.sale(); $('ans').textContent = ''; $('ans').className = ''; return r; }

/* LE PONT de ce chapitre, « Refais-le ici ». Le nombre de départ est posé dans ses colonnes ; l'élève écrit la ligne du dessous, chiffre par chiffre (toucher une case, puis un chiffre).
   À l'erreur : chaque case reçoit ✓ ou « ? ». Quand l'appli montre le geste, ce qu'il avait écrit reste à côté. T = {n, k, regle:{q, opts, non}, puis:[n, k, autres…], non, fin} */
function c08_lignes(S, n, k){ const sv = S.svg, NC = 4, G = 2, W = 62, X0 = 80, cx = i => X0 + i*W + W/2, g = s('g', {class:'glisse'}), arcs = s('g'), yT = c08_tetes(g, X0, W, G, NC, 44), y2 = yT + 54, xv = X0 + G*W; sv.classList.add('touche', 'stable');
  const pose = t => { const [e, d = ''] = t.split(','), c = Array(NC).fill(''); e.split('').forEach((x, i) => { c[G - e.length + i] = x; }); d.split('').forEach((x, i) => { c[G + i] = x; }); return c; };
  const dep = pose(n), bon = pose(c08_fois(n, k)), f = c => c.findIndex(x => x && x !== '0'), box = h('div', {class:'c08clav'}), marq = s('g'), vieille = s('g'), R = [], T = [], B = [];
  let V = Array(NC).fill(''), sel = -1, libre = true, montre = false, nr = 0;
  g.append(tx(38, yT + 28, 'départ', 'etiq doux', 14), tx(38, y2 + 34, 'à toi', 'etiq', 15));
  for(let i = 0; i < NC; i++){ g.append(s('rect', {x:X0 + i*W, y:yT, width:W, height:42, class:'gcol' + (i >= G ? ' dec' : '')}), tx(cx(i), yT + 30, dep[i], 'c08fant', 26));
    const r = s('rect', {x:X0 + i*W + 3, y:y2, width:W - 6, height:50, rx:9, class:'c08vide'}), t = tx(cx(i), y2 + 37, '', 'etiq', 33), c = s('g', {class:'c08case', role:'button', 'aria-label':'La case des ' + c08_NOMS[G - 1 - i]}, r, t); R.push(r); T.push(t);
    c.addEventListener('click', () => { if(libre){ sel = i; maj(); } }); g.append(c); }
  g.append(arcs, marq, vieille, s('line', {x1:xv, y1:yT - 16, x2:xv, y2:y2 + 58, class:'gvirg'})); sv.append(g); cadre(S, 0, y2 + 84);
  const maj = () => { V.forEach((v, i) => { T[i].textContent = v; R[i].setAttribute('class', libre && i === sel ? 'c08boite' : 'c08vide'); }); B.forEach(b => { b.disabled = !libre || sel < 0; }); };
  const met = c => { if(!libre || sel < 0) return; marq.textContent = ''; V[sel] = c; if(c !== '' && sel < NC - 1) sel++; maj(); };
  '1234567890'.split('').forEach(c => { const b = h('button', {'aria-label':c}, c); b.onclick = () => met(c); B.push(b); box.append(b); }); const ef = h('button', {'aria-label':'Vider la case'}, '⌫'); ef.onclick = () => met(''); B.push(ef); box.append(ef); $('outils').append(box);
  const juste = i => V[i] === bon[i], ecrit = () => { const e = V.slice(0, G).join(''), d = V.slice(G).join(''); return e || d ? (e || '0') + (d ? ',' + d : '') : ''; };
  const A = {ok:() => bon.every((_, i) => juste(i)),
    /* ce qui cloche, colonne par colonne, puis avec le nombre qu'il a écrit */
    dit(){ marq.textContent = ''; if(!V.join('')) return 'Tes cases sont vides. Touche une case, puis un chiffre.';
      const faux = V.map((_, i) => i).filter(i => !juste(i)), rev = ' Commence au « ? ».';
      V.forEach((v, i) => { if(!juste(i)){ if(i === faux[0]) marq.append(tx(cx(i), y2 + 74, '?', 'etiq', 20)); } else if(v) marq.append(tx(cx(i), y2 + 74, '✓', 'etiq overd ok', 18)); });
      if(faux.every(i => bon[i] === '0' && V[i] === '')) return `La colonne des ${c08_NOMS[G - 1 - faux[0]]} est vide. Écris un zéro : il garde la place.`;
      if(faux.every(i => bon[i] === '' && V[i] === '0')) return faux[0] < G ? 'Un zéro tout devant ne sert à rien. Vide cette case avec ⌫.' : 'Après la virgule, un zéro au bout ne change rien : on ne l’écrit pas. Vide cette case avec ⌫.';
      const a = V.findIndex(x => x), b = NC - 1 - V.slice().reverse().findIndex(x => x); if(V.slice(a, b + 1).includes('')) return 'Il reste une case vide au milieu de ton nombre.' + rev;
      return c08_faute(ecrit(), {n, k}) + rev; },
    guide(){ const v = A.dit(); if(!V.join('') || v.startsWith('Un zéro') || v.startsWith('La colonne')) return v; const i = f(dep), d = dep[i], cote = k > 0 ? 'gauche' : 'droite';
      return `Pars du ${d}. Il est dans les ${c08_NOMS[G - 1 - i]}. ${plu(Math.abs(k), 'glissade')} vers la ${cote} : écris-le dans les ${c08_NOMS[G - 1 - i + k]}. Puis les autres, dans le même ordre.`; },
    gagne(){ if(V.join('') && !A.ok()){ cadre(S, 0, y2 + 108); vieille.textContent = ''; vieille.append(tx(38, y2 + 94, 'toi, avant', 'etiq doux', 12)); V.forEach((v, i) => vieille.append(tx(cx(i), y2 + 95, v, 'c08fant', 19))); } montre = true; marq.textContent = ''; V = bon.slice(); maj(); },
    rate(){ marq.textContent = ''; if(montre){ montre = false; vieille.textContent = ''; cadre(S, 0, y2 + 84); V = Array(NC).fill(''); sel = -1; maj(); return; } const F = [dep, pose(c08_fois(n, k > 0 ? 2 : -1)).slice(0, NC)]; V = F[nr++ % 2].slice(); maj(); },
    hasard(){ A.rate(); }, fige(){ libre = false; marq.textContent = ''; vieille.textContent = ''; cadre(S, 0, y2 + 72); const i = f(dep), sg2 = Math.sign(k); for(let j = 0; j < Math.abs(k); j++) arcs.append(...c08_fleche(cx(i - sg2*j), cx(i - sg2*(j + 1)), 31, k > 0 ? '× 10' : '÷ 10')); maj(); }};
  S.at = A; maj(); return A; }
function c08_pont(L){ const f = async S => { for(let t = 0; t < L.length; t++){ const T = L[t], op = c08_op(T.k), [m, ...faux] = T.puis, res = c08_fois(T.n, T.k), rm = c08_fois(m, T.k);
      S.vide(); lie.moi = true; lie.sale(); S.vif(t ? 'Refais-le ici · un deuxième' : 'Refais-le ici'); const A = c08_lignes(S, T.n, T.k);
      await essaie(S, A, {but:`${T.n} ${op} = … Touche une case, puis un chiffre.`, nomme:() => A.dit(), indice:() => A.guide(), montre:`${T.n} ${op} = ${res}.`});
      S.ask('C’est ça.', true); S.note(T.fin); await S.suite(); $('note').textContent = ''; $('note').className = '';
      await quest(S, T.regle);
      S.vide(); lie.moi = true; lie.sale(); c08_gros(S, `${m} ${op}`);
      await quest(S, {q:`Un autre nombre, sans tableau : ${m} ${op}, c’est…`, opts:[rm, ...faux], oui:`${m} ${op} = ${rm}. Les mêmes chiffres, dans le même ordre.`, non:r => T.non[+r.slice(1) - 1], apres:() => { S.svg.textContent = ''; c08_glisse(S, {n:m, but:T.k, k0:T.k, g:2, dc:2, stat:true}); }}); } };
  f.id = 'pont'; f.pont = L; return f; }
/* LE COUP D'ŒIL : celui du moteur, puis, s'il y a eu des ratés, on propose de refaire ces calculs-là dans le tableau */
/* pourquoi « t » n'est pas n × 10^k (ou pourquoi c'est bien ça), en une phrase courte */
function c08_raison(n, k, t){ const x = c08_num(t), v = c08_num(n), pres = (p, q) => Math.abs(p - q) < 1e-9, sg2 = Math.sign(k), N = c08_esp(n), X = c08_esp(t);
  if(pres(x, v*10**k)) return `${plu(Math.abs(k), 'glissade')} vers la ${k > 0 ? 'gauche' : 'droite'}. Les mêmes chiffres, dans le même ordre.`;
  if(pres(x, v)) return `${X}, c’est encore ${N} : après la virgule, un zéro au bout ne change rien.`;
  if((x > v) !== (k > 0)) return `${X} est plus ${x > v ? 'grand' : 'petit'} que ${N} : mauvais côté.`;
  for(const j of [1, 2, 3]) if(j !== Math.abs(k) && pres(x, v*10**(sg2*j))) return `${X}, c’est ${N} ${c08_op(sg2*j)} : ` + (j < Math.abs(k) ? `il manque ${plu(Math.abs(k) - j, 'glissade')}.` : `${plu(j - Math.abs(k), 'glissade')} de trop.`);
  return `Dans ${X}, des chiffres n’ont pas glissé.`; }
/* la taille de tableau qu'il faut pour n × 10^k : g colonnes avant la virgule, dc après */
const c08_taille = (n, but) => { const [e, d = ''] = n.split(','), p = e === '0' ? -1 - d.search(/[1-9]/) : e.length - 1, g = Math.max(2, e.length, p + 1 + Math.max(but, 0)), dc = Math.max(1, d.length + Math.max(-but, 0)); return {g, dc:Math.min(dc, 7 - g)}; };
function c08_oeil(o){ const base = oeil(o), f = async S => { const orig = S.choix, note0 = S.note, rates = new Set(); let paire = null;
      const lis2 = () => { const T = [...S.svg.querySelectorAll('.ocarte')].map(c => c.nextSibling ? c.nextSibling.textContent.replace(/[\s\u00a0\u202f]/g, '') : ''), i = T.findIndex(t => /^[\d,]+[×÷]\d+$/.test(t)); if(i < 0) return null; const m = T[i].match(/^([\d,]+)([×÷])(\d+)$/); return {t:T[i], n:m[1], k:(m[2] === '×' ? 1 : -1)*(m[3].length - 1), x:T[1 - i]}; };
      S.choix = async (list, bon) => { if(S.q === 0) rates.clear(); paire = lis2(); const r = await orig.call(S, list, bon); if(r === bon) paire = null; else if(paire) rates.add(paire.t); return r; };
      /* à l'erreur : la raison, et le tableau avec ses glissades à la place des deux cartes */
      S.note = (t, ...r) => { if(paire && String(t).startsWith('Regarde. ')){ const {n, k, x} = paire; paire = null; S.svg.textContent = ''; S.svg.classList.remove('stable'); c08_glisse(S, Object.assign({n, but:k, k0:k, stat:true}, c08_taille(n, k))); t = String(t) + ' ' + c08_raison(n, k, x); } return note0.call(S, t, ...r); };
      try { await base(S); } finally { S.choix = orig; S.note = note0; }
      const L = [...rates].map(t => t.match(/^([\d,]+)([×÷])(\d+)$/)).filter(Boolean).slice(0, 3).map(m => ({n:m[1], but:(m[2] === '×' ? 1 : -1)*(m[3].length - 1)}));
      if(!L.length || S.pts >= 8) return;
      S.vide(); lie.moi = true; lie.sale(); L.forEach((q, i) => S.svg.append(tx(170, 100 + i*46, `${c08_esp(q.n)} ${c08_op(q.but)}`, 'etiq', 28))); cadre(S, 50, 220);
      if(await avis(S, L.length > 1 ? 'Tu veux refaire ces calculs dans le tableau ?' : 'Tu veux refaire ce calcul dans le tableau ?', [{h:'Oui, je les refais', v:'oui'}, {h:'Non, je continue', v:'non'}].map((x, i) => i || L.length > 1 ? x : {h:'Oui, je le refais', v:'oui'})) !== 'oui') return;
      for(const {n, but} of L){
        S.vide(); await c08_glisser(S, Object.assign({n, but, zeros:'eleve'}, c08_taille(n, but)), `Fais ${c08_esp(n)} ${c08_op(but)}.`); S.note(`${c08_esp(n)} ${c08_op(but)} = ${c08_fois(n, but)}. ${plu(Math.abs(but), 'glissade')} vers la ${but > 0 ? 'gauche' : 'droite'}.`); await S.suite(); } };
  f.id = 'oeil'; f.oeil = o; return f; }

/* page 0 : l'argent de 10 paquets. 10 colonnes pareilles (une par paquet). Dans chaque ligne, 10 pièces pareilles : l'élève touche la ligne, elles s'échangent contre 1 plus grosse. */
function c08_dixfois(S, e, d, u, apres1){ const R = [...Array(e).fill(100), ...Array(d).fill(10), ...Array(u).fill(1)], n = R.length, pasY = Math.min(27, 240/n), x0 = 48, pasX = 30, y0 = 58, sv = S.svg; sv.classList.add('touche', 'stable');
  const tete = s('g', {}, tx(x0 + 4.5*pasX, 15, '10 paquets : 10 colonnes pareilles', 'etiq doux', 13.5)); for(let i = 0; i < 10; i++) tete.append(tx(x0 + i*pasX, 36, i + 1, 'etiq doux', 12.5)); sv.append(tete);
  const nomP = c => c === 100 ? '1 €' : c === 10 ? '10 centimes' : '1 centime', gros = c => c === 100 ? '10 €' : c === 10 ? '1 €' : '10 centimes', kk = c => Math.min(pasY/2 - 1.5, c >= 100 ? 12.5 : c >= 10 ? 11.5 : 10)/(c >= 100 ? 19 : c >= 10 ? 16 : 13);
  return new Promise(res => { let fait = 0;
    R.forEach((c, j) => { const y = y0 + j*pasY, g = s('g', {class:'part c08rang'}), P = []; g.append(s('rect', {x:2, y:y - pasY/2, width:336, height:pasY, class:'c08zone'}));
      for(let i = 0; i < 10; i++){ const w = s('g', {style:`transform:translate(${x0 + i*pasX}px,${y}px);transition:transform .45s ${i*35}ms,opacity .3s ${200 + i*35}ms`}, piece(0, 0, c, kk(c))); P.push(w); g.append(w); }
      g.addEventListener('click', () => { if(g.classList.contains('pris')) return; g.classList.add('pris'); fait++; if(fait === 1 && apres1) apres1();
        P.forEach(w => { w.style.transform = `translate(${x0 - 22}px,${y}px)`; w.style.opacity = 0; });
        setTimeout(() => { if(cur !== S || !g.isConnected) return; P.forEach(w => w.remove()); g.append(c === 100 ? c08_billet(x0 - 18, y, 10, Math.min(.66, (pasY - 3)/28)) : piece(x0 - 22, y, c*10, kk(c*10)), tx(x0 + 8, y + 4.5, `10 fois ${nomP(c)} : ${gros(c)}`, 'etiq g', 13.5)); }, 760);
        if(fait === n) setTimeout(() => { if(cur === S){ tete.remove(); res(); } }, 1150); });
      sv.append(g); }); }); }
/* avant / après : les mêmes nombres de pièces, mais chaque pièce est devenue 10 fois plus grosse */
function c08_avantApres(S, e, d, u, t, T){ const R = [...Array(e).fill(100), ...Array(d).fill(10), ...Array(u).fill(1)], n = R.length, pas = Math.min(34, 304/n), x = i => 170 + (i - (n - 1)/2)*pas, k = Math.min(1, (pas - 3)/34);
  S.svg.append(tx(170, 26, `1 paquet : ${t}`, 'etiq', 17), tx(170, 150, `10 paquets : ${T}`, 'etiq', 17), tx(170, 108, '↓ chaque pièce : 10 fois plus ↓', 'etiq doux', 14));
  R.forEach((c, i) => S.svg.append(piece(x(i), 62, c, k*(c >= 100 ? .8 : c >= 10 ? .9 : 1)), c === 100 ? c08_billet(x(i), 186, 10, Math.min(.7, (pas - 3)/46)) : piece(x(i), 186, c*10, k*(c*10 >= 100 ? .8 : .9))));
  cadre(S, 0, 222); }

/* le tableau avec, dans chaque colonne, la pièce ou le billet qui la représente. fl : les frontières déjà comprises (une flèche « × 10 » de la colonne e vers celle de gauche). */
function c08_cols(S, hi, lo, fl, bas, droite){ const NC = hi - lo + 1, G = hi + 1, W = Math.min(70, 308/NC), X0 = (340 - NC*W)/2, yN = 52, g = s('g', {class:'glisse'}), cx = i => X0 + i*W + W/2, yT = c08_tetes(g, X0, W, G, NC, yN), yB = yT + 78;
  for(let i = 0; i < NC; i++){ const e = hi - i, x = cx(i), y = (yT + yB)/2; g.insertBefore(s('rect', {x:X0 + i*W, y:yT, width:W, height:yB - yT, class:'gcol' + (e < 0 ? ' dec' : '')}), g.firstChild);
    if(e === 3) g.append(tx(x, y + 5, c08_esp(1000) + ' €', 'etiq', W < 50 ? 11 : 13)); else if(e > 0) g.append(c08_billet(x, y, 10**e, Math.min(1.1, (W - 8)/46))); else if(e >= -2) g.append(piece(x, y, 10**(e + 2), Math.min(1.15, (W - 12)/(e === 0 ? 38 : e === -1 ? 32 : 26)))); }
  (fl || []).forEach(e => { const i = hi - e; g.append(...(droite ? c08_fleche(cx(i - 1), cx(i), yN - 13, '÷ 10') : c08_fleche(cx(i), cx(i - 1), yN - 13, '× 10'))); });
  const xv = X0 + G*W; if(lo < 0) g.append(s('line', {x1:xv, y1:yT - 16, x2:xv, y2:yB + 12, class:'gvirg'})); S.svg.append(g); if(bas) S.svg.append(tx(170, yB + 40, bas, 'c08arct', 15.5)); cadre(S, 0, yB + (bas ? 54 : 26)); }

/* page de la division : l'addition, payée en billets et en pièces, à partager entre 10 amis. Il touche un billet : il devient 10 pièces, une pour chaque ami. */
function c08_addition(S, prix){ amisRang(S, 10, 170, 232, 318, 32); S.svg.append(s('rect', {x:105, y:34, width:130, height:104, rx:10, class:'gcol'}), tx(170, 68, 'L’addition', 'etiq doux', 16), tx(170, 112, prix, 'etiq', 28), tx(170, 274, '10 amis', 'etiq doux', 15)); }
function c08_partage(S, T, U, D, apres1){ const sv = S.svg; sv.classList.add('touche', 'stable'); const tot = T + U + D, NB = {100:T, 10:U, 1:D}, PAS = {1000:48, 100:36, 10:30, 1:26}, Yr = {1000:46, 100:92, 10:136}, Yd = {100:46, 10:92, 1:136};
  sv.append(tx(86, 16, 'L’addition', 'etiq', 15), tx(256, 16, 'La part de chacun', 'etiq', 15), s('line', {x1:172, y1:6, x2:172, y2:162, class:'c08sep'}));
  const amis = amisRang(S, 10, 170, 278, 318, 32), mini = s('g'), l1 = tx(170, 190, '', 'etiq', 12.8), l2 = tx(170, 208, '', 'etiq doux', 12.8), droite = s('g'); sv.append(mini, l1, l2, droite);
  const nomG = c => c === 1000 ? '1 billet de 10 €' : c === 100 ? '1 pièce de 1 €' : '1 pièce de 10 centimes', nomP = c => c === 100 ? '1 €' : c === 10 ? '10 centimes' : '1 centime';
  return new Promise(res => { let fait = 0, fin = null;
    [[1000, T], [100, U], [10, D]].forEach(([c, nbr]) => { for(let i = 0; i < nbr; i++){ const x = 86 + (i - (nbr - 1)/2)*PAS[c], g = s('g', {class:'part c08don'}, c === 1000 ? c08_billet(x, Yr[c], 10, .95) : piece(x, Yr[c], c, .9));
        g.addEventListener('click', () => { if(g.classList.contains('pris')) return; if(fin) fin(); g.classList.add('pris'); fait++; if(fait === 1 && apres1) apres1();
          const pt = c/10; mini.textContent = ''; amis.forEach(am => mini.append(piece(am.x, 244, pt, pt === 100 ? .6 : pt === 10 ? .68 : .78)));
          l1.textContent = `${nomG(c)}, c’est 10 pièces de ${nomP(pt)}`; l2.textContent = 'une pour chaque ami';
          const t = setTimeout(() => fin && fin(), 1150), dernier = fait === tot;
          fin = () => { clearTimeout(t); fin = null; if(cur !== S || !droite.isConnected) return; const q = droite.querySelectorAll('.r' + pt).length, w = piece(256 + (q - (NB[pt] - 1)/2)*PAS[pt], Yd[pt], pt, .9); w.classList.add('r' + pt); droite.append(w);
            if(dernier) setTimeout(() => { if(cur !== S) return; mini.textContent = ''; l1.textContent = ''; l2.textContent = ''; res(); }, 500); }; });
        sv.append(g); } }); }); }

/* LE CLAVIER : écrire soi-même le résultat, sans tableau ni choix. o = {n, k, calc:'4,82 × 10' (écrit devant la case), titre, unite, aide:false (défi)}
   « Voir le tableau » rouvre le tableau à glissades sur ce nombre, à la demande. */
const c08_faute = (brut, o) => { const txt = c08_esp(brut), n = o.n, k = o.k, x = c08_num(brut), v = c08_num(n), F = c08_esp(10**Math.abs(k)), gd = k > 0 ? 'grand' : 'petit', pres = (p, q) => Math.abs(p - q) < 1e-9;
  if(!brut) return 'Tu n’as encore rien écrit. Touche les chiffres.';
  if(pres(x, v)) return brut.replace(/^0+(?=\d)/, '') !== n ? `${txt}, c’est encore ${n} : après la virgule, un zéro au bout ne change rien. Le nombre doit devenir ${F} fois plus ${gd}.` : `Tu as récrit ${n}. Le nombre doit devenir ${F} fois plus ${gd}.`;
  for(const j of [1, 2, 3]) if(pres(x, v*10**(-Math.sign(k)*j))) return `${txt}, c’est plus ${x > v ? 'grand' : 'petit'} que ${n}. Bons chiffres, mais mauvais côté : ${c08_op(k)} rend plus ${gd}.`;
  if((x > v) !== (k > 0)) return `${txt}, c’est plus ${x > v ? 'grand' : 'petit'} que ${n}. Or ${c08_op(k)} rend plus ${gd}.`;
  for(const j of [1, 2, 3]) if(j !== Math.abs(k) && pres(x, v*10**(Math.sign(k)*j))) return `${txt}, c’est ${n} ${c08_op(Math.sign(k)*j)}. Je veux ${n} ${c08_op(k)}.`;
  if(k > 0 && n.includes(',') && pres(x, Math.floor(v)*10**k + v - Math.floor(v))) return 'Tu as changé seulement le chiffre d’avant la virgule. Tous les chiffres glissent.';
  return `${txt} : ce n’est pas ${F} fois plus ${gd} que ${n}. Garde les mêmes chiffres, dans le même ordre.`; };
function c08_clavier(S, o){ const sv = S.svg, att = c08_fois(o.n, o.k), vraie = c08_num(att); sv.classList.add('stable'); let txt = '', libre = true, montre = false, nr = 0, aide = false;
  const bas = s('g'), yb = o.titre ? 50 : 26, xb = o.calc ? 172 : 90, wb = o.calc ? 152 : 160, HB = yb + 66;
  if(o.titre) sv.append(tx(170, 30, o.titre, 'etiq doux', 15.5));
  if(o.calc) sv.append(tx(162, yb + 35, o.calc + ' =', 'etiq dr', 24));
  const val = tx(xb + wb/2, yb + 36, '', 'etiq', 27); sv.append(s('rect', {x:xb, y:yb, width:wb, height:52, rx:12, class:'c08boite'}), val, bas); cadre(S, 0, HB);
  const box = h('div', {class:'c08clav'}); $('outils').append(box);
  const aff = () => { val.textContent = (txt ? c08_esp(txt) : '?') + (o.unite ? '\u00a0' + o.unite : ''); val.setAttribute('class', 'etiq' + (txt ? '' : ' doux')); };
  const ferme = () => { aide = false; bas.textContent = ''; cadre(S, 0, HB); touches(); lie.serre && lie.serre(); };
  const ouvre = () => { aide = true; box.textContent = ''; bas.textContent = ''; const [en, de = ''] = o.n.split(','), k = o.k, p = en === '0' ? -1 - de.search(/[1-9]/) : en.length - 1, need = de.length + Math.max(-k, 0);
    const g = Math.min(4, Math.max(1, p + 1 + Math.max(k, 0) + (k < 0 ? 1 : 0))), dc = Math.max(need, Math.min(3, need + (k > 0 ? 1 : 0)), 1), rec = h('div', {class:'recol'}), ret = h('button', {class:'aide'}, 'Revenir au clavier');
    c08_glisse(S, {n:o.n, but:99, g, dc, dy:HB - 8, parent:bas, ctl:rec, sansVif:true, sansAt:true, sansDrag:true, legende:'ici, les zéros s’écrivent tout seuls'}); ret.onclick = () => libre && ferme(); box.append(rec, ret); cadre(S, 0, HB + 208); lie.serre && lie.serre(); };
  const touches = () => { box.textContent = '';
    '1234567890,'.split('').forEach(c => { const b = h('button', {'aria-label':c === ',' ? 'virgule' : c}, c); b.onclick = () => { if(!libre || txt.length >= 8 || (c === ',' && txt.includes(','))) return; txt += !txt && c === ',' ? '0,' : c; aff(); }; box.append(b); });
    const ef = h('button', {'aria-label':'Effacer le dernier chiffre'}, '⌫'); ef.onclick = () => { if(libre){ txt = txt.slice(0, -1); aff(); } }; box.append(ef);
    if(o.aide !== false){ const t = h('button', {class:'aide'}, 'Voir le tableau'); t.onclick = () => libre && ouvre(); box.append(t); } };
  /* les fautes que font les élèves : le zéro au bout, le mauvais sens, une glissade de moins, les euros seuls */
  const fautes = () => { const n = o.n, k = o.k, v = c08_num(n), L = [n.includes(',') ? n + '0' : n + ',0', c08_fois(n, -k), Math.abs(k) > 1 ? c08_fois(n, k - Math.sign(k)) : c08_fois(n, 2*k)];
    if(k > 0 && n.includes(',')) L.push(String(Math.floor(v)*10**k) + ',' + n.split(',')[1]); return L.map(x => x.replace(/\u00a0/g, '')).filter(x => Math.abs(c08_num(x) - vraie) > 1e-9 && x.length <= 8); };
  const A = {val:() => txt, att, ok:() => txt !== '' && Math.abs(c08_num(txt) - vraie) < 1e-9,
    gagne(){ montre = true; if(aide) ferme(); txt = att.replace(/\u00a0/g, ''); aff(); },
    rate(){ if(aide) ferme(); if(montre){ montre = false; txt = ''; aff(); return; } const F = fautes(); txt = F[nr++ % F.length] || ''; aff(); },
    hasard(){ A.rate(); }, fige(){ libre = false; box.querySelectorAll('button').forEach(b => { b.disabled = true; }); }};
  touches(); aff(); S.at = A; return A; }
async function c08_ecrire(S, o, phrase){ const A = c08_clavier(S, o);
  await essaie(S, A, {but:phrase, nomme:() => c08_faute(A.val(), o),
    indice:() => c08_faute(A.val(), o) + (o.aide !== false ? ' Aide : touche « Voir le tableau ».' : ''),
    montre:`${o.n} ${c08_op(o.k)} = ${A.att}.`}); return A; }

/* sur le cahier : deux lignes écrites, les chiffres l'un sous l'autre. Les mêmes chiffres ; c'est la virgule qu'on voit changer de place. */
function c08_cahier(Gr, n, k, y, z, seul){ z = z || 1; if(Gr.tagName === 'g') Gr.textContent = ''; const [en, de = ''] = n.split(','), dg = (en + de).split(''), L = dg.length, pas = 30*z, dy = 36*z, x = j => 200 + (j - (L - 1)/2)*pas, p0 = en.length, p = p0 + k, V = (pp, yy) => Gr.append(tx(x(pp) - pas/2, yy, ',', 'etiq fh', 27*z));
  Gr.append(tx(30, y, 'avant', 'etiq doux g', 13.5), tx(30, y + dy, 'après', 'etiq g', 13.5));
  dg.forEach((c, j) => Gr.append(tx(x(j), y, c, 'c08fant', 25*z), tx(x(j), y + dy, seul ? '' : c, 'etiq', 27*z)));
  if(p0 < L) V(p0, y); if(seul){ Gr.append(tx(200, y + dy, '?', 'etiq doux', 27*z)); return; } if(p > 0 && p < L) V(p, y + dy);
  for(let i = L; i < p; i++) Gr.append(tx(x(i), y + dy, '0', 'c08fant', 27*z));
  if(p <= 0){ Gr.append(tx(x(p - 1), y + dy, '0', 'c08fant', 27*z)); V(p, y + dy); for(let i = p; i < 0; i++) Gr.append(tx(x(i), y + dy, '0', 'c08fant', 27*z)); } }

/* une ligne du cahier à finir : il voit « avant », il choisit « après », puis les deux lignes se montrent l'une sous l'autre */
async function c08_ligne(S, n, k, o){ const dess = seul => { S.svg.textContent = ''; S.svg.append(tx(170, 68, `${n} ${c08_op(k)}, sur ton cahier`, 'etiq doux', 15)); c08_cahier(S.svg, n, k, 116, 1.5, seul); cadre(S, 44, 196); };
  S.vide(); dess(true); await quest(S, Object.assign({apres:() => dess(false)}, o)); }

/* le mètre : une règle qu'on coupe en 10, puis en 100 */
function c08_regle(S){ const X = 20, W = 300, y = 112, g = s('g', {class:'ligne'}), t = s('g'); S.svg.append(s('rect', {x:X - 6, y, width:W + 12, height:66, rx:6, class:'reglecorps'}), g, t, tx(170, y - 18, '1 mètre', 'etiq', 20));
  const R = {coupe(n){ g.textContent = ''; t.textContent = ''; for(let i = 0; i <= n; i++){ const maj = n <= 10 || i % 10 === 0, x = X + W*i/n; g.append(s('line', {x1:x, y1:y, x2:x, y2:y + (maj ? 30 : i % 5 === 0 ? 21 : 13), class:maj ? 'tmaj' : 'tmin'})); }
      if(n === 100) [0, 50, 100].forEach(v => t.append(tx(X + W*v/100 - (v === 100 ? 9 : 0), y + 54, v, 'etiq', 16))); }}; R.coupe(1); cadre(S, 60, 200); return R; }
/* une planche de 1,5 m, mesurée avec de grands pas (mètres) puis avec de petits pas (centimètres). et : 0 la planche seule, 1 les deux règles, 2 avec les nombres */
function c08_planche(S, et){ const X = 35, M = 180, y = 118, sv = S.svg, g = s('g', {class:'ligne'});
  sv.append(s('rect', {x:X, y, width:1.5*M, height:42, rx:5, class:'c08bois'}), tx(X + .75*M, y + 27, 'la planche', 'c08surbois', 16), g);
  if(et){ g.append(s('line', {x1:X, y1:y - 20, x2:X + 1.5*M, y2:y - 20, class:'axe'})); [0, 1, 1.5].forEach(v => g.append(s('line', {x1:X + v*M, y1:y - 32, x2:X + v*M, y2:y - 8, class:'tmaj'})));
    sv.append(tx(X + M/2, y - 34, '1 mètre', 'etiq', 15), tx(X + 1.25*M, y - 34, 'un demi', 'etiq', 15), tx(170, y - 68, et > 1 ? 'En mètres : 1,5 m' : 'En mètres : de grands pas', 'etiq doux', 15));
    g.append(s('line', {x1:X, y1:y + 64, x2:X + 1.5*M, y2:y + 64, class:'axe'})); for(let i = 0; i <= 150; i += 5) g.append(s('line', {x1:X + i*M/100, y1:y + 64 - (i % 50 ? 7 : 13), x2:X + i*M/100, y2:y + 64 + (i % 50 ? 7 : 13), class:i % 50 ? 'tmin' : 'tmaj'}));
    if(et > 1) [0, 50, 100, 150].forEach(v => sv.append(tx(X + v*M/100, y + 98, v, 'etiq', 15)));
    sv.append(tx(170, y + (et > 1 ? 124 : 104), et > 1 ? 'En centimètres : 150 cm' : 'En centimètres : de petits pas de 5 cm', 'etiq doux', 15)); }
  cadre(S, et ? 30 : 80, et ? 252 : 200); }
/* 1 kilo en longueur, rempli jusqu'à g grammes : on voit que c'est moins qu'un kilo entier */
function c08_kilo(S, g, mot){ const X = 30, W = 280, y = 120, G = s('g', {class:'ligne'}, s('rect', {x:X, y, width:W, height:46, rx:8, class:'pilecorps'}), s('rect', {x:X + 3, y:y + 3, width:Math.max(0, (W - 6)*Math.min(1, g/1000)), height:40, rx:6, class:'c08plein'}));
  for(let i = 1; i < 10; i++) G.append(s('line', {x1:X + W*i/10, y1:y + 5, x2:X + W*i/10, y2:y + 41, class:'pilequart'}));
  G.append(tx(X + 4, y + 66, '0', 'etiq doux', 15), tx(X + W - 16, y + 66, '1 kilo', 'etiq doux', 15), tx(170, y - 14, mot, 'etiq', 19)); S.svg.append(G); cadre(S, 70, 210); }
const c08_gros = (S, l1, l2, z) => { S.svg.append(tx(170, l2 ? 132 : 158, l1, 'etiq', z || 40)); if(l2) S.svg.append(tx(170, 184, l2, 'etiq doux', 17)); cadre(S, 70, 220); };

const C10 = [
  /* 0. Le pari : 10 paquets à 1,35 €. Il n'est pas jugé tout de suite : l'élève échange lui-même les pièces (10 petites = 1 plus grosse), le total sort de ses mains, puis on revient sur son pari. */
  sc([p('e', 'Euros', 1, 2, 1), p('d', 'Pièces de 10 centimes', 1, 3, 3), p('u', 'Pièces de 1 centime', 1, 5, 5)], async (S, v) => { const {e, d, u} = v, c = 100*e + 10*d + u, t = EURO(c).replace(' €', ''), bon = EURO(10*c), zero = t + '0 €', euros = EURO(1000*e + 10*d + u);
    S.svg.append(tx(170, 168, '🃏', 'ico', 100), tx(170, 250, `${t} € le paquet`, 'etiq', 22));
    const r = await c08_pari(S, `10 paquets de cartes à ${t} € le paquet. Ton pari : tu paies…`, shuffle([bon, zero, euros]), bon);
    S.svg.textContent = ''; S.vif(`Ton pari : ${r}`); S.ask('Voici l’argent des 10 paquets. Touche une ligne : ses 10 pièces s’échangent contre 1 plus grosse.');
    await c08_dixfois(S, e, d, u, () => S.ask('Continue : échange chaque ligne de 10 pièces.'));
    S.vif(`${10*e} € + ${d} € + ${10*u} centimes = ${bon}`); S.ask(`10 paquets : ${bon}.`); await S.suite();
    S.ask(`Ton pari : ${r}.`, true);
    S.note(r === bon ? 'Oui. C’était le bon. 10 fois plus de tout : les euros, et aussi les centimes.'
      : r === zero ? `Regarde. ${zero}, c’est encore ${t} € : le prix d’un seul paquet. Un zéro au bout ne multiplie pas.`
      : `Regarde. Tu as pris 10 fois les euros seulement. Les centimes aussi sont pris 10 fois.`, r !== bon); await S.suite();
    S.vide(); c08_avantApres(S, e, d, u, t + ' €', bon); S.ask('1 paquet, puis 10 paquets. Compare les pièces.'); S.note(`Toujours ${e}, ${d} et ${u}. Mais chaque pièce est devenue 10 fois plus grosse.`); await S.suite(); }),
  /* Le tableau grandit vers la gauche : chaque colonne vaut 10 fois celle de droite. Les mots dizaine, centaine, millier arrivent un par un, avec leur billet. */
  sc([], async S => { const X = ['x1', 'x2'];
    c08_cols(S, 0, -2);
    await quest(S, {q:'Tu connais ce tableau. 10 pièces de 1 centime s’échangent contre…', opts:['1 pièce de 10 centimes', '1 pièce de 1 euro', '10 pièces de 10 centimes'], apres:() => { S.svg.textContent = ''; c08_cols(S, 0, -2, [-2]); },
      oui:'10 centièmes font 1 dixième. La colonne de gauche vaut 10 fois plus.', non:r => r === 'x1' ? '1 euro, c’est 100 centimes. Avec 10 centimes, on a seulement 1 pièce de 10 centimes : 1 dixième.' : '10 pièces de 10 centimes, ça ferait 1 euro. Ici on a 10 centimes en tout : 1 seule pièce de 10 centimes.'});
    await quest(S, {q:'Et 10 pièces de 10 centimes ?', opts:['1 pièce de 1 euro', '1 pièce de 10 centimes', '1 billet de 10 euros'], apres:() => { S.svg.textContent = ''; c08_cols(S, 0, -2, [-2, -1]); },
      oui:'10 dixièmes font 1 unité. Encore une colonne à gauche, encore 10 fois plus.', non:() => '10 fois 10 centimes : 100 centimes. C’est 1 euro : 1 unité.'});
    await quest(S, {q:'Et 10 pièces de 1 euro ? Il faut une nouvelle colonne, à gauche.', opts:['1 billet de 10 euros', '1 pièce de 2 euros', '1 billet de 100 euros'], apres:() => { S.svg.textContent = ''; c08_cols(S, 1, -2, [-2, -1, 0]); },
      oui:'10 unités font 1 <b>dizaine</b>. Dizaine vient de dix : 10 unités.', non:() => '10 pièces de 1 euro : 10 euros. C’est 1 billet de 10 euros : 1 <b>dizaine</b>.'});
    S.vide(); S.svg.append(c08_billet(92, 128, 10, 2), tx(92, 196, '1 dizaine d’euros', 'etiq', 16), piece(248, 128, 10, 1.9), tx(248, 196, '1 dixième d’euro', 'etiq fh', 16)); cadre(S, 70, 220);
    await quest(S, {q:'Deux mots qui se ressemblent : dizaine et dixième. Le plus gros ?', opts:[{h:'1 dizaine', v:'b'}, {h:'1 dixième', v:'x1'}, {h:'Pareil', v:'x2'}], fixe:true,
      oui:'1 dizaine : 10 unités. 1 dixième : 1 unité coupée en 10. La dizaine est avant la virgule. Le dixième est après.'});
    S.vide(); c08_cols(S, 1, -2, [-2, -1, 0]);
    await quest(S, {q:'Encore à gauche. 10 billets de 10 euros, ça fait…', opts:['100 euros', '20 euros', '1 000 euros'].map(c08_esp), apres:() => { S.svg.textContent = ''; c08_cols(S, 2, -2, [-2, -1, 0, 1]); },
      oui:'10 dizaines font 1 <b>centaine</b> : 100. Centaine vient de cent.', non:r => r === 'x1' ? '20, c’est 10 + 10 : 2 billets seulement. Ici il y a 10 billets : 10 fois 10, ça fait 100.' : '10 billets de 10 euros : 100 euros. Pour 1 000, il faudrait 10 billets de 100.'});
    S.vide(); c08_cols(S, 2, 0, [0, 1]);
    await quest(S, {q:'Encore à gauche. 10 billets de 100 euros, ça fait…', opts:['1 000 euros', '110 euros', '10 000 euros'].map(c08_esp), apres:() => { S.svg.textContent = ''; c08_cols(S, 3, 0, [0, 1, 2]); },
      oui:`10 centaines font 1 <b>millier</b> : ${c08_esp(1000)}. Millier vient de mille.`, non:r => r === 'x1' ? `110, c’est 100 + 10. Ici il y a 10 billets de 100 : ${c08_esp(1000)}.` : `10 billets de 100 euros : ${c08_esp(1000)} euros. Une seule colonne plus à gauche, un seul zéro de plus.`});
    S.vide(); c08_cols(S, 2, -2, [-2, -1, 0, 1]); S.ask('Chaque colonne vaut 10 fois celle de droite.'); S.note('Vers la gauche : 10 fois plus à chaque colonne. Vers la droite : 10 fois moins. Après la virgule aussi.'); await S.suite(); }, undefined, 'colonnes'),
  /* 1. × 10 : il fait glisser les chiffres lui-même, et il dit ce que vaut maintenant un chiffre. Puis un nombre sans euros. */
  sc([pList('n', 'Le prix du paquet', ['1,35', '2,45', '3,15'], '1,35', x => x + ' €')], async (S, v) => { const n = v.n, D = n[2];
    c08_gros(S, `${n} × 10`, `on lit : ${n} fois 10`); S.ask(`10 paquets à ${n} €. On écrit : ${n} × 10.`); await S.suite();
    S.vide(); await c08_glisser(S, {n, but:1, g:2, dc:3, mots:true, legende:true}, `Fais ${n} × 10. Fais glisser les chiffres : chacun doit valoir 10 fois plus.`);
    await quest(S, {q:`Le ${D} était dans les dixièmes. Maintenant, il est dans les…`, opts:['unités', 'dixièmes', 'dizaines'],
      oui:`10 fois ${D} dixièmes : ${D} unités. Comme les ${D} pièces de 10 centimes devenues ${D} euros.`, non:r => r === 'x1' ? `Il a changé de colonne : il n’est plus dans les dixièmes. 10 fois ${D} dixièmes : ${D} unités.` : `Les dizaines sont 2 colonnes plus loin. Il a glissé d’une seule colonne : ${D} unités.`});
    S.note(`${n} × 10 = ${c08_fois(n, 1)}. Chaque chiffre a glissé d’une colonne vers la gauche : il vaut 10 fois plus. La virgule n’a pas bougé.`); await S.suite();
    S.note(`Les 10 paquets coûtaient ${c08_fois(n, 1)}0 €. Le tableau dit ${c08_fois(n, 1)} : c’est pareil. Après la virgule, le zéro au bout ne change rien.`); await S.suite();
    S.vide(); await c08_glisser(S, {n:'4,2', but:1, g:2, dc:2, mots:true}, 'À toi. Fais 4,2 × 10.');
    S.note('4,2 × 10 = 42. Le 2 est passé dans les unités. Plus rien après la virgule : on écrit 42, sans virgule.'); await S.suite(); }),
  /* Le truc « j'écris un zéro au bout », attaqué de face : un cas où il marche (4 → 40, et on voit pourquoi), un cas où il rate (2,5 → 2,50). */
  sc([], async S => {
    c08_gros(S, '× 10 ?', '« J’écris un zéro au bout. »'); S.ask('Tom a un truc : « Pour multiplier par 10, j’écris un zéro au bout. »'); await S.suite();
    S.vide(); await c08_glisser(S, {n:'4', but:1, g:2, dc:1, mots:true}, 'Vérifie le truc de Tom avec 4. Fais 4 × 10.');
    S.note('4 × 10 = 40. Le 4 est passé dans les dizaines. La colonne des unités est vide : un 0 garde la place. Ici, le truc de Tom marche.'); await S.suite();
    S.vide(); c08_gros(S, '2,5 × 10', 'Tom écrit un zéro au bout : 2,50');
    const r = await c08_pari(S, 'Maintenant 2,5 × 10. Tom trouve 2,50. Ton pari : le vrai résultat…', shuffle(['25', '2,50', '20,5']), '25');
    S.svg.textContent = ''; delete S.svg.dataset.vb; S.svg.setAttribute('viewBox', '0 0 340 300');
    await c08_glisser(S, {n:'2,5', but:1, g:2, dc:2, mots:true}, `Ton pari : ${r}. Vérifie : fais 2,5 × 10.`);
    S.note('2,5 × 10 = 25. Le 5 a glissé dans les unités. Aucune colonne vide : aucun zéro à écrire.'); await S.suite();
    S.ask(`Ton pari : ${r}.`, true);
    S.note(r === '25' ? 'Oui. C’était le bon : 25.'
      : r === '2,50' ? 'Regarde. 2,50, c’est encore 2,5 : rien n’a été multiplié. Ici, le truc de Tom rate.'
      : 'Regarde. Dans 20,5, seul le 2 a glissé. Le 5 glisse aussi : 25.', r !== '25'); await S.suite();
    S.ask('Alors, le truc de Tom ?', true); S.note('Le zéro n’est pas la règle. La règle : chaque chiffre glisse d’une colonne. On écrit un zéro seulement pour garder une place : une colonne vide entre les chiffres et la virgule.'); await S.suite(); }, undefined, 'zero'),
  /* 2. ÷ 10 : l'addition partagée entre 10. Il partage lui-même chaque billet et chaque pièce (1 gros = 10 petits, un chacun), puis il retrouve la même chose dans le tableau. Le signe ÷ est présenté ici. */
  sc([po('n', 'L’addition', ['32,4', '23,5', '21,3'], '32,4', x => x + '0 €')], async (S, v) => { const n = v.n, [T, U, D] = n.replace(',', '').split('').map(Number), c = Math.round(c08_num(n)*100), bon = EURO(c/10), gros = EURO(c*10).replace(',00', ''), moins = EURO(c - 1000);
    c08_addition(S, EURO(c));
    const r = await c08_pari(S, `Au restaurant : ${EURO(c)} pour 10 amis. Ils partagent. Ton pari : chacun paie…`, shuffle([bon, gros, moins]), bon);
    S.svg.textContent = ''; S.vif(`Ton pari : ${r}`); S.ask('Partage l’addition entre les 10 amis. Touche un billet ou une pièce.');
    await c08_partage(S, T, U, D, () => S.ask('Continue : partage chaque billet et chaque pièce.'));
    S.vif(`Chacun paie ${bon}`); S.ask(`${EURO(c)} partagés entre 10 : ${bon} chacun.`); await S.suite();
    S.ask(`Ton pari : ${r}.`, true);
    S.note(r === bon ? 'Oui. C’était le bon. Chaque billet, chaque pièce a donné 10 fois moins à chacun.'
      : r === gros ? 'Regarde. Chacun paierait plus que toute l’addition ! Partager rend plus petit.'
      : 'Regarde. Tu as enlevé 10 €. Mais partager entre 10, c’est couper en 10 parts égales.', r !== bon); await S.suite();
    S.vide(); c08_gros(S, `${n} ÷ 10`, `on lit : ${n} divisé par 10`);
    S.ask('Partager en 10 parts égales, c’est diviser par 10.'); S.note('Tu connais ÷ pour faire des paquets. Il sert aussi à partager. Donner 1 € à chacun des 10 amis, c’est prendre un paquet de 10 €.'); await S.suite();
    S.note(`Ici, on écrit : ${n} ÷ 10. Le zéro au bout de ${n}0 ne change rien : on peut l’enlever.`); await S.suite();
    S.vide(); await c08_glisser(S, {n, but:-1, g:3, dc:2}, `Fais ${n} ÷ 10. Chaque chiffre doit valoir 10 fois moins.`);
    S.note(`${n} ÷ 10 = ${c08_fois(n, -1)}. Les mêmes chiffres qu’avec les pièces. Chacun a glissé d’une colonne vers la droite : il vaut 10 fois moins.`); await S.suite();
    S.vide(); await c08_glisser(S, {n:'45,6', but:-1, g:3, dc:2}, 'À toi, sans les pièces. Fais 45,6 ÷ 10.');
    S.note('45,6 ÷ 10 = 4,56. Le 4 est passé des dizaines aux unités. Le 6 est passé dans les centièmes.'); await S.suite(); }),
  /* Le repère pour ne pas mélanger les deux sens : la taille du nombre. Il prévoit (plus grand ? plus petit ?), il fait, il vérifie. Puis il repère l'erreur de Tom sans calculer. */
  sc([], async S => {
    c08_cols(S, 2, -2, [-2, -1, 0, 1], '← vers la gauche : 10 fois plus');
    S.ask('Gauche ou droite ? Pense à la taille du nombre.'); S.note('Multiplier par 10 rend le nombre plus grand. Alors les chiffres vont vers la gauche : là, les colonnes valent plus.'); await S.suite();
    S.vide(); c08_cols(S, 2, -2, [-2, -1, 0, 1], 'vers la droite : 10 fois moins →', true);
    S.ask('Et pour diviser ?'); S.note('Diviser par 10 rend le nombre plus petit. Alors les chiffres vont vers la droite : là, les colonnes valent moins.'); await S.suite();
    for(const [n, but, g, dc] of [['6,2', 1, 2, 2], ['58,3', -1, 3, 2], ['0,9', 1, 2, 2]]){ const op = c08_op(but), res = c08_fois(n, but), gd = but > 0 ? 'grand' : 'petit';
      S.vide(); c08_gros(S, `${n} ${op}`);
      await quest(S, {q:`Avant de calculer : ${n} ${op}. Le résultat sera…`, opts:[{h:`Plus grand que ${n}`, v:but > 0 ? 'b' : 'x'}, {h:`Plus petit que ${n}`, v:but > 0 ? 'x' : 'b'}], fixe:true,
        oui:but > 0 ? 'Multiplier par 10 : 10 fois plus. Le nombre grandit. Les chiffres iront vers la gauche.' : 'Diviser par 10 : 10 fois moins. Le nombre devient plus petit. Les chiffres iront vers la droite.'});
      S.vide(); await c08_glisser(S, {n, but, g, dc}, `Fais-le : ${n} ${op}.`);
      S.note(`${n} ${op} = ${res}. Vérifie : ${res} est bien plus ${gd} que ${n}.`); await S.suite(); }
    S.vide(); c08_gros(S, '7,5 ÷ 10 = 75', 'la copie de Tom');
    await quest(S, {q:'Tom écrit : 7,5 ÷ 10 = 75. Sans calculer : c’est possible ?', opts:[{h:'Non : ÷ 10 rend plus petit', v:'b'}, {h:'Oui', v:'x'}], fixe:true,
      oui:'Diviser par 10 rend plus petit. Or 75 est plus grand que 7,5 : Tom a glissé du mauvais côté. Le vrai résultat : 0,75.'});
    S.ask('Ton réflexe, après chaque calcul :', true); S.note('Après × 10, mon nombre doit être plus grand. Après ÷ 10, il doit être plus petit. Sinon, j’ai glissé du mauvais côté.'); await S.suite(); }, undefined, 'sens'),
  /* 3. × 100, × 1000 : il fait glisser le 1 et lit 10, 100, 1 000 (voilà pourquoi 2 glissades font × 100). Puis c'est lui qui écrit le zéro qui garde la place. */
  sc([pList('n1', 'Premier nombre', ['2,5', '7,4', '1,6']), pList('n2', 'Deuxième nombre', ['0,125', '0,375', '0,248'])], async (S, v) => { const {n1, n2} = v, M = c08_esp(1000);
    await c08_glisser(S, {n:'1', but:3, g:4, dc:1}, 'Fais glisser le 1 de 3 colonnes vers la gauche. Lis le résultat à chaque fois.');
    await quest(S, {q:'Tu as fait × 10, puis encore × 10. Deux glissades, c’est…', opts:['× 100', '× 20', '× 10'],
      oui:'1, puis 10, puis 100. Deux glissades : 100 fois plus. × 100, c’est × 10, puis encore × 10.', non:r => r === 'x1' ? '20, c’est 10 + 10. Mais ici on prend 10 fois, puis encore 10 fois : 10 dizaines, ça fait 100.' : 'Une seule glissade fait × 10. Avec la deuxième, c’est encore 10 fois plus : 100.'});
    S.note(`1 glissade : × 10. 2 glissades : × 100. 3 glissades : × ${M}. À chaque colonne, encore 10 fois plus.`); await S.suite();
    S.vide(); await c08_glisser(S, {n:n1, but:2, g:3, dc:2, zeros:'eleve'}, `Fais ${n1} × 100. Une colonne vide avant la virgule ? Touche-la : tu y écris un zéro.`);
    S.note(`${n1} × 100 = ${c08_fois(n1, 2)}. Sans le zéro, on lirait ${n1.replace(',', '')}. Le zéro garde la place des unités. Pas de zéro tout devant. Pas de zéro au bout, après la virgule.`); await S.suite();
    S.vide(); await c08_glisser(S, {n:n2, but:3, g:3, dc:3, zeros:'eleve'}, `Fais ${n2} × ${M}.`);
    S.note(`${n2} × ${M} = ${c08_fois(n2, 3)}. Trois glissades. Le zéro de devant ne sert plus : on ne l’écrit pas.`); await S.suite(); }),
  /* 4. Les nombres entiers : où est leur virgule ? Il le dit d'abord. Puis les petits nombres (5 ÷ 10), avec le zéro qu'il écrit lui-même. */
  sc([pList('n1', 'Premier nombre', ['36', '48', '27'])], async (S, v) => { const n = v.n1, [d1, d2] = n.split('');
    S.svg.append(tx(170, 185, n, 'etiq', 100));
    await quest(S, {q:`${n} n’a pas de virgule écrite. Si on l’écrit, elle est…`, opts:[{h:`Après le ${d2} : ${n},0`, v:'b'}, {h:`Entre le ${d1} et le ${d2} : ${d1},${d2}`, v:'x1'}, {h:`Avant le ${d1} : 0,${n}`, v:'x2'}], fixe:true,
      apres:() => { S.svg.textContent = ''; c08_glisse(S, {n:n + ',0', but:0, g:2, dc:2, stat:true}); },
      oui:`${n}, c’est ${n} unités et 0 dixième : ${n},0. La virgule est cachée juste après les unités.`, non:r => r === 'x1' ? `${d1},${d2}, c’est ${d1} unités et ${d2} dixièmes : moins que ${+d1 + 1}. Ce n’est plus ${n}. La virgule est cachée juste après les unités : ${n},0.` : `0,${n}, c’est moins que 1. Ce n’est plus ${n}. La virgule est cachée juste après les unités : ${n},0.`});
    S.vide(); await c08_glisser(S, {n, but:-1, g:3, dc:2, zeros:'eleve'}, `Fais ${n} ÷ 10.`);
    S.note(`${n} ÷ 10 = ${c08_fois(n, -1)}. Le ${d2} est passé après la virgule : ${d2} dixièmes.`); await S.suite();
    S.vide(); S.svg.append(c08_billet(170, 104, 5, 2.2)); amisRang(S, 10, 170, 208, 318, 32); cadre(S, 40, 240);
    await quest(S, {q:'5 € à partager entre 10 amis. C’est possible ?', opts:[{h:'Oui : moins de 1 € chacun', v:'b'}, {h:'Non : 5 est plus petit que 10', v:'x'}], fixe:true,
      oui:'On peut toujours partager. Chacun aura moins de 1 € : des centimes.', non:() => 'On peut partager un petit nombre en 10. Chacun aura moins de 1 € : des centimes.'});
    S.vide(); await c08_glisser(S, {n:'5', but:-1, g:2, dc:2, zeros:'eleve'}, 'Fais 5 ÷ 10. Une colonne vide avant la virgule ? Touche-la : tu y écris un zéro.');
    S.note('5 ÷ 10 = 0,5. On lit : 5 dixièmes. 50 centimes chacun.'); await S.suite(); }),
  /* ÷ 100, ÷ 1 000 : la même liste que pour ×, trouvée par le geste (÷ 10, puis encore ÷ 10), avant de demander 7 ÷ 100. */
  sc([], async S => { const M = c08_esp(1000), n = '425';
    await c08_glisser(S, {n, but:-2, g:3, dc:2, zeros:'eleve', sansVif:true, geste:'÷ 10, puis encore ÷ 10', on:k => { S.vif(k === 0 ? n : k === -1 ? '425 ÷ 10 = 42,5' : k === -2 ? '42,5 ÷ 10 = 4,25' : `${n} × 10…`); $('vif').className = 'gros'; }}, 'La virgule de 425 est cachée après le 5. Fais ÷ 10, puis encore ÷ 10.');
    await quest(S, {q:'÷ 10, puis encore ÷ 10, c’est…', opts:['÷ 100', '÷ 20', '÷ 10'],
      oui:'10 fois plus petit, puis encore 10 fois : 100 fois plus petit.', non:r => r === 'x1' ? '20, c’est 10 + 10. Mais ici on coupe en 10, puis chaque part encore en 10 : ça fait 100 parts. ÷ 100.' : 'Une seule glissade fait ÷ 10. Ici, il y en a deux : ÷ 100.'});
    S.ask('Vers la droite aussi, compte les glissades.'); S.note(`1 glissade : ÷ 10. 2 glissades : ÷ 100. 3 glissades : ÷ ${M}.`); await S.suite();
    S.vide(); await c08_glisser(S, {n:'7', but:-2, g:2, dc:2, zeros:'eleve'}, 'Fais 7 ÷ 100. Pense aux zéros.');
    S.note('7 ÷ 100 = 0,07. On lit : 7 centièmes. Comme 7 € partagés entre 100 : 7 centimes chacun.'); await S.suite();
    S.vide(); await c08_glisser(S, {n:'45', but:-3, g:3, dc:3, zeros:'eleve'}, `Fais 45 ÷ ${M}. Pense aux zéros.`);
    S.note(`45 ÷ ${M} = 0,045. Trois glissades vers la droite. Deux zéros gardent la place des unités et des dixièmes.`); await S.suite();
    S.ask('Alors, où écrire un zéro ?', true); S.note('Dans les unités, si elles sont vides. Et dans chaque colonne vide entre les chiffres et la virgule. Jamais tout devant. Jamais tout au bout, après la virgule.'); await S.suite(); }, undefined, 'div100'),
  /* Sur le cahier, sans tableau : les mêmes chiffres dans le même ordre, et la virgule se retrouve plus loin. C'est ce que le professeur appelle « décaler la virgule ». Puis il écrit seul le résultat, au clavier. */
  sc([], async S => { const Gr = s('g'), n0 = '2,75'; S.svg.append(Gr);
    /* sous le tableau, une seule ligne : le nombre comme il s'écrit sur le cahier, virgule en orange. Elle change à chaque glissade. */
    const ligne = k => { Gr.textContent = ''; const t = tx(236, 213, '', 'etiq', 27); c08_fois(n0, k).split(',').forEach((m, i) => { if(i){ const v = s('tspan', {class:'fh'}); v.textContent = ','; t.append(v); } t.append(m); });
      Gr.append(tx(26, 211, 'Sur ton cahier :', 'etiq doux g', 14.5), t); };
    await c08_glisser(S, {n:n0, but:1, g:2, dc:3, bas:34, on:ligne, zeros:'eleve'}, `Fais ${n0} × 10. Regarde aussi la ligne du cahier, en bas.`);
    S.vide(); S.svg.append(tx(170, 68, `${n0} × 10, sur ton cahier`, 'etiq doux', 15)); c08_cahier(S.svg, n0, 1, 116, 1.5); cadre(S, 44, 196);
    S.ask('Sur ton cahier, il n’y a pas de colonnes. Compare les deux lignes.'); S.note('Les mêmes chiffres, dans le même ordre. Et la virgule est un chiffre plus loin.'); await S.suite();
    S.note('Ton professeur dira peut-être : « je décale la virgule ». C’est le même calcul. Dans le tableau, on voit pourquoi.'); await S.suite();
    S.vide(); await c08_ecrire(S, {n:'4,82', k:1, calc:`4,82 ${c08_op(1)}`}, 'Sans tableau. Écris le résultat avec les touches.');
    S.note('4,82 × 10 = 48,2. Les mêmes chiffres : 4, 8, 2. Et 48,2 est bien plus grand que 4,82.'); await S.suite();
    await c08_ligne(S, '38,4', -1, {q:'Maintenant 38,4 ÷ 10. Quelle est la ligne « après » ?', opts:['3,84', '384', '38,40'],
      oui:'Les mêmes chiffres. La virgule est un chiffre plus tôt. 3,84 est plus petit que 38,4.', non:r => r === 'x1' ? '384, c’est plus grand que 38,4 : mauvais côté. La virgule est un chiffre plus tôt : 3,84.' : '38,40, c’est encore 38,4. Après la virgule, un zéro au bout ne change rien. La virgule est un chiffre plus tôt : 3,84.'});
    S.vide(); await c08_ecrire(S, {n:'67,5', k:-1, calc:`67,5 ${c08_op(-1)}`}, 'À toi. Écris le résultat.');
    S.note('67,5 ÷ 10 = 6,75. Plus petit que 67,5 : le sens est bon.'); await S.suite(); }, undefined, 'cahier'),
  /* Sur le cahier encore : × 100 et ÷ 100, quand il n'y a plus de chiffre. Un zéro prend la place. Il choisit la ligne, puis il écrit seul. */
  sc([], async S => {
    await c08_ligne(S, '1,4', 2, {q:'Sur ton cahier : 1,4 × 100. Quelle est la ligne « après » ?', opts:['140', '14', '1,400'],
      oui:'La virgule est 2 chiffres plus loin. Après le 4, il n’y a plus de chiffre : un zéro garde la place.', non:r => r === 'x1' ? '14, c’est 1,4 × 10. Il faut encore × 10 : 140. Après le 4, un zéro garde la place.' : '1,400, c’est encore 1,4 : après la virgule, un zéro au bout ne change rien. Il faut 100 fois plus : 140, avec un zéro qui garde la place.'});
    S.vide(); await c08_ecrire(S, {n:'0,6', k:2, calc:`0,6 ${c08_op(2)}`}, 'À toi. Écris le résultat.');
    S.note('0,6 × 100 = 60. Un zéro garde la place des unités. Le zéro de devant ne sert plus.'); await S.suite();
    await c08_ligne(S, '2', -2, {q:'Et 2 ÷ 100 ? Quelle est la ligne « après » ?', opts:['0,02', '0,2', '200'],
      oui:'La virgule est 2 chiffres plus tôt. Avant le 2, il n’y a plus de chiffre : des zéros gardent la place.', non:r => r === 'x1' ? '0,2, c’est 2 ÷ 10. Il faut encore ÷ 10 : 0,02. Des zéros gardent la place.' : '200, c’est plus grand que 2 : mauvais côté. ÷ 100 rend plus petit. Des zéros gardent la place : 0,02.'});
    S.vide(); await c08_ecrire(S, {n:'8', k:-2, calc:`8 ${c08_op(-2)}`}, 'À toi. Écris le résultat.');
    S.note('8 ÷ 100 = 0,08. On lit : 8 centièmes. Plus petit que 8 : le sens est bon.'); await S.suite(); }, undefined, 'cahier2'),
  /* Changer d'unité. D'abord ce qu'est un centimètre (le mètre coupé en 100, comme l'euro en centimes). Puis l'idée dure : unité plus petite, il en faut plus. Il choisit × ou ÷ avant de calculer. */
  sc([], async S => { const R = c08_regle(S); $('vif').className = 'gros';
    S.ask('Voici 1 mètre : à peu près un grand pas. Coupe-le en 10.'); await S.bouton('Couper en 10'); R.coupe(10); S.vif('10 parts');
    S.ask('Recoupe chaque part en 10.'); await S.bouton('Recouper en 10'); R.coupe(100); S.vif('100 petites parts');
    S.ask('100 petites parts.', true); S.note('Une petite part : 1 <b>centimètre</b>. Centi veut dire « coupé en 100 », comme le centime. On écrit : 1 m = 100 cm.'); await S.suite();
    S.vide(); c08_planche(S, 0);
    await quest(S, {q:'Tu mesures une planche en mètres, puis en centimètres. En centimètres, tu trouves…', opts:[{h:'Un nombre plus grand', v:'b'}, {h:'Un nombre plus petit', v:'x1'}, {h:'Le même nombre', v:'x2'}], fixe:true, apres:() => { S.svg.textContent = ''; c08_planche(S, 1); },
      oui:'Le centimètre est petit : il en faut beaucoup. Donc le nombre est plus grand.', non:r => r === 'x1' ? 'Le centimètre est plus petit, oui. Mais alors il en faut plus pour couvrir la planche : le nombre grandit.' : 'La planche ne change pas. Mais le centimètre est plus petit que le mètre. Il en faut plus : le nombre grandit.'});
    await quest(S, {q:'La planche mesure 1,5 m. Dans chaque mètre : 100 centimètres. Pour l’avoir en centimètres, tu fais…', opts:['× 100', '÷ 100', '× 10'],
      oui:'100 centimètres dans chaque mètre : le nombre devient 100 fois plus grand. × 100.', non:r => r === 'x1' ? '÷ 100 rendrait le nombre plus petit. Or il faut plus de centimètres que de mètres : × 100.' : '× 10, ce serait pour 10 parts dans 1 mètre. Il y en a 100 : × 100.'});
    S.vide(); await c08_glisser(S, {n:'1,5', but:2, g:3, dc:2, zeros:'eleve'}, 'Fais 1,5 × 100. Pense au zéro.');
    S.note('1,5 × 100 = 150. Donc 1,5 m = 150 cm.'); await S.suite();
    S.vide(); c08_planche(S, 2); S.ask('Vérifie sur la planche.'); S.note('1 mètre : 100 cm. Un demi-mètre : 50 cm. En tout : 150 cm. C’est bien plus grand que 1,5.'); await S.suite(); }, undefined, 'metre'),
  /* 5. L'autre sens : des grammes aux kilos (÷ 1 000, fait à la main, et 0,250 = 0,25 est dit). Puis des kilos aux grammes. À chaque fois : plus grand ou plus petit ? puis × ou ÷ ? puis le calcul. */
  sc([], async S => { const M = c08_esp(1000);
    S.svg.append(tx(170, 160, '🧈', 'ico', 96), tx(170, 240, '250 g de beurre', 'etiq', 22));
    await quest(S, {q:'Une plaquette de beurre : 250 g. En kilos, tu trouves…', opts:[{h:'Un nombre plus petit', v:'b'}, {h:'Un nombre plus grand', v:'x1'}, {h:'Le même nombre', v:'x2'}], fixe:true, apres:() => { S.svg.textContent = ''; c08_kilo(S, 250, '250 grammes de beurre'); },
      oui:'Le kilo est gros : il en faut peu. Ici, même pas 1 kilo entier. Donc le nombre est plus petit.', non:r => r === 'x1' ? 'Plus de 250 kilos de beurre ? C’est le poids de 3 grandes personnes. Le kilo est gros : il en faut peu.' : 'Le beurre ne change pas. Mais le kilo est plus gros que le gramme : il en faut moins.'});
    await quest(S, {q:`Il faut ${M} grammes pour faire 1 kilo. Pour passer des grammes aux kilos, tu fais…`, opts:[`÷ ${M}`, `× ${M}`, '÷ 100'],
      oui:`${M} grammes ne font qu’1 kilo : le nombre devient ${M} fois plus petit. ÷ ${M}.`, non:r => r === 'x1' ? `× ${M} rendrait le nombre plus grand. Or il faut moins de kilos que de grammes : ÷ ${M}.` : `÷ 100, ce serait pour 100 grammes dans 1 kilo. Il y en a ${M} : ÷ ${M}.`});
    S.vide(); await c08_glisser(S, {n:'250', but:-3, g:3, dc:3, zeros:'eleve'}, `Fais 250 ÷ ${M}. Pense au zéro.`);
    S.note(`250 ÷ ${M} = 0,250. Et 0,250 = 0,25 : le zéro du bout ne change rien. Donc 250 g = 0,25 kg : un quart de kilo.`); await S.suite();
    S.vide(); c08_gros(S, '3,2 kg', `1 kilo = ${M} grammes`);
    await quest(S, {q:'Un chat pèse 3,2 kg. En grammes, le nombre sera…', opts:[{h:'Plus grand', v:'b'}, {h:'Plus petit', v:'x'}], fixe:true, oui:'Le gramme est tout petit : il en faut beaucoup. Donc le nombre est plus grand.'});
    await quest(S, {q:`Dans chaque kilo : ${M} grammes. Tu fais…`, opts:[`× ${M}`, `÷ ${M}`, '× 100'], oui:`${M} grammes dans chaque kilo : ${M} fois plus. × ${M}.`, non:r => r === 'x1' ? `÷ ${M} rendrait le nombre plus petit. Or il faut plus de grammes que de kilos.` : `× 100, ce serait pour 100 grammes dans 1 kilo. Il y en a ${M}.`});
    S.vide(); delete S.svg.dataset.vb; await c08_glisser(S, {n:'3,2', but:3, g:4, dc:2, zeros:'eleve'}, `Fais 3,2 × ${M}. Pense aux zéros.`);
    S.note(`3,2 × ${M} = ${c08_fois('3,2', 3)}. Donc 3,2 kg = ${c08_fois('3,2', 3)} g. Deux zéros gardent la place des dizaines et des unités.`); await S.suite(); }),
  /* Encore des unités, avec moins d'aide : il choisit l'opération, puis il écrit le résultat seul. Et il apprend à se relire : « est-ce possible ? » */
  sc([], async S => { const M = c08_esp(1000);
    c08_gros(S, '85 cm', '1 m = 100 cm');
    await quest(S, {q:'85 cm, en mètres. Le mètre est plus gros que le centimètre. Tu fais…', opts:['÷ 100', '× 100', `÷ ${M}`],
      oui:'Le mètre est plus gros : il en faut moins. Et 100 centimètres font 1 mètre : ÷ 100.', non:r => r === 'x1' ? '× 100 rendrait le nombre plus grand. Or il faut moins de mètres que de centimètres : ÷ 100.' : `÷ ${M}, ce serait pour ${M} centimètres dans 1 mètre. Il y en a 100 : ÷ 100.`});
    S.vide(); await c08_ecrire(S, {n:'85', k:-2, titre:'85 cm, en mètres : 85 ÷ 100', unite:'m'}, 'Écris 85 cm en mètres.');
    S.note('85 ÷ 100 = 0,85. Donc 85 cm = 0,85 m : un peu moins qu’1 mètre.'); await S.suite();
    S.vide(); c08_gros(S, '2,5 km', `1 km = ${M} m`);
    await quest(S, {q:`Le collège est à 2,5 km. 1 kilomètre, c’est ${M} mètres. En mètres, tu fais…`, opts:[`× ${M}`, `÷ ${M}`, '× 100'],
      oui:`Le mètre est plus petit que le kilomètre : il en faut plus. ${M} fois plus : × ${M}.`, non:r => r === 'x1' ? `÷ ${M} rendrait le nombre plus petit. Or il faut plus de mètres que de kilomètres.` : `× 100, ce serait pour 100 mètres dans 1 kilomètre. Il y en a ${M}.`});
    S.vide(); await c08_ecrire(S, {n:'2,5', k:3, titre:`2,5 km, en mètres : 2,5 × ${M}`, unite:'m'}, 'Écris 2,5 km en mètres.');
    S.note(`2,5 × ${M} = ${c08_fois('2,5', 3)}. Donc 2,5 km = ${c08_fois('2,5', 3)} m.`); await S.suite();
    S.vide(); c08_gros(S, '1,62 m = 16,2 cm ?', 'la copie de Tom', 32);
    await quest(S, {q:'Léo mesure 1,62 m. Tom écrit : « ça fait 16,2 cm ». C’est possible ?', opts:[{h:'Non : 16 cm, c’est un stylo', v:'b'}, {h:'Oui', v:'x'}], fixe:true,
      oui:'16 cm, c’est la taille d’un stylo, pas d’un enfant. En centimètres, il en faut 100 fois plus : 162 cm. Relis-toi toujours : « est-ce possible ? »'}); }, undefined, 'unites2'),
  /* 6. Dans sa vie : trois situations, trois calculs qu'il écrit seul. S'il bloque, il peut rouvrir le tableau sur son nombre. */
  sc([], async S => {
    S.svg.append(tx(170, 150, '⛽', 'ico', 90), tx(170, 226, '1,859 € le litre', 'etiq', 21)); cadre(S, 50, 250);
    S.ask('À la pompe à essence : 1,859 € le litre.'); S.note('Au magasin, un prix a 2 chiffres après la virgule. À la pompe, il en a 3 : on compte aussi les millièmes d’euro.'); await S.suite(); $('note').textContent = ''; $('note').className = '';
    await quest(S, {q:'Tu prends 10 litres d’essence. Pour trouver le prix, tu fais…', opts:['Multiplier : 1,859 × 10', 'Diviser : 1,859 ÷ 10', 'Ajouter : 1,859 + 10'],
      oui:'10 litres : 10 fois le prix d’un litre. On multiplie par 10.', non:r => r === 'x1' ? 'Diviser rendrait le prix plus petit. Or 10 litres coûtent plus cher qu’un seul : on multiplie.' : 'Ajouter 10, ce serait ajouter 10 euros. Ici, on prend 10 fois le prix d’un litre.'});
    S.vide(); await c08_ecrire(S, {n:'1,859', k:1, titre:'10 litres à 1,859 € : 1,859 × 10', unite:'€'}, '10 litres à 1,859 € le litre. Tu paies… Écris le prix.');
    S.note('1,859 × 10 = 18,59. Tu paies 18,59 €. Tous les chiffres ont glissé d’une colonne.'); await S.suite();
    S.vide(); await c08_ecrire(S, {n:'0,02', k:2, titre:'2 centimes : 0,02 €. Calcule 0,02 × 100', unite:'€'}, '100 pièces de 2 centimes. Ça fait combien d’euros ? Écris.');
    S.note('0,02 × 100 = 2. 100 pièces de 2 centimes : 2 €. Tu peux le vérifier avec ta tirelire.'); await S.suite();
    S.vide(); S.svg.append(tx(170, 150, '🎫', 'ico', 90), tx(170, 226, '10 tickets : 17,50 €', 'etiq', 21)); cadre(S, 50, 250);
    await quest(S, {q:'Un carnet de 10 tickets de bus coûte 17,50 €. Pour trouver le prix d’un seul ticket, tu fais…', opts:['Diviser : 17,5 ÷ 10', 'Multiplier : 17,5 × 10', 'Enlever : 17,5 − 10'],
      oui:'Un ticket : le prix du carnet partagé en 10. On divise par 10.', non:r => r === 'x1' ? 'Multiplier rendrait le prix plus grand. Or un seul ticket coûte moins cher que le carnet : on divise.' : 'Enlever 10, ce serait enlever 10 euros. Ici, on partage le prix en 10 parts égales.'});
    S.vide(); await c08_ecrire(S, {n:'17,5', k:-1, titre:'10 tickets : 17,50 €. Calcule 17,5 ÷ 10', unite:'€'}, 'Un seul ticket coûte… Écris le prix.');
    S.note('17,5 ÷ 10 = 1,75. Un ticket : 1,75 €. C’est bien plus petit que 17,50 €.'); await S.suite(); })
];
/* Le défi : 8 questions, dont 5 où il produit lui-même le résultat (clavier ou tableau, zéros compris). Jamais les nombres de la leçon. */
const c08_defiClavier = (S, o, phrase, pq) => { const A = c08_clavier(S, Object.assign({aide:false}, o)); return uneFois(S, A, phrase, () => (A.val() ? c08_faute(A.val(), o) + ' ' : '') + pq + ` ${o.n} ${c08_op(o.k)} = ${A.att}.` + (o.unite === '€' && /,\d$/.test(A.att) ? ` En euros : ${A.att}0 €.` : '')); };
const c08_defiTableau = (S, n, k, g, dc, pq) => { const A = c08_glisse(S, {n, but:k, g, dc, zeros:'eleve', muet:true}); return uneFois(S, A, `Calcule ${n} ${c08_op(k)} dans le tableau. Faut-il un zéro ?`, () => (A.k() === 0 ? 'Les chiffres n’avaient pas bougé. ' : A.k() !== k ? `Tu avais fait ${n} ${c08_op(A.k())}. ` : A.manque() ? 'Bien glissé. Mais il manquait un zéro. ' : 'Bien glissé. Mais il y avait un zéro en trop. ') + `${n} ${c08_op(k)} = ${c08_fois(n, k)}. ${plu(Math.abs(k), 'glissade')} vers la ${k > 0 ? 'gauche' : 'droite'}. ${pq}`); };
const D10 = [
  QD('Multiplier par 10', 1, S => { const n = pick(['2,08', '8,3', '0,64', '15,3', '3,9']); return c08_defiClavier(S, {n, k:1, calc:`${n} × 10`}, 'Écris le résultat.', 'Multiplier par 10 : chaque chiffre glisse d’une colonne vers la gauche.'); }),
  QD('Diviser par 10', 2, S => { const n = pick(['30,6', '52,4', '9,4', '81,2']); return c08_defiClavier(S, {n, k:-1, calc:`${n} ÷ 10`}, 'Écris le résultat.', 'Diviser par 10 : chaque chiffre glisse d’une colonne vers la droite.'); }),
  QD('Multiplier par 100 ou par 1 000', 3, S => { const [n, k, g, dc] = pick([['3,07', 2, 3, 3], ['1,3', 2, 3, 2], ['0,008', 3, 2, 3], ['4,5', 3, 4, 2], ['0,7', 2, 2, 2]]); return c08_defiTableau(S, n, k, g, dc, 'Un zéro garde la place de chaque colonne vide entre les chiffres et la virgule.'); }),
  QD('Diviser un nombre entier', 'div100', S => { const [n, k, g, dc] = pick([['64', -2, 3, 2], ['9', -1, 2, 2], ['3', -2, 2, 2], ['85', -1, 3, 2], ['52', -3, 3, 3]]); return c08_defiTableau(S, n, k, g, dc, 'La virgule d’un nombre entier est cachée juste après les unités.'); }),
  QD('Le piège du zéro au bout', 'zero', S => { const n = pick(['4,7', '3,6', '2,8', '12,4']), [E, D] = n.split(',');
    return qcm(S, {avant:() => c08_gros(S, `10 fois ${n}`), q:`Lequel vaut 10 fois ${n} ?`, opts:[c08_fois(n, 1), n + '0', E + '0,' + D], apres:() => { c08_glisse(S, {n, but:1, k0:1, g:3, dc:2, stat:true}); },
      pq:`10 fois ${n} : chaque chiffre glisse d’une colonne vers la gauche. ${c08_fois(n, 1)}.`, non:r => r === 'x1' ? `${n}0, c’est encore ${n} : après la virgule, un zéro au bout ne change rien. 10 fois ${n}, c’est ${c08_fois(n, 1)}.` : `Tous les chiffres glissent, pas seulement ceux d’avant la virgule. 10 fois ${n}, c’est ${c08_fois(n, 1)}.`}); }),
  QD('Choisir le bon sens', 'sens', S => { const [n, k] = pick([['0,8', -1], ['6,9', -1], ['0,06', 1], ['3,7', 1], ['74', -1]]), gd = k > 0 ? 'grand' : 'petit', res = c08_fois(n, k);
    return qcm(S, {avant:() => c08_gros(S, `${n} ${c08_op(k)}`), q:`${n} ${c08_op(k)} : le résultat ?`, opts:[res, c08_fois(n, -k), n.includes(',') ? n + '0' : n + ',0'], apres:() => { c08_glisse(S, {n, but:k, k0:k, g:3, dc:3, stat:true}); },
      pq:`${c08_op(k)} rend plus ${gd} : les chiffres glissent vers la ${k > 0 ? 'gauche' : 'droite'}. ${n} ${c08_op(k)} = ${res}.`, non:r => r === 'x1' ? `${c08_fois(n, -k)}, c’est plus ${k > 0 ? 'petit' : 'grand'} que ${n}. Or ${c08_op(k)} rend plus ${gd}. ${n} ${c08_op(k)} = ${res}.` : `Après la virgule, un zéro au bout ne change rien : c’est encore ${n}. ${n} ${c08_op(k)} = ${res}.`}); }),
  QD('Mètres, centimètres, kilos, grammes', 'metre', S => { const M = c08_esp(1000), q = pick([{q:'1,75 m', n:'1,75', k:2, u:'cm', mot:'centimètres', rel:'1 m = 100 cm', pq:'Le centimètre est plus petit que le mètre : il en faut plus.'}, {q:'60 cm', n:'60', k:-2, u:'m', mot:'mètres', rel:'1 m = 100 cm', pq:'Le mètre est plus gros que le centimètre : il en faut moins.'},
      {q:'450 g', n:'450', k:-3, u:'kg', mot:'kilos', rel:`1 kg = ${M} g`, pq:'Le kilo est plus gros que le gramme : il en faut moins.'}, {q:'1,2 kg', n:'1,2', k:3, u:'g', mot:'grammes', rel:`1 kg = ${M} g`, pq:'Le gramme est plus petit que le kilo : il en faut plus.'}, {q:'3,4 km', n:'3,4', k:3, u:'m', mot:'mètres', rel:`1 km = ${M} m`, pq:'Le mètre est plus petit que le kilomètre : il en faut plus.'}]);
    return c08_defiClavier(S, {n:q.n, k:q.k, titre:q.rel, unite:q.u}, `Écris ${q.q} en ${q.mot}.`, q.pq); }),
  QD('Les prix de la vie', 6, S => { const q = pick([{t:'10 baguettes à 1,15 € chacune. Tu paies… Écris le prix.', n:'1,15', k:1, titre:'10 baguettes à 1,15 €'}, {t:'100 timbres à 1,39 € chacun. Tu paies… Écris le prix.', n:'1,39', k:2, titre:'100 timbres à 1,39 €'},
      {t:'27,60 € à partager entre 10 amis. Chacun paie… Écris le prix.', n:'27,6', k:-1, titre:'27,60 € pour 10 amis'}, {t:'Un paquet de 10 stylos coûte 12,50 €. Un seul stylo coûte… Écris le prix.', n:'12,5', k:-1, titre:'10 stylos : 12,50 €'}]);
    return c08_defiClavier(S, {n:q.n, k:q.k, titre:q.titre, unite:'€'}, q.t, q.k > 0 ? 'Plusieurs fois le même prix : on multiplie.' : 'Partager en 10 : on divise par 10.'); })
];
