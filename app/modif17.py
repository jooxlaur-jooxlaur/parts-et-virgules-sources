import sys
def rep(nom, old, new, k=1):
    t = open(nom, encoding='utf-8').read(); c = t.count(old)
    if c != k: sys.exit(f'{nom} : {c} fois au lieu de {k} → {old[:90]!r}')
    open(nom, 'w', encoding='utf-8').write(t.replace(old, new)); print('ok', old[:60])
rep('vues.js', "mot:t => { cap.textContent = nbT(t); }", "mot:t => { typoLegende(cap, nbT(t)); }", 2)
rep('vues.js', "    M.append(h('span', null, t)); },", "    M.append(h('span', {html:typoT(t)})); },")
rep('aide.js', "bNom.textContent = nom; bTxt.textContent = t;", "bNom.textContent = nom; bTxt.innerHTML = typoT(t);")
rep('build4.py', "avant('</style>', lis('vues.css') + lis('bureau2.css') + lis('ponts.css') + lis('aide.css'))", "avant('</style>', lis('vues.css') + lis('bureau2.css') + lis('ponts.css') + lis('aide.css') + lis('typo.css'))")
rep('build4.py', "\nopen(DST, 'w', encoding='utf-8').write(t)", """
# ───────── 11. la mise en lignes : une phrase par ligne, on coupe là où on respire ─────────
avant("let jeton = 0, cur = null;", lis('typo.js') + '\\n')
rep("    ask(html, muet){ $('ask').innerHTML = nb(html);", "    ask(html, muet){ $('ask').innerHTML = typo(nb(html));")
rep("$('note').className = info ? 'info' : ''; $('note').innerHTML = nb(html);", "$('note').className = info ? 'info' : ''; $('note').innerHTML = typo(nb(html));")
rep("const ecris = (txt, html) => { txt.innerHTML = nb(html); };", "const ecris = (txt, html) => { txt.innerHTML = typo(nb(html)); };")

open(DST, 'w', encoding='utf-8').write(t)""")
