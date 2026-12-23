# ───────── les outils refaits d'après l'audit élève (AOU-16…19, 23…106, 127…130) ─────────
# 1. les briques : compteur, tableau blanc, case à écrire
bloc("function plan(ob, w, hh){", "/* un bouton − / + relié à e[k] */", r"""function plan(ob, w, hh){ const svg = s('svg', {viewBox:`0 0 ${w} ${hh}`, role:'img', 'aria-label':'Dessin de l’outil'}), txt = h('div', {class:'otxt', 'aria-live':'polite'}), ctl = h('div', {class:'octl'}); ob.append(h('div', {class:'ovisu', style:`--hd:${Math.round(hh*.7)}px`}, svg), txt, ctl); ctl.append(h('div', {class:'olims', 'aria-live':'polite'})); return {svg, txt, ctl}; }
""")
bloc("function pas(ctl, e, k, lab, cls, min, max, maj, o){", "function seg(ctl, e, k, opts, maj){", r"""/* o : pas (de combien), aff (comment l'écrire), liste (les seules valeurs possibles), maxT / minT (pourquoi ça s'arrête), dit (ce que fait le bouton, pour l'aide), apres (un mot après le nombre) */
function pas(ctl, e, k, lab, cls, min, max, maj, o){ o = o || {}; const f = x => typeof x === 'function' ? x() : x, aff = x => String(o.aff ? o.aff(x) : x);
  const moins = h('button', {'aria-label':'Moins : ' + lab}, '−'), plus = h('button', {'aria-label':'Plus : ' + lab}, '+'), out = h('output'), sm = h('small', {class:cls || ''}, lab), ap = o.apres ? h('small', {class:'apres'}, o.apres) : '', el = h('div', {class:'st'}, sm, moins, out, plus, ap), lim = h('p', {class:'olim'}), Z = ctl.querySelector('.olims'); lim.hidden = true; ctl.append(el); if(Z) Z.append(lim);
  const suiv = d => { if(!o.liste) return Number(e[k]) + d*(f(o.pas) || 1); const i = o.liste.indexOf(e[k]) + d; return o.liste[i]; }; let moi = 0;
  const agit = d => { const v = suiv(d); if(v === undefined) return; if(Z) [...Z.children].forEach(x => { x.dataset.moi = ''; }); lim.dataset.moi = '1'; moi = d; e[k] = v; maj(d); };
  moins.onclick = () => agit(-1); plus.onclick = () => agit(1); tient(moins); tient(plus);
  const dire = t => { lim.textContent = nbT(t || ''); lim.hidden = !t || lim.dataset.moi !== '1'; };
  return {el, lab:sm, apres:ap, moins, plus, out, lim:dire, sync(){ let a, b;
    if(o.liste){ if(!o.liste.includes(e[k])) e[k] = o.liste.reduce((m, x) => Math.abs(x - e[k]) < Math.abs(m - e[k]) ? x : m, o.liste[0]); a = suiv(-1) === undefined; b = suiv(1) === undefined; }
    else { const mn = f(min), mx = Math.max(mn, f(max)); e[k] = Math.max(mn, Math.min(mx, Math.round(Number(e[k]) || 0))); a = suiv(-1) < mn; b = suiv(1) > mx; }
    out.textContent = aff(e[k]); moins.disabled = a; plus.disabled = b;
    [[moins, a, -1, o.minT], [plus, b, 1, o.maxT]].forEach(([bt, fin, d, t]) => { bt.dataset.aide = fin ? f(t) || 'Ça ne va pas plus loin ici.' : o.dit ? o.dit(d) : `Passe à ${aff(suiv(d))}.`; });
    dire(b && moi > 0 ? f(o.maxT) : a && moi < 0 ? f(o.minT) : ''); }}; }
""")
bloc("function champ(ctl, e, k, lab, maj, o){", "const fmtM = N =>", r"""/* quand la saisie est changée ou refusée, une phrase dit pourquoi, juste dessous. o.regle : ce qu'on peut écrire. */
function champ(ctl, e, k, lab, maj, o){ o = o || {}; const ent = o.ent || 3, de = o.dec === undefined ? 3 : o.dec, S = (n, m) => n + ' ' + m + (n > 1 ? 's' : '');
  const inp = h('input', {type:'text', inputmode:de ? 'decimal' : 'numeric', autocomplete:'off', enterkeyhint:'done', 'aria-label':lab, maxlength:16}), msg = h('p', {class:'cdit', role:'status'}), el = h('div', {class:'champB'}, h('label', {class:'champ'}, h('small', null, lab), inp, o.unite ? h('small', null, o.unite) : '', ico('crayon', 'cray')), msg);
  const dit = t => { msg.textContent = nbT(t || o.regle || ''); msg.classList.toggle('non', !!t); msg.hidden = !msg.textContent; };
  const raison = (t, r) => { const x = t.trim().replace(/\./g, ','); if(!x) return ''; if(/^[−-]/.test(x)) return 'Ici, pas de nombre sous zéro. J’ai enlevé le signe −.'; if(/[^\d, ]/.test(x)) return 'Seulement des chiffres et une virgule.'; if((x.match(/,/g) || []).length > 1) return 'Une seule virgule dans un nombre.'; const [a, d = ''] = x.replace(/ /g, '').split(','); if(a.replace(/^0+(?=\d)/, '').length > ent) return `Pas plus de ${S(ent, 'chiffre')} avant la virgule. J’ai gardé ${r.val}.`; if(d.length > de) return de ? `Pas plus de ${S(de, 'chiffre')} après la virgule. J’ai gardé ${r.val}.` : 'Ici, pas de virgule.'; return ''; };
  inp.oninput = () => { const r = netNombre(inp.value, ent, de), t = raison(inp.value, r); if(r.brut !== inp.value) inp.value = r.brut; if(t || !/^0?,?0*$/.test(r.brut)) dit(t); if(o.pasZero && !mil(r.val)) return;
    if(o.max !== undefined && mil(r.val) > o.max*1000){ dit(`C’est trop grand ici. ${o.regle || ''}`); return; } if(r.val !== e[k]){ e[k] = r.val; maj(); } };
  inp.onblur = () => { const r = netNombre(inp.value, ent, de), vide = !inp.value.trim(); if(o.pasZero && !vide && !mil(r.val)) dit(`Zéro ne marche pas ici. J’ai remis ${e[k]}.`); else if(vide) dit(`Case vide. J’ai remis ${e[k]}.`); inp.value = e[k]; }; inp.onkeydown = ev => { if(ev.key === 'Enter') inp.blur(); }; inp.onfocus = () => { try { inp.select(); } catch(_){} };
  ctl.append(el); dit('');
  return {el, sync(){ const r = netNombre(e[k], ent, de); if(o.pasZero && !mil(r.val)) r.val = o.pasZero; e[k] = r.val; if(document.activeElement !== inp) inp.value = e[k]; }}; }
""")
# 2. les outils eux-mêmes
bloc("const OUTILS = [\n  {id:'parts'", "/* ═════════ LES OUTILS, SUITE", "const OUTILS = [];      // remplis plus bas, d'un seul bloc\n\n")
bloc("const O2 = [\n", "/* ═════════ LES OUTILS, TROISIÈME LOT", "")
bloc("const O3 = [\n", "const RAYONS = [[", lis('corr/ch90.js'))
rep("['Calculer', ['posee',", "['Calculer', ['compter', 'posee',")
# 3. la barre des outils : des noms sous les dessins, un seul nom par outil
rep("title:'Un autre outil'}, ico('plus'))", "title:'Changer d’outil'}, ico('plus'), h('span', null, 'Changer d’outil'))")
rep("'aria-label':'Ouvrir un autre outil'", "'aria-label':'Changer d’outil'")
rep("title:'Réduire'}, ico('bas'))", "title:'Plus petit'}, ico('bas'), h('span', null, 'Plus petit'))")
rep("title:'Agrandir'}, ico('haut'))", "title:'Plus grand'}, ico('haut'), h('span', null, 'Plus grand'))")
rep("'aria-label':'Réduire les outils'", "'aria-label':'Plus petit : réduire les outils'")
rep("'aria-label':'Agrandir les outils'", "'aria-label':'Plus grand : agrandir les outils'")
bloc("const COURT = {", "const fPoig = ", "")
rep("html:typoColle(typoEsc(ouverts.length > 1 || innerWidth < 380 ? COURT[o.id] || O.t : O.t))", "html:typoColle(typoEsc(O.t)) + (FE.etat === 'bas' && on ? '<small>touche pour rouvrir</small>' : '')")
rep("feuilleEl.hidden = true; bureau.append(feuilleEl);", r"""feuilleEl.hidden = true; bureau.append(feuilleEl);
/* l'outil en grand cache la leçon : la question reste écrite en haut, avec le bouton pour y revenir */
const fQ = h('div', {class:'fquest'}), fRev = h('button', {type:'button', class:'frev'}, ico('retour'), h('span', null, 'Revenir à la question')), fAsk = h('p'); fQ.hidden = true; fQ.append(fAsk, fRev); feuilleEl.prepend(fQ); fRev.onclick = () => etatF('bas');
const rappel = () => { const A = $('ask'), on = !!FE.mode && FE.etat === 'haut' && ici.ecran === 'play' && !vueTable; fQ.hidden = !on; if(on && fAsk.dataset.t !== A.innerHTML){ fAsk.dataset.t = A.innerHTML; fAsk.innerHTML = A.innerHTML; } fAsk.hidden = !A.textContent.trim(); };""")
rep("b.onclick = () => { FE.actif = o.id; if(FE.etat === 'bas') FE.etat = 'mi'; range(); };", "b.onclick = () => { FE.actif = o.id; if(FE.etat === 'bas') FE.etat = ici.ecran === 'play' ? 'haut' : 'mi'; range(); };")
# 4. suivre la leçon, ou se taire
bloc("const SUIT = {\n", "/* le nombre que la leçon montre en ce moment", r"""const rangQ = n => Array.from({length:n}, (_, i) => i), virgQ = q => q.b > 0 && Number.isInteger(q.a*1000/q.b) ? String(q.a/q.b).replace('.', ',') : null;
const SUIT = {
  parts:seulQ(q => entreQ(q.b, 1, 12) && entreQ(q.a, 0, q.b) ? {n:q.b, pris:rangQ(q.a)} : null),
  entiers:seulQ(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, 4*q.b) ? {forme:'barre', d:q.b, a:q.a} : null),
  egales:seulQ(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, q.b) ? {sens:'coupe', a:q.a, b:q.b} : null),
  droite:seulQ(q => entreQ(q.b, 1, 12) && entreQ(q.a, 0, 20*q.b) ? q.b === 1 ? {d:2, a:2*q.a, de:0} : {d:q.b, a:q.a, de:0} : null),
  /* deux fractions, ou une seule : on la compare à la moitié */
  comparer:L => { const ok = L.length < 3 && L.length && L.every(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, q.b)); if(!ok || (L.length === 1 && 2*L[0].a === L[0].b)) return null; const B = L[1] || {a:1, b:2}; return {a1:L[0].a, b1:L[0].b, a2:B.a, b2:B.b, rec:false, vu:true}; },
  ajouter:L => L.length === 2 && L.every(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, q.b)) ? {a:L[0].a, b:L[0].b, c:L[1].a, d:L[1].b, rec:false} : null,
  quantite:seulQ(q => q.de && entreQ(q.b, 2, 10) && entreQ(q.a, 0, q.b) && Number.isInteger(q.de) && q.de <= 60 && (q.du === '€' || q.de % q.b === 0) ? {quoi:q.du === '€' ? 'euros' : 'billes', N:q.de, b:q.b, a:q.a} : null),
  tableau:seulQ(q => q.b > 0 && 1000 % q.b === 0 && q.a >= 0 && q.a < 10*q.b ? (m => ({u:Math.floor(m/1000), d:Math.floor(m/100) % 10, c:Math.floor(m/10) % 10, m:m % 10, niv:m % 10 ? 3 : m % 100 ? 2 : 1}))(q.a*1000/q.b) : null),
  glisse:seulQ(q => { const n = virgQ(q); return n && q.a > 0 && q.a/q.b < 1000 ? {n, k:0} : null; }),
  arrondir:seulQ(q => { const n = virgQ(q); return n && q.a >= 0 && q.a/q.b < 999 ? {n, r:Math.max(0, Math.min(2, nbDec(n) - 1))} : null; }),
  unites:seulQ(q => { const g = Object.keys(GRANDEURS).find(k => GRANDEURS[k][1].includes(q.u)); if(!g || q.a <= 0 || (q.a*1000) % q.b || q.a/q.b >= 10000) return null;
    const U = GRANDEURS[g][1], de = U.indexOf(q.u); return {g, n:String(q.a*1000/q.b/1000).replace('.', ','), de, vers:Math.min(U.length - 1, de + ({L:2, kg:3, km:3, m:2}[q.u] || 1))}; }),
  carre:seulQ(q => { if(!(q.b > 0 && 100 % q.b === 0 && entreQ(q.a, 0, 10*q.b - 1))) return null; let u = Math.floor(q.a/q.b), r = q.a - u*q.b; if(!r && u){ u--; r = q.b; } return {u, n:r*100/q.b, cases:null}; }),
  convert:seulQ(q => [2, 3, 4, 5, 8, 10, 20, 25, 50].includes(q.b) && entreQ(q.a, 0, q.b) ? {sens:'frac', b:q.b, a:q.a} : q.b === 100 && entreQ(q.a, 1, 100) ? {sens:'dec', n:virgQ(q), simp:false} : null)
};
/* un autre outil qui sait dessiner ces nombres : d'abord ceux du chapitre */
const autreOutil = (id, L) => { const C = lie.aide(); return [...((C && POUR[C.id]) || []), 'parts', 'comparer', 'entiers', 'carre', 'droite', 'tableau'].find(x => x !== id && SUIT[x] && SUIT[x](L)); };
""")
rep("|| lie.voile() || B.classList.contains('table') || B.classList.contains('plein')) return null;", "|| lie.voile() || B.classList.contains('table')) return null;")
bloc("function dis(w){", "function suis(){", r"""function dis(w){ const el = w.st, B = document.body; let t = '', cls = '', bt = null, k = 'lien'; const O = OUTILS.find(o => o.id === w.id), libre = O.aide || w.libre;
  const dort = L => { const cle = L ? JSON.stringify(L.map(x => x[0])) : ''; w.el.classList.toggle('tait', !!L); if(w.dort.dataset.cle === cle) return; w.dort.dataset.cle = cle; w.dort.textContent = ''; if(L) L.forEach(([t, f, c]) => { if(f){ const b = h('button', {type:'button', class:c || ''}, nbT(t)); b.onclick = f; w.dort.append(b); } else w.dort.append(h('p', {html:typo(nb(t))})); }); };
  if(!lie.aide() || B.classList.contains('table')){ dort(null); el.hidden = true; el.dataset.e = ''; return; }
  if(save.lie.off){ dort(null); t = 'Lien coupé : ne suit pas la leçon.'; cls = 'non'; k = 'delie'; bt = ['Relier', basculeLien]; }
  else if(lie.voile()){ if(libre){ dort(null); el.hidden = true; el.dataset.e = ''; el.dataset.cle = ''; return; } dort([[lie.moi || !lie.pari ? 'L’outil dort. Fais d’abord la page sans lui.' : 'L’outil dort. Réponds d’abord à la question.'], ['Il se réveille après, avec les nombres de ta page.']].concat(FE.mode && FE.etat !== 'bas' ? [['Revenir à la question', () => etatF('bas'), 'agir']] : [])); t = 'Il attend ta réponse.'; cls = 'att'; }
  else { const L = (lie.libre ? [lie.libre] : lie.L).map(vQ); if(!L.length || libre){ dort(null); el.hidden = true; el.dataset.e = ''; el.dataset.cle = ''; return; } const nom = nomQ(L), sg = JSON.stringify(L.map(q => [q.a, q.b]));
    if(!SUIT[w.id]){ dort(null); t = 'Règle-le toi-même : il ne suit pas la leçon.'; cls = 'non'; k = 'delie'; }
    else if(!w.p){ const au = autreOutil(w.id, L), A = au && OUTILS.find(o => o.id === au);
      if(w.force === sg){ dort(null); t = 'Il garde ses nombres à lui.'; }
      else { dort([[`Cet outil ne sait pas dessiner ${nomH(L)} ici.`]].concat(A ? [['Essaie : ' + A.t, () => prendOutil(au), 'agir']] : [], [['L’ouvrir quand même', () => { w.force = sg; dis(w); }]])); t = 'Pas pour ces nombres.'; } cls = 'non'; k = 'delie'; }
    else if(photo(w) !== w.ref){ dort(null); t = 'Tu as changé l’outil.'; cls = 'moi'; k = 'delie'; bt = ['Reprendre ' + nom, () => { w.sg = null; suis(); }]; }
    else { dort(null); t = (lie.libre ? 'Suit ton essai : ' : 'Suit la leçon : ') + nom; cls = 'oui'; } }
  const cle = cls + '|' + t + '|' + (bt ? bt[0] : ''); el.hidden = false; if(el.dataset.cle === cle) return; el.dataset.cle = cle; el.dataset.e = cls; el.textContent = '';
  el.append(ico(k), h('span', {html:nbT(t).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))})); if(bt){ const b = h('button', {type:'button', html:nbT(bt[0]).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))}); b.onclick = bt[1]; el.append(b); } }
const nomH = L => nomQ(L).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b));
/* ouvrir un outil depuis la boîte : un seul à la fois sur téléphone, trois au plus sur grand écran (le plus ancien se range) */
function prendOutil(id){ if(!ouverts.some(o => o.id === id)) while(ouverts.length >= (modeF() ? 1 : 3)) fermeOutil(ouverts[0].id); fenOutil(id, 'ici'); if(FE.etat === 'bas') FE.etat = 'mi'; fermeTiroir(true); range(); const f = ouverts.find(o => o.id === id); if(f){ f.el.classList.remove('suivi'); void f.el.offsetWidth; f.el.classList.add('suivi'); } }
let voileAvant = false;
""")
rep("function suis(){ const L = nombreLecon();", r"""function suis(){ const L = nombreLecon(), vo = !!lie.aide() && lie.voile(); rappel();
  /* il vient de répondre : l'outil à moitié ouvert se réduit en bande, le dessin corrigé reste sous les yeux */
  if(voileAvant && !vo && FE.mode === 'bas' && FE.etat === 'mi' && ouverts.length && $('note').textContent.trim()){ voileAvant = vo; etatF('bas'); return; } voileAvant = vo;""")
