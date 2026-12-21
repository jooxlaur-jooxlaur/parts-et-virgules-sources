/* ═════════ LES VUES LIÉES : la même quantité, vue autrement, à côté du dessin de la leçon ═════════
   Le dessin de la leçon « publie » sa quantité (a sur b). Chaque vue la montre à sa façon, et toutes bougent ensemble.
   Toucher une vue change la quantité : la leçon suit si elle le peut. Sinon les vues continuent entre elles (« à toi »).
   Pendant un pari, les vues sont voilées : elles répondent après. Pas de vues dans le défi ni dans la révision (sans aide).
   Une quantité : {a, b, u (unité), de (« de 20 »), du (unité de « de »), tout (combien d'unités entières sont posées), secret}. */
const VW = 200, VH = 104;
const vSvg = box => { const sv = s('svg', {viewBox:`0 0 ${VW} ${VH}`, role:'img'}); box.append(h('div', {class:'vroul'}, sv)); return sv; };
const vQ = q => q.tout && !q.a ? {a:q.tout*q.b, b:q.b, ent:true} : q;                 // rien de pris : on montre ce qui est posé (l'entier)
const reduit = (a, b) => { const g = pgcd(Math.abs(a), b) || 1; return [a/g, b/g]; };
const decT = (a, b) => { const m = a*1000/b, ng = m < 0 ? '−' : '', M = Math.abs(m); return Math.abs(M - Math.round(M)) < 1e-9 ? ng + String(Math.round(M)/1000).replace('.', ',') : ng + (Math.floor(M + 1e-9)/1000).toFixed(3).replace('.', ',') + '…'; };
const pcT = (a, b) => { const m = a*1000/b; return Math.abs(m - Math.round(m)) < 1e-9 ? String(Math.round(m)/10).replace('.', ',') + ' %' : '≈ ' + (Math.round(m)/10).toFixed(1).replace('.', ',') + ' %'; };
const vRien = (sv, api, t) => { api.rien = true; api.rienT = String(t || 'Ce nombre ne se|dessine pas ici.').replace('|', ' '); sv.textContent = ''; String(t || 'Ce nombre ne se|dessine pas ici.').split('|').forEach((l, i, L) => sv.append(tx(VW/2, VH/2 - (L.length - 1)*9 + i*18 + 4, l, 'vmot doux', 13))); api.mot(''); };
/* ── Une vue qui déborde devient une bande : on la fait glisser (au doigt, à la souris, aux flèches) pour voir le reste. ──
   Le dessin dit sa taille et le morceau à garder sous les yeux : vLong(sv, largeur, hauteur, de, à, de haut en bas ?). */
const vLong = (sv, W, H, de, a, v) => { sv.__long = {W, H, v:!!v, vers:[de, a]}; };
const vBords = box => { const R = box.firstChild, F = box.__fl; if(!F || !R) return; const on = R.classList.contains('glisse') && !R.classList.contains('tient'), v = R.classList.contains('v'), p = v ? R.scrollTop : R.scrollLeft, max = v ? R.scrollHeight - R.clientHeight : R.scrollWidth - R.clientWidth;
  F[0].hidden = !on || p <= 2; F[1].hidden = !on || p >= max - 2; R.classList.toggle('pg', on && p > 2); R.classList.toggle('pd', on && p < max - 2); };
const vCale = (box, force) => { const sv = box.querySelector('svg'), L = sv && sv.__long; if(!L) return; const R = sv.parentNode, r = sv.getBoundingClientRect(); if(!r.width || !R.classList.contains('glisse')) return;
  const k = L.v ? r.height/L.H : r.width/L.W, c = L.v ? R.clientHeight : R.clientWidth, max = Math.max(0, (L.v ? R.scrollHeight : R.scrollWidth) - c), p = L.v ? R.scrollTop : R.scrollLeft, a = L.vers[0]*k, b = L.vers[1]*k;
  if(force || a < p + 4 || b > p + c - 4){ let but = Math.round(Math.max(0, Math.min(max, b - a > c - 16 ? b - c + 8 : (a + b)/2 - c/2))); if(but > max - 30) but = max; else if(but < 30) but = 0; if(L.v) R.scrollTop = but; else R.scrollLeft = but; }
  vBords(box); };
const vMonteGlisse = (box, R) => { const fl = sens => { const b = h('button', {class:'vfl ' + (sens < 0 ? 'g' : 'd'), type:'button', 'aria-label':sens < 0 ? 'Voir le début' : 'Voir la suite'}, ico(sens < 0 ? 'gauche' : 'versDroite')); b.hidden = true;
      b.onclick = () => { const v = R.classList.contains('v'), d = sens*Math.max(60, (v ? R.clientHeight : R.clientWidth)*.7); R.scrollBy({left:v ? 0 : d, top:v ? d : 0, behavior:TEST ? 'auto' : 'smooth'}); }; return b; };
  box.__fl = [fl(-1), fl(1)]; box.append(box.__fl[0], box.__fl[1]); R.addEventListener('scroll', () => vBords(box), {passive:true});
  /* à la souris : on attrape la bande et on la tire */
  R.addEventListener('pointerdown', e => { if(e.pointerType !== 'mouse' || e.button || !R.classList.contains('glisse')) return; let x = e.clientX, y = e.clientY, d = 0;
    const mv = ev => { d += Math.abs(ev.clientX - x) + Math.abs(ev.clientY - y); if(d > 6){ R.classList.add('tire'); R.scrollLeft -= ev.clientX - x; R.scrollTop -= ev.clientY - y; } x = ev.clientX; y = ev.clientY; };
    const fin = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); R.classList.remove('tire');
      if(d > 6){ const non = c => { c.stopPropagation(); c.preventDefault(); }; R.addEventListener('click', non, true); setTimeout(() => R.removeEventListener('click', non, true), 60); } };
    addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin); }); };
