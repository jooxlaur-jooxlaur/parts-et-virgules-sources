
/* ═════════ LES PONTS ENTRE LES DESSINS ═════════
   Deux pages de plus à la fin de 8 chapitres, juste avant le défi.
   « Refais-le ici » : un exemple reste en haut. L'élève refait la même quantité dans un autre dessin, lui-même.
     Les vues liées se taisent sur cette page : c'est lui qui fait le lien, pas la machine. Puis il finit deux phrases.
   « Coup d'œil » : dix paires de dessins. Pareil, ou pas pareil ? Juste oui ou non. Pas de chrono.
   Source : Rau, Aleven & Rummel 2017, J. Educ. Psychol. 109(3) — comprendre le lien d'abord, le voir vite ensuite ;
   faire le lien soi-même a mieux marché que le voir se faire tout seul. 🟡 une seule étude, élèves de 9 à 13 ans. */

/* une écriture dans un dessin : des mots et des fractions posées (jetons : 'texte' ou [haut, bas]). Elle rétrécit pour tenir dans la largeur. */
function pExpr(J, cx, cy, z, larg){ if(!Array.isArray(J)) J = [J]; const g = s('g', {class:'pexpr'}), /* largeur d'un texte, en « hauteurs de lettre » : mesurée sur la police (un 0 est large, une virgule étroite) */
  lw = t => [...String(t)].reduce((a, c) => a + (/\d/.test(c) ? .67 : /[ ,.:·’']/.test(c) ? .31 : /[()⁰¹²³⁴⁵⁶⁷⁸⁹⁻rt]/.test(c) ? .43 : /[%m]/.test(c) ? .97 : .62), 0) + .1;
  const W = J.map(j => Array.isArray(j) ? Math.max(lw(j[0]), lw(j[1]))*.82 + .3 : lw(j)), tot = W.reduce((a, b) => a + b, 0) + (J.length - 1)*.3; z = Math.min(z, larg/tot);
  let x = cx - tot*z/2; J.forEach((j, i) => { const w = W[i]*z, m = x + w/2;
    if(Array.isArray(j)){ const zz = z*.82; g.append(tx(m, cy - zz*.14, j[0], 'etiq fh', zz), s('line', {x1:x + 2, y1:cy + zz*.07, x2:x + w - 2, y2:cy + zz*.07, class:'pbarre'}), tx(m, cy + zz*.98, j[1], 'etiq fb', zz)); }
    else g.append(tx(m, cy + z*.36, j, 'etiq pecrit', z)); x += w + .3*z; }); return g; }
const pTxt = t => Array.isArray(t) ? t.map(j => Array.isArray(j) ? frS(j[0], j[1]) : j).join(' ') : String(t);
/* un dessin qui ne bouge pas : sp = {type, a, b, n (traits de coupe ; 0 = sans traits), txt} dans la boîte B = {x, y, w, h} */
function pDessin(sp, B){
  const g = s('g', {class:'pdes'}), f = sp.a/sp.b, U = Math.max(1, Math.ceil(f - 1e-9)), n = sp.n === undefined ? sp.b : sp.n, R = {g, sp, num(){}};
  const net = n > 0 && n <= 12 && Number.isInteger(sp.a*n/sp.b), k = net ? sp.a*n/sp.b : 0;
  if(sp.type === 'barre'){ const gap = 12, w = (B.w - (U - 1)*gap)/U, hh = Math.min(B.h, 58, w*.42), y = B.y + (B.h - hh)/2, P = [];
    for(let u = 0; u < U; u++){ const x = B.x + u*(w + gap);
      if(net){ const F = barre({x, y, w, h:hh, n}); F.parts.forEach((p, i) => { prendre(p, u*n + i < k); if(u*n + i < k) P.push(p); }); g.append(F.g); }
      else { const F = barre({x, y, w, h:hh, n:1}), ff = Math.max(0, Math.min(1, f - u)); g.append(F.g); if(ff > 0) g.append(s('rect', {x:x + 1.5, y, width:Math.max(1, w*ff - 3), height:hh, rx:7, class:'plisse'})); } }
    R.num = () => P.forEach((p, i) => g.append(tx(p.cx, p.cy + 6, i + 1, 'etiq pnum on', Math.min(17, p.w*.6)))); }
  else if(sp.type === 'pizza'){ const r = Math.min(B.h/2, B.w/2) - 2, cx = B.x + B.w/2, cy = B.y + B.h/2;
    if(net){ const F = pizza({cx, cy, r, n}); F.parts.forEach((p, i) => prendre(p, i < k)); g.append(F.g); R.num = () => F.parts.slice(0, k).forEach((p, i) => g.append(tx(p.cx, p.cy + 6, i + 1, 'etiq pnum on', 16))); }
    else { const F = pizza({cx, cy, r, n:1}); g.append(F.g, s('path', {d:arc(cx, cy, r*.84, -Math.PI/2, -Math.PI/2 + 2*Math.PI*Math.min(1, f)), class:'plisse'})); } }
  else if(sp.type === 'droite'){ const L = pLigne(B, {n:n || 1, k:net ? k : 0, U, f:net ? null : f, petit:B.h < 90}); g.append(L.g); R.num = () => { L.nums = true; L.draw(); }; }
  else if(sp.type === 'carre'){ const c = Math.min(B.h, B.w) - 2, u = c/10, x = B.x + (B.w - c)/2, y = B.y + (B.h - c)/2, N = Math.round(f*100);
    for(let i = 0; i < 100; i++) g.append(s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'pc' + (i < N ? ' pris' : '')}));
    g.append(s('rect', {x, y, width:c, height:c, rx:2, class:'pcadre'})); }
  else if(sp.vu){ const cx = B.x + B.w/2;      // un calcul écrit, et en dessous le dessin de ce qu'il veut dire
    if(sp.lignes) sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, B.y + 6 + i*23, 17, B.w - 8))); else g.append(pExpr(sp.txt, cx, B.y + 14, 27, B.w - 8));
    g.append(pVu(sp.vu, {x:B.x + 14, y:B.y + (sp.lignes ? 44 : 42), w:B.w - 28, h:B.h - (sp.lignes ? 42 : 40)})); }
  else { const cx = B.x + B.w/2, cy = B.y + B.h/2, z = Math.min(46, B.h*.42);
    if(sp.lignes){ const m = sp.lignes.length, zl = Math.min(z, B.h/(m*1.45)); sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, cy + (i - (m - 1)/2)*zl*1.4, zl, B.w - 8))); }
    else if(sp.txt) g.append(pExpr(sp.txt, cx, cy, z, B.w - 8));
    else g.append(tx(cx, cy - 7, sp.a, 'etiq fh', z*.8), s('line', {x1:cx - z*.55, y1:cy + 2, x2:cx + z*.55, y2:cy + 2, class:'pbarre'}), tx(cx, cy + z*.8 + 2, sp.b, 'etiq fb', z*.8)); }
  return R; }
