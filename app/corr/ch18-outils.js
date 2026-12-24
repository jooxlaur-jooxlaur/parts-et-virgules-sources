/* ───────── outils du chapitre 18 (préfixe c18_) ─────────
   Le fil : « 2 fois plus de l'un, 2 fois plus de l'autre ». On passe par « pour 1 », ou par un morceau facile (la moitié).
   Trois dessins qui reviennent : les choses elles-mêmes (assiettes, paquets…), le tableau à deux lignes avec ses flèches, la droite double.
   L'erreur visée partout : ajouter le même nombre des deux côtés (4 → 6 personnes, donc 200 → 202 g). */
const C18_CSS = `#scene.c18 .c18carte{fill:var(--carte);stroke:var(--trait2);stroke-width:2} #scene.c18 .c18carte.on{stroke:var(--haut);stroke-width:3} #scene.c18 .c18oeuf{fill:#FBE3C0;stroke:#B98A4B;stroke-width:1.6} #scene.c18 .c18oeuf.trou{fill:none;stroke:var(--doux);stroke-dasharray:4 4}
#scene.c18 .c18plat{fill:#F3ECDD;stroke:var(--trait2);stroke-width:2} #scene.c18 .c18far{fill:var(--prisdoux);stroke:var(--haut);stroke-width:1.5} #scene.c18 .c18plat.on{stroke:var(--haut);stroke-width:3.5}
#scene.c18 .c18fl{fill:none;stroke:var(--haut);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round} #scene.c18 .c18vue{fill:#FFEBD8;stroke:var(--haut);stroke-width:2.5} #scene.c18 .c18lien{stroke:var(--trait2);stroke-width:1.5;stroke-dasharray:3 4} #scene.c18 .c18tire{stroke:var(--haut);stroke-width:4;stroke-linecap:round} #scene.c18 .c18bouton{fill:var(--haut);stroke:#fff;stroke-width:3}
#scene.c18 .c18el{fill:#D9CFBC;stroke:#B9A78C;stroke-width:1} #scene.c18 .c18el.pris{fill:var(--pris);stroke:var(--haut)} #scene.c18 .c18paq{fill:none;stroke:var(--encre);stroke-width:2.2}
#scene.c18 .c18mur{fill:none;stroke:var(--encre);stroke-width:4;stroke-linejoin:round} #scene.c18 .c18sol{fill:#FBF5E8} #scene.c18 .c18meuble{fill:#E4DAC5;stroke:var(--trait2);stroke-width:1.5} #scene.c18 .c18orange{stroke:var(--pris);stroke-width:8;stroke-linecap:butt} #scene.c18 .c18regle{fill:#FFF2C9;stroke:#B98A4B;stroke-width:1.5} #scene.c18 .c18tr{stroke:var(--encre);stroke-width:1.8}
#scene.c18 .c18sirop{fill:var(--pris)} #scene.c18 .c18eau{fill:#B9DDF3} #scene.c18 .c18jaune{fill:#FFE066;stroke:var(--encre);stroke-width:1.8} #scene.c18 .c18cafe{fill:#C9A27A;stroke:var(--encre);stroke-width:1.8} #scene.c18 .c18verre{fill:none;stroke:var(--encre);stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round} #scene.c18 .c18sep{stroke:var(--carte);stroke-width:2} #scene.c18 .c18blanc{fill:#fff;stroke:var(--encre);stroke-width:1.8} #scene.c18 .c18bleu{fill:#3F7FD0;stroke:var(--encre);stroke-width:1.8}
#scene.c18 .c18corps{stroke:var(--encre);stroke-width:4;stroke-linecap:round;fill:none} #scene.c18 .c18corps.geant{stroke:var(--doux)} #scene.c18 .c18tete{fill:#FFE2B8;stroke:var(--encre);stroke-width:2.5} #scene.c18 .c18x{stroke:var(--encre);stroke-width:5;stroke-linecap:round} #scene.c18 .c18sac{fill:#FFF3DC;stroke:#B98A4B;stroke-width:2} #scene.c18 .c18fleau{stroke:var(--encre);stroke-width:4;stroke-linecap:round}
#scene.c18 .c18kg{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5} #scene.c18 .c18kg.on{fill:#FFEBD8;stroke:var(--haut)} #scene.c18 .c18case{fill:var(--carte);stroke:var(--trait2);stroke-width:1} #scene.c18 .c18case.pris{fill:var(--pris)}`;
const c18_seul = S => { if(!$('c18css')) document.head.append(h('style', {id:'c18css'}, C18_CSS)); S.svg.classList.add('c18', 'stable'); lie.moi = true; lie.sale(); };
const c18_vide = (S, y0, y1) => { S.vide(); c18_seul(S); if(y1) cadre(S, y0, y1); };
const c18_net = S => { $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('ans').className = ''; $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
const c18_m = x => x >= 1000 ? Math.floor(x/1000) + '\u00a0' + String(x % 1000).padStart(3, '0') : String(x);
const c18_l = (pas, n) => Array.from({length:n}, (_, i) => c18_m(pas*(i + 1))).join(', ');
const c18_plus = (x, n) => Array(n).fill(x).join(' + ');
/* un calcul court reste entier sur sa ligne : « 200 ÷ 4 = 50 » (C18-03) */
const c18_col = t => typeof t !== 'string' ? t : t.replace(/\d[\d,]*(?: [÷×+−] \d[\d,]*){1,2}(?: = \d[\d,]*)?(?: (?:€|g|kg|km|m|L)(?![\p{L}]))?/gu, m => m.length > 26 ? m : m.replace(/ /g, '\u00a0'));
const c18_v = x => String(x).replace('.', ',');
/* une phrase, puis on attend « Continuer » */
async function c18_dis(S, ask, note, info){ S.ask(c18_col(ask), !!note); if(note) S.note(c18_col(note), info); await S.suite(); c18_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la raison s'affiche */
async function c18_q(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {q:c18_col(o.q), oui:c18_col(o.oui), non:o.non && (x => c18_col(o.non(x))), apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c18_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. */
async function c18_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list.map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}))).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c18_net(S); return r; }
/* un geste à valider, puis on range */
async function c18_geste(S, A, o){ S.at = A; await essaie(S, A, o); S.at = null; c18_net(S); }
/* un compteur qui avance de « pas » en « pas » */
function c18_cpt(S, o){ let val = o.val || 0, bloc = false; const min = o.min || 0, moins = h('button', {class:'rond', id:'moins', 'aria-label':'Moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'Plus : ' + o.mot}, '+'), out = h('output', {id:'nparts'});
  $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, o.mot)), plus));
  const maj = () => { out.textContent = val + (o.u || ''); moins.disabled = bloc || val <= min; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(min, Math.min(o.max, x)); maj(); o.on(val); };
  moins.onclick = () => set(val - (o.pas || 1)); plus.onclick = () => set(val + (o.pas || 1)); maj(); o.on(val); return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; }
