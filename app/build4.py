# Étape 3 : les vues liées à la leçon, les fenêtres d'outils refaites, les outils qui suivent la leçon.
# Part de la sauvegarde « 21 chapitres, 18 outils » (= version en ligne ec15) et écrit le fichier du projet.
import sys, os
ICI = os.path.dirname(os.path.abspath(__file__))
SRC = '/home/user/jeu-fractions/sauvegardes/parts-et-virgules-21-chapitres-18-outils.html'
DST = '/home/user/jeu-fractions/parts-et-virgules.html'
DST = os.environ.get('PV_DST', DST)
t = open(SRC, encoding='utf-8').read()
n = 0
def rep(old, new):
    global t, n
    c = t.count(old)
    if c != 1:
        sys.exit(f'remplacement {n + 1} : {c} fois au lieu de 1 → {old[:110]!r}')
    t = t.replace(old, new); n += 1
def avant(repere, ajout): rep(repere, ajout + repere)
def apres(repere, ajout): rep(repere, repere + ajout)
def lis(nom): return open(os.path.join(ICI, nom), encoding='utf-8').read()

# ───────── 0. l'horloge publie sa quantité (le tour de l'aiguille, puis les parts d'heure) ─────────
rep("  const g = s('g', {class:'horloge'}, s('circle', {cx, cy, r, class:'cadran'}), gS, gC);",
    "  const g = s('g', {class:'horloge pubq'}, s('circle', {cx, cy, r, class:'cadran'}), gS, gC), Q = {a:0, b:1}; g.__q = () => ({a:Q.a, b:Q.b, tout:1});")
rep("    part(q0, q1, n, mot){ const am = (ang(q0, n) + ang(q1, n))/2;", "    part(q0, q1, n, mot){ if(Q.b !== n){ Q.b = n; Q.a = 0; } Q.a = Math.min(n, Q.a + q1 - q0); const am = (ang(q0, n) + ang(q1, n))/2;")
rep("    coupe(n){ gC.textContent = '';", "    coupe(n){ Q.a = 0; Q.b = n; gC.textContent = '';")
rep("    aiguille(f){ gA.textContent = '';", "    aiguille(f){ Q.b = 12; Q.a = Math.max(0, Math.min(12, Math.round(f*12))); gA.textContent = '';")

# ───────── 1. les vues liées : la page, le style, le code ─────────
rep('<div id="cadre"><svg id="scene" viewBox="0 0 340 300" role="img" aria-label="Dessin de la scène"></svg></div>',
    '<div id="cadre"><svg id="scene" viewBox="0 0 340 300" role="img" aria-label="Dessin de la scène"></svg><div id="lie" hidden><div id="lieMot" aria-live="polite"></div><div id="lieVues"></div><div id="lieDock" role="toolbar" aria-label="Les vues liées au dessin"></div></div></div>')
avant('</style>', lis('vues.css') + lis('bureau2.css') + lis('ponts.css') + lis('aide.css') + lis('typo.css'))
apres("const TEST = location.search.includes('test');\n", lis('icones.js'))
# le bureau et le tiroir sont refaits : on enlève les anciens, on met les vues puis le nouveau bureau
_a = t.index('/* ═════════ LE BUREAU : des fenêtres rangées côte à côte'); _b = t.index('/* ═════════ DÉMARRER (et retrouver sa place')
t = t[:_a] + lis('vues.js') + '\n' + lis('bureau2.js') + t[_b:]; n += 1
rep("""    <button id="ouvrirIci" class="agir">Ouvrir ici, à côté de la leçon</button>
    <button id="ouvrirTable">Ouvrir sur une table vide</button>
    <button id="allerTable" class="calme" hidden>Voir la table de travail</button>
    <button id="toutFermer" class="calme" hidden>Fermer tous les outils</button>""",
    """    <button id="lienOutils" class="lienb" aria-pressed="true"></button>
    <button id="allerTable" class="calme" hidden>Voir les outils seuls (cacher la leçon)</button>
    <button id="toutFermer" class="calme" hidden>Fermer tous les outils</button>""")
rep('<p class="tsous">Coche un ou plusieurs outils, puis choisis où les ouvrir.</p>', '<p class="tsous">Touche un outil : il s’ouvre.</p>')
rep('<b>Table de travail</b>', '<b>Les outils seuls</b>')
# plus d'émojis dans les boutons : des petits dessins au trait
rep("$('voix').textContent = save.voix ? '🔊' : '🔇';", "$('voix').textContent = ''; $('voix').append(ico(save.voix ? 'son' : 'muet'));")
rep("'aria-label':'Multiplier par 10 : les chiffres glissent vers la gauche'}, '◀ × 10')", "'aria-label':'Multiplier par 10 : les chiffres glissent vers la gauche'}, ico('gauche'), ' × 10')")
rep("'aria-label':'Diviser par 10 : les chiffres glissent vers la droite'}, '÷ 10 ▶')", "'aria-label':'Diviser par 10 : les chiffres glissent vers la droite'}, '÷ 10 ', ico('versDroite'))")
rep("{'aria-label':'Glisser le nombre du bas vers la gauche'}, '◀ Gauche')", "{'aria-label':'Glisser le nombre du bas vers la gauche'}, ico('gauche'), ' Gauche')")
rep("{'aria-label':'Glisser le nombre du bas vers la droite'}, 'Droite ▶')", "{'aria-label':'Glisser le nombre du bas vers la droite'}, 'Droite ', ico('versDroite'))")
rep("{'aria-label':'Glisser le nombre du bas vers la gauche'}, '◀')", "{'aria-label':'Glisser le nombre du bas vers la gauche'}, ico('gauche'))")
rep("{'aria-label':'Glisser le nombre du bas vers la droite'}, '▶')", "{'aria-label':'Glisser le nombre du bas vers la droite'}, ico('versDroite'))")
rep("vite.append(carte('go', '▶', ", "vite.append(carte('go', ico('joue'), ")
rep("bascule(ctl, e, 'zoom', '🔍 Zoom', () => maj())", "bascule(ctl, e, 'zoom', [ico('loupe'), ' Zoom'], () => maj())")
# démarrer : la feuille retrouve sa taille, les robots voient le nouveau bureau
rep("(d.outils || []).forEach(o => fenOutil(o.id, o.lieu === 'table' ? 'table' : 'ici')); vueTable = !!d.table;",
    "(d.outils || []).forEach(o => fenOutil(o.id, o.lieu === 'table' ? 'table' : 'ici')); vueTable = !!d.table; if(d.feuille){ if(ORD.includes(d.feuille.etat)) FE.etat = d.feuille.etat; FE.h = Number(d.feuille.h) || 0; if(ouverts.some(o => o.id === d.feuille.actif)) FE.actif = d.feuille.actif; }")
rep("if(TEST) Object.assign(window.__P, {OUTILS, fenOutil, ouverts, range, etats, vue:t => { vueTable = !!t; range(); }});",
    "if(TEST) Object.assign(window.__P, {OUTILS, fenOutil, fermeOutil, ouverts, range, etats, FE, suis, modeF, POUR, vue:t => { vueTable = !!t; range(); }});")
rep("table:vueTable, outils:ouverts.map(o => ({id:o.id, lieu:o.lieu})), etats}))", "table:vueTable, outils:ouverts.map(o => ({id:o.id, lieu:o.lieu})), etats, feuille:{etat:FE.etat, h:FE.h, actif:FE.actif}}))")

# ───────── 2. le moteur prévient les vues ─────────
rep("  const serre = () => { const M = $('milieu'); sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;",
    "  const serre = () => { const M = $('milieu'); if(lie.tasse()) return;\n    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;")
