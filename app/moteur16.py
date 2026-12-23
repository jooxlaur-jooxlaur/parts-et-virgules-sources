# Section 16 : qui joue ?, suivi par idée, réveil, mission. Exécuté par sect14.py.
rep(r"""try { const v = JSON.parse(localStorage.getItem('parts-virgules') || 'null'); if(v && typeof v === 'object') save = Object.assign(save, convertis(v)); } catch(e){}""",
    r"""/* plusieurs personnes sur le même appareil : la liste des noms, et qui jouait en dernier (section 16) */
let __prof = {actif:'', liste:[{id:'', nom:''}]}; try { const v = JSON.parse(localStorage.getItem('parts-virgules-profils') || 'null'); if(v && Array.isArray(v.liste) && v.liste.length && v.liste.some(x => x.id === v.actif)) __prof = v; } catch(e){}
window.__cleSave = __prof.actif ? 'parts-virgules@' + __prof.actif : 'parts-virgules'; window.__invite = false;
try { const v = JSON.parse(localStorage.getItem(window.__cleSave) || 'null'); if(v && typeof v === 'object') save = Object.assign(save, convertis(v)); } catch(e){}""")
rep(r"""const garde = () => { try { localStorage.setItem('parts-virgules', JSON.stringify(save)); } catch(e){} };""",
    r"""const garde = () => { if(window.__invite) return; try { localStorage.setItem(window.__cleSave, JSON.stringify(save)); } catch(e){} };""")
# le code de la section vient à la toute fin du script principal : après CH, accueil, contexte, __P
rep(r"""if(TEST) Object.assign(window.__P, {OUTILS, fenOutil,""", lis('moteur16.js') + "\n" + r"""if(TEST) Object.assign(window.__P, {OUTILS, fenOutil,""")
avant('</style>', lis('moteur16.css'))
# le suivi : défi et révision notent chaque idée
rep(r"""      const ok = await Q[i](S); if(ok) pts++; else if(Q[i].idee && !rates.some(x => x.idee === Q[i].idee)) rates.push(Q[i]);""",
    r"""      const ok = await Q[i](S); noteIdee(CH[ici.ci], Q[i], ok); if(ok) pts++; else if(Q[i].idee && !rates.some(x => x.idee === Q[i].idee)) rates.push(Q[i]);""")
rep(r"""      const ok = await ordre[i].f(S); if(ok) pts++; else faux.add(ordre[i].C.id);""",
    r"""      const ok = await ordre[i].f(S); noteIdee(ordre[i].C, ordre[i].f, ok); if(ok) pts++; else faux.add(ordre[i].C.id);""")
# la révision préfère les questions des idées fragiles
rep(r"""  C6.forEach(C => { const L = shuffle((typeof C.defi === 'function' ? C.defi() : C.defi).slice()); for(let k = 0; k < Math.min(par, L.length); k++) Q.push({C, f:L[k]}); });""",
    r"""  const fragile = (C, f) => f.idee && save.idee && save.idee[cleIdee(C, f)] && save.idee[cleIdee(C, f)].s === 0 ? 0 : 1;
  C6.forEach(C => { const L = shuffle((typeof C.defi === 'function' ? C.defi() : C.defi).slice()).sort((a, b) => fragile(C, a) - fragile(C, b)); for(let k = 0; k < Math.min(par, L.length); k++) Q.push({C, f:L[k]}); });""")
# le réveil avant la première page ; l'heure de la réussite ; la mission à la fin
rep(r"""  ici.ci = ci; montre('play'); boutonVoix();
  try {
    for(let i = Math.max(0, Math.min(depart || 0, n)); i < n; i++){""",
    r"""  ici.ci = ci; montre('play'); boutonVoix();
  try {
    if(!depart && await reveil(S, C) === 'part') return;
    for(let i = Math.max(0, Math.min(depart || 0, n)); i < n; i++){""")