rep("if(!w.p) return; Object.assign(etats[w.id], w.p);", "if(!w.p) return; Object.assign(etats[w.id], w.p, {jeu:'libre'});")
rep("  bureau.insertBefore(el, feuilleEl); etats[id] = Object.assign(JSON.parse(JSON.stringify(O.e)), etats[id] || {});", r"""  const dortEl = h('div', {class:'odort', 'aria-live':'polite'}), regle0 = !!etats[id] && !('jeu' in etats[id]); el.querySelector('.fcorps').append(dortEl);        // regle0 : une page l'a ouvert avec ses nombres à elle
  bureau.insertBefore(el, feuilleEl); etats[id] = Object.assign(JSON.parse(JSON.stringify(O.e)), etats[id] || {}); if(!etats[id].jeu) etats[id].jeu = regle0 || lie.aide() || O.aide ? 'libre' : 'pari';
  if(lieu === 'ici' && modeF() === 'bas' && ici.ecran === 'play') FE.etat = 'haut';      // sur un téléphone : l'outil en grand, la question écrite au-dessus""")
rep("w = {id, lieu, el, ob, st, sg:null, p:null, ref:'', pret:false};", "w = {id, lieu, el, ob, st, dort:dortEl, libre:regle0, force:'', sg:null, p:null, ref:'', pret:false};")
# 5. la boîte
rep("const POUR = {part:['parts'],", "const POUR = {part:['parts', 'compter'],")
rep("division:['convert', 'entiers']", "division:['convert', 'entiers', 'compter']")
rep("multiplier:['fois', 'quantite'], diviser:['diviser']", "multiplier:['fois', 'quantite', 'compter'], diviser:['diviser', 'compter']")
rep("quantite:['quantite', 'solde'],\n", "quantite:['quantite', 'solde', 'compter'],\n")
rep("milliemes:['tableau', 'unites', 'glisse']", "mixte:['entiers'], evolution:['solde'], fracneg:['relatifs'], milliemes:['tableau', 'unites', 'glisse']")
rep("h('b', null, O.t), h('small', null, O.d)), w ?", "h('b', null, O.t), h('small', null, O.d), h('small', {class:'tch'}, chapDit(O))), w ?")
bloc("b.dataset.outil = O.id; b.onclick = () => {", "function pied(){", "b.dataset.outil = O.id; b.onclick = () => prendOutil(O.id); return b; }\n")
rep("  L.setAttribute('aria-pressed', String(!save.lie.off)); L.textContent = ''; L.append(ico(save.lie.off ? 'delie' : 'lien'), save.lie.off ? ' Lien coupé : les outils ne suivent pas la leçon' : ' Les outils suivent la leçon'); }",
    "  L.hidden = !lie.aide(); L.setAttribute('aria-pressed', String(!save.lie.off)); L.textContent = ''; L.append(ico(save.lie.off ? 'delie' : 'lien'), h('span', null, 'Les outils suivent la leçon'), h('b', null, save.lie.off ? 'non' : 'oui')); }")