rep("$('outils').hidden = false; $('next').hidden = true; S.bon = undefined; S.at = null; },", "$('outils').hidden = false; $('next').hidden = true; S.bon = undefined; S.at = null; lie.page(); },")
rep("    choix(list, bon){ S.bon = bon; $('ans').textContent = ''; $('ans').className = '';", "    choix(list, bon){ S.bon = bon; $('ans').textContent = ''; $('ans').className = ''; if(bon !== undefined){ lie.pari = true; lie.sale(); }")
rep("if(bon !== undefined && o.v !== bon) b.classList.add('pasbon'); S.juste = o.v === bon; res(o.v); };", "if(bon !== undefined && o.v !== bon) b.classList.add('pasbon'); S.juste = o.v === bon; lie.pari = false; lie.sale(); res(o.v); };")

# ───────── 3. les dessins de la leçon publient leur quantité ─────────
PRIS = "x => x.classList.contains('pris')"
rep("const g = s('g', {class:'unites'}), M = {g, parts:[], F:[], touche:null, n:o.n || 1, U:o.U || 1, o};",
    "const g = s('g', {class:'unites pubq'}), M = {g, parts:[], F:[], touche:null, n:o.n || 1, U:o.U || 1, o}; g.__q = () => ({a:M.parts.filter(" + PRIS + ").length, b:M.n, tout:M.U});")
apres("      M.touche = p => { if(libre) prendre(p, !p.classList.contains('pris')); };",
      "\n      M.g.__r = (a, b) => { if(!libre) return false; if(o.fixe){ const k = a*M.n/b; if(!Number.isInteger(k) || k < 0 || k > M.parts.length) return false; M.colorie(k); return true; }\n        if(b < 1 || b > 12 || a < 0 || a > (o.multi ? 4 : 1)*b) return false; S.at.pose(b, a); return true; };")
rep("const touchePour = (S, Fs, k) => new Promise(res => { S.svg.classList.add('touche'); S.cible = {k}; Fs.forEach(F => { F.touche = part => { prendre(part, !part.classList.contains('pris')); if(Fs.reduce((t, X) => t + compte(X), 0) === k){ Fs.forEach(X => X.touche = null); res(); } }; }); });",
    "const touchePour = (S, Fs, k) => new Promise(res => { S.svg.classList.add('touche'); S.cible = {k}; const fini = () => { if(Fs.reduce((t, X) => t + compte(X), 0) !== k) return; Fs.forEach(X => X.touche = null); S.svg.__r = null; res(); };\n  Fs.forEach(F => { F.touche = part => { prendre(part, !part.classList.contains('pris')); fini(); }; });\n  S.svg.__r = (a, b) => { const P = Fs.flatMap(F => F.parts), n = Fs[0].n || Fs[0].parts.length, q = a*n/b; if(!Number.isInteger(q) || q < 0 || q > P.length) return false; P.forEach((part, i) => prendre(part, i < q)); fini(); return true; }; });")
rep("  S.glisse(x => { if(!libre) return; i = Math.max(0, Math.min(T, Math.round((x - X0)/W*T))); maj(); }); maj();\n  const A = {i:() => i, pose(v){ i = v; maj(); }, ok:() => i === o.but, gagne(){ A.pose(o.but); }, rate(){ A.pose(o.but > 1 ? o.but - 1 : o.but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*(T + 1))); }, fige(){ libre = false; }};",
    "  S.glisse(x => { if(!libre) return; i = Math.max(0, Math.min(T, Math.round((x - X0)/W*T))); maj(); }); maj();\n  if(!o.etiq || o.pile || o.q){ g.classList.add('pubq'); g.__q = () => Object.assign(o.q ? o.q(i) : {a:i, b:o.n}, {secret:!o.lire && libre}); g.__r = (a, b) => { const v = o.q ? o.de(a, b) : a*o.n/b; if(!libre || !Number.isInteger(v) || v < 0 || v > T) return false; i = v; maj(); return true; }; }\n  const A = {i:() => i, pose(v){ i = v; maj(); }, ok:() => i === o.but, gagne(){ A.pose(o.but); }, rate(){ A.pose(o.but > 1 ? o.but - 1 : o.but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*(T + 1))); }, fige(){ libre = false; lie.sale(); }};")
rep("  o.pts.forEach(([i, lab], q) => g.append(s('path', {d:`M${px(i)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(i), y - 40 - (q % 2 ? 28 : 0), lab, 'etiq', 20)));\n  S.svg.append(g); return g; }",
    "  o.pts.forEach(([i, lab], q) => g.append(s('path', {d:`M${px(i)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(i), y - 40 - (q % 2 ? 28 : 0), lab, 'etiq', 20)));\n  if(!o.etiq){ g.classList.add('pubq'); g.__q = () => o.pts.map(([i]) => ({a:i, b:o.n})); }\n  S.svg.append(g); return g; }")
apres("  const c = S.compteur({min:1, max:o.max || 6, val:1, mot:'morceaux par part', on:v => { k = v; maj(); }});",
      "\n  S.svg.__r = (x, y) => { const v = y/b; if(x*b !== a*y || !Number.isInteger(v) || v < 1 || v > (o.max || 6)) return false; c.set(v); return true; };")
rep("function pieces(S, list, x, y, mot, larg){ const w = Math.min(58, (larg || 300)/list.length), k = Math.min(1.45, w/40), x0 = x - (list.length - 1)*w/2; list.forEach((c, i) => S.svg.append(piece(x0 + i*w, y, c, k))); if(mot) S.svg.append(tx(x, y + 28*k + 22, mot, 'etiq', 18)); }",
    "function pieces(S, list, x, y, mot, larg){ const w = Math.min(58, (larg || 300)/list.length), k = Math.min(1.45, w/40), x0 = x - (list.length - 1)*w/2, G = s('g', {class:'pubq'}); G.__q = () => ({a:list.reduce((p, c) => p + c, 0), b:100, u:'€'}); S.svg.append(G);\n  list.forEach((c, i) => G.append(piece(x0 + i*w, y, c, k))); if(mot) G.append(tx(x, y + 28*k + 22, mot, 'etiq', 18)); }")
rep("function monnaie(S, o){ const zone = s('g'); S.svg.append(zone);", "function monnaie(S, o){ const zone = s('g', {class:'pubq'}); S.svg.append(zone);")
rep("rate(){ A.pose(o.but + 10); }, hasard(){ A.pose(5*Math.floor(Math.random()*30)); }, fige(){ libre = false; }};",
    "rate(){ A.pose(o.but + 10); }, hasard(){ A.pose(5*Math.floor(Math.random()*30)); }, fige(){ libre = false; lie.sale(); }};\n  zone.__q = () => ({a:total(), b:100, u:'€', secret:!o.lire && libre}); zone.__r = (a, b) => { const c = a*100/b; if(!libre || !Number.isInteger(c) || c < 0) return false; const av = tasP.slice(); A.pose(c); if(total() !== c){ tasP = av; maj(); return false; } return true; };")
rep("function grille(o){ const g = s('g', {class:'grille'}), G = {g, niv:o.niv || 0, n:o.n || 0};",
    "function grille(o){ const g = s('g', {class:'grille pubq'}), G = {g, niv:o.niv || 0, n:o.n || 0}; g.__q = () => G.niv === 0 ? {a:0, b:1, tout:1} : o.cases ? {a:o.cases.length, b:100, tout:1} : G.niv === 1 && G.n % 10 === 0 ? {a:G.n/10, b:10, tout:1} : {a:G.n, b:100, tout:1};")
rep("  if(mot !== '') g.append(tx(X + W/2, y + 104, mot || pc + ' %', 'etiq', 26)); S.svg.append(g); return g; }",
    "  if(mot !== '') g.append(tx(X + W/2, y + 104, mot || pc + ' %', 'etiq', 26)); g.classList.add('pubq'); g.__q = () => ({a:pc, b:100}); S.svg.append(g); return g; }")