rep(r"""    if(ok){ save.fait[C.id] = true; if(C.id !== 'vie'""", r"""    if(ok){ save.fait[C.id] = true; if(!save.quand || typeof save.quand !== 'object') save.quand = {}; save.quand[C.id] = maintenant(); if(C.id !== 'vie'""")
rep(r"""  if(save.rev[C.id]) $('finListe').append(h('li', {class:'rappel'}, 'Pour que ça reste : je te reposerai des questions ' + quand(save.rev[C.id].t) + '.'));
  const B = $('finBtns'); B.textContent = '';""",
    r"""  if(save.rev[C.id] && !window.__invite) $('finListe').append(h('li', {class:'rappel'}, 'Pour que ça reste : je te reposerai des questions ' + quand(save.rev[C.id].t) + '.'));
  poseMission(C);
  const B = $('finBtns'); B.textContent = '';""")
rep(r"""  $('proch').hidden = !att || D.length > 0; if(att) $('proch').textContent = 'Prochaine révision : ' + quand(att) + '.';""",
    r"""  $('proch').hidden = !att || D.length > 0; if(att) $('proch').textContent = 'Prochaine révision : ' + quand(att) + '.';
  cartesAccueil();""")
rep(r"""Environ 4 minutes par chapitre. Rien n'est envoyé : tout reste sur cet appareil.""", r"""Rien n'est envoyé : tout reste sur cet appareil. Plusieurs personnes ? Touche « 👤 » en haut : chacun sa progression.""")
# l'aide « ? » explique aussi les nouveaux boutons
rep(r"""    ['#proch', 'Les révisions',""", r"""    ['#quiBtn', 'Qui joue ?', 'Ton prénom ou ta classe. Touche pour changer de personne : chacun garde sa progression. « Invité » ne garde rien.'],
    ['#cons', 'À consolider', 'Des idées qui t’ont résisté au défi. Une question par idée, pour les remettre d’aplomb.'],
    ['#mis', 'Ta mission', 'Un geste à faire sans écran, chez toi. Dis ici si tu l’as fait.'],
    ['#proch', 'Les révisions',""")
# section 17 : les mots
rep(r"""if(TEST) Object.assign(window.__P, {OUTILS, fenOutil,""", lis('lex.js') + "\n" + r"""if(TEST) Object.assign(window.__P, {OUTILS, fenOutil,""")
avant('</style>', lis('lex.css'))
rep(r"""    ask(html, muet){ $('ask').innerHTML = typo(nb(html)); serre();""", r"""    ask(html, muet){ $('ask').innerHTML = typo(nb(html)); lexique($('ask')); serre();""")
rep(r"""$('note').innerHTML = V.tete + typo(nb(html));""", r"""$('note').innerHTML = V.tete + typo(nb(html)); lexique($('note'));""")
rep(r"""    ['#quiBtn', 'Qui joue ?',""", r"""    ['#motsB', 'Les mots', 'La liste des mots du métier : fraction, tiers, virgule… Touche un mot, il s’explique.'],
    ['#ask .lexm, #note .lexm', 'Un mot souligné', 'Touche-le : sa définition s’ouvre, avec un petit dessin.'],
    ['#quiBtn', 'Qui joue ?',""")
# A24-06 : un deuxième appui trop rapide à l'endroit de « Continuer » ne doit pas choisir une réponse de la question suivante
rep(r"""        const b = h('button', {html:nb(o.h)}); b.dataset.v = o.v;
        b.onclick = () => { $('ans').classList.add('vu');""",
    r"""        const b = h('button', {html:nb(o.h)}); b.dataset.v = o.v; const pasAvant = TEST ? 0 : performance.now() + 450;
        b.onclick = () => { if(performance.now() < pasAvant) return; $('ans').classList.add('vu');""")
