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
  /* trop long : on ne coupe pas le nombre (ce ne serait plus le sien), on remet celui d'avant */
  let avant = null, non = false; const refus = t => { non = true; return `${t} J’ai remis ${avant === null ? e[k] : avant}.`; };
  const raison = (t, r) => { const x = t.trim().replace(/\./g, ','); if(!x) return ''; if(/^[−-]/.test(x)) return 'Ici, pas de nombre sous zéro. J’ai enlevé le signe −.'; if(/[^\d, ]/.test(x)) return 'Seulement des chiffres et une virgule.'; if((x.match(/,/g) || []).length > 1) return 'Une seule virgule dans un nombre.'; const [a, d = ''] = x.replace(/ /g, '').split(','); if(a.replace(/^0+(?=\d)/, '').length > ent) return refus(`${x} : trop grand ici. Pas plus de ${S(ent, 'chiffre')} avant la virgule.`); if(d.length > de) return de ? refus(`${x} : trop long ici. Pas plus de ${S(de, 'chiffre')} après la virgule.`) : 'Ici, pas de virgule.'; return ''; };
  inp.oninput = () => { non = false; const r = netNombre(inp.value, ent, de), t = raison(inp.value, r); if(non){ const v = avant === null ? e[k] : avant; inp.value = v; dit(t); if(v !== e[k]){ e[k] = v; maj(); } try { inp.select(); } catch(_){} return; } if(r.brut !== inp.value) inp.value = r.brut; if(t || !/^0?,?0*$/.test(r.brut)) dit(t); if(o.pasZero && !mil(r.val)) return;
    if(o.max !== undefined && mil(r.val) > o.max*1000){ dit(`C’est trop grand ici. ${o.regle || ''}`); return; } if(r.val !== e[k]){ e[k] = r.val; maj(); } };
  inp.onblur = () => { const r = netNombre(inp.value, ent, de), vide = !inp.value.trim(); if(o.pasZero && !vide && !mil(r.val)) dit(`Zéro ne marche pas ici. J’ai remis ${e[k]}.`); else if(vide) dit(`Case vide. J’ai remis ${e[k]}.`); inp.value = e[k]; }; inp.onkeydown = ev => { if(ev.key === 'Enter') inp.blur(); }; inp.onfocus = () => { avant = e[k]; try { inp.select(); } catch(_){} };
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
bloc("const COURT = {", "const fPoig = ", "const COURT = {quantite:'Quantité', tableau:'Tableau', posee:'Poser', ajouter:'Ajouter, enlever', diviser:'Diviser', solde:'Prix et %', convert:'Fraction, virgule', compter:'Table', unites:'Unités', relatifs:'Négatifs', egales:'Égales', entiers:'Plus que 1', parts:'Couper', glisse:'Glisser'};\n")
rep("html:typoColle(typoEsc(ouverts.length > 1 || innerWidth < 380 ? COURT[o.id] || O.t : O.t))", "html:typoColle(typoEsc(FE.etat === 'mi' && FE.mode === 'bas' && COURT[o.id] || O.t)) + (FE.etat === 'bas' && on ? '<small>touche pour rouvrir</small>' : '')")
rep("feuilleEl.hidden = true; bureau.append(feuilleEl);", r"""feuilleEl.hidden = true; bureau.append(feuilleEl);
/* l'outil en grand cache la leçon : la question reste écrite en haut, avec le bouton pour y revenir */
const fQ = h('div', {class:'fquest'}), fRev = h('button', {type:'button', class:'frev'}, ico('retour'), h('span', {html:'Revenir <br>à la question'})), fAsk = h('p'); fQ.hidden = true; fQ.append(fAsk, fRev); feuilleEl.prepend(fQ); fRev.onclick = () => etatF('bas');
const rappel = () => { const A = $('ask'), on = !!FE.mode && FE.etat === 'haut' && ici.ecran === 'play' && !vueTable; fQ.hidden = !on; if(on && fAsk.dataset.t !== A.innerHTML){ fAsk.dataset.t = A.innerHTML; fAsk.innerHTML = A.innerHTML; fAsk.dataset.l = ''; } fAsk.hidden = !A.textContent.trim();
  /* trop longue ? les premières phrases s'effacent, la question reste entière */
  const ajuste = () => { const P = [...fAsk.querySelectorAll('.ph')], cl = [fAsk.clientWidth, P.length, fAsk.dataset.t.length].join('|'); if(!fAsk.clientWidth || fAsk.dataset.l === cl) return; fAsk.dataset.l = cl; P.forEach(x => { x.hidden = false; x.classList.remove('coupee'); }); const trop = () => fAsk.scrollHeight > fAsk.clientHeight + 2; let i = 0; while(i < P.length - 1 && trop()){ P[i].hidden = true; i++; } if(i) P[i].classList.add('coupee'); fAsk.scrollTop = 0; };
  if(on){ ajuste(); requestAnimationFrame(() => requestAnimationFrame(ajuste)); setTimeout(ajuste, 300); } };""")