rep("function prix(S, N, b, a, u){ u = u || ' €'; const F = barre({x:20, y:112, w:300, h:76, n:b});", "function prix(S, N, b, a, u){ u = u || ' €'; const F = barre({x:20, y:112, w:300, h:76, n:b}); F.g.classList.add('pubq'); F.g.__q = () => ({a, b, tout:1, de:N, du:u.trim()});")
rep("  S.svg.append(g); return {g, px}; }", "  g.classList.add('pubq'); g.__q = () => ({a:Math.round(bout*10), b:10, u:'cm'}); S.svg.append(g); return {g, px}; }")
rep("const tas = (S, N, g, k) => { const z = s('g', {class:'jetons'}); S.svg.append(z);", "const tas = (S, N, g, k) => { const z = s('g', {class:'jetons pubq'}); z.__q = () => ({a:k, b:g, tout:1, de:N}); S.svg.append(z);")
apres("  c = S.compteur({min:1, max:Math.min(12, o.N), val:1, mot:'groupes', on:v => { g = v; pris.clear(); maj(); }});",
      "\n  zone.classList.add('pubq'); zone.__q = () => ({a:pris.size, b:g, tout:1, de:o.N}); zone.__r = (a, b) => { if(!libre || o.N % b || b > Math.min(12, o.N) || a < 0 || a > b) return false; A.pose(b, a); return true; };")
rep("X.parts.forEach((part, i) => prendre(part, u*b + i < a)); S.svg.append(X.g); P.push(X); } return P; }", "X.parts.forEach((part, i) => prendre(part, u*b + i < a)); X.g.dataset.q = 'p'; S.svg.append(X.g); P.push(X); } return P; }")
rep("G.append(tx(X + 4, y + 62, '0', 'etiq doux', 14), tx(X + W - 14, y + 62, '1 kg', 'etiq doux', 14), tx(170, y - 10, mot, 'etiq', 19)); S.svg.append(G); return G; }",
    "G.append(tx(X + 4, y + 62, '0', 'etiq doux', 14), tx(X + W - 14, y + 62, '1 kg', 'etiq doux', 14), tx(170, y - 10, mot, 'etiq', 19)); G.classList.add('pubq'); G.__q = () => ({a:g, b:1000, u:'kg'}); S.svg.append(G); return G; }")
rep("function balance(S, o){ const zone = s('g'), ecran = tx(170, 276, '', 'ecranB', 26); let tasP = [], libre = true, vu = !!o.lire; const total = () => tasP.reduce((x, y) => x + y, 0);",
    "function balance(S, o){ const zone = s('g', {class:'pubq'}), ecran = tx(170, 276, '', 'ecranB', 26); let tasP = [], libre = true, vu = !!o.lire; const total = () => tasP.reduce((x, y) => x + y, 0); zone.__q = () => ({a:total(), b:1000, u:'kg', secret:!vu});")
rep("hasard(){ A.pose(5*Math.floor(Math.random()*80)); }, fige(){ libre = false; vu = true; maj(); }};",
    "hasard(){ A.pose(5*Math.floor(Math.random()*80)); }, fige(){ libre = false; vu = true; maj(); }};\n  zone.__r = (a, b) => { const g = a*1000/b; if(!libre || !Number.isInteger(g) || g < 0 || g > 2000) return false; A.pose(g); return total() === g; };")
rep("const dixBarres = (S, n) => { const U = barre({x:20, y:78, w:300, h:54, n:10}), V = barre({x:20, y:168, w:300, h:54, n:10});", "const dixBarres = (S, n) => { const U = barre({x:20, y:78, w:300, h:54, n:10}), V = barre({x:20, y:168, w:300, h:54, n:10}); U.g.dataset.q = V.g.dataset.q = 'd';")
rep("let d = o.d || 1, pris = new Set(Array.from({length:o.c || 0}, (_, i) => i)), libre = !!o.libre, cp = null; S.svg.append(g);", "let d = o.d || 1, pris = new Set(Array.from({length:o.c || 0}, (_, i) => i)), libre = !!o.libre, cp = null; S.svg.append(g); g.classList.add('pubq'); g.__q = () => ({a:a*pris.size, b:b*d});")
rep("const repere = (S, x10, max) => { const X = 30 + 280*x10/(10*max); S.svg.append(s('path', {d:`M${X},204 l-8,14 l16,0Z`, class:'marque'}), tx(X, 240, dec(x10), 'etiq fh', 19)); };",
    "const repere = (S, x10, max) => { const X = 30 + 280*x10/(10*max), G = s('g', {class:'pubq'}, s('path', {d:`M${X},204 l-8,14 l16,0Z`, class:'marque'}), tx(X, 240, dec(x10), 'etiq fh', 19)); G.__q = () => ({a:x10, b:10}); S.svg.append(G); };")
# les litres : la bouteille arrive toute seule dans la barre des vues
rep("X = barre({x:20, y, w:250, h:L === 1 ? 60 : 58, n:10}); S.svg.append(X.g,", "X = barre({x:20, y, w:250, h:L === 1 ? 60 : 58, n:10}); X.g.dataset.q = 'L'; S.svg.dataset.u = 'L'; S.svg.append(X.g,")
rep("opts:['Oui', 'Non'], bon:assez ? 'Oui' : 'Non', apres:() => B2(S, [v.a1, v.b1], [v.a2, v.b2]),", "opts:['Oui', 'Non'], bon:assez ? 'Oui' : 'Non', apres:() => { S.svg.dataset.u = 'L'; B2(S, [v.a1, v.b1], [v.a2, v.b2]); },")

# ───────── 5. troisième lot d'outils : tableau jusqu'aux millièmes, bouteille, unités ─────────
apres("O2.forEach(O => { const i = OUTILS.findIndex(x => x.id === O.id); if(i >= 0) OUTILS[i] = O; else OUTILS.push(O); });\n", lis('outils3.js'))
rep("['tableau', 'carre', 'convert', 'glisse', 'arrondir']]", "['tableau', 'carre', 'convert', 'glisse', 'unites', 'arrondir']]")
rep("const piz = o.forme === 'pizza', B = o.box || {x:20, y:10, w:300, h:270}, mot = piz ? 'Pizza' : 'Tablette';",
    "const piz = ROND(o.forme), B = o.box || {x:20, y:10, w:300, h:270}, mot = o.forme === 'bouteille' ? 'Bouteille' : piz ? 'Pizza' : 'Tablette';")
rep("F = pizza({cx, cy, r, n:M.n});", "F = o.forme === 'bouteille' ? bouteille({cx, cy, r, n:M.n}) : pizza({cx, cy, r, n:M.n});")
rep("atelier(o){ o = o || {}; const piz = o.forme === 'pizza', M = unites({forme:piz ? 'pizza' : 'barre'});",
    "atelier(o){ o = o || {}; const piz = ROND(o.forme), M = unites({forme:piz ? o.forme : 'barre'});")
rep("mot:o.multi ? 'parts par ' + (piz ? 'pizza' : 'tablette') : 'parts', on:n => M.coupe(n)})", "mot:o.multi ? 'parts par ' + OBJ(o.forme) : 'parts', on:n => M.coupe(n)})")
rep("mot:piz ? 'pizzas' : 'tablettes', on:u => M.set(u)})", "mot:OBJ(o.forme) + 's', on:u => M.set(u)})")
rep("const OBJ = x => x === 'pizza' ? 'pizza' : 'tablette';\nconst pForme = d => po('forme', 'Objet', ['barre', 'pizza'], d, OBJ);",
    "const OBJ = x => x === 'pizza' ? 'pizza' : x === 'bouteille' ? 'bouteille' : 'tablette';\nconst pForme = d => po('forme', 'Objet', ['barre', 'pizza', 'bouteille'], d, OBJ);")
