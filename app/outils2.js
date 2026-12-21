/* ═════════ LES OUTILS, SUITE : deux outils refaits, sept nouveaux ═════════
   La règle de ces outils : on agit SUR le dessin (toucher, tirer), le calcul suit tout de suite. Les boutons − / + restent pour régler finement. */
const ptSvg = (svg, ev) => { const q = svg.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; return q.matrixTransform(svg.getScreenCTM().inverse()); };
/* tirer dans le dessin d'un outil : fn(point, debut) à l'appui puis en glissant ; fin() quand on lâche */
function tireOutil(svg, fn, fin){ svg.classList.add('drag'); let bas = false;
  svg.onpointerdown = ev => { bas = true; try { svg.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); fn(ptSvg(svg, ev), true); };
  svg.onpointermove = ev => { if(bas) fn(ptSvg(svg, ev), false); };
  svg.onpointerup = svg.onpointercancel = () => { if(bas){ bas = false; if(fin) fin(); } }; }
/* une case où l'on écrit son nombre : e[k] garde « 12,5 » (jamais vide, jamais de zéros inutiles) */
const netNombre = (t, ent, de) => { t = String(t).replace(/\./g, ',').replace(/[^\d,]/g, ''); const i = t.indexOf(',');
  const en = (i < 0 ? t : t.slice(0, i)).replace(/^0+(?=\d)/, '').slice(0, ent), d = i < 0 || !de ? '' : t.slice(i + 1).replace(/,/g, '').slice(0, de);
  return {brut:(en || (i >= 0 ? '0' : '')) + (i >= 0 && de ? ',' + d : ''), val:(en || '0') + (d.replace(/0+$/, '') ? ',' + d.replace(/0+$/, '') : '')}; };
function champ(ctl, e, k, lab, maj, o){ o = o || {}; const ent = o.ent || 3, de = o.dec === undefined ? 3 : o.dec;
  const inp = h('input', {type:'text', inputmode:de ? 'decimal' : 'numeric', autocomplete:'off', enterkeyhint:'done', 'aria-label':lab, maxlength:ent + de + 1});
  inp.oninput = () => { const r = netNombre(inp.value, ent, de); if(r.brut !== inp.value) inp.value = r.brut; if(o.pasZero && !mil(r.val)) return; if(r.val !== e[k]){ e[k] = r.val; maj(); } };
  inp.onblur = () => { inp.value = e[k]; }; inp.onkeydown = ev => { if(ev.key === 'Enter') inp.blur(); }; inp.onfocus = () => { try { inp.select(); } catch(_){} };
  ctl.append(h('label', {class:'champ'}, h('small', null, lab), inp, o.unite ? h('small', null, o.unite) : ''));
  return {sync(){ const r = netNombre(e[k], ent, de); if(o.pasZero && !mil(r.val)) r.val = o.pasZero; e[k] = r.val; if(document.activeElement !== inp) inp.value = e[k]; }}; }
const fmtM = N => (N < 0 ? '−' : '') + String(Math.abs(N)/1000).replace('.', ',');          // des millièmes (un entier) vers « 3,47 »
const simple = (t, D) => { const g = pgcd(Math.abs(t), D); return g > 1 && t ? `${EG}${fr(t/g, D/g)}` : ''; };
const parts2 = D => PART[D] ? PL(D) : 'parts';
const par = v => v < 0 ? `(${rel(v)})` : String(v);
/* la notation scientifique d'un nombre écrit « 0,045 » : [« 4,5 », −2] */
const sciDe = t => { const [en, d = ''] = String(t).split(','), tout = (en + d), i = tout.search(/[1-9]/); if(i < 0) return ['0', 0]; const ch = tout.slice(i).replace(/0+$/, ''); return [ch[0] + (ch.length > 1 ? ',' + ch.slice(1) : ''), en.length - 1 - i]; };