/* un geste « avance le compteur jusqu'à tant » */
function c18_jusqua(S, o, T){ const c = c18_cpt(S, o); return c18_geste(S, {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon - (o.pas || 1) : T.faux); }, hasard(){ c.set((o.min || 0) + (o.pas || 1)*Math.floor(Math.random()*((o.max - (o.min || 0))/(o.pas || 1) + 1))); }, fige(){ c.bloque(true); }},
  {but:T.but, nomme:() => T.nomme(c.val), indice:T.indice, montre:T.montre}); }
/* « pour 1 » sans diviser de tête : il essaie un nombre, le total s'écrit. o = {n parts, N le total, pas, u, mot, but, on(x, total écrit)}. Le total s'écrit DANS le dessin : il reste là pendant la correction (C18-02) */
function c18_vaut(S, o){ const r = o.N/o.n, tot = x => `${c18_plus(x, o.n)} = ${o.n*x}${o.u}`;
  return c18_jusqua(S, {pas:o.pas, max:r + 3*o.pas, val:0, u:o.u, mot:o.mot, on:x => o.on(x, x ? tot(x) : `en tout, il faut ${o.N}${o.u}`)},
    {bon:r, faux:r + o.pas, but:o.but, nomme:x => x ? `${o.n} fois ${x}${o.u} : ${o.n*x}${o.u}. Il faut ${o.N}${o.u}. ${o.n*x < o.N ? 'Mets plus.' : 'Mets moins.'}` : `C’est encore à 0. Touche +. En tout, il faut ${o.N}${o.u}.`,
      indice:`Lis le total, en bas du dessin. Change le nombre jusqu’à ${o.N}${o.u}.`, montre:`${tot(r)}. C’est le bon total.`}); }

/* LE tableau à deux lignes. T.cols = [[haut, bas], …] ; null = « ? ».
   T.fl = [[de, vers, texte du haut, texte du bas], …] : les flèches (un texte vide = pas encore de flèche de ce côté).
   T.som = [colonne, texte du haut, texte du bas] : « 4 + 2 » au-dessus, « 300 + 150 » dessous. T.croix : la diagonale. T.on = la colonne en cours. T.bas : une ligne dessous. */