# ───── le pont « Refais-le ici » ─────
# toujours deux exemples (le deuxième n'est plus réservé à ceux qui se sont trompés)
rep(r"""function pont(tours){ const f = async S => { for(let t = 0; t < tours.length; t++){ const e = await pontTour(S, tours[t], t); if(!e) break; } }; f.id = 'pont'; f.pont = tours; return f; }""",
    r"""function pont(tours){ const f = async S => { for(let t = 0; t < Math.min(2, tours.length); t++) await pontTour(S, tours[t], t); }; f.id = 'pont'; f.pont = tours; return f; }""")
rep(r"""S.vif(t ? 'Refais-le ici · encore un, pour être sûr' : 'Refais-le ici');""", r"""S.vif(t ? 'Refais-le ici · un deuxième, avec d’autres nombres' : 'Refais-le ici');""")
# l'erreur : la consigne reste, la boîte dit « Pas encore », où tu es, puis l'indice
rep(r"""    S.ask(p.dis || 'Refais la même quantité ici.'); let e = 0;
    for(;;){ await S.bouton('Valider'); if(ok() && !(p.exact && C.n() !== sol.n)) break;
      if(ok()){ S.ask(p.exactMot || `Même quantité ! Mais coupe comme l’exemple : en ${sol.n}.`); continue; }
      e++; fautes++;
      if(e === 1) S.ask(pAide(p, C, sol, 1)); else if(e === 2){ EX[i].num(); S.ask(pAide(p, C, sol, 2)); C.num(); }
      else { C.pose(sol.n, sol.k); C.num(); S.ask('Regarde : c’est là. Compare avec l’exemple.'); await S.bouton('J’ai vu'); break; } }""",
    r"""    S.ask(p.dis || 'Refais la même quantité ici.'); let e = 0;
    const ouJeSuis = () => { const ty = p.cible.type, k = C.k(), n = C.n(); if(!k || ty === 'tableau' || ty === 'carre' || ty === 'ecrit' || (p.cible.U || 1) >= 8 || p.cible.labs || p.cible.uv) return '';
      if((p.cible.U || 1) > 1) return ty === 'droite' ? `Là, tu es à ${k} ${k > 1 ? 'petits pas' : 'petit pas'} depuis 0. ` : '';
      return ty === 'droite' ? `Là, tu es à ${k} pas sur ${n}. ` : `Là, tu as pris ${plu(k, 'part')} sur ${n}. `; };
    const sansTete = t => String(t).replace(/^(Presque|Pas encore)\.\s*/, '');
    for(;;){ await S.bouton('Valider'); if(ok() && !(p.exact && C.n() !== sol.n)) break;
      if(ok()){ S.note('Pas encore. ' + sansTete(p.exactMot || `C’est la même quantité. Mais coupe comme l’exemple : en ${sol.n}.`), true, true); continue; }
      e++; fautes++;
      if(e === 1) S.note('Pas encore. ' + ouJeSuis() + sansTete(pAide(p, C, sol, 1)), true, true); else if(e === 2){ EX[i].num(); S.note('Pas encore. ' + ouJeSuis() + sansTete(pAide(p, C, sol, 2)), true, true); C.num(); }
      else { C.pose(sol.n, sol.k); C.num(); S.note('Regarde : c’est là.' + (T.tag ? '' : ' Compare avec l’exemple.'), true, true); await S.bouton('J’ai vu'); break; } }
    $('note').textContent = ''; $('note').className = '';""")
# le nom posé sur la droite : une fraction s'écrit l'une sur l'autre, comme partout ailleurs
rep(r"""    if(L.nom) g.append(tx(Math.max(x0 + 6, Math.min(x1 - 6, fin)), y - (L.nums ? 32 : 22), L.nom, 'etiq fh', 17)); return L; };""",
    r"""    if(L.nom){ const mf = /^(\d+)\/(\d+)$/.exec(String(L.nom)), xn = Math.max(x0 + 8, Math.min(x1 - 8, fin));
      const zf = o.petit || B.h < 80 ? 13 : 17; g.append(mf ? fsvg(xn, y - 14 - zf, +mf[1], +mf[2], zf) : tx(xn, y - (L.nums ? 32 : 22), L.nom, 'etiq fh', 17)); } return L; };""")