rep("const une = (S, forme, n) => { const F = forme === 'pizza' ? pizza({cx:170, cy:140, r:118, n}) : barre({x:20, y:105, w:300, h:80, n});",
    "const une = (S, forme, n) => { const F = forme === 'pizza' ? pizza({cx:170, cy:140, r:118, n}) : forme === 'bouteille' ? bouteille({cx:170, cy:146, r:126, n}) : barre({x:20, y:105, w:300, h:80, n});")
rep("const multi = a > b, obj = forme === 'pizza' ? 'pizza' : 'tablette', A = S.atelier({forme, multi});", "const multi = a > b, obj = OBJ(forme), A = S.atelier({forme, multi});")
rep("S.ask(`En bas, ${b} : coupe ${multi ? 'chaque ' + obj + ' ' : ''}en ${b} parts.`);", "S.ask(`En bas, ${b} : ${forme === 'bouteille' ? 'partage' : 'coupe'} ${multi ? 'chaque ' + obj + ' ' : ''}en ${b} parts.`);")
rep("(v.a > v.b ? `Oui. Chaque ${o} coupée en ${v.b}. Tu prends ${v.a} parts : plus qu’une ${o}.`", "(v.a > v.b ? `Oui. Chaque ${o} ${COUPEE(v.forme)} en ${v.b}. Tu prends ${v.a} parts : plus qu’une ${o}.`")
rep("p('a', 'Parts mangées', 1, v => v.b, 3), pForme('pizza')]", "p('a', 'Parts prises', 1, v => v.b, 3), pForme('pizza')]")
rep("S.ask(`Tu manges ${plu(a, 'part')}. Touche-les.`);", "S.ask(`Tu ${v.forme === 'bouteille' ? 'bois' : 'manges'} ${plu(a, 'part')}. Touche-les.`);")
rep("S.ask(`Tu as mangé ${plu(a, 'part')}.`, true);", "S.ask(`Tu as ${v.forme === 'bouteille' ? 'bu' : 'mangé'} ${plu(a, 'part')}.`, true);")
# les outils « Couper et prendre » et « Plus grand que 1 » : la bouteille en plus
rep("const F = e.forme === 'pizza' ? pizza({cx:170, cy:100, r:94, n:e.n}) : barre({x:14, y:50, w:312, h:100, n:e.n}); svg.append(F.g);",
    "const F = e.forme === 'pizza' ? pizza({cx:170, cy:100, r:94, n:e.n}) : e.forme === 'bouteille' ? bouteille({cx:170, cy:102, r:96, n:e.n}) : barre({x:14, y:50, w:312, h:100, n:e.n}); svg.append(F.g);")
rep("const C = [seg(ctl, e, 'forme', [['barre', 'Tablette'], ['pizza', 'Pizza']], () => maj()), pas(ctl, e, 'n', 'Parts', 'b', 2, 12, () => maj())];",
    "const C = [seg(ctl, e, 'forme', FORMES, () => maj()), pas(ctl, e, 'n', 'Parts', 'b', 2, 12, () => maj())];")
rep("const {a, d} = e, q = Math.floor(a/d), r = a % d, o = e.forme === 'pizza' ? 'pizza' : 'tablette';", "const {a, d} = e, q = Math.floor(a/d), r = a % d, o = OBJ(e.forme);")
rep("<p>Chaque ${o} est coupée en <b class=\"lb\">${d}</b>.", "<p>Chaque ${o} est ${COUPEE(e.forme)} en <b class=\"lb\">${d}</b>.")
rep("const C = [seg(ctl, e, 'forme', [['barre', 'Tablette'], ['pizza', 'Pizza']], () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => 4*e.d, () => maj()),",
    "const C = [seg(ctl, e, 'forme', FORMES, () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => 4*e.d, () => maj()),")
rep("d:'Quand le haut dépasse le bas : il faut plusieurs tablettes.'", "d:'Quand le haut dépasse le bas : il faut plusieurs tablettes, pizzas ou bouteilles.'")

# ───────── 6. nombres négatifs : multiplier et diviser (la règle des signes, par le sens) ─────────
avant("  /* 9. Dans sa vie. */\n  async S => { await qcm(S, {ico:'🛗',", r"""  /* 8 bis. Multiplier par un négatif : plusieurs reculs. Puis « moins fois moins », par la suite qui continue. */
  async S => { await qcm(S, {ico:'💸', q:'Tu dois 2 € à 3 copains. Ton compte passe de 0 € à…', opts:['−6 €', '6 €', '−5 €'],
      apres:() => { const L = axeR(S, -8, 4); L.pt(0); L.pt(-6); L.saut(0, -2, '− 2'); L.saut(-2, -4, '− 2'); L.saut(-4, -6, '− 2'); },
      oui:'3 × (−2) = −6. Trois reculs de 2. Plus fois moins : moins.'});
    S.vide(); const suite = fin => () => [['3 × (−2) = −6', 0], ['2 × (−2) = −4', 0], ['1 × (−2) = −2', 0], ['0 × (−2) = 0', 0], ['(−1) × (−2) = ' + fin, 1]].forEach(([t, gras], i) => S.svg.append(tx(170, 62 + i*46, t, gras ? 'etiq fh' : 'etiq', gras ? 27 : 23)));
    await qcm(S, {q:'Regarde la suite. La dernière ligne donne…', opts:['2', '−2', '−3'], avant:suite('?'), apres:suite('2'),
      oui:'À chaque ligne, le résultat monte de 2 : −6, −4, −2, 0… puis 2. Moins fois moins : plus. Dans ta vie : on t’efface une dette de 2 €, tu gagnes 2 €.'});
    S.vide(); await qcm(S, {ico:'🤝', q:'Une dette de 6 €, partagée entre 3 amis. Chacun porte…', opts:['−2 €', '2 €', '−3 €'],
      apres:() => { const L = axeR(S, -8, 4); L.pt(-6); L.pt(-2); },
      oui:`−6 ÷ 3 = −2. Diviser suit la même règle des signes que multiplier. Et −${fr(6, 3)} est une fraction négative : elle vaut −2.`}); },
""")
avant("];\nPLUS.push({id:'relatifs',", "  ,S => { const q = pick([{q:'3 × (−4) =', o:['−12', '12', '−1']}, {q:'(−2) × (−5) =', o:['10', '−10', '−7']}, {q:'−8 ÷ 2 =', o:['−4', '4', '−6']}, {q:'(−9) ÷ (−3) =', o:['3', '−3', '−12']}, {q:'5 × (−3) =', o:['−15', '15', '2']}]); return qcm(S, {q:q.q, opts:q.o}); }\n")
rep("'Additionner, c’est se déplacer. Ajouter un négatif : reculer.', ", "'Additionner, c’est se déplacer. Ajouter un négatif : reculer.', 'Multiplier, diviser : plus fois moins donne moins. Moins fois moins donne plus.', ")

