/* ───────── les outils du chapitre 15 (préfixe c15_) ─────────
   Une couleur = un seul sens, dans tout le chapitre. Orange : ce que j'ai. Violet : l'autre fraction (celle qu'on ajoute, ou qu'on enlève).
   Marron : les parts non prises. Pointillés : une place vide. */
const C15_CSS = '.part.c15vide .corps,.part.pris.c15parti .corps,.c15v2 .part.pris.c15parti .corps{fill:var(--carte);stroke:var(--trait2);stroke-width:1.8;stroke-dasharray:5 4}.part.c15vide .relief,.part.c15vide .croute,.part.c15parti .relief{display:none}'
  + '.c15v2 .part.pris .corps,.part.pris.c15vi .corps{fill:var(--cent)}.pizza .part.pris.c15vi .croute{fill:#4B2DB0}.part.c15ote .corps{fill:var(--carte);stroke:var(--cent);stroke-width:2.2;stroke-dasharray:5 4}.part.c15ote .relief{display:none}'
  + '.c15rate{stroke:var(--carte);stroke-width:2.4;stroke-dasharray:4 4}.c15mq{fill:none;stroke:var(--encre);stroke-width:2.6}.c15vol{transition:transform .34s ease-out}.c15vol rect{stroke:var(--carte);stroke-width:1}'
  + '.horloge .hpart.c15hv{fill:var(--cent)}.c15okt{fill:var(--ok)}.c15verre{fill:none;stroke:var(--encre);stroke-width:4;stroke-linejoin:round;stroke-linecap:round}.c15fleche{stroke:var(--encre);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}'
  + '@media (prefers-reduced-motion:reduce){.c15vol{transition:none}}';
const c15_css = () => { if(typeof document !== 'undefined' && document.head && !$('c15css')) document.head.append(h('style', {id:'c15css'}, C15_CSS)); };
c15_css();
/* la leçon dessine tout elle-même (deux couleurs) : les vues liées se taisent, elles donneraient les hauts qu'on demande à l'élève */
const c15_seul = S => { c15_css(); lie.moi = true; lie.sale(); S.svg.classList.add('stable'); };
const c15_neuf = S => { S.vide(); c15_seul(S); };
const c15_net = () => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; };
const c15_dit = async (S, q, note, mot) => { S.ask(q); if(note) S.note(note); await S.suite(mot); c15_net(); };
const c15_eg = (...t) => `<span class="nw">${t.join(' = ')}</span>`;
const c15_de = n => PART[n] ? 'des ' + PL(n) : 'des parts d’une tablette coupée en ' + n, c15_en = n => PART[n] ? 'en ' + PL(n) : 'avec ' + n + ' parts';
/* un pari : rien n'est jugé, c'est le geste qui répondra */
async function c15_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { list.forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }

/* une pizza dont chaque part a son rôle : 'o' orange, 'v' violette, 'm' part non prise, '.' place vide */
function c15_pizza(S, cx, cy, r, L){ const P = pizza({cx, cy, r, n:L.length}); [...L].forEach((c, i) => { const q = P.parts[i]; prendre(q, c === 'o' || c === 'v'); q.classList.toggle('c15vi', c === 'v'); q.classList.toggle('c15vide', c === '.'); }); S.svg.append(P.g); return P; }
/* pareil pour une tablette */
function c15_barre(S, o, L){ const F = barre(Object.assign({x:20, w:300, h:56, n:L.length}, o)); [...L].forEach((c, i) => { const q = F.parts[i]; prendre(q, c === 'o' || c === 'v'); q.classList.toggle('c15vi', c === 'v'); q.classList.toggle('c15vide', c === '.'); }); S.svg.append(F.g); return F; }
/* toucher une part vide : elle devient violette. Une part déjà orange ne bouge plus. */
const c15_touche = (S, parts, k, on) => new Promise(res => { S.svg.classList.add('touche'); let n = 0, fini = false;
  parts.forEach(q => q.addEventListener('click', () => { if(fini || q.classList.contains('pris') && !q.classList.contains('c15vi')) return; const plus = !q.classList.contains('pris'); prendre(q, plus); q.classList.toggle('c15vi', plus); n += plus ? 1 : -1; if(on) on(n); if(n === k){ fini = true; S.svg.classList.remove('touche'); res(); } })); });