# le dessin reprend sa taille quand l'explication est partie (il restait petit, avec un grand vide dessous)
rep(r"""  const serre = () => { const P = $('play'), p0 = sv.classList.contains('petit'); P.classList.remove('fil');""",
    r"""  const serre = () => { if(!$('note').textContent && (sv.classList.contains('petit') || sv.style.maxHeight)){ sv.classList.remove('petit'); sv.style.maxHeight = ''; $('ans').classList.remove('court'); }
    const P = $('play'), p0 = sv.classList.contains('petit'); P.classList.remove('fil');""")
# le dessin rétréci reprend la place qui reste libre sous le texte (le cran « petit » est fixe : il laissait souvent un vide)
rep(r"""if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); cede = true; serre0(); } } suiteBas(); };""",
    r"""if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); cede = true; serre0(); } }
    regonfle(); clearTimeout(regonfle.t); regonfle.t = setTimeout(() => { if(ici.ecran === 'play'){ regonfle(); suiteBas(); } }, 90);
    suiteBas(); };
  function regonfle(){ try { const M = $('milieu'), P = $('play'); if(M.clientHeight && (sv.classList.contains('petit') || sv.style.maxHeight) && M.scrollHeight <= M.clientHeight + 2){ const k = [...M.children].filter(x => x.id !== 'plusBas' && x.getClientRects().length);
        const vide = k.length ? M.getBoundingClientRect().bottom - k[k.length - 1].getBoundingClientRect().bottom : 0, hs = sv.getBoundingClientRect().height;
        if(vide > 18 && hs > 0) sv.style.maxHeight = Math.round(Math.min(hs + vide - 10, P.clientHeight*.4)) + 'px'; } } catch(e){} }""")
# pont : une droite sous une tablette a la même longueur qu'elle (on peut « descendre » la tablette sur la droite)
rep(r"""const p = P[i], B = deux ? {x:36, y:162 + i*68, w:284, h:64} : {x:20, y:164, w:300, h:128};""",
    r"""const p = P[i], aligne = p.ex.type === 'barre' && p.cible.type === 'droite' && p.ex.a <= p.ex.b && (p.cible.U || 1) === 1 && !p.cible.zero,
      B = deux ? (aligne ? {x:44, y:162 + i*68, w:252, h:64} : {x:36, y:162 + i*68, w:284, h:64}) : (aligne ? {x:14, y:164, w:312, h:128} : {x:20, y:164, w:300, h:128});""")
# ───── Coup d'œil : mode « le plus grand ? » (chapitre 4), droites toujours graduées, bilan écrit en vraies fractions ─────
rep(r"""const P = oeilPaires(o), rate = [];""", r"""const P = o.grand ? oeilGrand(o) : oeilPaires(o), rate = [];""")
rep(r"""S.ask(o.intro || 'Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.');""",
    r"""S.ask(o.intro || (o.grand ? 'Deux fractions. Laquelle est la plus grande ? Réponds d’un coup d’œil.' : 'Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.'));""")
rep(r"""tx(170, 160, o.paires ? '10 paires' : '10 paires de dessins', 'etiq doux', 19)""", r"""tx(170, 160, o.paires || o.grand ? '10 paires' : '10 paires de dessins', 'etiq doux', 19)""")
rep(r"""S.ask(o.q || 'La même quantité ?', i > 0); const bon = p.pareil ? 'p' : 'n', r = await S.choix([{h:o.oui || 'Pareil', v:'p'}, {h:o.non || 'Pas pareil', v:'n'}], bon);""",
    r"""S.ask(o.q || (o.grand ? 'Laquelle est la plus grande ?' : 'La même quantité ?'), i > 0); const bon = o.grand ? p.grand : p.pareil ? 'p' : 'n',
        r = await S.choix(o.grand ? (pile ? [{h:'▲ en haut', v:'g'}, {h:'pareil', v:'p'}, {h:'▼ en bas', v:'d'}] : [{h:'◀ à gauche', v:'g'}, {h:'pareil', v:'p'}, {h:'à droite ▶', v:'d'}]) : [{h:o.oui || 'Pareil', v:'p'}, {h:o.non || 'Pas pareil', v:'n'}], bon);""")