/* les petits dessins sous un calcul écrit. V = une liste de {type:'barre', a, b, n, ajout (violet : ce qu'on ajoute), tot (étiquette au-dessus du tout), totK (au-dessus de l'orange), dans (écrit dans chaque part prise), sous}
   ou {type:'evo', pct, tot} : un prix (100 %) et sa hausse ou sa baisse. */
function pVu(V, B){ const g = s('g', {class:'pvu'}), m = V.length, gap = 12, haut = V.some(v => v.tot || v.totK) ? 17 : 0, bas = V.some(v => v.sous) ? 15 : 0,
    wi = Math.min(m === 1 ? 196 : 124, (B.w - gap*(m - 1))/m), x0 = B.x + (B.w - (wi*m + gap*(m - 1)))/2, y = B.y + haut, hh = Math.min(B.h - haut - bas, 44, wi*.42);
  const acc = (x1, x2, lab, cls) => g.append(s('path', {d:`M${x1},${y - 2} v-4 H${x2} v4`, class:'pacc'}), tx((x1 + x2)/2, y - 9, lab, 'etiq ' + (cls || ''), 13));
  V.forEach((v, i) => { const x = x0 + i*(wi + gap);
    if(v.type === 'evo'){ const n = Math.abs(v.pct) % 10 ? 4 : 10, k = Math.abs(v.pct)*n/100, N = v.pct > 0 ? n + k : n, F = barre({x, y, w:wi, h:hh, n:N});
      F.parts.forEach((p, j) => { prendre(p, v.pct > 0 || j < n - k); if(j >= n) p.classList.add("ajout"); }); g.append(F.g); acc(x + 2, x + wi*n/N - 2, v.tot);
      if(v.pct > 0) g.append(tx(x + wi*(n + k/2)/N, y - 9, '+ ' + v.pct + ' %', 'etiq fc', 12)); else g.append(tx(x + wi*(n - k/2)/n, y + hh + 13, '− ' + (-v.pct) + ' %', 'etiq doux', 12));
      return; }
    const n = v.n || v.b, k = v.a*n/v.b, F = barre({x, y, w:wi, h:hh, n}); F.parts.forEach((p, j) => { prendre(p, j < k); if(v.ajout && j < k) p.classList.add("ajout"); if(v.dans && j < k) F.g.append(tx(x + wi*(j + .5)/n, y + hh/2 + 5, v.dans, 'etiq pdans', Math.min(15, wi/n*.5))); }); g.append(F.g);
    if(v.tot) acc(x + 2, x + wi - 2, v.tot); if(v.totK) acc(x + 2, x + wi*k/n - 2, v.totK, 'fh');
    if(v.sous) g.append(tx(x + wi/2, y + hh + 13, v.sous, 'etiq doux', 12)); });
  return g; }
/* le nom d'un dessin, comme il est dessiné : coupé en 8 avec 4 parts orange, c'est 4/8 (pas 1/2) */
const pNom = sp => { if(sp.lignes) return sp.lignes.map(pTxt).join(' · '); if(sp.txt) return pTxt(sp.txt); const n = sp.n; return n && n !== sp.b && n <= 12 && sp.type !== 'ecrit' && sp.type !== 'carre' && Number.isInteger(sp.a*n/sp.b) ? frS(sp.a*n/sp.b, n) : frS(sp.a, sp.b); };

/* une droite graduée de 0 à U : n pas par unité, le curseur au pas k. Sert d'exemple (figée) ou de cible (on la règle). */
function pLigne(B, o){ const g = s('g', {class:'pligne'}), U = o.U || 1, mg = B.w < 200 ? 12 : 22, x0 = B.x + mg, x1 = B.x + B.w - mg, y = B.y + (o.petit ? B.h/2 - 4 : B.h/2), L = {g, n:o.n || 1, k:o.k || 0, U, x0, x1, y, nums:false, nom:''};
  L.x = k => x0 + (x1 - x0)*k/(L.n*U); const pl = o.pasLab || 1, zr = (o.zero || 0), lab = u => o.labs ? o.labs[u] : String((o.v0 || 0) + u*(o.uv || 1)).replace('-', '−');
  L.val = () => lab(L.k/L.n);
  L.draw = () => { g.textContent = ''; const N = L.n*U, fin = o.f != null ? x0 + (x1 - x0)*o.f/U : L.x(L.k), xz = L.x(zr*L.n); g.append(s('line', {x1:x0 - mg*.45, y1:y, x2:x1 + mg*.45, y2:y, class:'pl-axe'}));
    if(Math.abs(fin - xz) > .5) g.append(s('line', {x1:xz, y1:y, x2:fin, y2:y, class:'pl-pris'}));
    for(let i = 0; i <= N; i++){ const un = i % L.n === 0, gros = un && (i/L.n) % pl === 0, mi = !gros && (un || (L.n === 10 && i % 5 === 0)), hh = gros ? 13 : mi ? 10 : 7; g.append(s('line', {x1:L.x(i), y1:y - hh, x2:L.x(i), y2:y + hh, class:'pl-trait' + (gros ? ' gros' : '')})); }
    for(let u = 0; u <= U; u++) if(u % pl === 0) g.append(tx(L.x(u*L.n), y + (o.petit ? 30 : 34), lab(u), 'etiq' + (zr && u === zr ? ' fb' : ''), o.petit || U/pl > 8 ? 15 : 18));
    /* les pas numérotés partent du zéro : vers la droite, et vers la gauche quand la droite a des nombres négatifs */
    if(L.nums && N <= 20){ const z = zr*L.n; for(let i = 1; i <= N; i++) g.append(tx((L.x(i - 1) + L.x(i))/2, y - 15, i > z ? i - z : z - i + 1, 'etiq pnum' + ((i > z ? i <= L.k : i > L.k) ? ' on' : ''), N > 12 ? 10 : 13)); }
    if(o.actif || Math.abs(fin - xz) > .5 || o.f != null) g.append(s('circle', {cx:fin, cy:y, r:o.actif ? 12 : 7, class:'pl-curseur' + (o.actif ? ' actif' : '')}));
    if(L.nom) g.append(tx(Math.max(x0 + 6, Math.min(x1 - 6, fin)), y - (L.nums ? 32 : 22), L.nom, 'etiq fh', 17)); return L; };
  return L.draw(); }

