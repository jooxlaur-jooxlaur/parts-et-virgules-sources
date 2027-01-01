# ───────── accueil, aide, barre de leçon (AOU-01…15, 20…22, 107…126, 131…150) ─────────
avant('</style>', lis('corr/ch91.css'))
avant("if(TEST) Object.assign(window.__P, {OUTILS, fenOutil,", lis('corr/ch91.js') + "\n")
# 1. les dessins des boutons
rep("""  roue:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',""",
    """  roue:'<path d="M3 7.5h9M18 7.5h3M3 16.5h3M12 16.5h9"/><circle cx="15" cy="7.5" r="2.7"/><circle cx="9" cy="16.5" r="2.7"/>',
  bougeG:'<path d="M20 12H4.5M10 6.5L4.5 12l5.500 5.500"/>', bougeD:'<path d="M4 12h15.500M14 6.500l5.500 5.500-5.500 5.500"/>',
  livre:'<path d="M12 6.500C9.500 4.800 6.500 4.500 3.500 5v13c3-.5 6-.2 8.500 1.500 2.500-1.700 5.500-2 8.500-1.500V5c-3-.5-6-.2-8.500 1.500zM12 6.500v13"/>', perso:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',""")
rep("title:'Avant'}, ico('gauche'))", "title:'Déplacer cette fenêtre à gauche'}, ico('bougeG'))")
rep("title:'Après'}, ico('versDroite'))", "title:'Déplacer cette fenêtre à droite'}, ico('bougeD'))")
rep("ico(b.dataset.mv === '1' ? 'versDroite' : 'gauche')", "(b.title = b.dataset.mv === '1' ? 'Déplacer cette fenêtre à droite' : 'Déplacer cette fenêtre à gauche', ico(b.dataset.mv === '1' ? 'bougeD' : 'bougeG'))")
# 2. l'accueil
rep("""<p class="but">Fractions et nombres à virgule. Tu coupes, tu partages, tu vois.</p>""", """<p class="but">Les fractions et les nombres à virgule, en partant de zéro.</p>
  <p class="accroche" id="accroche"><span>Tu coupes et tu partages, avec des dessins.</span><span>On te dit si c’est juste, et pourquoi.</span><span>Si tu t’arrêtes, ta page est gardée.</span></p>""")
rep("""  <div id="chaps"></div>""", """  <p class="conseil">Le plus simple : dans l’ordre.</p>
  <div id="chaps"></div>""")
rep("Plusieurs personnes ? Touche « 👤 » en haut : chacun sa progression.", "Plusieurs personnes ? Touche le prénom, en haut : chacun garde sa progression.")
bloc("function accueil(){", "/* Une séance de révision", r"""function accueil(){
  jeton++; cur = null; resteCi = -1; ici.ci = -1; ici.i = 0; if(window.speechSynthesis) speechSynthesis.cancel(); montre('home');
  const vite = $('vite'); vite.textContent = '';
  const carte = (cls, num, t, d, fn) => { const b = h('button', {class:'chap ' + cls}, h('div', {class:'num'}, num), h('div', null, h('b', null, nbT(t)), h('span', null, nbT(d)))); b.onclick = fn; return b; };
  /* le défi vient d'être réussi, mais des pages restent : elles passent d'abord. Sinon le chapitre commencé en dernier, s'il n'est pas fini ; sinon le premier pas encore réussi */
  const aFinir = CH.findIndex(C => C.id === save.reste && save.fait[C.id] && pagesQuiRestent(C).length), der = CH.findIndex(C => C.id === save.der && placeDe(C)), prochain = aFinir >= 0 ? aFinir : der >= 0 ? der : CH.findIndex(C => !save.fait[C.id]), commence = CH.some(C => save.fait[C.id]), D = dus(), P = prochain >= 0 ? placeDe(CH[prochain]) : null;
  $('accroche').hidden = commence || !!P;
  /* le jour d'une révision, elle passe devant : la suite vient après */
  if(D.length) vite.append(carte('rev prems', '↻', 'D’abord, la révision', `${D.length === 1 ? 3 : 6} questions sur ${D.length === 1 ? 'le chapitre\u00a0' + (CH.indexOf(D[0]) + 1) : plu(D.length, 'chapitre')} · pour ne pas oublier`, revision));
  if(prochain >= 0) vite.append(carte('go' + (D.length ? ' apres' : ''), ico('joue'), P ? 'Reprendre' : commence ? 'Continuer' : 'Commencer', `Chapitre ${prochain + 1} · ${aFinir >= 0 ? plu(pagesQuiRestent(CH[prochain]).length, 'page') + ' à faire' : P ? P.t : CH[prochain].t}`, () => ouvreChap(prochain)));
  const att = suivis().filter(C => !D.includes(C)).map(C => revDe(C).t).sort((a, b) => a - b)[0];
  $('proch').hidden = !att || D.length > 0; if(att) $('proch').textContent = 'Prochaine révision : ' + quand(att) + '.';
  cartesAccueil(); poseVoixAccueil();
  const box = $('chaps'); box.textContent = ''; let g = -1;
  CH.forEach((C, i) => { if(C.g !== g){ g = C.g; const ids = CH.filter(X => X.g === g), faits = ids.filter(complet).length;
      box.append(h('h2', {class:'partie'}, PARTIES[g][0], h('small', null, faits ? `${faits} sur ${ids.length}` : ''))); }
    const fait = save.fait[C.id], b = h('button', {class:'chap' + (complet(C) ? ' fait' : ''), 'data-ch':C.id}, h('div', {class:'num'}, complet(C) ? '✓' : String(i + 1))), T = h('div', null, h('b', null, nbT(C.t)), h('span', null, nbT(motSimple(C)))), pl = placeDe(C), av = avantLui(C), R = fait ? pagesQuiRestent(C).length : 0;
    if(pl) T.append(h('span', {class:'ou'}, 'Commencé : ' + pl.t)); else if(R) T.append(h('span', {class:'ou'}, 'Défi réussi · ' + plu(R, 'page') + ' à faire')); else if(!fait && av.length) T.append(h('span', {class:'av'}, nbT('Plus facile après le chapitre ' + av[0])));
    b.append(T); b.onclick = () => ouvreChap(i); box.append(b); });
}
/* les chapitres (numéros) sur lesquels celui-ci s'appuie, et qui ne sont pas encore réussis : le plus avancé d'abord */
function avantLui(C){ return ((PRE[C.id] || (C.id === 'vie' ? ['brevet'] : [])).filter(id => !save.fait[id]).map(id => CH.findIndex(X => X.id === id) + 1).filter(n => n > 0)).sort((a, b) => b - a); }
""")
rep("S.ask('Des questions de plusieurs chapitres. À toi de retrouver la bonne idée.');", "S.ask(C6.length === 1 ? `Des questions du chapitre ${CH.indexOf(C6[0]) + 1}. Tu les as déjà vues.` : 'Des questions de plusieurs chapitres. À toi de retrouver la bonne idée.');")
rep("' · mélangées · sans aide', 'etiq doux', 18)", "' · sans aide', 'etiq doux', 18)")
# 3. la leçon : les pages, l'endroit où on s'est arrêté, la fin honnête
bloc("function points(ci, i){", "function lance(X, S, ci, i){", r"""function points(ci, i){ const C = CH[ci], total = C.scenes.length + 1, box = $('points'), def = i >= total - 1; box.textContent = '';
  box.append(h('span', {class:'pnum'}, def ? (total > 1 ? 'Le défi' : 'Le bilan') : passee >= 0 && passee === i - 1 ? `Page ${i + 1} · page ${passee + 1} passée` : `Page ${i + 1} sur ${total - 1}`));
  for(let k = 0; k < total; k++){ const e = k === total - 1 ? (save.fait[C.id] ? 2 : 0) : etatPage(C, k), b = h('button', {class:k === i ? 'la' : e === 2 ? 'vu' : e === 1 ? 'vue' : '', 'aria-label':(k === total - 1 ? 'Le défi' : 'Page ' + (k + 1)) + (k === i ? ' (tu es ici)' : e === 2 ? ' (faite)' : e === 1 ? ' (vue, pas finie)' : '')});
    if(k === i) b.setAttribute('aria-current', 'step'); b.onclick = e => { e.stopPropagation(); ouvrePages(); }; box.append(b); }
  box.onclick = () => ouvrePages();
  $('prec').disabled = i <= 0; $('suiv').disabled = def; $('play').classList.toggle('defi', def); $('play').classList.toggle('outilsOK', def && (CH[ici.ci] || {}).id === 'vie'); if(def && ouverts.length) $('toutFermer').click(); barreLecon(); if(reglOuvert) dessineRegl(); }
""")
rep("ici.i = i; points(ci, i); S.vide(); S.etape = i; await lance(C.scenes[i], S, ci, i); }", "if(resteCi === ci && i > (depart || 0) && etatPage(C, i) === 2) continue; ici.i = i; marquePage(C, i, 1); gardePlace(C, i ? idPage(C, i) : null); points(ci, i); S.vide(); S.etape = i; await lance(C.scenes[i], S, ci, i); marquePage(C, i, 2); passee = -1; }")
rep("ici.i = n; points(ci, n); S.etape = 'defi';\n    const ok = await defi(S, C.defi, C.seuil);", "if(resteCi === ci && (depart || 0) < n){ fin(ci); return; } ici.i = n; if(n) gardePlace(C, 'defi'); points(ci, n); S.etape = 'defi';\n    const ok = await defi(S, C.defi, C.seuil); if(!ok && n) gardePlace(C, save.fait[C.id] ? null : 'rate');")
rep("if(ok){ save.fait[C.id] = true;", "if(ok){ if(!save.pages) save.pages = {}; if(!save.pages[C.id]) save.pages[C.id] = save.fait[C.id] ? {tout:1} : {}; save.fait[C.id] = true; gardePlace(C, null); save.reste = pagesQuiRestent(C).length ? C.id : '';")
rep("if(C.titre) $('finTitre').textContent = C.titre; else", "if(C.titre && !pagesQuiRestent(C).length) $('finTitre').textContent = C.titre; else")
rep("else { $('finTitre').textContent = 'Chapitre ' + (ci + 1) + ' réussi.'; $('finTitre').append(h('small', null, 'Tu sais maintenant :')); }", "else { const R = pagesQuiRestent(C).length; $('finTitre').textContent = R ? 'Défi réussi.' : 'Chapitre ' + (ci + 1) + ' réussi.'; $('finTitre').append(h('small', null, R ? `Il te reste ${plu(R, 'page')} à faire. Ce chapitre apprend à :` : 'Tu sais maintenant :')); }")
rep("  if(CH[ci + 1]){ const n = h('button', {class:'agir'},", "  const reste = pagesQuiRestent(C); if(reste.length){ const v = h('button', {class:'agir'}, 'Faire les pages qui restent'); v.onclick = () => ouvreReste(ci); B.append(v); }\n  if(CH[ci + 1]){ const n = h('button', {class:reste.length ? '' : 'agir'},")
# régler : la question recopiée, et on dit quand un autre nombre bouge
rep("  const v = valeurs(X, ici.ci, ici.i);\n  X.P.forEach(e => {", "  const v = valeurs(X, ici.ci, ici.i); if($('ask').textContent.trim()){ const q = h('p', {class:'rq'}); q.innerHTML = $('ask').innerHTML; q.querySelectorAll('.ecoute').forEach(x => x.remove()); q.querySelectorAll('.lexm').forEach(x => x.replaceWith(...x.childNodes)); box.append(q); } if(reglDit) box.append(h('p', {class:'rdit', role:'status'}, nbT(reglDit)));\n  X.P.forEach(e => {")
rep("function changeRegl(k, x){ const X = sceneIci(); if(!X || !X.P) return; const v = valeurs(X, ici.ci, ici.i); v[k] = x; save.regl[cle(ici.ci, ici.i)] = ajuste(X, v); garde(); jouer(ici.ci, ici.i); }",
    r"""let reglDit = '';
function changeRegl(k, x){ const X = sceneIci(); if(!X || !X.P) return; const v = valeurs(X, ici.ci, ici.i), av = Object.assign({}, v); v[k] = x; const ap = save.regl[cle(ici.ci, ici.i)] = ajuste(X, v); garde();
  /* un réglage en fait bouger un autre : on le dit */
  const autres = X.P.filter(e => typeof e !== 'string' && e.k !== k && ap[e.k] !== av[e.k]), aff = e => e.aff ? String(e.aff(ap[e.k])).replace(/<[^>]*>/g, '') : ap[e.k]; reglDit = ap[k] !== x ? 'Ce nombre ne va pas avec les autres. J’ai pris le plus proche.' : autres.length ? 'Pour que la page marche, ' + autres.map(e => `« ${e.t} » passe à ${aff(e)}`).join(', ') + '.' : '';
  jouer(ici.ci, ici.i); setTimeout(() => { if(reglOuvert) dessineRegl(); }, 60); }""")