rep(r"""S.note('Regarde. ' + oeilPourquoi(p) + (deux && !o.paires ? ' Compare les deux longueurs orange.' : ''), true); await S.suite(); } }""",
    r"""S.note('Regarde. ' + (o.grand ? pqGrand(p) : oeilPourquoi(p)) + (deux && !o.paires ? ' Compare les deux longueurs orange.' : ''), true); await S.suite(); } }""")
rep(r"""tx(170, y + 50, (p.pareil ? o.oui || 'pareil' : o.non || 'pas pareil').toLowerCase(), 'etiq doux', 14)); });""",
    r"""tx(170, y + 50, (o.grand ? (p.pareil ? 'pareil' : 'plus grand : ' + pNom(p.grand === 'd' ? p.d : p.g)) : p.pareil ? o.oui || 'pareil' : o.non || 'pas pareil').toLowerCase(), 'etiq doux', o.grand ? 13 : 14)); });""")
rep(r"""else sp.n = v[1] <= 12 ? v[1] : type === 'droite' && v[1] === 100 ? 10 : 0;""",
    r"""else sp.n = v[1] <= 12 ? v[1] : type === 'droite' && v[1] === 100 ? 10 : 0; if(type === 'droite' && !sp.n && v[1] <= 12) sp.n = v[1];""")
rep(r"""oeil({pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true, min:.08, max:.3,""",
    r"""oeil({grand:true, pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true, min:.08, max:.3,""")

# ───── Coup d'œil : deux tablettes ou deux droites se posent l'une sous l'autre, en grand (les vignettes côte à côte étaient trop petites pour voir un cran d'écart) ─────
rep(r"""[[p.g, G], [p.d, D]].forEach(([sp, B]) => sv.append(s('rect', {x:B.x, y:B.y, width:B.w, height:B.h, rx:14, class:'ocarte'}), pDessin(sp, boite(sp, B)).g));""",
    r"""const fin2 = t => t === 'barre' || t === 'droite', pile = [p.g, p.d].every(sp => fin2(sp.type) || sp.type === 'ecrit') && [p.g, p.d].some(sp => fin2(sp.type)), G2 = pile ? {x:14, y:58, w:312, h:108} : G, D2 = pile ? {x:14, y:176, w:312, h:108} : D,
        boite2 = (sp, B) => !pile ? boite(sp, B) : fin2(sp.type) ? {x:B.x + 16, y:B.y + 8, w:B.w - 32, h:92} : {x:B.x, y:B.y + 4, w:B.w, h:100};
      [[p.g, G2], [p.d, D2]].forEach(([sp, B]) => sv.append(s('rect', {x:B.x, y:B.y, width:B.w, height:B.h, rx:14, class:'ocarte'}), pDessin(sp, boite2(sp, B)).g));""")
# bilan du Coup d'œil : les fractions s'écrivent l'une sur l'autre
rep(r"""sv.append(tx(170, y + 30, nom, 'etiq', Math.min(mots ? 23 : 19, place/(nom.length*.56))), tx(170, y + 50,""",
    r"""sv.append(nomSvg(170, y + 30, nom, Math.min(mots ? 23 : 19, place/(nom.length*.56))), tx(170, y + 50,""")
