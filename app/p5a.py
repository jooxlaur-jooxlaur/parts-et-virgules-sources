#!/usr/bin/env python3
# patch 5a : vues.js — les vues glissent, grandissent, s'ouvrent en grand
import io
P = '/tmp/claude-0/s/735456945946/scratchpad/app/vues.js'
t = io.open(P, encoding='utf-8').read()
n = 0
def rep(a, b, k=1):
    global t, n
    assert t.count(a) == k, (t.count(a), a[:90])
    t = t.replace(a, b); n += 1

# 1. le svg vit dans un rouleau
rep("const vSvg = box => { const sv = s('svg', {viewBox:`0 0 ${VW} ${VH}`, role:'img'}); box.append(sv); return sv; };",
    "const vSvg = box => { const sv = s('svg', {viewBox:`0 0 ${VW} ${VH}`, role:'img'}); box.append(h('div', {class:'vroul'}, sv)); return sv; };")

# 2. les outils du glissé
rep("const frS = (a, b) =>", r"""/* ── Une vue qui déborde devient une bande : on la fait glisser (au doigt, à la souris, aux flèches) pour voir le reste. ──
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
const frS = (a, b) =>""")

# 3. carré : toucher court en bande
rep("""    sv.classList.add('peint'); sv.onpointerdown = ev => { const i = ou(ev); if(i < 0) return; bas = true; try { sv.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); pose(i, true); };
    sv.onpointermove = ev => { if(bas) pose(ou(ev), false); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; };""",
"""    sv.classList.add('peint'); sv.onpointerdown = ev => { const i = ou(ev); if(i < 0) return; bas = true; try { sv.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); pose(i, true); };
    sv.onpointermove = ev => { if(bas) pose(ou(ev), false); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; vTape(sv, ev => pose(ou(ev), true));""")
rep("""        if(U > 3){ /* plus de 3 carrés : les carrés pleins sont repliés (« 7 × »), le morceau est dessiné en grand, et il se règle */""",
"""        if(U > 3 && U <= BANDE){ /* de 4 à 12 carrés : ils sont tous là, en bande. On fait glisser pour voir le reste. */
          const c = 84, gap = 8, x0 = 10, y = (VH - c)/2, k1 = Math.min(U - 1, Math.max(0, Math.ceil(n/100 - 1e-9) - 1)), E = Math.floor(n/100 + 1e-9), r = n - E*100;
          for(let k = 0; k < U; k++) sv.append(un(q, x0 + k*(c + gap), y, c, k, col)); G = {U, c, gap, x0, y, col, n:w.ent ? -1 : Math.round(n)};
          vLong(sv, 2*x0 + U*c + (U - 1)*gap, VH, x0 + Math.max(0, k1 - 1)*(c + gap) + (k1 ? c*.45 : 0), x0 + k1*(c + gap) + c);
          api.mot(w.ent ? U + ' carrés entiers' : r < 1e-9 ? `${E} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }
        if(U > 3){ /* plus de 12 carrés : les carrés pleins sont repliés (« 37 × »), le morceau est dessiné en grand, et il se règle */""")

# 4. droite : la ligne s'allonge, on la fait glisser
rep("""monte(box, api){ const sv = vSvg(box), X0 = 16, W = 168, Y = 62; let R = null;
    tireOutil(sv, q => { if(!R) return; const v = Math.max(R.lo*R.b, Math.min(R.hi*R.b, Math.round((q.x - X0)/W*(R.hi - R.lo)*R.b) + R.lo*R.b)); if(v !== R.a) api.set(v, R.b); });
    return D => { sv.textContent = ''; R = null;""",
"""monte(box, api){ const sv = vSvg(box), X0 = 16, Y = 62; let W = 168, R = null;
    const regle = q => { if(!R) return; const v = Math.max(R.lo*R.b, Math.min(R.hi*R.b, Math.round((q.x - X0)/W*(R.hi - R.lo)*R.b) + R.lo*R.b)); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));
    return D => { sv.textContent = ''; R = null; W = 168;""")
rep("""      const zoom = D.length === 1 && vals[0] > 1 && (hi - lo > 10 || (hi - lo)*b > 40); if(zoom){ lo = Math.floor(vals[0] - 1e-9); hi = lo + 1; } else if(hi - lo > 10) return vRien(sv, api, 'Ces nombres sont trop|loin l’un de l’autre.');""",
"""      /* la ligne est trop longue pour la carte : elle s'allonge quand même (jusqu'à 20 unités), et on la fait glisser */
      const large = D.length === 1 && hi - lo >= 2 && hi - lo <= 20 && (hi - lo > 10 || (hi - lo)*b > 40); if(large) W = (hi - lo)*(b > 12 ? 150 : 110);
      const zoom = !large && D.length === 1 && vals[0] > 1 && (hi - lo > 10 || (hi - lo)*b > 40); if(zoom){ lo = Math.floor(vals[0] - 1e-9); hi = lo + 1; } else if(!large && hi - lo > 10) return vRien(sv, api, 'Ces nombres sont trop|loin l’un de l’autre.');""")