rep("function ouvreRegl(){ reglOuvert = true;", "function ouvreRegl(){ reglOuvert = true; reglDit = '';")
rep("« Recommencer » en tire d’autres.", "« Refaire » en tire d’autres.")
# 4. la voix
rep("function dire(html, suite){ if(!save.voix ||", "function dire(html, suite){ if(!voixOK() ||")
rep("direT = m; const u = new SpeechSynthesisUtterance(t);", "direT = m; const u = new SpeechSynthesisUtterance(t); suisVoix(u, $(suite ? 'note' : 'ask'));")
rep("$('voix').append(ico(save.voix ? 'son' : 'muet')); $('voix').setAttribute('aria-label', save.voix ? 'Couper la voix' : 'Mettre la voix');", "$('voix').append(ico(voixOK() ? 'son' : 'muet')); $('voix').setAttribute('aria-label', voixOK() ? 'Couper la voix' : 'Mettre la voix');")
rep("const dit = t => { if(!save.voix ||", "const dit = t => { if(!voixOK() ||")
rep("  if(save.voix && window.speechSynthesis && (!TEST ||", "  if(voixOK() && window.speechSynthesis && (!TEST ||")
rep("lexique($('ask')); serre(); if(!muet) dire(html); }", "lexique($('ask')); ecouteBt($('ask')); serre(); if(!muet) dire(html); }")
rep("$('note').innerHTML = V.tete + typo(nb(html)); lexique($('note'));", "$('note').innerHTML = V.tete + typo(nb(html)); lexique($('note')); ecouteBt($('note'));")
# 5. les vues : seulement ce qui est déjà appris
rep("part:{dock:['pizza', 'barre', 'bouteille']}, parts:{dock:['pizza', 'barre', 'bouteille', 'droite']}, egal:{dock:['droite', 'pizza', 'bouteille']}, comparer:{dock:['droite', 'carre', 'bouteille']},",
    "part:{dock:['pizza', 'barre']}, parts:{dock:['pizza', 'barre', 'bouteille']}, egal:{dock:['droite', 'pizza', 'barre', 'bouteille']}, comparer:{dock:['droite', 'barre', 'pizza']},")
rep("const vueDe = id => VUES.find(v => v.id === id);", r"""const vueDe = id => VUES.find(v => v.id === id);
/* le chapitre où l'écriture de chaque vue s'apprend : avant, la vue n'est pas proposée */
const VUE_DES = {pizza:'part', barre:'part', bouteille:'parts', droite:'egal', carre:'virgule', tableau:'virgule', ecrit:'virgule', pieces:'centimes'}, rangCh = id => CH.findIndex(C => C.id === id), vueApprise = (id, C) => rangCh(VUE_DES[id]) <= CH.indexOf(C);
const VUE_DIT = {pizza:'Le même nombre, en parts de pizza', barre:'Le même nombre, en carrés de chocolat', bouteille:'Le même nombre, en eau dans une bouteille', droite:'Le même nombre, sur une règle', carre:'Le même nombre, en petits carreaux', tableau:'Chaque chiffre dans sa colonne', ecrit:'Le même nombre, écrit de plusieurs façons', pieces:'Le même nombre, en euros et en centimes'};""")
rep("if(!C || (lie.moi && !lie.pause)) return null; const d = LIE_CH[C.id] || {dock:[]}, m = save.lie.c[C.id] || {}, ok = L => Array.isArray(L) ? L.filter((x, i) => vueDe(x) &&", "if(!C || (lie.moi && !lie.pause) || novice()) return null; const d = LIE_CH[C.id] || {dock:[]}, m = save.lie.c[C.id] || {}, ok = L => Array.isArray(L) ? L.filter((x, i) => vueDe(x) && vueApprise(x, C) &&")
rep("cadreEl.clientWidth >= 560 ? 3 : 2; }", "cadreEl.clientWidth >= 560 ? 3 : 1; }")
rep("find(x => x !== id && !ouv.includes(x) && lie.peut(x, lie.D));", "find(x => x !== id && !ouv.includes(x) && vueApprise(x, lie.aide() || CH[0]) && lie.peut(x, lie.D));")
rep("!lie.voulu && ici.ecran === 'play' && getComputedStyle(cadreEl).flexDirection !== 'row', et =", "!lie.voulu && ici.ecran === 'play', et =")
rep("t = n > 1 ? n + ' vues cachées' : n ? '1 vue cachée' : 'Vues';", "t = n > 1 ? 'Tes vues sont rangées' : n ? 'Vue rangée : ' + ((vueDe(c.ouv[0]) || {}).c || 'dessin') : 'Voir autrement';")
rep("h('b', null, n ? 'Voir' : 'Ouvrir')", "h('b', null, n ? 'Revoir' : 'Ouvrir')")
rep("  maj(){ if(lie.plie &&", "  maj(){ if(lie.grand && document.documentElement.classList.contains('aide')) return;          // l'aide explique la vue en grand : elle reste ouverte\n    if(lie.plie &&")
rep("height:HB*f + 8, class:'veau', 'clip-path'", "height:f ? HB*f + 8 : 0, class:'veau', 'clip-path'")
rep("const id = 'vb' + (++n), f =", "const id = 'vb' + (window.__vb = (window.__vb || 0) + 1), f =")      # deux bouteilles (petite et en grand) ne partagent plus leur découpe
# petit écran : la vue touchée n'a pas la place sous le dessin ? Elle s'ouvre en grand, au lieu de se ranger toute seule.
rep("if(!c || et) lie.fermeGrand(true);", "if(!c || et && !lie.plie) lie.fermeGrand(true);")
rep("k.ouv = o; if(!k.dock.includes(id)) k.dock.push(id); lie.ecris(k); lie.maj(); }; K.append(b); });", "k.ouv = o; if(!k.dock.includes(id)) k.dock.push(id); lie.ecris(k); lie.maj(); if(!on && lie.plie) lie.ouvreGrand(id); }; K.append(b); });")
# « Lié » : rien à couper dans une leçon. Le bouton n'apparaît que si le lien est coupé (dans la boîte à outils), pour le remettre.
rep("garde(); lie.maj(); }; K.append(li); },", "garde(); lie.maj(); }; if(save.lie.off) K.append(li); },")
rep("save.lie.off ? 'Coupé' : 'Lié')", "save.lie.off ? 'Relier' : 'Lié')")
rep("ico(V.id), h('span', {class:'tnom'}, h('b', null, V.t)));", "ico(V.id), h('span', {class:'tnom'}, h('b', null, V.t), h('small', null, vueApprise(V.id, lie.aide() || CH[0]) ? VUE_DIT[V.id] : 'À partir du chapitre ' + (rangCh(VUE_DES[V.id]) + 1)))); b.disabled = !vueApprise(V.id, lie.aide() || CH[0]);")
# 6. la boîte à outils : dire où l'outil s'ouvre
rep("modeF() ? 'Touche un outil : il s’ouvre en bas de l’écran.'", "ici.ecran !== 'play' && modeF() ? 'Touche un outil : il s’ouvre en grand.' : modeF() === 'cote' ? 'Touche un outil : il s’ouvre à côté de la leçon.' : modeF() ? 'Touche un outil : il s’ouvre en bas de l’écran.'")
# 7. « Qui joue ? » : repartir de zéro, même avec un seul nom
rep("    if(P && __prof.liste.length > 1){ const sup", r"""    if(P){ const z = h('button', {class:'qzero'}, 'Repartir de zéro'); z.onclick = () => { carte.textContent = ''; const oui = h('button', {class:'qzero'}, 'Oui, tout effacer'), non = h('button', {class:'agir'}, 'Non, garder'); non.onclick = dessine;
        oui.onclick = () => { try { localStorage.setItem(cleDe(P.id), JSON.stringify({v:2, fait:{}, voix:true, regl:{}, rev:{}, aideVue:1})); } catch(e){} if(P.id === __prof.actif && !window.__invite){ fermeQui(); prendsProfil(P.id); } else dessine(); };
        carte.append(h('div', {class:'qtete'}, h('h2', null, 'Repartir de zéro ?')), h('p', {class:'qsous'}, 'Les chapitres réussis et les pages de ' + (P.nom || 'Moi') + ' seront effacés. Le nom reste.'), h('div', {class:'qbtns'}, non, oui)); }; carte.append(z); }
    if(P && __prof.liste.length > 1){ const sup""")