# pont : les pas se numérotent jusqu'à 20 ; une droite fine (10 pas et plus) a ses boutons « un petit pas »
rep(r"""num(){ if(L.n*L.U <= 12){ L.nums = true; L.draw(); } }""", r"""num(){ if(L.n*L.U <= 20){ L.nums = true; L.draw(); } }""")
rep(r"""const fin = !c.libre && (c.U || 1) >= 15 && (c.n || 1) === 1 && !c.v0 && !c.uv ? S.compteur({min:0, max:c.U, val:0, mot:c.unite || 'sur la droite', on:v => { L.k = v; L.draw(); }}) : null""",
    r"""const NN = (c.n || 1)*(c.U || 1), fin = !c.libre && !c.v0 && !c.uv && !c.zero && (((c.U || 1) >= 15 && (c.n || 1) === 1) || ((c.n || 1) > 1 && NN >= 10)) ? S.compteur({min:0, max:NN, val:0, mot:(c.n || 1) > 1 ? 'petits pas depuis 0' : c.unite || 'sur la droite', on:v => { L.k = v; try { lit(); } catch(_){} L.draw(); }}) : null""")
# la raison d'une erreur s'affiche aussi en révision, en « À consolider » et au réveil (pas seulement dans le défi)
rep(r"""  if(!ok && S.etape === 'defi') S.pourquoi = (o.non && o.non(r)) || o.pq || '';""",
    r"""  if(!ok && (S.etape === 'defi' || $('play').classList.contains('revision'))) S.pourquoi = (o.non && o.non(r)) || o.pq || '';""")

# pont, phrases à finir : une fin fausse reçoit le même verdict que partout (« Ce n'est pas ça » + la raison)
rep(r"""if(pq){ S.note(pq, true); await S.suite(); $('note').textContent = ''; $('note').className = ''; } else await S.suite(); }""",
    r"""S.note(/^(Regarde|Non|Pas |Presque)/.test(pq) ? pq : 'Regarde. ' + (pq || 'La bonne fin est écrite en vert.'), true); await S.suite(); $('note').textContent = ''; $('note').className = ''; }""")

# défi raté : les idées à revoir, une par ligne (elles étaient collées par des points), jusqu'à 4, et le compte du reste
rep(r"""    if(rates.length) S.note('À revoir : ' + rates.slice(0, 3).map(x => x.idee).join(' · ') + '.', true);""",
    r"""    if(rates.length) S.note('À revoir :' + rates.slice(0, 4).map(x => `<span class="arv">${x.idee}</span>`).join('') + (rates.length > 4 ? `<span class="arv doux">et ${rates.length - 4} ${rates.length - 4 > 1 ? 'autres idées' : 'autre idée'}</span>` : ''), true);""")

# compteur : « 1 part », pas « 1 parts » (le premier mot s'accorde avec le nombre)
rep(r"""h('div', {class:'cval'}, out, h('small', null, o.mot || 'parts')), plus));
      const maj = () => { out.textContent = val;""",
    r"""h('div', {class:'cval'}, out, h('small', null, o.mot || 'parts')), plus));
      const motC = o.mot || 'parts', motS = (() => { const W = motC.split(' '); for(let i = 0; i < W.length; i++){ if(/^(par|dans|de|du|des|d’\S*|à|au|aux|sur|en|pour|qui|que|depuis|avant|après|entre|sous|chez|avec|sans|et|ou|vers)$/.test(W[i])) break; if(/^(pas|fois|tas|plus|moins|tous)$/.test(W[i])) continue; W[i] = W[i].replace(/eaux$/, 'eau').replace(/aux$/, 'al').replace(/s$/, ''); } return W.join(' '); })(), petitC = out.parentNode.querySelector('small');
      const maj = () => { out.textContent = val; petitC.textContent = val <= 1 ? motS : motC;""")
# le défi lancé seul (tests, raccourcis) est bien un défi : les explications d'erreur s'y affichent
rep(r"""montre('play'); boutonVoix(); return defi(S, CH[ci].defi, CH[ci].seuil)""",
    r"""montre('play'); boutonVoix(); S.etape = 'defi'; return defi(S, CH[ci].defi, CH[ci].seuil)""")