# ───────── 6 bis. QUATRE CHAPITRES DE PLUS : entiers et reste, hausses et baisses, fractions négatives, nombre caché ─────────
avant("/* Le chemin complet, rangé en parties.", lis('c-mixte.js') + "\n" + lis('c-evolution.js') + "\n" + lis('c-fracneg.js') + "\n" + lis('c-cache.js') + "\n" + lis('c-vie2.js') + "\n")
rep("q:`Tu manges ${fr(1, 4)} de la pizza, ton ami en mange ${frp(1, 2, '.')} Il reste…`, opts:[fr(1, 4), fr(2, 6), fr(3, 4)], dit:'Un quart + deux quarts : trois quarts mangés. Il reste un quart.'", "q:'Tu manges un quart de pizza. Ton ami, la moitié. Il reste…', opts:[fr(1, 4), fr(2, 6), fr(3, 4)], dit:'Un quart + deux quarts : trois quarts. Il reste un quart.'")
rep("q:`2 pizzas. Chacun mange ${fr(1, 4)} de pizza. Pour combien de personnes ?`", "q:'2 pizzas. Chacun en mange un quart. Pour combien de personnes ?'")
rep("q:`Il reste ${fr(1, 2)} tablette. Tu en donnes la moitié. Quelle part de la tablette entière ?`", "q:'Tu as une demi-tablette. Tu en donnes la moitié. Quelle part de la tablette entière ?'")
rep("d:'Le bilan : 8 situations, sans aide', scenes:[], defi:() => shuffle(VIE).slice(0, 8).map(q => S => qcm(S, q))", "d:'Le bilan : 8 situations au hasard, sans aide', scenes:[], defi:() => tireVie().map(q => S => qcm(S, q))")
rep("['Un nombre, plusieurs écritures', ['division', 'pourcent', 'quantite']],", "['Un nombre, plusieurs écritures', ['division', 'mixte', 'pourcent', 'quantite']],")
rep("['Plus loin', ['proportion', 'relatifs', 'puissances', 'brevet']],", "['Plus loin', ['proportion', 'evolution', 'relatifs', 'fracneg', 'puissances', 'cache', 'brevet']],")

# ───────── 7. la description de la page ─────────
rep("On coupe des tablettes et des pizzas, on partage,", "On coupe des tablettes, des pizzas et des bouteilles, on partage,")
rep("et ouvrir une boîte de 18 outils (couper et prendre, carré de 100, droite graduée, comparer, glisse-nombre, arrondir, poser l'opération, additionner et soustraire, multiplier, diviser par une fraction, pourcentage d'un prix, proportion, nombres négatifs) dans des fenêtres qu'on déplace. Le carré de 100 se colorie avec le doigt.",
    "et ouvrir une boîte de 19 outils (couper et prendre, tableau des unités aux millièmes, carré de 100, droite graduée, comparer, glisse-nombre, changer d'unité km m cm kg g L cL, arrondir, poser l'opération, additionner et soustraire, multiplier, diviser par une fraction, pourcentage d'un prix, proportion, nombres négatifs). À côté du dessin de chaque leçon, des vues liées montrent le même nombre autrement (carré de 100, tableau, droite graduée, écritures, tablette, pizza, bouteille, pièces) : on touche une vue, tout bouge ensemble, et on peut couper le lien. Les outils ouverts suivent le nombre de la leçon. Sur téléphone ils s'ouvrent dans une feuille en bas de l'écran ; sur grand écran, dans des fenêtres côte à côte.")
rep("   Quand on ouvre des outils, l'écran devient un bureau : la leçon et chaque outil sont des fenêtres rangées côte à côte.",
    "   Quand on ouvre des outils sur un grand écran, la leçon et chaque outil sont des fenêtres rangées côte à côte. Sur un téléphone, les outils vivent dans une feuille en bas.\n   À côté du dessin de la leçon, des vues liées montrent le même nombre autrement.")

rep("PLUS.push({id:'relatifs', t:'En dessous de zéro', d:'−3 °C · les nombres négatifs', scenes:CRE, defi:DRE, seuil:4,", "PLUS.push({id:'relatifs', t:'En dessous de zéro', d:'−3 °C · les nombres négatifs', scenes:CRE, defi:DRE, seuil:5,")

rep("Les outils ouverts suivent le nombre de la leçon.", "Les vues s'adaptent : une vue qui manque de place devient une bande qu'on fait glisser (7,4 : sept carrés et un morceau), se replie au-delà de 12 unités, grandit quand il y a de la place, et s'ouvre en grand d'un toucher. Les outils ouverts suivent le nombre de la leçon. À la fin de chaque chapitre, deux exercices : « Refais-le ici » (un exemple ou un calcul reste affiché, on refait la même quantité soi-même dans un autre dessin, puis on finit deux phrases) et « Coup d'œil » (dix paires : pareil ou pas pareil, sans chrono).")

# ───────── 7 bis. OUTILS QUI SUIVENT 7,4 : la Droite a une fenêtre qui avance, le Carré de 100 a des carrés entiers ─────────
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
"""    const C = [pas(ctl, e, 'n', 'Colonnes', 'h', 0, 100, () => maj(), {pas:10, aff:x => Math.floor(x/10)}), pas(ctl, e, 'n', 'Carreaux', 'c', 0, 100, () => maj(), {aff:x => x % 10}), pas(ctl, e, 'u', 'Carrés entiers', '', 0, 9, () => maj())];""")
rep("""V.onclick = () => { e.n = 0; e.cases = null; maj(); }; ctl.append(R, V); maj(); }},""", """V.onclick = () => { e.n = 0; e.u = 0; e.cases = null; maj(); }; ctl.append(R, V); maj(); }},""")

# ───────── 8. les ponts entre les dessins : « Refais-le ici » et « Coup d'œil » ─────────
avant('/* ═════════ DÉMARRER (et retrouver sa place', lis('ponts.js') + '\n' + lis('ponts2.js') + '\n')

# ───────── 9. l'aide : le bouton « ? », les bulles, le tour ─────────
# ───────── 8 bis. après la réponse, la page tient dans l'écran : le haut du dessin ne sort plus ─────────
rep("if(M.scrollHeight > M.clientHeight + 6) sv.classList.add('petit'); };", """if(M.scrollHeight > M.clientHeight + 6) sv.classList.add('petit');
    /* encore trop haut une fois l'explication affichée : les réponses déjà données s'effacent (sauf s'il y a une erreur à voir), puis le dessin rétrécit juste ce qu'il faut */
    serreFin(M); };
  lie.fin = () => serreFin($('milieu'));""")
rep("  const serre = () => { const M = $('milieu'); if(lie.tasse()) return;", """  /* le tableau ouvert sous le dessin montre déjà les mêmes chiffres : l'explication ne les redit pas, et le dessin garde sa place (sauf si le détail en dit plus : « 2 dixièmes : 20 centimes ») */
  const dbl = () => { const N = $('note'), d = N.querySelector('.lect .dec'); if(!d) return; const v = parseFloat(d.textContent.replace(/\\s/g, '').replace(',', '.')), q = lie.D.length === 1 ? lie.D[0] : null, oui = !!(q && !N.querySelector('.lect').textContent.includes(':') && lie.cartes.tableau && !lieEl.hidden && !lieEl.classList.contains('cote') && !lie.voile() && Math.abs(q.a/q.b - v) < 1e-9); N.classList.toggle('double', oui); sv.classList.toggle('petit', !oui); }; lie.dbl = dbl;
  const serreFin = M => { if(!$('note').textContent) return; let d = M.scrollHeight - M.clientHeight; if(d > 6){ $('ans').classList.add('court'); d = M.scrollHeight - M.clientHeight; } if(d > 6){ const hs = sv.getBoundingClientRect().height; if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.55, hs - d)) + 'px'; } };
  const serre = () => { const M = $('milieu'); if(lie.tasse()){ serreFin(M); return; }""")
# ───────── 8 ter. jamais de texte qui part tout seul (retour du 20/12 : « c'est passé à la suite sans que je clique ») ─────────
rep("S.ask('Pas juste. Recommence.'); await S.wait(1700);", "S.ask('Pas juste.'); await S.suite('Recommencer');")
rep("      await S.wait(1900); a.forEach(x => x.hum('neutre').dit('')); F.coupe(n); c.bloque(false); S.ask(but); }", "      await S.suite('Recommencer'); a.forEach(x => x.hum('neutre').dit('')); F.coupe(n); c.bloque(false); S.ask(but); }")
rep("S.ask('Pas assez de parts. Recommence.'); }", "S.ask('Pas assez de parts.'); }")
rep("else S.ask('Il reste des parts. Recommence.');", "else S.ask('Il reste des parts.');")
avant('/* ═════════ DÉMARRER (et retrouver sa place', lis('aide.js') + '\n')
rep("proportions, nombres négatifs, puissances de 10. Une révision", "proportions, nombres négatifs, puissances de 10, nombres mixtes (2 et 1/4), hausses et baisses en pourcentage (coefficient 1,2 ou 0,8), fractions négatives, opposé et inverse, nombre caché (équation à une étape). Un bilan « dans la vraie vie » tire 8 situations mélangées parmi une centaine (argent, cuisine, temps, mesures, téléphone). Un bouton « ? » ouvre l'aide : on touche un bouton, un dessin ou un outil et une bulle dit ce que c'est, sans donner la réponse ; « Le tour » montre tout l'écran, une bulle après l'autre. Un bouton « Lecture facile » écarte les lettres et les mots. Une révision")