rep("'aria-label':'Changer le nom ou effacer ' + (P.nom || 'Moi')}, '✎');", "'aria-label':'Changer le nom, repartir de zéro ou effacer : ' + (P.nom || 'Moi')}, h('span', {'aria-hidden':'true'}, '✎'), h('small', null, 'Changer'));")
rep("const faitsDe = v => Object.keys((v && v.fait) || {}).filter(k => v.fait[k]).length;", "const faitsDe = v => CH.filter(C => v && v.fait && v.fait[C.id] && !resteChez(C, v)).length, commenceChez = v => !!v && [v.fait, v.pages, v.place].some(x => x && Object.keys(x).length);")
rep(": 'pas encore commencé')),", ": commenceChez(actif ? save : lisSave(P.id)) ? 'commencé' : 'pas encore commencé')),")
# 8. l'aide
rep("['#lectB', 'Lecture facile', 'Écarte les lettres et les lignes. Le texte se lit mieux. Retouche pour revenir.'],", "['#lectB', 'Lecture facile', 'Des lettres plus grosses et plus écartées. Retouche pour revenir.'],\n    ['#voixB', 'La voix', 'Oui : je lis les questions à voix haute. Non : aucun son.'], ['#voixQ button', el => mot(el), el => /Oui/.test(mot(el)) ? 'Je lirai les questions à voix haute.' : 'Aucun son. Tu pourras changer plus tard.'], ['#voixQ', 'La voix', 'Choisis si je lis les questions à voix haute.', {t:false}],\n    ['.ecoute', 'Écouter', 'Relit la phrase à voix haute, autant de fois que tu veux.'],\n    ['#home .but, #home .accroche', 'De quoi ça parle', 'Une fraction : des parts d’une chose coupée en parts égales. Un nombre à virgule : un nombre avec des morceaux plus petits que 1.', {t:false}],\n    ['#home .conseil', 'L’ordre', 'Chaque chapitre se sert de ceux d’avant. Tout est ouvert, mais dans l’ordre c’est plus facile.', {t:false}],")
rep("['.chap.go', 'Commencer', 'Ouvre le chapitre où tu t’es arrêté. La première fois : le chapitre 1.'],", "['.chap.go', el => mot(el.querySelector('b')), el => ({Reprendre:'Ouvre le chapitre commencé, à la page où tu t’es arrêté.', Continuer:'Ouvre ce que tu as à faire maintenant.'})[mot(el.querySelector('b'))] || 'Ouvre le chapitre 1, à la première page. Tu n’as besoin de rien savoir.'],")
rep("'Des questions déjà vues, mélangées. Deux minutes, pour ne pas oublier.'", "'Quelques questions sur ce que tu as déjà vu. Les refaire aide à ne pas oublier.'")
rep("'Ouvre les outils : des dessins que tu règles toi-même, pour essayer librement.'", "'Des dessins à régler toi-même : couper, colorier, comparer. Quand une question te bloque, essaie avec un outil.'")
rep("['#chaps .chap', 'Un chapitre', 'Touche pour l’ouvrir. Environ 4 minutes. Rien n’est bloqué : tu peux les faire dans l’ordre que tu veux.'],", "['#chaps .chap', el => { const C = CH.find(c => c.id === el.dataset.ch); return C ? `Chapitre ${CH.indexOf(C) + 1} : ${C.t}` : 'Un chapitre'; }, el => { const C = CH.find(c => c.id === el.dataset.ch); if(!C) return 'Touche pour l’ouvrir.'; const t = SIMPLE[C.id] || C.d, a = avantLui(C); return `Dedans : ${t.charAt(0).toLowerCase() + t.slice(1)}. ` + (a.length ? `À faire avant, si tu peux : le chapitre ${a[0]}, « ${CH[a[0] - 1].t} ».` : save.fait[C.id] ? (complet(C) ? 'Tu l’as réussi. Tu peux le refaire.' : 'Défi réussi. Il te reste des pages à faire.') : 'Tu peux le commencer maintenant.'); }],")
rep("'Ton avancée reste sur cet appareil. Rien n’est envoyé.'", "'Ta page et tes chapitres réussis sont gardés sur cet appareil. Rien n’est envoyé.'")
rep("['#quitter', 'Quitter', 'Revient à l’accueil. Ta place est gardée.'],", "['#quitter', 'Quitter', 'Revient à l’accueil. Ta page est gardée : « Reprendre » t’y ramène.'],\n    ['#pagesG .def', 'Le défi', 'Des questions sans aide, à la fin du chapitre.'], ['#pagesG button', el => lab(el), 'Touche pour aller à cette page. ✓ : tu l’as finie.'], ['.pagesL .qx', 'Fermer', 'Referme la liste des pages.'],\n    ['#plusNav', 'Autres boutons', 'Montre trois boutons de plus : refaire la page, régler ses nombres, ouvrir les outils.'],")
rep("'Le dernier trait : le défi de fin. Sans aide. Touche-le pour y aller.'", "'Le dernier trait : le défi de fin, sans aide.'")
rep("'Un trait, une page. Touche-le pour aller à cette page.'", "'Plein : page finie. Contour : page vue, pas finie. Gris : pas encore vue. Touche : la liste des pages s’ouvre.'")
rep("'Chaque trait est une page. L’orange : tu es ici. Touche un trait pour y aller. Le dernier : le défi.'", "'Chaque trait est une page. L’orange : tu es ici. Touche les traits : la liste des pages s’ouvre en grand.'")
rep("['#suiv', 'Page suivante', 'Passe à la page d’après, même sans avoir répondu.'],", "['#suiv', el => mot(el) === 'Passer' ? 'Passer' : 'Page suivante', el => mot(el) === 'Passer' ? 'Saute cette page sans la finir. Tu pourras y revenir.' : 'Va à la page d’après.'],")
rep("['#refaire', 'Recommencer',", "['#refaire', 'Refaire',")
rep("['#lieCache', 'Ranger les vues', 'Referme les vues, pour revoir le dessin de la leçon en grand.'],", "['#lieCache', 'Voir autrement', 'Montre le même nombre avec un autre dessin. Rangé, il laisse la place à la question.'],")
rep("['#ans button', 'Une réponse',", "['#ans .bon', el => el.closest('#ans').querySelector('.pasbon') ? 'La bonne réponse' : 'Ta réponse', el => el.closest('#ans').querySelector('.pasbon') ? 'C’était celle-ci. L’explication dit pourquoi.' : 'Tu as choisi celle-ci. L’explication dit pourquoi.'], ['#ans .pasbon', 'Ta réponse', 'Tu as choisi celle-ci. Lis l’explication, puis continue.'], ['#ans.vu button', 'Une autre réponse', 'Tu as déjà répondu. Touche « Continuer » pour la suite.'],\n    ['#ans button', 'Une réponse',")
rep("'Lis-la, ou écoute-la avec le haut-parleur. Une phrase à la fois.'", "'Lis-la, ou touche « Écouter ». Une phrase à la fois.'")
rep("'Referme les réglages. La page repart avec tes nombres.'", "'Referme les réglages. La page garde tes nombres.'")
# la bulle : son texte, sa place
rep("bNom.textContent = nom; bTxt.innerHTML = typoT(t);", "t = t.replace(/ avec le doigt/g, '').replace('tu fais glisser ton doigt dessus pour le régler', 'tu le fais glisser pour le régler').replace(/…\\s*\\.+/g, '…').replace(/([^.])\\.\\.(?!\\.)/g, '$1.'); bNom.textContent = nom; bTxt.innerHTML = typoT(t);")
rep("bulle.style.maxWidth = Math.min(340, V.w - 16) + 'px';", "bulle.style.maxWidth = Math.min(AIDE.tour || AIDE.intro ? 340 : 300, V.w - 16) + 'px';")
rep("bulle.style.transform = `translate(${x}px, ${y}px)`; bulle.classList.toggle('sur', !sous && sur); bulle.classList.toggle('dans', !sous && !sur);", r"""
    /* la première fois, sur un grand écran : en bas à droite, loin de « Commencer ». Sur un téléphone : juste sous le « ? ». */
    if(AIDE.intro && V.w >= 700){ bulle.style.transform = `translate(${V.w - bw - 16}px, ${V.hh - bh - 14}px)`; bulle.classList.remove('sur', 'cote'); bulle.classList.add('dans'); return; }
    /* à côté, quand il y a la place : la bulle ne cache ni la chose, ni ce qui est dessous */
    const adr = b.x + b.w + 14 + bw <= V.w - 8, aga = b.x - 14 - bw >= 8, cote = (adr || aga) && (V.w >= 700 && el.closest('.fen, #feuille') && el.matches('.ovisu, .otxt, #scene, #cadre') || !sous && !sur);
    if(cote){ bulle.style.transform = `translate(${adr ? b.x + b.w + 14 : b.x - 14 - bw}px, ${Math.max(8 + haut, Math.min(V.hh - bh - 8, b.y + b.hh/2 - bh/2))}px)`; bulle.classList.remove('sur', 'dans'); bulle.classList.add('cote'); return; } bulle.classList.remove('cote');
    bulle.style.transform = `translate(${x}px, ${y}px)`; bulle.classList.toggle('sur', !sous && sur); bulle.classList.toggle('dans', !sous && !sur);""")
rep("barre2 = h('div', {id:'aideBarre'},", "barre2 = h('div', {id:'aideBarre', class:'haut'},")
rep("bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI; };", "bulle.hidden = anneau.hidden = true; barTour.hidden = false; barTxt.textContent = QUOI; };")
rep("bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI;\n", "bulle.hidden = anneau.hidden = true; barTour.hidden = false; barTxt.textContent = QUOI;\n")
# les pointillés s'arrêtent au bord de la liste qui défile
rep("  let survol = null;", "  const coupe = el => { const b = boite(el); let x1 = b.x + b.w, y1 = b.y + b.hh; for(let a = el.parentElement; a && a !== document.body; a = a.parentElement){ if(!/auto|scroll|hidden/.test(getComputedStyle(a).overflowY)) continue; const r = a.getBoundingClientRect(); b.x = Math.max(b.x, r.left); b.y = Math.max(b.y, r.top + 2); x1 = Math.min(x1, r.right); y1 = Math.min(y1, r.bottom - 2); } b.w = x1 - b.x; b.hh = y1 - b.y; if(b.w < 8 || b.hh < 8) b.vide = true; return b; };\n  let survol = null;")
rep("if(V.some(x => x.el !== r.el && r.el.contains(x.el))) continue; const b = boite(r.el); zones.append(", "if(V.some(x => x.el !== r.el && r.el.contains(x.el))) continue; const b = coupe(r.el); if(b.vide) continue; zones.append(")
# toucher la bulle : elle s'efface, et ce qui est dessous s'explique
rep("if(AIDE.tour) return; AIDE.el = null; bulle.hidden = anneau.hidden = true; };", "if(AIDE.tour) return; const av = AIDE.el; AIDE.el = null; bulle.hidden = anneau.hidden = true; const c = e.isTrusted && document.elementsFromPoint(e.clientX, e.clientY).find(x => !x.closest('#aideUI')), r = c && resous(c); if(r && r.el !== av && !(r.L[3] && r.L[3].z)) explique(c); };")
# le tour : court, l'essentiel d'abord. « Fini » rend l'écran normal.
rep("  bSuiv.onclick = () => { const T = AIDE.tour; if(!T) return; T.k >= T.L.length - 1 ? finTour() : pas(T.k + 1); };", "  bSuiv.onclick = () => { const T = AIDE.tour; if(!T) return; T.k >= T.L.length - 1 ? (finTour(), aideBascule(false), ici.ecran === 'home' && ($('home').scrollTop = 0)) : pas(T.k + 1); };")
rep("const r = T.L[T.k]; if(!r.el.isConnected ||", "const r = T.L[T.k]; if(T.court && r.el.closest('#vite')) $('home').scrollTop = 0; else if(T.court && ici.ecran === 'home') r.el.scrollIntoView({block:r.el.closest('#chaps') ? 'start' : 'nearest'}); if(T.court && r.el.closest('#chaps')) $('home').scrollTop -= Math.round($('home').clientHeight*.3); if(!r.el.isConnected ||")
rep("  const tour = () => { ", r"""  const etapes = () => { if(ouverts.length || lie.grand || !$('tiroir').hidden || !$('regl').hidden || $('lieChoix') || $('qui') || vueTable) return null; const un = q => q.split(' | ').map(x => document.querySelector(x)).find(x => x && x.offsetParent !== null && !x.disabled);
    const L = ici.ecran === 'home' ? [['#home .aideB'], ['#chaps .chap', 'Dans un chapitre', 'Tu touches le dessin, ou une réponse. On te dit si c’est juste, et pourquoi. Une erreur ne bloque rien.'], ['#home .ouvreBoite'], ['.chap.prems | .chap.go', 'À toi', 'Touche ici pour y aller. Tu t’arrêtes quand tu veux : ta page est gardée.']]
      : ici.ecran === 'play' ? [['#scene'], ['#ask'], ['#ans button:not(:disabled) | #outils .compteur | #next'], ['#tete .aideB']] : null; if(!L) return null;
    return L.map(([q, nom, t]) => { const el = un(q), r = el && resous(el); return r && (nom ? {el, L:r.L, nom, txt:t} : r); }).filter(Boolean); };
  const tour = () => { const E = etapes(); if(E && E.length > 1){ if(ici.ecran === 'home') $('home').scrollTop = 0; AIDE.tour = {L:E, k:0, court:true}; barTour.hidden = true; barTxt.textContent = 'Le tour de cet écran.'; pas(0); return; }
    """)
rep("AIDE.tour = {L, k:0}; barTxt.textContent", "AIDE.tour = {L, k:0}; barTour.hidden = true; barTxt.textContent")
rep("'Touche ce bouton « ? ». Puis touche ce que tu veux comprendre : un bouton, un dessin, un outil.', 'intro')", "'Touche « ? », puis ce que tu veux comprendre.', 'intro')")