const O2 = [
  /* ───── Additionner, soustraire : deux tablettes, on recoupe si les parts n'ont pas la même taille ───── */
  {id:'ajouter', t:'Additionner, soustraire', d:'Deux fractions, même quand les bas sont différents.', e:{a:1, b:2, c:1, d:4, op:'+', rec:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 240); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {a, b, c, d} = e, meme = b === d, D = ppcm(b, d), A = a*D/b, B = c*D/d, rec = e.rec || meme, coupe = rec && !meme, moins = e.op === '−', t = moins ? A - B : A + B;
      R.b.hidden = meme; R.b.classList.toggle('agir', !rec);
      [['a', a, b, A, 10, 'A'], ['c', c, d, B, 84, 'B']].forEach(([k, haut, bas, H, y, L]) => { const F = barre({x:36, y, w:232, h:50, n:coupe ? D : bas});
        F.parts.forEach((part, i) => { const on = i < (coupe ? H : haut); if(k === 'a') prendre(part, on); else part.classList.toggle('deux', on); });
        F.touche = part => { e[k] = coupe ? Math.floor(part.i*bas/D) + 1 : part.i + 1; maj(); };
        svg.append(F.g, tx(16, y + 33, L, 'etiq', 20), fsvg(306, y + 22, coupe ? H : haut, coupe ? D : bas, 19)); if(coupe) svg.append(traits(F, bas)); });
      svg.append(tx(152, 79, e.op, 'etiq', 21), tx(16, 209, '=', 'etiq', 22));
      if(!rec || t < 0) svg.append(s('rect', {x:36, y:176, width:232, height:50, rx:8, fill:'none', stroke:'var(--trait2)', 'stroke-width':2, 'stroke-dasharray':'6 6'}), tx(152, 207, rec ? 'B est plus grand que A' : 'pas la même taille de parts', 'etiq doux', 14));
      else { const U = Math.max(1, Math.ceil(t/D)), w = (232 - 8*(U - 1))/U;
        for(let u = 0; u < U; u++){ const F = barre({x:36 + u*(w + 8), y:176, w, h:50, n:D}); F.parts.forEach((part, i) => { const g = u*D + i; if(moins){ prendre(part, g < t); part.classList.toggle('ote', g >= t && g < A); } else { prendre(part, g < A); part.classList.toggle('deux', g >= A && g < t); } }); svg.append(F.g); }
        svg.append(fsvg(306, 198, t, D, 19)); }
      const op = `<span class="eg">${e.op}</span>`, verbe = moins ? 'enlève' : 'ajoute';
      ecris(txt, `<div class="og">${fr(a, b)}${op}${fr(c, d)}${EG}` + (!rec ? '<span>?</span>' : t < 0 ? `<span>−</span>${fr(-t, D)}` : fr(t, D) + simple(t, D) + (t >= D ? mixte(t, D) : '')) + '</div><p>' +
        (!rec ? 'Bas différents : les parts n’ont pas la même taille. On ne peut pas les compter ensemble. Touche « Recouper ».' : meme ? `Même bas : on ${verbe} les hauts. ${A} ${e.op} ${B} = <b>${rel(t)}</b>` : `On recoupe tout en <b class="lb">${D}</b> parts : ${fr(a, b)} = ${fr(A, D)} et ${fr(c, d)} = ${frp(B, D, '.')} Puis ${A} ${e.op} ${B} = <b>${rel(t)}</b>`) + '</p><p class="doux">' +
        (rec && t < 0 ? 'On enlève plus que ce qu’on a : le résultat est un nombre négatif.' : rec ? `Le bas ne change pas : ce sont toujours des ${parts2(D)}.` : 'Recouper ne change pas la quantité. Ça change seulement la taille des parts.') + '</p>'); };
    const C = [seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => maj()), pas(ctl, e, 'a', 'A haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'A bas', 'b', 2, 6, () => maj()), pas(ctl, e, 'c', 'B haut', 'c', 1, () => e.d, () => maj()), pas(ctl, e, 'd', 'B bas', 'b', 2, 6, () => maj())];
    const R = bascule(ctl, e, 'rec', 'Recouper en mêmes parts', () => maj()); C.push(R); maj(); }},

  /* ───── Multiplier : un entier fois une fraction (des paquets), ou une fraction d'une fraction (le rectangle) ───── */
  {id:'fois', t:'Multiplier', d:'Un entier fois une fraction. Ou une fraction d’une fraction.', e:{mode:'ent', n:3, a:2, b:5, c:1, d:2}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 300); const X = 62, Y = 56, W = 226, H = 196;
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const rectangle = e.mode === 'frac', {n, a, b, c, d} = e; EL.n.hidden = rectangle; EL.c.hidden = EL.d.hidden = !rectangle; svg.classList.toggle('touche', rectangle);
      if(!rectangle){ const t = n*a, M = unites({forme:'barre', U:Math.max(1, Math.ceil(t/b)), n:b, box:{x:22, y:8, w:296, h:284}}); M.parts.forEach((part, i) => { const gr = Math.floor(i/a); prendre(part, i < t && gr % 2 === 0); part.classList.toggle('deux', i < t && gr % 2 === 1); }); svg.append(M.g);
        ecris(txt, `<div class="og"><span>${n} ×</span>${fr(a, b)}${EG}${fr(t, b)}${mixte(t, b)}</div><p>${n} fois ${plu(a, 'part')} : <b class="lh">${n} × ${a} = ${t}</b></p><p class="doux">On multiplie le haut. Le bas ne change pas : ce sont toujours des ${PL(b)}.</p>`); return; }
      const g = s('g'), cw = W/b, rh = H/d;
      for(let r = 0; r < d; r++) for(let q = 0; q < b; q++){ const k = s('rect', {x:X + q*cw, y:Y + r*rh, width:cw, height:rh, class:'rc' + (q < a && r < c ? ' deux' : q < a ? ' ca' : r < c ? ' cb' : '')}); k.addEventListener('click', () => { e.a = q + 1; e.c = r + 1; maj(); }); g.append(k); }
      g.append(s('rect', {x:X, y:Y, width:W, height:H, rx:3, class:'rcadre'}), fsvg(X + W*a/b/2, Y - 34, a, b, 17), s('path', {d:`M${X + 2},${Y - 7} h${W*a/b - 4}`, class:'racc h'}), fsvg(X - 30, Y + H*c/d/2 - 4, c, d, 17), s('path', {d:`M${X - 7},${Y + 2} v${H*c/d - 4}`, class:'racc b'})); svg.append(g);
      ecris(txt, `<div class="og">${fr(c, d)}<span class="eg">×</span>${fr(a, b)}${EG}${fr(a*c, b*d)}${simple(a*c, b*d)}</div><p>${b} colonnes × ${d} rangées : <b class="lb">${b*d} cases</b>. Les cases foncées : ${c} × ${a} = <b class="lh">${a*c}</b></p><p>On multiplie les hauts entre eux, et les bas entre eux.</p><p class="doux">${c < d ? `C’est « ${nom(c, d)} de ${nom(a, b)} » : plus petit que ${nom(a, b)}.` : 'Prendre tout : ça ne change rien.'} Touche une case pour changer.</p>`); };
    const C = [seg(ctl, e, 'mode', [['ent', 'Entier × fraction'], ['frac', 'Fraction × fraction']], () => maj())], EL = {};
    [['n', 'Fois', '', 1, () => Math.min(6, Math.floor(4*e.b/e.a))], ['a', 'Haut', 'h', 1, () => e.b], ['b', 'Bas', 'b', 2, 8], ['c', '2e haut', 'h', 1, () => e.d], ['d', '2e bas', 'b', 2, 6]].forEach(([k, lab, cls, mn, mx]) => { C.push(pas(ctl, e, k, lab, cls, mn, mx, () => maj())); EL[k] = ctl.lastElementChild; }); maj(); }},

  /* ───── Diviser par une fraction : combien de paquets ? ───── */
  {id:'diviser', t:'Diviser par une fraction', d:'Combien de fois ça rentre ? Et pourquoi on retourne la fraction.', e:{N:2, a:1, b:4}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 280);
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {N, a, b} = e, T = N*b, q = Math.floor(T/a), r = T % a;
      const M = unites({forme:'barre', U:N, n:b, box:{x:22, y:8, w:296, h:264}}); M.parts.forEach((part, i) => { const gr = Math.floor(i/a), plein = gr < q; prendre(part, plein && gr % 2 === 0); part.classList.toggle('deux', plein && gr % 2 === 1); }); svg.append(M.g);
      ecris(txt, `<div class="og"><span>${N} ÷</span>${fr(a, b)}${EG}` + (a === 1 ? `<span>${N} × ${b}</span>${EG}<span>${T}</span>` : `<span>${N} ×</span>${fr(b, a)}${EG}${fr(T, a)}${mixte(T, a)}`) + `</div><p>Dans ${plu(N, 'tablette')} : ${N} × ${b} = <b class="lb">${T} ${PL(b)}</b>.</p><p>` +
        (a === 1 ? `Un paquet = 1 part. Ça rentre <b class="lh">${T} fois</b>.` : `Des paquets de ${a} parts : <b class="lh">${plu(q, 'paquet')}</b>${r ? ` et il reste ${plu(r, 'part')} : ${fr(r, a)} de paquet` : ''}.`) +
        `</p><p class="doux">Diviser par ${fr(a, b)} : multiplier par son inverse${a === 1 ? `, ${b}.` : ` ${frp(b, a, '.')}`} Un paquet sur deux change de couleur.</p>`); };
    const C = [pas(ctl, e, 'N', 'Tablettes', '', 1, 4, () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'Bas', 'b', 2, 8, () => maj())]; maj(); }},

  /* ───── Le glisse-nombre : × 10, ÷ 10, puissances de 10 ───── */
  {id:'glisse', t:'Glisse-nombre', d:'× 10, ÷ 10, puissances de 10 : les chiffres glissent, la virgule reste.', e:{n:'2,5', k:0, puiss:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 196); svg.setAttribute('viewBox', '0 44 340 196'); const rang = h('div', {class:'recol mini'}); let A = null, vu = '';
    const S2 = {svg, x:ev => ptSvg(svg, ev).x, vif(){}};
    const texte = () => { if(!A) return; const k = A.k(), n = milliers(e.n), v = milliers(A.lit()), K = Math.abs(k), f = milliers(10**K), [m, x] = sciDe(A.lit()); e.k = k;
      ecris(txt, `<div class="og"><span>${n}${k > 0 ? ` × ${e.puiss ? p10(k) : f}` : k < 0 ? (e.puiss ? ` × ${p10(k)}` : ` ÷ ${f}`) : ''}${k ? ' = ' + v : ''}</span></div><p>` +
        (k > 0 ? `Les chiffres glissent de ${plu(K, 'colonne')} vers la gauche : chaque chiffre vaut ${f} fois plus.` : k < 0 ? `Les chiffres glissent de ${plu(K, 'colonne')} vers la droite : chaque chiffre vaut ${f} fois moins.` : 'Tire les chiffres avec le doigt. Ou touche « × 10 » et « ÷ 10 ».') + '</p>' +
        (e.puiss ? `<p>Notation scientifique : <b>${v} = ${m} × ${p10(x)}</b></p><p class="doux">L’exposant dit combien de colonnes on glisse. Négatif : vers la droite.</p>` : '<p class="doux">La virgule ne bouge pas. Les zéros gris remplissent les colonnes vides.</p>')); };
    const maj = () => { C.forEach(x => x.sync()); const cle = e.n + '|' + e.puiss; if(cle !== vu){ if(vu && vu.split('|')[0] !== e.n) e.k = 0; vu = cle; svg.textContent = ''; rang.textContent = ''; A = null; const G = glisseN(S2, {n:e.n, but:99, puiss:e.puiss, ctl:rang, on:texte}); A = G; G.pose(e.k | 0); } texte(); };
    const C = [champ(ctl, e, 'n', 'Ton nombre', () => maj(), {ent:3, dec:3, pasZero:'2,5'})]; ctl.append(rang); C.push(bascule(ctl, e, 'puiss', 'Puissances de 10', () => maj()));
    const z = h('button', {class:'pt'}, 'Remettre'); z.onclick = () => { if(A) A.pose(0); }; ctl.append(z); maj(); }},

  /* ───── Arrondir : entre deux voisins, lequel est le plus proche ? ───── */
  {id:'arrondir', t:'Arrondir', d:'Entre deux nombres ronds : le plus proche gagne.', e:{n:'3,47', r:1}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 20 340 170'); const X0 = 34, W = 272, yL = 112; let base = null;
    const pasDe = () => 10**(3 - e.r);
    tireOutil(svg, (q, debut) => { const st = pasDe(), N = mil(e.n); if(debut) base = Math.min(Math.floor(N/st)*st, 999000 - st); const i = Math.max(0, Math.min(10, Math.round((q.x - X0)/W*10))); e.n = fmtM(base + i*st/10); maj(); }, () => { base = null; maj(); });
    const maj = () => { C.forEach(x => x.sync()); svg.textContent = ''; const st = pasDe(), N = mil(e.n), lo = base !== null ? base : Math.floor(N/st)*st, hi = lo + st, pos = (N - lo)/st, haut = (N - lo)*2 >= st, R = haut ? hi : lo, px = f => X0 + W*f, g = s('g', {class:'ligne'}), f = v => ecrisMil(v, e.r), rond = N === lo || N === hi;
      const mot = ['à l’unité', 'au dixième', 'au centième'][e.r];
      g.append(s('rect', {x:haut ? px(.5) : px(0), y:yL - 16, width:W/2, height:32, rx:6, class:'tsel'}), s('line', {x1:X0 - 10, y1:yL, x2:X0 + W + 10, y2:yL, class:'axe'}));
      for(let i = 0; i <= 10; i++){ const M = i % 10 === 0, mi = i === 5; g.append(s('line', {x1:px(i/10), y1:yL - (M ? 13 : mi ? 10 : 6), x2:px(i/10), y2:yL + (M ? 13 : mi ? 10 : 6), class:M || mi ? 'tmaj' : 'tmin'})); }
      g.append(tx(px(0), yL + 38, f(lo), 'etiq', 18), tx(px(1), yL + 38, f(hi), 'etiq', 18), tx(px(.5), yL + 34, 'milieu : ' + fmtM(lo + st/2), 'etiq doux', 12.5));
      if(!rond) g.append(s('path', {d:`M${px(pos)},${yL - 22} Q${(px(pos) + px(haut ? 1 : 0))/2},${yL - 62} ${px(haut ? 1 : 0)},${yL - 20}`, class:'saut'}));
      g.append(s('path', {d:`M${px(pos)},${yL - 9} l-9,-15 l18,0Z`, class:'marque'}), tx(Math.max(30, Math.min(310, px(pos))), yL - 36 - (rond ? 0 : 26), fmtM(N), 'etiq', 19)); svg.append(g);
      ecris(txt, `<div class="og"><span>${fmtM(N)} ≈ ${f(R)}</span><span class="doux" style="font-size:.75em;font-weight:400">${mot} près</span></div><p>` +
        (rond ? `${fmtM(N)} est déjà rond ${mot}.` : `${fmtM(N)} est entre <b>${f(lo)}</b> et <b>${f(hi)}</b>. ` + ((N - lo)*2 === st ? 'Pile au milieu : la règle dit qu’on monte.' : `Le plus proche : <b class="lh">${f(R)}</b>.`)) +
        `</p><p class="doux">Le chiffre d’après décide : 0, 1, 2, 3, 4 on reste. 5, 6, 7, 8, 9 on monte. Tire le triangle pour essayer.</p>`); };
    const C = [champ(ctl, e, 'n', 'Ton nombre', () => { base = null; maj(); }, {ent:3, dec:3}), seg(ctl, e, 'r', [[0, 'À l’unité'], [1, 'Au dixième'], [2, 'Au centième']], () => { base = null; maj(); })]; maj(); }},

  /* ───── Poser l'opération : les virgules l'une sous l'autre ───── */
  {id:'posee', t:'Poser l’opération', d:'Additionner ou soustraire deux nombres à virgule : aligner les virgules.', e:{a:'12,5', b:'3,75', op:'+', k:1}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 190); svg.setAttribute('viewBox', '0 44 340 190'); const xv = 196, y = 84; let k0 = 0, x0 = 0, vu = '';
    tireOutil(svg, (q, debut) => { if(debut){ x0 = q.x; k0 = e.k; return; } const v = Math.max(-2, Math.min(2, k0 + Math.round((q.x - x0)/PW))); if(v !== e.k){ e.k = v; maj(); } });
    const maj = () => { C.forEach(x => x.sync()); const cle = e.a + '|' + e.b; if(cle !== vu){ if(vu) e.k = Math.max(-2, Math.min(2, nbDec(e.a) - nbDec(e.b))); vu = cle; } e.k = Math.max(-2, Math.min(2, e.k | 0));
      svg.textContent = ''; const {a, b, k} = e, d = Math.max(nbDec(a), nbDec(b)), ok = k === 0, r = e.op === '+' ? mil(a) + mil(b) : mil(a) - mil(b), g1 = s('g'), g2 = s('g', {class:'pglisse'});
      ecritCol(g1, ok ? zeros(a, d) : a, xv, y); ecritCol(g2, ok ? zeros(b, d) : b, xv, y + 58); g2.style.transform = `translateX(${k*PW}px)`;
      svg.append(g1, g2, tx(xv - 4.2*PW, y + 58, e.op, 'pch', 38), s('line', {x1:xv - 4.6*PW, y1:y + 76, x2:xv + 3*PW + 8, y2:y + 76, class:'ptrait'}));
      if(ok){ const gr = s('g'); ecritCol(gr, ecrisMil(Math.abs(r), d), xv, y + 130, 'res'); if(r < 0) gr.append(tx(xv - 4.2*PW, y + 130, '−', 'pch res', 38)); svg.append(gr); } else svg.append(tx(xv, y + 126, 'les virgules ne sont pas alignées', 'etiq doux', 14));
      G.disabled = k <= -2; D.disabled = k >= 2; AL.hidden = ok;
      ecris(txt, `<div class="og"><span>${a} ${e.op} ${b} = ${ok ? (r < 0 ? '−' : '') + ecrisMil(Math.abs(r), d) : '?'}</span></div><p>` +
        (ok ? 'Les virgules sont l’une sous l’autre. On calcule colonne par colonne : les dixièmes avec les dixièmes, les centièmes avec les centièmes.' : 'Glisse le nombre du bas : sa virgule doit venir sous celle du haut.') + '</p><p class="doux">' +
        (ok ? (nbDec(a) !== nbDec(b) ? `Les zéros gris ne changent pas le nombre : ${nbDec(a) < nbDec(b) ? a : b} = ${(nbDec(a) < nbDec(b) ? zeros(a, d) : zeros(b, d)).replace(/~/g, '')}.` : 'Même nombre de chiffres après la virgule : rien à ajouter.') + (r < 0 ? ' Le haut est plus petit que le bas : résultat négatif.' : '') : 'Sinon, on ajoute des dixièmes avec des centièmes : ce n’est pas la même taille.') + '</p>'); };
    const C = [champ(ctl, e, 'a', 'Haut', () => maj(), {ent:3, dec:2}), seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => maj()), champ(ctl, e, 'b', 'Bas', () => maj(), {ent:3, dec:2})];
    const G = h('button', {'aria-label':'Glisser le nombre du bas vers la gauche'}, '◀'), D = h('button', {'aria-label':'Glisser le nombre du bas vers la droite'}, '▶'), AL = h('button', {class:'pt agir'}, 'Aligner les virgules');
    G.onclick = () => { e.k--; maj(); }; D.onclick = () => { e.k++; maj(); }; AL.onclick = () => { e.k = 0; maj(); }; ctl.append(h('div', {class:'recol mini'}, G, D), AL); maj(); }},

  /* ───── Pourcentage d'un prix : réduction, augmentation ───── */
  {id:'solde', t:'Pourcentage d’un prix', d:'Soldes, pourboire, hausse : combien ça fait en euros ?', e:{N:'40', p:25, sens:'−'}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 10 340 170'); const X0 = 20, W = 300, yB = 70, HB = 52;
    const euro = c => (Math.round(c)/100).toFixed(2).replace('.', ',').replace(/,00$/, '') + ' €', large = () => e.sens === '+' ? W/1.5 : W;
    tireOutil(svg, q => { const v = Math.round((e.sens === '+' ? (q.x - X0 - large())/large() : (q.x - X0)/large())*20)*5; e.p = Math.max(0, Math.min(e.sens === '+' ? 50 : 100, v)); maj(); });
    const maj = () => { C.forEach(x => x.sync()); svg.textContent = ''; const N = Math.round(mil(e.N)/10), p = e.p, plus = e.sens === '+', L = large(), part = N*p/100, fin = plus ? N + part : N - part, g = s('g', {class:'ligne'}), x1 = X0 + L*p/100;
      g.append(s('rect', {x:X0, y:yB, width:L, height:HB, rx:8, fill:'var(--carte)', stroke:'var(--encre)', 'stroke-width':2.5}));
      if(plus){ if(p) g.append(s('rect', {x:X0 + L, y:yB, width:L*p/100, height:HB, rx:4, fill:'var(--pris)', stroke:'var(--haut)', 'stroke-width':2.5})); }
      else if(p) g.append(s('rect', {x:X0, y:yB, width:L*p/100, height:HB, rx:8, fill:'var(--pris)', stroke:'var(--haut)', 'stroke-width':2.5}));
      for(let i = 0; i <= (plus ? 15 : 10); i++){ const M = i % 5 === 0; g.append(s('line', {x1:X0 + L*i/10, y1:yB + HB + 4, x2:X0 + L*i/10, y2:yB + HB + (M ? 14 : 9), class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(X0 + L*i/10, yB + HB + 32, i*10 + ' %', 'etiq doux', 12.5)); }
      const xm = plus ? X0 + L + L*p/200 : X0 + L*p/200; if(p) g.append(tx(Math.max(40, Math.min(300, xm)), yB - 12, `${p} % : ${euro(part)}`, 'etiq', 15));
      if(!plus && p < 100) g.append(tx(Math.max(x1 + 34, Math.min(300, (x1 + X0 + L)/2)), yB + HB/2 + 6, euro(fin), 'etiq', 15)); if(plus) g.append(tx(X0 + L/2, yB + HB/2 + 6, euro(N), 'etiq', 15));
      g.append(tx(X0 + (plus ? L*(1 + p/100) : L)/2, yB + HB + 58, plus ? `nouveau prix : ${euro(fin)}` : `il reste à payer : ${euro(fin)}`, 'etiq', 16)); svg.append(g);
      const coef = String(plus ? (100 + p)/100 : (100 - p)/100).replace('.', ',');
      ecris(txt, `<div class="og"><span>${p} % de ${euro(N)} = ${euro(part)}</span></div><p>1 % du prix : ${euro(N)} ÷ 100 = ${(N/10000).toFixed(4).replace(/0{1,2}$/, '').replace('.', ',')} €. Puis ${p} fois : <b class="lh">${euro(part)}</b>.</p><p>${plus ? `Hausse : ${euro(N)} + ${euro(part)}` : `Réduction : ${euro(N)} − ${euro(part)}`} = <b>${euro(fin)}</b>.</p><p class="doux">Plus rapide : ${euro(N)} × ${coef} = ${euro(fin)}. Tire sur la barre pour changer le pourcentage.</p>`); };
    const C = [champ(ctl, e, 'N', 'Prix', () => maj(), {ent:4, dec:2, unite:'€', pasZero:'40'}), seg(ctl, e, 'sens', [['−', 'Réduction'], ['+', 'Hausse']], () => maj()), pas(ctl, e, 'p', '%', 'h', 0, () => e.sens === '+' ? 50 : 100, () => maj())]; maj(); }},

  /* ───── Le tableau de proportion : on passe par 1 ───── */
  {id:'proportion', t:'Proportion', d:'Recette, prix au kilo, vitesse : on passe par « pour 1 ».', e:{cas:'recette', a:4, b:200, c:6}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 200); svg.setAttribute('viewBox', '0 6 340 200');
    const CAS = {recette:['personnes', 'farine', 'g', 10, 10, 600, 'personne'], prix:['kilos', 'prix', '€', 1, 1, 60, 'kilo'], vitesse:['heures', 'distance', 'km', 10, 10, 600, 'heure']};
    const f2 = v => { const r = Math.round(v*100)/100; return (Math.abs(r - v) > 1e-9 ? '≈ ' : '') + String(r).replace('.', ','); };
    const maj = () => { for(let z = 0; z < 2; z++) C.forEach(x => x.sync()); const K = CAS[e.cas]; e.b = Math.max(K[4], Math.min(K[5], Math.round(e.b/K[3])*K[3])); C.forEach(x => x.sync()); svg.textContent = '';
      const {a, b, c} = e, u = b/a, res = u*c, X = 96, cw = 74, y1 = 62, rh = 46, g = s('g');
      g.append(s('rect', {x:8, y:y1, width:X - 8, height:rh, class:'tcn'}), s('rect', {x:8, y:y1 + rh, width:X - 8, height:rh, class:'tcn'}), tx(52, y1 + 29, K[0], 'etiq', 13), tx(52, y1 + rh + 29, `${K[1]} (${K[2]})`, 'etiq', 13));
      [[a, f2(b)], [1, f2(u)], [c, f2(res)]].forEach(([h1, h2], i) => { g.append(s('rect', {x:X + i*cw, y:y1, width:cw, height:rh, class:'tcc' + (i === 2 ? ' fin' : '')}), s('rect', {x:X + i*cw, y:y1 + rh, width:cw, height:rh, class:'tcc' + (i === 2 ? ' fin' : '')}), tx(X + i*cw + cw/2, y1 + 31, h1, 'etiq', 19), tx(X + i*cw + cw/2, y1 + rh + 31, h2, 'etiq', String(h2).length > 6 ? 14 : 19)); });
      [[0, '÷ ' + a], [1, '× ' + c]].forEach(([i, t]) => { const xa = X + i*cw + cw/2, xb = xa + cw; g.append(s('path', {d:`M${xa},${y1 - 6} Q${(xa + xb)/2},${y1 - 34} ${xb},${y1 - 6}`, class:'saut'}), tx((xa + xb)/2, y1 - 30, t, 'etiq', 14), s('path', {d:`M${xa},${y1 + 2*rh + 6} Q${(xa + xb)/2},${y1 + 2*rh + 34} ${xb},${y1 + 2*rh + 6}`, class:'saut'}), tx((xa + xb)/2, y1 + 2*rh + 40, t, 'etiq', 14)); });
      svg.append(g);
      ecris(txt, `<div class="og"><span>Pour ${c} : ${f2(res)} ${K[2]}</span></div><p>Pour 1 ${K[6]} : ${b} ÷ ${a} = <b>${f2(u)} ${K[2]}</b>.</p><p>Pour ${c} : ${c} × ${f2(u).replace('≈ ', '')} = <b class="lh">${f2(res)} ${K[2]}</b>.</p><p class="doux">Ce qu’on fait en haut, on le fait en bas : ÷ ${a}, puis × ${c}. C’est ça, « proportionnel ».</p>`); };
    const C = [seg(ctl, e, 'cas', [['recette', 'Recette'], ['prix', 'Prix'], ['vitesse', 'Vitesse']], () => maj()), pas(ctl, e, 'a', 'Pour', '', 1, 12, () => maj()), pas(ctl, e, 'b', 'il faut', 'h', () => CAS[e.cas][4], () => CAS[e.cas][5], () => maj(), {pas:() => CAS[e.cas][3]}), pas(ctl, e, 'c', 'Et pour', 'b', 1, 12, () => maj())]; maj(); }},

  /* ───── Les nombres négatifs : avancer, reculer sur la ligne ───── */
  {id:'relatifs', t:'Nombres négatifs', d:'Ajouter, soustraire sous zéro : on avance ou on recule sur la ligne.', e:{a:2, b:-5, op:'+'}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 20 340 170'); const X0 = 20, W = 300, yL = 118, px = v => X0 + W*(v + 10)/20, res = () => e.op === '+' ? e.a + e.b : e.a - e.b; let qui = 'r';
    tireOutil(svg, (q, debut) => { const v = Math.max(-10, Math.min(10, Math.round((q.x - X0)/W*20 - 10))); if(debut) qui = Math.abs(q.x - px(e.a)) < Math.abs(q.x - px(res())) ? 'a' : 'r';
      if(qui === 'a'){ const r = res(); e.a = v; e.b = e.op === '+' ? r - v : v - r; } else e.b = e.op === '+' ? v - e.a : e.a - v; maj(); });
    const maj = () => { e.b = Math.max(-20, Math.min(20, e.b)); for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {a, b} = e, r = res(), g = s('g', {class:'ligne'}), plus = e.op === '+', bouge = plus ? b : -b;
      g.append(s('line', {x1:X0 - 8, y1:yL, x2:X0 + W + 8, y2:yL, class:'axe'}));
      for(let i = -10; i <= 10; i++){ const M = i % 5 === 0; g.append(s('line', {x1:px(i), y1:yL - (M ? 11 : 6), x2:px(i), y2:yL + (M ? 11 : 6), class:M ? 'tmaj' : 'tmin'})); if(i % 2 === 0) g.append(tx(px(i), yL + 30, rel(i), 'etiq' + (i ? '' : ' fb'), i ? 12.5 : 15)); }
      g.append(s('line', {x1:px(0), y1:yL - 16, x2:px(0), y2:yL + 16, class:'zero'}));
      if(bouge) g.append(s('path', {d:`M${px(a)},${yL - 24} Q${(px(a) + px(r))/2},${yL - 24 - Math.min(52, 14 + Math.abs(bouge)*6)} ${px(r)},${yL - 24}`, class:'saut'}), tx((px(a) + px(r))/2, yL - 34 - Math.min(52, 14 + Math.abs(bouge)*6)/2, (bouge > 0 ? 'avance de ' : 'recule de ') + Math.abs(bouge), 'etiq', 13.5));
      g.append(s('circle', {cx:px(a), cy:yL - 16, r:7, fill:'var(--carte)', stroke:'var(--encre)', 'stroke-width':2.5}), s('path', {d:`M${px(r)},${yL - 9} l-9,-15 l18,0Z`, class:'marque'}), tx(px(a), yL + 52, 'départ', 'etiq doux', 12)); svg.append(g);
      ecris(txt, `<div class="og"><span>${rel(a)} ${e.op} ${par(b)} = ${rel(r)}</span></div><p>` +
        (!b ? 'On ne bouge pas.' : plus ? (b > 0 ? `Ajouter ${b} : on avance de ${b}.` : `Ajouter un nombre négatif : on recule de ${-b}. Comme une dette qui s’ajoute.`) : (b > 0 ? `Soustraire ${b} : on recule de ${b}.` : `Soustraire ${rel(b)}, c’est ajouter son opposé : ${rel(a)} + ${-b}. On avance de ${-b}.`)) +
        `</p><p class="doux">${r ? `L’opposé de ${rel(r)}, c’est ${rel(-r)} : même distance de zéro, de l’autre côté.` : 'Zéro : ni positif, ni négatif.'} Tire le rond (le départ) ou le triangle (l’arrivée).</p>`); };
    const C = [pas(ctl, e, 'a', 'Départ', '', () => Math.max(-10, e.op === '+' ? -10 - e.b : -10 + e.b), () => Math.min(10, e.op === '+' ? 10 - e.b : 10 + e.b), () => maj(), {aff:rel}), seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => { const r = res(); if(r > 10 || r < -10) e.b = -e.b; maj(); }),
      pas(ctl, e, 'b', 'Nombre', 'h', () => e.op === '+' ? -10 - e.a : e.a - 10, () => e.op === '+' ? 10 - e.a : e.a + 10, () => maj(), {aff:rel})]; maj(); }}
];
/* on remplace les deux outils refaits, on ajoute les nouveaux, puis on range par rayons (l'ordre du tiroir) */
O2.forEach(O => { const i = OUTILS.findIndex(x => x.id === O.id); if(i >= 0) OUTILS[i] = O; else OUTILS.push(O); });
const RAYONS = [['Les fractions', ['parts', 'entiers', 'egales', 'comparer', 'droite', 'quantite']], ['Les nombres à virgule', ['tableau', 'carre', 'convert', 'glisse', 'arrondir']], ['Calculer', ['posee', 'ajouter', 'fois', 'diviser', 'solde']], ['Plus loin', ['proportion', 'relatifs']]];
OUTILS.sort((x, y) => RAYONS.flatMap(r => r[1]).indexOf(x.id) - RAYONS.flatMap(r => r[1]).indexOf(y.id));
const rayonDe = id => (RAYONS.find(r => r[1][0] === id) || [])[0];           // le titre à écrire au-dessus de cet outil, s'il ouvre un rayon
/* rester appuyé sur − ou + : ça continue tout seul */
function tient(b){ let t = null, r = null; const stop = () => { clearTimeout(t); clearInterval(r); t = r = null; };
  b.addEventListener('pointerdown', () => { stop(); t = setTimeout(() => { r = setInterval(() => { if(b.disabled || !b.isConnected) stop(); else b.onclick(); }, 120); }, 450); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => b.addEventListener(k, stop)); b.addEventListener('contextmenu', ev => ev.preventDefault()); }