/* le tableau-cible : ses rangs (3 : milliers … −3 : millièmes), et par combien on multiplie pour lire un entier */
const pRangs = c => c.rangs || [0, -1, -2].slice(0, c.cols || 2), pTabD = c => { const R = pRangs(c); return 10**Math.max(0, -R[R.length - 1]); };
/* la cible : le dessin que l'élève règle lui-même. Rend {g, n(), k(), pose(n, k), fige(), num(), nomme(t)} — k parts prises sur n. */
function pCible(S, c, B, deux){ const sv = S.svg; let libre = true;
  if(c.type === 'droite'){ const L = pLigne(B, {n:c.n || 1, k:(c.zero || 0)*(c.n || 1), U:c.U || 1, actif:true, petit:deux, labs:c.labs, v0:c.v0, uv:c.uv, pasLab:c.pasLab, zero:c.zero});
    /* une longue droite (0 à 20, 0 à 30) : le nombre sous le doigt s'écrit, et + et − finissent au pas près */
    const fin = !c.libre && (c.U || 1) >= 15 && (c.n || 1) === 1 && !c.v0 && !c.uv ? S.compteur({min:0, max:c.U, val:0, mot:c.unite || 'sur la droite', on:v => { L.k = v; L.draw(); }}) : null, lit = () => { if(c.lit || (c.U || 1) >= 8) L.nom = L.val() + (c.unite ? ' ' + c.unite : ''); };
    const C = {g:L.g, n:() => L.n, k:() => L.k, pose(n, k){ if(cpt) cpt.set(n); else L.n = n; if(fin) fin.set(k); L.k = k; lit(); L.draw(); }, fige(){ libre = false; if(cpt) cpt.bloque(true); if(fin) fin.bloque(true); L.g.classList.add('fige'); }, num(){ if(L.n*L.U <= 12){ L.nums = true; L.draw(); } }, nomme(t){ L.nom = t; L.draw(); }};
    const cpt = c.libre ? S.compteur({min:1, max:12, val:1, mot:'pas entre 0 et 1', on:n => { L.n = n; L.k = Math.min(L.k, n*L.U); L.draw(); }}) : null;
    /* on ne règle la droite qu'en touchant près d'elle (pas en touchant l'exemple) */
    C.prends = () => { sv.classList.add('drag'); let bas = false; const va = e => { const q = ptSvg(sv, e), k = Math.max(0, Math.min(L.n*L.U, Math.round((q.x - L.x0)/(L.x1 - L.x0)*L.n*L.U))); if(k !== L.k){ if(fin) fin.set(k); L.k = k; lit(); L.draw(); } };
      sv.onpointerdown = e => { if(!libre || Math.abs(ptSvg(sv, e).y - L.y) > (deux ? 30 : 48)) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} va(e); };
      sv.onpointermove = e => { if(bas && libre) va(e); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; }; return C; }
  if(c.type === 'barre' || c.type === 'pizza'){ const piz = c.type === 'pizza', hh = Math.min(B.h - 10, 64);
    const F = piz ? pizza({cx:B.x + B.w/2, cy:B.y + B.h/2, r:Math.min(B.h/2 - 3, 62), n:c.n || 1}) : barre({x:B.x + 10, y:B.y + (B.h - hh)/2, w:B.w - 20, h:hh, n:c.n || 1}), g = s('g', {class:'pcib'}, F.g); let N = [];
    F.touche = p => { if(libre) prendre(p, !p.classList.contains('pris')); };
    const k = () => F.parts.filter(p => p.classList.contains('pris')).length, colorie = q => F.parts.forEach((p, i) => prendre(p, i < q));
    const cpt = c.libre ? S.compteur({min:1, max:12, val:1, mot:'parts', on:n => { const q = Math.min(k(), n); F.coupe(n); colorie(q); }}) : null;
    return {g, n:() => F.n, k, pose(n, q){ if(cpt) cpt.set(n); else F.coupe(n); colorie(q); }, fige(){ libre = false; if(cpt) cpt.bloque(true); }, prends(){ sv.classList.add('touche'); },
      num(){ N.forEach(t => t.remove()); N = F.parts.map((p, i) => tx(p.cx, p.cy + 6, i + 1, 'etiq pnum' + (p.classList.contains('pris') ? ' on' : ''), Math.min(16, (p.w || 30)*.6))); N.forEach(t => { t.style.pointerEvents = 'none'; g.append(t); }); }, nomme(){}}; }
  if(c.type === 'tableau'){ const RG = pRangs(c), cols = RG.length, V = Array(cols).fill(0), W = cols > 3 ? 60 : 68, gap = cols > 3 ? 8 : 10, iv = RG.indexOf(0), vir = iv >= 0 && iv < cols - 1 ? 14 : 0, tot = cols*W + (cols - 1)*gap + vir, x0 = B.x + (B.w - tot)/2, g = s('g', {class:'ptab'});
    const NOMS = {3:'milliers', 2:'centaines', 1:'dizaines', 0:'unités', '-1':'dixièmes', '-2':'centièmes', '-3':'millièmes'}, CL = {'-1':' fh', '-2':' fc', '-3':' fm'}, noms = RG.map(r => NOMS[r]), cl = RG.map(r => CL[r] || ''), X = i => x0 + i*(W + gap) + (vir && i > iv ? vir : 0), y0 = B.y + 14, T = [];
    const bout = (x, y, t, f, nom) => { const b = s('g', {class:'pbt', role:'button', 'aria-label':nom}, s('rect', {x, y, width:W, height:32, rx:9}), tx(x + W/2, y + 23, t, 'etiq', 23)); b.addEventListener('click', () => { if(libre) f(); }); return b; };
    const maj = () => T.forEach((t, i) => { t.textContent = V[i]; });
    for(let i = 0; i < cols; i++){ const cel = s('g', {class:'pcel'}, s('rect', {x:X(i), y:y0 + 35, width:W, height:44, rx:8}));
      const t = tx(X(i) + W/2, y0 + 68, 0, 'etiq' + cl[i], 31); T.push(t); cel.append(t); cel.addEventListener('click', () => { if(libre){ V[i] = (V[i] + 1) % 10; maj(); } });
      g.append(tx(X(i) + W/2, y0 - 4, noms[i], 'etiq ptete' + cl[i], 12.5), bout(X(i), y0, '+', () => { V[i] = (V[i] + 1) % 10; maj(); }, 'Un de plus : ' + noms[i]), cel, bout(X(i), y0 + 82, '−', () => { V[i] = (V[i] + 9) % 10; maj(); }, 'Un de moins : ' + noms[i])); }
    if(vir) g.append(tx(X(iv) + W + (gap + vir)/2, y0 + 74, ',', 'etiq', 36));
    const D = pTabD(c); return {g, n:() => D, k:() => V.reduce((a, v) => a*10 + v, 0), pose(n, k){ const t = String(Math.round(k*D/n)).padStart(cols, '0').slice(-cols); for(let i = 0; i < cols; i++) V[i] = +t[i]; maj(); },
      fige(){ libre = false; g.classList.add('fige'); }, prends(){ sv.classList.add('touche'); }, num(){}, nomme(){}}; }
  /* le carré de 100 : on glisse le doigt (les carreaux se remplissent colonne par colonne), ou + et − pour finir au carreau près */
  const c0 = Math.min(B.h - 2, 128), u = c0/10, x = B.x + (B.w - c0)/2, y = B.y + (B.h - c0)/2, g = s('g', {class:'pcar'}), R = []; let N = 0;
  for(let i = 0; i < 100; i++){ const r = s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'pc'}); R.push(r); g.append(r); }
  g.append(s('rect', {x, y, width:c0, height:c0, rx:2, class:'pcadre'}));
  const maj = () => R.forEach((r, i) => r.classList.toggle('pris', i < N));
  const cpt = S.compteur({min:0, max:100, val:0, mot:'carreaux', on:v => { N = v; maj(); }});
  const ou = e => { const q = ptSvg(sv, e), col = Math.floor((q.x - x)/u), row = Math.floor((q.y - y)/u); return col < 0 || col > 9 || row < -1 || row > 10 ? -1 : col*10 + Math.max(0, Math.min(9, row)); };
  return {g, n:() => 100, k:() => N, pose(n, k){ cpt.set(Math.round(k*100/n)); }, fige(){ libre = false; cpt.bloque(true); }, num(){}, nomme(){},
    prends(){ sv.classList.add('drag'); let bas = false; sv.onpointerdown = e => { if(!libre) return; const i = ou(e); if(i < 0) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} cpt.set(i + 1 === N ? i : i + 1); };
      sv.onpointermove = e => { if(!bas || !libre) return; const i = ou(e); if(i >= 0) cpt.set(i + 1); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; }}; }