rep("function demarre(d){ d = d || {}; accueil();", "function demarre(d){ d = d || {}; accueil(); AIDE.depart();")
rep("if(html.includes('class=\"lect\"')) sv.classList.add('petit');", "if(html.includes('class=\"lect\"')){ sv.classList.add('petit'); dbl(); }")
# ───────── 10. le robot qui écoute : en mode essai, la voix se tait, sauf si l'adresse dit « voix » ─────────
rep("function dire(html){ if(!save.voix || !window.speechSynthesis || TEST || reglOuvert) return;", "let direT = -1e9, gesteT = 0; ['pointerdown', 'keydown'].forEach(n => addEventListener(n, () => { gesteT = performance.now(); }, true));\nfunction dire(html, suite){ if(!save.voix || !window.speechSynthesis || TEST && !location.search.includes('voix') || reglOuvert) return;")
# la voix ne saute plus de phrase : quand l'explication arrive juste derrière la phrase du haut (les deux sont à l'écran), elle attend son tour au lieu de la couper
rep("  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); } catch(e){} }\nfunction boutonVoix()",
    "  try { const m = performance.now(); if(!(suite && m - direT < 500 && gesteT <= direT)) speechSynthesis.cancel(); direT = m; const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); } catch(e){} }\nfunction boutonVoix()")
rep("dire(html.replace(/<div class=\"(lect|fois)\">[\\s\\S]*$/, ''));", "dire(html.replace(/<div class=\"(lect|fois)\">[\\s\\S]*$/, ''), true);")

# ───────── 11. la mise en lignes : une phrase par ligne, on coupe là où on respire ─────────
avant("let jeton = 0, cur = null;", lis('typo.js') + '\n')
rep("    ask(html, muet){ $('ask').innerHTML = nb(html);", "    ask(html, muet){ $('ask').innerHTML = typo(nb(html));")
rep("$('note').className = info ? 'info' : ''; $('note').innerHTML = nb(html);", "$('note').className = info ? 'info' : ''; $('note').innerHTML = typo(nb(html));")
rep("const ecris = (txt, html) => { txt.innerHTML = nb(html); };", "const ecris = (txt, html) => { txt.innerHTML = typo(nb(html)); };")

# ───────── 12. retours du 21/12 (commentaires) : « ça coupe » et « pourquoi 3 par 3 ne marche pas » ─────────
# a) un texte ne se cache plus : si une phrase par ligne ne tient pas, les phrases se suivent (comme avant) ; puis le dessin cède un peu ; sinon une flèche dit qu'il y a une suite
rep(r"""  const serreFin = M => { if(!$('note').textContent) return; let d = M.scrollHeight - M.clientHeight; if(d > 6){ $('ans').classList.add('court');""",
    r"""  let trop = false; const hTexte = () => $('ask').offsetHeight + $('note').offsetHeight;
  const suiteBas = () => { const M = $('milieu'); M.classList.toggle('suite', M.scrollHeight - M.clientHeight - M.scrollTop > 8); };
  const serreFin = M => { let d = M.scrollHeight - M.clientHeight; if(d > 6) trop = true;
    /* pendant la question : le dessin cède un peu de place au texte, jamais plus d'un quart */
    if(!$('note').textContent){ if(d > 6 && $('play').classList.contains('fil')){ const hs = sv.getBoundingClientRect().height; if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.75, hs - d)) + 'px'; } return; }
    if(d > 6){ $('ans').classList.add('court');""")
rep(r"""  const serre = () => { const M = $('milieu'); if(lie.tasse()){ serreFin(M); return; }
    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;""",
    r"""  const serre0 = () => { const M = $('milieu'); if(lie.tasse()){ serreFin(M); return; }
    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;""")
rep(r"""    if(M.scrollHeight > M.clientHeight + 6) sv.classList.add('petit');
    /* encore trop haut""", r"""    if(M.scrollHeight > M.clientHeight + 6){ trop = true; sv.classList.add('petit'); }
    /* encore trop haut""")
rep(r"""    serreFin(M); };
  lie.fin = () => serreFin($('milieu'));""",
    r"""    serreFin(M); };
  /* une phrase par ligne tant que tout tient ; si ça déborde, les phrases se suivent avant que le dessin ne cède quoi que ce soit */
  const serre = () => { const P = $('play'), p0 = sv.classList.contains('petit'); P.classList.remove('fil'); trop = false; serre0();
    /* si se suivre ne gagne aucune ligne, on garde une phrase par ligne */
    if(trop){ const h1 = hTexte(); if(!p0) sv.classList.remove('petit'); P.classList.add('fil'); serre0(); if(hTexte() >= h1){ if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); serre0(); } } suiteBas(); };
  $('milieu').onscroll = suiteBas; lie.serre = () => { if(ici.ecran === 'play') serre(); }; if(!$('plusBas')) $('milieu').append(h('div', {id:'plusBas', 'aria-hidden':'true'}, s('svg', {viewBox:'0 0 22 12', width:22, height:12}, s('path', {d:'M2 2l9 8 9-8'}))));
  lie.fin = () => { const P = $('play'); if(!P.classList.contains('fil') && $('cadre').classList.contains('serre')){ const h1 = hTexte(); P.classList.add('fil'); if(hTexte() >= h1) P.classList.remove('fil'); else lie.tasse(); } serreFin($('milieu')); suiteBas(); };""")
# b) recoller k par k : quand ça coince, le dessin montre les paquets et celui qui coince ; la phrase dit ce qu'on voit (les parts pas prises sont marron, pas blanches)
rep(r"""function simplifie(S, a0, b0){""", r"""/* les paquets qu'on essaie de faire : un cadre par paquet ; celui qui coince est en pointillés, avec une croix au-dessus */
const paquets = (S, F, a, b, k) => { const g = s('g', {class:'paq'}), o = F.o, w = o.w/b, r = b % k, n = Math.floor(b/k);
  const cadre = (i0, m, non) => { g.append(s('rect', {x:o.x + w*i0 + 1.5, y:o.y - 9, width:w*m - 3, height:o.h + 18, rx:9, class:non ? 'non' : ''}));
    if(non){ const cx = o.x + w*(i0 + m/2), cy = o.y - 30; g.append(s('path', {d:`M${cx - 10} ${cy - 10}L${cx + 10} ${cy + 10}M${cx + 10} ${cy - 10}L${cx - 10} ${cy + 10}`, class:'croix'})); } };
  for(let j = 0; j < n; j++){ const dans = Math.max(0, Math.min(k, a - j*k)); cadre(j*k, k, !r && dans > 0 && dans < k); }
  if(r) cadre(n*k, r, true); S.svg.append(g); return g; };
function simplifie(S, a0, b0){""")
rep(r"""      if(b % k) return S.ask(`${b} parts en tout : ${k} par ${k}, ça ne tombe pas juste.`);
      if(a % k){ gt = grosTraits(S, F, b/k); return S.ask(`${plu(a, 'part')} orange : ${k} par ${k}, ça ne tombe pas juste. Un paquet aurait de l’orange et du blanc.`); }""",
    r"""      if(b % k || a % k){ const r = b % k, x = a % k; gt = paquets(S, F, a, b, k);
        return S.ask(r ? `Il reste ${plu(r, 'part')} : pas assez pour un paquet de ${k}.` : `Ce paquet est mélangé : ${x} orange, ${k - x} marron. On ne peut pas le recoller.`); }""")

