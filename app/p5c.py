# patch 5c : ponts.js — les deux exercices savent aussi parler de calculs (écritures, droites décalées, tableau à rangs, paires choisies)
import io
p='/tmp/claude-0/s/735456945946/scratchpad/app/ponts.js'; t=io.open(p,encoding='utf-8').read(); n=0
def rep(a,b):
    global t,n
    assert t.count(a)==1,(t.count(a),a[:80]); t=t.replace(a,b); n+=1

# une écriture : des mots et des fractions posées, sur une ou plusieurs lignes
rep("""/* un dessin qui ne bouge pas :""", r"""/* une écriture dans un dessin : des mots et des fractions posées (jetons : 'texte' ou [haut, bas]). Elle rétrécit pour tenir dans la largeur. */
function pExpr(J, cx, cy, z, larg){ if(!Array.isArray(J)) J = [J]; const g = s('g', {class:'pexpr'}), lw = t => String(t).length*.57 + .1;
  const W = J.map(j => Array.isArray(j) ? Math.max(lw(j[0]), lw(j[1]))*.82 + .3 : lw(j)), tot = W.reduce((a, b) => a + b, 0) + (J.length - 1)*.3; z = Math.min(z, larg/tot);
  let x = cx - tot*z/2; J.forEach((j, i) => { const w = W[i]*z, m = x + w/2;
    if(Array.isArray(j)){ const zz = z*.82; g.append(tx(m, cy - zz*.14, j[0], 'etiq fh', zz), s('line', {x1:x + 2, y1:cy + zz*.07, x2:x + w - 2, y2:cy + zz*.07, class:'pbarre'}), tx(m, cy + zz*.98, j[1], 'etiq fb', zz)); }
    else g.append(tx(m, cy + z*.36, j, 'etiq pecrit', z)); x += w + .3*z; }); return g; }
const pTxt = t => Array.isArray(t) ? t.map(j => Array.isArray(j) ? frS(j[0], j[1]) : j).join(' ') : String(t);
/* un dessin qui ne bouge pas :""")
rep("""    if(sp.txt) g.append(tx(cx, cy + z*.36, sp.txt, 'etiq pecrit', z));
    else g.append(""", """    if(sp.lignes){ const m = sp.lignes.length, zl = Math.min(z, B.h/(m*1.45)); sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, cy + (i - (m - 1)/2)*zl*1.4, zl, B.w - 8))); }
    else if(sp.txt) g.append(pExpr(sp.txt, cx, cy, z, B.w - 8));
    else g.append(""")
rep("const pNom = sp => { if(sp.txt) return sp.txt;", "const pNom = sp => { if(sp.lignes) return sp.lignes.map(pTxt).join(' · '); if(sp.txt) return pTxt(sp.txt);")

