import sys
def rep(nom, old, new):
    t = open(nom, encoding='utf-8').read(); c = t.count(old)
    if c != 1: sys.exit(f'{nom} : {c} fois au lieu de 1 → {old[:90]!r}')
    open(nom, 'w', encoding='utf-8').write(t.replace(old, new)); print('ok', old[:60])
rep('vues.js', "if(!e) lie.force = false; return e && !lie.force; },", "if(!e && !lie.plie) lie.force = false; return (e || lie.plie) && !lie.force; },")
rep('vues.js', "page(){ lie.fermeGrand(true); lie.pari = false;", "page(){ lie.fermeGrand(true); lie.plie = false; lie.pari = false;")
rep('vues.js', "lieCache.onclick = () => { if(!(lie.rouvre && lie.rouvre())){ lie.force = true; lie.maj(); } };", "lieCache.onclick = () => { if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; lie.maj(); } };")
rep('vues.js', "  maj(){ const c = lie.conf(), et = !!c && lie.etroit();", "  maj(){ if(lie.plie && !lie.force && !$('note').textContent) lie.plie = false;          // l'explication est partie : les vues repliées reviennent\n    const c = lie.conf(), et = !!c && lie.etroit();")
rep('vues.js', "      lieCache.setAttribute('aria-label', (n ? 'Les vues sont cachées : les outils prennent la place. ' : '') + 'Toucher pour voir les vues.'); }",
    "      lieCache.setAttribute('aria-label', (lie.plie ? 'Les vues sont repliées : le dessin et l’explication passent avant. ' : n ? 'Les vues sont cachées : les outils prennent la place. ' : '') + 'Toucher pour voir les vues.'); }")
rep('vues.js', "    if(lie.fin) lie.fin();\n", """    if(lie.fin) lie.fin();
    /* le dessin de la leçon passe avant les vues : si l'explication l'a trop rétréci (moins de 150 px, et moins de 60 % de sa taille), les vues se replient dans la pastille. Un toucher les rouvre. */
    if(!cote && ouv.length && !lie.voile() && !lie.plie && !lie.force && $('note').textContent){ const r = sceneEl.getBoundingClientRect(), vb = sceneEl.viewBox.baseVal, nat = vb.width ? r.width*vb.height/vb.width : 0;
      if(r.height > 0 && r.height < Math.min(150, nat*.6)){ lie.plie = true; lie.maj(); return; } }
""")
