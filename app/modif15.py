import sys
def rep(nom, old, new):
    t = open(nom, encoding='utf-8').read(); c = t.count(old)
    if c != 1: sys.exit(f'{nom} : {c} fois au lieu de 1 → {old[:90]!r}')
    open(nom, 'w', encoding='utf-8').write(t.replace(old, new)); print('ok', nom, old[:50])

# 1. la bouteille : quand rien n'est pris, elle montre l'unité entière (comme la tablette), et ce qui reste est toujours là, en clair
rep('vues.js', """      g.append(s('clipPath', {id}, s('path', {d:corps(x)})), s('rect', {x:x - 22, y:YB - HB*f, width:44, height:HB*f + 8, class:'veau', 'clip-path':`url(#${id})`}), s('path', {d:corps(x), class:'vverre'}));""",
"""      g.append(s('clipPath', {id}, s('path', {d:corps(x)}))); if(q.tout && k < q.tout) g.append(s('rect', {x:x - 22, y:YB - HB, width:44, height:HB + 8, class:'veau la', 'clip-path':`url(#${id})`}));
      g.append(s('rect', {x:x - 22, y:YB - HB*f, width:44, height:HB*f + 8, class:'veau', 'clip-path':`url(#${id})`}), s('path', {d:corps(x), class:'vverre'}));""")
rep('vues.js', """          api.mot(!q.a ? 'vide' : !r ? `${E} bouteilles pleines` : `${plu(E, 'bouteille')} + ${decT(r, q.b)} L`); return; }""",
"""          api.mot(!q.a ? (q.tout ? `rien de pris · ${plu(U, 'bouteille')}` : 'vide') : !r ? `${E} bouteilles pleines` : `${plu(E, 'bouteille')} + ${litres(r, q.b)} L`); return; }""")
rep('vues.js', """        const cl = q.a*100/q.b; api.mot(q.a ? `${decT(q.a, q.b)} L` + (Number.isInteger(cl) && cl < 100 ? ` · ${cl} cL` : '') : 'vide');""",
"""        const cl = q.a*100/q.b; api.mot(q.a ? `${litres(q.a, q.b)} L` + (Number.isInteger(cl) && cl < 100 ? ` · ${cl} cL` : '') : !q.tout ? 'vide' : q.tout > 1 ? `rien de pris · ${q.tout} bouteilles` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière : 1 litre');""")
rep('vues.js', """    const corps = x => `M${x - 8},4 h16""", """    const litres = (a, b) => { const t = decT(a, b); return t.includes('…') ? frS(a, b) : t; };          // 1/3 de litre : on garde la fraction, pas « 0,333… »
    const corps = x => `M${x - 8},4 h16""")
rep('vues.css', """.veau{fill:var(--pris)}""", """.veau{fill:var(--pris)} .veau.la{fill:#C6DCE6}""")

# 2. une page sans nombre à suivre le dit : le message, et le bouton « Lié » devient « Libre »
rep('vues.js', """    else if(lie.libre){ const r = h('button', {class:'vretour'}""", """    else if(lie.libre && !X.L.length) t = 'Ici, les vues sont libres. Tu explores.';
    else if(lie.libre){ const r = h('button', {class:'vretour'}""")
rep('vues.js', """    else if(!X.L.length) t = 'Touche une vue pour essayer.';""", """    else if(!X.L.length) t = 'Ici, les vues sont libres. Touche-les pour essayer.';""")
rep('vues.js', """cle = dock.join() + '|' + ouv.join() + '|' + tous.join() + '|' + non.join() + '|' + !!save.lie.off; if(K.dataset.cle === cle) return;""",
"""seules = !save.lie.off && !lie.voile() && !lie.L.length, cle = dock.join() + '|' + ouv.join() + '|' + tous.join() + '|' + non.join() + '|' + !!save.lie.off + '|' + seules; if(K.dataset.cle === cle) return;""")
rep('vues.js', """    const li = h('button', {class:'dv outil', id:'lieLien', 'aria-pressed':String(!save.lie.off), 'aria-label':save.lie.off ? 'Relier les vues à la leçon' : 'Couper le lien avec la leçon', title:save.lie.off ? 'Lien coupé' : 'Lié à la leçon'}, ico(save.lie.off ? 'delie' : 'lien'), h('span', null, save.lie.off ? 'Coupé' : 'Lié'));""",
"""    const li = h('button', {class:'dv outil' + (seules ? ' seules' : ''), id:'lieLien', 'aria-pressed':String(!save.lie.off && !seules), 'aria-label':seules ? 'Sur cette page, la leçon ne donne pas de nombre à suivre : les vues sont libres' : save.lie.off ? 'Relier les vues à la leçon' : 'Couper le lien avec la leçon', title:seules ? 'Rien à suivre sur cette page' : save.lie.off ? 'Lien coupé' : 'Lié à la leçon'}, ico(save.lie.off || seules ? 'delie' : 'lien'), h('span', null, seules ? 'Libre' : save.lie.off ? 'Coupé' : 'Lié'));""")
rep('aide.js', """    ['#lieLien', 'Lié', 'Lié : les vues suivent le dessin de la leçon. Touche pour couper le lien, et régler les vues toi-même.'],""",
"""    ['#lieLien', el => el.classList.contains('seules') ? 'Libre' : 'Lié', el => el.classList.contains('seules') ? 'Libre : sur cette page, la leçon ne donne pas de nombre à suivre. Les vues bougent seules. Touche-les pour essayer.' : 'Lié : les vues suivent le dessin de la leçon. Touche pour couper le lien, et régler les vues toi-même.'],""")

# 3. l'horloge donne son nombre aux vues : les minutes passées (en douzièmes de tour), puis les parts d'heure
rep('build4.py', """# ───────── 1. les vues liées : la page, le style, le code ─────────""", """# ───────── 0. l'horloge publie sa quantité (le tour de l'aiguille, puis les parts d'heure) ─────────
rep("  const g = s('g', {class:'horloge'}, s('circle', {cx, cy, r, class:'cadran'}), gS, gC);",
    "  const g = s('g', {class:'horloge pubq'}, s('circle', {cx, cy, r, class:'cadran'}), gS, gC), Q = {a:0, b:1}; g.__q = () => ({a:Q.a, b:Q.b, tout:1});")
rep("    part(q0, q1, n, mot){ const am = (ang(q0, n) + ang(q1, n))/2;", "    part(q0, q1, n, mot){ if(Q.b !== n){ Q.b = n; Q.a = 0; } Q.a = Math.min(n, Q.a + q1 - q0); const am = (ang(q0, n) + ang(q1, n))/2;")
rep("    coupe(n){ gC.textContent = '';", "    coupe(n){ Q.a = 0; Q.b = n; gC.textContent = '';")
rep("    aiguille(f){ gA.textContent = '';", "    aiguille(f){ Q.b = 12; Q.a = Math.max(0, Math.min(12, Math.round(f*12))); gA.textContent = '';")

# ───────── 1. les vues liées : la page, le style, le code ─────────""")