# ═════════ 9. deuxième relecture (lecteur C, zone accueil : CA-01…CA-28) ═════════
# CA-15 : le but du défi, dit avant de commencer
rep("S.ask('À toi de montrer ce que tu sais.');", "S.ask(`Avec ${seuil} bonnes réponses, c’est réussi.`);")
# CA-16 : un défi raté mène à la leçon, même si on quitte sans rien toucher
rep("S.vide(); S.q = 'fin'; S.pts = pts;", "S.vide(); S.q = 'fin'; S.pts = pts; if(pts < seuil) noteRate(CH[ici.ci], rates);")
rep("const C = CH[ci], my = ++jeton, S = cur = contexte(my), n = C.scenes.length;", "const C = CH[ci], my = ++jeton, S = cur = contexte(my), n = C.scenes.length; if(ci !== resteCi || depart >= n) resteCi = -1;")
# CA-17 : « Chapitre réussi » seulement si les pages sont faites
rep("S.ask('Chapitre réussi.'); await S.suite('Voir ce que tu sais');", "const R = pagesQuiRestent(CH[ici.ci]).length; S.ask(R ? 'Défi réussi.' : 'Chapitre réussi.'); await S.suite(R ? 'Voir la suite' : 'Voir ce que tu sais');")
# CA-19 : une question de défi reposée ailleurs garde le compte de l'endroit où on est
rep("vif(html){ $('vif').innerHTML = nb(html); },", "vif(html){ if(S.titre) html = String(html).replace(/Défi · question \\d+ sur \\d+/, S.titre); $('vif').innerHTML = nb(html); },")
rep("S.vif(`Révision · question ${i + 1} sur ${ordre.length}`);", "S.vif(S.titre = `Révision · question ${i + 1} sur ${ordre.length}`);")
# CA-22 : la révision dit quelle idée est ratée, et à quelle page elle se trouve
rep("noteIdee(ordre[i].C, ordre[i].f, ok); if(ok) pts++; else faux.add(ordre[i].C.id);", "noteIdee(ordre[i].C, ordre[i].f, ok); if(ok) pts++; else { faux.add(ordre[i].C.id); if(ordre[i].f.idee && !ratees.some(x => x.C === ordre[i].C && x.f.idee === ordre[i].f.idee)) ratees.push(ordre[i]); }")
rep("const faux = new Set(); let pts = 0;", "const faux = new Set(), ratees = []; let pts = 0;")
bloc("    C6.forEach(C => { const non = faux.has(C.id), li = h('li', {class:'revl'", "    if(dus().length){ const e = h('button', aRejouer", r"""    const va = q => { const k = pageDe(q.C, q.f.page); return {t:k < 0 ? 'Revoir la leçon' : 'Revoir la page ' + (k + 1), f:() => jouer(CH.indexOf(q.C), Math.max(0, k))}; }, aRejouer = ratees[0] || C6.filter(C => faux.has(C.id)).map(C => ({C, f:{}}))[0];
    C6.forEach(C => { const R = ratees.filter(q => q.C === C), num = 'Chapitre ' + (CH.indexOf(C) + 1);
      if(!faux.has(C.id) || !R.length){ const non = faux.has(C.id); L.append(h('li', {class:'revl' + (non ? ' non' : '')}, h('span', {class:'m'}, non ? '↻' : '✓'), h('b', null, nbT(C.t)), h('small', null, non ? 'À revoir. Je te le redemande demain.' : 'C’est su. Je te le redemande ' + quand(save.rev[C.id].t) + '.'))); return; }
      R.forEach(q => { const k = pageDe(C, q.f.page), v = va(q), li = h('li', {class:'revl non'}, h('span', {class:'m'}, '↻'), h('b', null, nbT(q.f.idee)), h('small', null, 'À revoir : ' + num.toLowerCase() + (k < 0 ? '' : ', page ' + (k + 1)) + '. Je te le redemande demain.')); if(ratees.length > 1){ const b = h('button', {class:'pilule'}, v.t); b.onclick = v.f; li.append(b); } L.append(li); }); });
    if(aRejouer && ratees.length < 2){ const v = va(aRejouer), r = h('button', {class:'agir'}, v.t); r.onclick = v.f; B.append(r); }
""")
rep("const e = h('button', aRejouer ? null : {class:'agir'}, 'Encore une révision');", "const e = h('button', aRejouer && ratees.length < 2 ? null : {class:'agir'}, 'Encore une révision');")
rep("const m = h('button', aRejouer || dus().length ? null : {class:'agir'}, 'Accueil');", "const m = h('button', aRejouer && ratees.length < 2 || dus().length ? null : {class:'agir'}, 'Accueil');")
# CA-18, CA-19 : « À retravailler », et un seul compte
rep("const F = fragiles().slice(0, 5); if(!F.length){ accueil(); return; }", "const F = aRetravailler().length ? aRetravailler() : fragiles().slice(0, 5); if(!F.length){ accueil(); return; }")
rep("tx(170, 140, 'À consolider', 'etiq', 38), tx(170, 185, plu(F.length, 'idée') + ' · une question chacune', 'etiq doux', 18)", "tx(170, 140, 'À retravailler', 'etiq', 38), tx(170, 185, plu(F.length, 'question') + ' · sans aide', 'etiq doux', 18)")
rep("S.ask('Ces idées t’ont résisté. On les reprend, une par une.');", "S.ask(F.length > 1 ? 'Ce que tu as raté, avec d’autres nombres.' : 'La question que tu as ratée. Les nombres peuvent changer.');")
rep("S.vif(`À consolider · ${i + 1} sur ${F.length}`);", "S.vif(S.titre = `À retravailler · question ${i + 1} sur ${F.length}`);")
rep("bons === F.length ? 'Consolidé. Ces idées tiennent.' : `${bons} sur ${F.length}. Il reste à revoir :`", "bons === F.length ? 'C’est réparé. Tout est juste.' : `${bons} sur ${F.length}. Ce qui reste à revoir :`")
rep("h('small', null, nbT(x.C.t)));", "h('small', null, 'Chapitre ' + (CH.indexOf(x.C) + 1) + (bilan[i] || pageDe(x.C, x.page) < 0 ? '' : ', page ' + (pageDe(x.C, x.page) + 1))));")
rep("['#cons', 'À consolider', 'Des idées qui t’ont résisté au défi. Une question par idée, pour les remettre d’aplomb.'],", "['#cons', 'À retravailler', 'Les questions que tu as ratées. Tu les refais, avec d’autres nombres.'],")
# CA-24 : « le réveil » devient un petit rappel ; ce qui vient d'être révisé n'est pas redemandé
rep("tx(170, 135, 'Le réveil', 'etiq', 40)", "tx(170, 135, 'Petit rappel', 'etiq', 40)")
rep("S.ask('Avant ce chapitre, on réveille ce qu’il te faut.');", "S.ask('Avant ce chapitre, un petit rappel.');")
rep("S.vif(`Le réveil · question ${i + 1} sur ${deux.length}`);", "S.vif(S.titre = `Petit rappel · question ${i + 1} sur ${deux.length}`);")
rep("$('play').classList.remove('revision'); S.q = undefined; };", "$('play').classList.remove('revision'); S.q = undefined; S.titre = ''; };")
rep("const froids = pre.filter(P => !(save.quand && save.quand[P.id] && maintenant() - save.quand[P.id] < 20*36e5));", "const revu = P => { const x = save.rev && save.rev[P.id]; return x ? x.t - DELAIS[x.b]*JOUR : 0; }, froids = pre.filter(P => maintenant() - Math.max((save.quand && save.quand[P.id]) || 0, revu(P)) >= 20*36e5);")
rep("if(!REVEIL_OK() || save.fait[C.id]) return;", "if(!REVEIL_OK() || save.fait[C.id] || save.place && save.place[C.id] === 'rate') return;")
# CA-20, CA-21 : la mission s'en va dès le « Oui » ; un seul rappel à la fois : la révision, sinon la mission, sinon « À retravailler »
bloc("  oui.onclick = () => { delete save.mission; garde();", "if(TEST) Object.assign(window.__P, {prendsProfil,", r"""  oui.onclick = () => { if(!save.misOk || typeof save.misOk !== 'object') save.misOk = {}; save.misOk[C.id] = 1; delete save.mission; garde(); cartesAccueil(); $('vite').after(h('p', {id:'misOk', role:'status'}, 'Mission faite. Bien joué.')); };
  non.onclick = () => { save.mission.t = maintenant(); garde(); cartesAccueil(); }; return d; }
/* ce qui a été raté dans un chapitre fini (dans un chapitre en cours, c'est la leçon qui s'en charge) : 5 questions au plus */
const aRetravailler = () => fragiles().filter(x => complet(x.C)).slice(0, 5);
function cartesAccueil(){ ['mis', 'misOk', 'cons'].forEach(i => { const v = $(i); if(v) v.remove(); }); if(dus().length) return;
  const m = carteMission(); if(m){ $('vite').after(m); return; } const F = aRetravailler(); if(!F.length) return;
  const b = h('button', {class:'chap cons', id:'cons'}, h('div', {class:'num'}, '↻'), h('div', null, h('b', null, 'À retravailler'), h('span', null, nbT((F.length > 1 ? F.length + ' questions que tu as ratées' : 'Une question que tu as ratée') + ' : ' + F.slice(0, 2).map(x => x.idee).join(' · ') + (F.length > 2 ? '…' : ''))))); b.onclick = consolide; $('vite').append(b); }
""")
rep("if(window.__invite) return; save.mission = {id:C.id, t:maintenant()}; garde(); }", "if(window.__invite || save.misOk && save.misOk[C.id]) return; save.mission = {id:C.id, t:maintenant()}; garde(); }")
# CA-10, CA-11 : des mots simples pour les réglages
rep("h('span', null, 'Les outils suivent la leçon')", "h('span', null, 'L’outil prend les nombres de ta page')")
rep("['#lienOutils', 'Les outils suivent la leçon', 'Allumé : un outil prend tout seul les nombres de ta page. Éteint : tu le règles toi-même.'],", "['#lienOutils', 'Les nombres de ta page', 'Oui : l’outil prend tout seul les nombres de ta page. Non : tu choisis les nombres toi-même.'],")
rep("Remettre les valeurs de départ</button>", "Remettre les nombres du début</button>")
rep("['#reglDefaut', 'Valeurs de départ', 'Remet les nombres prévus au début.'],", "['#reglDefaut', 'Les nombres du début', 'Efface tes réglages. La page reprend ses nombres.'],")
# CA-12 : l'aide sur le dessin renvoie à la consigne, elle ne la remplace pas
rep("return 'Le dessin de la leçon. Touche une part pour la prendre. Retouche-la pour la rendre.';", "return 'Ici, tu touches le dessin. Fais ce que demande la question.';")
rep("return 'Le dessin de la leçon. Ici, tu fais glisser ton doigt dessus pour le régler.';", "return 'Ici, tu fais glisser le dessin. Fais ce que demande la question.';")
rep("return 'Le dessin de la leçon. Il montre ce que dit la question.'; };", "return 'Regarde-le pour répondre à la question.'; };")
rep("['#ans .agir', el => mot(el), 'Quand ton dessin est prêt, touche ici pour le faire vérifier. Si ce n’est pas ça, tu réessaies.'],", "['#ans .agir', el => mot(el), el => /^Valider/.test(mot(el)) ? 'Quand tu as fini, touche ici. On te dit si c’est juste.' : 'Touche ici pour faire ce qui est écrit sur le bouton.'],")
rep("['#outils', 'Le compteur', 'Touche − ou + pour changer le nombre. Le dessin suit.'],", "['#outils', 'Le compteur', 'Touche − ou + pour changer le nombre. La question dit quel nombre il faut.'],")
# CA-13, CA-14
rep("['#motsB', 'Les mots', 'La liste des mots du métier : fraction, tiers, virgule… Touche un mot, il s’explique.'],", "['#motsB', 'Les mots', 'Les mots de maths : fraction, tiers, virgule… Touche un mot, il s’explique.'],\n    ['.lesMots button', el => mot(el), 'Touche ce mot, hors de l’aide : son explication s’ouvre.'], ['#motsPlus', 'Les autres mots', 'Montre les mots des chapitres que tu n’as pas encore ouverts.'],")
rep("['#ask .lexm, #note .lexm, .fquest .lexm', 'Un mot souligné', 'Touche-le : sa définition s’ouvre, avec un petit dessin.'],", "['#ask .lexm, #note .lexm, .fquest .lexm', 'Un mot souligné', 'Touche-le hors de l’aide : son explication s’ouvre.'],")
rep("['.otxt .lexm', 'Un mot souligné', 'Touche-le : sa définition s’ouvre, avec un petit dessin.'],", "['.otxt .lexm', 'Un mot souligné', 'Touche-le hors de l’aide : son explication s’ouvre.'],")
rep("['.fhaut', 'Plus grand', 'Donne plus de place aux outils.'], ['.fbas', 'Plus petit', 'Donne plus de place à la leçon.'],", "['.fhaut', 'Plus grand', 'L’outil prend plus de place.'], ['.fbas', 'Plus petit', () => ici.ecran === 'play' ? 'L’outil prend moins de place. Tu vois mieux la leçon.' : 'L’outil prend moins de place.'],")
rep("['#finTitre', 'Chapitre fini', 'Le chapitre est terminé. En dessous : ce que tu sais faire maintenant.', {t:false}],", "['#finTitre', 'Ton résultat', 'En dessous : les idées à retenir, ou ce qui reste à revoir.', {t:false}],")
rep("['#finListe', 'Ce que tu sais', 'La liste de ce que tu sais faire maintenant. La dernière ligne : où ça sert dans ta vie.'],", "['#finListe', 'La liste', 'Les idées du chapitre, ou celles à revoir. Une ligne, une idée.'],")
rep("['#finBtns button', el => mot(el), el => /suivant|Chapitre \\d/i.test(mot(el)) ?", "['#finBtns button', el => mot(el), el => /^Revoir/.test(mot(el)) ? 'Ouvre la leçon au bon endroit.' : /^Faire les pages/.test(mot(el)) ? 'Ouvre les pages que tu n’as pas encore faites.' : /suivant|Chapitre \\d/i.test(mot(el)) ?")
# CA-08 : les mots des chapitres ouverts d'abord, les autres derrière un bouton
import json as _json
_ou = {}
for _k in range(1, 26):
    for _nom in ('corr/ch%02d.js' % _k, 'corr/ch%02d-outils.js' % _k):
        try: _src = lis(_nom)
        except OSError: continue
        for _m in _re.findall(r"lexAjoute\('(\w+)'", _src): _ou.setdefault(_m, _k)