function c18_tab(S, o){ const g = s('g'), X = 106, W = 222, H = 46, y = o.y || 62, T = {g, y, cols:o.cols.map(c => c.slice()), fl:[], som:null, croix:null, on:-1, bas:''}; S.svg.append(g);
  const nomT = (t, yy) => { const L = String(t).split('|'), z = Math.min(15, 86/(Math.max(...L.map(x => x.length))*.62)); return L.map((x, i) => tx(58, yy + 5 + (i - (L.length - 1)/2)*17, x, 'etiq', z)); };
  T.draw = () => { g.textContent = ''; const n = T.cols.length, cw = W/n, cx = i => X + (i + .5)*cw;
    o.noms.forEach((t, r) => g.append(s('rect', {x:10, y:y + r*H, width:X - 10, height:H, class:'tcn'}), ...nomT(t, y + r*H + H/2)));
    T.cols.forEach((c, i) => c.forEach((v, r) => { const vide = v === null || v === undefined; g.append(s('rect', {x:X + i*cw, y:y + r*H, width:cw, height:H, class:'tcc' + (T.on === i ? ' fin' : '')}), tx(cx(i), y + r*H + 31, vide ? '?' : c18_v(v), 'etiq' + (vide ? ' doux' : ''), 22)); }));
    const arc18 = (a, b, t, bas) => { const x1 = cx(a) + (b > a ? 9 : -9), x2 = cx(b) - (b > a ? 9 : -9), y0 = bas ? y + 2*H + 7 : y - 7, d = bas ? 1 : -1, m = (x1 + x2)/2, dir = x2 > x1 ? 1 : -1, large = Math.abs(b - a) > 1 ? 1.9 : 1;
      g.append(s('path', {d:`M${x1},${y0} Q${m},${y0 + d*30*large} ${x2},${y0 + d*2}`, class:'c18fl'}), s('path', {d:`M${x2 - 9*dir},${y0 + d*2} L${x2},${y0} L${x2 - 2*dir},${y0 + d*11}`, class:'c18fl'}), tx(m, y0 + (bas ? 15*large + 17 : -15*large - 5), t, 'etiq fh', 17)); };
    T.fl.forEach(([a, b, h1, b1]) => { if(h1) arc18(a, b, h1, false); if(b1) arc18(a, b, b1, true); });
    if(T.som){ const [i, h1, b1] = T.som; if(h1) g.append(tx(cx(i), y - 11, h1, 'etiq fh', 17)); if(b1) g.append(tx(Math.min(cx(i), 334 - b1.length*4.9), y + 2*H + 22, b1, 'etiq fh', 17)); }
    if(T.croix){ const [[c1, r1], [c2, r2]] = T.croix, P = (c, r) => [cx(c), y + r*H + H/2], [xa, ya] = P(c1, r1), [xb, yb] = P(c2, r2), L = Math.hypot(xb - xa, yb - ya), k = 21/L; [[xa, ya], [xb, yb]].forEach(q => g.append(s('circle', {cx:q[0], cy:q[1], r:20, class:'c18fl'}))); g.append(s('line', {x1:xa + (xb - xa)*k, y1:ya + (yb - ya)*k, x2:xb - (xb - xa)*k, y2:yb - (yb - ya)*k, class:'c18fl'}), tx((xa + xb)/2, (ya + yb)/2 + 8, '×', 'etiq fh', 24)); }
    if(T.bas) g.append(tx(170, y + 2*H + (T.fl.some(f => f[3]) || (T.som && T.som[2]) ? 66 : 34), T.bas, 'etiq', Math.min(18, 318/(T.bas.length*.6)))); return T; };
  T.met = x => { Object.assign(T, x); return T.draw(); };
  return T.draw(); }

/* LA droite double : deux graduations face à face. o = {haut, bas (les noms), U (nombre de pas), h:i => texte, b:i => texte ou '', lire, but} */
function c18_dd(S, o){ const X0 = 34, W = 272, U = o.U, y1 = 74, y2 = 128, px = i => X0 + W*i/U, g = s('g'), gc = s('g'), D = {i:0, h:o.h, b:o.b, sauts:null, vu:o.vu || (() => false), g}; S.svg.append(g, gc); let libre = true; const zl = U > 6 ? 14 : 16;
  D.draw = () => { g.textContent = ''; const L = s('g', {class:'ligne'}); g.append(L); [y1, y2].forEach(y => L.append(s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 12, y2:y, class:'axe'}))); g.append(tx(8, 12, o.haut, 'etiq g', 15), tx(8, 190, o.bas, 'etiq g', 15));
    for(let i = 0; i <= U; i++){ g.append(s('line', {x1:px(i), y1:y1 + 11, x2:px(i), y2:y2 - 11, class:'c18lien'})); L.append(s('line', {x1:px(i), y1:y1 - 9, x2:px(i), y2:y1 + 9, class:'tmaj'}), s('line', {x1:px(i), y1:y2 - 9, x2:px(i), y2:y2 + 9, class:'tmaj'})); const a = D.h(i), b = D.b(i, D); if(a !== '') g.append(tx(px(i), y1 - 18, a, 'etiq' + (D.vu(i, D) ? ' fh' : ''), zl)); if(b !== '') g.append(tx(px(i), y2 + 30, b, 'etiq' + (D.vu(i, D) ? ' fh' : ''), zl)); }
    (D.sauts || []).forEach(([a, b, t1, t2]) => { [[y1 - 36, -1, t1], [y2 + 38, 1, t2]].forEach(([y, d, t]) => { if(t) g.append(s('path', {d:`M${px(a) + 3},${y} Q${(px(a) + px(b))/2},${y + d*16} ${px(b) - 3},${y}`, class:'c18fl'}), s('path', {d:`M${px(b) - 12},${y + d*1} L${px(b) - 3},${y} L${px(b) - 7},${y + d*9}`, class:'c18fl'}), tx((px(a) + px(b))/2, y + (d < 0 ? -11 : 25), t, 'etiq fh', 15)); }); });
    gc.textContent = ''; if(o.but !== undefined && libre || D.i) gc.append(s('line', {x1:px(D.i), y1:y1 - 4, x2:px(D.i), y2:y2 + 4, class:'c18tire'}), s('circle', {cx:px(D.i), cy:(y1 + y2)/2, r:13, class:'c18bouton'})); if(o.lire) S.vif(o.lire(D.i)); return D; };
  D.met = x => { Object.assign(D, x); return D.draw(); };
  if(o.but !== undefined){ S.glisse(x => { if(!libre) return; D.i = Math.max(0, Math.min(U, Math.round((x - X0)/W*U))); D.draw(); });
    D.A = {ok:() => D.i === D.but, gagne(){ D.i = D.but; D.draw(); }, rate(){ D.i = D.but > 1 ? D.but - 1 : D.but + 1; D.draw(); }, hasard(){ D.i = Math.floor(Math.random()*(U + 1)); D.draw(); }, fige(){ libre = false; S.svg.classList.remove('drag'); D.draw(); }}; D.but = o.but; D.libre = x => { libre = x; S.svg.classList.toggle('drag', x); }; }
  return D.draw(); }

