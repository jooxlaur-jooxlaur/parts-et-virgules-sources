/* ═════════ PUISSANCES DE 10 — refait d'après l'audit élève (A22-01 à A22-34) ═════════
   Le fil : 10³, c'est le 10 écrit 3 fois dans la multiplication (une caisse de sucres qu'on remplit) → × 10³ : 3 glissades → l'escalier ÷ 10 mène à 10⁰, puis 10⁻¹
   → les mots kilo, méga, giga, centi, milli → la notation scientifique (je divise, puis je rattrape) → on ajoute les exposants (on ajoute les glissades).
   Les erreurs visées : 10³ = 30 ; 10⁻² sous zéro ; « l'exposant compte les zéros » même avec un nombre devant.
   Le tableau est celui du chapitre 8 (mêmes mots, mêmes boutons, « la virgule ne bouge pas »). Outils : préfixe c22_. */
const C22_CSS = `.c22arc{fill:none;stroke:var(--accent);stroke-width:2.2;stroke-linecap:round}.c22pt{fill:var(--accent)}.c22nb{font-family:var(--corps);font-weight:700;fill:var(--accent);text-anchor:middle}
.c22g2{fill:var(--fond2,#F1F4FA)}.c22m{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}.c22m.ici{stroke:var(--accent);stroke-width:3}.c22m.vide{stroke-dasharray:5 5;fill:none}
.c22f{fill:#FFFDF8;stroke:#A9977C;stroke-width:1}.c22h{fill:#F3E9D6;stroke:#A9977C;stroke-width:1}.c22d{fill:#E6D8BD;stroke:#A9977C;stroke-width:1}
.c22axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round}.c22o{fill:var(--haut)}.c22v{fill:var(--cent)}.c22z{stroke:var(--bas);stroke-width:4}
.c22cle{fill:var(--accent)}.c22t{fill:#5B4E3A}
.c22case{fill:var(--carte);stroke:var(--accent);stroke-width:2.5}`;
const c22_css = () => { if(!$('c22css')) document.head.append(h('style', {id:'c22css'}, C22_CSS)); };
lexAjoute('million', 'millions?', 'Un million', 'Mille fois mille : 1 000 000. Un 1 suivi de 6 zéros.');
lexAjoute('milliard', 'milliards?', 'Un milliard', 'Mille millions : 1 000 000 000. Un 1 suivi de 9 zéros.');
lexAjoute('millionieme', 'millionièmes?', 'Un millionième', 'Une part quand on coupe en un million. C’est un million de fois plus petit.');
lexAjoute('notationsci', 'notation scientifique', 'La notation scientifique', 'Un nombre avec un seul chiffre avant la virgule, de 1 à 9, multiplié par une puissance de 10. 32 000 s’écrit 3,2 × 10⁴.');
lexAjoute('octet', 'octets?|gigaoctets?|mégaoctets?', 'Un octet', 'Une toute petite case dans la mémoire d’un téléphone. Une lettre d’un message prend à peu près 1 octet.');

