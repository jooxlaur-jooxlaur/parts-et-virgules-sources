# Étape 2 : toute l'application. Part de la sauvegarde (= version en ligne 7244) et écrit le fichier du projet.
# Chaque remplacement doit tomber une seule fois. Les chapitres ajoutés sont dans des fichiers c-*.js, lus dans l'ordre.
import sys, os
ICI = os.path.dirname(os.path.abspath(__file__))
SRC = '/home/user/jeu-fractions/sauvegardes/parts-et-virgules-avant-etape2.html'
DST = '/home/user/jeu-fractions/parts-et-virgules.html'
t = open(SRC, encoding='utf-8').read()
n = 0
def rep(old, new):
    global t, n
    c = t.count(old)
    if c != 1:
        sys.exit(f'remplacement {n + 1} : {c} fois au lieu de 1 → {old[:90]!r}')
    t = t.replace(old, new); n += 1
def avant(repere, ajout): rep(repere, ajout + repere)
def apres(repere, ajout): rep(repere, repere + ajout)
def lis(nom): return open(os.path.join(ICI, nom), encoding='utf-8').read()

# ───────── 1. le style ─────────
apres('.recol button:disabled{opacity:.35;cursor:default;box-shadow:none}', lis('style.css'))
rep('  #chaps{display:grid;grid-template-columns:1fr 1fr;gap:12px}', '  #chaps{display:grid;grid-template-columns:1fr 1fr;gap:12px} #chaps .partie{grid-column:1 / -1}\n  #vite{flex-direction:row} #vite .chap{flex:1}')

# ───────── 2. l'accueil : continuer, réviser, puis les parties ─────────
rep('''  <button class="pilule ouvreBoite">🧰 Boîte à outils</button>
  <div id="chaps"></div>
  <p class="pied">Environ 4 minutes par chapitre. Rien n'est envoyé : tout reste sur cet appareil.</p>''',
'''  <div id="vite"></div>
  <p id="proch" class="pied" hidden></p>
  <button class="pilule ouvreBoite">🧰 Boîte à outils</button>
  <div id="chaps"></div>
  <p class="pied">Environ 4 minutes par chapitre. Rien n'est envoyé : tout reste sur cet appareil.</p>''')

# ───────── 3. la sauvegarde : les boîtes de révision ─────────
rep("let save = {v:2, fait:{}, voix:true, regl:{}};", "let save = {v:2, fait:{}, voix:true, regl:{}, rev:{}};")
apres("try { const v = JSON.parse(localStorage.getItem('parts-virgules') || 'null'); if(v && typeof v === 'object') save = Object.assign(save, convertis(v)); } catch(e){}",
      "\nif(!save.rev || typeof save.rev !== 'object') save.rev = {};")

# ───────── 4. les chapitres ajoutés ─────────
CHAPS = [f for f in ['c-fois10.js', 'c-division.js', 'c-addvirgule.js', 'c-addfrac.js', 'c-multiplier.js', 'c-diviser.js', 'c-proportion.js', 'c-relatifs.js', 'c-puissances.js', 'c-brevet.js'] if os.path.exists(os.path.join(ICI, f))]
avant('/* ═════════ LE CHEMIN ═════════ */', '/* ═════════ LES CHAPITRES AJOUTÉS : chacun se range dans PLUS, le chemin les place ═════════ */\nconst PLUS = [];\n' + '\n\n'.join(lis(f) for f in CHAPS) + '\n\n')
avant("/* les pages d'origine portent leur numéro d'origine ; celles ajoutées après coup ont un nom (voir sc) */", lis('chemin.js'))

# ───────── 5. l'accueil, la fin, la révision ─────────
rep('''  const box = $('chaps'); box.textContent = '';
  CH.forEach((C, i) => { const b = h('button', {class:'chap' + (save.fait[C.id] ? ' fait' : '')}, h('div', {class:'num'}, save.fait[C.id] ? '✓' : String(i + 1)), h('div', null, h('b', null, nb(C.t)), h('span', null, nb(C.d))));
    b.onclick = () => jouer(i); box.append(b); });
}''', lis('accueil.js'))
rep("    if(ok){ save.fait[C.id] = true; garde(); fin(ci); } else accueil();",
    "    if(ok){ save.fait[C.id] = true; if(C.id !== 'vie' && !save.rev[C.id]) save.rev[C.id] = {b:0, t:maintenant() + DELAIS[0]*JOUR}; garde(); fin(ci); } else accueil();")