# ── vues liées discrètes ──────────────────────────────────────────────────────────────────────────
# Tant qu'aucune vue n'est ouverte, la barre « Tableau · Droite · Vues · Lié » ne prend plus de place sous le dessin :
# pendant la question, rien ; à la pause (« Continuer »), une petite pastille « Vues · Ouvrir » dans le coin du dessin.
# Un toucher ouvre la barre comme avant. Une vue ouverte reste ouverte dans tout le chapitre (comme avant).
rep(r"""    const c = lie.conf(), et = !!c && lie.etroit(); lieEl.hidden = !c || et; lieCache.hidden = !et;""",
    r"""    const calme = !$('next').hidden && !$('note').classList.contains('ko'); lie.pause = calme && lie.moi && lie.lis().L.length > 0; const c = lie.conf(), ferme = !!c && (!c.ouv.length || lie.moi) && !lie.voulu && ici.ecran === 'play' && getComputedStyle(cadreEl).flexDirection !== 'row', et = !!c && (lie.etroit() || ferme); lieEl.hidden = !c || et; lieCache.hidden = !et || (ferme && (!calme || !lie.lis().L.length || /^(oeil|pont)$/.test(((CH[ici.ci] || {}).scenes || [])[ici.i] && CH[ici.ci].scenes[ici.i].id || ''))); lieCache.classList.toggle('coin', ferme);""")
rep(r"""lieCache.onclick = () => { if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; lie.maj(); } };""",
    r"""lieCache.onclick = () => { lie.voulu = true; if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; } lie.maj(); };
new MutationObserver(() => { try { if(ici.ecran === 'play') lie.maj(); } catch(e){} }).observe($('next'), {attributes:true, attributeFilter:['hidden']});""")
rep(r"""  page(){ lie.fermeGrand(true); lie.plie = false;""", r"""  page(){ lie.fermeGrand(true); lie.voulu = false; lie.plie = false;""")

# Une page qui a coupé les vues (« lie.moi ») les retrouve à la pause, si elle a publié un nombre : la pastille « Vues · Ouvrir » revient,
# la réponse est déjà donnée, les vues ne peuvent plus la souffler.
rep(r"""  conf(){ const C = lie.aide(); if(!C || lie.moi) return null;""", r"""  conf(){ const C = lie.aide(); if(!C || (lie.moi && !lie.pause)) return null;""")

# Le compteur et les boutons d'un atelier ne restent jamais cachés par une explication d'avant (S.note cache #outils).
rep(r"""    compteur(o){ let val = o.val, bloc = false; const id = o.id || '';""", r"""    compteur(o){ $('outils').hidden = false; let val = o.val, bloc = false; const id = o.id || '';""")
rep(r"""async function essaie(S, A, o){ let e = 0, touche = TEST, montre = false; S.ask(o.but);""", r"""async function essaie(S, A, o){ let e = 0, touche = TEST, montre = false; if($('outils').childElementCount) $('outils').hidden = false; S.ask(o.but);""")

# La pastille « Juste » se pose à cheval sur le bord du haut du dessin (elle cachait un coin du dessin pendant 1 seconde).
rep(r"""const f = h('div', {id:'flash', role:'status'}, '✓ Juste'); c.append(f); setTimeout(() => f.remove(), 1100); }""",
    r"""const f = h('div', {id:'flash', role:'status'}, '✓ Juste'), r = c.getBoundingClientRect(); f.style.top = Math.max(4, r.top - 16) + 'px'; f.style.right = Math.max(6, innerWidth - r.right + 10) + 'px'; document.body.append(f); setTimeout(() => f.remove(), 1100); }""")

# Bilan du Coup d'œil : score moins écrasant, seuil à 8 sur 10, mots plus lisibles (A12-38).
rep(r"""sv.append(tx(170, 54, pts + ' sur ' + P.length, 'etiq', 44));""", r"""sv.append(tx(170, 48, pts + ' sur ' + P.length, 'etiq', 32));""")
rep(r"""'etiq doux', o.grand ? 13 : 14)); });
    if(!M.length)""", r"""'etiq doux', o.grand ? 15 : 16)); });
    if(!M.length)""")