rep("b.onclick = () => { FE.actif = o.id; if(FE.etat === 'bas') FE.etat = 'mi'; range(); };", "b.onclick = () => { FE.actif = o.id; if(FE.etat === 'bas') FE.etat = ici.ecran === 'play' ? 'haut' : 'mi'; range(); };")
# 4. suivre la leçon, ou se taire
bloc("const SUIT = {\n", "/* le nombre que la leçon montre en ce moment", r"""const rangQ = n => Array.from({length:n}, (_, i) => i), virgQ = q => q.b > 0 && Number.isInteger(q.a*1000/q.b) ? String(q.a/q.b).replace('.', ',') : null;
/* ce que dit la page, en toutes lettres : la question, l'explication, le dessin. Une fraction s'y écrit « 3/4 ». */
const txtDe = el => { if(!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('button').forEach(x => x.remove()); c.querySelectorAll('.fr').forEach(f => { const a = f.querySelector('.n'), b = f.querySelector('.d'); if(a && b) f.replaceWith(` ${a.textContent}/${b.textContent} `); }); return c.textContent.replace(/[\u00a0\s]+/g, ' ').trim(); };
const txtScene = () => [...sceneEl.querySelectorAll('text')].map(x => x.textContent.replace(/[\u00a0\s]+/g, ' ').trim());
const fracsDe = t => { const L = []; for(const m of t.matchAll(/(\d+)\/(\d+)/g)) if(!L.some(q => q.a === +m[1] && q.b === +m[2])) L.push({a:+m[1], b:+m[2]}); return L; };
/* le calcul de la page : deux fractions ET le signe. Écrit dans la question, sinon posé dans le dessin, sinon raconté (« tu donnes », « encore »). Rien de sûr : rien. */
const PAGE = {cle:'', c:null};
function calcPage(){ const C = lie.aide(), cle = C ? C.id + '|' + ici.i : ''; if(cle !== PAGE.cle){ PAGE.cle = cle; PAGE.c = null; } if(!C) return null;
  const q = txtDe($('ask')), m = q.match(/(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)/); let c = m ? {a:+m[1], b:+m[2], op:m[3], c:+m[4], d:+m[5]} : null;
  if(!c){ const T = txtScene(), E = []; for(let i = 0; i + 4 < T.length; i++) if(/^[+−]$/.test(T[i + 2]) && [0, 1, 3, 4].every(j => /^\d+$/.test(T[i + j]))) E.push({a:+T[i], b:+T[i + 1], op:T[i + 2], c:+T[i + 3], d:+T[i + 4]}); if(E.length === 1) c = E[0]; }
  if(!c && ['addfrac', 'brevet', 'vie'].includes(C.id)){ const F = [...q.matchAll(/(\d+)\/(\d+)/g)].map(x => [+x[1], +x[2]]); if(F.length === 2 && !/plus grand|plus petit|le plus|est-ce/i.test(q)){ const op = /(^|[ ’])(donnes?|enlèves?|retires?|manges?|reste|perds|utilise)([ .,]|$)/i.test(q) ? '−' : /(^|[ ’])(encore|ajoutes?|en tout|ensemble)([ .,]|$)/i.test(q) ? '+' : ''; if(op) c = {a:F[0][0], b:F[0][1], op, c:F[1][0], d:F[1][1]}; } }
  if(c) PAGE.c = c; return PAGE.c; }
const calcQ = c => `${c.a}/${c.b} ${c.op} ${c.c}/${c.d}`;
/* deux fractions écrites dans la question : ce sont elles qu'on compare */
const deuxPage = () => { const F = fracsDe(txtDe($('ask'))); return F.length === 2 ? F : null; };
/* ce que l'outil a vraiment pris, écrit comme sur la page */
const nomPris = (id, L) => id === 'ajouter' && calcPage() ? calcQ(calcPage()) : id === 'comparer' && deuxPage() ? deuxPage().map(q => q.a + '/' + q.b).join(' et ') : L.length === 1 && commeVirgule(L[0]) && ['parts', 'comparer', 'egales', 'entiers', 'droite'].includes(id) ? `${nomQ(L)} = ${L[0].a}/${L[0].b}` : nomQ(L);
/* un geste à faire sur la page (pas encore de « Continuer ») : l'outil attend, il montrerait le résultat */
const enGeste = () => !!lie.aide() && $('next').hidden;
const dortQ = () => lie.voile() || enGeste();
/* la page fait un calcul ? Un dessin de passage (« 2 quoi ? », le reste d'un geste) n'est pas un nombre de la page : on ne garde que ceux du calcul, ou écrits quelque part */
const ecrite = (q, c, T) => { const v = q.a/q.b, r = c.op === '+' ? c.a/c.b + c.c/c.d : c.a/c.b - c.c/c.d; return [c.a/c.b, c.c/c.d, r].some(x => Math.abs(x - v) < 1e-9) || new RegExp(`(^|\\D)${q.a}/${q.b}(?!\\d)`).test(T); };
const LQ = () => { const L = sansDouble((lie.libre ? [lie.libre] : lie.lisP().L).map(vQ)), c = !lie.libre && calcPage(); if(!c) return L; const T = txtDe($('ask')) + ' ; ' + txtDe($('note')); return L.filter(q => q.b > 0 && ecrite(q, c, T)); };
const SUIT = {
  parts:seulQ(q => entreQ(q.b, 1, 12) && entreQ(q.a, 0, q.b) ? {n:q.b, pris:rangQ(q.a)} : null),
  entiers:seulQ(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, 4*q.b) ? {forme:'barre', d:q.b, a:q.a} : null),
  egales:seulQ(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, q.b) ? {sens:'coupe', a:q.a, b:q.b} : null),
  droite:seulQ(q => entreQ(q.b, 1, 12) && entreQ(q.a, 0, 20*q.b) ? q.b === 1 ? {d:2, a:2*q.a, de:0} : {d:q.b, a:q.a, de:0} : null),
  /* deux fractions, ou une seule : on la compare à la moitié */
  comparer:L => { L = deuxPage() || L; const autre = L.find(q => q.b > 1); if(autre) L = L.map(q => q.b === 1 ? {a:q.a*autre.b, b:autre.b} : q); const ok = L.length < 3 && L.length && L.every(q => entreQ(q.b, 2, 12) && entreQ(q.a, 1, 2*q.b)); if(!ok || (L.length === 1 && 2*L[0].a === L[0].b)) return null; const B = L[1] || {a:1, b:2}; return {a1:L[0].a, b1:L[0].b, a2:B.a, b2:B.b, rec:false, vu:true}; },
  ajouter:() => { const c = calcPage(); return c && entreQ(c.b, 2, 12) && entreQ(c.d, 2, 12) && entreQ(c.a, 1, c.b) && entreQ(c.c, 1, c.d) ? {a:c.a, b:c.b, c:c.c, d:c.d, op:c.op, rec:false} : null; },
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
const autreOutil = (id, L) => { const C = lie.aide(); return [...((C && POUR[C.id]) || []), 'parts', 'egales', 'comparer', 'entiers', 'carre', 'droite', 'tableau'].find(x => x !== id && SUIT[x] && SUIT[x](L)); };
""")
rep("|| lie.voile() || B.classList.contains('table') || B.classList.contains('plein')) return null;", "|| lie.voile() || B.classList.contains('table')) return null;")
bloc("function dis(w){", "function suis(){", r"""function dis(w){ const el = w.st, B = document.body; let t = '', cls = '', bt = null, k = 'lien'; const O = OUTILS.find(o => o.id === w.id), libre = O.aide || w.libre;
  const dort = L => { const cle = L ? JSON.stringify(L.map(x => x[0])) : ''; w.el.classList.toggle('tait', !!L); if(w.dort.dataset.cle === cle) return; w.dort.dataset.cle = cle; w.dort.textContent = ''; if(L) L.forEach(([t, f, c]) => { if(f){ const b = h('button', {type:'button', class:c || ''}, nbT(t)); b.onclick = f; w.dort.append(b); } else w.dort.append(h('p', {html:typo(nb(t))})); }); };
  if(!lie.aide() || B.classList.contains('table')){ dort(null); el.hidden = true; el.dataset.e = ''; return; }
  if(save.lie.off){ dort(null); t = 'Lien coupé : ne suit pas la leçon.'; cls = 'non'; k = 'delie'; bt = ['Relier', basculeLien]; }
  else if(dortQ() && w.seul === PAGE.cle + '|' + txtDe($('ask'))){ dort(null); t = 'Des nombres à lui, pas ceux de ta page.'; cls = 'non'; k = 'delie'; }
  else if(dortQ()){ if(libre){ dort(null); el.hidden = true; el.dataset.e = ''; el.dataset.cle = ''; return; } dort([[lie.moi || !lie.pari ? 'L’outil dort. Fais d’abord la page sans lui.' : 'L’outil dort. Réponds d’abord à la question.'], ['Il se réveille après, avec les nombres de ta page.']].concat(FE.mode && FE.etat !== 'bas' ? [['Revenir à la question', () => etatF('bas'), 'agir']] : [], enGeste() && !lie.voile() ? [['Essayer avec d’autres nombres', () => seulQuiEssaie(w)]] : [])); t = lie.voile() ? 'Il attend ta réponse.' : 'Il attend que tu aies fait la page.'; cls = 'att'; }
  else { const L = LQ(); if(libre){ dort(null); el.hidden = true; el.dataset.e = ''; el.dataset.cle = ''; return; } const nom = nomPris(w.id, L), sg = JSON.stringify(L.map(q => [q.a, q.b]));
    if(!SUIT[w.id]){ dort(null); t = 'Règle-le toi-même : il ne suit pas la leçon.'; cls = 'non'; k = 'delie'; }
    else if(!w.p && !L.length && !(w.id === 'ajouter' && calcPage())){ dort(null); t = 'Ta page ne lui donne pas de nombres. Choisis les tiens.'; cls = 'non'; k = 'delie'; }
    else if(!w.p){ const au = autreOutil(w.id, L), A = au && OUTILS.find(o => o.id === au);
      if(w.force === sg){ dort(null); t = 'Il garde ses nombres à lui.'; }
      else { dort([[w.id === 'ajouter' && !calcPage() ? 'Cet outil ajoute ou enlève deux fractions. Ta page ne le demande pas ici.' : `Cet outil ne sait pas dessiner ${nom.replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))} ici.`]].concat(A ? [['Essaie : ' + A.t, () => prendOutil(au), 'agir']] : [], [['L’ouvrir quand même', () => { w.force = sg; dis(w); }]])); t = w.id === 'ajouter' && !calcPage() ? 'Pas pour cette page.' : 'Pas pour ces nombres.'; } cls = 'non'; k = 'delie'; }
    else if(photo(w) !== w.ref){ dort(null); t = 'Tu as changé l’outil.'; cls = 'moi'; k = 'delie'; bt = ['Reprendre ' + nom, () => { w.sg = null; suis(); }]; }
    else { dort(null); t = (lie.libre ? 'Suit ton essai : ' : 'Suit la leçon : ') + nom; cls = 'oui'; } }
  const cle = cls + '|' + t + '|' + (bt ? bt[0] : ''); el.hidden = false; if(el.dataset.cle === cle) return; el.dataset.cle = cle; el.dataset.e = cls; el.textContent = '';
  el.append(ico(k), h('span', {html:nbT(t).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))})); if(bt){ const b = h('button', {type:'button', html:nbT(bt[0]).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))}); b.onclick = bt[1]; el.append(b); } }
const nomH = L => nomQ(L).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b));
/* ouvrir un outil depuis la boîte : un seul à la fois sur téléphone, trois au plus sur grand écran (le plus ancien se range) */
function prendOutil(id){ if(!ouverts.some(o => o.id === id)) while(ouverts.length >= (modeF() ? 1 : 3)) fermeOutil(ouverts[0].id); fenOutil(id, 'ici'); if(FE.etat === 'bas') FE.etat = 'mi'; fermeTiroir(true); range(); const f = ouverts.find(o => o.id === id); if(f){ f.el.classList.remove('suivi'); void f.el.offsetWidth; f.el.classList.add('suivi'); } }
let voileAvant = false;
/* pendant un geste de la page : l'outil s'ouvre sur d'autres nombres. Il aide, sans donner la réponse. */
function seulQuiEssaie(w){ const O = OUTILS.find(o => o.id === w.id), e = etats[w.id], L = LQ(); for(let i = 0; i < 12; i++){ delete e.P; delete e.attend; autresNombres(O, e, null); const V = Object.values(e).map(String); if(!L.some(q => q.b > 1 && V.includes(String(q.a)) && V.includes(String(q.b)))) break; } e.jeu = 'libre'; w.sg = null; w.p = null; w.seul = PAGE.cle + '|' + txtDe($('ask')); O.monte(w.ob, e); dis(w); }
""")
rep("function suis(){ const L = nombreLecon();", r"""function suis(){ const L = nombreLecon(), vo = !!lie.aide() && dortQ(); calcPage(); rappel();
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
rep("'Quantité':'la quantité à partager : des euros, des billes…'", "'Quantité':'la quantité à partager. Il saute d’un nombre qui se partage juste au suivant', 'Table de':'de combien on saute', 'Paquets de':'par combien on recolle les parts', 'Première fraction, haut':'le haut de la première fraction : les rangées prises', 'Première fraction, bas':'le bas de la première fraction : combien de rangées', 'Deuxième fraction, haut':'le haut de la deuxième fraction : les colonnes prises', 'Deuxième fraction, bas':'le bas de la deuxième fraction : combien de colonnes', 'Coupe chaque unité en':'en combien de parts égales tu coupes chaque unité', 'droite:Unités':'le nombre, une unité entière à la fois', 'convert:Bas':'le bas de la fraction. Il ne passe que par les nombres qui se posent bien sur 100 carreaux', 'je paie':'le prix payé pour cette quantité', 'on fait':'la distance faite pendant ce temps', 'En':'le temps connu, en heures', 'Et en':'le nouveau temps : celui qu’on cherche'")
rep("'+':'Choisit l’addition.', '−':'Choisit la soustraction.',", "'Ajouter':'Choisit l’addition : le signe +.', 'Enlever':'Choisit la soustraction : le signe −.', 'Recouper':'On coupe chaque part en plus petit. Il y a plus de parts.', 'Recoller':'Dans l’autre sens : on remet des parts ensemble. Les nombres deviennent plus petits.', 'Billes':'On partage des billes.', 'Élèves':'On partage des élèves.', 'Euros':'On partage des euros. Une part peut valoir 2,50 €.', 'Fraction → virgule':'Tu choisis une fraction. L’outil trouve le nombre à virgule.', 'Virgule → fraction':'Tu écris un nombre à virgule. L’outil trouve la fraction.',")
rep("[/^Recouper en mêmes parts$/,", "[/^Un saut$/, 'Avance d’un saut. Dis le nombre avant de le lire.'], [/^Un saut en arrière$/, 'Recule d’un saut.'], [/^Repartir de 0$/, 'Efface les sauts. Tu recommences la table.'], [/^Revenir aux parts de départ$/, 'Remet les parts comme avant. La quantité ne change pas.'], [/^Colonne suivante$/, 'Calcule la colonne d’après, de droite à gauche. La retenue monte au-dessus.'], [/^Reprendre le calcul$/, 'Efface le résultat. Tu refais les colonnes une par une.'], [/^Échanger A et B$/, 'Met la plus grande fraction en premier. Alors on peut enlever.'], [/^Voir le calcul écrit$/, 'Montre les étapes du calcul, une par une.'], [/^Cacher le calcul$/, 'Cache les étapes du calcul.'], [/^Autres réglages$/, 'Montre d’autres boutons : carrés entiers, colorier un quart…'], [/^Montrer toutes les unités$/, 'Ajoute les unités qui servent rarement.'], [/^Montrer l’opposé$/, 'Pose un deuxième triangle, aussi loin de zéro, de l’autre côté.'], [/^Pour aller plus loin$/, 'Montre un calcul en une seule fois, avec une multiplication.'], [/^(10|25|50) %$/, 'Un pourcentage facile. 50 % : la moitié. 25 % : un quart. 10 % : un dixième.'], [/^Recoller les carreaux$/, 'Fait des paquets égaux de carreaux. La fraction devient plus simple.'], [/^Revenir aux carreaux$/, 'Montre de nouveau les 100 carreaux.'], [/^Ajouter 1 /, 'Un chiffre du tableau. Touche-le : il monte de 1. À 10, ça s’échange.'], [/^Recouper en mêmes parts$/,")
rep("[/^Zoom$/, 'Grossit la ligne autour du point. On voit des parts plus fines.']", "[/^Zoom$/, 'Montre une seule unité en grand, coupée en 10 dixièmes : 2,1 puis 2,2…']")
rep("[/^Puissances de 10$/,", "[/^Puissances de 10/,")
rep("[/^Remettre$/, 'Remet le nombre à sa place de départ.']", "[/^Remettre à sa place$/, 'Les chiffres reviennent à leur place de départ. Ton nombre reste.']")
rep("tableau:'Le nombre en tablettes : unités, dixièmes, centièmes. Tu peux colorier avec le doigt.'", "compter:'La ligne des sauts. Touche un trait : on y va saut par saut.', tableau:'Un carré : 1 unité. Une colonne : 1 dixième. Un carreau : 1 centième. À 10, ça s’échange.'")
rep("convert:'Le carré montre la fraction. Colorie, et lis son écriture à virgule.'", "convert:'100 carreaux partagés en paquets égaux. Touche les paquets que tu prends.'")
rep("posee:'L’opération posée en colonnes. Fais glisser le nombre du bas pour aligner les virgules.'", "posee:'L’opération en colonnes. Tire le nombre du bas : sa virgule va sous l’autre.'")
rep("fois:'Chaque tablette montre la fraction. On compte toutes les parts orange.'", "fois:'On prend plusieurs paquets de parts. Un paquet orange, un paquet violet. On les compte tous.'")
rep("proportion:'Deux lignes : ce qu’on sait, et ce qu’on cherche. On passe par « pour 1 ».', relatifs:'La ligne des nombres, avec zéro au milieu. Fais glisser le départ ou l’arrivée.'", "proportion:'Chaque personne avec sa part. Toutes les parts sont pareilles : c’est « pour 1 ».', relatifs:'La ligne, avec zéro au milieu. Tire le rond ou le triangle.'")
rep("['.fplus', 'Un autre outil', 'Ouvre la boîte pour ajouter un outil.'], ['.fhaut', 'Agrandir',", "['.frev', 'Revenir à la question', 'L’outil se range en bas. La leçon revient, avec sa question.'], ['.fquest', 'La question', 'La question de ta page. Elle reste écrite ici pendant que l’outil est en grand.'], ['.fplus', 'Changer d’outil', 'Ouvre la boîte pour prendre un autre outil. Celui-ci se range.'], ['.fhaut', 'Plus grand',")
rep("['.fbas', 'Réduire',", "['.fbas', 'Plus petit',")
rep("    ['.octl .st', el => {", r"""    ['.odort button', el => mot(el), el => /^Revenir/.test(mot(el)) ? 'L’outil se range. Tu réponds, puis il se réveille.' : /^Essaie :/.test(mot(el)) ? 'Ouvre un outil qui sait dessiner ces nombres.' : /^Essayer/.test(mot(el)) ? 'Ouvre l’outil sur d’autres nombres. Il ne donne pas ta réponse.' : 'Ouvre cet outil avec ses nombres à lui.'],
    ['.odort', 'L’outil dort', 'Il attend ta réponse, pour ne pas la souffler. Ou bien il ne sait pas dessiner ces nombres.'],
    ['.omode button', el => mot(el), el => /parie/.test(mot(el)) ? 'L’outil te pose une question. Tu réponds. Puis il montre.' : 'Tu règles l’outil comme tu veux. Pas de question.'],
    ['.ogeste', 'À quoi il sert', 'En gras : le geste à faire. Dessous : quand t’en servir, et dans quels chapitres.'],
    ['.orep button', el => /Vérifier|Un autre pari|Essayer avec/.test(mot(el)) ? mot(el) : 'Une réponse', el => /Vérifier/.test(mot(el)) ? 'Quand ton dessin est prêt, touche ici. L’outil dit si c’est juste.' : /autre pari/.test(mot(el)) ? 'Une nouvelle question, avec d’autres nombres.' : /Essayer avec/.test(mot(el)) ? 'Tu passes à « J’essaie », avec les mêmes nombres.' : 'Touche ce que tu penses juste. Une erreur ne bloque rien : l’outil explique.'],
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
# trois nombres ou plus : on ne redit pas deux fois le même
rep("lie.voile() || B.classList.contains('table')) return null;\n  const L = (lie.libre ? [lie.libre] : lie.L).map(vQ); return L.length ? L : null; }", "dortQ() || B.classList.contains('table')) return null; return LQ(); }")
rep("if(L){ const sg = JSON.stringify(L.map(q => [q.a, q.b, q.de || 0]));", "if(L){ const sg = JSON.stringify([L.map(q => [q.a, q.b, q.de || 0]), PAGE.c, deuxPage()]);")
rep("(q.ent ? String(q.a/q.b) : q.b > 24", "(q.pct ? q.a + ' %' : q.ent ? String(q.a/q.b) : q.b > 24 || commeVirgule(q)")
avant("/* le nombre de la leçon, dit en court", r"""/* la page écrit 0,3 ? L'outil écrit 0,3 aussi, pas 3/10 */
const commeVirgule = q => { if(!(q.b > 1) || 1000 % q.b) return false; const T = txtDe($('ask')) + ' ; ' + txtDe($('note')) + ' ; ' + txtScene().join(' ; '); return !new RegExp(`(^|\\D)${q.a}/${q.b}(?!\\d)`).test(T) && new RegExp(`(^|[^\\d,])${decT(q.a, q.b)}(?!\\d|,\\d)`).test(T); };
""")
# CO-48 : la page parle d'un seul pourcentage et ne montre qu'un entier : les vues et les outils montrent CE pourcentage
rep("  page(){ lie.fermeGrand(true);", r"""  lisP(){ const X = lie.lis(), u = X.L[0]; if(X.L.length > 1 || X.recoit || (u && !(u.tout && !u.a && !u.secret && u.tout === 1))) return X; const P = new Set([...txtDe($('ask')).matchAll(/(\d+) %/g)].map(m => +m[1])), p = [...P][0]; return P.size === 1 && p > 0 && p < 100 ? {L:[{a:p, b:100, tout:1, pct:true}], recoit:null} : X; },
  page(){ lie.fermeGrand(true); lie.choisi = false;""")
rep("const X = lie.lis(), sg = JSON.stringify(X.L.map(", "const X = lie.lisP(), sg = JSON.stringify(X.L.map(")
rep("    else if(X.L.length === 1 && X.L[0].tout && !X.L[0].a) t =", "    else if(X.L.length === 1 && X.L[0].pct) t = `Les ${X.L[0].a} % de ta page, sur 100 carreaux.`;\n    else if(X.L.length === 1 && X.L[0].tout && !X.L[0].a) t =")
# CO-49 : avant la réponse, pas de vues du tout
rep("    if(et){ lie.tasse(); lie.fin && lie.fin();", "    if(lie.voile()){ lieEl.hidden = lieCache.hidden = true; lie.fermeGrand(true); }\n    if(et || lie.voile()){ lie.tasse(); lie.fin && lie.fin();")
# CO-50 : toutes les vues s'ouvrent à la même place, dans la page
rep("if(!on){ o.push(id); const mx = lie.max();", "lie.choisi = true; if(!on){ o.push(id); const mx = lie.max();")
rep("!lie.plie && !lie.force && $('note').textContent){ const r =", "!lie.plie && !lie.force && !lie.choisi && $('note').textContent){ const r =")
# CO-51 : trois vues proposées, les autres derrière un bouton
rep("pl.onclick = () => lie.choix();", "pl.onclick = () => { lie.toutes = false; lie.choix(); };")
rep("    VUES.forEach(V => { const on = c.dock.includes(V.id), b = h('button', {class:'tout'", "    const rgV = V => (vueApprise(V.id, lie.aide() || CH[0]) ? 0 : 20) + (lie.peut(V.id, lie.D) ? 0 : 10) + (c.dock.includes(V.id) ? 5 : 0), VV = VUES.slice().sort((x, y) => rgV(x) - rgV(y)); (lie.toutes ? VV : VV.slice(0, 3)).forEach(V => { const on = c.dock.includes(V.id), b = h('button', {class:'tout'")
rep("    const pied = h('div', {class:'cpied'}), def = h('button', {class:'calme'}, 'Choix d’origine')", "    if(!lie.toutes){ const au = h('button', {class:'tout vplus'}, 'Voir les autres vues'); au.onclick = () => { lie.toutes = true; P.remove(); removeEventListener('pointerdown', dehors, true); lie.choix(); }; P.append(au); }\n    const pied = h('div', {class:'cpied'}), def = h('button', {class:'calme'}, 'Comme au début')")
rep("def.disabled = !c.perso;", "def.hidden = !c.perso;")
# CO-01, CO-44 : la boîte
rep("  const reco = C ? (POUR[C.id] || []).map(id => OUTILS.find(o => o.id === id)).filter(Boolean) : [];", r"""  let ids = C ? (POUR[C.id] || []).slice() : [];
  /* l'outil qui sait dessiner les nombres de CETTE page passe en premier */
  if(C){ const Lq = LQ(); if(Lq.length || calcPage()){ const sait = id => SUIT[id] ? SUIT[id](Lq) ? 0 : 2 : 1; ids = ids.map((id, i) => [sait(id), i, id]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); const au = (!ids.length || sait(ids[0]) === 2) && autreOutil('', Lq); if(au) ids.unshift(au); } }
  /* depuis l'accueil : d'abord les outils des chapitres déjà ouverts */
  const maison = !C && ici.ecran !== 'play'; let deja = []; if(maison){ deja = CH.filter(x => save.fait[x.id] || (save.place && save.place[x.id] !== undefined) || (save.pages && save.pages[x.id])).reverse(); ids = [...new Set(deja.flatMap(x => POUR[x.id] || []))].slice(0, 6); if(!ids.length) ids = ['parts', 'compter']; }
  const reco = ids.map(id => OUTILS.find(o => o.id === id)).filter(Boolean);""")
rep("L.append(h('h3', {class:'rayon'}, 'Utiles pour ce chapitre'));", "L.append(h('h3', {class:'rayon'}, !maison ? 'Utiles pour ce chapitre' : deja.length ? 'Pour les chapitres que tu as ouverts' : 'Pour commencer'));")
rep("  OUTILS.forEach(O => { const ray = rayonDe(O.id);", "  const lesAutres = () => OUTILS.forEach(O => { const ray = rayonDe(O.id);")
rep("L.append(ligneOutil(O, false)); });\n", "L.append(ligneOutil(O, false)); });\n  if(maison){ const b = h('button', {class:'voirtout', type:'button'}, `Voir les ${OUTILS.length} outils`); b.onclick = () => { b.remove(); const n = L.children.length; lesAutres(); const x = L.children[n + 1] || L.children[n]; if(x && x.focus) x.focus({preventScroll:true}); }; L.append(b); } else lesAutres();\n")
apres("seulQ = f => L => L.length === 1 ? f(L[0]) : null;", " const sansDouble = L => L.length < 3 ? L : L.filter((q, i) => L.findIndex(x => x.a === q.a && x.b === q.b && x.u === q.u && x.de === q.de) === i);")