# la droite : elle peut partir d'ailleurs que 0 (v0), compter par 50 (uv), n'écrire qu'un nombre sur 5 (pasLab), avoir son zéro au milieu (zero)
rep("""  L.x = k => x0 + (x1 - x0)*k/(L.n*U);
  L.draw = () => { g.textContent = ''; const N = L.n*U, fin = o.f != null ? x0 + (x1 - x0)*o.f/U : L.x(L.k); g.append(s('line', {x1:x0 - mg*.45, y1:y, x2:x1 + mg*.45, y2:y, class:'pl-axe'}));
    if(fin > x0 + .5) g.append(s('line', {x1:x0, y1:y, x2:fin, y2:y, class:'pl-pris'}));
    for(let i = 0; i <= N; i++){ const gros = i % L.n === 0, mi = !gros && L.n === 10 && i % 5 === 0, hh = gros ? 13 : mi ? 10 : 7; g.append(s('line', {x1:L.x(i), y1:y - hh, x2:L.x(i), y2:y + hh, class:'pl-trait' + (gros ? ' gros' : '')})); }
    for(let u = 0; u <= U; u++) g.append(tx(L.x(u*L.n), y + (o.petit ? 30 : 34), u, 'etiq', o.petit ? 15 : 18));""",
"""  L.x = k => x0 + (x1 - x0)*k/(L.n*U); const pl = o.pasLab || 1, zr = (o.zero || 0), lab = u => o.labs ? o.labs[u] : String((o.v0 || 0) + u*(o.uv || 1)).replace('-', '−');
  L.val = () => lab(L.k/L.n);
  L.draw = () => { g.textContent = ''; const N = L.n*U, fin = o.f != null ? x0 + (x1 - x0)*o.f/U : L.x(L.k), xz = L.x(zr*L.n); g.append(s('line', {x1:x0 - mg*.45, y1:y, x2:x1 + mg*.45, y2:y, class:'pl-axe'}));
    if(Math.abs(fin - xz) > .5) g.append(s('line', {x1:xz, y1:y, x2:fin, y2:y, class:'pl-pris'}));
    for(let i = 0; i <= N; i++){ const un = i % L.n === 0, gros = un && (i/L.n) % pl === 0, mi = !gros && (un || (L.n === 10 && i % 5 === 0)), hh = gros ? 13 : mi ? 10 : 7; g.append(s('line', {x1:L.x(i), y1:y - hh, x2:L.x(i), y2:y + hh, class:'pl-trait' + (gros ? ' gros' : '')})); }
    for(let u = 0; u <= U; u++) if(u % pl === 0) g.append(tx(L.x(u*L.n), y + (o.petit ? 30 : 34), lab(u), 'etiq' + (zr && u === zr ? ' fb' : ''), o.petit || U/pl > 8 ? 15 : 18));""")
rep("""    if(o.actif || fin > x0 + .5 || o.f != null) g.append(""", """    if(o.actif || Math.abs(fin - xz) > .5 || o.f != null) g.append(""")
rep("""  if(c.type === 'droite'){ const L = pLigne(B, {n:c.n || 1, k:0, U:c.U || 1, actif:true, petit:deux});
    const C = {g:L.g, n:() => L.n, k:() => L.k, pose(n, k){ if(cpt) cpt.set(n); else L.n = n; L.k = k; L.draw(); },""",
"""  if(c.type === 'droite'){ const L = pLigne(B, {n:c.n || 1, k:(c.zero || 0)*(c.n || 1), U:c.U || 1, actif:true, petit:deux, labs:c.labs, v0:c.v0, uv:c.uv, pasLab:c.pasLab, zero:c.zero});
    /* une longue droite (0 à 20, 0 à 30) : le nombre sous le doigt s'écrit, et + et − finissent au pas près */
    const fin = !c.libre && (c.U || 1) >= 15 && (c.n || 1) === 1 && !c.v0 && !c.uv ? S.compteur({min:0, max:c.U, val:0, mot:c.unite || 'sur la droite', on:v => { L.k = v; L.draw(); }}) : null, lit = () => { if(c.lit || (c.U || 1) >= 8) L.nom = L.val() + (c.unite ? ' ' + c.unite : ''); };
    const C = {g:L.g, n:() => L.n, k:() => L.k, pose(n, k){ if(cpt) cpt.set(n); else L.n = n; if(fin) fin.set(k); L.k = k; lit(); L.draw(); },""")
rep("""fige(){ libre = false; if(cpt) cpt.bloque(true); L.g.classList.add('fige'); }, num(){ L.nums = true; L.draw(); }, nomme(t){ L.nom = t; L.draw(); }};""",
    """fige(){ libre = false; if(cpt) cpt.bloque(true); if(fin) fin.bloque(true); L.g.classList.add('fige'); }, num(){ if(L.n*L.U <= 12){ L.nums = true; L.draw(); } }, nomme(t){ L.nom = t; L.draw(); }};""")