/* DEUX TABLETTES, L'UNE SOUS L'AUTRE. En haut : orange. En bas : violette. À droite, leurs noms, et l'opération.
   Chacune se recoupe en n parts. Si n ne va pas, la nouvelle coupe se dessine quand même : en pointillés, à côté des traits noirs.
   o = {op, cache (les hauts trouvés par l'élève : « ? »), sans (pas de tablettes : seulement les listes)} */
function c15_duo(S, f1, f2, o){ o = o || {}; c15_seul(S); const sv = S.svg, X = 12, W = 216, H = 44, Y = [14, 104], YT = 200, XN = 258, op = o.op || '+'; let sans = !!o.sans, T = null;
  cadre(S, 0, 186);
  const R = [f1, f2].map(([a, b], i) => { const F = barre({x:X, y:Y[i], w:W, h:H, n:b}), rate = s('g'), gros = s('g', {class:'gros'}), num = s('g'), noms = s('g'), liste = s('g', {class:'sauts'}); if(i) F.g.classList.add('c15v2'); num.style.pointerEvents = rate.style.pointerEvents = gros.style.pointerEvents = 'none';
    for(let j = 1; j < b; j++) gros.append(s('line', {x1:X + W*j/b, y1:Y[i] - 6, x2:X + W*j/b, y2:Y[i] + H + 6}));
    sv.append(F.g, rate, gros, num, noms, liste); return {F, rate, gros, num, noms, liste, a, b, y:Y[i], n:b, juste:true, cache:!!o.cache, mode:''}; });
  const signe = tx(XN, 94, op === '<' ? 'ou' : op, 'etiq', op === '<' ? 17 : 26); sv.append(signe);
  const meme = () => R[0].juste && R[1].juste && R[0].n === R[1].n;
  const dessine = q => { const {a, b, y, n} = q, k = n/b; q.F.coupe(q.juste ? n : b); q.F.parts.forEach((p, i) => prendre(p, i < (q.juste ? a*k : a))); [q.F.g, q.gros].forEach(g => { g.style.display = sans ? 'none' : ''; });
    q.rate.textContent = ''; q.num.textContent = ''; if(!q.juste && !sans){ for(let j = 1; j < n; j++) q.rate.append(s('line', {x1:X + W*j/n, y1:y + 2, x2:X + W*j/n, y2:y + H - 2, class:'c15rate'})); }
    q.noms.textContent = ''; q.noms.append(fsvg(XN, y + 20, a, b, 21)); if(q.juste && k > 1) q.noms.append(tx(XN + 27, y + 30, '=', 'etiq', 20), fsvg(XN + 56, y + 20, q.cache ? '?' : a*k, n, 21));
    q.liste.textContent = '';
    if(q.mode === 'juste') q.liste.append(tx(X, y + H + 25, q.juste ? `en ${n} : ça tombe juste ✓` : `en ${n} : ça tombe à côté`, 'etiq g' + (q.juste ? ' c15okt' : ''), 16));
    if(q.mode === 'liste'){ const m = n/b, z = sans ? 24 : 19, pas = Math.min(sans ? 50 : 42, W/Math.max(m, 4)), yl = sans ? y + 34 : y + H + 25; for(let j = 1; j <= m; j++){ const x = X + 20 + (j - 1)*pas; if(j === m) q.liste.append(s('rect', {x:x - 17, y:yl - z, width:34, height:z + 9, rx:9, class:'saut' + (meme() ? ' ok' : '')})); q.liste.append(tx(x, yl, b*j, 'etiq' + (j === m ? '' : ' doux'), z)); } } };
  const maj = () => R.forEach(dessine);
  const D = {R, meme, n1:() => R[0].n, n2:() => R[1].n, H,
    set(n1, n2){ [n1, n2].forEach((n, i) => { R[i].juste = n % R[i].b === 0; R[i].n = n; }); maj(); return D; }, mode(m){ R.forEach(q => { q.mode = m; }); maj(); return D; },
    montre(i){ R[i].cache = false; dessine(R[i]); return D; }, cache(){ R.forEach(q => { q.cache = true; }); maj(); },
    numerote(i){ const q = R[i]; if(sans || !q.juste) return; q.num.textContent = ''; q.F.parts.forEach((p, j) => { if(p.classList.contains('pris') && p.w > 11.5) q.num.append(tx(p.cx, p.cy + 6, j + 1, 'numero', Math.min(18, p.w*(j > 8 ? .56 : .68)))); }); },
    voir(){ sans = false; R.forEach(q => { q.mode = ''; }); maj(); },
    /* la 3e tablette, vide : les morceaux des deux autres viennent s'y ranger */
    total(){ const n = R[0].n; R.forEach(q => { q.liste.textContent = ''; q.mode = ''; q.num.textContent = ''; }); cadre(S, 0, 262); T = c15_barre(S, {x:X, y:YT, w:W, h:H}, '.'.repeat(n)); T.pos = 0; T.nom = s('g'); sv.append(tx(X, YT - 11, 'En tout', 'etiq g', 16), T.nom); T.nom.append(tx(XN - 27, YT + 30, '=', 'etiq', 20), fsvg(XN, YT + 20, '?', n, 21)); return T; },
    async verse(i){ const q = R[i], L = q.F.parts.filter(p => p.classList.contains('pris') && !p.classList.contains('c15parti')); q.num.textContent = '';
      for(const p of L){ const but = T.parts[T.pos++], v = s('g', {class:'c15vol'}, s('rect', {x:p.x0 + 1.5, y:q.y, width:Math.max(1, p.w - 3), height:H, rx:Math.min(7, p.w/3), style:`fill:var(--${i ? 'cent' : 'pris'})`})); v.style.pointerEvents = 'none'; sv.append(v); p.classList.add('c15parti'); await S.wait(30); bouge(v, but.x0 - p.x0, YT - q.y); await S.wait(360); v.remove(); but.classList.remove('c15vide'); prendre(but, true); but.classList.toggle('c15vi', !!i); }
      q.F.parts.forEach(p => { p.classList.add('pris', 'c15parti'); }); },
    nomme(A){ T.nom.textContent = ''; T.nom.append(tx(XN - 27, YT + 30, '=', 'etiq', 20), fsvg(XN, YT + 20, A, R[0].n, 21)); T.parts.forEach((p, j) => { if(p.classList.contains('pris') && p.w > 11.5) sv.append(tx(p.cx, p.cy + 6, j + 1, 'numero', Math.min(18, p.w*(j > 8 ? .56 : .68)))); }); },
    /* il touche une tablette : tous ses morceaux descendent, un par un */
    tape(i){ sv.classList.add('touche'); return new Promise(res => { let fait = false; R[i].F.g.addEventListener('click', async () => { if(fait) return; fait = true; sv.classList.remove('touche'); try { await D.verse(i); } catch(e){ return; } res(); }); }); },
    /* enlever : chaque toucher sur la tablette orange fait partir une part */
    enleve(k, on){ const q = R[0]; q.num.textContent = ''; sv.classList.add('touche'); let n = 0; return new Promise(res => { q.F.g.addEventListener('click', () => { if(n >= k) return; const L = q.F.parts.filter(p => p.classList.contains('pris')), p = L[L.length - 1]; prendre(p, false); p.classList.add('c15ote'); n++; if(on) on(n); if(n === k){ sv.classList.remove('touche'); res(); } }); }); },
    signe:t => { signe.textContent = t; }};
  maj(); return D; }