rep("const MOT_CH = {};", "const MOT_CH = " + _json.dumps(_ou) + ";")
bloc("  const L = h('div', {class:'lesMots'}); LEX.slice().sort(", "(() => { const b = h('button', {id:'motsB'", r"""  const cleTri = M => M.t.replace(/^(Une?|L[ae’]|La|Le|Les)\s*/i, ''), num = M => MOT_CH[M.k] || MOT_BASE[M.k] || 1, ouvert = C => save.fait[C.id] || save.place && save.place[C.id] !== undefined || save.pages && save.pages[C.id];
  const groupe = n => { const W = LEX.filter(M => num(M) === n).sort((a, b) => cleTri(a).localeCompare(cleTri(b), 'fr')); if(!W.length) return ''; const L = h('div', {class:'lesMots'}); W.forEach(M => { const b = h('button', null, M.t); b.onclick = () => ouvreMot(M.k); L.append(b); }); return h('div', {class:'motsG'}, h('h3', null, nbT(`Chapitre ${n} · ${CH[n - 1].t}`)), L); };
  const tous = CH.map((C, i) => i + 1), miens = tous.filter(n => ouvert(CH[n - 1])).reverse(); if(!miens.length) miens.push(1); const autres = tous.filter(n => !miens.includes(n)); miens.forEach(n => carte.append(groupe(n)));
  if(autres.length){ const p = h('button', {id:'motsPlus', type:'button'}, 'Voir les mots des autres chapitres'); p.onclick = () => { const G = autres.map(groupe).filter(x => x); p.replaceWith(...G); const b = G[0] && G[0].querySelector('button'); if(b) b.focus({preventScroll:true}); }; carte.append(p); } }
""")
# CA-27 : la correction ne tient pas sous le dessin ? Le dessin rapetisse et reste en haut ; le texte défile dessous.
rep("if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.55, hs - d)) + 'px'; } };", "if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.55, hs - d)) + 'px'; } epingle(M, sv); };")
rep("$('milieu').classList.remove('tasse'); trop = false; cede = false;", "$('milieu').classList.remove('tasse', 'epingle'); trop = false; cede = false;")
rep("new SpeechSynthesisUtterance(L.t + '. ' + L.d)", "new SpeechSynthesisUtterance(voixMots(L.t + '. ' + L.d))")
rep("const serreFin = M => { let d = M.scrollHeight - M.clientHeight;", "const serreFin = M => { M.classList.remove('epingle'); let d = M.scrollHeight - M.clientHeight;")
# C07-01, C12-14 : la pastille dit ce qu'on va voir, rien d'autre
rep("t = n > 1 ? 'Tes vues sont rangées' : n ? 'Vue rangée : ' + ((vueDe(c.ouv[0]) || {}).c || 'dessin') : 'Voir autrement';", "t = n > 1 ? 'Voir les autres dessins' : 'Voir ' + (n && VUE_LE[c.ouv[0]] || 'un autre dessin');")
rep("lieCache.append(ico(c.dock[0] || 'carre'), t, h('b', null, n ? 'Revoir' : 'Ouvrir'));", "lieCache.append(ico(n === 1 ? c.ouv[0] : c.dock[0] || 'carre'), h('b', null, t));")
rep("lieCache.setAttribute('aria-label', (lie.plie ? 'Les vues sont repliées : le dessin et l’explication passent avant. ' : n ? 'Les vues sont cachées : les outils prennent la place. ' : '') + 'Toucher pour voir les vues.');", "lieCache.setAttribute('aria-label', t + ' : le même nombre, montré autrement');")
rep("const vueDe = id => VUES.find(v => v.id === id);", "const vueDe = id => VUES.find(v => v.id === id), VUE_LE = {pizza:'la pizza', barre:'le chocolat', bouteille:'la bouteille', droite:'la ligne', carre:'le carré', tableau:'le tableau', ecrit:'les écritures', pieces:'les pièces'};")
rep("['#lieCache', 'Voir autrement', 'Montre le même nombre avec un autre dessin. Rangé, il laisse la place à la question.'],", "['#lieCache', el => mot(el), 'Montre le même nombre avec un autre dessin. Tu n’es pas obligé.'],")
# chapitre 10, pages 10 à 13 : le chapitre fait taire les vues, la pastille aussi (les pages sont nommées par leur identifiant)
rep("lieCache.hidden = !et || (ferme && (!calme ||", "lieCache.hidden = !et || (ferme && (!calme || lie.moi && pageMuette() ||")
rep("`Révision faite : ${pts} sur ${ordre.length}.`", "`Révision\\u00a0: ${pts} sur ${ordre.length}.`")
# toucher la pastille montre toujours quelque chose : pas de place sous le dessin → la vue s'ouvre en grand
rep("lieCache.onclick = () => { lie.voulu = true; if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; } lie.maj(); };", "lieCache.onclick = () => { lie.voulu = true; if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; } lie.maj(); const c = lie.conf(), id = c && (c.ouv[0] || c.dock[0]); if(lieEl.hidden && id) lie.ouvreGrand(id); };")

# Aide « ? » : les boutons de l'écran du défi raté et du bilan du Coup d'œil ont leur bulle (ajout de l'assembleur).
rep("['#lieCache', el => mot(el), 'Montre le même nombre avec un autre dessin. Tu n’es pas obligé.'],",
    "['.arv[data-p]', 'Une idée à revoir', 'Touche la ligne : tu retournes à la page de cette idée.'], ['[data-tout]', 'Voir les autres idées', 'Montre toutes les idées à revoir, chacune avec sa page.'], ['.bilanP', 'Autres paires', 'Montre les autres paires ratées, 3 par 3.'], ['#lieCache', el => mot(el), 'Montre le même nombre avec un autre dessin. Tu n’es pas obligé.'],")

# Aide « ? », écran de fin : la liste n'est plus entourée jusque derrière les boutons collés en bas ; la pastille « La suite » a sa bulle.
rep("b.w = x1 - b.x; b.hh = y1 - b.y; if(b.w < 8 || b.hh < 8) b.vide = true; return b; };\n  let survol = null;",
    "{ const bt = el.closest('#fin') && !el.closest('.btns') && document.querySelector('#fin .btns'); if(bt && getComputedStyle(bt).position === 'sticky') y1 = Math.min(y1, bt.getBoundingClientRect().top - 2); } b.w = x1 - b.x; b.hh = y1 - b.y; if(b.w < 8 || b.hh < 8) b.vide = true; return b; };\n  let survol = null;")
rep("['.arv[data-p]', 'Une idée à revoir',", "['.finbas', 'La suite', 'La liste continue plus bas. Touche : elle descend.'], ['.arv[data-p]', 'Une idée à revoir',")

# Aide « ? » : une chose à toucher dans le dessin, sans bulle à elle, ne dit plus « Ce bouton : X. » (ça n'apprenait rien).
rep("el => 'Ce bouton : ' + (lab(el) || 'une action') + '.', {g:true}];",
    "el => el.closest('#scene') ? 'Tu peux le toucher. La question dit quoi faire.' : 'Ce bouton : ' + (lab(el) || 'une action') + '.', {g:true}];")

# Aide « ? », écran du défi raté : les trois boutons ne sont pas des « réponses ». Chacun dit ce qu'il fait.
rep("['#ans button', 'Une réponse', 'Touche la réponse que tu penses juste. Une erreur ne bloque rien : l’explication arrive.']",
    "['#ans button', el => /^(Revoir la leçon|Refaire le défi|Plus tard)$/.test(mot(el)) ? mot(el) : 'Une réponse', el => ({'Revoir la leçon':'Tu retournes dans la leçon, pour revoir ces idées.', 'Refaire le défi':'Le défi recommence tout de suite.', 'Plus tard':'Tu sors du défi. Tu le referas quand tu veux.'})[mot(el)] || 'Touche la réponse que tu penses juste. Une erreur ne bloque rien : l’explication arrive.']")

# Aide « ? », le tour : une chose passée sous le dessin épinglé (petit écran) est ramenée à l'écran au lieu d'être sautée.
rep("$('home').scrollTop -= Math.round($('home').clientHeight*.3); if(!r.el.isConnected || !dessus(r.el)){",
    "$('home').scrollTop -= Math.round($('home').clientHeight*.3); if(r.el.isConnected && !dessus(r.el) && r.el.closest('#milieu')) r.el.scrollIntoView({block:'center'}); if(!r.el.isConnected || !dessus(r.el)){")

# Vue « Carré de 100 » : la légende ne met « … » que si le nombre est vraiment coupé (13,2 est exact ; 66,666… ne l'est pas)
rep("api.mot(w.ent ? U + ' carrés entiers' : r < 1e-9 ? `${E} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }",
    "api.mot(w.ent ? U + ' carrés entiers' : r < 1e-9 ? `${E} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : c100(r) + ' sur 100')); return; }")
rep("api.mot(Math.abs(r - 100) < 1e-9 ? `${E + 1} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }",
    "api.mot(Math.abs(r - 100) < 1e-9 ? `${E + 1} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : c100(r) + ' sur 100')); return; }")