rep("C.sait.forEach(x => $('finListe').append(h('li', {html:nb(x)}))); $('finListe').append(h('li', {class:'vie', html:nb(C.vie)}));",
    "C.sait.forEach(x => $('finListe').append(h('li', {html:nb(x)}))); $('finListe').append(h('li', {class:'vie', html:nb(C.vie)}));\n  if(save.rev[C.id]) $('finListe').append(h('li', {class:'rappel'}, 'Pour que ça reste : je te reposerai des questions ' + quand(save.rev[C.id].t) + '.'));")
rep("$('suiv').onclick = () => { if(ici.i < CH[ici.ci].scenes.length) jouer(ici.ci, ici.i + 1); };", "$('suiv').onclick = () => { if(CH[ici.ci] && ici.i < CH[ici.ci].scenes.length) jouer(ici.ci, ici.i + 1); };")
rep("$('prec').onclick = () => { if(ici.i > 0) jouer(ici.ci, ici.i - 1); };", "$('prec').onclick = () => { if(CH[ici.ci] && ici.i > 0) jouer(ici.ci, ici.i - 1); };")
rep("$('refaire').onclick = () => jouer(ici.ci, ici.i);", "$('refaire').onclick = () => CH[ici.ci] ? jouer(ici.ci, ici.i) : revision();")
rep("function montre(id){ ['home', 'play', 'fin'].forEach(x => $(x).hidden = x !== id); ici.ecran = id; if(id !== 'play') fermeRegl(true); }",
    "function montre(id){ ['home', 'play', 'fin'].forEach(x => $(x).hidden = x !== id); ici.ecran = id; $('play').classList.remove('revision'); if(id !== 'play') fermeRegl(true); }")
rep("if(TEST) window.__P = {S:() => cur, jouer, CH, ici, save, valeurs, changeRegl,", "if(TEST) window.__P = {S:() => cur, jouer, CH, ici, save, valeurs, changeRegl, revision, dus, accueil, garde,")

# ───────── 5 bis. si tout ne tient pas à l'écran, le dessin rétrécit (au lieu de filer hors de vue) ─────────
rep("  const sv = $('scene');\n  const S = { svg:sv,", """  const sv = $('scene');
  /* Si la page ne tient pas : d'abord on enlève les bandes vides au-dessus et en dessous du dessin (quand il ne bouge plus, ou qu'il garde sa place). Puis, s'il le faut, on le rétrécit. */
  const serre = () => { const M = $('milieu'); sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;
    if($('note').textContent || sv.classList.contains('drag') || sv.classList.contains('stable')) try { const b = sv.getBBox(), y0 = Math.max(0, Math.floor(b.y - 14)), y1 = Math.min(300, Math.ceil(b.y + b.height + 14)); if(b.height > 0 && y1 - y0 < 284) sv.setAttribute('viewBox', `0 ${y0} 340 ${y1 - y0}`); } catch(e){}
    if(M.scrollHeight > M.clientHeight + 6) sv.classList.add('petit'); };
  const S = { svg:sv,
    x(e){ const q = sv.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; return q.matrixTransform(sv.getScreenCTM().inverse()).x; },      // où est le doigt, dans les mesures du dessin (même si le dessin est rétréci ou recadré)""")
rep("const nb = x => String(x).replace(/ ([:?!%€»])/g, '\\u00a0$1').replace(/« /g, '«\\u00a0');", "const nbT = x => String(x).replace(/ ([:?!%€»])/g, '\\u00a0$1').replace(/« /g, '«\\u00a0').replace(/(\\d) (°C|°|kg|mg|g|km|cm|mm|m|cL|mL|L|h|min|ans|fois)(?![A-Za-zÀ-ÿ])/g, '$1\\u00a0$2').replace(/(\\d\\u00a0h) (\\d)/g, '$1\\u00a0$2').replace(/(étage) (−?\\d)/g, '$1\\u00a0$2');      // pour un texte simple (pas de balise)\nconst nb = x => nbT(x).replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '<sup class=\"ex\">' + [...m].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + '</sup>');\n/* Ce que la voix dit : les signes sont dits en mots, pour ne pas dépendre de la voix du téléphone. */\nconst voixMots = t => t.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => ' puissance ' + [...m].map(c => c === '⁻' ? 'moins ' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + ' ').replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/√/g, ' racine de ').replace(/−/g, ' moins ').replace(/ \\+ /g, ' plus ').replace(/=/g, ' égale ').replace(/…/g, ' ').replace(/[«»]/g, ' ').replace(/\\s+/g, ' ').trim();")
rep("  const t = d.textContent.replace(/\\s+/g, ' ').trim(); if(!t) return;", "  const t = voixMots(d.textContent); if(!t) return;")
rep("    vide(){ sv.textContent = ''; sv.className.baseVal = '';", "    vide(){ sv.textContent = ''; sv.className.baseVal = ''; sv.setAttribute('viewBox', '0 0 340 300');")
rep("      const f = e => { const r = sv.getBoundingClientRect(); fn((e.clientX - r.left)*340/r.width); };", "      const f = e => fn(S.x(e));")
rep("function recoupe(S, a, b, o){ const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g);", "function recoupe(S, a, b, o){ const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); S.svg.classList.add('stable');")
rep("ask(html, muet){ $('ask').innerHTML = nb(html); if(!muet) dire(html); },", "ask(html, muet){ $('ask').innerHTML = nb(html); serre(); if(!muet) dire(html); },")
rep("$('outils').hidden = true; $('note').scrollIntoView({block:'nearest'}); },", "$('outils').hidden = true; serre(); $('note').scrollIntoView({block:'nearest'}); },")
rep("b.onclick = () => { b.remove(); res(); }; $('ans').append(b); }); },", "b.onclick = () => { b.remove(); res(); }; $('ans').append(b); serre(); }); },")
rep("if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); }); },", "if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); serre(); }); },")
rep("      if($('note').textContent) $('note').scrollIntoView({block:'nearest'}); return new Promise(res => { n.onclick", "      serre(); if($('note').textContent) $('note').scrollIntoView({block:'nearest'}); return new Promise(res => { n.onclick")