/* trouver la même coupe. mode 'une' : un compteur « morceaux par part » pour la tablette du haut. 'un' : un seul compteur pour les deux tablettes. 'listes' : un compteur par tablette, qui lit sa liste (3, 6, 9, 12…). */
async function c15_cherche(S, D, f1, f2, o){ const [a, b] = f1, [c, d] = f2, N = ppcm(b, d), F1 = fr(a, b), F2 = fr(c, d), O = $('outils'); let A;
  if(o.mode === 'une'){ let k = 1; const cp = S.compteur({min:1, max:Math.max(4, N/b + 1), val:1, mot:'morceau par part', on:v => { k = v; D.set(b*k, d); const m = O.querySelector('small'); if(m) m.textContent = k > 1 ? 'morceaux par part' : 'morceau par part'; if(!o.cache) S.vif(fr(a*k, b*k)); }});
    A = {ok:() => b*k === N, gagne(){ cp.set(N/b); }, rate(){ cp.set(N/b === 2 ? 3 : N/b - 1); }, hasard(){ cp.set(1 + Math.floor(Math.random()*4)); }, fige(){ cp.bloque(true); },
      dit:{nomme:() => `En haut : ${b*k} parts. En bas : ${d}. Ce ne sont pas les mêmes.`, indice:`Au départ, ${b} grandes parts en haut. Il en faut ${d} : coupe chacune en ${N/b}.`, montre:`Chaque part coupée en ${N/b} : ${N} parts en haut, ${N} en bas.`}}; }
  else if(o.mode === 'un'){ let n = 1; D.mode('juste'); const cp = S.compteur({min:1, max:N*2, val:1, mot:'parts partout', on:v => { n = v; if(n > 1) D.set(n, n); else { D.set(b, d); D.R.forEach(q => { q.liste.textContent = ''; }); } }});
    A = {ok:() => D.meme() && n > 1, gagne(){ cp.set(N); }, rate(){ cp.set(4 % b || 4 % d ? 4 : 5); }, hasard(){ cp.set(1 + Math.floor(Math.random()*N*2)); }, fige(){ cp.bloque(true); },
      dit:{nomme:() => n < 2 ? 'Tu n’as pas encore recoupé. Appuie sur +.' : n % b && n % d ? `En ${n} : ça tombe à côté des deux côtés.` : `En ${n} : ça tombe juste pour ${n % b ? F2 : F1}. Mais à côté pour ${n % b ? F1 : F2}.`, indice:'Essaie les coupes une par une : 2, 3, 4, 5… Arrête-toi quand les deux lignes disent « ça tombe juste ».', montre:`En ${N} : chaque trait noir tombe sur un trait de coupe. En haut et en bas.`}}; }
  else { const K = [1, 1], B = [b, d], mx = B.map(x => Math.max(4, N/x + 1)), out = [], btn = []; let libre = true; D.mode('liste');
    const maj = () => { D.set(b*K[0], d*K[1]); [0, 1].forEach(i => { out[i].textContent = B[i]*K[i]; btn[i][0].disabled = !libre || K[i] <= 1; btn[i][1].disabled = !libre || K[i] >= mx[i]; out[i].parentNode.classList.toggle('pareil', D.meme()); }); };
    ['en haut', 'en bas'].forEach((mot, i) => { const mo = h('button', {class:'rond', id:'moins' + (i + 1), 'aria-label':'Moins de parts ' + mot}, '−'), pl = h('button', {class:'rond', id:'plus' + (i + 1), 'aria-label':'Plus de parts ' + mot}, '+'), o2 = h('output', {id:'nparts' + (i + 1)}); O.append(h('div', {class:'compteur'}, mo, h('div', {class:'cval'}, o2, h('small', null, 'parts ' + mot)), pl)); out.push(o2); btn.push([mo, pl]); mo.onclick = () => { K[i]--; maj(); }; pl.onclick = () => { K[i]++; maj(); }; });
    O.classList.add('deux'); maj(); const pose = (x, y) => { K[0] = x; K[1] = y; maj(); };
    A = {ok:D.meme, gagne(){ pose(N/b, N/d); }, rate(){ pose(2, b === d ? 1 : N === d ? 2 : 1); if(D.meme()) pose(1, 1); }, hasard(){ pose(1 + Math.floor(Math.random()*mx[0]), 1 + Math.floor(Math.random()*mx[1])); }, fige(){ libre = false; maj(); },
      dit:{nomme:() => `${D.n1()} parts en haut, ${D.n2()} parts en bas. ${D.n1() < D.n2() ? 'Avance en haut.' : 'Avance en bas.'}`, indice:`De ${b} en ${b} : ${listeDe(b, b*mx[0])}. De ${d} en ${d} : ${listeDe(d, d*mx[1])}. Quel nombre est dans les deux listes ?`, montre:`${N} est dans les deux listes : ${N} parts en haut, ${N} parts en bas.`}}; }
  S.at = A; if(o.defi) return A; await essaie(S, A, Object.assign({but:o.but}, A.dit)); S.at = null; O.textContent = ''; O.className = ''; O.hidden = false; return A; }