/* les recettes : chaque carte nourrit 2 personnes avec 3 œufs. trou : le 3e œuf de la dernière carte manque */
function c18_cartes(S){ const g = s('g'), R = {k:0}; S.svg.append(g); R.set = (k, trou) => { R.k = k; g.textContent = ''; for(let j = 0; j < 3; j++){ if(j >= k) continue; const x = 14 + j*106; g.append(s('rect', {x, y:16, width:100, height:118, rx:12, class:'c18carte'})); [0, 1].forEach(i => g.append(ami(x + 28 + 44*i, 48, COL[(2*j + i) % 4], .95).hum('content').g)); [0, 1, 2].forEach(i => g.append(s('ellipse', {cx:x + 22 + 28*i, cy:104, rx:11, ry:14.5, class:'c18oeuf' + (trou && j === k - 1 && i === 2 ? ' trou' : '')}))); g.append(tx(x + 50, 158, `${3*(j + 1) - (trou && j === k - 1 ? 1 : 0)} œufs`, 'etiq', 17)); } return R; }; return R; }

/* les assiettes : une par personne, avec sa farine. R.val[j] : la farine de l'assiette j ; R.cumul : jusqu'où on a compté */
function c18_plats(S, o){ const g = s('g'), R = {n:o.n, val:Array(o.max).fill(0), cumul:0, qui:0}; S.svg.append(g); const pas = 320/o.max, X = j => 10 + pas*(j + .5);
  R.draw = () => { g.textContent = ''; for(let j = 0; j < R.n; j++){ const v = R.val[j]; g.append(ami(X(j), 34, COL[j % 4], 1).hum(v ? 'content' : 'neutre').g, s('circle', {cx:X(j), cy:94, r:25, class:'c18plat' + (j < R.cumul ? ' on' : '')})); if(v) g.append(s('circle', {cx:X(j), cy:94, r:Math.min(20, v < 5 ? 3 : 9 + v/6), class:'c18far'})); g.append(tx(X(j), 142, v + ' g', 'etiq', 16)); if(j < R.cumul) g.append(tx(X(j), 172, v*(j + 1), 'etiq fh', 17)); }
    if(R.cumul) g.append(tx(170, 196, 'la farine, comptée assiette par assiette', 'etiq doux', 14)); return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }

/* des élèves en rangées : cols colonnes, lig lignes ; les a premiers (colonne par colonne) sont orange. R.paq(k) entoure k colonnes. */
function c18_classe(S, o){ const g = s('g'), gp = s('g'), pas = Math.min(31, 316/o.cols), x0 = 170 - pas*o.cols/2, y0 = o.y || 24; S.svg.append(g, gp);
  for(let c = 0; c < o.cols; c++) for(let l = 0; l < o.lig; l++) g.append(s('circle', {cx:x0 + pas*(c + .5), cy:y0 + 29*l + 12, r:Math.min(11, pas/2 - 3), class:'c18el' + (c*o.lig + l < o.a ? ' pris' : '')}));
  return {paq(k){ gp.textContent = ''; for(let c = 0; c < k; c++) gp.append(s('rect', {x:x0 + pas*c + 2, y:y0 - 5, width:pas - 4, height:29*o.lig + 5, rx:11, class:'c18paq'}), tx(x0 + pas*(c + .5), y0 + 29*o.lig + 20, c + 1, 'etiq', 15)); }}; }
/* le carré de 100 : N cases prises, colonne par colonne */
function c18_cent(S, N, x, y, c){ const u = c/10; for(let i = 0; i < 100; i++) S.svg.append(s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'c18case' + (i < N ? ' pris' : '')})); S.svg.append(s('rect', {x, y, width:c, height:c, class:'c18paq'})); }