rep(r"""    S.ask(pts >= 9 ? 'Coup d’œil réussi.' :""", r"""    S.ask(pts >= 8 ? 'Coup d’œil réussi.' :""")
rep(r"""    if(pts < 9){ S.note(`Pour réussir : 9 sur 10. Tu peux refaire 10 autres paires, ou continuer.""", r"""    if(pts < 8){ S.note(`Pour réussir : 8 sur 10. Tu peux refaire 10 autres paires, ou continuer.""")

# Écran de fin : titre sur deux lignes, boutons toujours visibles en bas (A12-45, A14-51).
rep(r"""$('finTitre').textContent = C.titre || 'Chapitre ' + (ci + 1) + ' réussi. Tu sais maintenant :';""",
    r"""if(C.titre) $('finTitre').textContent = C.titre; else { $('finTitre').textContent = 'Chapitre ' + (ci + 1) + ' réussi.'; $('finTitre').append(h('small', null, 'Tu sais maintenant :')); } $('fin').scrollTop = 0;""")

rep(r"""const r = h('button', null, '↻ Refaire ce chapitre'); r.onclick = () => jouer(ci, 0); B.append(r);""", r"""const r = h('button', {'aria-label':'Refaire ce chapitre'}, '↻ Refaire'); r.onclick = () => jouer(ci, 0); B.append(r);""")

# Le dessin reprend la place libre aussi après une mise à jour des vues (elle effaçait la hauteur rendue : le dessin restait petit, avec un vide dessous).
rep(r"""  $('milieu').onscroll = suiteBas; lie.serre = () => { if(ici.ecran === 'play') serre(); };""", r"""  $('milieu').onscroll = suiteBas; lie.regonfle = regonfle; lie.serre = () => { if(ici.ecran === 'play') serre(); };""")

# Quand l'explication ne tient pas : d'abord les réponses se rangent (ta réponse | la bonne, côte à côte), ensuite seulement le dessin rétrécit.
rep(r"""    if(M.scrollHeight > M.clientHeight + 6){ trop = true; sv.classList.add('petit'); }""",
    r"""    if(M.scrollHeight > M.clientHeight + 6 && $('note').textContent && $('ans').classList.contains('vu')) $('ans').classList.add('court');
    if(M.scrollHeight > M.clientHeight + 6){ trop = true; sv.classList.add('petit'); }""")
# À la pause, une page qui avait fait taire les vues ne les voile plus (« Valide d'abord » alors que tout est validé).
rep(r"""  voile(){ return lie.pari || lie.moi || """, r"""  voile(){ return lie.pari || (lie.moi && !lie.pause) || """)

# nb() ne touche plus à l'intérieur des balises quand le texte contient un dessin (une espace insécable cassait les tracés des SVG écrits dans « sait »).
rep(r"""const nb = x => nbT(x).replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '<sup class="ex">' + [...m].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + '</sup>');""",
    r"""const nb1 = x => nbT(x).replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '<sup class="ex">' + [...m].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + '</sup>');
const nb = x => /<(svg|path|g|line|circle|rect)\b/.test(String(x)) ? String(x).split(/(<[^>]*>)/).map((t, i) => i % 2 ? t : nb1(t)).join('') : nb1(x);""")
# Noms du bilan du Coup d'œil : le « % » et le « € » sont larges, le mot suivant leur collait (« 25 %de 80 € »).
rep(r"""Math.max(...t.split('/').map(q => q.length))*z*.6 + 6 : t.length*z*.56), esp = z*.32""", r"""Math.max(...t.split('/').map(q => q.length))*z*.6 + 6 : (t.length + (t.match(/[%€mMwW]/g) || []).length*.45)*z*.56), esp = z*.32""")