/* les trois réponses pour « 1/3, en douzièmes » : la bonne, le haut resté pareil, une de plus ou de moins */
const c15_hauts = (a, k, n) => trois(...[a*k, a, a*k + (a*k - 1 === a ? 1 : -1), a*k + 1].map(x => fr(x, n)));
const c15_chaque = (a, b, k, n) => `Chaque ${PART[b]} est recoupé en ${k}. ` + (a > 1 ? `${NB[a].charAt(0).toUpperCase() + NB[a].slice(1)} ${PL(b)} : ${Array.from({length:a}, (_, i) => k*(i + 1)).join(', ')}.` : `Donc ${frp(k, n, '.')}`);

/* TOUTE LA DÉMARCHE, faite par l'élève : 1. la même coupe ; 2. les deux nouveaux hauts ; 3. rassembler (ou enlever, ou comparer) ; 4. dire le total. */
async function c15_tout(S, f1, f2, o){ const [a, b] = f1, [c, d] = f2, op = o.op || '+', F1 = fr(a, b), F2 = fr(c, d), D = c15_duo(S, f1, f2, o);
  if(o.avant) await o.avant(D);
  await c15_cherche(S, D, f1, f2, o); const n = D.n1(), A1 = a*n/b, A2 = c*n/d, N = ppcm(b, d); $('vif').textContent = '';
  if(o.mode === 'listes'){ S.ask(`${n} est dans les deux listes. On coupe tout en ${n}.`); S.note(`De ${b} en ${b} : ${listeDe(b, n)}. De ${d} en ${d} : ${listeDe(d, n)}.` + (o.plus || '')); }
  else { S.ask(`${n} parts en haut, ${n} parts en bas : les mêmes parts.`); S.note(o.mode === 'un' ? `${n} est dans la liste de ${b} : ${listeDe(b, n)}. Et dans la liste de ${d} : ${listeDe(d, n)}.` + (n !== N ? ` ${N} marchait aussi, avec moins de parts.` : ' C’est pour ça que ça tombe juste.') : o.cache ? 'Les parts ont la même taille : on pourra les compter ensemble.' : `${F1} est devenu ${frp(A1, n, '.')} C’est la même quantité : l’orange n’a pas bougé.`); }
  await S.suite(); c15_net(); if(!o.sans) D.mode('');
  for(const [i, x, y] of [[0, a, b], [1, c, d]]){ const k = n/y; if(k === 1 || !D.R[i].cache) { D.montre(i); continue; }
    await quest(S, {q:`${fr(x, y)}, ${c15_en(n)}, ça fait…`, opts:c15_hauts(x, k, n), apres:() => { D.montre(i); D.numerote(i); }, oui:c15_chaque(x, y, k, n),
      non:r => r === 'x1' ? `${plu(x, 'part')} sur ${n}, c’est tout petit. ${c15_chaque(x, y, k, n)}` : `Compte les parts ${i ? 'violettes' : 'orange'} : il y en a ${x*k}. ${c15_chaque(x, y, k, n)}`}); }
  const chaine = (sg, t) => c15_eg(`${F1} ${sg} ${F2}`, `${fr(A1, n)} ${sg} ${fr(A2, n)}`, frp(t, n, '.'));
  if(op === '<'){ const g = A1 > A2; D.signe('');
    await quest(S, {q:`Alors, le plus grand : ${F1} ou ${F2} ?`, opts:[{h:F1, v:g ? 'b' : 'x'}, {h:F2, v:g ? 'x' : 'b'}], fixe:true, apres:() => { D.numerote(0); D.numerote(1); const q = D.R[g ? 0 : 1], pt = Math.min(A1, A2), p = q.F.parts[pt]; for(let j = pt; j < Math.max(A1, A2); j++){ const z = q.F.parts[j]; q.num.append(s('rect', {x:z.x0 - 1, y:q.y - 3, width:z.w + 2, height:D.H + 6, rx:6, class:'c15mq'})); }
        q.num.append(tx(p.cx, g ? q.y + D.H + 26 : q.y - 13, plu(Math.abs(A1 - A2), 'part') + ' de plus', 'etiq', 16)); },
      oui:`${A1} ${PL(n)} contre ${A2} ${PL(n)}. Les mêmes parts : ${Math.max(A1, A2)}, c’est plus que ${Math.min(A1, A2)}.`}); return D; }
  if(op === '+'){ const t = A1 + A2, Q = {q:`${fr(A1, n)} + ${fr(A2, n)}, ça fait…`, opts:[fr(t, n), fr(t, 2*n), fr(a + c, b + d)], apres:() => { D.nomme(t); },
      oui:`${plu(A1, PART[n])} + ${plu(A2, PART[n])} : ${plu(t, PART[n])}.`, non:r => r === 'x1' ? `Les parts n’ont pas changé de taille : ce sont toujours des ${PL(n)}. Le bas reste ${n}. ${A1} + ${A2} = ${t} : ${frp(t, n, '.')}` : `Tu as ajouté les hauts et les bas du départ. Mais ce n’étaient pas les mêmes parts. Avec des ${PL(n)} : ${A1} + ${A2} = ${t}.`};
    if(o.sans){ Q.apres = async () => { D.voir(); D.total(); await D.verse(0); await D.verse(1); D.nomme(t); }; await quest(S, Q); }
    else { D.total(); S.ask('Rassemble. Touche la tablette du haut : ses morceaux descendent.'); await D.tape(0); S.ask('Et maintenant, celle du bas.'); await D.tape(1); await quest(S, Q); }
    S.ask(chaine('+', t)); S.note((o.fin ? o.fin + ' ' : '') + `Vérifie : le total est plus gros que ${F1}, et plus gros que ${frp(c, d, '.')} C’est possible.`); await S.suite(); return D; }
  const t = A1 - A2; D.numerote(1); S.ask(`Enlève ${plu(A2, PART[n] || 'part')}. Touche la tablette orange : une part s’en va à chaque fois.`);
  await D.enleve(A2, k => S.ask(k < A2 ? `${k} de moins. Encore ${A2 - k}.` : 'Voilà.', true));
  await quest(S, {q:`${fr(A1, n)} − ${frp(A2, n, '.')} Il reste…`, opts:trois(fr(t, n), fr(A1, n), a > c && b !== d ? fr(a - c, Math.abs(b - d)) : fr(t, 2*n), fr(t + 1, n)), apres:() => D.numerote(0), oui:`${plu(A1, PART[n])} − ${plu(A2, PART[n])} : il reste ${plu(t, PART[n])}.`,
    non:r => r === 'x1' ? `${fr(A1, n)}, c’était avant d’enlever. ${A1} − ${A2} = ${t} : ${frp(t, n, '.')}` : `On n’enlève pas les bas : les parts gardent leur taille. Ce sont des ${PL(n)}. ${A1} − ${A2} = ${t} : ${frp(t, n, '.')}`});
  S.ask(chaine('−', t)); S.note((o.fin ? o.fin + ' ' : '') + `Vérifie : il reste moins que ${frp(a, b, '.')} C’est possible.`); await S.suite(); return D; }