/* le même carré, en 4 blocs de 25 : un bloc orange, un quart (C18-06) */
function c18_quart(S){ const u = 14, x = 14, y = 12, c = 10*u; for(let i = 0; i < 100; i++){ const co = i % 10, li = Math.floor(i/10); S.svg.append(s('rect', {x:x + co*u, y:y + li*u, width:u, height:u, class:'c18case' + (co < 5 && li < 5 ? ' pris' : '')})); }
  [0, 1, 2, 3].forEach(k => { const X = x + (k % 2)*c/2, Y = y + Math.floor(k/2)*c/2; S.svg.append(s('rect', {x:X, y:Y, width:c/2, height:c/2, class:'c18paq'}), tx(X + c/4, Y + c/4 + 8, '25', 'etiq', 22)); });
  S.svg.append(tx(172, 48, '100 cases, 4 blocs', 'etiq g', 16), tx(172, 74, '1 bloc : 25 cases', 'etiq g', 16), tx(172, 122, '25 %', 'etiq g fh', 36)); }

/* le plan d'une chambre. 1 cm du plan = 44 dans le dessin. R.set(k) : k cm mesurés sur le mur ; sous le plan, le vrai mur, un bloc par cm. */
function c18_plan(S, o){ const cm = 44, L = o.L, x = 170 - L*cm/2, y = 24, H = o.H || 66, g = s('g'), gb = s('g'), R = {k:0, cumul:0}; S.svg.append(g);
  g.append(s('rect', {x, y, width:L*cm, height:H, class:'c18sol'}));
  if(!o.vide) g.append(s('rect', {x:x + 8, y:y + 8, width:32, height:H - 26, rx:4, class:'c18meuble'}), tx(x + 24, y + 28, 'lit', 'etiq doux', 12));
  g.append(s('rect', {x, y, width:L*cm, height:H, class:'c18mur'}), tx(8, 14, 'Le plan', 'etiq g', 14)); const yr = y + H + 6;
  if(o.regle !== false){ const n = Math.ceil(L) + 1, xr = x; g.append(s('rect', {x:xr - 8, y:yr, width:n*cm + 16 - (Number.isInteger(L) ? cm : 0), height:28, rx:4, class:'c18regle'})); for(let i = 0; i <= n*2 - (Number.isInteger(L) ? 2 : 0); i++) g.append(s('line', {x1:xr + i*cm/2, y1:yr, x2:xr + i*cm/2, y2:yr + (i % 2 ? 6 : 10), class:'c18tr'})); for(let i = 0; i <= n - (Number.isInteger(L) ? 1 : 0); i++) g.append(tx(xr + i*cm, yr + 24, i, 'etiq', 13)); g.append(tx(xr + n*cm + (Number.isInteger(L) ? -cm : 0) + 14, yr + 20, 'cm', 'etiq g doux', 13)); }
  S.svg.append(gb); const w = 316/(o.max || L), yb = 170, m = o.m || 2;
  R.set = (k, cumul) => { R.k = k; gb.textContent = ''; if(k) gb.append(s('line', {x1:x, y1:y + H, x2:x + k*cm, y2:y + H, class:'c18orange'})); if(o.echelle) gb.append(tx(68, 14, ': ' + o.echelle, 'etiq g fh', 14)); if(!k) return R; gb.append(tx(8, yb - 10, 'Le vrai mur', 'etiq g', 14));
    for(let i = 0; i < k; i++){ const f = Math.min(1, k - i); gb.append(s('rect', {x:12 + i*w + 1, y:yb, width:w*f - 2, height:34, rx:5, class:'ruban'}), tx(12 + (i + f/2)*w, yb + 23, `${m*f} m`, 'numero', Math.min(18, w*f*.36))); if(cumul && i < cumul) gb.append(tx(12 + (i + f)*w - (i + f)*w/k*.02, yb + 54, `${m*(i + f)} m`, 'etiq fh dr', 16)); } return R; };
  return R.set(0); }

/* le verre : des doses empilées. a de sirop en bas, b d'eau au-dessus */
function c18_verre(S, o){ const g = s('g'), R = {a:0, b:0}; S.svg.append(g); const x = o.x || 112, w = o.w || 92, H = o.h || 28, max = o.max || 6, y1 = o.y || 188;
  R.set = (a, b, num) => { Object.assign(R, {a, b}); g.textContent = ''; for(let i = 0; i < a + b; i++) g.append(s('rect', {x, y:y1 - H*(i + 1), width:w, height:H - 1.5, class:i < a ? 'c18sirop' : 'c18eau'}), num ? tx(x + w/2, y1 - H*(i + 1) + H/2 + 6, i + 1, 'etiq', 16) : s('g'));
    g.append(s('path', {d:`M${x - 3},${y1 - H*max - 6} V${y1 + 1} H${x + w + 3} V${y1 - H*max - 6}`, class:'c18verre'})); if(a) g.append(tx(x + w + 14, y1 - H*a/2 + 5, plu(a, 'dose') + ' de sirop', 'etiq g fh', 15)); if(b) g.append(tx(x + w + 14, y1 - H*(a + b/2) + 5, plu(b, 'dose') + ' d’eau', 'etiq g', 15)); return R; };
  return R.set(0, 0); }