rep("'Touche un outil : il s’ouvre à côté de la leçon.';", "ouverts.length >= 3 ? 'Trois outils au plus. Si tu en ouvres un autre, le plus ancien se range.' : lie.aide() ? 'Touche un outil : il s’ouvre à côté de la leçon.' : 'Touche un outil pour l’ouvrir.';")
# 6. l'aide des outils
rep("'Quantité':'la quantité à partager : des euros, des billes…'", "'Quantité':'la quantité à partager. Il saute d’un nombre qui se partage juste au suivant', 'Table de':'de combien on saute', 'Paquets de':'par combien on recolle les parts', '1re : haut':'le haut de la première fraction : les rangées bleues', '1re : bas':'le bas de la première fraction : combien de rangées', '2e : haut':'le haut de la deuxième fraction : les colonnes orange', '2e : bas':'le bas de la deuxième fraction : combien de colonnes', 'droite:Unités':'le nombre, une unité entière à la fois', 'convert:Bas':'le bas de la fraction. Il ne passe que par les nombres qui se posent bien sur 100 carreaux', 'je paie':'le prix payé pour cette quantité', 'on fait':'la distance faite pendant ce temps', 'En':'le temps connu, en heures', 'Et en':'le nouveau temps : celui qu’on cherche'")
rep("'+':'Choisit l’addition.', '−':'Choisit la soustraction.',", "'Ajouter':'Choisit l’addition : le signe +.', 'Enlever':'Choisit la soustraction : le signe −.', 'Recouper':'On coupe chaque part en plus petit. Il y a plus de parts.', 'Recoller':'Dans l’autre sens : on remet des parts ensemble. Les nombres deviennent plus petits.', 'Billes':'On partage des billes.', 'Élèves':'On partage des élèves.', 'Euros':'On partage des euros. Une part peut valoir 2,50 €.', 'Fraction → virgule':'Tu choisis une fraction. L’outil trouve le nombre à virgule.', 'Virgule → fraction':'Tu écris un nombre à virgule. L’outil trouve la fraction.',")
rep("[/^Recouper en mêmes parts$/,", "[/^Un saut$/, 'Avance d’un saut. Dis le nombre avant de le lire.'], [/^Un saut en arrière$/, 'Recule d’un saut.'], [/^Repartir de 0$/, 'Efface les sauts. Tu recommences la table.'], [/^Revenir aux parts de départ$/, 'Remet les parts comme avant. La quantité ne change pas.'], [/^Colonne suivante$/, 'Calcule la colonne d’après, de droite à gauche. La retenue monte au-dessus.'], [/^Reprendre le calcul$/, 'Efface le résultat. Tu refais les colonnes une par une.'], [/^Échanger A et B$/, 'Met la plus grande fraction en premier. Alors on peut enlever.'], [/^Montrer l’opposé$/, 'Pose un deuxième triangle, aussi loin de zéro, de l’autre côté.'], [/^Pour aller plus loin$/, 'Montre un calcul en une seule fois, avec une multiplication.'], [/^(10|25|50) %$/, 'Un pourcentage facile. 50 % : la moitié. 25 % : un quart. 10 % : un dixième.'], [/^Recoller les carreaux$/, 'Fait des paquets égaux de carreaux. La fraction devient plus simple.'], [/^Revenir aux carreaux$/, 'Montre de nouveau les 100 carreaux.'], [/^Ajouter 1 /, 'Un chiffre du tableau. Touche-le : il monte de 1. À 10, ça s’échange.'], [/^Recouper en mêmes parts$/,")
rep("[/^Zoom$/, 'Grossit la ligne autour du point. On voit des parts plus fines.']", "[/^Zoom$/, 'Montre une seule unité en grand, coupée en 10 dixièmes : 2,1 puis 2,2…']")
rep("[/^Puissances de 10$/,", "[/^Puissances de 10/,")
rep("[/^Remettre$/, 'Remet le nombre à sa place de départ.']", "[/^Remettre à sa place$/, 'Les chiffres reviennent à leur place de départ. Ton nombre reste.']")
rep("tableau:'Le nombre en tablettes : unités, dixièmes, centièmes. Tu peux colorier avec le doigt.'", "compter:'La ligne des sauts. Touche un trait : on y va saut par saut.', tableau:'Un carré : 1 unité. Une colonne : 1 dixième. Un carreau : 1 centième. À 10, ça s’échange.'")
rep("convert:'Le carré montre la fraction. Colorie, et lis son écriture à virgule.'", "convert:'100 carreaux partagés en paquets égaux. Touche les paquets que tu prends.'")
rep("posee:'L’opération posée en colonnes. Fais glisser le nombre du bas pour aligner les virgules.'", "posee:'L’opération en colonnes. Tire le nombre du bas : sa virgule va sous l’autre.'")
rep("fois:'Chaque tablette montre la fraction. On compte toutes les parts orange.'", "fois:'On prend plusieurs paquets de parts. Un paquet orange, un paquet violet. On les compte tous.'")
rep("proportion:'Deux lignes : ce qu’on sait, et ce qu’on cherche. On passe par « pour 1 ».', relatifs:'La ligne des nombres, avec zéro au milieu. Fais glisser le départ ou l’arrivée.'", "proportion:'En haut, le tableau. En bas, chaque personne avec sa part. On passe par « pour 1 ».', relatifs:'La ligne, avec zéro au milieu. Tire le rond ou le triangle. En bas : un thermomètre couché.'")
rep("['.fplus', 'Un autre outil', 'Ouvre la boîte pour ajouter un outil.'], ['.fhaut', 'Agrandir',", "['.frev', 'Revenir à la question', 'L’outil se range en bas. La leçon revient, avec sa question.'], ['.fquest', 'La question', 'La question de ta page. Elle reste écrite ici pendant que l’outil est en grand.'], ['.fplus', 'Changer d’outil', 'Ouvre la boîte pour prendre un autre outil. Celui-ci se range.'], ['.fhaut', 'Plus grand',")
rep("['.fbas', 'Réduire',", "['.fbas', 'Plus petit',")
rep("    ['.octl .st', el => {", r"""    ['.odort button', el => mot(el), el => /^Revenir/.test(mot(el)) ? 'L’outil se range. Tu réponds, puis il se réveille.' : /^Essaie/.test(mot(el)) ? 'Ouvre un outil qui sait dessiner ces nombres.' : 'Ouvre cet outil avec ses nombres à lui.'],
    ['.odort', 'L’outil dort', 'Il attend ta réponse, pour ne pas la souffler. Ou bien il ne sait pas dessiner ces nombres.'],
    ['.omode button', el => mot(el), el => /parie/.test(mot(el)) ? 'L’outil te pose une question. Tu réponds. Puis il montre.' : 'Tu règles l’outil comme tu veux. Pas de question.'],
    ['.ogeste', 'À quoi il sert', 'En gras : le geste à faire. Dessous : quand t’en servir, et dans quels chapitres.'],
    ['.orep button', el => /Vérifier|Un autre pari|Garder/.test(mot(el)) ? mot(el) : 'Une réponse', el => /Vérifier/.test(mot(el)) ? 'Quand ton dessin est prêt, touche ici. L’outil dit si c’est juste.' : /autre pari/.test(mot(el)) ? 'Une nouvelle question, avec d’autres nombres.' : /Garder/.test(mot(el)) ? 'Garde ces nombres, et règle l’outil comme tu veux.' : 'Touche ce que tu penses juste. Une erreur ne bloque rien : l’outil explique.'],
    ['.ojeu', 'Le pari', 'La question de l’outil. Devine d’abord. L’explication arrive après.'],
    ['.ovoile', 'Le dessin est caché', 'Il arrive après ta réponse. Comme ça, tu devines vraiment.'],
    ['.otxt .lexm', 'Un mot souligné', 'Touche-le : sa définition s’ouvre, avec un petit dessin.'],
    ['.otxt .sig', 'Le signe', '« < » veut dire « est plus petit que ». « > » veut dire « est plus grand que ». La pointe va vers le plus petit.'],
    ['.olims, .cdit', 'Une limite', 'Dit ce que l’outil accepte, et pourquoi ça s’arrête.'],
    ['.past', el => lab(el).split(' : ').pop(), el => (/^Je pars/.test(lab(el)) ? 'Choisit l’unité de départ. ' : 'Choisit l’unité d’arrivée. ') + (el.classList.contains('rare') ? 'Elle sert rarement.' : 'Elle sert souvent.')],
    ['.pasts', 'Les unités', 'Touche l’unité que tu veux. Les grises servent rarement.'],
    ['.octl .st', el => {""")