/* les aides : la 1re ne donne pas la réponse ; la 2e numérote et dit quoi faire */
function pAide(p, C, sol, niv){ const a = p.ex.a, b = p.ex.b, t = p.cible.type, n = C.n(), k = C.k();
  if(niv === 1){
    if(t !== 'tableau' && t !== 'carre' && k === 0 && p.ex.type !== 'ecrit') return 'Rien n’est pris. Regarde l’orange de l’exemple.';
    if(t === 'droite' && n === sol.n && Math.abs(k - sol.k) === 1 && sol.k > 1 && !p.cible.labs && !p.cible.zero && (p.cible.U || 1) < 8) return 'Presque. Compte les pas, pas les traits : de 0 au premier trait, ça fait 1 pas.';
    if(p.cible.libre && n === a && k === b && a !== b && !p.ex.txt && !p.ex.lignes) return 'Tu as inversé. Le bas dit en combien on coupe. Le haut dit combien on prend.';
    if(t === 'tableau' && (k === sol.k*10 || k*10 === sol.k)) return 'Presque. Regarde dans quelle colonne tu as mis le chiffre.';
    return p.aide1 || (p.cible.libre ? 'Pas encore. Dans l’exemple, compte : combien de parts en tout ? Combien en orange ?' : 'Pas encore. Regarde l’exemple : quelle place prend l’orange ?'); }
  return p.aide2 || (t === 'droite' ? (p.cible.libre ? `Coupe le chemin de 0 à 1 en ${sol.n}. Puis avance de ${sol.k} pas depuis 0.` : `Avance de ${sol.k} pas depuis 0.`)
    : t === 'barre' || t === 'pizza' ? (p.cible.libre ? `Coupe en ${sol.n}. Prends ${plu(sol.k, 'part')}.` : `Prends ${plu(sol.k, 'part')}.`) : 'Compte dans l’exemple, puis règle ton dessin.'); }

/* un tour de « Refais-le ici ». Rend le nombre d'erreurs (essais faux + phrases fausses). */
async function pontTour(S, T, t){ S.vide(); lie.moi = true; lie.sale(); S.vif(t ? 'Refais-le ici · encore un, pour être sûr' : 'Refais-le ici'); const sv = S.svg; sv.classList.add('stable'); let fautes = 0;
  const P = T.paires || [T], deux = P.length > 1;
  sv.append(tx(12, 15, T.tag || (deux ? 'Les exemples' : 'L’exemple'), 'ptag', 13), s('line', {x1:8, y1:139, x2:332, y2:139, class:'psep'}), tx(12, 158, 'À toi', 'ptag toi', 13));
  const bEx = p => p.ex.type === 'pizza' ? {x:110, y:14, w:120, h:118} : p.ex.type === 'carre' ? {x:114, y:20, w:112, h:112} : p.ex.type === 'ecrit' ? {x:24, y:24, w:292, h:104} : {x:36, y:24, w:268, h:104};
  const EX = P.map((p, i) => pDessin(p.ex, deux ? {x:66, y:22 + i*56, w:208, h:50} : bEx(p))); EX.forEach((E, i) => { sv.append(E.g); if(deux) sv.append(tx(36, 54 + i*56, i + 1, 'etiq prang', 19)); });
  if(!deux && P[0].ex.lab) sv.append(tx(286, 82, P[0].ex.lab, 'etiq fh', 22));
  const CI = [];
  for(let i = 0; i < P.length; i++){ const p = P[i], B = deux ? {x:36, y:162 + i*68, w:284, h:64} : {x:20, y:164, w:300, h:128};
    if(deux) sv.append(tx(22, 162 + i*68 + 34, i + 1, 'etiq prang', 19));
    EX.forEach((E, j) => E.g.classList.toggle('pattend', deux && j !== i));
    $('outils').textContent = ''; $('outils').hidden = false; const C = pCible(S, p.cible, B, deux); CI.push(C); sv.append(C.g); sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; sv.classList.remove('touche', 'drag'); C.prends();
    const a = p.ex.a, b = p.ex.b, sn = p.sol ? p.sol.n : p.cible.type === 'tableau' ? pTabD(p.cible) : p.cible.type === 'carre' ? 100 : p.cible.n || b, sol = {n:sn, k:p.sol && p.sol.k != null ? p.sol.k : a*sn/b};
    const ok = () => C.k()*sol.n === sol.k*C.n() && (C.k() > 0 || sol.k === 0);
    S.cible = sol; S.at = {pont:true, n:C.n, k:C.k, ok, gagne(){ C.pose(sol.n, sol.k); }, rate(){ C.pose(sol.n, sol.k > 1 ? sol.k - 1 : sol.k + 1); }, fige:C.fige};
    S.ask(p.dis || 'Refais la même quantité ici.'); let e = 0;
    for(;;){ await S.bouton('Valider'); if(ok() && !(p.exact && C.n() !== sol.n)) break;
      if(ok()){ S.ask(p.exactMot || `Même quantité ! Mais coupe comme l’exemple : en ${sol.n}.`); continue; }
      e++; fautes++;
      if(e === 1) S.ask(pAide(p, C, sol, 1)); else if(e === 2){ EX[i].num(); S.ask(pAide(p, C, sol, 2)); C.num(); }
      else { C.pose(sol.n, sol.k); C.num(); S.ask('Regarde : c’est là. Compare avec l’exemple.'); await S.bouton('J’ai vu'); break; } }
    C.fige(); C.nomme(p.nom || (typeof p.ex.txt === 'string' && C.n() === sol.n ? p.ex.txt : pNom({a:C.k(), b:C.n()}))); S.at = null; S.cible = null;
    if(C.n() !== sol.n && !p.nom && p.cible.type !== 'tableau' && p.cible.type !== 'carre'){ S.ask(`${fr(C.k(), C.n())} : la même quantité que ${fr(a, b)}. Ça marche aussi.`); await S.suite(); } }
  $('outils').textContent = ''; sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; sv.classList.remove('touche', 'drag'); EX.forEach(E => E.g.classList.remove('pattend'));
  /* tablette au-dessus, droite en dessous : un trait descend du bord de l'orange jusqu'au point. « Le même endroit » se voit. */
  if(T.trait && !deux) try { const pr = [...EX[0].g.querySelectorAll('.pris')], pt = CI[0].g.querySelector('circle');
    if(pr.length && pt){ const bb = pr[pr.length - 1].getBBox(), cx = +pt.getAttribute('cx'), cy = +pt.getAttribute('cy');
      if(Math.abs(bb.x + bb.width - cx) < 9) sv.insertBefore(s('g', {class:'pmeme'}, s('line', {x1:cx, y1:bb.y - 6, x2:cx, y2:cy - 36}), tx(cx + 7, 127, T.trait, 'ptag', 13)), sv.firstChild); } } catch(e){}
  /* deux phrases à finir : dire le lien avec ses mots à soi (ici : choisir la bonne fin) */
  for(const ph of T.phrases || []){ const O = ph.opts.map((o, i) => ({h:o, v:'o' + i})); S.ask(ph.q + ' …');
    const r = await S.choix(shuffle(O), 'o0'), plein = `${ph.q} <b class="pfin">${ph.opts[0]}</b>.`;
    /* jamais de texte qui part tout seul : la phrase finie reste jusqu'au toucher */
    if(S.juste){ S.ask(plein); await S.suite(); }
    else { fautes++; S.ask(plein); const pq = typeof ph.non === 'string' ? ph.non : (ph.non && ph.non[+r.slice(1)]) || ''; if(pq){ S.note(pq, true); await S.suite(); $('note').textContent = ''; $('note').className = ''; } else await S.suite(); }
    $('ans').textContent = ''; $('ans').className = ''; }
  S.ask(pColle(T.fin || 'Même quantité, deux dessins.')); await S.suite(); return fautes; }