/* un bonhomme de hauteur H, les pieds en y */
const c18_perso = (x, y, H, geant) => { const r = H*.1, yt = y - H + r; return s('g', null, s('path', {d:`M${x},${yt + r} V${y - H*.42} M${x},${y - H*.42} L${x - H*.12},${y} M${x},${y - H*.42} L${x + H*.12},${y} M${x - H*.16},${y - H*.56} L${x},${y - H*.7} L${x + H*.16},${y - H*.56}`, class:'c18corps' + (geant ? ' geant' : '')}), s('circle', {cx:x, cy:yt, r, class:'c18tete'})); };
function c18_lea(S, fin){ const m = 60, y = 206; S.svg.append(s('line', {x1:30, y1:y, x2:326, y2:y, class:'c18mur'}), s('line', {x1:30, y1:y - 2.5*m, x2:326, y2:y - 2.5*m, class:'c18mur'}), tx(30, y - 2.5*m - 9, 'le plafond : 2,50 m', 'etiq g doux', 14)); [1, 2].forEach(v => S.svg.append(s('line', {x1:30, y1:y - v*m, x2:42, y2:y - v*m, class:'c18tr'}), tx(48, y - v*m + 5, v + ' m', 'etiq g doux', 13)));
  S.svg.append(c18_perso(110, y, 1.4*m), tx(110, y + 22, '10 ans : 1,40 m', 'etiq', 14)); if(!fin) S.svg.append(tx(250, y - 40, '?', 'etiq doux', 60), tx(250, y + 22, '20 ans', 'etiq', 15));
  else S.svg.append(c18_perso(250, y, 2.8*m, true), s('line', {x1:205, y1:y - 10, x2:295, y2:y - 130, class:'c18x'}), s('line', {x1:295, y1:y - 10, x2:205, y2:y - 130, class:'c18x'}), tx(255, y + 22, '20 ans : 2,80 m ?', 'etiq', 14)); }

/* la balance : k petits paquets à gauche, un gros à droite. Elle penche tant que les poids sont différents. */
function c18_balance(S, o){ const g = s('g'), R = {k:1}; S.svg.append(g); const sac = (cx, yb, w, H, t1) => g.append(s('path', {d:`M${cx - w/2},${yb} L${cx - w/2 + 3},${yb - H} H${cx + w/2 - 3} L${cx + w/2},${yb}Z`, class:'c18sac'}), ...(w < 50 ? t1.split(' ').map((t, i) => tx(cx, yb - H/2 + 17*i, t, 'etiq', 12.5)) : [tx(cx, yb - H/2 + 6, t1, 'etiq', Math.min(16, w*.27))]));
  R.set = k => { R.k = k; g.textContent = ''; const d = o.g*k - o.G, t = d === 0 ? 0 : d < 0 ? -1 : 1, dy = t*(4 + 14*Math.min(1, Math.abs(d)/o.G)), yl = 128 + dy, yr = 128 - dy; g.append(s('line', {x1:84, y1:yl + 8, x2:256, y2:yr + 8, class:'c18fleau'}), s('path', {d:'M170,136 L154,168 H186Z', class:'c18meuble'}));
    [[84, yl], [256, yr]].forEach(([x, y]) => g.append(s('line', {x1:x - 74, y1:y, x2:x + 74, y2:y, class:'c18fleau'}))); const w = Math.min(62, 142/k); for(let i = 0; i < k; i++) sac(84 + (i - (k - 1)/2)*w, yl - 2, w - 4, 48, o.g + ' g'); sac(256, yr - 2, 88, 76, o.G >= 1000 ? o.G/1000 + ' kg' : o.G + ' g');
    g.append(tx(84, 188, `${c18_m(o.g*k)} g : ${o.p*k} €`, 'etiq fh', 18), tx(256, 188, `${c18_m(o.G)} g : ${c18_v(o.P)} €`, 'etiq', 18)); if(!t) g.append(tx(170, 210, 'le même poids', 'etiq doux', 14)); return R; };
  R.set(1); return R; }

/* la caisse de kilos : 5 rangées de 3 kg, qu'on peut aussi lire comme 3 colonnes de 5 kg */
function c18_caisse(S, o){ const {a, b, p} = o, g = s('g'), R = {}, w = 50, hh = Math.min(27, 136/b), x0 = 92, y0 = 34; S.svg.append(g);
  R.set = (k, mode) => { g.textContent = ''; for(let r = 0; r < b; r++) for(let c = 0; c < a; c++){ if(r >= k) continue; g.append(s('rect', {x:x0 + c*w + 1.5, y:y0 + r*hh + 1.5, width:w - 3, height:hh - 3, rx:5, class:'c18kg' + (mode === 'col' ? (c === 0 ? ' on' : '') : r === k - 1 ? ' on' : '')}), tx(x0 + (c + .5)*w, y0 + (r + .5)*hh + 5, '1 kg', 'etiq', 14)); }
    if(mode !== 'col') for(let r = 0; r < k; r++) g.append(tx(x0 + a*w + 10, y0 + (r + .5)*hh + 6, p*(r + 1) + ' €', 'etiq g' + (r === k - 1 ? ' fh' : ''), 16)); else { for(let c = 0; c < a; c++) g.append(tx(x0 + (c + .5)*w, y0 + b*hh + 19, o.col || '? €', 'etiq' + (c ? '' : ' fh'), 16)); g.append(tx(x0 + a*w + 12, y0 + b*hh/2 - 2, `${p*b} €`, 'etiq g', 18), tx(x0 + a*w + 12, y0 + b*hh/2 + 18, 'en tout', 'etiq g', 15)); }
    if(k) g.append(tx(x0 + a*w/2, y0 - 10, mode === 'col' ? `${a} colonnes de ${b} kg` : `une rangée : ${a} kg`, 'etiq doux', 15)); return R; }; R.o = o; return R; }