/* 10 avec son exposant, toujours écrit (10¹ et 10⁰ aussi) */
const c22_P = e => '10' + sup(e);
/* un nombre groupé par 3, qui ne se coupe pas en fin de ligne : « 150 000 000 », « 0,000 002 » */
const c22_esp = t => { const [e, d] = String(t).replace(/[\s\u00a0]/g, '').split(','); return e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (d !== undefined ? ',' + (d.length > 4 ? d.replace(/(\d{3})(?=\d)/g, '$1\u00a0') : d) : ''); };
/* « 2,5 », 3 → « 2 500 » : on déplace les chiffres, sans calcul à virgule (pas d'arrondi) */
const c22_fois = (n, k) => { let [e, d = ''] = String(n).replace(/[\s\u00a0]/g, '').split(','); while(k > 0){ e += d[0] || '0'; d = d.slice(1); k--; } while(k < 0){ d = (e.slice(-1) || '0') + d; e = e.slice(0, -1); k++; } e = e.replace(/^0+(?=\d)/, '') || '0'; d = d.replace(/0+$/, ''); return c22_esp(d ? e + ',' + d : e); };
const c22_val = e => c22_fois('1', e);
const c22_ec = t => `<span class="nw">${String(t).replace(/ /g, '\u00a0')}</span>`;
const c22_sens = d => d > 0 ? 'gauche' : 'droite';
/* un texte du dessin avec de vrais exposants, assez gros pour être lus */
function c22_t(x, y, str, cls, z){ z = z || 17; const t = tx(x, y, '', cls, z); let haut = false;
  String(str).split(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/).forEach((m, i) => { if(!m) return; const ex = i % 2 === 1, p = s('tspan', {}); if(ex){ p.setAttribute('dy', -z*.36); p.setAttribute('font-size', z*.74); } else if(haut) p.setAttribute('dy', z*.36);
    haut = ex; p.textContent = ex ? [...m].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') : m; t.append(p); }); return t; }
const c22_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.at = null; };
const c22_vide = S => { S.vide(); c22_css(); S.svg.classList.add('stable'); };
async function c22_dis(S, ask, note, info){ S.ask(ask, !!note); if(note) S.note(note, info); await S.suite(); c22_net(S); }
async function c22_q(S, o, liste){ const p = quest(S, o); if(liste){ $('ans').classList.add('long'); lie.serre && lie.serre(); } const r = await p; c22_net(S); return r; }
const c22_liste = p => { $('ans').classList.add('long'); lie.serre && lie.serre(); return p; };      // les grands nombres : une réponse par ligne

/* ───── le tableau à glissades, avec les puissances ─────
   o = {n, but, g, dc, neg (les colonnes 10⁰, 10⁻¹… portent leur puissance : seulement après l'escalier), k0, stat, muet, bas, on, sansAt}
   Au-dessus de chaque colonne : la puissance ET le mot. Les flèches comptent les glissades : 1, 2, 3… L'exposant du calcul, lui, n'est jamais écrit à la place de l'élève. */
const C22_NOMS = {9:'milliards', 6:'millions', 5:'centaines de mille', 4:'dizaines de mille', 3:'milliers', 2:'centaines', 1:'dizaines', 0:'unités', '-1':'dixièmes', '-2':'centièmes', '-3':'millièmes', '-6':'millionièmes'};
function c22_glisse(S, o){ c22_css(); const G = o.g, Dc = o.dc === undefined ? 3 : o.dc, NC = G + Dc, W = Math.min(58, 312/NC), X0 = (340 - NC*W)/2, large = NC >= 9 || G > 6, serre = W < 56, [ent, decs = ''] = String(o.n).replace(/[\s\u00a0]/g, '').split(','), c0 = Array(NC).fill('');
  ent.split('').forEach((c, i) => { c0[G - ent.length + i] = c; }); decs.split('').forEach((c, i) => { c0[G + i] = c; });
  const a = c0.findIndex(c => c && c !== '0'), b = NC - 1 - c0.slice().reverse().findIndex(c => c && c !== '0'), sig = c0.slice(a, b + 1), L = sig.length, kmin = b - (NC - 1), kmax = a, cx = i => X0 + i*W + W/2, fz = Math.min(38, W*.82), yP = 54;
  const g = s('g', {class:'glisse'}), fonds = s('g'), arcs = s('g'), zs = s('g'), haut4 = !large && G > 4 ? G - 4 : 0, yT = yP + (large ? 22 : serre ? 37 + 14*haut4 : 22), hc = haut4 ? 40 : 52, yM = yT + 24, yB = yM + hc, yc = yM + hc/2 + fz*.36; g.append(fonds);
  for(let i = 0; i < NC; i++){ const e = G - 1 - i, x = cx(i), cls = 'etiq' + (e >= 0 ? '' : ' ' + (['fh', 'fc', 'fm'][-e - 1] || 'doux'));
    fonds.append(s('rect', {x:X0 + i*W, y:yT, width:W, height:yB - yT, class:'gcol' + (e < 0 ? ' dec' : '')}));
    g.append(e >= 1 || o.neg ? c22_t(x, yP, c22_P(e), cls, W < 40 && e < 0 ? 13.5 : W < 36 ? 14.5 : 16) : tx(x, yP, c22_val(e), cls, 14));
    const nm = C22_NOMS[e]; if(nm && (!large || e % 3 === 0)){ const z = large ? 12 : serre ? 13 : Math.min(13, W/5), rang = large || !serre ? 0 : haut4 === 1 && e === 3 ? 2 : haut4 === 2 && e === 4 ? 2 : i % 2;      // « dizaines de mille » tient sur deux lignes ; le voisin descend d'une ligne
      nm.replace(' de mille', '|de mille').split('|').forEach((m, j) => { const w = m.length*z*.29; g.append(tx(Math.max(w + 2, Math.min(338 - w, x)), yP + 16 + 14*(rang + j), m, cls, z)); }); } }
  g.append(s('line', {x1:X0, y1:yM, x2:X0 + NC*W, y2:yM, class:'c08sep'}));
  c0.forEach((c, i) => { if(c !== '' && i >= Math.min(a, G - 1)) g.append(tx(cx(i), yT + 18, c, 'c08fant', 16)); });
  const ch = sig.map(d => { const t = s('text', {x:0, y:yc, class:'gch', style:`font-size:${fz}px;transition:transform .45s cubic-bezier(.3,1.1,.5,1)`}); t.textContent = d; return t; }), xv = X0 + G*W;
  g.append(arcs, zs, ...ch); if(Dc) g.append(s('line', {x1:xv, y1:yT, x2:xv, y2:yB + 12, class:'gvirg'}), tx(Math.max(96, Math.min(244, xv)), yB + 28, 'la virgule ne bouge pas', 'etiq doux', 13.5));
  S.svg.append(g); S.svg.classList.add('stable'); const H = yB + (Dc ? 38 : 16) + (o.bas || 0); cadre(S, 0, H);
  let k = o.k0 || 0, but = o.but, dep = k, libre = !o.stat, montre = false, nr = 0;
  const besoin = () => { const f = a - k, l = f + L - 1, z = []; for(let i = l + 1; i <= G - 1; i++) z.push(i); for(let i = G - 1; i < f; i++) z.push(i); return z; };
  const lit = () => c22_fois(o.n, k), bg = h('button', {'aria-label':'Faire glisser les chiffres d’une colonne vers la gauche'}, '← à gauche'), bd = h('button', {'aria-label':'Faire glisser les chiffres d’une colonne vers la droite'}, 'à droite →');
  const maj = () => { ch.forEach((t, j) => { t.style.transform = `translateX(${cx(a - k + j)}px)`; }); zs.textContent = ''; besoin().forEach(i => { const t = tx(cx(i), yc, '0', 'gch gz'); t.style.fontSize = fz + 'px'; zs.append(t); });
    arcs.textContent = ''; const d = Math.sign(k); for(let j = 1; j <= Math.abs(k); j++){ const x1 = cx(a - d*(j - 1)), x2 = cx(a - d*j), xm = (x1 + x2)/2, y = yP - 17, v = Math.sign(x2 - x1); arcs.append(s('path', {d:`M${x1 + v*2},${y} Q${xm},${y - 20} ${x2 - v*2},${y}`, class:'c22arc'}), s('path', {d:`M${x2 - v*2},${y + 1} l${-v*8},-2 l${v*5},-7Z`, class:'c22pt'}), tx(xm, y - 14, j, 'c22nb', 14)); }
    if(!o.muet && !o.stat) S.vif(k ? `<span class="nw">${plu(Math.abs(k), 'glissade')} ${dep ? 'depuis\u00a0' + o.n : 'à\u00a0' + c22_sens(k)}\u00a0:</span> <span class="nw">${lit()}</span>` : c22_esp(o.n));
    bg.disabled = !libre || k >= kmax; bd.disabled = !libre || k <= kmin; if(o.on) o.on(k); };
  const boutons = () => { $('outils').hidden = false; $('outils').append(h('div', {class:'recol'}, bg, bd)); if(!o.muet) $('vif').className = 'gros'; };
  bg.onclick = () => { if(libre && k < kmax){ k++; maj(); } }; bd.onclick = () => { if(libre && k > kmin){ k--; maj(); } };
  if(!o.stat){ boutons(); const sv = S.svg; let x0 = null, kk = 0; sv.classList.add('drag');
    sv.onpointerdown = e => { if(!libre) return; x0 = S.x(e); kk = k; try { sv.setPointerCapture(e.pointerId); } catch(_){} }; sv.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(kmin, Math.min(kmax, kk + Math.round((x0 - S.x(e))/W))); if(v !== k){ k = v; maj(); } }; sv.onpointerup = sv.onpointercancel = () => { x0 = null; }; }
  const A = {k:() => k, lit, yB, H, n:o.n, but:() => but, dep:() => dep, avant:() => { const e = lit().split(',')[0].replace(/\u00a0/g, ''); return e === '0' ? 0 : e.length; },
    pose(v){ k = Math.max(kmin, Math.min(kmax, v)); maj(); }, async va(v){ while(k !== v){ await S.wait(450); k += Math.sign(v - k); maj(); } await S.wait(450); },
    /* on repart d'où on est, vers un autre but */
    vise(v){ but = v; dep = k; libre = true; montre = false; boutons(); S.at = A; maj(); },
    ok:() => k === but, gagne(){ montre = true; A.pose(but); },
    rate(){ if(montre){ montre = false; A.pose(dep); return; } nr++; const d = but - dep, L = (nr % 2 ? [dep - Math.sign(d), but - Math.sign(d), but + Math.sign(d)] : [but - Math.sign(d), dep]).filter(v => v >= kmin && v <= kmax && v !== but); A.pose(L[0]); },
    hasard(){ A.pose(kmin + Math.floor(Math.random()*(kmax - kmin + 1))); }, fige(){ libre = false; maj(); }};
  maj(); if(!o.sansAt && !o.stat) S.at = A; return A; }
/* le geste complet. Les aides partent de ce qu'il a sous les yeux. op : ce qu'on fait (« × 10³ ») */
async function c22_glisser(S, A, phrase, op){ const but = A.but(), dep = A.dep(), d = but - dep, N = Math.abs(d), n = c22_esp(A.n), q = op || `Faire × ${c22_P(but)}`, un = d > 0 ? '× 10' : '÷ 10', de = c22_fois(A.n, dep);
  await essaie(S, A, {but:phrase,
    nomme:() => { const f = A.k() - dep; if(!f) return `Les chiffres n’ont pas encore bougé. ${c22_ec(q)}, c’est ${c22_ec(un)}, ${N} fois de suite.`;
      if(Math.sign(f) !== Math.sign(d)) return `Là, c’est ${A.lit()} : plus ${f > 0 ? 'grand' : 'petit'} que ${de}. ${c22_ec(q)}, ça rend plus ${d > 0 ? 'grand' : 'petit'}. Glisse dans l’autre sens.`;
      return `Là, c’est ${A.lit()}. ${dep ? `Depuis ${de}, tu` : 'Tu'} as fait ${plu(Math.abs(f), 'glissade')}. Il en faut ${N}.`; },
    indice:() => `${c22_ec(q)}, c’est ${c22_ec(un)}, ${N} fois de suite : ${plu(N, 'glissade')} vers la ${c22_sens(d)}. ${dep ? `La dernière flèche portera le numéro ${Math.abs(but)}.` : 'Compte les flèches au-dessus du tableau.'}`,
    montre:`${plu(N, 'glissade')} vers la ${c22_sens(d)} : ${c22_fois(A.n, but)}.`}); $('outils').textContent = ''; S.at = null; return A; }

/* un compteur qui sait écrire « −3 » */
function c22_compteur(o){ let val = o.val, bloc = false; const moins = h('button', {class:'rond', id:'moins', 'aria-label':'Un de moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'Un de plus : ' + o.mot}, '+'), out = h('output', {id:'nparts'}); $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, o.mot)), plus));
  const maj = () => { out.textContent = val < 0 ? '−' + -val : val; moins.disabled = bloc || val <= o.min; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(o.min, Math.min(o.max, x)); maj(); o.on(val); }; moins.onclick = () => set(val - 1); plus.onclick = () => set(val + 1); maj(); o.on(val);
  return {set, get val(){ return val; }, bloque(){ bloc = true; maj(); }}; }
/* « règle l'exposant » : en haut ce qu'il faut écrire, en bas son 10 avec l'exposant qu'il choisit */
function c22_regle(S, o){ c22_css(); S.svg.classList.add('stable'); const g = s('g'); S.svg.append(c22_t(170, 74, o.haut, 'etiq', Math.min(34, 560/o.haut.length)), tx(170, 112, '=', 'etiq doux', 26), s('rect', {x:105, y:128, width:130, height:76, rx:14, class:'c22case'}), g); cadre(S, 34, 220); let libre = true, montre = false, nr = 0;
  const c = c22_compteur({min:1, max:9, val:1, mot:'exposant', on:v => { g.textContent = ''; const t = tx(170, 186, '10', 'etiq', 46), e = s('tspan', {dy:-18, 'font-size':34, fill:'var(--accent)'}); e.textContent = v; t.append(e); g.append(t); }});
  const A = {val:() => c.val, ok:() => c.val === o.but, gagne(){ montre = true; c.set(o.but); }, rate(){ if(montre){ montre = false; c.set(1); return; } c.set(nr++ % 2 ? o.but + 1 : o.but - 1); }, hasard(){ c.set(1 + Math.floor(Math.random()*9)); }, fige(){ libre = false; c.bloque(); }}; S.at = A; return A; }
const c22_dix = n => Array(n).fill('10').join(' × ');

/* ───── la notation scientifique : il fait glisser, ET il choisit l'exposant qui rattrape ───── */
function c22_sci(S, o){ let c = null; const T = c22_glisse(S, {n:o.n, g:o.g, dc:o.dc, neg:true, muet:true, sansAt:true, bas:50, on:() => ligne()}), n = String(o.n).replace(/[\s\u00a0]/g, ''), [e, d = ''] = n.split(','), X = e === '0' ? -1 - d.search(/[1-9]/) : e.length - 1, but = -X, Gr = s('g'); S.svg.append(Gr); let montre = false, nr = 0;
  function ligne(){ if(!c) return; Gr.textContent = ''; const t = `${T.lit()} × ${c22_P(c.val)}`; Gr.append(c22_t(170, T.H - 14, t, 'etiq', Math.min(26, 540/t.length))); }
  c = c22_compteur({min:-6, max:9, val:0, mot:'exposant de 10', on:() => { if(c) ligne(); }}); ligne();
  const pose = (k, x) => { T.pose(k); c.set(x); }, vaut = () => c22_fois(T.lit(), c.val);
  const A = {X, but, k:T.k, ok:() => T.k() === but && c.val === X, gagne(){ montre = true; pose(but, X); }, rate(){ if(montre){ montre = false; pose(0, 0); return; } nr++ % 2 ? pose(but + Math.sign(X), X - Math.sign(X)) : pose(but, X - Math.sign(X)); }, hasard(){ T.hasard(); c.set(-6 + Math.floor(Math.random()*16)); }, fige(){ T.fige(); c.bloque(); },
    dit(){ const m = T.avant(), t = T.lit(); if(m > 1) return `Là, tu as ${t} : ${m} chiffres avant la virgule. Il en faut un seul.`; if(!m) return `Là, tu as ${t} : le chiffre de devant est 0. Il faut un chiffre de 1 à 9.`;
      return `${t}, c’est bon. Mais ${c22_ec(`${t} × ${c22_P(c.val)}`)}, c’est ${vaut()}. Il faut retrouver ${c22_esp(n)}.`; },
    aide(){ if(T.k() !== but) return `Le ${n.replace(/[,0]/g, '')[0]} doit arriver dans la colonne des unités, juste avant la virgule.`; const N = Math.abs(but); return but < 0 ? `Tu as fait ÷ 10, ${N} fois. Pour revenir : × 10, ${N} fois. L’exposant est ${N}.` : `Tu as fait × 10, ${N} fois. Pour revenir : ÷ 10, ${N} fois. L’exposant est −${N}.`; }};
  S.at = A; return A; }

/* ───── les dessins ───── */
/* des sucres : a en largeur, b en hauteur, c en profondeur */
function c22_sucres(S, a, b, c, mot){ c22_css(); const u = a > 1 ? 16 : 44, dx = u*.42, dy = u*.36, sv = S.svg, w = a*u + c*dx, hh = b*u + c*dy, x = (340 - w)/2, y = 232, g = s('g'); sv.textContent = ''; const P = (...L) => L.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ');
  const yh = y - b*u; for(let i = 0; i < a; i++) for(let j = 0; j < b; j++) g.append(s('rect', {x:x + i*u, y:y - (j + 1)*u, width:u, height:u, class:'c22f'}));
  for(let i = 0; i < a; i++) for(let q = 0; q < c; q++) g.append(s('polygon', {points:P([x + i*u + q*dx, yh - q*dy], [x + (i + 1)*u + q*dx, yh - q*dy], [x + (i + 1)*u + (q + 1)*dx, yh - (q + 1)*dy], [x + i*u + (q + 1)*dx, yh - (q + 1)*dy]), class:'c22h'}));
  for(let j = 0; j < b; j++) for(let q = 0; q < c; q++){ const X = x + a*u + q*dx, Y = y - j*u - q*dy; g.append(s('polygon', {points:P([X, Y], [X + dx, Y - dy], [X + dx, Y - dy - u], [X, Y - u]), class:'c22d'})); }
  sv.append(g, c22_t(170, 270, mot, 'etiq', 25)); sv.classList.add('stable'); cadre(S, 0, 286); }
/* l'escalier : à chaque marche vers le bas, ÷ 10. E.bas : la marche où il est ; E.cache : l'exposant de cette marche n'est pas encore dit */
function c22_escalier(S, hi, lo, bas){ c22_css(); S.svg.classList.add('stable'); const N = hi - lo + 1, H = Math.min(48, 250/N), g = s('g'), E = {bas, cacheE:false, cacheV:false}; S.svg.append(g); cadre(S, 0, N*H + 12);
  E.draw = () => { g.textContent = ''; for(let i = 0; i < N; i++){ const e = hi - i, x = 6 + i*(104/(N - 1)), y = 6 + i*H, vu = e >= E.bas, ici = e === E.bas; g.append(s('rect', {x, y, width:204, height:H - 5, rx:9, class:'c22m' + (ici ? ' ici' : vu ? '' : ' vide')}));
      if(vu){ const m = y + H/2 + 5; g.append((() => { if(!(ici && E.cacheE)) return c22_t(x + 46, m, c22_P(e), 'etiq', 23); const t = tx(x + 46, m, '10', 'etiq', 23), q = s('tspan', {dy:-8, 'font-size':17, fill:'var(--accent)'}); q.textContent = '?'; t.append(q); return t; })(), tx(x + 88, m, '=', 'etiq doux', 19), tx(x + 146, m, ici && E.cacheV ? '?' : c22_val(e), 'etiq', 22)); }
      if(vu && i < N - 1) g.append(tx(x + 227, y + H/2 + 7, '÷ 10', 'c22nb', 13)); } return E; };
  E.va = (b, ce, cv) => { E.bas = b; E.cacheE = !!ce; E.cacheV = !!cv; E.draw(); }; return E.draw(); }
/* où sont-ils ? de −10 à 10, avec zéro en bleu */
function c22_ligne(S, neg, pos, lp){ c22_css(); const px = v => 170 + v*14.5, y = 130; S.svg.append(s('line', {x1:14, y1:y, x2:326, y2:y, class:'c22axe'}), s('line', {x1:170, y1:y - 16, x2:170, y2:y + 16, class:'c22z'}), tx(170, y + 40, '0', 'etiq fb', 20), s('circle', {cx:px(neg), cy:y, r:8, class:'c22v'}), tx(px(neg) + 8, y + 40, rel(neg), 'etiq fc', 20), tx(px(1), y + 40, '1', 'etiq doux', 16), s('line', {x1:px(1), y1:y - 7, x2:px(1), y2:y + 7, class:'c22axe'}),
    s('circle', {cx:px(pos) + 2, cy:y, r:5, class:'c22o'}), s('path', {d:`M${px(pos) + 3},${y - 10} L196,${y - 44}`, class:'c22arc'}), c22_t(222, y - 54, lp, 'etiq fh', 22), tx(86, y + 72, '← sous zéro', 'etiq doux', 15), tx(254, y + 72, 'au-dessus de zéro →', 'etiq doux', 15)); S.svg.classList.add('stable'); cadre(S, 44, 222); }
/* des lignes écrites, l'une sous l'autre */
function c22_lignes(S, L, z, y0, pas){ c22_css(); S.svg.classList.add('stable'); L.forEach((t, i) => S.svg.append(c22_t(170, (y0 || 60) + i*(pas || 46), t, 'etiq', z || 26))); cadre(S, (y0 || 60) - (z || 26) - 14, (y0 || 60) + (L.length - 1)*(pas || 46) + 24); }
/* la liste des puissances, avec le nom de chaque nombre à côté */
function c22_noms(S, n, cache){ c22_css(); S.svg.textContent = ''; S.svg.classList.add('stable'); ['dix', 'cent', 'mille', 'dix mille', 'cent mille'].slice(0, n).forEach((m, i) => { const pas = n > 4 ? 38 : 46, y = 52 + i*pas; S.svg.append(c22_t(112, y, `10${'¹²³⁴⁵'[i]} = ${c22_val(i + 1)}`, 'etiq', 25), tx(270, y, cache && i === n - 1 ? '?' : m, i === n - 1 ? 'etiq fh' : 'etiq doux', 19)); }); cadre(S, 16, 52 + (n - 1)*(n > 4 ? 38 : 46) + 20); }
const c22_ico = (S, i, t, z) => { c22_css(); S.svg.append(typeof i === 'function' ? i() : tx(170, 146, i, 'ico', 92), c22_t(170, 214, t, 'etiq', z || 24)); S.svg.classList.add('stable'); cadre(S, 48, 234); };
/* une clé USB : le bout en métal avec ses deux trous, puis le corps */
const c22_cle = () => { const g = s('g'); g.append(s('rect', {x:76, y:92, width:52, height:44, rx:3, class:'c22d'}), s('rect', {x:88, y:102, width:9, height:9, class:'c22t'}), s('rect', {x:88, y:117, width:9, height:9, class:'c22t'}), s('rect', {x:126, y:80, width:138, height:68, rx:14, class:'c22cle'}), s('circle', {cx:244, cy:114, r:8, class:'c22f'})); return g; };
/* combien de zéros au bout d'un nombre entier */
const c22_zeros = t => t.includes(',') ? 0 : (t.replace(/\u00a0/g, '').match(/0*$/) || [''])[0].length;
/* le clavier du chapitre 8, avec un calcul écrit en puissances */
async function c22_ecrire(S, n, k, phrase){ c22_css(); const q = `${n} × ${c22_P(k)}`, A = c08_clavier(S, {n, k, titre:' '}); const t = [...S.svg.querySelectorAll('text')].find(x => x.textContent === ' '); if(t) t.replaceWith(c22_t(170, 34, q + ' =', 'etiq', 25));
  const gd = k > 0 ? 'grand' : 'petit', N = Math.abs(k), un = k > 0 ? '× 10' : '÷ 10';
  await essaie(S, A, {but:phrase, nomme:() => { const t = A.val(), x = c08_num(t), v = c08_num(n); if(!t) return 'Tu n’as encore rien écrit. Touche les chiffres.'; if(Math.abs(x - v) < 1e-9) return `${c22_esp(t)}, c’est encore ${n}. Il faut ${c22_ec(un)}, ${N} fois.`; if((x > v) !== (k > 0)) return `${c22_esp(t)}, c’est plus ${x > v ? 'grand' : 'petit'} que ${n}. Or ${c22_ec(`× ${c22_P(k)}`)} rend plus ${gd}.`; return `Ce n’est pas ${N} glissades. Faire ${c22_ec(`× ${c22_P(k)}`)}, c’est ${c22_ec(un)}, ${N} fois.`; },
    indice:`${plu(N, 'glissade')} vers la ${c22_sens(k)}. Tu peux toucher « Voir le tableau ».`, montre:`${c22_ec(q)} = ${c22_fois(n, k)}.`}); $('outils').textContent = ''; S.at = null; }

const CPU = [
  /* 0. Une caisse marquée 10³. Il parie, il remplit la caisse (10, puis 10 × 10, puis 10 × 10 × 10), puis on revient sur son pari. */
  async S => { const M = c22_val(3); c22_ico(S, '📦', '10³ sucres');
    const r = await c08_pari(S, 'Sur une caisse, il est écrit : 10³ sucres. Ton pari : combien de sucres ?', shuffle([M, '30', '13']), M);
    c22_sucres(S, 1, 1, 1, '1 sucre'); S.ask('On remplit la caisse pour savoir. Voici 1 sucre. Fais une rangée de 10.'); await S.bouton('× 10'); c22_sucres(S, 10, 1, 1, '10 sucres');
    await c22_q(S, {q:'On met 10 rangées de 10 sucres. Ça fait…', opts:['100', '20', '110'], apres:() => c22_sucres(S, 10, 10, 1, '10 × 10 = 100'), oui:'10 fois 10 sucres : 100 sucres. Une plaque.', non:r => r === 'x1' ? '20, ce serait 10 + 10 : deux rangées seulement. Ici, il y a 10 rangées : 100.' : 'Compte par rangées : 10, 20, 30… jusqu’à 10 rangées. Ça fait 100.'});
    await c22_q(S, {q:'On met 10 plaques de 100 sucres. Ça fait…', opts:[M, '200', '110'], apres:() => c22_sucres(S, 10, 10, 10, `10 × 10 × 10 = ${M}`), oui:`10 fois 100 sucres : ${M} sucres. La caisse est pleine.`, non:r => r === 'x1' ? `200, ce serait 2 plaques. Ici, il y a 10 plaques : ${M}.` : `110, ce serait une plaque et une rangée. Ici, il y a 10 plaques de 100 : ${M}.`});
    await c22_q(S, {q:'Regarde la multiplication sous la caisse. On a écrit le nombre 10 combien de fois ?', opts:['3 fois', '10 fois', '1 fois'], oui:'10, encore 10, encore 10. Le 10 est écrit 3 fois.', non:() => 'Lis : 10 × 10 × 10. Le 10 est écrit 3 fois.'});
    S.vif(`10 × 10 × 10 = 10³`); $('vif').className = 'gros'; await c22_dis(S, 'On écrit plus court : 10³.', 'Le petit 3 dit combien de fois on écrit 10 dans la multiplication. On lit : « dix puissance trois ».');
    await c22_dis(S, `Ton pari : ${r}.`, r === M ? `Oui. C’était le bon : 10 × 10 × 10 = ${M}.` : r === '30' ? `Regarde. 30, ce serait 10 × 3. Mais on ne multiplie pas par 3. On écrit 3 fois le 10 : 10 × 10 × 10 = ${M}.` : `Regarde. 13, ce serait 10 + 3. Mais on n’ajoute pas 3. On écrit 3 fois le 10 : 10 × 10 × 10 = ${M}.`, r !== M);
    await c22_dis(S, 'Un mot nouveau.', 'Le petit 3, en haut, s’appelle l’<b>exposant</b>.');
    await c22_dis(S, 'Et encore un.', 'Un 10 avec un exposant s’appelle une <b>puissance de 10</b>. 10³ est une puissance de 10.'); },

  /* C'est lui qui choisit l'exposant. Puis la règle des zéros se voit sur la liste, avec sa limite. */
  sc([], async S => { const M = c22_val(3);
    let A = c22_regle(S, {haut:c22_dix(4), but:4});
    const compte = b => v => `Là, l’exposant est ${v}. Ça veut dire : le 10 écrit ${v} fois. Compte les 10 en haut.`;
    await essaie(S, A, {but:'Écris cette multiplication plus court. Règle l’exposant.', nomme:() => compte()(A.val()), indice:'Touche chaque 10 du doigt, en haut : 1, 2, 3, 4.', montre:'Le 10 est écrit 4 fois : l’exposant est 4.'});
    await c22_dis(S, '10 × 10 × 10 × 10 = 10⁴', 'Le 10 est écrit 4 fois. On lit : dix puissance quatre.');
    c22_vide(S); c22_lignes(S, ['10²'], 60, 110);
    await c22_q(S, {q:'Et 10² ? C’est…', opts:['100', '20', '12'], apres:() => { S.svg.textContent = ''; c22_lignes(S, ['10² = 10 × 10', '= 100'], 32, 80, 50); }, oui:'Le 10 est écrit 2 fois : 10 × 10 = 100.', non:r => r === 'x1' ? '20, c’est 10 × 2. Ici, on écrit 2 fois le 10 : 10 × 10 = 100.' : '12, c’est 10 + 2. Ici, on écrit 2 fois le 10 : 10 × 10 = 100.'});
    c22_vide(S); c22_noms(S, 4, true);
    await c22_dis(S, 'Regarde la liste. 10¹, c’est le 10 écrit une seule fois : 10.', 'Compte les zéros : 1, 2, 3, 4. Comme l’exposant. À chaque « × 10 », un zéro de plus.');
    await c22_q(S, {q:`${c22_val(4)}. Comment ça se lit ?`, opts:['dix mille', 'cent mille', 'mille dix'], apres:() => c22_noms(S, 4), oui:'10, puis 3 zéros : dix mille. C’est 10 fois mille.', non:x => x === 'x1' ? 'Cent mille, c’est 100 fois mille. Ici, devant les 3 derniers zéros, il y a 10 : dix mille.' : 'Mille dix, c’est mille et encore dix. Ici, c’est 10 fois mille : dix mille.'});
    await c22_q(S, {q:'Alors 10⁵, c’est un 1 suivi de…', opts:['5 zéros', '4 zéros', '50 zéros'], apres:() => c22_noms(S, 5), oui:`5 fois « × 10 » : 5 zéros. ${c22_val(5)} se lit : cent mille.`, non:r => r === 'x1' ? '4 zéros, c’est 10⁴. L’exposant est 5 : 5 zéros.' : 'Le 10 est écrit 5 fois, pas 50 fois. Chaque « × 10 » donne un zéro : 5 zéros.'});
    c22_vide(S); A = c22_regle(S, {haut:c22_val(6), but:6});
    await essaie(S, A, {but:'Dans l’autre sens. Quel exposant donne ce nombre ?', nomme:() => `Là, ${c22_P(A.val())}, c’est ${c22_val(A.val())}. Il faut ${A.val() < 6 ? 'plus' : 'moins'} de zéros.`, indice:'Compte les zéros du nombre, en haut. Ils sont rangés par 3.', montre:'3 zéros, et encore 3 zéros : 6. L’exposant est 6.'});
    await c22_dis(S, `${c22_val(6)} = 10⁶`, 'On lit : un million. C’est mille fois mille.');
    await c22_dis(S, 'Attention.', 'Compter les zéros marche quand la puissance est toute seule. Avec un autre nombre devant, ça change. Tu vas le voir.'); }, undefined, 'compter'),

  /* 1. × 10³ : 3 glissades. Puis le piège des zéros, tout de suite. */
  sc([pList('n', 'Le nombre', ['2,5', '0,48', '3,4', '1,25']), p('k', 'L’exposant', 2, 4, 3)], async (S, v) => { const {n, k} = v, q = `${n} × ${c22_P(k)}`, r = c22_fois(n, k), z = c22_zeros(r), d = n.split(',')[1].length;
    c22_ico(S, '🔩', q); 
    await c22_q(S, {q:`Une vis pèse ${n} g. Dans la caisse, il y a ${c22_P(k)} vis. Le poids : ${c22_ec(q)}. Multiplier par ${c22_P(k)}, c’est faire…`, opts:[`× 10, ${k} fois de suite`, `× ${k}`, `× 10, une seule fois`], oui:`${c22_P(k)} = ${c22_dix(k)}. Donc on fait × 10, ${k} fois de suite.`, non:x => x === 'x1' ? `L’exposant n’est pas un nombre à multiplier. Il dit : ${c22_dix(k)}. Donc × 10, ${k} fois de suite.` : `Une seule fois, c’est 10¹. Ici, le 10 est écrit ${k} fois : × 10, ${k} fois de suite.`}, true);
    c22_vide(S); await c22_glisser(S, c22_glisse(S, {n, but:k, g:5, dc:3}), `Calcule ${c22_ec(q)}. Une glissade vers la gauche, c’est × 10.`);
    await c22_dis(S, `${c22_ec(`${q} = ${r}`)}`, `${k} glissades : l’exposant dit le nombre de glissades. La caisse pèse ${r} g.`);
    await c22_q(S, {q:`Regarde bien : ${k} glissades. Et dans ${r}, combien de zéros au bout ?`, opts:[...new Set([z, k, k + 1])].map(x => ({h:x > 1 ? x + ' zéros' : x ? '1 zéro' : 'aucun', v:x === z ? 'b' : 'x' + x})), oui:`${d > 1 ? `Les ${d} premières glissades font passer les chiffres` : `La première glissade fait passer le ${n.slice(-1)}`} devant la virgule, sans zéro.`, non:() => `Lis ${r} : ${z > 1 ? z + ' zéros' : z ? '1 zéro' : 'aucun zéro'} au bout. ${d > 1 ? `Les ${d} premières glissades font passer les chiffres` : `La première glissade fait passer le ${n.slice(-1)}`} de l’autre côté de la virgule, sans fabriquer de zéro.`});
    await c22_dis(S, 'La règle qui marche toujours :', 'Avec un nombre devant, on compte les glissades. Pas les zéros.'); }),

  /* 2. 10⁻¹ : il parie, puis il descend l'escalier lui-même. 10¹, 10⁰, 10⁻¹ arrivent chacun à leur tour. */
  async S => { c22_ico(S, '🏷️', 'prix : 10⁻¹ €');
    const r = await c08_pari(S, 'Une drôle d’étiquette. L’exposant a un signe moins. Ton pari : 10⁻¹, c’est…', shuffle(['0,1', '−10', '−1']), '0,1');
    c22_vide(S); let E = c22_escalier(S, 3, -1, 3);
    S.ask('Pour savoir, on descend un escalier. À chaque marche, on divise par 10.'); await S.bouton('÷ 10 : descendre'); E.va(2, true);
    await c22_q(S, {q:`${c22_val(3)} ÷ 10 = 100. L’exposant était 3. Il devient…`, opts:['2', '1', '30'], apres:() => E.va(2), oui:'100, c’est 10². Un « ÷ 10 » : l’exposant baisse de 1.', non:() => '100, c’est 10 × 10 : le 10 est écrit 2 fois. L’exposant est 2. Il a baissé de 1.'});
    S.ask('Encore une marche.'); await S.bouton('÷ 10 : descendre'); E.va(1); S.ask('100 ÷ 10 = 10. C’est 10¹. L’exposant a encore baissé de 1.'); await S.bouton('÷ 10 : descendre'); E.va(0, true);
    await c22_q(S, {q:'10 ÷ 10 = 1. Les exposants : 3, 2, 1, et maintenant…', opts:['0', '1', '10'], apres:() => E.va(0), oui:'10⁰ = 1.', non:() => 'À chaque marche, l’exposant baisse de 1. Après 3, 2, 1, vient 0. Donc 10⁰ = 1.'});
    const L0 = ['10² = 1 × 10 × 10', '10¹ = 1 × 10', '10⁰ = 1'], voir = n => { S.svg.textContent = ''; L0.slice(0, n).forEach((t, i) => S.svg.append(c22_t(170, 56 + i*52, t, i === n - 1 ? 'etiq fh' : 'etiq', 27))); cadre(S, 18, 184); };
    c22_vide(S); voir(1); S.ask('10⁰ = 1. C’est bizarre ? Regarde 10². On peut écrire un 1 devant : 1 × 100, c’est encore 100.'); await S.bouton('Enlever un « × 10 »'); voir(2);
    await c22_q(S, {q:'Voilà 10¹. Enlève encore un « × 10 ». Il reste…', opts:['1', '0', '10'], apres:() => voir(3), oui:'Il n’y a plus de « × 10 ». Il reste le 1 du début : 10⁰ = 1.', non:x => x === 'x1' ? 'On n’enlève pas le 1 du début. Il reste 1 : 10⁰ = 1.' : '10, c’est 1 × 10. Sans le « × 10 », il reste 1 : 10⁰ = 1.'});
    c22_vide(S); E = c22_escalier(S, 3, -1, 0);
    S.ask('On ne s’arrête pas là. Divise encore 1 par 10.'); await S.bouton('÷ 10 : descendre'); E.va(-1, true, true);
    await c22_q(S, {q:'1 ÷ 10 =', opts:['0,1', '0', '−1'], apres:() => E.va(-1, true), oui:'1 coupé en 10 : un dixième. C’est 0,1.', non:x => x === 'x1' ? 'Il reste un petit morceau : 1 coupé en 10, c’est un dixième. 0,1.' : '1 coupé en 10, ça donne un petit morceau, pas une dette. Un dixième : 0,1.'});
    await c22_q(S, {q:'Et l’exposant ? Il baisse encore de 1 : 3, 2, 1, 0, puis…', opts:['−1', '1', '0,1'], apres:() => E.va(-1), oui:'Un de moins que 0 : c’est −1. Donc 10⁻¹ = 0,1.', non:() => 'Juste sous 0, il y a −1. C’est l’exposant qui passe sous zéro, pas le nombre. 10⁻¹ = 0,1.'});
    await c22_dis(S, `Ton pari : ${r}.`, r === '0,1' ? 'Oui. C’était le bon : 10⁻¹ = 0,1.' : `Regarde. 10⁻¹ = 0,1. Le signe moins est dans l’exposant. Il dit : on a divisé par 10. ${r}, ce serait sous zéro.`, r !== '0,1');
    c22_vide(S); c22_ligne(S, -10, .1, '10⁻¹ = 0,1');
    await c22_dis(S, 'Regarde où ils sont.', '10⁻¹ est tout petit, mais au-dessus de zéro. −10 est loin sous zéro. Ce n’est pas du tout le même nombre.');
    c22_vide(S); S.svg.append(piece(92, 128, 10, 2.4), c22_t(236, 138, '10⁻¹ € = 0,1 €', 'etiq', 24)); cadre(S, 74, 184); await c22_dis(S, 'Et l’étiquette ?', '0,1 €, c’est 10 centimes. Un vrai prix.'); },

  /* 10⁻², puis 10⁻³ : une marche à la fois. Le centime. La place du 1 après la virgule. */
  sc([], async S => { c22_css(); const E = c22_escalier(S, 2, -2, -1);
    S.ask('Reprends l’escalier à 10⁻¹. Descends d’une marche.'); await S.bouton('÷ 10 : descendre'); E.va(-2, false, true);
    await c22_q(S, {q:'10⁻² : on divise encore par 10. 0,1 ÷ 10 =', opts:['0,01', '0,10', '1'], apres:() => E.va(-2), oui:'Un dixième coupé en 10 : un centième. 10⁻² = 0,01.', non:x => x === 'x1' ? '0,10, c’est encore 0,1. Diviser rend plus petit : un centième, 0,01.' : '1, c’est la marche au-dessus de 0,1. On descend : un centième, 0,01.'});
    c22_vide(S); S.svg.append(piece(170, 120, 1, 3.2), c22_t(170, 206, '10⁻² €', 'etiq', 32)); cadre(S, 66, 222);
    await c22_q(S, {q:'Tu connais déjà ce nombre. 10⁻² €, c’est…', opts:['1 centime', '10 centimes', 'une dette de 100 €'], oui:'0,01 € : 1 centime. L’euro divisé par 100.', non:x => x === 'x1' ? '10 centimes, c’est 0,1 € : 10⁻¹. Une marche plus bas : 0,01 €, 1 centime.' : 'Le signe moins de l’exposant ne fait pas une dette. Il dit : on divise. 0,01 €, c’est 1 centime.'});
    c22_vide(S); c22_lignes(S, ['10² = 10 × 10 = 100', '10⁻² = 1 ÷ 10 ÷ 10 = 0,01'], 23, 80, 56);
    await c22_dis(S, 'Compare 10² et 10⁻².', 'Exposant 2 : on multiplie 2 fois par 10. Exposant −2 : on part de 1, et on divise 2 fois par 10.');
    c22_vide(S); await c22_glisser(S, c22_glisse(S, {n:'1', but:-3, g:3, dc:4, neg:true}), 'Fais 10⁻³ toi-même. Pars de 1, et divise 3 fois par 10.', '10⁻³');
    await c22_q(S, {q:'10⁻³ = 0,001. Après la virgule, le 1 est à quelle place ?', opts:['La 3e place', 'La 2e place', 'La 4e place'], oui:'3 glissades : le 1 est à la 3e place après la virgule. Un millième.', non:() => 'Compte après la virgule : 0, 0, 1. Le 1 est à la 3e place. Comme l’exposant, −3.'});
    await c22_dis(S, 'Pour lire un exposant négatif :', '10⁻³ : le 1 est à la 3e place après la virgule. On compte les places, pas les zéros.');
    c22_vide(S); c22_lignes(S, ['10⁻⁴'], 58, 110); await c22_q(S, {q:'Et 10⁻⁴, c’est…', opts:['0,0001', '0,001', `−${c22_val(4)}`], apres:() => { S.svg.textContent = ''; c22_glisse(S, {n:'1', but:-4, k0:-4, g:2, dc:5, neg:true, stat:true}); }, oui:'Le 1 est à la 4e place après la virgule.', non:x => x === 'x1' ? 'Dans 0,001, le 1 est à la 3e place : c’est 10⁻³. Pour 10⁻⁴, il est à la 4e place : 0,0001.' : 'Un exposant négatif ne rend pas le nombre négatif. On divise 4 fois par 10 : 0,0001.'}); }, undefined, 'moins2'),

  /* 3. × 10⁻² : des pièces de 1 centime. On divise 2 fois par 10, donc c'est plus petit. */
  sc([pList('n', 'Le nombre', ['45', '3', '128', '62']), p('k', 'L’exposant', -3, -1, -2, {aff:x => '−' + (-x)})], async (S, v) => { const {n, k} = v, N = -k, q = `${n} × ${c22_P(k)}`, r = c22_fois(n, k), F = {1:['10 centimes', 'un dixième d’euro'], 2:['1 centime', 'un centième d’euro']}[N];
    c22_css(); if(F) S.svg.append(piece(170, 116, N === 1 ? 10 : 1, N === 1 ? 2.6 : 3.2)); else S.svg.append(tx(170, 140, '📎', 'ico', 76)); S.svg.append(c22_t(170, 206, q, 'etiq', 28)); S.svg.classList.add('stable'); cadre(S, 62, 224);
    await c22_q(S, {q:(F ? `Tu as ${n} pièces de ${F[0]}. Une pièce : ${c22_P(k)} €. En tout : ${c22_ec(q)}.` : `${n} trombones de 1 gramme. Un gramme : 10⁻³ kilo. En tout : ${c22_ec(q)}.`) + ` Multiplier par ${c22_P(k)}, c’est faire…`, opts:[`÷ 10, ${N === 1 ? '1 fois' : N + ' fois de suite'}`, `× 10, ${N === 1 ? '1 fois' : N + ' fois de suite'}`, `− ${c22_esp(10**N)}`], oui:`${c22_P(k)} = 1 ${Array(N).fill('÷ 10').join(' ')}. Donc on divise ${N} fois par 10.`, non:x => x === 'x1' ? `× 10, c’est pour un exposant sans signe moins. Le moins dit : on divise. ÷ 10, ${N} fois.` : `On n’enlève rien. Le moins de l’exposant dit : on divise par 10, ${N} fois.`}, true);
    c22_vide(S); await c22_glisser(S, c22_glisse(S, {n, but:k, g:4, dc:4, neg:true}), `Calcule ${c22_ec(q)}. Une glissade vers la droite, c’est ÷ 10.`);
    await c22_dis(S, c22_ec(`${q} = ${r}`), `${c22_ec(`× ${c22_P(k)}`)}, c’est ÷ 10, ${N} fois : ${plu(N, 'glissade')} vers la droite.` + (F ? ` ${n} pièces de ${F[0]} : ${r}${/,\d$/.test(r) ? '0' : ''} €.` : ` ${n} trombones : ${r} kilo.`));
    await c22_q(S, {q:`On a multiplié, et ${r} est plus petit que ${n}. C’est normal ?`, opts:[{h:'Oui', v:'b'}, {h:'Non', v:'x'}], fixe:true, oui:`${c22_P(k)} = ${c22_val(k)} : c’est moins que 1. Multiplier par un nombre plus petit que 1 rend plus petit.`, non:() => `Si, c’est normal. ${c22_P(k)} = ${c22_val(k)} : c’est moins que 1. On prend moins d’une fois ${n}, donc c’est plus petit.`}); }),

  /* Les deux sens mélangés. Il dit d'abord « plus grand » ou « plus petit ». Puis sans tableau. */
  sc([], async S => { for(const [n, k, g, dc] of [['0,36', 4, 5, 3], ['7', -3, 3, 4]]){ const q = `${n} × ${c22_P(k)}`; c22_vide(S); c22_lignes(S, [q], 42, 120);
      await c22_q(S, {q:`${c22_ec(q)}. Regarde l’exposant. Le résultat sera…`, opts:[{h:`Plus grand que ${n}`, v:k > 0 ? 'b' : 'x'}, {h:`Plus petit que ${n}`, v:k > 0 ? 'x' : 'b'}], fixe:true, oui:k > 0 ? `L’exposant est ${k}, sans signe moins : on multiplie ${k} fois par 10. Vers la gauche.` : `L’exposant est −${-k} : on divise ${-k} fois par 10. Vers la droite.`});
      c22_vide(S); await c22_glisser(S, c22_glisse(S, {n, but:k, g, dc, neg:true}), `Fais-le : ${c22_ec(q)}.`); await c22_dis(S, c22_ec(`${q} = ${c22_fois(n, k)}`), k > 0 ? `4 glissades, et 2 zéros seulement : les 2 premières ont fait passer le 3 et le 6 devant la virgule.` : '3 glissades. Le 7 est à la 3e place après la virgule.'); }
    for(const [n, k, fin] of [['0,63', 3, '3 glissades vers la gauche. Le 6 et le 3 passent devant la virgule. Puis un zéro garde la place.'], ['52', -2, '2 glissades vers la droite. Plus petit que 52 : le sens est bon.']]){ c22_vide(S); await c22_ecrire(S, n, k, k > 0 ? 'Sans tableau. Compte les glissades sur tes doigts. Écris le résultat.' : 'Encore un. Regarde le signe de l’exposant. Écris.'); await c22_dis(S, c22_ec(`${n} × ${c22_P(k)} = ${c22_fois(n, k)}`), fin); } }, undefined, 'melange'),

  /* 4. Kilo, méga, giga : on part du kilo, et on monte de mille en mille. */
  async S => { const M = c22_val(3); c22_ico(S, '⚖️', `1 kg = ${M} g`);
    await c22_q(S, {q:`1 kilo de sucre : ${M} grammes. Avec une puissance de 10, ${M} s’écrit…`, opts:['10³', '10²', '10⁴'], oui:'« Kilo » veut dire mille. 1 kilomètre, c’est 10³ mètres.', non:() => `${M} : un 1 suivi de 3 zéros. C’est 10³. « Kilo » veut dire mille.`});
    c22_vide(S); let A = c22_glisse(S, {n:'1', but:6, k0:3, g:10, dc:0, neg:true}); await c22_glisser(S, A, `Voici mille. Va jusqu’à mille fois plus : encore 3 glissades.`, 'Mille fois plus');
    await c22_dis(S, `Mille fois mille : ${c22_val(6)}`, 'On dit : un million. 6 glissades depuis 1 : c’est 10⁶. « Méga » veut dire un million.');
    A.vise(9); await c22_glisser(S, A, 'Encore mille fois plus : encore 3 glissades.', 'Mille fois plus');
    await c22_dis(S, `Mille millions : ${c22_val(9)}`, 'On dit : un milliard. 9 glissades depuis 1 : c’est 10⁹. « Giga » veut dire un milliard.');
    c22_vide(S); c22_ico(S, '📱', '128 Go'); await c22_dis(S, 'Sur un téléphone : 128 Go.', 'Go : gigaoctets. G pour giga, o pour octet. Un octet, c’est une toute petite case de mémoire.');
    await c22_q(S, {q:'128 Go, c’est 128…', opts:['milliards d’octets', 'millions d’octets', 'mille octets'], oui:'Giga : un milliard. 10⁹.', non:x => x === 'x1' ? 'Un million, c’est méga : 10⁶. Giga, c’est mille fois plus : un milliard, 10⁹.' : 'Mille, c’est kilo : 10³. Giga, c’est un milliard : 10⁹.'}, true);
    c22_vide(S); c22_lignes(S, ['kilo : 10³, mille', 'méga : 10⁶, un million', 'giga : 10⁹, un milliard'], 23, 70, 50);
    await c22_q(S, {q:'Une photo pèse 5 Mo : 5 mégaoctets. C’est 5…', opts:['millions d’octets', 'milliards d’octets', 'mille octets'], oui:'Méga : un million. À chaque mot, mille fois plus : kilo, méga, giga.', non:() => 'M pour méga. Regarde la liste : méga, c’est un million.'}, true); },

  /* Les petits mots : le centime, le millimètre, la boîte de médicament. */
  sc([], async S => { c22_css(); S.svg.append(piece(100, 118, 1, 3), c22_t(222, 126, '0,01 €', 'etiq', 28)); cadre(S, 62, 180);
    await c22_q(S, {q:'1 centime : l’euro coupé en 100. En euros, on écrit…', opts:['10⁻² €', '10² €', '10⁻¹ €'], oui:'0,01 € = 10⁻² €. « Centi » veut dire un centième. 1 centimètre : 10⁻² mètre.', non:x => x === 'x1' ? '10² €, c’est 100 euros. Un centime est tout petit : 0,01 €, donc 10⁻² €.' : '10⁻¹ €, c’est 0,1 € : 10 centimes. Un centime : 0,01 €, donc 10⁻² €.'});
    c22_vide(S); S.svg.append(tx(170, 140, '📏', 'ico', 84), tx(170, 206, '1 mm', 'etiq', 26)); cadre(S, 62, 222);
    await c22_q(S, {q:`1 millimètre : le mètre coupé en ${c22_val(3)}. En mètres, on écrit…`, opts:['10⁻³ m', '10³ m', '10⁻² m'], oui:'0,001 m = 10⁻³ m. « Milli » veut dire un millième. Les petites parts de ta règle.', non:x => x === 'x1' ? `10³ m, c’est ${c22_val(3)} mètres : 1 kilomètre. Un millimètre est tout petit : 10⁻³ m.` : '10⁻² m, c’est 0,01 m : 1 centimètre. Un millimètre est encore plus petit : 10⁻³ m.'});
    c22_vide(S); c22_ico(S, '💊', '500 mg');
    await c22_q(S, {q:'Sur une boîte de médicament : 500 mg. Le petit « m » devant « g » veut dire…', opts:['milli : des millièmes de gramme', 'mille : des milliers de grammes', 'méga : des millions de grammes'], oui:'500 millièmes de gramme : la moitié d’un gramme.', non:x => x === 'x1' ? '500 mille grammes, ce serait 500 kilos ! Le petit m, c’est milli : un millième.' : 'Méga s’écrit avec un grand M. Le petit m, c’est milli : un millième.'});
    c22_vide(S); c22_lignes(S, ['centi : 10⁻²', 'milli : 10⁻³'], 28, 86, 54); await c22_dis(S, 'Tu les connais déjà.', '1 centime, c’est 10⁻² €. 1 millimètre, c’est 10⁻³ m. Et 1 kilomètre, c’est 10³ m.'); }, undefined, 'centi'),

  /* Le palier : deux rappels, puis une vraie pause avant la notation scientifique. */
  sc([], async S => { c22_vide(S); const E = c22_escalier(S, 1, -2, -2); E.va(-2, false, true);
    await c22_q(S, {q:'Deux rappels. D’abord l’escalier. 10⁻², c’est…', opts:['0,01', '0,1', '−100'], apres:() => E.va(-2), oui:'1 divisé 2 fois par 10 : 0,01.', non:x => x === 'x1' ? '0,1, c’est la marche au-dessus : 10⁻¹. Une marche plus bas : 0,01.' : 'Le moins de l’exposant dit : on divise. Rien ne passe sous zéro. 0,01.'});
    c22_vide(S); c22_lignes(S, ['2,6 × 10³'], 42, 120);
    await c22_q(S, {q:'Puis les glissades. Pour 2,6 × 10³, on fait…', opts:['3 glissades à gauche', '3 glissades à droite', '3 zéros au bout de 2,6'], apres:() => { S.svg.textContent = ''; c22_lignes(S, ['2,6 × 10³', `= ${c22_fois('2,6', 3)}`], 34, 84, 54); }, oui:`× 10, 3 fois de suite : ${c22_fois('2,6', 3)}.`, non:x => x === 'x1' ? `À droite, on divise. L’exposant 3 n’a pas de signe moins : on multiplie. 3 glissades à gauche : ${c22_fois('2,6', 3)}.` : `On compte les glissades, pas les zéros. 3 glissades à gauche : ${c22_fois('2,6', 3)}.`}, true);
    c22_vide(S); c22_lignes(S, ['10⁻² = 0,01', `2,6 × 10³ = ${c22_fois('2,6', 3)}`], 26, 84, 54);
    S.ask('Tu sais lire et calculer avec les puissances de 10.'); S.note('C’est le bon moment pour t’arrêter. La suite peut attendre demain. Ta page est gardée. Pour sortir, touche la croix, en haut.'); await S.suite('Je continue'); }, undefined, 'pause'),

  /* À quoi ça sert : un nombre vraiment trop long. */
  sc([], async S => { const D = c22_esp('1400000000'); c22_ico(S, '🪐', `${D} km`, 24);
    await c22_q(S, {q:'Saturne est une planète. Voici sa distance au Soleil. Quelle copie est la bonne ?', opts:[D, c22_esp('140000000'), c22_esp('14000000000')], oui:'Tu as compté les zéros un par un. C’est long.', non:x => (x === 'x1' ? 'Dans ta copie, il manque un zéro.' : 'Dans ta copie, il y a un zéro de trop.') + ' Avec un nombre si long, c’est facile de se tromper.'}, true);
    c22_vide(S); c22_lignes(S, [D, '= 1,4 × 10⁹'], 31, 90, 56); await c22_dis(S, 'Les savants ont une écriture plus courte.', '1,4 × 10⁹ : 1,4, puis 9 glissades. Plus besoin d’écrire tous les zéros. Tu vas apprendre à le faire.'); }, undefined, 'long'),

  /* 5. 32 000 = 3,2 × 10⁴ : il divise 4 fois, puis il rattrape. L'exposant vient de lui. */
  sc([pList('n', 'Le nombre', ['32000', '4500', '150000'], '32000', milliers)], async (S, v) => { const n = v.n, N = n.length - 1, E = c22_esp(n), r = c22_fois(n, -N), d = n[0];
    c22_ico(S, '🏟️', `${E} spectateurs`); await c22_dis(S, `${E} personnes dans un stade.`, 'On va l’écrire comme les savants : un seul chiffre avant la virgule, de 1 à 9. À la page d’après, tu verras pourquoi.');
    c22_vide(S); let A = c22_glisse(S, {n, but:-N, g:N + 2, dc:2, neg:true});
    await essaie(S, A, {but:`Fais glisser ${E}. Je veux un seul chiffre avant la virgule.`, nomme:() => A.avant() ? `Là, c’est ${A.lit()} : ${plu(A.avant(), 'chiffre')} avant la virgule. Il en faut un seul.` : `Là, c’est ${A.lit()}. Le chiffre de devant est 0. Il faut un chiffre de 1 à 9.`, indice:`Le ${d} doit arriver dans la colonne des unités, juste avant la virgule. Vers la droite.`, montre:`Le ${d} arrive dans les unités : ${r}.`}); $('outils').textContent = '';
    await c22_q(S, {q:`Tu as fait ÷ 10, ${N} fois. Maintenant, on a ${r}. C’est encore ${E} personnes ?`, opts:[{h:'Non', v:'b'}, {h:'Oui', v:'x'}], fixe:true, oui:`${r}, c’est ${r.includes(',') ? 'moins de ' + (+d + 1) : d} personnes ! On a divisé. Il faut rattraper.`, non:() => `${r}, c’est moins de ${+d + 1} personnes. On a divisé ${N} fois par 10. Il faut rattraper.`});
    await c22_q(S, {q:`Pour retrouver ${E}, il faut faire…`, opts:[`× 10, ${N} fois`, `÷ 10, ${N} fois`, '× 10, 1 fois'], oui:`Tu as divisé ${N} fois. Tu multiplies ${N} fois. On va vérifier.`, non:x => x === 'x1' ? `Diviser encore rendrait le nombre encore plus petit. Il faut le contraire : × 10, ${N} fois.` : `Tu as divisé ${N} fois. Une seule fois ne suffit pas : × 10, ${N} fois.`}, true);
    c22_vide(S); A = c22_glisse(S, {n:r, but:N, g:N + 2, dc:2, neg:true}); await c22_glisser(S, A, `Vérifie. Pars de ${r}. Fais × 10, ${N} fois.`, 'Revenir au départ');
    await c22_q(S, {q:`On retrouve ${E}. Faire × 10, ${N} fois, ça s’écrit…`, opts:[`× ${c22_P(N)}`, `× ${10*N}`, `× ${c22_P(-N)}`], apres:() => { S.vif(c22_ec(`${E} = ${r} × ${c22_P(N)}`)); }, oui:`${c22_ec(`${E} = ${r} × ${c22_P(N)}`)}. Le « × ${c22_P(N)} » rattrape tes ${N} divisions.`, non:x => x === 'x1' ? `× 10, ${N} fois de suite, ce n’est pas × ${10*N}. C’est ${c22_P(N)} : le 10 écrit ${N} fois.` : `Le signe moins veut dire diviser. Ici, on multiplie : ${c22_P(N)}.`});
    c22_vide(S); c22_lignes(S, [E, `= ${r} × ${c22_P(N)}`], 32, 84, 54); await c22_dis(S, 'C’est le même nombre, écrit autrement.', 'Cette écriture s’appelle la <b>notation scientifique</b>. Un chiffre de 1 à 9 avant la virgule, puis × une puissance de 10.'); }),

  /* Pourquoi un seul chiffre : on compare d'un coup d'œil, par l'exposant. */
  sc([], async S => { c22_vide(S); c22_lignes(S, ['Mars : 2,3 × 10⁸ km', 'Saturne : 1,4 × 10⁹ km'], 24, 84, 54);
    await c22_q(S, {q:'Deux planètes, et leur distance au Soleil. Laquelle est la plus loin ?', opts:[{h:'Mars', v:'x'}, {h:'Saturne', v:'b'}], fixe:true, apres:() => { S.svg.textContent = ''; c22_lignes(S, [`2,3 × 10⁸ = ${c22_fois('2,3', 8)}`, `1,4 × 10⁹ = ${c22_fois('1,4', 9)}`], 21, 84, 54); }, oui:'Saturne : 9 glissades. Mars : 8 seulement. Les exposants sont différents : ils suffisent.', non:() => '2,3 est plus grand que 1,4. Mais l’exposant compte d’abord : 8 pour Mars, 9 pour Saturne. Saturne est plus loin.'});
    c22_vide(S); c22_lignes(S, ['Ville A : 9,5 × 10⁴', 'Ville B : 1,2 × 10⁵'], 26, 84, 54);
    await c22_q(S, {q:'Deux villes, et leur nombre d’habitants. La plus grande ?', opts:[{h:'Ville A', v:'x'}, {h:'Ville B', v:'b'}], fixe:true, apres:() => { S.svg.textContent = ''; c22_lignes(S, [`Ville A : ${c22_fois('9,5', 4)}`, `Ville B : ${c22_fois('1,2', 5)}`], 26, 84, 54); }, oui:'L’exposant 5 est plus grand que 4. Tu n’as rien eu à calculer.', non:() => `9,5 est plus grand que 1,2. Mais l’exposant compte d’abord : 5 pour B, 4 pour A. ${c22_fois('1,2', 5)}, c’est plus que ${c22_fois('9,5', 4)}.`});
    await c22_dis(S, 'Voilà pourquoi un seul chiffre avant la virgule.', 'Tout le monde écrit pareil. On compare d’abord les exposants : le plus grand gagne. S’ils sont égaux, on compare les nombres devant.'); }, undefined, 'pourquoi'),

  /* Tout seul : le nombre ET l'exposant. */
  sc([], async S => { const A = c22_sci(S, {n:'640000', g:7, dc:2}); await essaie(S, A, {but:`Écris ${c22_esp('640000')} en notation scientifique. Fais glisser, puis règle l’exposant.`, nomme:() => A.dit(), indice:() => A.aide(), montre:'5 glissades vers la droite : 6,4. Puis l’exposant 5 rattrape.'});
    await c22_dis(S, c22_ec(`${c22_esp('640000')} = 6,4 × 10⁵`), '5 glissades vers la droite. Pour rattraper : × 10⁵.');
    c22_vide(S); c22_lignes(S, ['64 × 10⁴', `= ${c22_esp('640000')}`], 32, 84, 54);
    await c22_q(S, {q:'Tom écrit 64 × 10⁴. Ça fait bien le même nombre. Est-ce la notation scientifique ?', opts:[{h:'Non : 64 a deux chiffres', v:'b'}, {h:'Oui : le calcul est juste', v:'x'}], fixe:true, oui:'Le calcul est juste. Mais il faut un seul chiffre avant la virgule : 6,4 × 10⁵. Sinon, l’exposant trompe : 4 au lieu de 5.', non:() => 'Le calcul est juste. Mais avec 64, l’exposant trompe : 4 au lieu de 5. On écrit 6,4 × 10⁵.'}); }, undefined, 'scien2'),

  /* 6. Un petit nombre : le même geste, dans l'autre sens. Et 0,5 × 10⁻², juste mais pas scientifique. */
  async S => { c22_ico(S, '🐜', '0,005 m'); await c22_dis(S, 'Une fourmi mesure 0,005 m.', 'Même but : un chiffre de 1 à 9 avant la virgule. Mais ici, le 5 est après la virgule.');
    c22_vide(S); const A = c22_glisse(S, {n:'0,005', but:3, g:3, dc:4, neg:true});
    await essaie(S, A, {but:'Fais glisser 0,005. Amène le 5 juste avant la virgule. Compte les glissades.', nomme:() => A.avant() ? `Là, c’est ${A.lit()} : ${plu(A.avant(), 'chiffre')} avant la virgule. Il en faut un seul.` : `Là, c’est ${A.lit()}. Devant, c’est un 0. Il faut un chiffre de 1 à 9.`, indice:'Le 5 est dans les millièmes. Il doit aller dans les unités : vers la gauche.', montre:'3 glissades vers la gauche : le 5 arrive dans les unités.'}); $('outils').textContent = '';
    await c22_q(S, {q:'Tu as fait × 10, 3 fois. Pour rattraper, il faut…', opts:['÷ 10, 3 fois', '× 10, 3 fois', '÷ 10, 5 fois'], oui:'On a multiplié 3 fois. On divise 3 fois.', non:x => x === 'x1' ? 'Multiplier encore rendrait le nombre encore plus grand. Il faut le contraire : ÷ 10, 3 fois.' : 'Le 5, c’est le chiffre. Compte les glissades : 3. Donc ÷ 10, 3 fois.'}, true);
    await c22_q(S, {q:'÷ 10, 3 fois, ça s’écrit × 10 avec l’exposant…', opts:['−3', '3', '−5'], apres:() => S.vif(c22_ec('0,005 = 5 × 10⁻³')), oui:'0,005 = 5 × 10⁻³. 5 millièmes : 5 millimètres.', non:x => x === 'x1' ? `Avec l’exposant 3, on multiplie : 5 × 10³ = ${c22_val(3).replace('1', '5')}. Une fourmi de 5 kilomètres ! Pour diviser : −3. Donc 0,005 = 5 × 10⁻³.` : 'Compte les glissades, pas le chiffre 5. 3 glissades : −3. Donc 0,005 = 5 × 10⁻³.'});
    c22_vide(S); { const T = c22_glisse(S, {n:'0,5', but:-2, k0:-2, g:3, dc:4, neg:true, stat:true, bas:40}); S.svg.append(c22_t(170, T.H - 14, 'La fourmi : 5 × 10⁻³ = 0,005', 'etiq', 21)); } S.vif(c22_ec('0,5 × 10⁻² = 0,005')); $('vif').className = 'gros';
    await c22_q(S, {q:'Et 0,5 × 10⁻² ? Regarde : ça fait aussi 0,005. Est-ce la notation scientifique ?', opts:[{h:'Non : devant, c’est un 0', v:'b'}, {h:'Oui : le calcul est juste', v:'x'}], fixe:true, oui:'Le calcul est juste. Mais il faut un chiffre de 1 à 9 devant, et 0 ne compte pas. On écrit 5 × 10⁻³.', non:() => 'Le calcul est juste. Mais devant, il faut un chiffre de 1 à 9. On écrit 5 × 10⁻³.'});
    c22_vide(S); const B = c22_sci(S, {n:'0,00072', g:2, dc:5}); await essaie(S, B, {but:`Écris ${c22_esp('0,00072')} en notation scientifique. Fais glisser, puis règle l’exposant.`, nomme:() => B.dit(), indice:() => B.aide(), montre:'4 glissades vers la gauche : 7,2. Puis l’exposant −4 rattrape.'});
    await c22_dis(S, c22_ec(`${c22_esp('0,00072')} = 7,2 × 10⁻⁴`), 'Un nombre plus petit que 1 : un exposant négatif. Un grand nombre : un exposant sans signe moins.'); },

  /* 7. 10² × 10³ : il parie, il glisse 2 fois puis 3 fois, il lit 10⁵. */
  async S => { c22_css(); c22_lignes(S, ['10² × 10³'], 44, 120); const r = await c08_pari(S, 'Ton pari : 10² × 10³ =', shuffle(['10⁵', '10⁶', '10²³']), '10⁵');
    c22_vide(S); const A = c22_glisse(S, {n:'1', but:2, g:7, dc:1, neg:true}); await c22_glisser(S, A, 'On vérifie en glissant. Pars de 1. Fais d’abord × 10².');
    A.vise(5); await c22_glisser(S, A, 'Tu es à 100. Fais maintenant × 10³, sans revenir en arrière.', 'Faire × 10³');
    await c22_q(S, {q:'2 glissades, puis 3 glissades. En tout…', opts:['5 glissades', '6 glissades', '23 glissades'], apres:() => S.vif(c22_ec('10² × 10³ = 10⁵')), oui:`2 + 3 = 5 glissades depuis 1. C’est 10⁵ : ${c22_val(5)}.`, non:x => x === 'x1' ? '6, c’est 2 × 3. Mais les glissades se suivent : 2, puis encore 3. Ça fait 5.' : 'Compte les flèches au-dessus du tableau : 1, 2, 3, 4, 5.'});
    await c22_dis(S, `Ton pari : ${r}.`, r === '10⁵' ? 'Oui. C’était le bon. On ajoute les exposants, parce qu’on ajoute les glissades.' : r === '10⁶' ? 'Regarde. Tu as multiplié 2 et 3. Mais les glissades s’ajoutent : 2 + 3 = 5. Donc 10⁵.' : 'Regarde. Tu as collé le 2 et le 3. Mais les glissades s’ajoutent : 2 + 3 = 5. Donc 10⁵.', r !== '10⁵');
    c22_vide(S); c22_lignes(S, ['10² × 10³', '(10 × 10) × (10 × 10 × 10)'], 24, 86, 52); await c22_dis(S, 'On peut aussi compter les 10.', '2 fois le 10, puis 3 fois le 10. Le 10 est écrit 5 fois : 10⁵.');
    c22_vide(S); c22_lignes(S, ['10⁴ × 10²'], 42, 120); await c22_q(S, {q:'Un autre : 10⁴ × 10² =', opts:['10⁶', '10⁸', '10⁴²'], apres:() => { S.svg.textContent = ''; c22_lignes(S, ['10⁴ × 10²', '4 + 2 = 6', '10⁶'], 30, 76, 50); }, oui:'4 glissades, puis 2 : 6 glissades. 10⁶.', non:x => x === 'x1' ? '8, c’est 4 × 2. On ajoute : 4 glissades, puis 2, ça fait 6. 10⁶.' : 'On ne colle pas le 4 et le 2. On ajoute : 4 + 2 = 6. 10⁶.'}); },

  /* 8. Dans la vraie vie : le Soleil (8 glissades, 7 zéros) et la bactérie. Il déplie lui-même. */
  async S => { c22_ico(S, '☀️', '1,5 × 10⁸ km'); const bon = c22_fois('1,5', 8), dix = c22_fois('1,5', 9), pt = c22_fois('1,5', 7);
    const P = c08_pari(S, 'De la Terre au Soleil : 1,5 × 10⁸ km. Ton pari : c’est…', shuffle([bon, dix, pt]), bon); $('ans').classList.add('long'); lie.serre && lie.serre(); const r = await P;
    c22_vide(S); await c22_glisser(S, c22_glisse(S, {n:'1,5', but:8, g:9, dc:1, neg:true}), 'Vérifie. Pars de 1,5. Fais les 8 glissades, une par une.');
    await c22_dis(S, `${bon} km`, 'On lit : 150 millions de kilomètres.');
    await c22_q(S, {q:'8 glissades, mais seulement 7 zéros. Pourquoi ?', opts:['Le 5 a passé la virgule', 'On a oublié un zéro', 'C’est toujours un de moins'], oui:'À la première glissade, le 5 passe la virgule : pas de zéro. Les 7 autres glissades : 7 zéros.', non:x => x === 'x1' ? 'Rien n’est oublié. La première glissade fait passer le 5 devant la virgule, sans zéro. Les 7 autres font 7 zéros.' : 'Pas toujours : 10⁸ tout seul a 8 zéros. Ici, la première glissade fait passer le 5 devant la virgule, sans zéro.'}, true);
    await c22_dis(S, `Ton pari : ${r} km.`, r === bon ? 'Oui. C’était le bon. Tu as compté les glissades, pas les zéros.' : r === dix ? 'Regarde. Tu as mis 8 zéros. C’est le piège : avec 1,5 devant, on compte les glissades, pas les zéros.' : 'Regarde. Ici, il n’y a que 7 glissades. Il en faut 8.', r !== bon);
    c22_vide(S); c22_ico(S, '🦠', '2 × 10⁻⁶ m'); await c22_q(S, {q:`Une bactérie mesure ${c22_ec('2 × 10⁻⁶ m')}. C’est…`, opts:['Beaucoup plus petit que 1 mètre', 'Beaucoup plus grand que 1 mètre', 'Sous zéro'], oui:'L’exposant est −6 : on divise 6 fois par 10.', non:x => x === 'x1' ? 'Le signe moins de l’exposant dit : on divise. 6 fois par 10 : c’est tout petit.' : 'Une longueur n’est jamais sous zéro. L’exposant −6 dit : on divise 6 fois par 10.'}, true);
    c22_vide(S); await c22_glisser(S, c22_glisse(S, {n:'2', but:-6, g:2, dc:7, neg:true}), 'Déplie ce nombre. Pars de 2. Fais les 6 glissades.');
    await c22_dis(S, `2 × 10⁻⁶ m = ${c22_fois('2', -6)} m`, 'Le 2 est à la 6e place après la virgule. On dit : 2 millionièmes de mètre. Un millionième : un million de fois plus petit.'); }
];

/* le défi : 8 questions, dont 4 où il produit la réponse. Jamais les nombres de la leçon. */
const c22_tab = (S, n, k, g, dc) => { const A = c22_glisse(S, {n, but:k, g, dc, neg:true, muet:true}), N = Math.abs(k); return uneFois(S, A, `Calcule ${c22_ec(`${n} × ${c22_P(k)}`)}.`, () => (A.k() ? `Tu avais fait ${plu(Math.abs(A.k()), 'glissade')} vers la ${c22_sens(A.k())}. ` : '') + `Faire ${c22_ec(`× ${c22_P(k)}`)}, c’est ${k > 0 ? '× 10' : '÷ 10'}, ${N} fois : ${plu(N, 'glissade')} vers la ${c22_sens(k)}. ${c22_ec(`${n} × ${c22_P(k)} = ${c22_fois(n, k)}`)}.`); };
const DPU = [
  QD('Choisir l’exposant', 'compter', S => { const [haut, but, pq] = pick([[c22_dix(5), 5, 'Le 10 est écrit 5 fois'], [c22_dix(6), 6, 'Le 10 est écrit 6 fois'], [c22_val(7), 7, 'Un 1 suivi de 7 zéros'], [c22_val(8), 8, 'Un 1 suivi de 8 zéros']]), A = c22_regle(S, {haut, but}); return uneFois(S, A, 'Écris-le avec un exposant. Règle l’exposant.', () => `Tu avais mis ${A.val()}. ${pq} : l’exposant est ${but}.`); }),
  QD('Multiplier par 10² ou 10³', 1, S => c22_tab(S, ...pick([['0,47', 3, 5, 3], ['3,2', 2, 5, 3], ['6,05', 3, 5, 3], ['0,9', 4, 5, 3]]))),
  QD('L’exposant négatif, et 10⁰', 2, S => { const q = pick([{e:-5, o:['0,00001', '−50', '−100 000']}, {e:-6, o:['0,000001', '−60', '−1 000 000']}, {e:0, o:['1', '0', '10']}]);
    return c22_liste(qcm(S, {avant:() => c22_lignes(S, [c22_P(q.e)], 56, 110), q:`${c22_P(q.e)}, c’est…`, opts:q.o.map(t => c22_ec(t.startsWith('−') ? '−' + c22_esp(t.slice(1)) : c22_esp(t))), pq:q.e ? `Un exposant négatif ne rend pas le nombre négatif : il dit de diviser. ${c22_P(q.e)}, c’est 1 divisé ${-q.e} fois par 10 : ${c22_val(q.e)}.` : 'Dans l’escalier : 100, 10, puis 1. 10⁰ = 1. On part de 1, et on ne fait aucun « × 10 ».'})); }),
  QD('Multiplier par 10⁻²', 3, S => c22_tab(S, ...pick([['650', -2, 4, 4], ['8', -3, 4, 4], ['37', -2, 4, 4], ['94', -1, 4, 4]]))),
  QD('Kilo, méga, giga, milli', 4, S => { const q = pick([{i:'🎬', t:'700 Mo', q:'Un film de 700 Mo : 700 mégaoctets. C’est 700…', o:['millions d’octets', 'milliards d’octets', 'mille octets'], pq:'Méga : un million, 10⁶.'}, {i:c22_cle, t:'64 Go', q:'Une clé USB de 64 Go : 64 gigaoctets. C’est 64…', o:['milliards d’octets', 'millions d’octets', 'mille octets'], pq:'Giga : un milliard, 10⁹.'},
      {i:'🦟', t:'3 mg', q:'Un moustique pèse 3 mg : 3 milligrammes. C’est…', o:['3 × 10⁻³ g', '3 × 10³ g', '3 × 10⁶ g'], pq:'Milli : un millième, 10⁻³.'}, {i:'🏙️', t:'7 × 10⁶ habitants', q:`Combien d’habitants dans cette ville ? ${c22_ec('7 × 10⁶')}, c’est…`, o:['7 millions', '7 milliards', '7 mille'], pq:'10⁶ : 1 suivi de 6 zéros. C’est un million.'}]); return c22_liste(qcm(S, {avant:() => c22_ico(S, q.i, q.t), q:q.q, opts:q.o, pq:q.pq})); }),
  QD('La notation scientifique', 5, S => { const [n, g, dc] = pick([['7300', 6, 3], ['0,06', 3, 5], ['280000', 7, 2], ['0,0094', 3, 5]]), A = c22_sci(S, {n, g, dc}); return uneFois(S, A, `Écris ${c22_esp(n)} en notation scientifique.`, () => `${A.dit()} ${A.but < 0 ? `On divise ${-A.but} fois par 10, puis on rattrape` : `On multiplie ${A.but} fois par 10, puis on rattrape`} : ${c22_ec(`${c22_esp(n)} = ${c22_fois(n, A.but)} × ${c22_P(A.X)}`)}.`); }),
  QD('Multiplier deux puissances', 7, S => { const [a, b] = pick([[3, 4], [5, 2], [2, 6], [6, 3]]), q = `${c22_P(a)} × ${c22_P(b)}`; return qcm(S, {avant:() => c22_lignes(S, [q], 44, 120), q:`${c22_ec(q)} =`, opts:[c22_P(a + b), c22_P(a*b), c22_P(+(String(a) + b))], pq:`${a} glissades, puis ${b} : on ajoute. ${a} + ${b} = ${a + b}. C’est ${c22_P(a + b)}.`}); }),
  QD('Compter les glissades, pas les zéros', 8, S => { const [n, k] = pick([['2,4', 5], ['3,7', 6], ['6,8', 4], ['9,1', 5]]), q = `${n} × ${c22_P(k)}`, r = c22_fois(n, k); return c22_liste(qcm(S, {avant:() => c22_lignes(S, [q], 44, 120), q:`${c22_ec(q)} =`, opts:[r, c22_fois(n, k + 1), c22_fois(n, k - 1)], pq:`${k} glissades. La première fait passer le ${n.slice(-1)} devant la virgule. Il reste ${k - 1} zéros : ${r}.`})); })
];

/* le Coup d'œil : [écriture, valeur, raison, [piège, raison du piège]…] */
const c22_PAIRES = [
  ['10³', '1 000', '10 × 10 × 10 = 1 000.', ['30', '30, c’est 10 × 3. Mais 10³ = 10 × 10 × 10 = 1 000.'], ['100', '100, c’est 10 × 10 : le 10 écrit 2 fois. Ici, 3 fois : 1 000.']],
  ['10²', '100', '10 × 10 = 100.', ['20', '20, c’est 10 × 2. Mais 10² = 10 × 10 = 100.'], ['12', '12, c’est 10 + 2. Mais 10² = 10 × 10 = 100.'], ['1 000', '1 000, c’est le 10 écrit 3 fois. Ici, 2 fois : 100.']],
  ['10⁴', '10 000', 'Le 10 écrit 4 fois : 10 000.', ['40', '40, c’est 10 × 4. Mais 10⁴ = 10 000.'], ['1 000', '1 000, c’est le 10 écrit 3 fois. Ici, 4 fois : 10 000.']],
  ['10¹', '10', 'Le 10 écrit une seule fois : 10.', ['11', '11, c’est 10 + 1. Mais 10¹ = 10 : le 10 écrit une seule fois.'], ['100', '100, c’est 10 × 10 : le 10 écrit 2 fois. Ici, une seule fois : 10.']],
  ['10⁰', '1', 'La marche sous 10 : 10 ÷ 10 = 1.', ['0', '10⁰ = 1. On part de 1, et on ne fait aucun « × 10 ».'], ['10', '10, c’est 10¹ : un « × 10 ». Ici, aucun : il reste 1.']],
  ['10⁻¹', '0,1', '1 ÷ 10 = 0,1.', ['−10', '10⁻¹ = 0,1. Le moins de l’exposant divise. Il ne fait pas passer sous zéro.'], ['0,01', '0,01, c’est 1 divisé 2 fois par 10. Ici, une seule fois : 0,1.']],
  ['10⁻²', '0,01', '1 ÷ 10 ÷ 10 = 0,01.', ['−100', '10⁻² = 0,01. Le moins de l’exposant divise. Il ne fait pas passer sous zéro.'], ['−20', '10⁻² = 0,01. On ne fait pas 10 × 2. On divise 2 fois par 10.']],
  ['10⁻³', '0,001', '1 divisé 3 fois par 10 : 0,001.', ['−1 000', '10⁻³ = 0,001. Tout petit, mais au-dessus de zéro.'], ['0,01', '0,01, c’est 1 divisé 2 fois par 10. Ici, 3 fois : 0,001.']],
  ['3 × 10²', '300', '3, puis 2 glissades : 300.', ['60', '60, c’est 3 × 20. Mais 10² = 100. Donc 3 × 10² = 300.']],
  ['2 × 10³', '2 000', '2, puis 3 glissades : 2 000.', ['200', '200, c’est 2 glissades. Ici, 3 : 2 000.']],
  ['1,2 × 10²', '120', '2 glissades : 12, puis 120.', ['1 200', '1,2 × 10² = 120. On compte 2 glissades, pas 2 zéros.']],
  ['5 × 10⁻¹', '0,5', '5 ÷ 10 = 0,5.', ['−50', '5 × 10⁻¹ = 0,5. On divise 5 par 10. Rien ne passe sous zéro.']]
];
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c22 ? (p.pareil ? 'C’était le même nombre. ' : 'Ce n’était pas le même nombre. ') + p.d.c22 : avant(p); }

/* dans le pont et le Coup d'œil aussi : de vrais exposants, tous à la même hauteur (le « ⁴ » de la police est trop petit) */
const c22_expo = g => { (g.tagName === 'text' ? [g] : g.querySelectorAll('text')).forEach(t => { if(t.querySelector('tspan') || !/10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(t.textContent)) return; const m = t.textContent.split(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/); let haut = false; t.textContent = '';
    m.forEach((x, i) => { if(!x) return; const p = s('tspan', i % 2 ? {dy:'-.5em', style:'font-size:.72em'} : haut ? {dy:'.36em'} : {}); haut = i % 2 === 1; p.textContent = i % 2 ? [...x].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') : x; t.append(p); }); }); return g; };
{ const avant = pDessin; pDessin = (sp, B) => { const D = avant(sp, B); if(sp.type === 'ecrit') c22_expo(D.g); return D; }; }
{ const avant = nomSvg; nomSvg = (...a) => c22_expo(avant(...a)); }