# ───────── 6. la fiche pour la recherche ─────────
rep("avec les mots de l'école (numérateur, dénominateur, simplifier, encadrer).", "avec les mots de l'école (numérateur, dénominateur, simplifier, encadrer, arrondir), de la 6e à la 3e : multiplier et diviser par 10, additionner, multiplier, diviser, proportions, nombres négatifs, puissances de 10. Une révision espacée repose des questions mélangées quelques jours après.")

# ── les outils : deux refaits, sept nouveaux, rangés par rayons
avant("/* ═════════ LE BUREAU : des fenêtres rangées côte à côte", lis('outils2.js') + "\n")
rep("  moins.onclick = () => { e[k] -= f(o.pas) || 1; maj(); }; plus.onclick = () => { e[k] += f(o.pas) || 1; maj(); };", "  moins.onclick = () => { e[k] -= f(o.pas) || 1; maj(); }; plus.onclick = () => { e[k] += f(o.pas) || 1; maj(); }; tient(moins); tient(plus);")
rep("  OUTILS.forEach(O => { const w = ouverts.find(o => o.id === O.id), coche", "  OUTILS.forEach(O => { const ray = rayonDe(O.id); if(ray) L.append(h('h3', {class:'rayon'}, ray)); const w = ouverts.find(o => o.id === O.id), coche")
rep("/* ═════════ LES 11 OUTILS ═════════", "/* ═════════ LES OUTILS (les 11 premiers ; la suite est plus bas) ═════════")
# ── « Droite et zoom » : on tire le triangle (avant : un seul toucher). L'échelle ne bouge pas pendant qu'on tire.
rep("""    svg.style.cursor = 'pointer';
    svg.onclick = ev => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); if(Math.abs(q.y - yL) > 46) return; e.a = Math.round((q.x - X0)/W*T); maj(); };""",
    """    let gel = 0; tireOutil(svg, (q, debut) => { if(debut) gel = T/e.d; const v = Math.max(0, Math.min(T, Math.round((q.x - X0)/W*T))); if(v !== e.a){ e.a = v; maj(); } }, () => { gel = 0; maj(); });""")
rep("const {d, a} = e, max = Math.max(2, Math.ceil(a/d)), px = i => X0 + W*i/T, g = s('g', {class:'ligne'}); T = max*d;", "const {d, a} = e, max = gel || Math.max(2, Math.ceil(a/d)), px = i => X0 + W*i/T, g = s('g', {class:'ligne'}); T = max*d;")
rep("<p class=\"doux\">${k} fois plus de parts, mais ${k} fois plus petites.</p>`); };", "<p class=\"doux\">${k} fois plus de parts, mais ${k} fois plus petites.${k > 1 ? ` Dans l’autre sens, ÷ ${k} en haut et en bas : c’est simplifier.` : ''}</p>`); };")
rep("boîte à outils (couper et prendre, carré de 100, droite graduée, comparer, additionner…)", "boîte de 18 outils (couper et prendre, carré de 100, droite graduée, comparer, glisse-nombre, arrondir, poser l'opération, additionner et soustraire, multiplier, diviser par une fraction, pourcentage d'un prix, proportion, nombres négatifs)")
open(DST, 'w', encoding='utf-8').write(t)
print(n, 'remplacements,', len(t.encode('utf-8')), 'octets, chapitres ajoutés :', CHAPS)