rep("nn = Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : String(Math.floor(n*10)/10).replace('.', ',') + '…';", "nn = c100(n);")

# Vue « Droite » : le point prend l'écriture de la leçon (7,4 et pas 74/10) quand la leçon l'écrit avec une virgule
rep("q.ent ? String(q.a/q.b) : q.b > 24 && 1000 % q.b === 0 ? decT(q.a, q.b) : frS(q.a, q.b), 'etiq fh', 13.5)",
    "q.ent ? String(q.a/q.b) : 1000 % q.b === 0 && (q.b > 24 || q.b === 10 && q.a > q.b && vuDec(q)) ? decT(q.a, q.b) : frS(q.a, q.b), 'etiq fh', 13.5)")

# Flèches des boutons : ← → au lieu de ◀ ▶ (certains téléphones changent ◀ ▶ en émoji)
rep('aria-label="Déplacer la leçon vers la gauche">◀</button>', 'aria-label="Déplacer la leçon vers la gauche">←</button>')
rep('aria-label="Déplacer la leçon vers la droite">▶</button>', 'aria-label="Déplacer la leçon vers la droite">→</button>')

# Vues repliées faute de place (outil agrandi) : elles reviennent quand on rapetisse l'outil (trouvé par le robot de la feuille, 24/12)
rep("if(r.height > 0 && r.height < Math.min(150, nat*.6)){ lie.plie = true; lie.maj(); return; } }",
    "if(r.height > 0 && r.height < Math.min(150, nat*.6)){ lie.plie = true; lie.plieAuto = true; lie.maj(); return; } }")
rep("const etatF = e => { FE.etat = e; range(); };",
    "const etatF = e => { const moins = ORD.indexOf(e) < ORD.indexOf(FE.etat); FE.etat = e; range(); if(moins && lie.plieAuto){ lie.plie = false; lie.plieAuto = false; setTimeout(() => lie.maj(), 80); } };")
rep("lie.choisi = false; lie.voulu = false; lie.plie = false; lie.pari = false;", "lie.choisi = false; lie.voulu = false; lie.plie = false; lie.plieAuto = false; lie.pari = false;")


# Coup d'œil : « cote » garde les deux cartes côte à côte (chapitre 20 : la ligne des nombres est dessous, une carte empilée la cachait)
rep("|| ([p.g, p.d].every(sp => sp.type === 'ecrit') && (() => { const t = [p.g, p.d].map(sp => pDessin(sp, boite(sp, G)).g);",
    "|| (!o.cote && [p.g, p.d].every(sp => sp.type === 'ecrit') && (() => { const t = [p.g, p.d].map(sp => pDessin(sp, boite(sp, G)).g);")
# Carte écrite sur deux lignes : si la dernière ligne porte une fraction, tout remonte un peu (le bas de la fraction sortait de la carte)
rep("if(sp.lignes){ const m = sp.lignes.length, zl = Math.min(z, B.h/(m*1.45)); sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, cy + (i - (m - 1)/2)*zl*1.4, zl, B.w - 8))); }",
    "if(sp.lignes){ const m = sp.lignes.length, fb = Array.isArray(sp.lignes[m - 1]) && sp.lignes[m - 1].some(Array.isArray), zl = Math.min(z, B.h/(m*1.45 + (fb ? .35 : 0))); sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, cy - (fb ? zl*.2 : 0) + (i - (m - 1)/2)*zl*1.4, zl, B.w - 8))); }")

# Bilan du Coup d'œil : mots sur deux lignes, nom de gauche court (le texte minuscule « 5/6 = cinq sixièmes » est parti)
rep("GG = [p.g, p.d].map((sp, k) => pDessin(sp, empile ? {x:128 + rentre(sp)", "GG = [p.g, p.d].map(bilMots).map((sp, k) => pDessin(sp, empile ? {x:128 + rentre(sp)")
rep("sv.append(nomSvg(64, y + (vrai ? 14 : 30), nom, Math.min(vrai ? 15 : 19, 112/(nom.length*.56)))", "sv.append(nomSvg(64, y + (vrai ? 14 : 30), bilNom(p, nom), Math.min(vrai ? 15 : 19, 112/(bilNom(p, nom).length*.56)))")

# La voix : une explication qui arrive sans geste de l'élève (après une petite animation) ne coupe plus la question en cours. Elle attend son tour.
# Avant : elle n'attendait que si elle arrivait en moins d'une demi-seconde ; « 2,37 est entre 2,3 et 2,4… » était coupée après 0,7 s (ch9).
# Et la même question redite sans geste (ch23 : « On vérifie : on refait le chemin, à l'aller. » écrite deux fois à 0,9 s d'écart) n'est pas recommencée.
rep("if(!(suite && m - direT < 500 && gesteT <= direT)) speechSynthesis.cancel();", "if(!suite && t === window.__direX && gesteT <= direT && m - direT < 4000) return; window.__direX = suite ? '' : t; if(!(suite && gesteT <= direT)) speechSynthesis.cancel();")

# Le calcul qui range la page tolérait 6 px de trop : en « Lecture facile », ~190 pages gardaient 3 à 7 px à faire défiler (le bas du cadre de l'explication sous le pli).
# Dernier coup de rabot : s'il reste 1 à 8 px de trop, le dessin les cède (il ne perd jamais plus de 8 px ici).
rep("const serre = () => { if(!$('note').textContent && (sv.classList.contains('petit') || sv.style.maxHeight)){",
    "const rabote = () => { try { const M = $('milieu'), d = M.scrollHeight - M.clientHeight; if(d > 0 && d <= 8 && !M.classList.contains('epingle')){ const hs = sv.getBoundingClientRect().height; if(hs > 96) sv.style.maxHeight = Math.floor(hs - d - 1) + 'px'; } } catch(e){} };\n  const serre = () => { if(!$('note').textContent && (sv.classList.contains('petit') || sv.style.maxHeight)){")
rep("regonfle(); clearTimeout(regonfle.t); regonfle.t = setTimeout(() => { if(ici.ecran === 'play'){ regonfle(); suiteBas(); } }, 90);",
    "regonfle(); rabote(); clearTimeout(regonfle.t); regonfle.t = setTimeout(() => { if(ici.ecran === 'play'){ regonfle(); rabote(); suiteBas(); } }, 90);")

# 30/12 — retour iPhone : après une réponse, la page se rangeait en 4 ou 5 fois en un quart de seconde (dessin 266 → 264 → 266 → 264 px, question qui rapetisse en retard).
# Cause : plusieurs « rangeurs » se relançaient l'un l'autre (serre, vues liées, changement de hauteur, minuteries) et ne finissaient pas au même endroit.
# 1. Tous les chemins finissent pareil : le dessin regonfle d'abord, le rabot passe ensuite (jamais l'inverse).
rep("serreFin($('milieu')); suiteBas(); };", "serreFin($('milieu')); regonfle(); rabote(); suiteBas(); };")
# 2. À l'appui sur une réponse, l'étiquette « ta réponse » n'agrandit plus les boutons pour une seule image : elle arrive avec l'explication (ou seule, si l'explication tarde).
rep("$('ans').classList.add('vu'); [...$('ans').children].forEach(x => { x.disabled = true;",
    "$('ans').classList.add('vu', 'frais'); clearTimeout(S.fraisT); S.fraisT = setTimeout(() => { if($('ans').classList.contains('frais')){ $('ans').classList.remove('frais'); serre(); } }, 220); [...$('ans').children].forEach(x => { x.disabled = true;")
rep("if(!garde) $('outils').hidden = true; serre(); $('note').scrollIntoView({block:'nearest'}); },",
    "if(!garde) $('outils').hidden = true; $('ans').classList.remove('frais'); serre(); $('note').scrollIntoView({block:'nearest'}); },")
# 3. Le rangement va jusqu'au bout d'un seul coup : il recommence tant que la page bouge encore (3 tours au plus), avant que l'écran ne soit redessiné.
#    Avant : le 1er passage donnait un résultat, le passage « écho » 80 ms plus tard en donnait un autre (dessin 194 puis 210 px).
rep("const serre = () => { if(!$('note').textContent && (sv.classList.contains('petit') || sv.style.maxHeight)){", "const serre1 = () => { if(!$('note').textContent && (sv.classList.contains('petit') || sv.style.maxHeight)){")
rep("    suiteBas(); };\n  function regonfle(){ try {",
    "    suiteBas(); };\n  const pose = () => { try { const r = e => { const q = e.getBoundingClientRect(); return Math.round(q.top) + ':' + Math.round(q.height); }; return [sv, $('ask'), $('note'), $('vif'), $('ans')].map(r).join('|') + $('play').className + $('milieu').className + $('ans').className; } catch(e){ return ''; } };\n"
    "  const serre = () => { if(lie.revoir && lie.revoir.enJeu()){ lie.revoir.du = true; return; } if(serre.on){ serre1(); return; } serre.on = true; try { /* les vues liées se mettent à jour AVANT le rangement, pas 20 ms après : sinon l'écran se range deux fois de suite */ if(ici.ecran === 'play'){ clearTimeout(lie.t); lie.t = 0; try { lie.maj(); } catch(e){} } serre1(); let a = pose(); for(let k = 0; k < 3; k++){ serre1(); const b = pose(); if(b === a) break; a = b; } /* vues liées ouvertes dans la leçon : leur mise à jour a le dernier mot (une seule vue grandit, le dessin se cale juste), comme avant — mais dans la même image */ if(ici.ecran === 'play' && !$('lie').hidden){ try { lie.maj(); } catch(e){} } } finally { serre.on = false; } };\n  function regonfle(){ try {")
# 4. Sur les pages sans explication (les ponts) : l'étiquette « ta réponse » arrive avec « Continuer », pas 0,2 s après.
rep("      serre(); if($('note').textContent) $('note').scrollIntoView({block:'nearest'}); return new Promise(res => { n.onclick",
    "      $('ans').classList.remove('frais'); serre(); if($('note').textContent) $('note').scrollIntoView({block:'nearest'}); return new Promise(res => { n.onclick")
# 30/12 — la puce « Revoir » a sa bulle d'aide.
rep("['#lieCache', el => mot(el),", "['#revoir', 'Revoir', 'Rejoue ce que le dessin vient de faire. Touche l’écran pour l’arrêter.'], ['#lieCache', el => mot(el),")
# 5. Une page vibrait sans fin (ch4 « chemins », après la réponse : le dessin 232 ↔ 229 px, les réponses qui changent de forme, toutes les 0,1 s).
#    Le rangement change la classe du dessin ; les vues liées prenaient ça pour un changement du dessin, se remettaient à jour, défaisaient le rangement… qui recommençait.
#    Maintenant, un changement de classe sur le cadre du dessin lui-même (pure mise en page) ne réveille plus les vues liées.
rep("new MutationObserver(() => lie.sale()).observe(sceneEl, {childList:true, subtree:true, attributes:true, attributeFilter:['class', 'transform', 'width', 'height', 'data-q', 'data-u']});",
    "new MutationObserver(L => { if(L.some(m => !(m.target === sceneEl && m.type === 'attributes'))) lie.sale(); }).observe(sceneEl, {childList:true, subtree:true, attributes:true, attributeFilter:['class', 'transform', 'width', 'height', 'data-q', 'data-u']});")