/* une fraction ne quitte jamais sa virgule ou son point : pas de retour à la ligne entre les deux */
/* la fraction reste collée à SA ponctuation. Avant, avec deux fractions dans la phrase, toute la phrase devenait insécable et sortait de l'écran. */
function pColle(t){ return String(t).replace(/(<span class="fr"[^>]*><span class="n">[^<]*<\/span><span class="d">[^<]*<\/span><\/span>)([,.;:!?])/g, '<span class="colle">$1$2</span>'); }

/* la page « Refais-le ici » : un exemple. S'il y a eu une erreur, un deuxième avec d'autres nombres. */
function pont(tours){ const f = async S => { for(let t = 0; t < tours.length; t++){ const e = await pontTour(S, tours[t], t); if(!e) break; } }; f.id = 'pont'; f.pont = tours; return f; }

/* ───────── Coup d'œil ───────── */
/* Les 10 paires : 5 pareilles, 5 pas pareilles, mélangées. Deux dessins de types différents.
   Les pièges sont voulus : même nombre de parts orange mais pas la même quantité ; pas le même nombre de parts mais la même quantité. */
function oeilPaires(o){ const hasard = L => L[Math.floor(Math.random()*L.length)], val = v => v[0]/v[1], P = [];
  if(o.paires){ /* un calcul ne revient pas dans une série (sinon : « je l'ai déjà vu juste, donc là c'est faux »). S'il n'y a pas assez de calculs, 2 fois au plus. */
    let vu = {}; const tire = (L, cap) => { const R = []; for(const q of shuffle(L)){ const c = JSON.stringify(q.g); if((vu[c] || 0) >= cap) continue; vu[c] = (vu[c] || 0) + 1; R.push(q); if(R.length === 5) break; } return R; };
    const LO = o.paires.filter(q => q.pareil), LN = o.paires.filter(q => !q.pareil); let oui = tire(LO, 1), non = tire(LN, 1);
    if(oui.length < 5 || non.length < 5){ vu = {}; oui = tire(LO, 2); non = tire(LN, 2); }
    return shuffle(oui.concat(non)).map(q => ({g:q.g, d:q.d, pareil:!!q.pareil, nom:q.nom})); }
  const dessin = (v, sauf, eq, net) => { let ty = o.types.filter(t => t !== sauf && (t !== 'carre' || 100 % v[1] === 0) && (t !== 'pizza' || v[1] <= 12)); if(!ty.length) ty = ['barre'];
    const type = hasard(ty), sp = {type, a:v[0], b:v[1]};
    if(type === 'ecrit'){ const m = hasard(o.ecrit || ['f']); if(m === 'd' && 1000 % v[1] === 0) sp.txt = decT(v[0], v[1]); else if(m === 'p' && 100 % v[1] === 0) sp.txt = (v[0]*100/v[1]) + ' %'; return sp; }
    if(type === 'carre') return sp;
    const r = Math.random(); if(eq && o.equiv && v[1]*2 <= 12 && r < .5) sp.n = v[1]*2; else if(o.lisse && !net && r > .75) sp.n = 0; else sp.n = v[1] <= 12 ? v[1] : type === 'droite' && v[1] === 100 ? 10 : 0;
    if(sp.n && !Number.isInteger(v[0]*sp.n/v[1]) && type !== 'droite') sp.n = 0; return sp; };
  const paire = (v1, v2, pareil, net) => { const g = dessin(v1, null, false, net), d = dessin(v2, g.type === 'ecrit' ? 'ecrit' : g.type, pareil, net); return Math.random() < .5 ? {g, d, pareil} : {g:d, d:g, pareil}; };
  const pg = shuffle(o.pieges || []), vus = new Set(); let np = 0, nd = 0;
  pg.slice(0, 3).forEach(q => { if(q.pareil ? np < 2 : nd < 2){ P.push({g:q.g, d:q.d, pareil:!!q.pareil}); q.pareil ? np++ : nd++; } });
  for(let garde = 0; np < 5 && garde < 200; garde++){ const v = hasard(o.pool), c = v.join(); if(vus.has(c)) continue; vus.add(c); P.push(paire(v, v, true)); np++; }
  /* les « pas pareil » : d'abord 2 paires avec le même haut (autant de parts orange, mais pas la même quantité), puis 2 avec le même bas (même découpe). Sinon on gagne en comptant un seul des deux nombres. */
  const pas = (test, combien, net) => { for(let garde = 0, k = 0; k < combien && nd < 5 && garde < 300; garde++){ const v1 = hasard(o.pool), v2 = hasard(o.pool), d = Math.abs(val(v1) - val(v2)), c = [v1.join(), v2.join()].sort().join('|');
      if(d < (o.min || .1) || d > (o.max || .35) || vus.has(c) || !test(v1, v2)) continue; vus.add(c); P.push(paire(v1, v2, false, net)); nd++; k++; } };
  pas((a, b) => a[0] === b[0], 2, true); pas((a, b) => a[1] === b[1], 2, true); pas(() => true, 5);
  return shuffle(P); }