/* les listes de deux bas, écrites sous les fractions : la béquille pour choisir son chemin. ok : le nombre commun entouré */
function c15_listes(S, f1, f2, o){ o = o || {}; const g = s('g'), N = ppcm(f1[1], f2[1]); S.svg.append(g); const rang = ([a, b], x, y) => { g.append(fsvg(x, y, a, b, 34)); };
  const L = ok => { g.textContent = ''; rang(f1, 100, 48); rang(f2, 240, 48); g.append(tx(170, 60, o.op || '+', 'etiq', 32));
    if(f1[1] === f2[1] && !o.force) return; [f1, f2].forEach(([, b], i) => { const y = 136 + i*44, m = Math.max(N/b, b >= 6 ? 1 : 2) + (o.long ? 1 : 0), pas = Math.min(42, 222/Math.max(m, 4)); g.append(tx(14, y, `de ${b} en ${b} :`, 'etiq doux g', 15)); for(let j = 1; j <= m; j++){ const xx = 126 + (j - 1)*pas; if(ok && b*j === N) g.append(s('rect', {x:xx - 17, y:y - 21, width:34, height:30, rx:9, class:'saut ok'})); g.append(tx(xx, y, b*j, 'etiq', 19)); } }); };
  cadre(S, 0, f1[1] === f2[1] && !o.force ? 110 : 200); L(false); return {montre:() => L(true)}; }

