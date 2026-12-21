/* ═════════ LES OUTILS, TROISIÈME LOT : le tableau jusqu'aux millièmes, la bouteille, les unités ═════════ */
/* une bouteille : o = {cx, cy, r, n}. Elle tient dans la place d'une pizza. Les parts sont des tranches, de bas en haut. */
function bouteille(o){ const g = s('g', {class:'forme bouteille'}), F = {g, parts:[], o, touche:null};
  const H = 2*o.r, W = Math.min(o.r*.95, 130), xg = o.cx - W/2, yt = o.cy - o.r, col = H*.2, yb = o.cy + o.r, cw = W*.34;
  F.coupe = n => { g.textContent = ''; F.parts = []; F.n = n; const ph = (H - col - 4)/n;
    for(let i = 0; i < n; i++){ const y = yb - 2 - (i + 1)*ph, p = s('g', {class:'part'}, s('rect', {x:xg + 3, y:y + 1, width:W - 6, height:Math.max(ph - 2, 1), rx:Math.min(5, ph/3), class:'corps'}));
      p.i = i; p.cx = o.cx; p.cy = y + ph/2; p.addEventListener('click', () => F.touche && F.touche(p)); g.append(p); F.parts.push(p); }
    g.append(s('path', {class:'verre', d:`M${o.cx - cw/2},${yt + 2} h${cw} v${col*.5} Q${xg + W},${yt + col*.6} ${xg + W},${yt + col} V${yb - 9} q0,9 -9,9 H${xg + 9} q-9,0 -9,-9 V${yt + col} Q${xg},${yt + col*.6} ${o.cx - cw/2},${yt + 2 + col*.5}Z`}),
      s('rect', {class:'bouchon', x:o.cx - cw/2 - 2, y:yt - 2, width:cw + 4, height:Math.max(6, col*.24), rx:2.5}));
    return F; };
  return F.coupe(o.n || 1); }
const ROND = f => f === 'pizza' || f === 'bouteille';                    // ces objets se rangent côte à côte (les tablettes s'empilent)
const FORMES = [['barre', 'Tablette'], ['pizza', 'Pizza'], ['bouteille', 'Bouteille']];
const COUPEE = f => f === 'bouteille' ? 'partagée' : 'coupée';