function oeil(o){ const f = async S => { const C = CH[ici.ci], neuf = () => { S.vide(); lie.moi = true; lie.sale(); };
    neuf(); S.vif('Coup d’œil'); S.svg.append(tx(170, 120, 'Coup d’œil', 'etiq', 40), tx(170, 160, o.paires ? '10 paires' : '10 paires de dessins', 'etiq doux', 19), tx(170, 186, 'pas de chrono', 'etiq doux', 16));
    S.ask(o.intro || 'Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.'); await S.suite('C’est parti');
    const P = oeilPaires(o), rate = []; let pts = 0; const G = {x:14, y:64, w:148, h:150}, D = {x:178, y:64, w:148, h:150};
    const boite = (sp, B) => sp.type === 'barre' || sp.type === 'droite' ? {x:B.x + 4, y:B.y + 40, w:B.w - 8, h:70} : sp.type === 'ecrit' ? {x:B.x, y:B.y + 20, w:B.w, h:110} : {x:B.x + 14, y:B.y + 15, w:B.w - 28, h:120};
    for(let i = 0; i < P.length; i++){ const p = P[i]; neuf(); S.q = i; S.vif(`Coup d’œil · ${i + 1} sur ${P.length}`); const sv = S.svg; sv.classList.add('stable');
      [[p.g, G], [p.d, D]].forEach(([sp, B]) => sv.append(s('rect', {x:B.x, y:B.y, width:B.w, height:B.h, rx:14, class:'ocarte'}), pDessin(sp, boite(sp, B)).g));
      S.ask(o.q || 'La même quantité ?', i > 0); const bon = p.pareil ? 'p' : 'n', r = await S.choix([{h:o.oui || 'Pareil', v:'p'}, {h:o.non || 'Pas pareil', v:'n'}], bon);
      if(r === bon) pts++; else rate.push(p);
      sv.append(tx(170, 44, r === bon ? (o.oui ? 'Juste' : 'Oui') : (o.oui ? 'Raté' : 'Non'), 'etiq overd ' + (r === bon ? 'ok' : 'ko'), 30)); await S.wait(r === bon ? 650 : 1000); }
    neuf(); S.q = 'fin'; S.pts = pts; S.vif('Coup d’œil'); const sv = S.svg; sv.classList.add('stable'); sv.append(tx(170, 54, pts + ' sur ' + P.length, 'etiq', 44));
    /* les paires ratées reviennent, avec leur nom : là, on prend le temps de regarder */
    const M = rate.slice(0, 3); M.forEach((p, i) => { const y = 78 + i*72, mini = (sp, x) => { const g = s('g', {transform:`translate(${x} ${y}) scale(.5)`}); g.append(pDessin(sp, sp.type === 'barre' || sp.type === 'droite' ? {x:0, y:30, w:180, h:70} : {x:30, y:5, w:120, h:120}).g); return g; };
      const nom = p.nom || pNom(p.g) + (p.pareil ? ' = ' : ' ≠ ') + pNom(p.d), mots = p.g.type === 'ecrit' && p.d.type === 'ecrit', place = mots ? 316 : 110;
      if(!mots) sv.append(mini(p.g, 22), mini(p.d, 228)); sv.append(tx(170, y + 30, nom, 'etiq', Math.min(mots ? 23 : 19, place/(nom.length*.56))), tx(170, y + 50, (p.pareil ? o.oui || 'pareil' : o.non || 'pas pareil').toLowerCase(), 'etiq doux', 14)); });
    if(!M.length) sv.append(tx(170, 130, 'Aucune paire ratée.', 'etiq doux', 19));
    if(!save.oeil || typeof save.oeil !== 'object') save.oeil = {}; const avant = save.oeil[C.id] || 0; if(pts > avant){ save.oeil[C.id] = pts; garde(); }
    S.ask(pts >= 9 ? 'Coup d’œil réussi.' : rate.length > 3 ? 'Regarde 3 des paires ratées.' : rate.length > 1 ? 'Regarde les paires ratées.' : 'Regarde la paire ratée.');
    if(pts < 9) S.note(`Réussi à partir de 9. « Recommencer » tire 10 autres paires. Rien n’est bloqué.${avant ? ' Ton meilleur score : ' + Math.max(avant, pts) + '.' : ''}`, true);
    await S.suite(); }; f.id = 'oeil'; f.oeil = o; return f; }

