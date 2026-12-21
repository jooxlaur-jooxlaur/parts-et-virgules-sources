# patch 5b : build4.py — les outils Droite et Carré de 100 suivent les grands nombres
import io
p='/tmp/claude-0/s/735456945946/scratchpad/app/build4.py'; t=io.open(p,encoding='utf-8').read()
rep_marker = "# ───────── 8. les ponts entre les dessins"
assert t.count(rep_marker)==1 and 'OUTILS QUI SUIVENT 7,4' not in t
ajout = r'''# ───────── 7 bis. OUTILS QUI SUIVENT 7,4 : la Droite a une fenêtre qui avance, le Carré de 100 a des carrés entiers ─────────
rep("""e:{d:2, a:5, zoom:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 230); const X0 = 24, W = 292; let T = 4, yL = 120;
    let gel = 0; tireOutil(svg, (q, debut) => { if(debut) gel = T/e.d; const v = Math.max(0, Math.min(T, Math.round((q.x - X0)/W*T))); if(v !== e.a){ e.a = v; maj(); } }, () => { gel = 0; maj(); });
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {d, a} = e, max = gel || Math.max(2, Math.ceil(a/d)), px = i => X0 + W*i/T, g = s('g', {class:'ligne'}); T = max*d; yL = e.zoom ? 86 : 120;
      const q = Math.min(Math.floor(a/d), max - 1), r = a - q*d;""",
"""e:{d:2, a:5, zoom:false, de:0}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 230); const X0 = 24, W = 292, UMAX = 20; let T = 4, lo = 0, yL = 120;
    /* la ligne va jusqu'à 20. Au-delà de 4 unités, on en voit 4 à la fois : la fenêtre avance avec le nombre. */
    let gel = null; tireOutil(svg, (q, debut) => { if(debut) gel = [lo, T/e.d]; const v = lo*e.d + Math.max(0, Math.min(T, Math.round((q.x - X0)/W*T))); if(v !== e.a){ e.a = v; maj(); } }, () => { gel = null; maj(); });
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {d, a} = e, need = Math.max(2, Math.ceil(a/d)), max = gel ? gel[1] : Math.min(4, need);
      lo = gel ? gel[0] : need <= 4 ? 0 : Math.max(0, Math.ceil(a/d) - max, Math.min(Math.floor(a/d), Math.round(Number(e.de) || 0))); if(!gel) e.de = lo;
      const px = i => X0 + W*(i - lo*d)/T, g = s('g', {class:'ligne'}); T = max*d; yL = e.zoom ? 86 : 120;
      const q = Math.min(Math.floor(a/d), lo + max - 1), r = a - q*d;""")
rep("""      for(let i = 0; i <= T; i++){ const M = i % d === 0, l = M ? 11 : 6; g.append(s('line', {x1:px(i), y1:yL - l, x2:px(i), y2:yL + l, class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(i), yL + 31, i/d, 'etiq', 16)); }
      const hs = Math.min(24, W/T*.9); for(let i = 0; i < a; i++) g.append(""",
"""      for(let i = lo*d; i <= lo*d + T; i++){ const M = i % d === 0, l = M ? 11 : 6; g.append(s('line', {x1:px(i), y1:yL - l, x2:px(i), y2:yL + l, class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(i), yL + 31, i/d, 'etiq', 16)); }
      if(lo > 0){ g.append(tx(X0 - 15, yL + 5, '…', 'etiq doux', 15));
        if(!e.zoom){ const N = lo + max, ox = v => X0 + 40 + (W - 80)*v/N; g.append(s('rect', {x:ox(lo), y:5, width:ox(N) - ox(lo), height:16, rx:5, class:'tsel'}), s('line', {x1:ox(0), y1:13, x2:ox(N), y2:13, class:'tmin'}));
          for(let u = 0; u <= N; u++) g.append(s('line', {x1:ox(u), y1:10, x2:ox(u), y2:16, class:'tmin'})); g.append(s('circle', {cx:ox(a/d), cy:13, r:3.6, class:'marque'}), tx(ox(0) - 10, 18, '0', 'etiq doux', 12), tx(ox(N) + 12, 18, N, 'etiq doux', 12)); } }
      const hs = Math.min(24, W/T*.9); for(let i = lo*d; i < a; i++) g.append(""")
rep("""<p class="doux">${a % d ? `Entre ${Math.floor(a/d)} et ${Math.floor(a/d) + 1}.` : `Pile sur ${a/d}.`}${v}</p>`); };
    const C = [pas(ctl, e, 'a', 'Haut', 'h', 0, () => 4*e.d, () => maj()),""",
"""<p class="doux">${a % d ? `Entre ${Math.floor(a/d)} et ${Math.floor(a/d) + 1}.` : `Pile sur ${a/d}.`}${v}${lo > 0 ? ` La ligne part de 0 : tu en vois le bout de ${lo} à ${lo + max}.` : ''}</p>`); };
    const C = [pas(ctl, e, 'a', 'Haut', 'h', 0, () => UMAX*e.d, () => maj()),""")
rep("""e:{n:25, cases:null}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 216), G = {x:70, y:8, c:200}; let peint = true;""",
"""e:{n:25, cases:null, u:0}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 216), G = {x:70, y:8, c:200}; let peint = true;""")
rep("""    const maj = () => { C.forEach(c => c.sync()); jeu(); const n = e.n, D = Math.floor(n/10), U = n % 10, range = !e.cases; svg.textContent = ''; svg.append(grille({x:G.x, y:G.y, c:G.c, niv:2, n, cases:e.cases}).g);
      R.disabled = range; R.classList.toggle('agir', !range); V.disabled = !n;
      ecris(txt, `<div class="og">${fr(n, 100)}${EG}<span>${dec(n, 100)}</span>${EG}<span>${n} %</span></div><p>` + (range ?""",
"""    const maj = () => { C.forEach(c => c.sync()); jeu(); const n = e.n, u = e.u || 0, N = u*100 + n, D = Math.floor(n/10), U = n % 10, range = !e.cases; svg.textContent = ''; G.x = u ? 124 : 70; svg.append(grille({x:G.x, y:G.y, c:G.c, niv:2, n, cases:e.cases}).g);
      /* des carrés entiers en plus : ils sont repliés devant (« 7 × » un carré plein), le carré qu'on colorie reste en grand */
      if(u) svg.append(tx(26, 116, u + ' ×', 'etiq', 22), s('rect', {x:50, y:86, width:44, height:44, rx:3, class:'vc pris'}), s('rect', {x:50, y:86, width:44, height:44, rx:3, class:'vcadre'}), tx(109, 116, '+', 'etiq doux', 22));
      R.disabled = range; R.classList.toggle('agir', !range); V.disabled = !n && !u;
      ecris(txt, `<div class="og">${fr(N, 100)}${EG}<span>${dec(N, 100)}</span>${EG}<span>${N} %</span></div><p>` + (u ? `${plu(u, 'carré')} ${u > 1 ? 'entiers' : 'entier'}, puis ` : '') + (range ?""")
rep("""    const C = [pas(ctl, e, 'n', 'Colonnes', 'h', 0, 100, () => maj(), {pas:10, aff:x => Math.floor(x/10)}), pas(ctl, e, 'n', 'Carreaux', 'c', 0, 100, () => maj(), {aff:x => x % 10})];""",
"""    const C = [pas(ctl, e, 'u', 'Carrés entiers', '', 0, 9, () => maj()), pas(ctl, e, 'n', 'Colonnes', 'h', 0, 100, () => maj(), {pas:10, aff:x => Math.floor(x/10)}), pas(ctl, e, 'n', 'Carreaux', 'c', 0, 100, () => maj(), {aff:x => x % 10})];""")
rep("""V.onclick = () => { e.n = 0; e.cases = null; maj(); }; ctl.append(R, V); maj(); }},""", """V.onclick = () => { e.n = 0; e.u = 0; e.cases = null; maj(); }; ctl.append(R, V); maj(); }},""")

'''
t=t.replace(rep_marker, ajout+rep_marker)
io.open(p,'w',encoding='utf-8').write(t)
# SUIT
p='/tmp/claude-0/s/735456945946/scratchpad/app/bureau2.js'; t=io.open(p,encoding='utf-8').read()
a="  droite:seulQ(q => entreQ(q.b, 2, 10) && entreQ(q.a, 0, 4*q.b) ? {d:q.b, a:q.a} : null),"
assert t.count(a)==1; t=t.replace(a,"  droite:seulQ(q => entreQ(q.b, 2, 10) && entreQ(q.a, 0, 20*q.b) ? {d:q.b, a:q.a, de:0} : null),")
a="  carre:seulQ(q => q.b > 0 && 100 % q.b === 0 && entreQ(q.a, 0, q.b) ? {n:q.a*100/q.b, cases:null} : null),"
assert t.count(a)==1; t=t.replace(a,"  carre:seulQ(q => { if(!(q.b > 0 && 100 % q.b === 0 && entreQ(q.a, 0, 10*q.b - 1))) return null; let u = Math.floor(q.a/q.b), r = q.a - u*q.b; if(!r && u){ u--; r = q.b; } return {u, n:r*100/q.b, cases:null}; }),")
io.open(p,'w',encoding='utf-8').write(t)
print('ok')