const vApres = box => { const sv = box.querySelector('svg'); if(!sv) return; const R = sv.parentNode, L = sv.__long, etait = R.classList.contains('glisse');
  if(!L){ if(etait){ R.classList.remove('glisse', 'v', 'pg', 'pd', 'tient'); sv.classList.remove('long'); sv.setAttribute('viewBox', `0 0 ${VW} ${VH}`); R.scrollLeft = R.scrollTop = 0; box.classList.remove('roule', 'rv'); R.__cle = ''; vBords(box); } return; }
  if(!box.__fl) vMonteGlisse(box, R);
  sv.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`); R.classList.add('glisse'); R.classList.toggle('v', L.v); sv.classList.add('long'); box.classList.add('roule'); box.classList.toggle('rv', L.v);
  /* en grand, si la bande tient presque dans la largeur : elle se montre en entier, sans glisser */
  R.classList.remove('tient'); if(!L.v && box.classList.contains('gcorps')){ const hh = sv.getBoundingClientRect().height; if(hh && hh*L.W/L.H <= R.clientWidth*1.45) R.classList.add('tient'); }
  const cle = L.W + '|' + L.H + '|' + L.v; vCale(box, !etait || R.__cle !== cle); R.__cle = cle; };
/* dans une bande qui glisse, on ne tire plus (le glissé fait défiler) : un toucher court règle le nombre */
const vTape = (sv, tape) => { const dn = sv.onpointerdown, mv = sv.onpointermove, up = sv.onpointerup; let t = null; const long = () => !!sv.__long;
  sv.onpointerdown = ev => { if(long()){ t = [ev.clientX, ev.clientY]; return; } t = null; if(dn) dn(ev); };
  sv.onpointermove = ev => { if(!long() && mv) mv(ev); };
  sv.onpointerup = ev => { if(t){ const d = Math.hypot(ev.clientX - t[0], ev.clientY - t[1]); t = null; if(d < 8 && long()) tape(ev); return; } if(up) up(ev); };
  sv.onpointercancel = ev => { t = null; if(up) up(ev); }; };
const BANDE = 12;                                     // jusqu'à 12 unités : on les dessine toutes, en bande. Au-delà : on replie (« 37 × »).
const frS = (a, b) => b === 1 ? String(a).replace('-', '−') : `${String(a).replace('-', '−')}/${b}`;        // une fraction en petit, sur une ligne (dans un dessin)

const VUES = [
  {id:'carre', t:'Carré de 100', c:'Carré', monte(box, api){ const sv = vSvg(box); let G = null, bas = false;
    const ou = ev => { if(!G) return -1; const q = ptSvg(sv, ev); for(let k = 0; k < G.U; k++){ const x = G.x0 + k*(G.c + G.gap), u = G.c/10, col = Math.floor((q.x - x)/u), row = Math.floor((q.y - G.y)/u); if(col >= 0 && col < 10 && row >= 0 && row < 10) return k*100 + col*10 + row; } return -1; };
    const pose = (i, debut) => { if(i < 0 || !G) return; const B = G.base || 0, n = G.col ? (Math.floor(i/10) + 1)*10 : i + 1; if(debut && n === G.n) api.set(B + (G.col ? n - 10 : n - 1), 100); else if(n !== G.n) api.set(B + n, 100); };
    sv.classList.add('peint'); sv.onpointerdown = ev => { const i = ou(ev); if(i < 0) return; bas = true; try { sv.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); pose(i, true); };
    sv.onpointermove = ev => { if(bas) pose(ou(ev), false); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; vTape(sv, ev => pose(ou(ev), true));
    const un = (q, x, y, c, k, col) => { const w = vQ(q), n = w.a*100/q.b - k*100, g = s('g', {class:'vgr'}), u = c/10, plein = Math.floor(n + 1e-9), reste = n - plein;
      if(col) for(let i = 0; i < 10; i++) g.append(s('rect', {x:x + i*u + .8, y, width:u - 1.6, height:c, rx:2, class:'vc' + (w.ent ? ' ent' : i*10 < n ? ' pris' : q.tout ? ' la' : '')}));
      else for(let i = 0; i < 100; i++){ const cl = Math.floor(i/10), rw = i % 10; g.append(s('rect', {x:x + cl*u, y:y + rw*u, width:u, height:u, class:'vc' + (w.ent ? ' ent' : i < plein ? ' pris' : q.tout ? ' la' : '')}));
        if(i === plein && reste > 1e-9 && !w.ent) g.append(s('rect', {x:x + cl*u, y:y + rw*u, width:u, height:u*reste, class:'vc pris'})); }
      g.append(s('rect', {x, y, width:c, height:c, rx:2, class:'vcadre'})); return g; };
    return D => { sv.textContent = ''; G = null;
      if(D.length === 1){ const q = D[0], w = vQ(q), n = w.a*100/q.b; if(n < 0) return vRien(sv, api, 'Pas de carré|en dessous de zéro.');
        const U = Math.max(1, q.tout || 0, Math.ceil(n/100 - 1e-9)), col = 10 % q.b === 0 && api.niv() < 2;
        if(U > 3 && U <= BANDE){ /* de 4 à 12 carrés : ils sont tous là, en bande. On fait glisser pour voir le reste. */
          const c = 84, gap = 8, x0 = 10, y = (VH - c)/2, k1 = Math.min(U - 1, Math.max(0, Math.ceil(n/100 - 1e-9) - 1)), E = Math.floor(n/100 + 1e-9), r = n - E*100;
          for(let k = 0; k < U; k++) sv.append(un(q, x0 + k*(c + gap), y, c, k, col)); G = {U, c, gap, x0, y, col, n:w.ent ? -1 : Math.round(n)};
          vLong(sv, 2*x0 + U*c + (U - 1)*gap, VH, x0 + Math.max(0, k1 - 1)*(c + gap) + (k1 ? c*.45 : 0), x0 + k1*(c + gap) + c);
          api.mot(w.ent ? U + ' carrés entiers' : r < 1e-9 ? `${E} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }
        if(U > 3){ /* plus de 12 carrés : les carrés pleins sont repliés (« 37 × »), le morceau est dessiné en grand, et il se règle */
          let E = Math.floor(n/100 + 1e-9), r = n - E*100; if(r < 1e-9 && E > 0){ E--; r = 100; } const cc = 88, xx = VW - cc - 8, yy = (VH - cc)/2;
          sv.append(tx(27, VH/2 + 8, E + ' ×', 'vmot', 21), un({a:1, b:1, tout:0}, 50, VH/2 - 17, 34, 0, false), tx(94, VH/2 + 7, '+', 'vmot doux', 20), un({a:Math.round(r*1000), b:100000, tout:0}, xx, yy, cc, 0, col));
          G = {U:1, c:cc, gap:0, x0:xx, y:yy, col, n:Math.round(r), base:E*100};
          api.mot(Math.abs(r - 100) < 1e-9 ? `${E + 1} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }
        const c = U === 1 ? 98 : U === 2 ? 90 : 60, gap = 8, x0 = (VW - U*c - (U - 1)*gap)/2, y = (VH - c)/2;
        for(let k = 0; k < U; k++) sv.append(un(q, x0 + k*(c + gap), y, c, k, col)); G = {U, c, gap, x0, y, col, n:w.ent ? -1 : Math.round(n)};
        const nn = Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : String(Math.floor(n*10)/10).replace('.', ',') + '…';
        api.mot(w.ent ? (U > 1 ? U + ' carrés entiers' : 'tout le carré : 1') : col ? `${plu(Math.round(n/10), 'colonne')} sur 10` : `${nn} sur 100`);
      } else { const m = D.length, c = Math.min(80, (VW - 8*(m + 1))/m), x0 = (VW - m*c - (m - 1)*8)/2;
        D.forEach((q, i) => { if(q.a < 0 || q.a > q.b) return; sv.append(un(Object.assign({}, q, {tout:0}), x0 + i*(c + 8), (VH - c)/2, c, 0, false)); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d, box, api) => { const n = Math.round(q.a*100/q.b), col = 10 % q.b === 0 && api.niv() < 2; return [col ? (Math.round(n/10) + d)*10 : n + d, 100]; }},

  {id:'tableau', t:'Tableau', c:'Tableau', bande:true, monte(box, api){ const T = h('div', {class:'vtab'}); box.append(T); let sel = 'di';
    const COLS = [['u', 'unités', 1000], ['di', 'dixièmes', 100], ['ce', 'centièmes', 10], ['mi', 'millièmes', 1]];
    return D => { T.textContent = ''; const niv = Math.max(api.niv(), ...D.map(q => { const [, b] = reduit(q.a, q.b); return 10 % b === 0 ? 1 : 100 % b === 0 ? 2 : 3; })), cols = COLS.slice(0, niv + 1);
      if(!cols.some(c => c[0] === sel)) sel = cols[cols.length - 1][0];
      const tete = h('div', {class:'vtr vth'}); cols.forEach((c, i) => { tete.append(h('span', {class:c[0]}, c[1])); if(!i) tete.append(h('span', {class:'vg'})); }); T.append(tete);
      D.forEach(q => { const w = vQ(q), M = Math.abs(w.a)*1000/q.b, m = Math.floor(M + 1e-9), exact = Math.abs(M - Math.round(M)) < 1e-9, ch = [Math.floor(m/1000), Math.floor(m/100) % 10, Math.floor(m/10) % 10, m % 10], dernier = ch[3] ? 3 : ch[2] ? 2 : ch[1] ? 1 : 0;
        const r = h('div', {class:'vtr'}); cols.forEach((c, i) => { const cel = h(D.length === 1 ? 'button' : 'span', {class:'vcel ' + c[0] + (i > dernier && i ? ' zero' : '') + (D.length === 1 && sel === c[0] ? ' sel' : '')}, (w.a < 0 && !i ? '−' : '') + ch[i]);
            if(D.length === 1){ cel.setAttribute('aria-label', c[1] + ' : ' + ch[i]); cel.setAttribute('aria-pressed', String(sel === c[0])); cel.onclick = () => { sel = c[0]; api.redessine(); }; }
            r.append(cel); if(!i) r.append(h('span', {class:'vg'}, ',')); });
        if(!exact) r.append(h('span', {class:'vsuite'}, '…')); if(q.u) r.append(h('span', {class:'vunite'}, q.u)); T.append(r); }); }; },
    pas(q, d, box){ const b = box.querySelector('.vcel.sel'), k = b ? (b.classList.contains('u') ? 1000 : b.classList.contains('di') ? 100 : b.classList.contains('ce') ? 10 : 1) : 100, w = vQ(q); return [Math.round(w.a*1000/q.b) + d*k, 1000]; }},

  {id:'droite', t:'Droite graduée', c:'Droite', monte(box, api){ const sv = vSvg(box), X0 = 16, Y = 62; let W = 168, R = null;
    const regle = q => { if(!R) return; const v = Math.max(R.lo*R.b, Math.min(R.hi*R.b, Math.round((q.x - X0)/W*(R.hi - R.lo)*R.b) + R.lo*R.b)); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));
    return D => { sv.textContent = ''; R = null; W = 168; const W_ = D.map(vQ), vals = W_.map(q => q.a/q.b); let lo = Math.min(0, Math.floor(Math.min(...vals))), hi = Math.max(lo + 1, Math.ceil(Math.max(...vals) - 1e-9), ...D.map(q => q.tout || 0));
      const bt = D.reduce((x, q) => ppcm(x, q.b), 1), b = bt <= 24 ? bt : D.length === 1 && 1000 % D[0].b === 0 ? 10 : 1;
      /* trop de traits pour les toucher : on regarde de près, entre les deux entiers qui entourent le nombre */
      /* la ligne est trop longue pour la carte : elle s'allonge quand même (jusqu'à 20 unités), et on la fait glisser */
      const large = D.length === 1 && hi - lo >= 2 && hi - lo <= 20 && (hi - lo > 10 || (hi - lo)*b > 40); if(large) W = (hi - lo)*(b > 12 ? 150 : 110);
      const zoom = !large && D.length === 1 && vals[0] > 1 && (hi - lo > 10 || (hi - lo)*b > 40); if(zoom){ lo = Math.floor(vals[0] - 1e-9); hi = lo + 1; } else if(!large && hi - lo > 10) return vRien(sv, api, 'Ces nombres sont trop|loin l’un de l’autre.');
      const px = v => X0 + W*(v - lo)/(hi - lo), g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:Y, x2:X0 + W + 8, y2:Y, class:'axe'}));
      const fin = large || (hi - lo)*b <= 60; for(let i = lo*b; i <= hi*b; i++){ const M = i % b === 0; if(!M && !fin) continue; const mi = b % 2 === 0 && i % (b/2) === 0, l = M ? 10 : mi ? 7 : 5; g.append(s('line', {x1:px(i/b), y1:Y - l, x2:px(i/b), y2:Y + l, class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(i/b), Y + 28, rel(i/b), 'etiq', 14)); }
      W_.forEach((q, i) => { const x = px(q.a/q.b), haut = D.length > 1 && i % 2; g.append(s('path', {d:`M${x},${Y - 11} l-7,-12 l14,0Z`, class:'marque'})); if(haut) g.append(s('line', {x1:x, y1:Y - 23, x2:x, y2:Y - 38, class:'vfil'}));
        g.append(tx(Math.max(18, Math.min(W + 2*X0 - 18, x)), Y - (haut ? 42 : 28), q.ent ? String(q.a/q.b) : q.b > 24 && 1000 % q.b === 0 ? decT(q.a, q.b) : frS(q.a, q.b), 'etiq fh', 13.5)); });
      sv.append(g); if(D.length === 1){ const q = W_[0], v = q.a/q.b, f = Math.floor(v + 1e-9); R = {lo, hi, b:D[0].b <= 24 ? D[0].b : b, a:D[0].b <= 24 ? D[0].a : Math.round(v*b)}; if(zoom) g.append(tx(X0 - 9, Y + 5, '…', 'vmot doux', 13), tx(X0 + W + 10, Y + 5, '…', 'vmot doux', 13)); if(large) vLong(sv, W + 2*X0, VH, px(v) - 74, px(v) + 74); api.mot((Math.abs(v - Math.round(v)) < 1e-9 ? 'pile sur ' + rel(Math.round(v)) : `entre ${rel(f)} et ${rel(f + 1)}`) + (zoom ? ' · vu de près' : '')); }
      else api.mot('le plus à droite : le plus grand'); }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'ecrit', t:'Écritures', c:'Écritures', bande:true, monte(box){ const T = h('div', {class:'vecr'}); box.append(T);
    return D => { const un = q => { const w = vQ(q), [ra, rb] = reduit(w.a, q.b), u = q.u ? ' ' + q.u : '', L = q.b === 1 ? [] : [fr(w.a, q.b)];
        if(rb === 1) L.push(`<b>${ra}${u}</b>`); else { if(rb !== q.b) L.push(fr(ra, rb)); L.push(`<b>${q.u === '€' ? decT(w.a, q.b).replace(/^(\d+,\d)$/, '$10') : decT(w.a, q.b)}${u}</b>`); }
        if(!q.u && w.a >= 0 && w.a <= 2*q.b) L.push(`<b class="lc">${pcT(w.a, q.b)}</b>`);
        let t = L.join('<i>=</i>'); if(q.de && !w.ent){ const r = q.a*q.de/q.b; t = `${fr(q.a, q.b)}<span>de ${q.de}${q.du ? ' ' + q.du : ''}</span><i>=</i><b>${String(Math.round(r*100)/100).replace('.', ',')}${q.du ? ' ' + q.du : ''}</b>`; } return t; };
      if(D.length === 1) T.innerHTML = nb(un(D[0]));
      else if(D.length === 2){ const [p, q] = D, c = p.a*q.b - q.a*p.b; T.innerHTML = nb(`${fr(p.a, p.b)}<i class="sig">${c < 0 ? '&lt;' : c > 0 ? '&gt;' : '='}</i>${fr(q.a, q.b)}<span class="vsep"></span><small>${decT(p.a, p.b)} et ${decT(q.a, q.b)}</small>`); }
      else T.innerHTML = nb(D.map(q => `${fr(q.a, q.b)}<i>=</i><b>${decT(q.a, q.b)}</b>`).join('<span class="vsep"></span>')); }; }},

  {id:'barre', t:'Tablette', c:'Tablette', monte(box, api){ const sv = vSvg(box); sv.classList.add('touche');
    return D => { sv.textContent = '';
      if(D.length === 1){ let q = D[0]; if(q.b > 20){ const [a, b] = reduit(q.a, q.b); q = Object.assign({}, q, {a, b}); } const U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.b > 20 || q.a < 0) return vRien(sv, api, q.b > 20 ? 'Trop de parts|pour une tablette.' : 'Pas de tablette|en dessous de zéro.');
        if(U > 4 && U <= BANDE){ /* de 5 à 12 tablettes : la pile est entière, on la fait glisser de haut en bas */
          const hh = 30, gp = 6, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = barre({x:6, y:8 + u*(hh + gp), w:188, h:hh, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, VW, 16 + U*hh + (U - 1)*gp, 8 + Math.max(0, ku - 1)*(hh + gp), 8 + ku*(hh + gp) + hh, true);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'tablette')}` : !r ? `${E} tablettes entières` : `${plu(E, 'tablette')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        if(U > 4){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = barre({x:64, y:7, w:66, h:26, n:1}), F = barre({x:6, y:44, w:188, h:50, n:q.b}); prendre(m.parts[0], true); F.parts.forEach((part, i) => prendre(part, i < r));
          F.touche = part => { const k = part.i + 1; api.set(E*q.b + (k === r ? k - 1 : k), q.b); }; sv.append(tx(36, 27, E + ' ×', 'vmot', 20), m.g, tx(148, 26, '+', 'vmot doux', 18), F.g);
          api.mot(r === q.b ? `${E + 1} tablettes entières` : `${plu(E, 'tablette')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        const hh = Math.min(48, (VH - 8 - (U - 1)*6)/U), y0 = (VH - U*hh - (U - 1)*6)/2;
        for(let u = 0; u < U; u++){ const F = barre({x:6, y:y0 + u*(hh + 6), w:188, h:hh, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
        api.mot(q.a ? `${plu(q.a, 'part')} sur ${q.b}` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière, pas coupée');
      } else { const m = D.length, hh = Math.min(30, (VH - 4)/m - 6); D.forEach((q, i) => { if(q.b > 24 || q.a < 0 || q.a > q.b) return; const F = barre({x:6, y:4 + i*(VH - 4)/m, w:188, h:hh, n:q.b}); F.parts.forEach((part, j) => prendre(part, j < q.a)); sv.append(F.g); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'pizza', t:'Pizza', c:'Pizza', monte(box, api){ const sv = vSvg(box); sv.classList.add('touche');
    return D => { sv.textContent = '';
      if(D.length === 1){ let q = D[0]; if(q.b > 16){ const [a, b] = reduit(q.a, q.b); q = Object.assign({}, q, {a, b}); } const U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.b > 16 || q.a < 0) return vRien(sv, api, q.b > 16 ? 'Trop de parts|pour une pizza.' : 'Pas de pizza|en dessous de zéro.');
        if(U > 3 && U <= BANDE){ /* de 4 à 12 pizzas : elles sont toutes là, on fait glisser */
          const r = 44, pas = 2*r + 10, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), rr = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = pizza({cx:10 + r + u*pas, cy:VH/2, r, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, 20 + U*pas - 10, VH, 10 + Math.max(0, ku - 1)*pas + (ku ? r : 0), 10 + ku*pas + 2*r);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'pizza')}` : !rr ? `${E} pizzas entières` : `${plu(E, 'pizza')} + ${plu(rr, 'part')} sur ${q.b}`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = pizza({cx:66, cy:VH/2, r:19, n:1}), F = pizza({cx:146, cy:VH/2, r:47, n:q.b}); prendre(m.parts[0], true); F.parts.forEach((part, i) => prendre(part, i < r));
          F.touche = part => { const k = part.i + 1; api.set(E*q.b + (k === r ? k - 1 : k), q.b); }; sv.append(tx(24, VH/2 + 7, E + ' ×', 'vmot', 20), m.g, tx(93, VH/2 + 6, '+', 'vmot doux', 18), F.g);
          api.mot(r === q.b ? `${E + 1} pizzas entières` : `${plu(E, 'pizza')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        const r = Math.min(48, VW/U/2 - 8);
        for(let u = 0; u < U; u++){ const F = pizza({cx:VW/2 + (u - (U - 1)/2)*(2*r + 10), cy:VH/2, r, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
        api.mot(q.a ? `${plu(q.a, 'part')} sur ${q.b}` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière, pas coupée');
      } else { const m = D.length, r = Math.min(46, VW/m/2 - 8); D.forEach((q, i) => { if(q.b > 16 || q.a < 0 || q.a > q.b) return; const F = pizza({cx:VW/2 + (i - (m - 1)/2)*(2*r + 12), cy:VH/2, r, n:q.b}); F.parts.forEach((part, j) => prendre(part, j < q.a)); sv.append(F.g); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'bouteille', t:'Bouteille de 1 litre', c:'Bouteille', monte(box, api){ const sv = vSvg(box), YB = 92, HB = 58; let R = null, n = 0;
    const litres = (a, b) => { const t = decT(a, b); return t.includes('…') ? frS(a, b) : t; };          // 1/3 de litre : on garde la fraction, pas « 0,333… »
    const corps = x => `M${x - 8},4 h16 v13 l13,10 v${YB - 27} a6,6 0 0 1 -6,6 h-30 a6,6 0 0 1 -6,-6 v-${YB - 27} l13,-10 Z`;
    const regle = q => { if(!R) return; let k = Math.round((q.x - R.x0)/R.pas); k = Math.max(0, Math.min(R.U - 1, k)); const f = Math.max(0, Math.min(1, (YB - q.y)/HB)), v = (R.base || 0) + k*R.b + Math.round(f*R.b); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));
    const une = (q, x, k, lab) => { const id = 'vb' + (++n), f = Math.max(0, Math.min(1, q.a/q.b - k)), g = s('g', {class:'vbout'});
      g.append(s('clipPath', {id}, s('path', {d:corps(x)}))); if(q.tout && k < q.tout) g.append(s('rect', {x:x - 22, y:YB - HB, width:44, height:HB + 8, class:'veau la', 'clip-path':`url(#${id})`}));
      g.append(s('rect', {x:x - 22, y:YB - HB*f, width:44, height:HB*f + 8, class:'veau', 'clip-path':`url(#${id})`}), s('path', {d:corps(x), class:'vverre'}));
      const pasG = q.b <= 12 ? q.b : 10; for(let i = 1; i <= pasG; i++){ const y = YB - HB*i/pasG, M = i === pasG || (pasG % 2 === 0 && i === pasG/2); g.append(s('line', {x1:x + 21, y1:y, x2:x + 21 - (M ? 11 : 6), y2:y, class:'vgrad'})); }
      if(lab) g.append(tx(x + 26, YB - HB + 4, '1 L', 'vmot g', 10.5)); return g; };
    return D => { sv.textContent = ''; R = null;
      if(D.length === 1){ const q = D[0], U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.a < 0) return vRien(sv, api, 'Pas de bouteille|en dessous de zéro.');
        if(U > 3 && U <= BANDE){ /* de 4 à 12 bouteilles : elles sont toutes là, on fait glisser */
          const pas = 60, x0 = 32, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let k = 0; k < U; k++) sv.append(une(q, x0 + k*pas, k, k === U - 1)); R = {x0, pas, U, b:q.b, a:q.a};
          vLong(sv, x0 + (U - 1)*pas + 50, VH, x0 + Math.max(0, ku - 1)*pas - 26, x0 + ku*pas + 46);
          api.mot(!q.a ? (q.tout ? `rien de pris · ${plu(U, 'bouteille')}` : 'vide') : !r ? `${E} bouteilles pleines` : `${plu(E, 'bouteille')} + ${litres(r, q.b)} L`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; }
          sv.append(tx(30, VH/2 + 8, E + ' ×', 'vmot', 20), une({a:1, b:1}, 76, 0, false), tx(112, VH/2 + 7, '+', 'vmot doux', 18), une({a:r, b:q.b}, 148, 0, true)); R = {x0:148, pas:60, U:1, b:q.b, a:q.a, base:E*q.b};
          api.mot(r === q.b ? `${E + 1} bouteilles pleines` : `${plu(E, 'bouteille')} + ${decT(r, q.b)} L`); return; }
        const pas = 60, x0 = VW/2 - (U - 1)*pas/2 - (U === 1 ? 6 : 0); for(let k = 0; k < U; k++) sv.append(une(q, x0 + k*pas, k, k === U - 1)); R = {x0, pas, U, b:q.b, a:q.a};
        const cl = q.a*100/q.b; api.mot(q.a ? `${litres(q.a, q.b)} L` + (Number.isInteger(cl) && cl < 100 ? ` · ${cl} cL` : '') : !q.tout ? 'vide' : q.tout > 1 ? `rien de pris · ${q.tout} bouteilles` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière : 1 L');
      } else { const m = D.length, pas = Math.min(66, VW/m); D.forEach((q, i) => { if(q.a < 0 || q.a > q.b) return; sv.append(une(q, VW/2 + (i - (m - 1)/2)*pas - 4, 0, false)); }); api.mot(D.map(q => frS(q.a, q.b) + ' L').join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'pieces', t:'Pièces', c:'Pièces', monte(box, api){ const sv = vSvg(box);
    const tas = (c, cx, larg, y0, hh) => { const L = enPieces(c), m = L.length; if(!m) return; const rangs = m > 5 ? 2 : 1, parR = Math.ceil(m/rangs), k = Math.min(1.25, larg/(parR*40), hh/(rangs*46));
      L.forEach((p, i) => { const r = Math.floor(i/parR), nR = r ? m - parR : parR; sv.append(piece(cx + (i % parR - (nR - 1)/2)*40*k, y0 + hh/2 + (r - (rangs - 1)/2)*44*k, p, k)); }); };
    return D => { sv.textContent = ''; const C = D.map(q => { const w = vQ(q); return w.a*100/q.b; }); if(C.some(c => !Number.isInteger(c) || c < 0 || c > 1000)) return vRien(sv, api, 'Pas de pièces|pour ce nombre.');
      const m = C.length; C.forEach((c, i) => tas(c, VW*(i + .5)/m, VW/m - 12, 0, VH)); for(let i = 1; i < m; i++) sv.append(s('line', {x1:VW*i/m, y1:8, x2:VW*i/m, y2:VH - 8, class:'vfil doux'}));
      api.mot(m === 1 ? (C[0] ? EURO(C[0]) + (C[0] < 100 ? ` · ${plu(C[0], 'centime')}` : '') : 'rien : 0 €') : C.map(c => EURO(c)).join('   ·   ')); }; },
    pas:(q, d) => [Math.round(q.a*100/q.b) + d, 100]}
];
const vueDe = id => VUES.find(v => v.id === id);

/* ce que chaque chapitre met dans sa barre (dock), ce qui s'ouvre tout seul la première fois (ouv), et jusqu'où va son tableau (niv : 1 dixièmes, 2 centièmes, 3 millièmes) */
const LIE_CH = {
  part:{dock:['pizza', 'barre', 'bouteille']}, parts:{dock:['pizza', 'barre', 'bouteille', 'droite']}, egal:{dock:['droite', 'pizza', 'bouteille']}, comparer:{dock:['droite', 'carre', 'bouteille']},
  virgule:{dock:['carre', 'tableau', 'droite', 'ecrit'], ouv:['carre', 'tableau'], niv:1}, centimes:{dock:['carre', 'tableau', 'pieces', 'ecrit'], ouv:['carre', 'tableau'], niv:2},
  milliemes:{dock:['tableau', 'droite', 'ecrit'], ouv:['tableau'], niv:3}, fois10:{dock:['tableau'], niv:3}, arrondir:{dock:['droite', 'tableau'], niv:3},
  division:{dock:['barre', 'droite', 'tableau', 'ecrit'], niv:3}, pourcent:{dock:['carre', 'ecrit', 'tableau', 'droite'], ouv:['carre'], niv:2}, quantite:{dock:['ecrit', 'barre', 'carre'], niv:2},
  addvirgule:{dock:['tableau', 'carre', 'droite'], niv:3}, addfrac:{dock:['droite', 'barre', 'ecrit'], niv:3}, multiplier:{dock:['droite', 'barre', 'ecrit'], niv:3}, diviser:{dock:['droite', 'barre'], niv:3},
  proportion:{dock:['ecrit'], niv:3}, relatifs:{dock:['droite'], niv:3}, puissances:{dock:['tableau'], niv:3}, brevet:{dock:['ecrit', 'droite', 'carre', 'tableau'], niv:3}, vie:{dock:['ecrit', 'carre', 'droite', 'bouteille', 'pieces'], niv:3}
};
if(!save.lie || typeof save.lie !== 'object') save.lie = {}; if(!save.lie.c || typeof save.lie.c !== 'object') save.lie.c = {};

const sceneEl = $('scene'), lieEl = $('lie'), cadreEl = $('cadre');
/* quand les vues n'ont plus la place (les outils sont ouverts sur un téléphone) : une pastille le dit, et les ramène */
const lieCache = h('button', {id:'lieCache', type:'button'}); lieCache.hidden = true; cadreEl.append(lieCache);
lieCache.onclick = () => { if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; lie.maj(); } };
const lie = {D:[], L:[], recoit:null, libre:null, pari:false, moi:false, reduit:false, sig:'', crop:null, cartes:{}, t:0, chap:null, sait:{}, grand:null,
  /* cette vue sait-elle dessiner ces nombres ? On l'essaie à blanc, une fois par nombre. */
  peut(id, D){ const k = id + '|' + JSON.stringify(D.map(q => [q.a, q.b, q.tout || 0])) + '|' + ((lie.conf() || {}).niv || 3); if(k in lie.sait) return lie.sait[k];
    const a = {set(){}, redessine(){}, niv:() => (lie.conf() || {niv:3}).niv, mot(){}, rien:false}; try { vueDe(id).monte(h('div'), a)(D); } catch(e){ a.rien = true; } if(Object.keys(lie.sait).length > 300) lie.sait = {}; return lie.sait[k] = !a.rien; },
  aide(){ const C = CH[ici.ci]; return ici.ecran === 'play' && !!C && ici.i < C.scenes.length ? C : null; },
  conf(){ const C = lie.aide(); if(!C || lie.moi) return null; const d = LIE_CH[C.id] || {dock:[]}, m = save.lie.c[C.id] || {}, ok = L => Array.isArray(L) ? L.filter((x, i) => vueDe(x) && L.indexOf(x) === i) : null;
    const dock = ok(m.dock) || d.dock.slice(); return {id:C.id, dock, ouv:(ok(m.ouv) || (d.ouv || []).slice()).filter(x => dock.includes(x)), niv:d.niv || 3, perso:!!(m.dock || m.ouv)}; },
  ecris(c){ save.lie.c[c.id] = {dock:c.dock, ouv:c.ouv}; garde(); },
  max(){ const H = $('fenLecon').clientHeight; return lieEl.classList.contains('cote') ? Math.max(1, Math.min(3, Math.floor((H - 190)/160))) : H < 600 ? 1 : cadreEl.clientWidth >= 560 ? 3 : 2; },
  /* la leçon n'a plus qu'un petit bout d'écran (les outils sont ouverts sur un téléphone) : les vues attendent, les outils suivent quand même */
  etroit(){ const e = $('fenLecon').clientHeight < 440 && getComputedStyle(cadreEl).flexDirection !== 'row'; if(!e && !lie.plie) lie.force = false; return (e || lie.plie) && !lie.force; },
  /* lire le dessin de la leçon : les éléments qui publient (classe pubq), puis les tablettes et pizzas posées seules */
  lis(){ const L = []; let recoit = sceneEl.__r || null, nr = recoit ? 1 : 0; const gr = {};
    sceneEl.querySelectorAll('.pubq').forEach(g => { if(typeof g.__q !== 'function') return; const q = g.__q(); if(!q) return; (Array.isArray(q) ? q : [q]).forEach(x => L.push(Object.assign({}, x))); if(g.__r){ recoit = g.__r; nr++; } });
    sceneEl.querySelectorAll('.forme').forEach(g => { if(g.closest('.pubq')) return; const P = g.querySelectorAll('.part'), b = P.length; if(!b) return; let a = 0; P.forEach(x => { if(x.classList.contains('pris')) a++; });
      const k = g.dataset.q; if(k){ const G = gr[k] || (gr[k] = {a:0, b, tout:0}); if(G.b === b){ G.a += a; G.tout++; if(!L.includes(G)) L.push(G); } } else L.push({a, b, tout:1}); });
    const u = sceneEl.dataset.u; if(u) L.forEach(q => { if(!q.u) q.u = u; });
    const bon = L.length && L.length <= 3 && L.every(q => Number.isInteger(q.a) && Number.isInteger(q.b) && q.b > 0); return {L:bon ? L : [], recoit:bon && L.length === 1 && nr === 1 ? recoit : null}; },
  page(){ lie.fermeGrand(true); lie.plie = false; lie.pari = false; lie.moi = false; lie.reduit = false; lie.crop = null; lie.sig = ''; if(!save.lie.off) lie.libre = null; sceneEl.__r = null; delete sceneEl.dataset.u; lie.sale(); },
  sale(){ if(lie.t) return; lie.t = setTimeout(() => { lie.t = 0; lie.maj(); }, 20); },
  /* une vue (ou un outil) propose une nouvelle quantité */
  regle(a, b){ if(lie.voile()) return; const src = lie.D.length === 1 ? lie.D[0] : null; if(!Number.isFinite(a) || !Number.isFinite(b) || b <= 0) return;
    a = Math.round(a); if(src && b !== src.b && (a*src.b) % b === 0){ a = a*src.b/b; b = src.b; } else if(b === 1000 || b === 100){ while(b > 10 && a % 10 === 0){ a /= 10; b /= 10; } }
    const tout = src && src.tout ? src.tout : 0, haut = Math.max(4, tout, ...lie.D.map(q => Math.floor(Math.abs(q.a)/q.b) + 2)); if(a < (lie.negatif() ? -10*b : 0) || a > haut*b) return;
    if(!save.lie.off && !lie.libre && lie.recoit && lie.recoit(a, b)){ lie.sale(); return; }
    if(src && !lie.libre && a === src.a && b === src.b) return;
    lie.libre = {a, b, u:src ? src.u : undefined, tout:tout ? Math.max(tout, Math.ceil(a/b)) : 0}; lie.maj(); },
  negatif(){ const C = lie.aide(); return !!C && C.id === 'relatifs'; },
  voile(){ return lie.pari || lie.moi || (!lie.libre && !save.lie.off && lie.L.some(q => q.secret)); },
  /* quand des vues sont ouvertes sous le dessin : on enlève les bandes vides du dessin pour leur faire de la place (le cadre ne fait que grandir pendant une page) */
  recadre(){ const dessous = !lieCache.hidden || (!lieEl.hidden && !lieEl.classList.contains('cote') && lieEl.classList.contains('ouvert'));
    if(!dessous){ if(lie.crop){ lie.crop = null; sceneEl.setAttribute('viewBox', '0 0 340 300'); } return false; }
    try { const b = sceneEl.getBBox(); if(b.height > 0){ let y0 = Math.max(0, Math.floor(b.y - 12)), y1 = Math.min(300, Math.ceil(b.y + b.height + 12));
        if(lie.crop){ y0 = Math.min(y0, lie.crop[0]); y1 = Math.max(y1, lie.crop[1]); } if(y1 - y0 < 110){ const m = (110 - (y1 - y0))/2; y0 = Math.max(0, Math.floor(y0 - m)); y1 = Math.min(300, y0 + 110); }
        lie.crop = [y0, y1]; sceneEl.setAttribute('viewBox', `0 ${y0} 340 ${y1 - y0}`); } } catch(e){}
    return true; },
  /* si la page déborde : les vues se tassent (plus petites, sans leur nom) */
  tasse(){ cadreEl.classList.remove('serre', 'juste', 'grand'); $('ans').classList.remove('court'); sceneEl.style.maxHeight = ''; if(!lie.recadre()) return false; const M = $('milieu'); if(M.scrollHeight > M.clientHeight + 6) cadreEl.classList.add('serre'); return true; },
  maj(){ if(lie.plie && !lie.force && !$('note').textContent) lie.plie = false;          // l'explication est partie : les vues repliées reviennent
    const c = lie.conf(), et = !!c && lie.etroit(); lieEl.hidden = !c || et; lieCache.hidden = !et; if(!c || et) lie.fermeGrand(true); if(!c){ lie.tasse(); lie.fin && lie.fin(); lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); return; }
    if(et){ const n = c.ouv.length, t = n > 1 ? n + ' vues cachées' : n ? '1 vue cachée' : 'Vues'; if(lieCache.dataset.t !== t){ lieCache.dataset.t = t; lieCache.textContent = ''; lieCache.append(ico(c.dock[0] || 'carre'), t, h('b', null, n ? 'Voir' : 'Ouvrir')); }
      lieCache.setAttribute('aria-label', (lie.plie ? 'Les vues sont repliées : le dessin et l’explication passent avant. ' : n ? 'Les vues sont cachées : les outils prennent la place. ' : '') + 'Toucher pour voir les vues.'); }
    lieEl.classList.toggle('cote', getComputedStyle(cadreEl).flexDirection === 'row');
    const X = lie.lis(), sg = JSON.stringify(X.L.map(q => [q.a, q.b, q.u, q.de, q.tout]));
    if(sg !== lie.sig){ lie.sig = sg; if(!save.lie.off) lie.libre = null; }
    lie.L = X.L; lie.recoit = X.recoit;
    if(save.lie.off && !lie.libre) lie.libre = X.L.length === 1 ? Object.assign({}, X.L[0], {secret:false}) : {a:0, b:1, tout:1};
    lie.D = lie.libre ? [lie.libre] : X.L.length ? X.L : [{a:0, b:1, tout:1}];
    if(et){ lie.tasse(); lie.fin && lie.fin(); lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); return; }
    /* une vue de plus selon l'unité de la page : la bouteille pour les litres, les pièces pour les euros */
    const u = lie.D[0].u, extra = u === 'L' ? 'bouteille' : u === '€' ? 'pieces' : null, dock = c.dock.slice(); if(extra && !dock.includes(extra)) dock.push(extra);
    let ouv = c.ouv.filter(x => dock.includes(x)); const mx = lie.max(); if(ouv.length > mx) ouv = ouv.slice(ouv.length - mx);
    const cote = lieEl.classList.contains('cote'), tous = ouv; if(lie.reduit && !cote && ouv.length > 1) ouv = ouv.slice(-1);
    lieEl.classList.toggle('ouvert', ouv.length > 0); lieEl.classList.toggle('voile', lie.voile());
    lie.dock(c, dock, ouv, tous); lie.vues(c, ouv); lie.mot(c, X, ouv); if(lie.dbl) lie.dbl(); lie.tasse();
    /* la page déborde encore, même serrée : une seule vue à la fois (les autres attendent dans la barre). Le dessin de la leçon et la question passent avant. */
    const M = $('milieu'), trop = () => M.scrollHeight - M.clientHeight;
    if(!lie.reduit && !cote && ouv.length > 1 && !lie.voile() && trop() > 6){ lie.reduit = true; lie.maj(); return; }
    /* une seule vue et ça déborde toujours (petit écran + feuille d'outils) : la réponse déjà donnée s'efface, le dessin rétrécit un peu, et l'explication reste lisible */
    if(!cote && !lie.voile() && ouv.length === 1 && trop() > 6){ cadreEl.classList.add('juste'); $('ans').classList.add('court'); const d = trop(); if(d > 6){ const hs = sceneEl.getBoundingClientRect().height; sceneEl.style.maxHeight = Math.round(Math.max(hs*.7, hs - d)) + 'px'; } }
    lie.grandit(ouv, cote);
    Object.keys(lie.cartes).forEach(id => vCale(lie.cartes[id].corps)); lie.majGrand();
    /* en tout dernier : si ça dépasse encore, la réponse déjà donnée s'efface, puis le dessin de la leçon rétrécit juste ce qu'il faut */
    if(lie.fin) lie.fin();
    /* le dessin de la leçon passe avant les vues : si l'explication l'a trop rétréci (moins de 150 px, et moins de 60 % de sa taille), les vues se replient dans la pastille. Un toucher les rouvre. */
    if(!cote && ouv.length && !lie.voile() && !lie.plie && !lie.force && $('note').textContent){ const r = sceneEl.getBoundingClientRect(), vb = sceneEl.viewBox.baseVal, nat = vb.width ? r.width*vb.height/vb.width : 0;
      if(r.height > 0 && r.height < Math.min(150, nat*.6)){ lie.plie = true; lie.maj(); return; } }
    if(!lie.voile() && $('note').textContent && trop() > 0) $('note').scrollIntoView({block:'nearest'});
    lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); },
  /* il reste de la place : les vues grandissent. Elles reprennent leur taille dès que la page déborde. */
  grandit(ouv, cote){ if(!ouv.length || lie.voile() || cadreEl.classList.contains('serre')) return; const P = $('play'), M = $('milieu'), C = cadreEl.classList;
    if(cote){ if(ouv.length > 2 || cadreEl.clientWidth < 760) return; const av = P.scrollHeight - P.clientHeight; C.add('grand'); if(P.scrollHeight - P.clientHeight > Math.max(2, av)) C.remove('grand'); return; }
    const libre = () => { const K = [...M.children].filter(x => x.offsetHeight); return K.length ? M.clientHeight - (K[K.length - 1].getBoundingClientRect().bottom - K[0].getBoundingClientRect().top) : 0; };
    if(libre() < 64) return; C.add('grand'); if(M.scrollHeight - M.clientHeight > 2 || libre() < 10) C.remove('grand'); },
  /* une vue en grand : la même vue, la même quantité, plus de place pour le doigt */
  ouvreGrand(id){ lie.fermeGrand(true); const V = vueDe(id); if(!V || !lie.conf() || lie.voile()) return;
    const corps = h('div', {class:'vcorps gcorps'}), cap = h('span', {class:'vcap', 'aria-live':'polite'}), x = h('button', {class:'gx', type:'button', 'aria-label':'Fermer la vue en grand'}, ico('croix'), 'Fermer');
    const api = {set:(a, b) => lie.regle(a, b), redessine:() => G.maj(lie.D), niv:() => (lie.conf() || {niv:3}).niv, mot:t => { typoLegende(cap, nbT(t)); }};
    const brut = V.monte(corps, api), G = lie.grand = {id, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; api.rien = false; brut(D); vApres(corps); }};
    if(V.pas){ const bt = (d, k) => { const b = h('button', {class:'vpas ' + (d < 0 ? 'm' : 'p'), 'aria-label':(d < 0 ? 'Un de moins' : 'Un de plus') + ' : ' + V.t}, ico(k)); b.onclick = () => { if(lie.D.length !== 1) return; const r = V.pas(lie.D[0], d, corps, api); if(r) lie.regle(r[0], r[1]); }; tient(b); return b; }; G.moins = bt(-1, 'moins'); G.plus = bt(1, 'plus'); }
    const el = G.el = h('div', {id:'vGrand', role:'dialog', 'aria-modal':'true', 'aria-label':V.t + ', en grand'}, h('div', {class:'gcarte'}, h('div', {class:'gtete'}, ico(id), h('b', null, V.t), aideBouton(), x), corps, h('div', {class:'vpied'}, G.moins || '', cap, G.plus || '')));
    el.addEventListener('pointerdown', e => { if(e.target === el) lie.fermeGrand(); }); x.onclick = () => lie.fermeGrand();
    $('play').append(el); lie.majGrand(); if(lie.grand) x.focus(); },
  fermeGrand(muet){ const G = lie.grand; if(!G) return; lie.grand = null; G.el.remove(); if(muet) return; const b = document.querySelector(`.vue[data-vue="${G.id}"] .vzoom`); if(b) b.focus(); },
  majGrand(){ const G = lie.grand; if(!G) return; if(!lie.conf() || lie.voile()){ lie.fermeGrand(true); return; } G.maj(lie.D); if(G.api.rien){ lie.fermeGrand(true); return; }
    if(G.moins) G.moins.disabled = G.plus.disabled = lie.D.length !== 1; },
  suiveurs:[],
  mot(c, X, ouv){ const M = $('lieMot'); M.textContent = ''; M.classList.remove('calme'); if(!ouv.length){ M.hidden = true; return; } M.hidden = false; let t;
    if(lie.pari) t = 'Parie d’abord. Les vues répondent après.';
    else if(lie.voile()) t = 'Valide d’abord. Les vues répondent après.';
    else if(save.lie.off) t = 'Lien coupé : les vues bougent sans la leçon.';
    else if(lie.libre && !X.L.length) t = 'Ici, les vues sont libres. Tu explores.';
    else if(lie.libre){ const r = h('button', {class:'vretour'}, ico('retour'), 'Leçon'); r.setAttribute('aria-label', 'Revenir au nombre de la leçon'); r.onclick = () => { lie.libre = null; lie.maj(); }; M.append(h('span', null, 'À toi : tu explores.'), r); return; }
    else if(!X.L.length) t = 'Ici, les vues sont libres. Touche-les pour essayer.';
    else if(X.L.length === 1 && X.L[0].tout && !X.L[0].a) t = X.L[0].tout > 1 ? `Rien n’est pris : tu vois les ${X.L[0].tout} unités.` : 'Rien n’est pris : tu vois l’unité entière.';
    else { t = X.L.length > 1 ? 'Les mêmes nombres, vus autrement.' : lie.recoit ? 'La même quantité. Touche : tout bouge ensemble.' : 'La même quantité, vue autrement.'; M.classList.add('calme'); }
    M.append(h('span', {html:typoT(t)})); },
  dock(c, dock, ouv, tous){ tous = tous || ouv; const K = $('lieDock'), non = lie.voile() ? [] : dock.filter(id => !lie.peut(id, lie.D)), seules = !save.lie.off && !lie.voile() && !lie.L.length, cle = dock.join() + '|' + ouv.join() + '|' + tous.join() + '|' + non.join() + '|' + !!save.lie.off + '|' + seules; if(K.dataset.cle === cle) return; K.dataset.cle = cle; K.textContent = '';
    dock.forEach(id => { const V = vueDe(id), on = ouv.includes(id), att = !on && tous.includes(id), b = h('button', {class:'dv' + (att ? ' att' : '') + (non.includes(id) ? ' nepeut' : ''), 'aria-pressed':String(on), 'aria-label':(on ? 'Réduire la vue ' : att ? 'Montrer la vue ' : 'Ouvrir la vue ') + V.t + (non.includes(id) ? ' (ne peut pas montrer ce nombre)' : ''), title:V.t}, ico(id), h('span', null, V.c)); b.dataset.vue = id;
      b.onclick = () => { const k = lie.conf(); if(!k) return; let o = k.ouv.filter(x => x !== id); if(!on){ o.push(id); const mx = lie.max(); if(o.length > mx) o = o.slice(o.length - mx); } k.ouv = o; if(!k.dock.includes(id)) k.dock.push(id); lie.ecris(k); lie.maj(); }; K.append(b); });
    const pl = h('button', {class:'dv outil', id:'liePlus', 'aria-label':'Choisir les vues de ce chapitre', title:'Choisir les vues'}, ico('plus'), h('span', null, 'Vues')); pl.onclick = () => lie.choix(); K.append(h('span', {class:'dsep'}), pl);
    const li = h('button', {class:'dv outil' + (seules ? ' seules' : ''), id:'lieLien', 'aria-pressed':String(!save.lie.off && !seules), 'aria-label':seules ? 'Sur cette page, la leçon ne donne pas de nombre à suivre : les vues sont libres' : save.lie.off ? 'Relier les vues à la leçon' : 'Couper le lien avec la leçon', title:seules ? 'Rien à suivre sur cette page' : save.lie.off ? 'Lien coupé' : 'Lié à la leçon'}, ico(save.lie.off || seules ? 'delie' : 'lien'), h('span', null, seules ? 'Libre' : save.lie.off ? 'Coupé' : 'Lié'));
    li.onclick = () => { save.lie.off = !save.lie.off; lie.libre = null; garde(); lie.maj(); }; K.append(li); },
  vues(c, ouv){ const B = $('lieVues'); Object.keys(lie.cartes).forEach(id => { if(!ouv.includes(id)){ lie.cartes[id].el.remove(); delete lie.cartes[id]; } });
    ouv.forEach(id => { let K = lie.cartes[id]; const V = vueDe(id);
      if(!K){ const corps = h('div', {class:'vcorps'}), cap = h('span', {class:'vcap', 'aria-live':'polite'}), el = h('div', {class:'vue' + (V.bande ? ' bande' : ''), 'data-vue':id}), api = {set:(a, b) => lie.regle(a, b), redessine:() => K.maj(lie.D), niv:() => (lie.conf() || {niv:3}).niv, mot:t => { typoLegende(cap, nbT(t)); }};
        const brut = V.monte(corps, api); K = lie.cartes[id] = {el, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; brut(D); vApres(corps); }};
        if(!V.bande){ K.zoom = h('button', {class:'vzoom', type:'button', 'aria-label':'Voir en grand : ' + V.t, title:'En grand'}, ico('grand')); K.zoom.onclick = () => lie.ouvreGrand(id); }
        if(V.pas){ const bt = (d, k) => { const b = h('button', {class:'vpas ' + (d < 0 ? 'm' : 'p'), 'aria-label':(d < 0 ? 'Un de moins' : 'Un de plus') + ' : ' + V.t}, ico(k)); b.onclick = () => { if(lie.D.length !== 1) return; const r = V.pas(lie.D[0], d, corps, api); if(r) lie.regle(r[0], r[1]); }; tient(b); return b; }; K.moins = bt(-1, 'moins'); K.plus = bt(1, 'plus'); }
        if(V.bande) el.append(K.moins ? h('div', {class:'vrang'}, K.moins, corps, K.plus) : corps); else el.append(h('small', {class:'vnom'}, h('span', {html:typoColle(typoEsc(V.t))})), corps, h('div', {class:'vpied'}, K.moins || '', cap, K.plus || ''));
        el.append(h('div', {class:'vvoile', 'aria-hidden':'true'}, '?')); if(K.zoom) el.append(K.zoom); }
      K.el.classList.toggle('seule', !V.bande && !lieEl.classList.contains('cote') && ouv.filter(x => !vueDe(x).bande).length === 1);
      B.append(K.el); K.api.rien = false; K.maj(lie.D); const seul = lie.D.length === 1 && !lie.voile(); if(K.moins){ K.moins.disabled = K.plus.disabled = !seul || K.api.rien; } if(K.zoom) K.zoom.hidden = lie.voile() || !!K.api.rien;
      /* la vue ne sait pas dessiner ce nombre : elle le dit, et propose une vue qui sait */
      K.el.querySelectorAll('.vautre,.vrien').forEach(x => x.remove()); K.el.classList.toggle('rien', !!K.api.rien); if(K.api.rien) K.el.append(h('p', {class:'vrien'}, K.api.rienT || 'Ce nombre ne se dessine pas ici.'));
      if(K.api.rien && !lie.voile()){ const autre = ['droite', 'tableau', 'ecrit', 'carre', 'barre', 'pizza'].find(x => x !== id && !ouv.includes(x) && lie.peut(x, lie.D));
        if(autre){ const b = h('button', {class:'vautre'}, ico(autre), 'Voir avec : ' + vueDe(autre).c); b.onclick = () => { const k = lie.conf(); if(!k) return; k.ouv = k.ouv.map(x => x === id ? autre : x); if(!k.dock.includes(autre)) k.dock.push(autre); lie.ecris(k); lie.maj(); }; K.el.append(b); } } }); },
  /* choisir les vues de ce chapitre */
  choix(){ const vieux = $('lieChoix'); if(vieux){ vieux.remove(); return; } const c = lie.conf(); if(!c) return;
    const P = h('div', {id:'lieChoix', role:'dialog', 'aria-label':'Les vues de ce chapitre'}), ferme = () => { P.remove(); removeEventListener('pointerdown', dehors, true); const b = $('liePlus'); if(b) b.focus(); }, dehors = e => { if(!P.contains(e.target) && !e.target.closest('#liePlus')) ferme(); };
    P.append(h('b', null, 'Les vues de ce chapitre'));
    VUES.forEach(V => { const on = c.dock.includes(V.id), b = h('button', {class:'tout', 'aria-pressed':String(on)}, h('span', {class:'coche', 'aria-hidden':'true'}, on ? '✓' : ''), ico(V.id), h('span', {class:'tnom'}, h('b', null, V.t)));
      b.onclick = () => { const k = lie.conf(); if(k.dock.includes(V.id)){ k.dock = k.dock.filter(x => x !== V.id); k.ouv = k.ouv.filter(x => x !== V.id); } else { k.dock.push(V.id); k.ouv.push(V.id); const mx = lie.max(); if(k.ouv.length > mx) k.ouv = k.ouv.slice(k.ouv.length - mx); } lie.ecris(k); lie.maj(); P.remove(); removeEventListener('pointerdown', dehors, true); lie.choix(); }; P.append(b); });
    const pied = h('div', {class:'cpied'}), def = h('button', {class:'calme'}, 'Choix d’origine'), ok = h('button', {class:'agir'}, 'Fermer'); def.disabled = !c.perso;
    def.onclick = () => { delete save.lie.c[c.id]; garde(); lie.maj(); P.remove(); removeEventListener('pointerdown', dehors, true); lie.choix(); }; ok.onclick = ferme; pied.append(def, ok); P.append(pied);
    $('play').append(P); addEventListener('pointerdown', dehors, true); ok.focus(); }
};
new MutationObserver(() => lie.sale()).observe(sceneEl, {childList:true, subtree:true, attributes:true, attributeFilter:['class', 'transform', 'width', 'height', 'data-q', 'data-u']});
addEventListener('resize', () => lie.sale());
new MutationObserver(() => lie.sale()).observe($('note'), {childList:true, characterData:true, subtree:true});
addEventListener('keydown', e => { if(e.key !== 'Escape') return; if(lie.grand){ lie.fermeGrand(); e.stopPropagation(); } else if($('lieChoix')) $('lieChoix').remove(); });
if(TEST) window.__P.lie = lie;