rep("const fin = (hi - lo)*b <= 60; for(let i = lo*b;", "const fin = large || (hi - lo)*b <= 60; for(let i = lo*b;")
rep("g.append(tx(Math.max(18, Math.min(VW - 18, x)), Y - (haut ? 42 : 28),", "g.append(tx(Math.max(18, Math.min(W + 2*X0 - 18, x)), Y - (haut ? 42 : 28),")
rep("""api.mot((Math.abs(v - Math.round(v)) < 1e-9 ? 'pile sur ' + rel(Math.round(v)) : `entre ${rel(f)} et ${rel(f + 1)}`) + (zoom ? ' · vu de près' : '')); }""",
    """if(large) vLong(sv, W + 2*X0, VH, px(v) - 74, px(v) + 74); api.mot((Math.abs(v - Math.round(v)) < 1e-9 ? 'pile sur ' + rel(Math.round(v)) : `entre ${rel(f)} et ${rel(f + 1)}`) + (zoom ? ' · vu de près' : '')); }""")

# 5. tablette : la pile s'allonge vers le bas
rep("""        if(U > 4){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = barre(""",
"""        if(U > 4 && U <= BANDE){ /* de 5 à 12 tablettes : la pile est entière, on la fait glisser de haut en bas */
          const hh = 30, gp = 6, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = barre({x:6, y:8 + u*(hh + gp), w:188, h:hh, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, VW, 16 + U*hh + (U - 1)*gp, 8 + Math.max(0, ku - 1)*(hh + gp), 8 + ku*(hh + gp) + hh, true);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'tablette')}` : !r ? `${E} tablettes entières` : `${plu(E, 'tablette')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        if(U > 4){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = barre(""")

# 6. pizza : la rangée s'allonge
rep("""        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = pizza(""",
"""        if(U > 3 && U <= BANDE){ /* de 4 à 12 pizzas : elles sont toutes là, on fait glisser */
          const r = 44, pas = 2*r + 10, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), rr = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = pizza({cx:10 + r + u*pas, cy:VH/2, r, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, 20 + U*pas - 10, VH, 10 + Math.max(0, ku - 1)*pas + (ku ? r : 0), 10 + ku*pas + 2*r);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'pizza')}` : !rr ? `${E} pizzas entières` : `${plu(E, 'pizza')} + ${plu(rr, 'part')} sur ${q.b}`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = pizza(""")

# 7. bouteille : la rangée s'allonge
rep("""    tireOutil(sv, q => { if(!R) return; let k = Math.round((q.x - R.x0)/R.pas); k = Math.max(0, Math.min(R.U - 1, k)); const f = Math.max(0, Math.min(1, (YB - q.y)/HB)), v = (R.base || 0) + k*R.b + Math.round(f*R.b); if(v !== R.a) api.set(v, R.b); });""",
"""    const regle = q => { if(!R) return; let k = Math.round((q.x - R.x0)/R.pas); k = Math.max(0, Math.min(R.U - 1, k)); const f = Math.max(0, Math.min(1, (YB - q.y)/HB)), v = (R.base || 0) + k*R.b + Math.round(f*R.b); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));""")
rep("""        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; }
          sv.append(tx(30, VH/2 + 8, E + ' ×', 'vmot', 20), une(""",
"""        if(U > 3 && U <= BANDE){ /* de 4 à 12 bouteilles : elles sont toutes là, on fait glisser */
          const pas = 60, x0 = 32, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let k = 0; k < U; k++) sv.append(une(q, x0 + k*pas, k, k === U - 1)); R = {x0, pas, U, b:q.b, a:q.a};
          vLong(sv, x0 + (U - 1)*pas + 50, VH, x0 + Math.max(0, ku - 1)*pas - 26, x0 + ku*pas + 46);
          api.mot(!q.a ? 'vide' : !r ? `${E} bouteilles pleines` : `${plu(E, 'bouteille')} + ${decT(r, q.b)} L`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; }
          sv.append(tx(30, VH/2 + 8, E + ' ×', 'vmot', 20), une(""")

# 8. lie : état, page, tasse, maj
rep("const lie = {D:[], L:[], recoit:null, libre:null, pari:false, moi:false, reduit:false, sig:'', crop:null, cartes:{}, t:0, chap:null, sait:{},",
    "const lie = {D:[], L:[], recoit:null, libre:null, pari:false, moi:false, reduit:false, sig:'', crop:null, cartes:{}, t:0, chap:null, sait:{}, grand:null,")