/* deux étiquettes côte à côte, et « pour 1 » dessous quand on l'a trouvé */
function c18_etiq2(S, A, B, un){ const g = s('g'), R = {a:'?', b:'?', B, fois:null}; S.svg.append(g); R.met = x => { Object.assign(R, x); g.textContent = ''; [[A, 88, R.a], [R.B, 252, R.b]].forEach(([L, x, v]) => { g.append(s('rect', {x:x - 74, y:16, width:148, height:92, rx:14, class:'c18carte'}), tx(x, 54, L[0], 'etiq', 27), tx(x, 92, L[1], 'etiq', 27), ...(un ? [s('path', {d:`M${x},114 V136 M${x - 7},129 L${x},137 L${x + 7},129`, class:'c18fl'}), tx(x, 164, `${un} : ${v}`, 'etiq' + (v === '?' ? ' doux' : ' fh'), 21)] : [])); });
  if(R.fois) g.append(s('path', {d:'M88,113 Q170,150 246,118', class:'c18fl'}), s('path', {d:'M235,117 L247,117 L240,127', class:'c18fl'}), tx(170, 158, R.fois[0], 'etiq fh', 18), ...(R.fois[1] ? [tx(170, 184, R.fois[1], 'etiq', 17)] : [])); return R; }; return R.met({}); }

/* ───────── le pont : la droite double. D'abord « pour 1 », puis la réponse. ───────── */
async function c18_pontTour(S, T, t){ c18_vide(S, -4, 198); const {a, b, r, U} = T, N = a*r, u = T.u; S.vif(t ? 'Refais-le ici · un deuxième, avec d’autres nombres' : 'Refais-le ici'); let val = 0, montre = 0;
  const D = c18_dd(S, {haut:T.haut, bas:T.bas, U, h:i => String(i), b:i => i === 0 ? '0' : val && (i <= a || i <= montre) ? String(val*i) : i === b ? '?' : '', vu:i => i === (montre ? b : a)});
  await c18_vautPont(S, T, x => { val = x; D.draw(); }); val = r; D.draw();
  await c18_q(S, Object.assign({anime:async () => { for(montre = a; montre <= Math.max(a, b); montre++){ D.draw(); if(montre >= b) break; await S.wait(420); } montre = Math.max(a, b); D.met({i:b}); }}, T.fin));
  await c18_dis(S, `${T.dit(b)} : ${b*r}${u}.`, `Pour 1 : ${r}${u}. Puis ${b} fois ${r} : ${b*r}. Sur les deux droites, chaque pas du haut va avec un pas du bas.`); }
function c18_vautPont(S, T, on){ const N = T.a*T.r; return c18_jusqua(S, {pas:T.pas, max:T.r + 3*T.pas, val:0, u:T.u, mot:T.mot, on}, {bon:T.r, faux:T.r + T.pas, but:T.but, nomme:x => x ? `Là, tu lis ${T.a*x}${T.u} sous le ${T.a}. Il faut ${N}${T.u}. ${T.a*x < N ? 'Mets plus.' : 'Mets moins.'}` : `C’est encore à 0. Touche +. Il faut lire ${N}${T.u} sous le ${T.a}.`, indice:`Partage ${N} en ${T.a}. Vérifie sous le ${T.a} : tu dois lire ${N}.`, montre:`Pour 1 : ${T.r}${T.u}. Sous le ${T.a}, on lit bien ${N}${T.u}.`}); }
const c18_pont = L => Object.assign(async S => { for(let t = 0; t < L.length; t++) await c18_pontTour(S, L[t], t); }, {id:'pont', pont:L});