# c) recoller : le dessin ne bouge pas de place, donc sur petit écran on peut le recadrer sur la tablette (elle grossit au lieu de rétrécir)
rep(r"""let a = a0, b = b0, libre = true, gt = null; const pas = [], F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g);""",
    r"""let a = a0, b = b0, libre = true, gt = null; const pas = [], F = barre({x:20, y:105, w:300, h:80}); S.svg.classList.add('stable'); S.svg.append(s('rect', {x:20, y:58, width:300, height:140, class:'reserve'}), F.g);""")

# d) retour du 21/12 au soir (« rends ces explications plus compréhensibles ») : simplifier. Chaque recollage écrit tout de suite « ÷ 2 en haut, ÷ 2 en bas » sous le dessin ;
#    l'explication finale part du geste (« recoller 2 par 2, c'est diviser par 2 ») ; le coup de pouce parle de tables, pas de « se partager »
rep(r"""      va(k); maj(); S.ask(`Recollé : ${frp(a, b, '.')} Encore possible ? Sinon, valide.`); }; });""",
    r"""      va(k); maj(); S.vif(chaine(a0, b0, pas)); S.ask(`Recollé : ${k} fois moins de parts. Encore possible ? Sinon, valide.`); }; });""")
rep(r"""  const A = {a:() => a, b:() => b, prem, chaine:() => chaine(a0, b0, pas), ok:() => !prem(),""",
    r"""  const A = {a:() => a, b:() => b, prem, k1:() => pas[0] || 2, chaine:() => chaine(a0, b0, pas), ok:() => !prem(),""")
rep(r"""indice:() => `${A.a()} et ${A.b()} se partagent tous les deux en ${A.prem()}. Recolle ${A.prem()} par ${A.prem()}.`});""",
    r"""indice:() => `${A.a()} et ${A.b()} sont tous les deux dans la table de ${A.prem()}. Recolle ${A.prem()} par ${A.prem()}.`});""")
rep(r"""S.note(i ? 'On a divisé le haut et le bas par le même nombre. La quantité n’a pas changé.' : `${fr(a, b)} = ${fr(A.a(), A.b())} Le nom le plus simple. À l’école : la fraction <b>irréductible</b>.`);""",
    r"""S.note(i ? `Recoller ${A.k1()} par ${A.k1()}, c’est diviser par ${A.k1()} : en haut et en bas. La quantité ne change pas.` : `${fr(a, b)} = ${fr(A.a(), A.b())} Le nom le plus simple. À l’école : fraction <b>irréductible</b>. On ne peut plus la réduire.`);""")

# ───────── 13. retours du 21/12 au soir : « manque-t-il des étapes ? », « comment ça le même endroit ? », « vérifie tout ce chapitre » ─────────
# a) le dessin garde la même taille pendant toute une page (avant : petit pendant la question, gros après ; gênant dans un chapitre qui dit « la quantité ne change pas »)
rep(r"""    sv.setAttribute('viewBox', '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;
    if($('note').textContent || sv.classList.contains('drag') || sv.classList.contains('stable')) try {""",
    r"""    sv.setAttribute('viewBox', sv.dataset.vb || '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;
    if(!sv.dataset.vb && ($('note').textContent || sv.classList.contains('drag') || sv.classList.contains('stable'))) try {""")
rep(r"""    vide(){ sv.textContent = ''; sv.className.baseVal = ''; sv.setAttribute('viewBox', '0 0 340 300');""",
    r"""    vide(){ sv.textContent = ''; sv.className.baseVal = ''; delete sv.dataset.vb; sv.setAttribute('viewBox', '0 0 340 300');""")
avant(r"""const chaine = (a, b, pas) => {""",
    r"""/* une page où un seul dessin se transforme : on fixe le cadre une fois pour toutes (de y0 à y1), le dessin ne change plus de taille d'une étape à l'autre */
const cadre = (S, y0, y1) => { S.svg.dataset.vb = `0 ${y0} 340 ${y1 - y0}`; S.svg.setAttribute('viewBox', S.svg.dataset.vb); };
""")
rep(r"""S.svg.append(F.g, s('rect', {x:18, y:99, width:300*a/b + 3, height:92, rx:10, class:'fantome'})); $('vif').className = 'gros';""",
    r"""S.svg.append(F.g, s('rect', {x:18, y:99, width:300*a/b + 3, height:92, rx:10, class:'fantome'})); cadre(S, 80, 210); $('vif').className = 'gros';""")
rep(r"""function recoupe(S, a, b, o){ const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); S.svg.classList.add('stable');""",
    r"""function recoupe(S, a, b, o){ const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); S.svg.classList.add('stable'); cadre(S, 80, 210);""")
rep(r"""async (S, v) => { const {a, b, k} = v, F = B1(S, a, b); $('vif').className = 'gros'; S.vif(fr(a, b));
    S.ask(`On recoupe chaque part en ${k}. Combien de parts orange ?`);""",
    r"""async (S, v) => { const {a, b, k} = v, F = B1(S, a, b); cadre(S, 80, 210); $('vif').className = 'gros'; S.vif(fr(a, b));
    S.ask(`On recoupe chaque part en ${k}. Combien de parts orange ?`);""")
rep(r"""S.svg.classList.add('stable'); S.svg.append(s('rect', {x:20, y:58, width:300, height:140, class:'reserve'}), F.g);""",
    r"""S.svg.classList.add('stable'); S.svg.append(s('rect', {x:20, y:58, width:300, height:140, class:'reserve'}), F.g); cadre(S, 58, 202);""")

# b) recoller : on VOIT d'abord les paquets (un cadre par paquet), puis ils se soudent. Avant, les parts changeaient d'un coup : le geste « recoller » ne se voyait pas.
rep(r"""  const maj = () => { if(gt){ gt.remove(); gt = null; } F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); S.vif(`${fr(a, b)}${nom(a, b)}`); };
  const va = k =>""",
    r"""  let att = null;                                   // un recollage en train de se montrer : les cadres d'abord, la soudure juste après
  const dessine = () => { att = null; if(gt){ gt.remove(); gt = null; } F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); };
  const maj = () => { dessine(); S.vif(`${fr(a, b)}${nom(a, b)}`); };
  const va = k =>""")
rep(r"""    bt.onclick = () => { if(!libre) return; if(gt){ gt.remove(); gt = null; }
      if(b % k || a % k){ const r = b % k, x = a % k; gt = paquets(S, F, a, b, k);
        return S.ask(r ? `Il reste ${plu(r, 'part')} : pas assez pour un paquet de ${k}.` : `Ce paquet est mélangé : ${x} orange, ${k - x} marron. On ne peut pas le recoller.`); }
      va(k); maj(); S.vif(chaine(a0, b0, pas)); S.ask(`Recollé : ${k} fois moins de parts. Encore possible ? Sinon, valide.`); }; });""",
    r"""    bt.onclick = () => { if(!libre) return; if(att) dessine(); if(gt){ gt.remove(); gt = null; }
      if(b % k || a % k){ const r = b % k, x = a % k; gt = paquets(S, F, a, b, k);
        return S.ask(r ? `Il reste ${plu(r, 'part')} : pas assez pour un paquet de ${k}.` : `Paquet mélangé : ${x} orange, ${k - x} marron. Impossible à recoller.`); }
      const g = gt = paquets(S, F, a, b, k); att = g; va(k); S.vif(chaine(a0, b0, pas)); S.ask(`Recollé : ${k} fois moins de parts. Encore possible ? Sinon, valide.`);
      S.wait(750).then(() => { if(att === g) dessine(); }, () => {}); }; });""")