# 5 bis. Le dessin « pompait » après une réponse (ch12, ch7…) : la page recadrait le dessin au plus juste, puis l'animation de la correction le regrandissait 0,05 à 0,5 s après.
#    (Le cadrage choisi par la page elle-même, cadre(S, …), compte aussi : c'était lui qu'on resserrait à tort.)
#    Maintenant, quand la puce « Voir un autre dessin » arrive, le recadrage part du cadrage que la page avait déjà : il ne peut que s'élargir, jamais se resserrer en cours de page.
rep("if(lie.crop){ y0 = Math.min(y0, lie.crop[0]); y1 = Math.max(y1, lie.crop[1]); } if(y1 - y0 < 110)",
    "let au = false; { const P4 = q => (q || '').trim().split(/\\s+/).map(Number), dv = P4(sceneEl.dataset.vb), v = P4(sceneEl.getAttribute('viewBox')); "
    + "if(dv.length === 4 && dv[0] === 0 && dv[2] === 340 && dv[3] > 0){ y0 = dv[1]; y1 = dv[1] + dv[3]; lie.crop = null; au = true; }          /* la page a choisi son cadre : on le garde tel quel */ "
    + "else if(v.length === 4 && v[0] === 0 && v[2] === 340 && v[3] < 300 && v[3] >= 110) lie.crop = lie.crop ? [Math.min(lie.crop[0], v[1]), Math.max(lie.crop[1], v[1] + v[3])] : [v[1], v[1] + v[3]]; } "
    + "if(lie.crop){ y0 = Math.min(y0, lie.crop[0]); y1 = Math.max(y1, lie.crop[1]); } if(!au && y1 - y0 < 110)")

# 6. 30/12 — Relecture des chapitres 3 à 25 avec les lunettes des retours iPhone (ch. 1-2) :
#    une phrase ne nie pas une idée que l'élève n'a pas eue ; une consigne dit quoi compter et sur quel entier ; un mot garde le même sens.
#    Quatre lecteurs neufs ont signalé 94 phrases ; tri fait à la main : seuls les cas nets, réécrits court.
def tous(old, new, k):
    G = rep.__globals__; c = G['t'].count(old)
    if c != k: sys.exit(f'phrases 30/12 : {c} fois au lieu de {k} → {old[:90]!r}')
    G['t'] = G['t'].replace(old, new); G['n'] += 1
# ch. 3
tous("Encore possible ?", "On peut encore recoller ?", 3)
rep("dis:'La droite est coupée en 10. Place la même quantité.'", "dis:'La droite est coupée en 10. Place la même quantité que la tablette.'")
rep("dis:'Place la même quantité sur la droite. D’abord, coupe le chemin avec +.", "dis:'Place la même quantité que la tablette, sur la droite. D’abord, coupe le chemin avec +.")
rep("dis:'Place la même quantité sur la ligne.'", "dis:'Place la même quantité que les tablettes, sur la ligne.'")
rep("dis:'Place la même quantité sur la droite. Un petit pas, c’est un tiers.'", "dis:'Place la même quantité que les tablettes, sur la droite. Un petit pas, c’est un tiers.'")
rep("but:`Transforme ${fr(a, b)} en ${PL(b*k)}.`", "but:`Recoupe ${fr(a, b)} pour faire des ${PL(b*k)}.`")
rep("Compte les pas, pas les traits :", "Compte les pas, et non les traits :")
# ch. 4 : « en haut / en bas » voulait dire ici la tablette du haut et celle du bas, alors que partout ailleurs ce sont les deux nombres de la fraction
rep("nomme:() => `${A.n1()} parts en haut, ${A.n2()} parts en bas. Pas encore les mêmes.`", "nomme:() => `Tablette du haut : ${A.n1()} parts. Tablette du bas : ${A.n2()} parts. Pas encore les mêmes.`")
tous("montre:`${D} parts en haut, ${D} parts en bas : les mêmes parts.`", "montre:`${D} parts dans chaque tablette : les mêmes parts.`", 2)
tous("S.ask(`${n} parts en haut, ${n} parts en bas : les mêmes parts.`)", "S.ask(`${n} parts dans chaque tablette : les mêmes parts.`)", 2)
rep("nomme:() => `${A.n1()} parts en haut, ${A.n2()} parts en bas. ${geste()}`", "nomme:() => `Tablette du haut : ${A.n1()} parts. Tablette du bas : ${A.n2()} parts. ${geste()}`")
# ch. 5
rep("combien de tablettes entières sont orange ?", "combien de tablettes sont toutes orange ?")
# ch. 6
rep("le 2 et le 5 sont des chiffres de place.", "le 2 compte les dixièmes, le 5 les centièmes.")
rep("le 7 et le 5 sont des chiffres de place.", "le 7 compte les dixièmes, le 5 les centièmes.")
rep("il faut un zéro juste après la virgule. Lui, il compte.", "il faut un zéro juste après la virgule. Ce zéro-là, il faut l’écrire.")
tous("Règle les colonnes, puis les cases en plus.", "Choisis le nombre de colonnes, puis de cases en plus.", 2)
# ch. 7 : quels zéros compter ? ceux entre la virgule et le chiffre
rep("`Maintenant, le zéro passe devant le ${k}. Pèse 0,0${k} kg.`", "`Maintenant, un zéro se glisse entre la virgule et le ${k}. Pèse 0,0${k} kg.`")
rep("`Et avec deux zéros devant : 0,00${k} kg, c’est…`", "`Et avec deux zéros entre la virgule et le ${k} : 0,00${k} kg, c’est…`")
rep("c’est 0,0${k} kg : un seul zéro devant. `", "c’est 0,0${k} kg : un seul zéro après la virgule. `")
rep("c’est 0,${k} kg : aucun zéro devant. `", "c’est 0,${k} kg : aucun zéro après la virgule. `")
rep("Un zéro devant le ${k} le pousse d’une place", "Un zéro entre la virgule et le ${k} le pousse d’une place")
rep("const C07_ECRAN = 'L’écran s’allume quand tu valides.';", "const C07_ECRAN = 'L’écran de la balance s’allume quand tu valides.';")
rep("kg. L’écran reste éteint.`", "kg. L’écran de la balance reste éteint.`")
rep("Pour comparer : 3 chiffres partout. Touche", "Pour comparer : 3 chiffres après la virgule, partout. Touche")
rep("q:`Et entre ${v1} et ${v2}, deux traits voisins ?`", "q:`${v1} et ${v2} : encore deux traits voisins. Et entre les deux ?`")
# ch. 8 : gauche et droite, pas « plus tôt » et « plus loin »
rep("la virgule est un chiffre plus loin.", "la virgule est un chiffre plus à droite.")
tous("La virgule est un chiffre plus tôt", "La virgule est un chiffre plus à gauche", 3)
rep("La virgule est 2 chiffres plus tôt.", "La virgule est 2 chiffres plus à gauche.")
# ch. 9 : « en gros » se lisait « à peu près », dans un chapitre qui parle d'à-peu-près
rep("}, en gros : dix petits pas. `", "}, agrandi : dix petits pas. `")
rep("entre 2,3 et 2,4, en gros. Dedans", "entre 2,3 et 2,4, agrandi. Dedans")
rep("'Tu as coupé. Mais couper, ce n’est pas arrondir. '", "'Tu as enlevé le chiffre après la virgule, sans le regarder. '")
rep("Le dernier 9 ne compte pas : il est trop petit pour faire passer le milieu.", "Le dernier 9, ce sont 9 centièmes : trop peu pour dépasser le milieu.")
rep("Lesquels ? Touche ce bout de ligne.", "Lesquels ? Touche la ligne entre ces deux traits.")
# ch. 10 : le jumeau de « quelle fraction d'une tablette » (3 pizzas à l'écran : sur une seule, ou sur les trois ?)
rep("Tu as quelle part d’une pizza ?", "Tu as quelle part d’une seule pizza ?")
rep("Tu as quelle part d’une tablette ?", "Tu as quelle part d’une seule tablette ?")
rep("Chacun reçoit quelle part d’un euro ?", "Chacun reçoit quelle part d’un seul euro ?")
# ch. 13
rep("q:'Vous êtes 2 personnes sur 4. C’est quelle part de la recette ?'", "q:'La recette est pour 4 personnes. Vous êtes 2. C’est quelle part de la recette ?'")
rep("'2 personnes en moins, ce n’est pas 2 grammes en moins. On prend la même part de tout :", "'Vous êtes la moitié des 4 personnes. On prend la même part de tout :")
rep("Alors on partage les paquets, puis on remet le 0.", "Alors on partage les paquets. 4 paquets de 10 : 40.")
# ch. 14
rep("Léo cale les deux nombres à droite.", "Léo aligne les deux nombres à droite.")
rep("h:'Oui, c’est bien calé'", "h:'Oui, c’est bien aligné'")
# ch. 15
rep("Le film en utilise ${frp(1, 2, '.')} Mets d’abord", "Le film utilise ${fr(1, 2)} d’une batterie entière. Mets d’abord")
rep("L’horloge a 12 parts de 5 minutes. Ça fait combien de minutes ?", "L’horloge a 12 parts de 5 minutes. Tes devoirs durent combien de minutes ?")
# ch. 16
rep("`${aide} Sans calculer : par rapport à 12, c’est…`", "`${aide} Sans calculer : moins que 12, pareil, ou plus ?`")
rep("`Sans calculer. ${t} : par rapport à 12, c’est…`", "`Sans calculer. ${t} : moins que 12, pareil, ou plus ?`")
rep("`Sans calculer. ${n} × ${t} : par rapport à ${n}, c’est…`", "`Sans calculer. ${n} × ${t} : moins que ${n}, pareil, ou plus ?`")
rep("les cases sont pareilles toutes seules.", "les cases ont déjà la même taille.")
tous("Voilà pourquoi « de » veut dire « fois ».", "« De » et « fois » : le même calcul.", 2)
# ch. 17
rep("Un morceau entier, c’est 2 tiers. Ce reste, c’est…", "Un morceau entier, c’est 2 tiers. Ce reste, c’est quelle part d’un morceau ?")
rep("Le tiers en pointillés n’existe pas.", "Le tiers en pointillés, c’est celui qui manque.")
# ch. 18
tous("La moitié de 200 : 100. La moitié de 100 : 50. En tout : 150.", "300, c’est 200 et 100. La moitié de 200 : 100. La moitié de 100 : 50. En tout : 150.", 2)
rep("Jamais les personnes sans leur riz.", "Quand j’ajoute des personnes, j’ajoute aussi leur riz.")
# ch. 19
rep("Pour une hausse, j’ajoute à 100 %. Pour une baisse, j’enlève à 100 %.", "Pour une hausse, j’ajoute aux 100 %. Pour une baisse, j’enlève des 100 %.")
rep("'Oui. Ton pari était bon. On ne calcule jamais 25 % de 60 €.'", "'Oui. Ton pari était bon. Les 25 % se comptent sur le prix d’avant : 80 €.'")
# ch. 20
rep("q:'J’ajoute 3 sur la ligne. Le plus petit des trois nombres ?'", "q:'Je place 3 sur la ligne. Le plus petit des trois nombres ?'")
rep("q:'Regarde ces lignes. Le − du milieu devient +.", "q:'Regarde ces calculs. Le − du milieu devient +.")
# ch. 21
rep("oui:'Avec un « + », on avance. Là, oui : on tombe sur 0.'", "oui:'Avec un « + », on avance. On tombe sur 0.'")
# ch. 23 : la règle « × avant + » n'arrive qu'au chapitre 24
rep("'Voilà pourquoi on fait\\u00a0×\\u00a0avant + et −. Le + 1 vient en dernier : on le défait en premier.'", "'Le + 1 vient après le paquet. Il vient en dernier : on le défait en premier.'")
rep("'8 partagé en 4 fait 2, mais pas 6.'", "'6 partagé en 4, ça ne fait pas 2.'")
# ch. 25
rep("'Le prix d’un seul ouvre toutes les portes.'", "'Avec le prix d’un seul, tu trouves tous les autres prix.'")
rep("'Pourquoi ça ne marche pas de lire les minutes après la virgule ?'", "'Après la virgule, ce ne sont pas des minutes. Pourquoi ?'")
rep("q:'Attention, l’inverse. Tu as 11 perles.", "q:'Attention, c’est le contraire. Tu as 11 perles.")