/* ───────── le Coup d'œil : deux étiquettes, la même proportion ou pas. La raison passe toujours par « pour 1 ». ───────── */
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c18 ? (p.pareil ? 'C’était pareil. ' : 'Ce n’était pas pareil. ') + p.d.c18 : avant(p); }
const c18_bilan = o => { const f0 = oeil(o), N = new Map(o.paires.map(p => ['Regarde. ' + oeilPourquoi(p), p])), f = async S => { c18_seul(S); const n0 = S.note; let rate = [];
    S.note = (t, ...r) => { if(N.has(t)) rate.push(N.get(t)); if(String(t).startsWith('Pour réussir')){ const L = [...S.svg.querySelectorAll('text')].filter(e => /^(pas )?pareil$/i.test(e.textContent.trim())); L.forEach((e, i) => { const p = rate[i]; if(p) e.replaceWith(tx(170, +e.getAttribute('y'), (p.pareil ? 'Pareil. ' : 'Pas pareil. ') + p.d.c18c, 'etiq', 18)); }); rate = []; } return n0.call(S, t, ...r); };
    try { return await f0(S); } finally { S.note = n0; } }; return Object.assign(f, {id:'oeil', oeil:o}); };
const c18_oeil = () => { const E = L => ({type:'ecrit', lignes:L, a:0, b:1}), M = (g, d, pareil, pq, c) => ({g:E(g), d:Object.assign(E(d), {c18:pq, c18c:c}), pareil, nom:g.join(' : ') + ' · ' + d.join(' : ')});
  /* au bilan, chaque paire ratée redit pourquoi, en court (C18-11) */
  return c18_bilan({q:'La même proportion ?', intro:'Deux étiquettes. Cherche « pour 1 » de chaque côté. Le même nombre ? Alors c’est pareil. Prends ton temps.', paires:[
    M(['2 kg', '10 €'], ['3 kg', '15 €'], true, '1 kg : 5 € des deux côtés.', '1 kg : 5 € des deux côtés.'), M(['2 kg', '10 €'], ['3 kg', '11 €'], false, '1 kg : 5 €. Donc 3 kg : 15 €, pas 11 €.', '3 kg : il faudrait 15 €.'),
    M(['1 L', '3 €'], ['4 L', '12 €'], true, '1 L : 3 €. 4 L : 3, 6, 9, 12 €.', '1 L : 3 € des deux côtés.'), M(['1 L', '3 €'], ['4 L', '6 €'], false, '1 L : 3 €. Donc 4 L : 12 €, pas 6 €.', '4 L : il faudrait 12 €.'),
    M(['4 parts', '80 g'], ['2 parts', '40 g'], true, 'La moitié des parts, la moitié des grammes. 1 part : 20 g des deux côtés.', '1 part : 20 g des deux côtés.'), M(['4 parts', '80 g'], ['2 parts', '78 g'], false, 'La moitié des parts : la moitié de 80 g, donc 40 g. On n’enlève pas 2.', '2 parts : il faudrait 40 g.'),
    M(['1 h', '5 km'], ['3 h', '15 km'], true, '1 h : 5 km. 3 h : 5, 10, 15 km.', '1 h : 5 km des deux côtés.'), M(['1 h', '5 km'], ['3 h', '7 km'], false, '1 h : 5 km. Donc 3 h : 15 km. On n’ajoute pas 2.', '3 h : il faudrait 15 km.'),
    M(['5 stylos', '10 €'], ['3 stylos', '6 €'], true, '1 stylo : 2 € des deux côtés.', '1 stylo : 2 € des deux côtés.'), M(['5 stylos', '10 €'], ['3 stylos', '8 €'], false, '1 stylo : 2 €. Donc 3 stylos : 6 €, pas 8 €.', '3 stylos : il faudrait 6 €.'),
    M(['100 g', '2 €'], ['400 g', '8 €'], true, '4 fois plus de grammes : 4 fois plus cher. 2, 4, 6, 8 €.', '100 g : 2 € des deux côtés.'), M(['100 g', '2 €'], ['400 g', '5 €'], false, '4 fois plus de grammes : 2, 4, 6, 8. Il faudrait 8 €, pas 5 €.', '400 g : il faudrait 8 €.'),
    M(['3 œufs', '30 g'], ['5 œufs', '50 g'], true, 'Pour 1 œuf : 10 g des deux côtés.', '1 œuf : 10 g des deux côtés.'), M(['3 œufs', '30 g'], ['5 œufs', '32 g'], false, 'Pour 1 œuf : 10 g. Donc 5 œufs : 50 g, pas 32 g.', '5 œufs : il faudrait 50 g.'),
    M(['2 billets', '8 €'], ['1 billet', '4 €'], true, '2 billets : 8 €. 1 billet : la moitié, 4 €.', '1 billet : 4 € des deux côtés.'), M(['2 billets', '8 €'], ['1 billet', '7 €'], false, '1 billet : la moitié de 8 €, donc 4 €. On n’enlève pas 1.', '1 billet : il faudrait 4 €.')]}); };
lexAjoute('echelle', 'échelles?', 'L’échelle d’un plan', 'La règle du plan. Elle dit combien vaut 1 cm en vrai. Exemple : 1 cm pour 2 m.', ['ligne', 0, 3, [1]]);
lexAjoute('dose', 'doses?', 'Une dose', 'Une quantité qu’on verse toujours pareille : un bouchon, une cuillère, un petit verre.');
lexAjoute('prodcroix', 'produit en croix', 'Le produit en croix', 'Un raccourci. On multiplie les deux nombres en face, en croix. Puis on divise par le nombre qui reste.');