# c) l'étape qui manquait : avant l'exercice, on n'avait vu que « 2 par 2 ». Maintenant : 2 par 2 coince sur 6/9 (on le voit), 3 par 3 marche, et on dit pourquoi (la table de 3).
rep(r"""async (S, v) => { let a = 4*v.a, b = 4*v.b; const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); $('vif').className = 'gros';
    const maj = () => { F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); S.vif(`${fr(a, b)}${nom(a, b)}`); }; maj();
    S.ask('Dans l’autre sens. Recolle les parts 2 par 2.'); await S.bouton('Recoller 2 par 2'); a /= 2; b /= 2; maj(); await S.wait(300);
    S.ask('Encore.'); await S.bouton('Recoller 2 par 2'); a /= 2; b /= 2; maj();
    S.ask('Le nom le plus simple.', true); S.note(`${fr(4*v.a, 4*v.b)} = ${fr(2*v.a, 2*v.b)} = ${fr(v.a, v.b)} Moins de parts, plus grosses. La même quantité. À l’école, on dit : <b>simplifier</b>.`); await S.suite(); }),""",
    r"""async (S, v) => { let a = 4*v.a, b = 4*v.b, F;
    const pose = () => { F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); cadre(S, 58, 202); $('vif').className = 'gros'; maj(); };
    const maj = () => { F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); S.vif(`${fr(a, b)}${nom(a, b)}`); };
    /* les paquets s'entourent, puis se soudent : on voit ce que « recoller » veut dire */
    const colle = async k => { const g = paquets(S, F, a, b, k); await S.wait(900); g.remove(); a /= k; b /= k; maj(); await S.wait(300); };
    pose(); S.ask('Dans l’autre sens. Recolle les parts 2 par 2.'); await S.bouton('Recoller 2 par 2'); await colle(2);
    S.ask('2 parts collées : 1 part plus grosse. Encore.'); await S.bouton('Recoller 2 par 2'); await colle(2);
    S.ask('Le nom le plus simple.', true); S.note(`${fr(4*v.a, 4*v.b)} = ${fr(2*v.a, 2*v.b)} = ${fr(v.a, v.b)} Moins de parts, plus grosses. La même quantité. À l’école, on dit : <b>simplifier</b>.`); await S.suite();
    /* 2 par 2 ne marche pas toujours : on le voit coincer, puis on essaie 3 par 3 */
    S.vide(); a = 6; b = 9; pose();
    S.ask(`Et ${frp(6, 9, ' ?')} Essaie 2 par 2.`); await S.bouton('Recoller 2 par 2'); const g = paquets(S, F, 6, 9, 2);
    S.ask('Ça coince : il reste 1 part toute seule. Essaie 3 par 3.'); await S.bouton('Recoller 3 par 3'); g.remove(); await colle(3);
    S.ask('3 par 3, ça tombe juste.', true); S.note(`${fr(6, 9)} = ${fr(2, 3)} 6 et 9 sont tous les deux dans la table de 3. Alors on peut recoller 3 par 3.`); await S.suite(); }),""")
rep(r"""S.note(i ? `Recoller ${A.k1()} par ${A.k1()}, c’est diviser par ${A.k1()} : en haut et en bas. La quantité ne change pas.` : `${fr(a, b)} = ${fr(A.a(), A.b())} Le nom le plus simple. À l’école : fraction <b>irréductible</b>. On ne peut plus la réduire.`);""",
    r"""S.note(i ? `Recoller ${A.k1()} par ${A.k1()}, c’est diviser par ${A.k1()} : en haut et en bas. La quantité ne change pas.` : `${fr(a, b)} = ${fr(A.a(), A.b())} Le nom le plus simple. À l’école : fraction <b>irréductible</b>.`);""")
rep(r"""return uneFois(S, simplifie(S, a, b), `Trouve le nom le plus simple de ${frp(a, b, '.')}`); }
];

/* ═════════ CHAPITRE 4""",
    r"""const A = simplifie(S, a, b); $('vif').className = 'gros'; return uneFois(S, A, `Trouve le nom le plus simple de ${frp(a, b, '.')}`); }
];

/* ═════════ CHAPITRE 4""")

# d) « Quel nombre manque ? » : celui qui ajoute au lieu de multiplier (3/4 = 7/8) reçoit une phrase pour LUI, pas la phrase de tout le monde
rep(r"""  await S.choix(o.fixe || o.bon ? list : shuffle(list), o.bon || 'b'); const ok = S.juste;
  if(o.apres){ if(!o.garde) S.svg.textContent = ''; o.apres(ok); }
  if(o.oui){ S.note((ok ? 'Oui. ' : 'Regarde. ') + o.oui, !ok); await S.suite(); }""",
    r"""  const r = await S.choix(o.fixe || o.bon ? list : shuffle(list), o.bon || 'b'), ok = S.juste;
  if(o.apres){ if(!o.garde) S.svg.textContent = ''; o.apres(ok); }
  if(o.oui){ S.note((ok ? 'Oui. ' : 'Regarde. ') + (!ok && o.non && o.non(r) || o.oui), !ok); await S.suite(); }""")
rep(r"""  oui:`En bas, ${b} devient ${b*k} : ${k} fois plus. En haut aussi : ${a} devient ${a*k}.`});
const C3 = [""",
    r"""  oui:`En bas, ${b} devient ${b*k} : ${k} fois plus. En haut aussi : ${a} devient ${a*k}.`,
  non:r => r === 'x1' ? `Tu as ajouté ${b*(k - 1)} en haut, comme en bas. Mais les parts sont ${k} fois plus petites : il en faut ${k} fois plus. ${a} devient ${a*k}.` : ''});
const C3 = [""")

# e) « le même endroit » (chapitre 4) : on dit d'abord où on est, puis que c'est aussi un demi
rep(r"""S.note(`${fr(1, 2)} et ${fr(n/2, n)} : le même endroit.`); await S.suite();""",
    r"""S.note(`Tu es sur ${frp(n/2, n, '.')} C’est aussi ${fr(1, 2)} : le milieu. Deux noms, un seul endroit sur la ligne.`); await S.suite();""")

# f) le bilan du chapitre dit aussi « diviser »
rep(r"""`Simplifier : recoller les parts. ${fr(8, 12)} = ${fr(2, 3)}`,""",
    r"""`Simplifier, c’est recoller les parts : on divise le haut et le bas par le même nombre. ${fr(8, 12)} = ${fr(2, 3)}`,""")

# g) page trop haute pendant la question : si « les phrases se suivent » ne gagne aucune ligne, le dessin cède quand même un peu (jamais plus d'un quart). Avant, il ne cédait que si les phrases se suivaient.
rep(r"""  let trop = false; const hTexte = () => $('ask').offsetHeight + $('note').offsetHeight;""",
    r"""  let trop = false, cede = false; const hTexte = () => $('ask').offsetHeight + $('note').offsetHeight;""")
rep(r"""if(!$('note').textContent){ if(d > 6 && $('play').classList.contains('fil')){""",
    r"""if(!$('note').textContent){ if(d > 6 && (cede || $('play').classList.contains('fil'))){""")
rep(r"""if(hTexte() >= h1){ if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); serre0(); } } suiteBas(); };""",
    r"""if(hTexte() >= h1){ if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); cede = true; serre0(); } } suiteBas(); };""")
rep(r"""P.classList.remove('fil'); trop = false; serre0();""", r"""P.classList.remove('fil'); trop = false; cede = false; serre0();""")

exec(lis('sect14.py'))

open(DST, 'w', encoding='utf-8').write(t)
print(n, 'remplacements,', len(t.encode('utf-8')), 'octets')