rep("""Math.round((q.x - L.x0)/(L.x1 - L.x0)*L.n*L.U))); if(k !== L.k){ L.k = k; L.draw(); } };""", """Math.round((q.x - L.x0)/(L.x1 - L.x0)*L.n*L.U))); if(k !== L.k){ if(fin) fin.set(k); L.k = k; lit(); L.draw(); } };""")

# le tableau : des rangs au choix (milliers … millièmes)
rep("""  if(c.type === 'tableau'){ const cols = c.cols || 2, V = Array(cols).fill(0), W = 68, gap = 10, vir = 14, tot = cols*W + (cols - 1)*gap + vir, x0 = B.x + (B.w - tot)/2, g = s('g', {class:'ptab'});
    const noms = ['unités', 'dixièmes', 'centièmes'], cl = ['', ' fh', ' fc'], X = i => x0 + i*(W + gap) + (i > 0 ? vir : 0), y0 = B.y + 14, T = [];""",
"""  if(c.type === 'tableau'){ const RG = pRangs(c), cols = RG.length, V = Array(cols).fill(0), W = cols > 3 ? 60 : 68, gap = cols > 3 ? 8 : 10, iv = RG.indexOf(0), vir = iv >= 0 && iv < cols - 1 ? 14 : 0, tot = cols*W + (cols - 1)*gap + vir, x0 = B.x + (B.w - tot)/2, g = s('g', {class:'ptab'});
    const NOMS = {3:'milliers', 2:'centaines', 1:'dizaines', 0:'unités', '-1':'dixièmes', '-2':'centièmes', '-3':'millièmes'}, CL = {'-1':' fh', '-2':' fc', '-3':' fm'}, noms = RG.map(r => NOMS[r]), cl = RG.map(r => CL[r] || ''), X = i => x0 + i*(W + gap) + (vir && i > iv ? vir : 0), y0 = B.y + 14, T = [];""")
rep("""    g.append(tx(X(0) + W + (gap + vir)/2, y0 + 74, ',', 'etiq', 36));
    const D = 10**(cols - 1); return""", """    if(vir) g.append(tx(X(iv) + W + (gap + vir)/2, y0 + 74, ',', 'etiq', 36));
    const D = pTabD(c); return""")
rep("""/* la cible : le dessin que l'élève règle lui-même.""", """/* le tableau-cible : ses rangs (3 : milliers … −3 : millièmes), et par combien on multiplie pour lire un entier */
const pRangs = c => c.rangs || [0, -1, -2].slice(0, c.cols || 2), pTabD = c => { const R = pRangs(c); return 10**Math.max(0, -R[R.length - 1]); };
/* la cible : le dessin que l'élève règle lui-même.""")

# un tour : étiquette au choix, solution dite en clair, nom du résultat
rep("""sv.append(tx(12, 15, deux ? 'Les exemples' : 'L’exemple', 'ptag', 13),""", """sv.append(tx(12, 15, T.tag || (deux ? 'Les exemples' : 'L’exemple'), 'ptag', 13),""")
rep("""p.ex.type === 'ecrit' ? {x:60, y:24, w:220, h:104}""", """p.ex.type === 'ecrit' ? {x:24, y:24, w:292, h:104}""")
rep("""const a = p.ex.a, b = p.ex.b, sn = p.sol ? p.sol.n : p.cible.type === 'tableau' ? 10**((p.cible.cols || 2) - 1) : p.cible.type === 'carre' ? 100 : p.cible.n || b, sol = {n:sn, k:a*sn/b};
    const ok = () => C.k()*b === a*C.n() && C.k() > 0;""",
"""const a = p.ex.a, b = p.ex.b, sn = p.sol ? p.sol.n : p.cible.type === 'tableau' ? pTabD(p.cible) : p.cible.type === 'carre' ? 100 : p.cible.n || b, sol = {n:sn, k:p.sol && p.sol.k != null ? p.sol.k : a*sn/b};
    const ok = () => C.k()*sol.n === sol.k*C.n() && (C.k() > 0 || sol.k === 0);""")