rep("return (/^Moins/.test(lab(el)) ? 'Enlève 1. ' : 'Ajoute 1. ') + 'Ce compteur règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || 'ce nombre') + '.'; }", "return (el.dataset.aide || (/^Moins/.test(lab(el)) ? 'Descend.' : 'Monte.')) + ' Ce compteur règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || ST[k.split(' ').slice(0, 2).join(' ')] || ST[k.split(' ')[0]] || 'ce nombre') + '.'; }")
rep("const o = outilDe(el); return (o && DES[o.id])", "const o = outilDe(el); if(o && o.id === 'fois' && el.querySelector('.rcadre')) return 'Les rangées bleues : la première fraction. Les colonnes orange : la deuxième. Le coin foncé : le résultat.'; return (o && DES[o.id])")
rep("['.otxt', 'Ce que dit l’outil', 'L’outil écrit ici, en chiffres, ce que montre son dessin.']", "['.otxt', 'Ce que dit l’outil', el => /≈/.test(el.textContent) ? 'Le même nombre que le dessin, en chiffres. Le signe ≈ se lit « à peu près ».' : /%/.test(el.textContent) ? 'Le même nombre que le dessin, en chiffres. Le signe % se lit « pour cent » : sur 100.' : 'Le dessin, écrit en chiffres. Si un mot est souligné, touche-le hors de l’aide : il s’explique.']")
rep("'#ask .lexm, #note .lexm'", "'#ask .lexm, #note .lexm, .fquest .lexm'")
# 7. l'habillage
import re as _re
avant("</style>", lis('corr/ch90-css.css'))
rep("const nomQ = L => L.map(q => (q.ent ?", "const nomQ = L => L.length === 1 && !L[0].ent && !L[0].u && !L[0].de && L[0].a === L[0].b && L[0].b > 1 ? `1 entier, en ${L[0].b} parts` : L.map(q => (q.ent ?")