/* ───────── ce que chaque chapitre reçoit ───────── */
{ const F = fr, PONTS = {
  part:[pont([
    {ex:{type:'pizza', a:1, b:4}, cible:{type:'barre', libre:true}, exact:true, dis:'Refais la même part dans la tablette.',
      phrases:[{q:'La pizza est coupée en 4. Alors la tablette aussi, en', opts:['4 parts égales', '1 part', '4 tablettes'], non:'Même nombre de parts égales : 4. Sinon, ce n’est plus un quart.'},
        {q:'1 part sur 4, ça s’écrit', opts:[F(1, 4), F(4, 1), '1,4'], non:'En bas : en combien on coupe (4). En haut : combien on prend (1).'}], fin:`Pizza ou tablette : c’est ${F(1, 4)}.`},
    {ex:{type:'barre', a:1, b:6}, cible:{type:'pizza', libre:true}, exact:true, dis:'Refais la même part dans la pizza.',
      phrases:[{q:'La tablette est coupée en 6. Alors la pizza aussi, en', opts:['6 parts égales', '1 part', '6 pizzas'], non:'Même nombre de parts égales : 6. Sinon, ce n’est plus un sixième.'},
        {q:'1 part sur 6, ça s’écrit', opts:[F(1, 6), F(6, 1), '1,6'], non:'En bas : en combien on coupe (6). En haut : combien on prend (1).'}], fin:`Tablette ou pizza : c’est ${F(1, 6)}.`}]),
    oeil({pool:[[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 8], [1, 10]], types:['barre', 'pizza'], lisse:true, min:.09})],
  parts:[pont([
    {ex:{type:'barre', a:3, b:5}, cible:{type:'droite', libre:true}, exact:true, dis:'Place la même quantité sur la droite.',
      phrases:[{q:'Les 3 parts orange, sur la droite, ce sont', opts:['3 pas depuis 0', '5 pas depuis 0', '3 pas depuis 1'], non:{1:'5, ce sont toutes les parts : ça mène à 1. L’orange, c’est 3 parts : 3 pas.', 2:'On part toujours de 0. 3 parts : 3 pas depuis 0.'}},
        {q:'La tablette entière, sur la droite, c’est', opts:['de 0 à 1', 'de 0 à 5', 'de 0 à 3'], non:'La tablette entière, c’est 1. Elle va de 0 à 1. Les 5 parts sont dedans.'}], fin:`Tablette ou droite : c’est ${F(3, 5)}.`},
    {ex:{type:'barre', a:5, b:4}, cible:{type:'droite', libre:true, U:2}, exact:true, dis:'Plus qu’une tablette ! Place la quantité sur la droite.', aide1:'Pas encore. Une tablette entière : combien de parts ? Et il y a combien de parts orange en tout ?',
      phrases:[{q:'5 parts, quand la tablette en a 4, ça mène', opts:['après 1', 'avant 1', 'pile sur 1'], non:'4 parts font 1 tablette entière. La 5e part dépasse : on est après 1.'},
        {q:'Sur la droite, de 0 à 1, il y a', opts:['4 pas', '5 pas', '1 pas'], non:'La tablette est coupée en 4. Donc de 0 à 1 : 4 pas.'}], fin:`${F(5, 4)} : 1 tablette entière, et encore ${F(1, 4)}.`}]),
    oeil({pool:[[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10], [1, 4]], types:['barre', 'pizza', 'droite'], lisse:true})],
  egal:[pont([
    {ex:{type:'barre', a:1, b:2}, cible:{type:'droite', n:10}, dis:'La droite est coupée en 10. Place la même quantité.', aide1:'Pas encore. La moitié de la tablette est orange. Où est la moitié du chemin de 0 à 1 ?',
      trait:'la moitié',
      phrases:[{q:`${F(5, 10)} sur la droite, c’est`, opts:['pile la moitié du chemin', 'plus que la moitié', 'moins que la moitié'], non:'De 0 à 1, il y a 10 pas. Tu en as fait 5 : la moitié du chemin. Regarde le trait : la tablette s’arrête au même endroit.'},
        {q:'Dans 1 demi, il y a', opts:['5 dixièmes', '2 dixièmes', '10 dixièmes'], non:'Coupe chaque demi en 5 : ça fait 10 bouts en tout. Un demi en contient 5.'}], fin:`${F(1, 2)} = ${F(5, 10)}. Deux noms, un seul endroit.`},
    {ex:{type:'pizza', a:3, b:4}, cible:{type:'barre', n:8}, dis:'La tablette est coupée en 8. Prends la même quantité.', aide1:'Pas encore. Dans la pizza : 3 parts sur 4. Dans la tablette, les parts sont 2 fois plus petites.',
      phrases:[{q:'Dans 1 quart, il y a', opts:['2 huitièmes', '4 huitièmes', '1 huitième'], non:'Coupe un quart en 2 : tu obtiens 2 huitièmes.'},
        {q:`${F(3, 4)}, en huitièmes, ça fait`, opts:[F(6, 8), F(3, 8), F(4, 8)], non:'3 quarts, avec 2 huitièmes dans chacun : 3 × 2 = 6 huitièmes.'}], fin:`${F(3, 4)} = ${F(6, 8)}. Des parts 2 fois plus petites : il en faut 2 fois plus.`}]),
    oeil({pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true,
      pieges:[{g:{type:'barre', a:1, b:2, n:2}, d:{type:'pizza', a:1, b:2, n:8}, pareil:true}, {g:{type:'barre', a:2, b:3, n:3}, d:{type:'barre', a:2, b:6, n:6}}, {g:{type:'pizza', a:3, b:4, n:4}, d:{type:'pizza', a:3, b:8, n:8}}]})],
  comparer:[pont([
    {paires:[{ex:{type:'barre', a:2, b:3}, cible:{type:'droite', n:3}, dis:'Place la tablette 1 sur la droite 1.'}, {ex:{type:'barre', a:3, b:4}, cible:{type:'droite', n:4}, dis:'Place la tablette 2 sur la droite 2.'}],
      phrases:[{q:'Sur une droite, le plus grand est', opts:['le plus à droite', 'le plus à gauche', 'celui du haut'], non:'On avance depuis 0. Celui qui va le plus loin est le plus grand : le plus à droite.'},
        {q:'Le plus grand des deux, c’est', opts:[F(3, 4), F(2, 3), 'pareil'], non:`Regarde les deux points : ${F(3, 4)} est plus à droite que ${F(2, 3)}.`}], fin:`${F(3, 4)} est plus grand que ${F(2, 3)} : il va plus loin.`},
    {paires:[{ex:{type:'barre', a:1, b:2}, cible:{type:'droite', n:2}, dis:'Place la tablette 1 sur la droite 1.'}, {ex:{type:'barre', a:3, b:8}, cible:{type:'droite', n:8}, dis:'Place la tablette 2 sur la droite 2.'}],
      phrases:[{q:`${F(3, 8)}, par rapport à la moitié, c’est`, opts:['un peu moins', 'un peu plus', 'pareil'], non:'La moitié de 8, c’est 4. 3 huitièmes : un de moins que la moitié.'},
        {q:'Le plus grand des deux, c’est', opts:[F(1, 2), F(3, 8), 'pareil'], non:`Regarde les deux points : ${F(1, 2)} est plus à droite que ${F(3, 8)}.`}], fin:`${F(1, 2)} est plus grand que ${F(3, 8)}. Repère : la moitié.`}]),
    oeil({pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true, min:.08, max:.3,
      pieges:[{g:{type:'barre', a:3, b:4, n:4}, d:{type:'barre', a:3, b:5, n:5}}, {g:{type:'pizza', a:2, b:4, n:4}, d:{type:'droite', a:1, b:2, n:2}, pareil:true}]})],
  virgule:[pont([
    {ex:{type:'barre', a:3, b:10}, cible:{type:'tableau', cols:2}, dis:'Écris cette quantité dans le tableau.', aide1:'Pas encore. La tablette est coupée en 10 : ce sont des dixièmes. Combien sont orange ?', aide2:'3 dixièmes : mets 3 dans la colonne des dixièmes. Et 0 unité.',
      phrases:[{q:'Le chiffre juste après la virgule compte', opts:['les dixièmes', 'les unités', 'les dizaines'], non:'Avant la virgule : les unités entières. Juste après : les dixièmes.'},
        {q:'0,3, c’est', opts:['3 parts sur 10', '3 parts sur 3', '3 unités'], non:'0 unité, 3 dixièmes : 3 parts quand on coupe en 10.'}], fin:`${F(3, 10)} = 0,3. Zéro unité, trois dixièmes.`},
    {ex:{type:'ecrit', txt:'1,7', a:17, b:10}, cible:{type:'droite', n:10, U:2}, dis:'Place 1,7 sur la droite.', aide1:'Pas encore. 1,7 : 1 unité, puis 7 dixièmes. Va d’abord à 1.', aide2:'Va à 1. Puis avance encore de 7 petits pas.',
      phrases:[{q:'1,7 se trouve', opts:['entre 1 et 2', 'entre 0 et 1', 'entre 7 et 8'], non:'Avant la virgule : 1. Donc on a dépassé 1, mais pas atteint 2.'},
        {q:'Le 7 de 1,7, ce sont', opts:['7 dixièmes', '7 unités', '7 centièmes'], non:'Juste après la virgule : les dixièmes. 7 petits pas après 1.'}], fin:'1,7 : 1 unité et 7 dixièmes.'}]),
    oeil({pool:[[1, 10], [2, 10], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10]], types:['barre', 'droite', 'carre', 'ecrit'], ecrit:['d', 'f'], min:.2, max:.5,
      pieges:[{g:{type:'ecrit', a:5, b:10, txt:'0,5'}, d:{type:'pizza', a:1, b:2, n:2}, pareil:true}, {g:{type:'ecrit', a:1, b:10, txt:'0,1'}, d:{type:'barre', a:1, b:2, n:2}}]})],
  centimes:[pont([
    {ex:{type:'carre', a:35, b:100}, cible:{type:'tableau', cols:3}, dis:'Écris cette quantité dans le tableau.', aide1:'Pas encore. Compte les colonnes pleines. Puis les petits carreaux en plus.', aide2:'3 colonnes pleines : 3 dixièmes. 5 carreaux en plus : 5 centièmes.',
      phrases:[{q:'3 colonnes pleines, ce sont', opts:['3 dixièmes', '3 centièmes', '3 unités'], non:'Le carré a 10 colonnes. Une colonne : un dixième.'},
        {q:'Les 5 petits carreaux en plus, ce sont', opts:['5 centièmes', '5 dixièmes', '5 unités'], non:'Le carré a 100 petits carreaux. Un carreau : un centième.'}], fin:`${F(35, 100)} = 0,35. Comme 35 centimes.`},
    {ex:{type:'ecrit', txt:'0,08', a:8, b:100}, cible:{type:'carre'}, dis:'Colorie 0,08 dans le carré. Glisse ton doigt, ou touche + et −.', aide1:'Pas encore. Où est le 8 : juste après la virgule, ou un cran plus loin ?', aide2:'0 dixième, 8 centièmes : colorie 8 petits carreaux.',
      phrases:[{q:'0,08, c’est', opts:['8 petits carreaux', '8 colonnes', '80 petits carreaux'], non:'Le 8 est à la 2e place après la virgule : des centièmes. 8 petits carreaux.'},
        {q:'Le plus grand des deux, c’est', opts:['0,8', '0,08', 'pareil'], non:'0,8 : 8 colonnes. 0,08 : 8 petits carreaux. 0,8 est 10 fois plus grand.'}], fin:'0,08 : 8 centièmes. Comme 8 centimes.'}]),
    oeil({pool:[[5, 100], [20, 100], [25, 100], [30, 100], [35, 100], [45, 100], [50, 100], [60, 100], [75, 100], [80, 100], [95, 100]], types:['carre', 'droite', 'barre', 'ecrit'], ecrit:['d'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:5, b:10, txt:'0,5'}, d:{type:'carre', a:5, b:100}}, {g:{type:'ecrit', a:50, b:100, txt:'0,50'}, d:{type:'ecrit', a:5, b:10, txt:'0,5'}, pareil:true}, {g:{type:'ecrit', a:3, b:10, txt:'0,3'}, d:{type:'carre', a:30, b:100}, pareil:true}]})],
  division:[pont([
    {ex:{type:'barre', a:3, b:4}, cible:{type:'carre'}, dis:'Colorie la même quantité dans le carré de 100. Glisse ton doigt, ou touche + et −.', aide1:'Pas encore. Coupe le carré en 4 dans ta tête. Un quart de 100 : combien de carreaux ?', aide2:'Un quart de 100 : 25 carreaux. Il en faut 3 : colorie 75 carreaux.',
      phrases:[{q:`${F(3, 4)}, en centièmes, ça fait`, opts:[F(75, 100), F(34, 100), F(3, 100)], non:'Un quart : 25 centièmes. Trois quarts : 3 × 25 = 75 centièmes.'},
        {q:'Avec une virgule, ça s’écrit', opts:['0,75', '3,4', '0,34'], non:'75 centièmes : 0,75. La virgule ne sépare pas le haut et le bas.'}], fin:`${F(3, 4)} = 3 ÷ 4 = 0,75.`},
    {ex:{type:'pizza', a:2, b:5}, cible:{type:'tableau', cols:2}, dis:'Écris cette quantité avec une virgule.', aide1:'Pas encore. Des cinquièmes : coupe chacun en 2. Ça fait des dixièmes.', aide2:'2 cinquièmes = 4 dixièmes. Mets 4 dans les dixièmes.',
      phrases:[{q:`${F(2, 5)}, en dixièmes, ça fait`, opts:[F(4, 10), F(2, 10), F(5, 10)], non:'Chaque cinquième vaut 2 dixièmes. 2 cinquièmes : 4 dixièmes.'},
        {q:`${F(2, 5)}, avec une virgule, c’est`, opts:['0,4', '2,5', '0,25'], non:'4 dixièmes : 0,4. Pas 2,5 : la virgule ne remplace pas le trait.'}], fin:`${F(2, 5)} = 2 ÷ 5 = 0,4.`}]),
    oeil({pool:[[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10]], types:['barre', 'pizza', 'carre', 'ecrit'], ecrit:['d', 'f'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:1, b:4}, d:{type:'ecrit', a:4, b:10, txt:'0,4'}}, {g:{type:'ecrit', a:1, b:5}, d:{type:'ecrit', a:5, b:10, txt:'0,5'}}, {g:{type:'ecrit', a:3, b:4}, d:{type:'ecrit', a:75, b:100, txt:'0,75'}, pareil:true}]})],
  pourcent:[pont([
    {ex:{type:'carre', a:25, b:100, lab:'25 %'}, cible:{type:'barre', libre:true}, sol:{n:4}, dis:'25 % du carré est orange. Prends la même part de la tablette.', aide1:'Pas encore. 25 carreaux sur 100. Combien de fois 25 dans 100 ?', aide2:'25 rentre 4 fois dans 100. Coupe en 4, prends 1 part.',
      phrases:[{q:'« 25 % » veut dire 25 sur', opts:['100', '25', '4'], non:'« Pour cent » : sur 100. 25 % : 25 carreaux sur 100.'},
        {q:'25 % de la tablette, c’est', opts:['le quart', 'la moitié', '25 tablettes'], non:'25 rentre 4 fois dans 100. 25 %, c’est 1 part sur 4 : le quart.'}], fin:`25 % = ${F(25, 100)} = ${F(1, 4)}.`},
    {ex:{type:'ecrit', txt:'50 %', a:50, b:100}, cible:{type:'droite', libre:true}, sol:{n:2}, dis:'Place 50 % sur la droite.', aide1:'Pas encore. 50 sur 100. 50, c’est quelle part de 100 ?', aide2:'50, c’est la moitié de 100. Coupe en 2, avance de 1 pas.',
      phrases:[{q:'50 %, c’est', opts:['la moitié', 'le double', '50 fois'], non:'50 sur 100 : la moitié. 50 % d’un prix : le prix divisé par 2.'},
        {q:'50 %, avec une virgule, c’est', opts:['0,5', '50,0', '0,05'], non:'50 centièmes : 0,50. Et 0,50 = 0,5.'}], fin:`50 % = ${F(1, 2)} = 0,5.`}]),
    oeil({pool:[[1, 4], [1, 2], [3, 4], [1, 10], [1, 5], [3, 10], [2, 5], [3, 5], [9, 10]], types:['carre', 'barre', 'pizza', 'ecrit'], ecrit:['p', 'p', 'f'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:1, b:4}, d:{type:'ecrit', a:4, b:100, txt:'4 %'}}, {g:{type:'ecrit', a:1, b:5}, d:{type:'ecrit', a:5, b:100, txt:'5 %'}}, {g:{type:'ecrit', a:1, b:2}, d:{type:'ecrit', a:50, b:100, txt:'50 %'}, pareil:true}]})]
  };
  CH.forEach(C => { if(PONTS[C.id]) C.scenes.push(...PONTS[C.id]); });
  if(TEST) Object.assign(window.__P, {oeilPaires, PONTS}); }