rep("page(){ lie.pari = false; lie.moi = false; lie.reduit = false;", "page(){ lie.fermeGrand(true); lie.pari = false; lie.moi = false; lie.reduit = false;")
rep("tasse(){ cadreEl.classList.remove('serre', 'juste');", "tasse(){ cadreEl.classList.remove('serre', 'juste', 'grand');")
rep("lieEl.hidden = !c || et; lieCache.hidden = !et; if(!c){ lie.tasse();", "lieEl.hidden = !c || et; lieCache.hidden = !et; if(!c || et) lie.fermeGrand(true); if(!c){ lie.tasse();")
rep("""    if(!lie.voile() && $('note').textContent && trop() > 0) $('note').scrollIntoView({block:'nearest'});
    lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); },""",
"""    lie.grandit(ouv, cote);
    Object.keys(lie.cartes).forEach(id => vCale(lie.cartes[id].corps)); lie.majGrand();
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
    const api = {set:(a, b) => lie.regle(a, b), redessine:() => G.maj(lie.D), niv:() => (lie.conf() || {niv:3}).niv, mot:t => { cap.textContent = nbT(t); }};
    const brut = V.monte(corps, api), G = lie.grand = {id, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; api.rien = false; brut(D); vApres(corps); }};
    if(V.pas){ const bt = (d, k) => { const b = h('button', {class:'vpas ' + (d < 0 ? 'm' : 'p'), 'aria-label':(d < 0 ? 'Un de moins' : 'Un de plus') + ' : ' + V.t}, ico(k)); b.onclick = () => { if(lie.D.length !== 1) return; const r = V.pas(lie.D[0], d, corps, api); if(r) lie.regle(r[0], r[1]); }; tient(b); return b; }; G.moins = bt(-1, 'moins'); G.plus = bt(1, 'plus'); }
    const el = G.el = h('div', {id:'vGrand', role:'dialog', 'aria-modal':'true', 'aria-label':V.t + ', en grand'}, h('div', {class:'gcarte'}, h('div', {class:'gtete'}, ico(id), h('b', null, V.t), x), corps, h('div', {class:'vpied'}, G.moins || '', cap, G.plus || '')));
    el.addEventListener('pointerdown', e => { if(e.target === el) lie.fermeGrand(); }); x.onclick = () => lie.fermeGrand();
    $('play').append(el); lie.majGrand(); if(lie.grand) x.focus(); },
  fermeGrand(muet){ const G = lie.grand; if(!G) return; lie.grand = null; G.el.remove(); if(muet) return; const b = document.querySelector(`.vue[data-vue="${G.id}"] .vzoom`); if(b) b.focus(); },
  majGrand(){ const G = lie.grand; if(!G) return; if(!lie.conf() || lie.voile()){ lie.fermeGrand(true); return; } G.maj(lie.D); if(G.api.rien){ lie.fermeGrand(true); return; }
    if(G.moins) G.moins.disabled = G.plus.disabled = lie.D.length !== 1; },""")

# 9. les cartes : dessin enveloppé, bouton « en grand »
rep("K = lie.cartes[id] = {el, corps, api, maj:V.monte(corps, api)};",
    "const brut = V.monte(corps, api); K = lie.cartes[id] = {el, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; brut(D); vApres(corps); }};\n        if(!V.bande){ K.zoom = h('button', {class:'vzoom', type:'button', 'aria-label':'Voir en grand : ' + V.t, title:'En grand'}, ico('grand')); K.zoom.onclick = () => lie.ouvreGrand(id); }")
rep("el.append(h('div', {class:'vvoile', 'aria-hidden':'true'}, '?')); }", "el.append(h('div', {class:'vvoile', 'aria-hidden':'true'}, '?')); if(K.zoom) el.append(K.zoom); }")
rep("if(K.moins){ K.moins.disabled = K.plus.disabled = !seul || K.api.rien; }", "if(K.moins){ K.moins.disabled = K.plus.disabled = !seul || K.api.rien; } if(K.zoom) K.zoom.hidden = lie.voile() || !!K.api.rien;")

# 10. la page change quand le texte arrive ; Échap ferme la vue en grand
rep("addEventListener('keydown', e => { if(e.key === 'Escape' && $('lieChoix')) $('lieChoix').remove(); });",
    "new MutationObserver(() => lie.sale()).observe($('note'), {childList:true, characterData:true, subtree:true});\naddEventListener('keydown', e => { if(e.key !== 'Escape') return; if(lie.grand){ lie.fermeGrand(); e.stopPropagation(); } else if($('lieChoix')) $('lieChoix').remove(); });")
io.open(P, 'w', encoding='utf-8').write(t)
print('vues.js :', n, 'remplacements,', len(t), 'caractères')