# 7. 01/01 — Les phrases signalées par les lecteurs et laissées le 30/12, revues cette fois sur leur écran (photo de chaque page).
#    Réécrites : celles qui restent floues même avec le dessin. Laissées : celles que le dessin rend claires (« la ligne « après » », etc.).
# ch. 4 : dire ce qui est pareil ; « chemin » voulait dire « méthode » (et « trajet » au ch. 3)
rep("q:'Les mêmes parts. Le plus grand ?'", "q:`Les mêmes parts : des ${PL(b)}. Le plus grand ?`")
rep("q:'Autant de parts. Le plus grand ?'", "q:`Autant de parts : ${hh} et ${hh}. Le plus grand ?`")
rep("S.note('Mêmes parts ? Je compte. Autant de parts ? Les plus grosses gagnent. Une avant la moitié, l’autre après ? Ça suffit. Sinon, je recoupe.')",
    "S.note('Mêmes parts, comme des huitièmes ? Je compte. Autant de parts, comme 2 et 2 ? Les plus grosses parts gagnent. Une avant la moitié, l’autre après ? Celle d’après gagne. Sinon, je recoupe.')")
rep("tu connais quatre chemins.'", "tu connais quatre méthodes.'")
rep("q:'Le chemin le plus court ?', opts:CHEM", "q:'La méthode la plus rapide, ici ?', opts:CHEM")
rep("'Ton chemin marche, mais il est plus long. '", "'Ta méthode marche, mais elle est plus longue. '")
# ch. 5
rep("S.note('Nos nombres marchent par paquets de 10. Avec la virgule, on continue vers les petits. C’est pour ça qu’on coupe en 10 : pas en 4, pas en 8.')",
    "S.note('Nos nombres marchent par paquets de 10 : toujours 10 petits pour 1 grand. Voilà pourquoi, avec la virgule, on coupe en 10.')")
rep("but:`Sans les tablettes, sans le nombre écrit. Place ${dec(x2)}.`", "but:`Les tablettes sont parties. Le nombre ne s’affiche plus. Place ${dec(x2)}.`")
# ch. 8 : plus de « jamais » sur des gestes que personne n'a faits ; « règle » était aussi l'outil pour mesurer
rep("S.note('Le zéro n’est pas la règle. La règle : chaque chiffre glisse d’une colonne. On écrit un zéro seulement pour garder une place : une colonne vide entre les chiffres et la virgule.')",
    "S.note('Le truc de Tom marche avec 4. Il rate avec 2,5. Ce qui marche toujours : chaque chiffre glisse d’une colonne. On écrit un zéro seulement quand une colonne reste vide avant la virgule : il garde la place.')")
rep("Et dans chaque colonne vide entre les chiffres et la virgule. Jamais tout devant. Jamais tout au bout, après la virgule.')",
    "Et dans chaque colonne vide entre un chiffre et la virgule. Les autres colonnes restent vides.')")
rep("Le zéro garde la place des unités. Pas de zéro tout devant. Pas de zéro au bout, après la virgule.`", "Le zéro garde la place des unités. Après la virgule, les colonnes restent vides.`")
rep("Il sert aussi à partager. Donner 1 € à chacun des 10 amis, c’est prendre un paquet de 10 €.')", "Il sert aussi à partager en parts égales. C’est le même signe.')")
# ch. 9
rep("'Tu as choisi 4. Le 6 ne compte pas : il est trop petit. '", "'Tu as choisi 4. Le 6 ne décide pas : ce sont des centièmes, bien plus petits. '")
# ch. 10
rep("S.note('Au chapitre 3, ÷ faisait des paquets. Ici, ÷ partage. C’est le même signe. On partage 3 en 4 parts égales.')",
    "S.note('Le signe ÷ veut dire ici : on partage en parts égales. 3 ÷ 4 : on partage 3 en 4 parts égales.')")
rep("Fabrique la part d’un ami, dans cette pizza : coupe, puis touche ses parts.'", "Montre la part d’un ami dans cette pizza : coupe-la avec +, puis touche les parts qu’il reçoit.'")
rep("Fabrique la part d’un seul : coupe, puis touche ses parts.`", "Montre la part d’un seul : coupe, puis touche les parts qu’il reçoit.`")
rep("Tombe-t-on pile sur 10 parts ? Appuie sur + jusqu’à 10 ou plus, puis valide.`", "Pour écrire avec une virgule, il faut 10 parts. Appuie sur + : chaque part se recoupe. Arrête-toi à 10 parts, ou dès que tu dépasses. Puis valide.`")
# ch. 11 : « gros nombres » voulait dire « grands nombres » au ch. 4
rep("est entre quels gros nombres ?`", "est entre quels nombres entiers ?`")
rep("est entre les gros nombres`", "est entre les nombres entiers`")
rep("if(/gros nombres/.test(html))", "if(/entre (quels|les) nombres entiers/.test(html))")
rep("J’ajoute les 2 en plus : 8.", "J’ajoute les 2 tiers en plus : 8.")
rep("q:`Sous la ligne : les septièmes, comptés par 7. ", "q:`Sous chaque nombre entier : son nombre de septièmes. ")
# ch. 12
rep("Coupe le prix en parts égales : une part doit faire ${pc} %.`,", "Coupe le prix en parts égales, avec + : une part doit faire ${pc} %.`,")
rep("Règle le nombre. En tout, il faut ${N} €.`", "Règle le nombre avec +. Toutes les parts ensemble : ${N} €.`")
rep("q:`${fr(x, y)} ou ${p2} % ? D’abord, la même écriture. ", "q:`Le plus grand : ${fr(x, y)} ou ${p2} % ? D’abord, écris-les pareil, en %. ")
rep("Coupe la droite en morceaux égaux. Puis place 40 %.'", "Coupe la droite en morceaux égaux, autant que de colonnes. Puis place 40 %.'")
# ch. 13 : le mot « le tout » vient après la chose
rep("'Avant, le tout, c’était une tablette ou une pizza. Ici, le tout, ce sont les 20 € ensemble.'", "'Avant, tu coupais une tablette ou une pizza. Ici, tu partages 20 € ensemble. Ce qu’on partage, on l’appelle le tout.'")
rep("C’est la même assiette. Seul le tout change : 3 pizzas, ou une seule.`", "C’est la même assiette : ${fr(3, 4)} d’une seule pizza, et ${fr(1, 4)} des 3 pizzas ensemble.`")
# ch. 14
rep("q:`Sans l’appli, comment voir que 0,${t} est faux ?`", "q:`Un élève écrit 0,${t}. Sans l’appli, comment voir que c’est faux ?`")
rep("q:'Sans calculer juste : à peu près combien ? Ce total est…'", "q:'Ne calcule pas : pense « à peu près ». Le total de Sam est…'")
rep("Très loin de « à peu près » : impossible.')", "Un total très loin de ton « à peu près » : impossible aussi.')")
rep("Saut 1 : des petites pièces, pour finir par un 0.", "Saut 1 : des petites pièces, jusqu’à un prix qui finit par 0.")
rep("Enlève 0,8 : place le résultat sur la droite.'", "Enlève 0,8 : place le résultat sur la ligne du bas.'")
# ch. 15
rep("Un bas est dans la liste de l’autre : j’en recoupe une.", "Un bas est dans la liste de l’autre, comme 4 dans la liste de 2 : je recoupe une seule tablette.")
rep("but:'Cherche une coupe qui tombe juste dans les deux tablettes : chaque trait noir doit tomber sur un trait de coupe.'",
    "but:'Recoupe les deux tablettes avec +. Cherche un nombre de parts qui tombe juste : chaque gros trait noir doit être sur un trait de coupe.'")
# ch. 16
rep("q:'Sans le carré. 3 fois 4, puis demande-toi : 12 quoi ?'", "q:'Sans le carré : 0,3 × 0,4. Fais 3 fois 4, puis demande-toi : 12 quoi ?'")
# ch. 17
tous("La réponse n’est pas toujours le nombre du bas.", "Tout à l’heure, la réponse était 4, comme le bas : un hasard.", 2)
rep("q:'Avec la règle : 1,5 ÷ 0,25. Il y a un trait tous les demi-litres.", "q:'Maintenant avec la règle de calcul : 1,5 ÷ 0,25. Sur la bouteille, il y a un trait tous les demi-litres.")
rep("'8 tiers : 3, 6, et il en reste 2.", "'8 tiers de verre : 3 tiers font 1 verre, 6 tiers font 2 verres, et il reste 2 tiers.")
rep("'Regarde la taille du morceau, à côté de 1.'", "'Regarde le nombre après ÷ : c’est la taille du morceau. Compare-le à 1.'")
# ch. 18 : « en face » désigne plutôt la même colonne ; on dit « les deux voisins du ? »
rep("On multiplie les deux nombres en face, en croix. Puis on divise", "On multiplie les deux voisins du nombre cherché, en croix. Puis on divise")
rep("on a multiplié les deux nombres en face, en croix : 5 × 6.'", "on a multiplié les deux voisins du « ? », en croix : 5 × 6.'")
rep("oui:'3 et 8 sont en face, en croix. ", "oui:'3 et 8 sont les deux voisins du « ? ». On les multiplie en croix. ")
rep("' En croix, en face du « ? » : 3 et 8.", "' En croix, on prend les deux voisins du « ? » : 3 et 8.")
rep("'On empile 5 rangées de 3 kg. Pourquoi 5 ? Parce que chaque colonne aura 5 kg. Et c’est 5 kg qu’on cherche.'",
    "'On empile 5 rangées de 3 kg dans une caisse. Ensuite, on regardera la caisse debout : chaque colonne fera 5 kg. Et c’est 5 kg qu’on cherche.'")
rep("'Cette échelle ne sert pas à grimper. C’est la règle du plan : elle dit combien vaut 1 cm.'", "'L’échelle du plan, c’est cette phrase : « 1 cm pour 2 m ». Elle dit combien vaut 1 cm du plan.'")
# ch. 19
rep("Compare le violet et le marron.'", "Compare le violet (ajouté) et le marron (enlevé).'")
# ch. 21
rep("On t’enlève 4 fois ce nombre, et tu gagnes 3 €.", "On t’enlève 4 fois le nombre caché « ? », et tu gagnes 3 €.")
tous("On compte des cases, pas des euros à rendre", "Une part se compte en cases", 3)
rep("q:`Pourquoi le « − » reste ? Un nombre fois son inverse doit faire 1. Essaie <b>sans</b> le « − » :", "q:`Pourquoi l’inverse garde le « − » ? Un nombre fois son inverse doit faire 1. Essaie avec ${frp(3, 2, ',')} <b>sans</b> « − » :")
# ch. 23
rep("18 partagé en 3. Avec 18 − 3 = 15 € la place, 3 places feraient 45 €. Beaucoup trop !'", "18 partagé en 3, ça fait 6. Vérifie : 6 + 6 + 6 = 18 €.'")
# ch. 24
rep("`Sans calculatrice, comment savoir ? Coupe 1 en 10 morceaux : 10 dixièmes. Partage-les entre 3 amis. Donne à chacun le plus possible.`",
    "`Sans calculatrice : est-ce que ${fr(1, 3)} s’arrête ? Voici 1, coupé en 10 dixièmes. Partage-les entre 3 amis : donne à chacun le plus possible, avec +.`")
rep("Tu connais la croix du chapitre 18. Ici, on ne divise pas : on compare les deux résultats.'", "Au chapitre 18, après la croix, on divisait. Ici, on s’arrête avant : on compare les deux résultats.'")
# ch. 25
rep("Sinon : pour acheter assez, l’entier du dessus. Pour fabriquer avec ce que j’ai, l’entier du dessous.'",
    "Sinon : pour acheter assez, le nombre entier au-dessus, comme 3 pizzas. Pour fabriquer avec ce que j’ai, le nombre entier en dessous, comme 2 bracelets.'")