rep("""if(ok()){ S.ask(`Même quantité ! Mais coupe comme l’exemple : en ${sol.n}.`); continue; }""", """if(ok()){ S.ask(p.exactMot || `Même quantité ! Mais coupe comme l’exemple : en ${sol.n}.`); continue; }""")
rep("""C.fige(); C.nomme(p.ex.txt && C.n() === sol.n ? p.ex.txt : pNom({a:C.k(), b:C.n()}));""", """C.fige(); C.nomme(p.nom || (typeof p.ex.txt === 'string' && C.n() === sol.n ? p.ex.txt : pNom({a:C.k(), b:C.n()})));""")
rep("""if(C.n() !== sol.n && p.cible.type !== 'tableau' && p.cible.type !== 'carre'){""", """if(C.n() !== sol.n && !p.nom && p.cible.type !== 'tableau' && p.cible.type !== 'carre'){""")

# coup d'œil : des paires choisies à la main (écritures, calculs), la question et les boutons au choix
rep("""function oeilPaires(o){ const hasard = L => L[Math.floor(Math.random()*L.length)], val = v => v[0]/v[1], P = [];""",
"""function oeilPaires(o){ const hasard = L => L[Math.floor(Math.random()*L.length)], val = v => v[0]/v[1], P = [];
  if(o.paires){ const oui = shuffle(o.paires.filter(q => q.pareil)).slice(0, 5), non = shuffle(o.paires.filter(q => !q.pareil)).slice(0, 5); return shuffle(oui.concat(non)).map(q => ({g:q.g, d:q.d, pareil:!!q.pareil, nom:q.nom})); }""")
rep("""tx(170, 160, '10 paires de dessins', 'etiq doux', 19),""", """tx(170, 160, o.paires ? '10 paires' : '10 paires de dessins', 'etiq doux', 19),""")
rep("""S.ask('Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.'); await S.suite('C’est parti');""", """S.ask(o.intro || 'Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.'); await S.suite('C’est parti');""")
rep("""S.ask('La même quantité ?', i > 0); const bon = p.pareil ? 'p' : 'n', r = await S.choix([{h:'Pareil', v:'p'}, {h:'Pas pareil', v:'n'}], bon);""",
    """S.ask(o.q || 'La même quantité ?', i > 0); const bon = p.pareil ? 'p' : 'n', r = await S.choix([{h:o.oui || 'Pareil', v:'p'}, {h:o.non || 'Pas pareil', v:'n'}], bon);""")
rep("""sv.append(tx(170, 44, r === bon ? 'Oui' : 'Non', 'etiq overd '""", """sv.append(tx(170, 44, r === bon ? (o.oui ? 'Juste' : 'Oui') : (o.oui ? 'Raté' : 'Non'), 'etiq overd '""")
rep("""      sv.append(mini(p.g, 22), mini(p.d, 228), tx(170, y + 30, pNom(p.g) + (p.pareil ? ' = ' : ' ≠ ') + pNom(p.d), 'etiq', 19), tx(170, y + 50, p.pareil ? 'pareil' : 'pas pareil', 'etiq doux', 14)); });""",
"""      const nom = p.nom || pNom(p.g) + (p.pareil ? ' = ' : ' ≠ ') + pNom(p.d), mots = p.g.type === 'ecrit' && p.d.type === 'ecrit', place = mots ? 316 : 150;
      if(!mots) sv.append(mini(p.g, 22), mini(p.d, 228)); sv.append(tx(170, y + 30, nom, 'etiq', Math.min(mots ? 23 : 19, place/(nom.length*.56))), tx(170, y + 50, (p.pareil ? o.oui || 'pareil' : o.non || 'pas pareil').toLowerCase(), 'etiq doux', 14)); });""")
io.open(p,'w',encoding='utf-8').write(t); print('ponts.js', n, 'remplacements')