const GRANDEURS = {long:['Longueur', ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']], masse:['Masse', ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg']], cont:['Contenance', ['hL', 'daL', 'L', 'dL', 'cL', 'mL']]};
const O3 = [
  /* ───── Le tableau : unités, dixièmes, centièmes, millièmes. On touche un chiffre, il monte de 1. ───── */
  {id:'tableau', t:'Des tablettes au tableau', d:'Unités, dixièmes, centièmes, millièmes : le nombre à virgule.', e:{u:1, d:3, c:0, m:0, niv:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 128), G = {x:0, y:6, c:76};
    surGrille(svg, G, i => { if(e.niv === 1){ e.d = Math.min(9, Math.floor(i/10) + 1); e.c = 0; } else { const n = Math.min(99, i + 1); e.d = Math.floor(n/10); e.c = n % 10; } maj(); });
    const maj = () => { C.forEach(c => c.sync()); if(e.niv < 3) e.m = 0; if(e.niv < 2) e.c = 0; C.forEach(c => c.sync()); stC.hidden = e.niv < 2; stM.hidden = e.niv < 3; svg.textContent = '';
      const {u, d, c, m} = e, niv = e.niv, zoom = niv === 3, pli = u > 3, nu = pli ? 1 : u, n = nu + 1, gap = 10, cote = Math.min(76, (336 - (zoom ? 86 : 0) - (n - 1)*gap)/n), W = n*cote + (n - 1)*gap + (zoom ? 86 : 0), x0 = 170 - W/2, g = s('g', {class:'grille'}), yT = 6 + cote + 24;
      G.x = x0 + nu*(cote + gap); G.c = cote;
      /* plus de 3 unités : un seul carré plein, et « 7 × » devant (sinon les carrés deviennent minuscules) */
      for(let i = 0; i < nu; i++){ g.append(s('rect', {x:x0 + i*(cote + gap), y:6, width:cote, height:cote, rx:5, class:'gcase pris'})); svg.append(tx(x0 + i*(cote + gap) + cote/2, yT, '1', 'etiq', 17)); }
      if(pli) svg.append(tx(x0 - 24, 6 + cote/2 + 8, u + ' ×', 'etiq', 21));
      svg.append(g, grille({x:G.x, y:6, c:cote, niv:niv === 1 ? 1 : 2, n:10*d + c}).g, tx(G.x + cote/2, yT, niv === 1 ? `0,${d}` : `0,${d}${c}`, 'etiq', 17));
      if(zoom){ const k = cote/10, cx = G.x + d*k, cy = 6 + c*k, zx = G.x + cote + 24, zc = 58, zy = 6 + (cote - zc)/2, z = s('g', {class:'zoomM'});       // le carreau suivant, en grand : coupé en 10 millièmes
        z.append(s('rect', {x:cx, y:cy, width:k, height:k, class:'zsrc'}), s('line', {x1:cx + k, y1:cy, x2:zx, y2:zy, class:'tmin'}), s('line', {x1:cx + k, y1:cy + k, x2:zx, y2:zy + zc, class:'tmin'}));
        for(let i = 0; i < 10; i++) z.append(s('rect', {x:zx + i*zc/10, y:zy, width:zc/10, height:zc, class:'zm' + (i < m ? ' pris' : '')}));
        z.append(s('rect', {x:zx, y:zy, width:zc, height:zc, class:'zcadre'}), tx(zx + zc/2, yT, `0,00${m}`, 'etiq fm', 15)); svg.append(z); }
      const den = 10**niv, num = (1000*u + 100*d + 10*c + m)/(1000/den), ecr = u + ',' + d + (niv > 1 ? c : '') + (niv > 2 ? m : '');
      ecris(txt, `<table class="ttab"><tr><th>unités</th><th></th><th>dixièmes</th>${niv > 1 ? '<th>centièmes</th>' : ''}${niv > 2 ? '<th>millièmes</th>' : ''}</tr><tr><td class="u" data-k="u">${u}</td><td class="vg">,</td><td class="di" data-k="d">${d}</td>${niv > 1 ? `<td class="ce" data-k="c">${c}</td>` : ''}${niv > 2 ? `<td class="mi" data-k="m">${m}</td>` : ''}</tr></table>` +
        `<div class="og">${fr(num, den)}${EG}<span>${ecr}</span></div><p>${plu(u, 'unité')}, ${plu(d, 'dixième')}${niv > 1 ? ', ' + plu(c, 'centième') : ''}${niv > 2 ? ', ' + plu(m, 'millième') : ''}.</p>` +
        `<p class="doux">Touche un chiffre du tableau : il monte de 1. Carrés pleins : les unités. Colonnes : les dixièmes.${niv > 1 ? ' Petits carreaux : les centièmes.' : ''}${zoom ? ' Un carreau vu en grand, coupé en 10 : les millièmes.' : ''}</p>`);
      txt.querySelectorAll('td[data-k]').forEach(td => { td.onclick = () => { const k = td.dataset.k; e[k] = (Number(e[k]) + 1) % 10; maj(); }; }); };
    const C = [seg(ctl, e, 'niv', [[1, 'Dixièmes'], [2, 'Centièmes'], [3, 'Millièmes']], () => maj()), pas(ctl, e, 'u', 'Unités', '', 0, 9, () => maj()), pas(ctl, e, 'd', 'Dixièmes', 'h', 0, 9, () => maj())];
    C.push(pas(ctl, e, 'c', 'Centièmes', 'c', 0, 9, () => maj())); const stC = ctl.lastChild; C.push(pas(ctl, e, 'm', 'Millièmes', 'lm', 0, 9, () => maj())); const stM = ctl.lastChild; maj(); }},

  /* ───── Changer d'unité : le chiffre des unités se pose dans la colonne de départ, on lit dans la colonne d'arrivée ───── */
  {id:'unites', t:'Changer d’unité', d:'km, m, cm · kg, g · L, cL : le tableau où la virgule change de colonne.', e:{g:'long', n:'2,5', de:0, vers:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 176); svg.classList.add('touche'); let geo = null;
    svg.onclick = ev => { if(!geo) return; const q = ptSvg(svg, ev), c = geo.c0 + Math.floor((q.x - geo.X0)/geo.w); if(c >= 0 && c < geo.n && c !== e.vers){ e.vers = c; maj(); } };
    const maj = () => { if(!GRANDEURS[e.g]) e.g = 'long'; const U = GRANDEURS[e.g][1]; for(let z = 0; z < 2; z++) C.forEach(c => c.sync()); svg.textContent = '';
      const [en, dc = ''] = String(e.n).split(','), ch = {}; [...en].reverse().forEach((c, i) => { ch[e.de - i] = Number(c); }); [...dc].forEach((c, i) => { ch[e.de + 1 + i] = Number(c); });
      const nz = Object.keys(ch).map(Number).filter(k => ch[k]), lo = nz.length ? Math.min(...nz) : e.de, hi = nz.length ? Math.max(...nz) : e.de;
      const c0 = Math.min(0, lo), c1 = Math.max(U.length - 1, hi), nc = c1 - c0 + 1, w = Math.min(44, 332/nc), X0 = 170 - nc*w/2, px = c => X0 + (c - c0)*w, fs = Math.min(21, w*.62); geo = {c0, X0, w, n:U.length};
      const rang = (y, a, b, virg, gris) => { for(let c = c0; c <= c1; c++){ const dans = c >= 0 && c < U.length; svg.append(s('rect', {x:px(c) + 1, y, width:w - 2, height:34, rx:5, class:'ucase' + (dans ? '' : ' hors')}));
          if(c >= a && c <= b) svg.append(tx(px(c) + w/2, y + 24, ch[c] || 0, ch[c] === undefined && gris ? 'etiq doux' : 'etiq', fs)); }
        if(b > virg) svg.append(tx(px(virg) + w, y + 30, ',', 'etiq uvirg', 26)); };
      U.forEach((nom, c) => svg.append(s('rect', {x:px(c) + 1, y:6, width:w - 2, height:26, rx:6, class:'ucol' + (c === e.vers ? ' vers' : c === e.de ? ' de' : '')}), tx(px(c) + w/2, 24, nom, 'etiq' + (c === e.vers ? ' uv' : ''), Math.min(15, w*.4))));
      const a2 = Math.min(lo, e.vers), b2 = Math.max(hi, e.vers), ent = [], dec = []; for(let c = a2; c <= b2; c++) (c <= e.vers ? ent : dec).push(ch[c] || 0);
      const res = milliers(ent.join('').replace(/^0+(?=\d)/, '')) + (dec.length ? ',' + dec.join('') : ''), k = e.vers - e.de, f = milliers(10**Math.abs(k));
      svg.append(tx(170, 50, `Départ : ${milliers(e.n)} ${U[e.de]}`, 'etiq doux', 13)); rang(56, Math.min(lo, e.de), Math.max(hi, e.de), e.de, false);
      svg.append(tx(170, 112, `Arrivée : en ${U[e.vers]}`, 'etiq doux', 13)); rang(118, a2, b2, e.vers, true);
      ecris(txt, `<div class="og"><span>${milliers(e.n)} ${U[e.de]} = ${res} ${U[e.vers]}</span></div><p>` +
        (k > 0 ? `Le ${U[e.vers]} est ${f} fois plus petit que le ${U[e.de]}. Il en faut ${f} fois plus : <b>× ${f}</b>.` : k < 0 ? `Le ${U[e.vers]} est ${f} fois plus grand que le ${U[e.de]}. Il en faut ${f} fois moins : <b>÷ ${f}</b>.` : 'Même unité : rien ne change.') +
        `</p><p>Les chiffres ne bougent pas. La virgule se lit à droite de la colonne <b>${U[e.vers]}</b>.${k > 0 && b2 > hi ? ' Les zéros gris remplissent les colonnes vides.' : ''}</p><p class="doux">Touche une colonne pour lire dans cette unité. Chaque colonne vaut 10 fois celle de droite.</p>`); };
    const nU = () => GRANDEURS[e.g] ? GRANDEURS[e.g][1].length - 1 : 6, nomU = x => (GRANDEURS[e.g] || GRANDEURS.long)[1][x];
    const C = [seg(ctl, e, 'g', Object.keys(GRANDEURS).map(k => [k, GRANDEURS[k][0]]), () => maj()), champ(ctl, e, 'n', 'Ton nombre', () => maj(), {ent:4, dec:3, pasZero:'2,5'}),
      pas(ctl, e, 'de', 'De', '', 0, nU, () => maj(), {aff:nomU}), pas(ctl, e, 'vers', 'Vers', 'b', 0, nU, () => maj(), {aff:nomU})]; maj(); }}
];
O3.forEach(O => { const i = OUTILS.findIndex(x => x.id === O.id); if(i >= 0) OUTILS[i] = O; else OUTILS.push(O); });