/* un bol de 1 litre, gradué en n parts */
function c15_bol(S, n){ const X = 96, W = 148, Y = 26, HH = 210, g = s('g'), eau = s('g'); S.svg.append(g); g.append(eau); const h1 = HH/n;
  g.append(s('path', {d:`M${X},${Y - 12} V${Y + HH} H${X + W} V${Y - 12}`, class:'c15verre'})); for(let i = 1; i <= n; i++) g.append(s('line', {x1:X, y1:Y + HH - i*h1, x2:X + (i === n ? W : 34), y2:Y + HH - i*h1, stroke:'var(--encre)', 'stroke-width':i === n ? 3 : 2.4, 'stroke-dasharray':i === n ? '7 5' : ''}));
  g.append(tx(X + W + 12, Y + 6, '1 L', 'etiq g', 20)); for(let i = 1; i < n; i++) g.append(tx(X - 14, Y + HH - i*h1 + 6, i, 'etiq doux', 15)); cadre(S, 0, 250);
  return {set(k1, k2){ eau.textContent = ''; if(k1) eau.append(s('rect', {x:X, y:Y + HH - k1*h1, width:W, height:k1*h1, fill:'var(--pris)'})); if(k2) eau.append(s('rect', {x:X, y:Y + HH - (k1 + k2)*h1, width:W, height:k2*h1, fill:'var(--cent)'})); },
    noms(L){ L.forEach(([t, k, cls]) => g.append(tx(X + W + 12, Y + HH - k*h1 + 6, t, 'etiq g ' + (cls || ''), 16))); }}; }
/* l'horloge à deux couleurs : k1 parts orange, puis k2 violettes, sur n */
function c15_heure(S, n, o){ o = o || {}; const G = s('g'); S.svg.append(G); cadre(S, 0, 268); return {set(k1, k2){ G.textContent = ''; const H = horloge(170, 134, 104); if(k1) H.part(0, k1, n, o.m1 || ''); if(k2){ H.part(k1, k1 + k2, n, o.m2 || ''); const L = H.g.querySelectorAll('.hpart'); L[L.length - 1].classList.add('c15hv'); } H.coupe(n); if(o.min) H.minutes(n); H.aiguille((k1 + k2)/n); G.append(H.g); }}; }
