/* ═════════ DIVISER ═════════ (refait d'après l'audit élève A17-01 à A17-43)
   Le fil : diviser, c'est aussi demander « combien de fois ça rentre ? ». D'abord avec des bonbons, puis avec des demis, puis avec des morceaux de 2 tiers.
   La règle « on retourne » ne tombe jamais du ciel : il coupe (× le bas), il fait des paquets (÷ le haut). Le même geste à chaque fois.
   Les idées fausses visées : « diviser rend toujours plus petit » · « ÷ 1/2, c'est prendre la moitié ». */

/* ───────── les outils du chapitre (préfixe c17_) ───────── */
const C17_CSS = '.part.c17vide .corps{fill:var(--carte);stroke:var(--doux);stroke-width:1.5;stroke-dasharray:4 4}.part.c17vide .relief,.part.c17vide .croute{display:none}.part.pris.c17vi .corps{fill:var(--cent)}.pizza .part.pris.c17vi .croute{fill:#4B2DB0}'
  + '.c17paq{fill:none;stroke:var(--encre);stroke-width:3}.c17paq.non{stroke-dasharray:7 5}.c17verre{fill:none;stroke:var(--encre);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.c17jus{fill:var(--pris)}.c17bon{fill:var(--prisdoux);stroke:var(--haut);stroke-width:1.5}.c17bon.pris{fill:var(--pris)}.c17bon.vi{fill:var(--cent);stroke:#4B2DB0}'
  + '.c17sep{stroke:var(--trait2);stroke-width:1.5}.c17trait{stroke:var(--encre);stroke-width:2}.c17noir{stroke:var(--encre);stroke-width:4;stroke-linecap:round}';
const c17_css = () => { if(typeof document !== 'undefined' && document.head && !$('c17css')) document.head.append(h('style', {id:'c17css'}, C17_CSS)); };
c17_css();
/* la leçon dessine tout elle-même : les vues liées se taisent */
const c17_seul = S => { c17_css(); lie.moi = true; lie.sale(); S.svg.classList.add('stable'); };
const c17_neuf = S => { S.vide(); c17_seul(S); };
const c17_net = () => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; };
const c17_dit = async (S, q, note, mot) => { S.ask(q); if(note) S.note(note); await S.suite(mot); c17_net(); };
const c17_eg = (...t) => `<span class="nw">${t.join(' = ')}</span>`;
const c17_nw = t => `<span class="nw">${t}</span>`;
const c17_gros = (S, t) => { $('vif').className = 'gros'; S.vif(t); };
const c17_table = (b, n) => Array.from({length:n}, (_, i) => b*(i + 1)).join(', ');
/* un geste à valider, puis on range tout pour la suite */
const c17_geste = async (S, A, o) => { S.at = A; $('outils').hidden = false; await essaie(S, A, o); S.at = null; c17_net(); };
/* un pari : rien n'est jugé, c'est le geste (ou le dessin) qui répondra */
async function c17_pari(S, q, list, fixe){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { (fixe ? list : shuffle(list)).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); if(list.some(x => x.h.replace(/<[^>]*>/g, '').length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }

/* après le geste : on parle du PARI, pas du geste (qui, lui, est juste). Donc pas de croix. */
const c17_verdict = (S, P, bon, pq) => S.note(P.v === 'b' ? `<b>Ton pari était bon.</b> ${pq}` : `<b>Ton pari était : ${P.h.charAt(0).toLowerCase() + P.h.slice(1)}.</b> ${bon} ${pq}`, P.v !== 'b');
/* la liste écrite, pour aider : 4, 8, 12… */
function c17_aideListe(S, b, n, y){ const w = Math.min(60, 316/n); for(let k = 1; k <= n; k++){ const x = 170 + (k - (n + 1)/2)*w; S.svg.append(s('rect', {x:x - w/2 + 4, y, width:w - 8, height:34, rx:9, class:'saut'}), tx(x, y + 24, k*b, 'etiq', 19), tx(x, y + 51, k + ' fois', 'etiq doux', 14)); } }
/* 5 litres : pleins, coupés en demis (un par un), ou partagés entre 2 familles */
function c17_litres(S){ const g = s('g'), W = 44, Y = 34, H = 58, X = i => 24 + i*62; S.svg.append(g); const bloc = (i, y, h, vi) => { const q = s('rect', {x:X(i), y, width:W, height:h, class:'c17jus'}); if(vi) q.style.fill = 'var(--cent)'; g.append(q); }, bord = i => g.append(s('path', {d:`M${X(i)},22 V92 H${X(i) + W} V22`, class:'c17verre'}));
  const R = {plein(k){ g.textContent = ''; for(let i = 0; i < 5; i++){ bloc(i, Y, H); if(i < k){ g.append(s('line', {x1:X(i), y1:Y + H/2, x2:X(i) + W, y2:Y + H/2, class:'c17trait'}), tx(X(i) + W/2, Y + H - 8, 2*i + 1, 'numero', 18), tx(X(i) + W/2, Y + H/2 - 8, 2*i + 2, 'numero', 18)); } else g.append(tx(X(i) + W/2, 70, '1 L', 'numero', 17)); bord(i); } },
    async demis(){ cadre(S, 0, 128); for(let k = 1; k <= 5; k++){ R.plein(k); await S.wait(400); } g.append(tx(170, 118, '1 case = 1 verre d’un demi-litre', 'etiq', 16)); },
    familles(){ cadre(S, 0, 128); g.textContent = ''; for(let i = 0; i < 5; i++){ if(i === 2){ bloc(i, Y + H/2, H/2); bloc(i, Y, H/2, true); g.append(s('line', {x1:X(i), y1:Y + H/2, x2:X(i) + W, y2:Y + H/2, class:'c17trait'}), tx(X(i) + W/2, Y + H - 9, 'demi', 'numero', 14), tx(X(i) + W/2, Y + H/2 - 9, 'demi', 'numero', 14)); } else { bloc(i, Y, H, i > 2); g.append(tx(X(i) + W/2, 70, '1 L', 'numero', 17)); } bord(i); } g.append(tx(84, 118, '2 litres et demi', 'etiq fh', 16), tx(256, 118, '2 litres et demi', 'etiq fc', 16)); }};
  R.plein(0); return R; }

/* LE dessin du chapitre : des tablettes côte à côte, qu'on coupe toutes pareil, puis qu'on range en paquets de q parts.
   o = {U tablettes, n parts par tablette, reste (parts qui existent, si la dernière n'est pas entière), large (place gardée à droite, en tablettes), y, h, noms (sous chaque tablette)} */
function c17_rang(S, o){ const U = o.U, gap = U > 1 ? 8 : 0, X = 12, W = 316, y = o.y || 54, hh = o.h || 58, w = (W - gap*(U - 1))/(o.large || U), g = s('g'), gros = s('g', {class:'gros'}), gn = s('g'), gf = s('g'), gb = s('g'); S.svg.append(g, gros, gn, gf, gb); [gn, gf, gb, gros].forEach(x => { x.style.pointerEvents = 'none'; });
  const R = {U, n:o.n || 1, k:0, q:1, y, h:hh, P:[], num:!!o.num, total:() => o.reste ? o.reste(R.n) : U*R.n,
    x:i => { const u = Math.min(U - 1, Math.floor(i/R.n)); return X + u*(w + gap) + (i - u*R.n)*w/R.n; },
    fin:i => R.x(i) + w/R.n,
    dessine(){ g.textContent = gn.textContent = gf.textContent = gb.textContent = ''; R.P = []; const T = R.total(), pris = Math.min(T, R.k*R.q);
      for(let u = 0; u < U; u++){ const F = barre({x:X + u*(w + gap), y, w, h:hh, n:R.n}); F.parts.forEach(p => R.P.push(p)); g.append(F.g); }
      R.P.forEach((p, i) => { prendre(p, o.plein ? i < T : i < pris); p.classList.toggle('c17vide', i >= T); if(R.num && i < T && p.w >= 16) gn.append(tx(p.cx, y + hh/2 + 6, i + 1, 'numero', Math.min(18, p.w*(T > 9 ? .58 : .7)))); });
      for(let j = 0; j < R.k; j++){ const a = j*R.q, b = Math.min(U*R.n + 9, a + R.q) - 1, x0 = R.x(a), x1 = R.fin(b), non = b >= T; if(a >= T) break;
        for(let i = Math.max(a, U*R.n); i <= b; i++) gf.append(s('rect', {x:R.x(i) + 1.5, y, width:w/R.n - 3, height:hh, rx:7, fill:'var(--carte)', stroke:'var(--doux)', 'stroke-width':1.5, 'stroke-dasharray':'4 4'}));
        if(R.q > 1 || !R.num) gf.append(s('rect', {x:x0 - 1, y:y - 5, width:x1 - x0 + 2, height:hh + 10, rx:9, class:'c17paq' + (non ? ' non' : '')}));
        if(R.q > 1 || !R.num) gf.append(tx((x0 + x1)/2, y - 13, non ? '?' : j + 1, 'etiq', 20)); }
      if(R.noms) for(let u = 0; u < U; u++) gb.append(tx(X + u*(w + gap) + w/2, y + hh + 26, R.noms[u], 'etiq', 19)); return R; },
    coupe(n){ R.n = n; return R.dessine(); }, paq(k, q){ R.k = k; if(q) R.q = q; return R.dessine(); }, numerote(x){ R.num = x !== false; return R.dessine(); }, sous(L){ R.noms = L; return R.dessine(); },
    traits(b){ gros.textContent = ''; for(let u = 0; u < U; u++) for(let j = 1; j < b; j++){ const x = X + u*(w + gap) + w*j/b; gros.append(s('line', {x1:x, y1:y - 7, x2:x, y2:y + hh + 7})); } return R; },
    dit(k, t){ const i0 = k*R.q, x = (R.x(i0) + R.fin(Math.min(i0 + R.q, U*R.n + 9) - 1))/2; gf.append(tx(x, y - 13, t, 'etiq fh', 17)); return R; }};
  if(o.noms) R.noms = o.noms; return R.dessine(); }
/* geste 1 : couper toutes les tablettes en b */
const c17_couper = (S, R, b, but) => { const U = R.U, c = S.compteur({min:1, max:8, val:1, mot:'parts par tablette', on:v => { R.coupe(v); S.vif(v === 1 ? `${plu(U, 'tablette')} ${U > 1 ? 'entières' : 'entière'}` : `${U*v} ${PL(v)}`); }});
  return c17_geste(S, {ok:() => R.n === b, gagne(){ c.set(b); }, rate(){ c.set(b === 2 ? 3 : b - 1); }, hasard(){ c.set(1 + Math.floor(Math.random()*8)); }, fige(){ c.bloque(true); }},
    {but, nomme:() => R.n === 1 ? 'Là, les tablettes ne sont pas coupées. Appuie sur +.' : `Là, ce sont des ${PL(R.n)}. Je veux des ${PL(b)}.`, indice:`Des ${PL(b)} : chaque tablette est coupée en ${b}.`, montre:`Chaque tablette en ${b} parts : des ${PL(b)}.`}); };
/* geste 2 : faire des paquets de q parts. but : combien de paquets entiers. */
const c17_ranger = (S, R, q, bon, but, o) => { o = o || {}; const T = R.total(), nomP = o.nom || PL(R.n), mot = o.mot || 'morceaux'; R.numerote(); R.paq(0, q);
  const c = S.compteur({min:0, max:Math.ceil(T/q), val:0, mot, on:v => { R.paq(v); S.vif(v ? `${plu(v, mot === 'morceaux' ? 'morceau' : 'verre').replace(/morceaus$/, 'morceaux')} : ${v*q > T ? `il faudrait ${v*q} ${nomP}` : `${v*q} ${nomP}`}` : `${T} ${nomP}`); }});
  return c17_geste(S, {k:() => R.k, ok:() => R.k === bon, gagne(){ c.set(bon); }, rate(){ c.set(bon - 1); }, hasard(){ c.set(Math.floor(Math.random()*(Math.ceil(T/q) + 1))); }, fige(){ c.bloque(true); }},
    {but, nomme:() => R.k > bon ? `Le dernier n’est pas plein. Il faudrait ${R.k*q} ${nomP}, et tu en as ${T}.` : `Là, tu as pris ${R.k*q} ${nomP} sur ${T}. Il en reste ${T - R.k*q} : encore un paquet de ${q}.`, indice:`Avance de ${q} en ${q} : ${c17_table(q, bon)}.`, montre:`${c17_table(q, bon)} : ${bon} fois ${q} ${nomP}.`}); };
/* geste 3 : « combien de fois b dans T ? » La liste s'écrit cran par cran : 4, 8, 12… */
function c17_liste(S, T, b, y, but){ const q = T/b, w = Math.min(60, 316/q), g = s('g'); S.svg.append(g); let n = 0;
  const maj = v => { n = v; g.textContent = ''; for(let k = 1; k <= n; k++){ const x = 170 + (k - (q + 1)/2)*w; g.append(s('rect', {x:x - w/2 + 4, y, width:w - 8, height:38, rx:9, class:'saut' + (k*b === T ? ' ok' : '')}), tx(x, y + 27, k*b, 'etiq', 21), tx(x, y + 58, k + ' fois', 'etiq doux', w < 45 ? 11.5 : 14)); if(k > 1) g.append(tx(x - w/2, y - 7, '+ ' + b, 'etiq doux', 13)); } };
  const c = S.compteur({min:0, max:q, val:0, mot:'fois ' + b, on:maj});
  return c17_geste(S, {ok:() => n === q, gagne(){ c.set(q); }, rate(){ c.set(q - 1); }, hasard(){ c.set(Math.floor(Math.random()*(q + 1))); }, fige(){ c.bloque(true); }},
    {but, nomme:() => `Tu es à ${n*b}. Pas encore ${T}. Avance encore de ${b}.`, indice:`De ${b} en ${b} : ${c17_table(b, q)}.`, montre:`${c17_table(b, q)} : ${q} fois ${b}.`}); }

/* des bonbons en ligne : k sachets de q, ou partagés entre 2 amis */
function c17_bonbons(S, N, y){ const pas = 316/N, r = Math.min(17, pas/2 - 6), g = s('g'); S.svg.append(g); const X = i => 12 + pas*(i + .5);
  const R = {k:0, set(k, q){ R.k = k; g.textContent = ''; for(let i = 0; i < N; i++) g.append(s('circle', {cx:X(i), cy:y, r, class:'c17bon' + (i < k*q ? ' pris' : '')})); for(let j = 0; j < k; j++) g.append(s('rect', {x:X(j*q) - pas/2 + 2, y:y - 27, width:pas*q - 4, height:54, rx:12, class:'c17paq'}), tx(X(j*q) + pas*(q - 1)/2, y - 35, j + 1, 'etiq', 20)); return R; }}; return R; }
/* U pizzas : il touche une pizza, elle se coupe en 2 ; il touche une moitié, une personne arrive et la reçoit */
function c17_pizzas(S, U){ const g = s('g'), ga = s('g'); S.svg.append(g, ga); let coupee = Array(U).fill(false), donne = [], libre = true; const cx = u => 60 + 110*u;
  const maj = () => { g.textContent = ga.textContent = ''; for(let u = 0; u < U; u++){ const F = pizza({cx:cx(u), cy:66, r:48, n:coupee[u] ? 2 : 1}); g.append(F.g); const cotes = coupee[u] ? [1, 0] : [0];
        cotes.forEach((i, c) => { const p = F.parts[i], id = 2*u + c, rang = donne.indexOf(id); if(rang >= 0){ prendre(p); F.g.append(tx(p.cx, p.cy + 7, rang + 1, 'numero', 20)); }
          p.addEventListener('click', () => { if(!libre) return; if(!coupee[u]) coupee[u] = true; else if(rang < 0) donne.push(id); else return; maj(); }); }); }
      donne.forEach((_, i) => { const A = ami(38 + i*53, 158, COL[i % 4], .9).hum('content'); ga.append(A.g, tx(38 + i*53, 198, i + 1, 'etiq', 17)); }); };
  maj(); S.svg.classList.add('touche'); cadre(S, 8, 206);
  return {n:() => donne.length, coupees:() => coupee.filter(x => x).length, ok:() => donne.length === 2*U, gagne(){ coupee.fill(true); donne = Array.from({length:2*U}, (_, i) => i); maj(); }, rate(){ coupee.fill(false); coupee[0] = true; donne = [0, 1]; maj(); }, hasard(){ coupee.fill(true); donne = Array.from({length:Math.floor(Math.random()*(2*U + 1))}, (_, i) => i); maj(); }, fige(){ libre = false; S.svg.classList.remove('touche'); }}; }
/* 3 ÷ 2 et 3 ÷ 1/2, l'un au-dessus de l'autre */
function c17_deux(S, quoi){ const g = s('g'); S.svg.append(g); cadre(S, 0, 218); const v = (p, vi) => { prendre(p); p.classList.toggle('c17vi', !!vi); };
  [44, 118, 192].forEach((cx, u) => { const F = pizza({cx, cy:62, r:33, n:u === 2 && quoi !== 'vide' ? 2 : 1}); if(quoi !== 'vide') F.parts.forEach((p, i) => v(p, u === 1 || (u === 2 && i === 0))); g.append(F.g); });
  g.append(tx(12, 20, 'Partager entre 2 personnes', 'etiq g', 15)); if(quoi !== 'vide') g.append(tx(282, 60, '1 et demi', 'etiq fh', 20), tx(282, 80, 'chacun', 'etiq doux', 14));
  if(quoi === 'deux'){ g.append(s('line', {x1:8, y1:110, x2:332, y2:110, class:'c17sep'}), tx(12, 132, 'Faire des parts d’un demi', 'etiq g', 15));
    [44, 118, 192].forEach((cx, u) => { const F = pizza({cx, cy:176, r:33, n:2}); [1, 0].forEach((i, c) => { prendre(F.parts[i]); F.g.append(tx(F.parts[i].cx, F.parts[i].cy + 6, 2*u + c + 1, 'numero', 17)); }); g.append(F.g); }); g.append(tx(282, 174, '6', 'etiq fh', 26), tx(282, 194, 'parts', 'etiq doux', 14)); } }
/* un ruban posé au-dessus d'une règle de 0 à U mètres : k morceaux de 1/n */
function c17_ruban(S, U, n, y){ const X = 24, W = 292, w = W/(U*n), g = s('g'); S.svg.append(s('rect', {x:X, y, width:W, height:42, rx:5, fill:'var(--prisdoux)', opacity:.45}), g); const ax = s('g', {class:'ligne'}, s('line', {x1:X - 8, y1:y + 62, x2:X + W + 8, y2:y + 62, class:'axe'})); for(let u = 0; u <= U; u++) ax.append(s('line', {x1:X + W*u/U, y1:y + 50, x2:X + W*u/U, y2:y + 74, class:'tmaj'}), tx(X + W*u/U, y + 96, u + ' m', 'etiq', 17)); S.svg.append(ax);
  return {set(k){ g.textContent = ''; for(let i = 0; i < k; i++) g.append(s('rect', {x:X + i*w + 1.5, y, width:w - 3, height:42, rx:6, class:'ruban'}), tx(X + (i + .5)*w, y + 28, i + 1, 'numero', 19)); }}; }
/* une droite de 0 à 5 : chaque unité remplie se coupe en 10 petits pas, et on lit 10, 20, 30… */
function c17_dixiemes(S, U, y){ const X = 20, W = 300, w = W/U, g = s('g'); S.svg.append(g); return {set(k){ g.textContent = ''; const L = s('g', {class:'ligne'}, s('line', {x1:X - 8, y1:y, x2:X + W + 8, y2:y, class:'axe'})); g.append(L);
    for(let u = 0; u <= U; u++) L.append(s('line', {x1:X + u*w, y1:y - 13, x2:X + u*w, y2:y + 13, class:'tmaj'}), tx(X + u*w, y + 36, u, 'etiq', 19));
    for(let u = 0; u < k; u++){ for(let j = 0; j < 10; j++) g.append(s('rect', {x:X + u*w + j*w/10 + .6, y:y - 30, width:w/10 - 1.2, height:16, rx:1.5, class:'ruban'})); g.append(tx(X + (u + .5)*w, y - 42, 10*(u + 1), 'etiq fh', 19)); } }}; }
/* une bouteille de L litres (graduée tous les 1/q) qu'on vide verre par verre */
function c17_bout(S, N, q){ const X = 34, W = 74, Y = 22, H = 168, hq = H/N, g = s('g'); S.svg.append(g); cadre(S, 0, 204); return {set(k){ g.textContent = ''; const r = N - k; if(r) g.append(s('rect', {x:X, y:Y + H - r*hq, width:W, height:r*hq, class:'c17jus'}));
    for(let i = 1; i <= N; i++) g.append(s('line', {x1:X, y1:Y + H - i*hq, x2:X + (i % q ? 20 : 34), y2:Y + H - i*hq, class:'c17trait'})); g.append(s('path', {d:`M${X},${Y - 10} V${Y + H} H${X + W} V${Y - 10}`, class:'c17verre'}), tx(X + W + 8, Y + H - q*hq + 6, '1 L', 'etiq g', 17), tx(X + W + 8, Y + 6, '1,5 L', 'etiq g', 17));
    for(let i = 0; i < N; i++){ const x = 178 + (i % 3)*54, y = 34 + Math.floor(i/3)*90; if(i < k) g.append(s('rect', {x:x + 2, y:y + 8, width:34, height:44, class:'c17jus'}), tx(x + 19, y + 38, i + 1, 'numero', 20)); if(i < k) g.append(s('path', {d:`M${x},${y} V${y + 53} H${x + 38} V${y}`, class:'c17verre'})); } }}; }
/* un calcul écrit en grand, au défi et dans les questions sans dessin */
const c17_calcul = (S, J, y) => S.svg.append(pExpr(J, 170, y || 70, 50, 300));

/* ───────── les pages ───────── */
const CDI = [
  /* « Combien de fois ça rentre », avec des entiers. Le même calcul, deux histoires. */
  sc([], async S => { c17_seul(S); cadre(S, 0, 100); const B = c17_bonbons(S, 6, 62), c = S.compteur({min:0, max:3, val:0, mot:'sachets', on:v => B.set(v, 2)});
    await c17_geste(S, {ok:() => B.k === 3, gagne(){ c.set(3); }, rate(){ c.set(2); }, hasard(){ c.set(Math.floor(Math.random()*4)); }, fige(){ c.bloque(true); }},
      {but:'6 bonbons. Fais des sachets de 2 bonbons, avec +. Continue jusqu’au dernier bonbon.', nomme:() => `Là : ${plu(B.k, 'sachet')}. Il reste ${6 - 2*B.k} bonbons tout seuls.`, indice:'Compte de 2 en 2 : 2, 4, 6.', montre:'2, 4, 6 : 3 sachets.'});
    await quest(S, {q:'Dans 6, combien de fois 2 ?', opts:['3 fois', '2 fois', '4 fois'], oui:'3 sachets de 2 : 2, 4, 6. Le nombre 2 rentre 3 fois dans 6.', non:r => r === 'x1' ? 'Un sachet contient 2 bonbons, oui. Mais on compte les sachets : il y en a 3.' : '4 sachets, ce serait 2, 4, 6, 8 bonbons. Tu en as 6. Donc 3 fois.'});
    c17_gros(S, '6 ÷ 2 = 3'); await c17_dit(S, 'Ça s’écrit avec le signe ÷.', 'On lit : 6 divisé par 2, ça fait 3. C’est comme les paquets de 2, au chapitre 3 : combien de fois ça rentre ?');
    c17_neuf(S); cadre(S, 0, 150); const B2_ = c17_bonbons(S, 6, 34); B2_.set(0, 2); const am = [ami(90, 100, COL[0]), ami(250, 100, COL[1])]; am.forEach(a => S.svg.append(a.g));
    await quest(S, {q:'Le signe ÷ sert aussi à partager. 6 bonbons partagés entre 2 amis. Chacun en reçoit…', opts:['3', '2', '6'], apres:() => { S.svg.textContent = ''; [90, 250].forEach((x, u) => { S.svg.append(ami(x, 104, COL[u]).hum('content').g); [0, 1, 2].forEach(i => S.svg.append(s('circle', {cx:x + (i - 1)*38, cy:44, r:16, class:'c17bon ' + (u ? 'vi' : 'pris')}))); }); },
      oui:'Encore 3. C’est aussi 6 ÷ 2. Le même calcul, deux histoires.', non:r => r === 'x1' ? '2, c’est le nombre d’amis. Regarde : 3 bonbons chacun.' : '6, c’est tous les bonbons. Il faut les partager : 3 chacun.'});
    c17_neuf(S); cadre(S, 0, 100); const O = c17_bonbons(S, 12, 62); O.set(0, 4);
    await quest(S, {q:'12 œufs. Des boîtes de 4 œufs. Combien de boîtes ? Ici, on fait quoi ?', opts:['Des paquets de 4', 'Un partage entre 4 personnes'], fixe:true, apres:async () => { for(let k = 1; k <= 3; k++){ await S.wait(450); O.set(k, 4); } },
      oui:'On compte les paquets : 4, 8, 12. 3 boîtes. 12 ÷ 4 = 3.', non:() => 'Il n’y a personne ici : seulement des boîtes. On compte les paquets de 4 : 4, 8, 12. 3 boîtes. 12 ÷ 4 = 3.'}); }, undefined, 'paquets'),

  /* 1. Le pari. Puis il coupe et il sert lui-même : les personnes arrivent une par une. */
  sc([], async S => { c17_seul(S); let A = c17_pizzas(S, 3); A.fige();
    const P = await c17_pari(S, `3 pizzas. Chaque personne mange ${fr(1, 2)} pizza. Il y en a pour combien de personnes ? Parie !`, [{h:'6', v:'b'}, {h:'1 et demi', v:'x1'}, {h:'3', v:'x2'}]);
    c17_neuf(S); A = c17_pizzas(S, 3);
    await c17_geste(S, A, {but:`Ton pari : ${P.h}. Vérifie : touche une pizza pour la couper en 2. Puis touche chaque moitié pour la servir.`, nomme:() => `Tu as servi ${plu(A.n(), 'personne')}. Il reste encore de la pizza.`, indice:'Coupe les 3 pizzas. Puis touche toutes les moitiés, une par une.', montre:'2 moitiés par pizza : 2, 4, 6 personnes.'});
    S.ask('6 personnes mangent. Chaque pizza donne 2 parts.');
    c17_verdict(S, P, 'C’est 6.', P.v === 'b' ? '2 demis par pizza : 2, 4, 6.' : P.v === 'x1' ? '1 et demi, c’est 3 coupé en deux. Ici, on fait des parts d’un demi.' : '3, c’est le nombre de pizzas. Chaque pizza donne 2 parts : 2, 4, 6.'); await S.suite(); c17_net();
    c17_gros(S, c17_eg(`3 ÷ ${fr(1, 2)}`, '6')); await c17_dit(S, 'Combien de fois un demi rentre dans 3 ? 6 fois.', 'C’est comme les sachets de bonbons. On lit : 3 divisé par un demi, ça fait 6.'); }),

  /* Le piège : 3 ÷ 2 et 3 ÷ 1/2, côte à côte. */
  sc([], async S => { c17_seul(S); c17_deux(S, 'vide'); cadre(S, 0, 110);
    await quest(S, {q:'Les mêmes 3 pizzas, mais une autre histoire. On les partage entre 2 personnes. Chacune reçoit…', opts:['1 et demi', '6', '2'], apres:() => { S.svg.textContent = ''; c17_deux(S, 'un'); cadre(S, 0, 110); },
      oui:'Orange pour l’une, violet pour l’autre : 1 pizza et demie chacune. C’est 3 ÷ 2.', non:r => r === 'x1' ? '6 chacune ? Il n’y en a que 3. On partage : 1 et demie. C’est 3 ÷ 2.' : 'Il faudrait 4 pizzas. Il y en a 3 : on coupe la dernière. 1 et demie chacune. C’est 3 ÷ 2.'});
    S.svg.textContent = ''; c17_deux(S, 'deux');
    await quest(S, {q:`En haut : 3 ÷ 2. En bas : ${c17_nw(`3 ÷ ${frp(1, 2, '.')}`)} Lequel donne plus que 3 ?`, opts:[{h:'3 ÷ 2', v:'x1'}, {h:`3 ÷ ${fr(1, 2)}`, v:'b'}], fixe:true, oui:'Les parts sont petites : une demi-pizza. Alors il y en a beaucoup : 6. Diviser peut donner plus !', non:() => `3 ÷ 2 donne 1 et demi : moins que 3. L’autre donne 6. Les parts sont petites, alors il y en a beaucoup.`});
    for(const [q, bon, dit, faux] of [[`5 litres de jus. Des verres d’un demi-litre. Combien de verres ?`, 'x', `On fait des parts d’un demi : ${c17_nw(`5 ÷ ${frp(1, 2, '.')}`)} 2 verres par litre : 10 verres.`, 'Personne ne partage en 2 ici. '], ['5 litres de jus, pour 2 familles. Combien de litres chacune ?', 'n', 'On partage entre 2 : 5 ÷ 2. Orange pour l’une, violet pour l’autre : 2 litres et demi.', 'On ne fait pas des parts d’un demi. ']]){ c17_neuf(S); cadre(S, 0, 112); const L = c17_litres(S);
      await quest(S, {q, opts:[{h:`5 ÷ ${fr(1, 2)}`, v:'x'}, {h:'5 ÷ 2', v:'n'}], bon, fixe:true, apres:() => bon === 'x' ? L.demis() : L.familles(), oui:dit, non:() => faux + dit}); } }, undefined, 'moitie'),

  /* 2. Le geste : il coupe. Puis c'est lui qui dit combien il y en a. */
  sc([p('n', 'Tablettes', 1, 3, 2), p('b', 'Des morceaux de', 2, 6, 4, {aff:x => '1/' + x})], async (S, v) => { const {n, b} = v; c17_seul(S); cadre(S, 34, 134); const R = c17_rang(S, {U:n});
    await c17_couper(S, R, b, `Combien de ${PL(b)} dans ${plu(n, 'tablette')} ? Coupe d’abord en ${PL(b)}, avec +.`); S.vif('');
    await quest(S, {q:`Compte. Il y a combien de ${PL(b)} en tout ?`, opts:trois(String(n*b), String(b), String(n + b), String(n*b + b)), apres:() => { R.numerote(); R.paq(n*b, 1); }, oui:`${b} ${PL(b)} dans chaque tablette. ${n > 1 ? 'On compte : ' + c17_table(b, n) + '. ' : ''}Donc ${n} × ${b} = ${n*b}.`, non:r => r === 'x1' ? `${b}, c’est dans une seule tablette. Compte-les toutes : ${c17_table(b, n)}.` : `Compte chaque part : ${c17_table(b, n)}. Il y en a ${n*b}.`});
    c17_gros(S, c17_eg(`${n} ÷ ${fr(1, b)}`, n*b)); await c17_dit(S, `Un ${PART[b]} rentre ${n*b} fois dans ${n}.`, `On lit : ${n} divisé par un ${PART[b]}, ça fait ${n*b}.`); }),

  /* 3. Diviser par un quart, c'est multiplier par 4. Le dessin reste ; et 2 ÷ 4 est dessiné dessous. */
  sc([], async S => { c17_seul(S); cadre(S, 34, 150); let R, T = 0; const c = S.compteur({min:1, max:5, val:1, mot:'tablettes', on:v => { T = v; if(R) S.svg.textContent = ''; R = c17_rang(S, {U:5, n:4, h:50, reste:() => 4*v, plein:true, noms:Array.from({length:5}, (_, u) => u < v ? 4*(u + 1) : '')}); S.vif(`${plu(v, 'tablette')} : ${4*v} quarts`); }});
    await c17_geste(S, {ok:() => T === 5, gagne(){ c.set(5); }, rate(){ c.set(4); }, hasard(){ c.set(1 + Math.floor(Math.random()*5)); }, fige(){ c.bloque(true); }}, {but:'Une tablette : 4 quarts. Ajoute des tablettes, jusqu’à 5. Lis le compte des quarts dessous.', nomme:() => `Là : ${plu(T, 'tablette')}. Va jusqu’à 5.`, indice:'Appuie sur + jusqu’à 5 tablettes.', montre:'4, 8, 12, 16, 20 quarts.'});
    S.vif('');
    await quest(S, {q:'Tu connais le nombre de tablettes. Pour trouver le nombre de quarts, tu fais…', opts:['× 4', '+ 4', '÷ 4'], oui:'Chaque tablette donne 4 quarts. 5 tablettes : 5 × 4 = 20.', non:r => r === 'x1' ? '5 + 4 = 9. Mais tu lis 20. Chaque tablette donne 4 quarts : c’est 5 × 4.' : '÷ 4 donnerait moins que 5. Mais tu lis 20. Chaque tablette donne 4 quarts : c’est 5 × 4.'});
    S.svg.textContent = ''; cadre(S, 0, 100); const Q = c17_rang(S, {U:2, n:4, y:26, h:50}); Q.numerote(); Q.paq(8, 1);
    await quest(S, {q:`2 tablettes : 8 quarts. Alors, diviser par ${frp(1, 4, ',')} c’est comme…`, opts:['Multiplier par 4', 'Diviser par 4', 'Enlever 4'],
      apres:(ok, r) => { cadre(S, 0, r === 'x2' ? 112 : 218); S.svg.append(tx(170, 100, '2 × 4 = 8 quarts', 'etiq fh', 17)); if(r === 'x2') return; S.svg.append(s('line', {x1:8, y1:114, x2:332, y2:114, class:'c17sep'})); const F = [12, 174].map(x => { const B = barre({x, y:126, w:154, h:36, n:2}); S.svg.append(B.g); return B; }); [0, 1, 2, 3].forEach(i => { const q = F[i >> 1].parts[i % 2]; prendre(q); q.classList.toggle('c17vi', i % 2 === 1); S.svg.append(ami(q.cx, 180, COL[i], .7).hum('content').g); }); S.svg.append(tx(170, 212, '2 ÷ 4 : un demi pour chaque ami', 'etiq', 16)); },
      oui:`2 ÷ ${fr(1, 4)} = 8, et 2 × 4 = 8. Pareil. En bas, 2 ÷ 4, c’est autre chose : un partage entre 4.`, non:r => r === 'x1' ? `En bas, 2 ÷ 4 : un demi pour chaque ami. En haut, on compte les quarts : 8. C’est 2 × 4.` : `On n’enlève rien : on compte les quarts. Il y en a 8. C’est 2 × 4.`}); }),

  /* Le mot « inverse » : combien il en faut pour refaire 1. Et 4 = 4/1. */
  sc([], async S => { c17_seul(S); cadre(S, 34, 134); let R = c17_rang(S, {U:1, n:3}); R.numerote(); R.paq(1, 1); const c = S.compteur({min:0, max:3, val:1, mot:'parts', on:v => R.paq(v, 1)});
    await c17_geste(S, {ok:() => R.k === 3, gagne(){ c.set(3); }, rate(){ c.set(2); }, hasard(){ c.set(Math.floor(Math.random()*4)); }, fige(){ c.bloque(true); }}, {but:`Une part : ${frp(1, 3, '.')} Ajoute des tiers, jusqu’à avoir 1 tablette entière.`, nomme:() => `Là : ${R.k} tiers. La tablette n’est pas entière.`, indice:'Continue jusqu’au bout de la tablette.', montre:'3 tiers : 1 tablette entière.'});
    S.svg.textContent = ''; R = c17_rang(S, {U:1, n:4}); R.numerote(); R.paq(1, 1);
    await quest(S, {q:'Il faut 3 tiers pour faire 1. Et des quarts, il en faut combien ?', opts:['4', '3', '1'], apres:async () => { for(let k = 2; k <= 4; k++){ await S.wait(400); R.paq(k, 1); } }, oui:`4 quarts font 1 tablette entière. ${c17_eg(`4 × ${fr(1, 4)}`, '1')}`, non:() => `Coupé en 4 : il faut les 4 parts. ${c17_eg(`4 × ${fr(1, 4)}`, '1')}`});
    c17_gros(S, c17_eg(`4 × ${fr(1, 4)}`, '1')); await c17_dit(S, `4 et ${fr(1, 4)}, multipliés, ça fait 1. On dit : 4 est l’inverse de ${frp(1, 4, '.')}`, `L’inverse dit combien de fois le morceau rentre dans 1. Un quart rentre 4 fois dans 1.`);
    S.vif(''); S.svg.textContent = ''; cadre(S, 34, 134); c17_rang(S, {U:4, n:1, plein:true});
    await quest(S, {q:'4 s’écrit aussi en fraction. Chaque tablette a 1 seule part. 4 parts comme ça, c’est…', opts:[fr(4, 1), fr(1, 4), fr(4, 4)], oui:`En bas : 1 part par tablette. En haut : 4 parts prises. ${c17_eg('4', frp(4, 1, '.'))}`, non:r => r === 'x1' ? `${fr(1, 4)}, c’est un petit morceau. Ici, 1 part par tablette : 1 en bas. 4 parts : 4 en haut.` : `${fr(4, 4)}, c’est une seule tablette. Ici, 1 part par tablette : 1 en bas. 4 parts : 4 en haut.`});
    c17_neuf(S); cadre(S, 0, 118); S.svg.append(fsvg(90, 54, 1, 4, 44), s('path', {d:'M136,56 H200 M188,46 L200,56 L188,66', class:'c17verre'}), fsvg(246, 54, 4, 1, 44));
    await c17_dit(S, `${fr(1, 4)} et ${frp(4, 1, '.')} Le haut et le bas ont changé de place.`, 'On dit : la fraction est retournée. Tu vas voir pourquoi bientôt.');
    c17_neuf(S); cadre(S, 34, 134); R = c17_rang(S, {U:1, n:5}); R.numerote(); R.paq(1, 1);
    await quest(S, {q:`L’inverse de ${frp(1, 5, ',')} c’est…`, opts:['5', fr(4, 5), fr(5, 5)], apres:() => R.paq(5, 1), oui:'Un cinquième rentre 5 fois dans 1. Son inverse : 5.', non:r => r === 'x1' ? `${fr(4, 5)}, c’est ce qui manque pour faire 1. L’inverse dit combien de fois ça rentre dans 1 : 5 fois.` : `${fr(5, 5)}, c’est 1 tablette. L’inverse dit combien de fois ${fr(1, 5)} rentre dans 1 : 5 fois.`}); }, undefined, 'inverse'),

  /* Des morceaux de 2 tiers : il coupe, puis il regroupe 2 par 2. C'est la clé de tout le reste. */
  sc([], async S => { c17_seul(S); cadre(S, 18, 128); const R = c17_rang(S, {U:2});
    await c17_couper(S, R, 3, `2 tablettes. On veut des morceaux de ${frp(2, 3, '.')} Coupe d’abord en tiers.`);
    await c17_ranger(S, R, 2, 3, 'Un morceau, c’est 2 tiers. Fais des morceaux avec +, jusqu’à la dernière part.'); S.vif('');
    await quest(S, {q:`Combien de morceaux de ${fr(2, 3)} dans 2 tablettes ?`, opts:['3', '6', '2'], oui:'6 tiers, pris 2 par 2 : 2, 4, 6. Ça fait 3 morceaux.', non:r => r === 'x1' ? '6, ce sont les tiers. Un morceau prend 2 tiers. Compte les cadres noirs : 3.' : '2, c’est le nombre de tablettes. Compte les cadres noirs : 3 morceaux.'});
    c17_gros(S, c17_eg(`2 ÷ ${fr(2, 3)}`, '3')); await c17_dit(S, 'Tu as fait deux gestes.', 'Couper chaque tablette en 3 : c’est × 3. Prendre les parts 2 par 2 : c’est ÷ 2.');
    await quest(S, {q:'Le ÷ 2 vient d’où ?', opts:['Chaque morceau prend 2 tiers', 'Il y a 2 tablettes', 'On coupe toujours en 2'], oui:`Le haut de ${frp(2, 3, ',')} c’est 2 : un morceau prend 2 parts.`, non:r => r === 'x1' ? `Avec 4 tablettes, on ferait encore ÷ 2. Un morceau prend 2 tiers : c’est le haut de ${frp(2, 3, '.')}` : `Non, pas toujours. Le 2 vient du haut de ${fr(2, 3)} : un morceau prend 2 parts.`}); }, undefined, 'deuxtiers'),

  /* 4. L'inverse de 2/3 : combien de fois 2/3 rentre dans UNE tablette ? Une fois et demie. */
  sc([], async S => { c17_seul(S); cadre(S, 18, 128); let R = c17_rang(S, {U:1, n:3, large:4/3}); R.numerote(); R.paq(0, 2); const c = S.compteur({min:0, max:1, val:0, mot:'morceau entier', on:v => R.paq(v, 2)});
    await c17_geste(S, {ok:() => R.k === 1, gagne(){ c.set(1); }, rate(){ c.set(0); }, hasard(){ c.set(1); }, fige(){ c.bloque(true); }}, {but:`Maintenant, 1 seule tablette. Fais des morceaux entiers de ${frp(2, 3, '.')}`, nomme:() => 'Tu n’as encore fait aucun morceau. Prends 2 tiers.', indice:'Appuie sur + : un morceau prend 2 tiers.', montre:'Un morceau : les tiers 1 et 2.'});
    await quest(S, {q:'Il reste 1 tiers. Un morceau entier, c’est 2 tiers. Ce reste, c’est…', opts:['la moitié d’un morceau', 'un morceau entier', 'un tiers de morceau'], apres:() => { R.paq(2, 2); }, oui:'Il en faut 2, on en a 1 : la moitié. Le tiers en pointillés n’existe pas.', non:r => r === 'x1' ? 'Il manque un tiers : la case en pointillés. On en a 1 sur 2 : la moitié d’un morceau.' : 'C’est un tiers de la tablette. Mais un morceau, c’est 2 tiers. On en a 1 sur 2 : la moitié d’un morceau.'});
    await quest(S, {q:`${fr(2, 3)} rentre 1 fois et demie dans 1 tablette. 1 et demi, en fraction, c’est…`, opts:[fr(3, 2), fr(1, 2), fr(1, 3)], oui:`1 entier, c’est 2 demis. Et encore 1 demi : 3 demis. ${c17_eg('1 et demi', frp(3, 2, '.'))}`, non:r => r === 'x1' ? `${fr(1, 2)}, c’est seulement le demi. Il y a aussi le 1 : 2 demis. En tout, 3 demis : ${frp(3, 2, '.')}` : `Des demis, donc 2 en bas. 1 entier : 2 demis. Et encore 1 : 3 demis. Donc ${frp(3, 2, '.')}`});
    await quest(S, {q:'Le trait de la fraction veut dire « divisé par ». 3 parts, prises 2 par 2 : 3 ÷ 2. Ça s’écrit…', opts:[fr(3, 2), fr(2, 3)], oui:`3 parts : 3 en haut. Prises 2 par 2 : 2 en bas. ${c17_eg('3 ÷ 2', frp(3, 2, '.'))}`, non:() => `${fr(2, 3)}, c’est 2 ÷ 3. Ici : 3 parts en haut, paquets de 2 en bas. ${c17_eg('3 ÷ 2', frp(3, 2, '.'))}`});
    c17_gros(S, `${fr(2, 3)} → ${fr(3, 2)}`); await c17_dit(S, `L’inverse de ${frp(2, 3, ',')} c’est ${frp(3, 2, '.')} La fraction est retournée.`, 'Pourquoi ? On coupe en 3 : c’est × 3, en haut. On prend 2 par 2 : c’est ÷ 2, en bas.');
    S.vif(''); $('vif').className = ''; S.svg.textContent = ''; cadre(S, 0, 118); c17_calcul(S, [[2, 3], '× ? = 1'], 56);
    await quest(S, {q:`Quel nombre, multiplié par ${frp(2, 3, ',')} donne 1 ?`, opts:[fr(3, 2), fr(1, 3), fr(2, 3)], apres:() => { S.svg.textContent = ''; c17_calcul(S, [[2, 3], '×', [3, 2], '=', [6, 6], '= 1'], 56); }, oui:'C’est son inverse. Comme pour 4 fois un quart. Un nombre fois son inverse, ça fait toujours 1.', non:r => (r === 'x1' ? `${fr(1, 3)}, c’est ce qu’on ajoute pour faire 1. Ici, on multiplie.` : `${c17_eg(`${fr(2, 3)} × ${fr(2, 3)}`, frp(4, 9, '.'))} Ce n’est pas 1.`) + ` C’est son inverse : ${frp(3, 2, '.')} Un nombre fois son inverse, ça fait toujours 1.`});
    cadre(S, 18, 128);
    S.svg.textContent = ''; R = c17_rang(S, {U:1, n:4, large:3/2}); R.numerote(); R.paq(0, 3);
    await quest(S, {q:`À toi. L’inverse de ${frp(3, 4, ',')} c’est…`, opts:[fr(4, 3), fr(1, 4), fr(3, 1)], apres:() => R.paq(2, 3), oui:'On coupe en 4 : 4 en haut. On prend 3 par 3 : 3 en bas. Dans 1 tablette : 1 morceau, et encore un tiers de morceau.', non:r => r === 'x1' ? `${fr(1, 4)}, c’est ce qui manque pour faire 1. L’inverse : on coupe en 4, on prend 3 par 3. Donc ${frp(4, 3, '.')}` : `Les deux nombres changent de place : 4 en haut, 3 en bas. On coupe en 4, on prend 3 par 3. Donc ${frp(4, 3, '.')}`}); }),

  /* 5. Une fraction divisée par une fraction. Il recoupe lui-même ; puis le calcul, étape par étape. */
  sc([], async S => { c17_seul(S); cadre(S, 34, 134); $('vif').className = ''; const R = c17_rang(S, {U:1, n:4, reste:n => 3*n/4, plein:true}); R.traits(4); let k = 1; const c = S.compteur({min:1, max:4, val:1, mot:'morceaux par quart', on:v => { k = v; R.coupe(4*v); S.vif(`Coupé en ${4*v}`); }});
    await c17_geste(S, {ok:() => k === 2, gagne(){ c.set(2); }, rate(){ c.set(3); }, hasard(){ c.set(1 + Math.floor(Math.random()*4)); }, fige(){ c.bloque(true); }}, {but:`Tu as ${fr(3, 4)} de tablette. On veut des morceaux de ${frp(1, 8, '.')} Recoupe chaque quart, pour avoir des huitièmes.`, nomme:() => `Là, la tablette entière est coupée en ${4*k}. Il faut 8 parts.`, indice:'Il y a 4 quarts. Pour avoir 8 parts, chaque quart se coupe en 2.', montre:'Chaque quart en 2 : 8 parts dans la tablette entière.'}); S.vif('');
    await quest(S, {q:'Compte les parts orange. Combien de morceaux ?', opts:['6', '8', '3'], apres:() => R.numerote(), oui:`Chaque quart : 2 huitièmes. 3 quarts : 2, 4, 6. ${c17_eg(`${fr(3, 4)} ÷ ${fr(1, 8)}`, '6.')}`, non:r => r === 'x1' ? 'Il y aurait 8 morceaux dans la tablette entière. Mais tu n’as que 3 quarts : 2, 4, 6.' : '3, ce sont les quarts. Chaque quart donne 2 morceaux : 2, 4, 6.'});
    await quest(S, {q:'Et dans 1 tablette entière, il y aurait combien de huitièmes ?', opts:['8', '6', '4'], apres:() => { for(let i = 6; i < 8; i++) S.svg.append(tx(R.P[i].cx, R.y + R.h/2 + 6, i + 1, 'etiq doux', 18)); }, oui:`8. Toi, tu as ${fr(3, 4)} de la tablette. Donc ${fr(3, 4)} de 8 morceaux : c’est ${c17_nw(`${fr(3, 4)} × 8.`)}`, non:r => (r === 'x1' ? '6, c’est ce que tu as. ' : '4, ce sont les quarts. ') + `La tablette entière en a 8. Toi, tu as ${fr(3, 4)} de ces 8 morceaux : c’est ${c17_nw(`${fr(3, 4)} × 8.`)}`});
    c17_neuf(S); cadre(S, 0, 170); c17_calcul(S, [[3, 4], '× 8'], 50); c17_aideListe(S, 8, 3, 112);
    await quest(S, {q:`Diviser par ${frp(1, 8, ',')} c’est multiplier par 8. ${c17_nw(`${fr(3, 4)} × 8,`)} ça fait… La liste t’aide.`, opts:[fr(24, 4), fr(24, 32), '24'], oui:'On compte de 8 en 8 : 8, 16, 24 quarts. Le bas ne change pas : ce sont toujours des quarts.', non:r => r === 'x1' ? `On ne multiplie pas le bas : les parts restent des quarts. 3 × 8, c’est 8, 16, 24. Donc ${frp(24, 4, '.')}` : `24, oui, mais 24 quoi ? 24 quarts, pas 24 morceaux. ${frp(24, 4, '.')}`});
    c17_neuf(S); cadre(S, 0, 170); S.svg.append(fsvg(170, 38, 24, 4, 32)); await c17_liste(S, 24, 4, 100, '24 quarts, combien d’entiers ? Avance de 4 en 4, jusqu’à 24.');
    c17_gros(S, c17_eg(`${fr(3, 4)} ÷ ${fr(1, 8)}`, fr(24, 4), '6')); await c17_dit(S, '4 rentre 6 fois dans 24. Donc 6.', 'Le dessin disait 6. Le calcul dit 6. Pareil.'); }),

  /* 6. La règle, trouvée sur le dessin : couper en 5 (× 5), prendre 2 par 2 (÷ 2). */
  sc([], async S => { c17_seul(S); cadre(S, 18, 128); let R = c17_rang(S, {U:2});
    await c17_couper(S, R, 5, `2 tablettes. Des morceaux de ${frp(2, 5, '.')} Coupe d’abord chaque tablette en cinquièmes.`);
    await c17_ranger(S, R, 2, 5, 'Un morceau prend 2 cinquièmes. Fais tous les morceaux.'); S.vif('');
    await quest(S, {q:'Qu’as-tu fait, dans l’ordre ?', opts:[{h:'× 5, puis ÷ 2', v:'b'}, {h:'× 2, puis ÷ 5', v:'x1'}, {h:'× 5, et c’est tout', v:'x2'}], oui:'Couper en 5 : 2 × 5 = 10 parts. Prendre 2 par 2 : 10 ÷ 2 = 5 morceaux.', non:r => r === 'x1' ? 'C’est le contraire. Tu as coupé en 5 : × 5. Puis tu as pris les parts 2 par 2 : ÷ 2.' : '× 5 donne 10 cinquièmes. Mais un morceau en prend 2. Il faut encore ÷ 2 : 5 morceaux.'});
    await quest(S, {q:'Tu as 10 parts, prises 2 par 2 : 10 ÷ 2. Avec le trait « divisé par », ça s’écrit…', opts:[fr(10, 2), fr(2, 10)], oui:`10 parts en haut. Paquets de 2 : 2 en bas. ${c17_eg(fr(10, 2), '5')} morceaux.`, non:() => `${fr(2, 10)}, c’est 2 ÷ 10. Ici, 10 parts en haut, et paquets de 2 en bas. ${c17_eg(fr(10, 2), '5')} morceaux.`});
    c17_gros(S, c17_eg(`2 × ?`, fr(10, 2)));
    await quest(S, {q:`Tu avais 2 tablettes. <span class="nw">2 × quelle fraction</span> donne ${fr(10, 2)} ?`, opts:[fr(5, 2), fr(2, 5), fr(10, 5)], apres:() => c17_gros(S, c17_eg(`2 × ${fr(5, 2)}`, fr(10, 2), '5')), oui:`2 × 5 = 10, en haut. Le bas reste 2. Et ${frp(5, 2, ',')} c’est ${fr(2, 5)} retourné : son inverse.`, non:r => (r === 'x1' ? `${c17_eg(`2 × ${fr(2, 5)}`, frp(4, 5, '.'))} Trop petit. ` : `En bas, il faut 2, pas 5. `) + `2 × 5 = 10 en haut, 2 en bas : ${frp(5, 2, ',')} l’inverse de ${frp(2, 5, '.')}`});
    c17_gros(S, c17_eg(`2 ÷ ${fr(2, 5)}`, `2 × ${fr(5, 2)}`, '5')); await c17_dit(S, 'Voilà la règle : diviser par une fraction, c’est multiplier par son inverse.', 'Le bas coupe : il multiplie. Le haut fait les paquets : il divise.');
    c17_neuf(S); cadre(S, 18, 128); R = c17_rang(S, {U:1, n:5, reste:() => 4, plein:true});
    await quest(S, {q:`Tu as ${fr(4, 5)} de tablette. Combien de morceaux de ${fr(2, 5)} ?`, opts:['2', '4', '10'], apres:async () => { R.numerote(); for(let k = 1; k <= 2; k++){ await S.wait(450); R.paq(k, 2); } }, oui:`4 cinquièmes, pris 2 par 2 : 2 morceaux. Et la règle : ${c17_eg(`${fr(4, 5)} × ${fr(5, 2)}`, fr(20, 10), '2.')} Pareil.`, non:r => r === 'x1' ? `4, ce sont les cinquièmes. Un morceau en prend 2 : ça fait 2 morceaux.` : '10, ce serait beaucoup de morceaux. Regarde : 4 cinquièmes, pris 2 par 2. 2 morceaux.'}); }),

  /* La règle, faite par lui du début à la fin. Le dessin vérifie après. */
  sc([], S => tours(S, [[3, 3, 4, 4], [6, 3, 4, 8]], async ([N, a, b, r]) => { c17_seul(S); cadre(S, 0, 118); c17_calcul(S, [N + ' ÷', [a, b]], 56); const T = N*b, deux = N === 6;
    /* le faux truc « la réponse, c'est le nombre du bas » : il marchait jusqu'ici, il rate là */
    if(deux) await quest(S, {q:`Avant : ${c17_eg(`3 ÷ ${fr(3, 4)}`, '4.')} Et avec 6 tablettes ? Combien de morceaux ?`, opts:['Plus que 4', 'Encore 4'], fixe:true, oui:'Plus de tablettes, donc plus de morceaux. La réponse n’est pas toujours le nombre du bas. On calcule.', non:() => 'Plus de tablettes, donc plus de morceaux. La réponse n’est pas toujours le nombre du bas.'});
    await quest(S, {q:`Combien de morceaux de ${fr(a, b)} dans ${N} ? Sans dessin d’abord. On écrit…`, opts:[`${N} × ${fr(b, a)}`, `${N} × ${fr(a, b)}`, `${N} ÷ ${fr(b, a)}`], apres:() => { S.svg.textContent = ''; c17_calcul(S, [N + ' ×', [b, a]], 56); }, oui:`On garde ${N}. On multiplie par l’inverse de ${frp(a, b, '.')}`, non:r => r === 'x1' ? `Tu as oublié de retourner ${frp(a, b, '.')} Couper en ${b} : ${b} en haut. Paquets de ${a} : ${a} en bas.` : `Tu as retourné la fraction : bien. Mais alors, ÷ devient ×. On écrit ${c17_nw(`${N} × ${frp(b, a, '.')}`)}`});
    S.svg.textContent = ''; cadre(S, 0, 170); c17_calcul(S, [N + ' ×', [b, a]], 50); c17_aideListe(S, b, N, 112);
    await quest(S, {q:`${N} × ${frp(b, a, ',')} ça fait… La liste t’aide.`, opts:[fr(T, a), fr(T, N*a), fr(N + b, a)], apres:() => { S.svg.textContent = ''; cadre(S, 0, 118); c17_calcul(S, [N + ' ×', [b, a], '=', [T, a]], 56); }, oui:`${N} × ${b}, c’est ${c17_table(b, N)}. Le bas ne change pas.`, non:r => r === 'x1' ? `Le bas ne change pas. Seul le haut est multiplié : ${c17_table(b, N)}. Donc ${frp(T, a, '.')}` : `C’est ×, pas +. ${N} × ${b}, c’est ${c17_table(b, N)}. Donc ${frp(T, a, '.')}`});
    S.svg.textContent = ''; cadre(S, 0, 170); S.svg.append(fsvg(170, 38, T, a, 32)); await c17_liste(S, T, a, 100, `${frp(T, a, ',')} c’est ${T} ÷ ${a}. Combien de fois ${a} dans ${T} ?`);
    S.svg.textContent = ''; cadre(S, 18, 128); const R = c17_rang(S, {U:N, n:b}); R.numerote(); for(let k = 1; k <= r; k++){ await S.wait(450); R.paq(k, a); }
    c17_gros(S, `${c17_eg(`${N} ÷ ${fr(a, b)}`, `${N} × ${fr(b, a)}`)} ${c17_nw(`= ${T} ÷ ${a} = ${r}`)}`); await c17_dit(S, `Le dessin vérifie : ${r} morceaux.`, `${T} ${PL(b)}, pris ${a} par ${a} : c’est ${T} ÷ ${a}. ` + (deux ? `Le bas est ${b}, mais la réponse est ${r}. Le bas dit seulement comment couper.` : 'Le calcul et le dessin sont d’accord.')); }), undefined, 'regle'),

  /* 7. Avec des virgules. Il parie, il coupe le ruban ; puis 5 ÷ 0,1 contre 5 ÷ 10. */
  sc([], async S => { c17_seul(S); cadre(S, 20, 134); let R = c17_ruban(S, 3, 2, 28); const O = [{h:'Plus que 3', v:'b'}, {h:'Juste 3', v:'x1'}, {h:'Moins que 3', v:'x2'}];
    const P = await c17_pari(S, 'Un ruban de 3 mètres. Tu coupes des morceaux de 0,5 mètre. Tu auras plus que 3 morceaux, ou moins ? Parie !', O, true); let k = 0; const c = S.compteur({min:0, max:6, val:0, mot:'morceaux', on:v => { k = v; R.set(v); S.vif(v ? `${plu(v, 'morceau').replace(/morceaus$/, 'morceaux')} : ${String(v/2).replace('.', ',')} m` : 'Rien n’est coupé'); }});
    await c17_geste(S, {ok:() => k === 6, gagne(){ c.set(6); }, rate(){ c.set(5); }, hasard(){ c.set(Math.floor(Math.random()*7)); }, fige(){ c.bloque(true); }}, {but:`Ton pari : ${P.h.toLowerCase()}. Vérifie : coupe un morceau de 0,5 m à chaque +, jusqu’au bout.`, nomme:() => `Là, tu as coupé ${String(k/2).replace('.', ',')} m. Le ruban fait 3 m.`, indice:'0,5 ; puis 1 ; puis 1,5. Continue jusqu’à 3 m.', montre:'2 morceaux par mètre : 2, 4, 6.'}); S.vif('');
    S.ask('6 morceaux. C’est plus que 3.'); c17_verdict(S, P, 'C’est plus que 3.', 'Un morceau est plus petit que 1 mètre. Dans chaque mètre, il y en a 2.'); await S.suite(); c17_net();
    await quest(S, {q:'0,5, c’est aussi…', opts:[fr(1, 2), fr(1, 5), fr(5, 100)], oui:`Un demi. Donc 3 ÷ 0,5, c’est 3 ÷ ${frp(1, 2, ',')} comme les 3 pizzas : 6. Pas de nouvelle règle.`, non:() => `0,5, c’est 5 dixièmes : la moitié, ${frp(1, 2, '.')} Donc 3 ÷ 0,5, c’est comme les 3 pizzas : 6.`});
    c17_neuf(S); cadre(S, 24, 130); const D = c17_dixiemes(S, 5, 86); let u = 0; const e = S.compteur({min:0, max:5, val:0, mot:'unités', on:v => { u = v; D.set(v); }});
    await c17_geste(S, {ok:() => u === 5, gagne(){ e.set(5); }, rate(){ e.set(4); }, hasard(){ e.set(Math.floor(Math.random()*6)); }, fige(){ e.bloque(true); }}, {but:'Maintenant, des morceaux tout petits : 0,1. Coupe chaque unité, jusqu’à 5. Lis le compte.', nomme:() => `Tu as coupé ${plu(u, 'unité')} : ${10*u} dixièmes. Va jusqu’à 5.`, indice:'10 dixièmes par unité : 10, 20, 30…', montre:'10, 20, 30, 40, 50 dixièmes.'});
    await quest(S, {q:'5 ÷ 0,1 =', opts:['50', '0,5', '5,1'], oui:'Un dixième rentre 10 fois dans chaque unité. 5 × 10 = 50.', non:r => r === 'x1' ? '0,5, c’est 5 ÷ 10 : partager en 10. Ici, on compte des dixièmes : il y en a 50.' : '5,1, c’est 5 + 0,1. Ici, on compte des dixièmes : 10 par unité, donc 50.'});
    c17_neuf(S); cadre(S, 0, 136); S.svg.append(tx(170, 44, '5 ÷ 10 = 0,5', 'etiq', 30), tx(170, 68, 'partager en 10 : c’est petit', 'etiq doux', 16), s('line', {x1:40, y1:82, x2:300, y2:82, class:'c17sep'}), tx(170, 110, '5 ÷ 0,1 = 50', 'etiq fh', 30), tx(170, 132, 'compter des dixièmes : beaucoup', 'etiq doux', 16)); cadre(S, 10, 142);
    await c17_dit(S, 'Deux calculs qui se ressemblent. Ne les mélange pas.', 'Diviser par 10 : les chiffres glissent vers la droite. Diviser par 0,1, c’est multiplier par 10 : ils glissent vers la gauche.'); }),

  /* Plus grand, pareil, plus petit ? On regarde la taille du morceau, à côté de 1. */
  sc([], async S => { const O = [{h:'Plus que 4', v:'plus'}, {h:'Juste 4', v:'juste'}, {h:'Moins que 4', v:'moins'}], N = {plus:'Plus que 4', juste:'Juste 4', moins:'Moins que 4'};
    for(const [t, bon, n, q, dit] of [['2', 'moins', 1, 2, 'Un morceau prend 2 tablettes : il n’y en a que 2. 4 ÷ 2 = 2.'], ['1', 'juste', 1, 1, 'Un morceau prend 1 tablette : il y en a 4. 4 ÷ 1 = 4. Rien ne change.'], [fr(1, 3), 'plus', 3, 1, `Un morceau est plus petit qu’une tablette : 3 par tablette. 4 ÷ ${fr(1, 3)} = 12.`]]){ c17_neuf(S); cadre(S, 18, 128); const R = c17_rang(S, {U:4, n:1});
      await quest(S, {q:`4 tablettes. Sans calculer : 4 ÷ ${t}, ça donne…`, opts:O, bon, fixe:true, apres:() => { R.coupe(n); if(n > 1) R.numerote(); R.paq(4*n/q, q); }, oui:dit, non:() => dit}); }
    c17_neuf(S); cadre(S, 0, 146); [['÷ 2', 'plus grand que 1', 'moins'], ['÷ 1', 'juste 1', 'pareil'], ['÷ 0,5', 'plus petit que 1', 'plus']].forEach(([a, b, c], i) => S.svg.append(tx(16, 34 + i*46, a, 'etiq g', 21), tx(84, 33 + i*46, b, 'etiq doux g', 15), tx(300, 34 + i*46, c, 'etiq fh', 19)));
    await c17_dit(S, 'Regarde la taille du morceau, à côté de 1.', 'Un gros morceau rentre peu de fois. Un petit morceau rentre beaucoup de fois.');
    c17_neuf(S); cadre(S, 0, 110); c17_calcul(S, ['6 ÷ 0,9'], 54);
    await quest(S, {q:'Même sans savoir calculer : 6 ÷ 0,9, ça donne…', opts:[{h:'Plus que 6', v:'b'}, {h:'Moins que 6', v:'x'}], fixe:true, oui:'0,9 est un peu plus petit que 1. Donc un peu plus que 6.', non:() => 'Diviser ne rend pas toujours plus petit. 0,9 est plus petit que 1 : il rentre plus de 6 fois.'}); }, undefined, 'sens'),

  /* 8. Dans sa vie : il vide une bouteille verre par verre. Puis les sachets : la règle d'abord, le dessin vérifie. */
  sc([], async S => { c17_seul(S); let B = c17_bout(S, 6, 4), k = 0; B.set(0);
    const P = await c17_pari(S, 'Une bouteille de 1,5 L. Des verres de 0,25 L : un quart de litre. Combien de verres pleins ? Parie !', [{h:'4 verres', v:'x1'}, {h:'6 verres', v:'b'}, {h:'3 verres', v:'x2'}], true); const c = S.compteur({min:0, max:6, val:0, mot:'verres', on:v => { k = v; B.set(v); }});
    await c17_geste(S, {ok:() => k === 6, gagne(){ c.set(6); }, rate(){ c.set(4); }, hasard(){ c.set(Math.floor(Math.random()*7)); }, fige(){ c.bloque(true); }}, {but:`Ton pari : ${P.h}. Vérifie : verse les verres avec +, jusqu’à vider la bouteille.`, nomme:() => k === 4 ? 'Là : 4 verres. Tu as versé 1 litre. Il reste un demi-litre.' : `Là : ${plu(k, 'verre')}. Il reste du jus dans la bouteille.`, indice:'Continue jusqu’à ce que la bouteille soit vide.', montre:'4 verres pour 1 litre, et 2 pour le demi-litre.'});
    S.ask('6 verres.'); c17_verdict(S, P, 'C’est 6 verres.', '1 litre : 4 verres. Le demi-litre : 2 verres. 4 + 2 = 6.' + (P.v === 'x1' ? ' Tu avais compté seulement le litre.' : '')); await S.suite(); c17_net();
    c17_neuf(S); const B3_ = c17_bout(S, 3, 2); B3_.set(0); S.svg.append(tx(246, 100, '1,5 L = ?', 'etiq', 26));
    await quest(S, {q:'Avec la règle : 1,5 ÷ 0,25. Il y a un trait tous les demi-litres. 1,5 litre, c’est…', opts:['3 demis', '2 demis', '5 demis'], apres:async () => { S.svg.lastChild.remove(); for(let i = 0; i < 3; i++){ await S.wait(350); S.svg.append(tx(71, 168 - i*56, i + 1, 'numero', 24)); } S.svg.append(pExpr(['1,5 =', [3, 2]], 246, 94, 34, 140)); }, oui:`2 demis pour 1 litre, et encore 1 demi. ${c17_eg('1,5', frp(3, 2, '.'))}`, non:r => (r === 'x1' ? '2 demis, c’est 1 litre. Il y a encore 1 demi. ' : 'Compte sur la bouteille : 3 demis. ') + c17_eg('1,5', frp(3, 2, '.'))});
    c17_neuf(S); cadre(S, 0, 118); c17_calcul(S, [[3, 2], '÷', [1, 4]], 56);
    await quest(S, {q:`0,25, c’est un quart. Diviser par ${frp(1, 4, ',')} c’est…`, opts:['Multiplier par 4', 'Diviser par 4'], apres:() => { S.svg.textContent = ''; c17_calcul(S, [[3, 2], '× 4 =', [12, 2], '= 6'], 56); }, oui:'3 × 4 = 12 demis. 12 ÷ 2 = 6. Encore 6 verres.', non:() => 'Un quart rentre 4 fois dans 1 : on multiplie par 4. 3 × 4 = 12 demis. 12 ÷ 2 = 6. Encore 6 verres.'});
    c17_neuf(S); cadre(S, 18, 150); const R = c17_rang(S, {U:1, n:2, reste:n => n/2, plein:true, noms:['1 kilo entier']});
    await quest(S, {q:`Un demi-kilo de bonbons. Des sachets de ${fr(1, 8)} de kilo. Combien de sachets ? On écrit…`, opts:[`${fr(1, 2)} × 8`, `${fr(1, 2)} × ${fr(1, 8)}`, `2 × 8`], oui:`On garde le demi. L’inverse de ${frp(1, 8, ',')} c’est 8. Donc × 8.`, non:r => r === 'x1' ? `Il faut retourner ${fr(1, 8)} : un huitième rentre 8 fois dans 1. Donc × 8.` : `On garde le demi. On retourne seulement la taille du sachet : × 8.`});
    await quest(S, {q:`${c17_eg(`${fr(1, 2)} × 8`, frp(8, 2, '.'))} Donc combien de sachets ?`, opts:['4', '8', '16'], apres:() => { R.coupe(8); R.numerote(); R.traits(2); }, oui:'8 ÷ 2 = 4. Et le dessin : dans le demi-kilo, il y a 4 huitièmes. Pareil.', non:r => r === 'x1' ? '8 sachets, ce serait pour 1 kilo entier. Tu as un demi-kilo : 4. Le dessin le montre.' : `${fr(8, 2)}, c’est 8 ÷ 2, pas 8 × 2. Ça fait 4. Le dessin le montre.`}); }),

  /* Quand ça ne tombe pas juste : des verres pleins, et un bout de verre. */
  sc([], async S => { c17_seul(S); cadre(S, 18, 150); const R = c17_rang(S, {U:2, n:4, large:2.25, noms:['1 litre', '1 litre']});
    await c17_ranger(S, R, 3, 2, `2 litres de jus. De grands verres de ${fr(3, 4)} de litre. Remplis des verres bien pleins, avec +.`, {mot:'verres'}); S.vif('');
    await quest(S, {q:'Il reste 2 quarts de litre. Un verre plein en prend 3. Le dernier verre est rempli…', opts:[`aux ${fr(2, 3)}`, 'à moitié', 'en entier'], apres:() => { R.paq(3, 3); cadre(S, 18, 178); S.svg.append(tx(170, 168, '2 quarts de litre = 2 tiers de verre', 'etiq fh', 17)); }, oui:'Un verre, c’est 3 parts. On en a 2 : deux tiers de verre. Les mêmes 2 parts ont deux noms.', non:r => r === 'x1' ? 'À moitié, ce serait 1 part et demie sur 3. On a 2 parts sur 3 : deux tiers de verre.' : 'Il manque 1 part : la case en pointillés. 2 parts sur 3 : deux tiers de verre.'});
    c17_gros(S, c17_eg(`2 × ${fr(4, 3)}`, fr(8, 3), `2 + ${fr(2, 3)}`)); await c17_dit(S, `La règle dit pareil : 2 verres, et ${fr(2, 3)} de verre.`, '8 tiers : 3, 6, et il en reste 2. Ça ne tombe pas juste : c’est normal.'); }, undefined, 'reste'),

  /* Partager une part : 1/2 ÷ 3. L'autre histoire de la division marche aussi. */
  sc([], async S => { c17_seul(S); cadre(S, 34, 134); const R = c17_rang(S, {U:1, n:2, reste:n => n/2, plein:true}); R.traits(2); let k = 1, F = null; const c = S.compteur({min:1, max:5, val:1, mot:'parts dans la moitié', on:v => { k = v; R.P[0].style.visibility = 'hidden'; if(F) F.g.remove(); F = barre({x:12, y:54, w:158, h:58, n:v}); F.parts.forEach(q => prendre(q)); S.svg.append(F.g); }});
    await c17_geste(S, {ok:() => k === 3, gagne(){ c.set(3); }, rate(){ c.set(2); }, hasard(){ c.set(1 + Math.floor(Math.random()*5)); }, fige(){ c.bloque(true); }}, {but:'Il reste un demi-gâteau. 3 amis se le partagent. Coupe la moitié orange pour eux.', nomme:() => `Là, ça fait ${plu(k, 'part')}. Il y a 3 amis.`, indice:'3 amis : 3 parts égales dans la moitié orange.', montre:'La moitié, coupée en 3 : une part par ami.'});
    await quest(S, {q:'Chaque ami a une part. C’est quelle fraction du gâteau entier ?', opts:[fr(1, 6), fr(1, 3), fr(1, 5)], apres:() => { F.g.remove(); R.coupe(6); R.numerote(); }, oui:`Si on coupe aussi l’autre moitié : 6 parts en tout. Chaque ami a ${frp(1, 6, '.')}`, non:r => r === 'x1' ? `Un tiers de la moitié, oui. Mais pas un tiers du gâteau entier. Coupe aussi l’autre moitié : 6 parts. Donc ${frp(1, 6, '.')}` : `L’autre moitié se coupe aussi en 3. 3 et 3 : 6 parts. Donc ${frp(1, 6, '.')}`});
    c17_gros(S, c17_eg(`${fr(1, 2)} ÷ 3`, `${fr(1, 2)} × ${fr(1, 3)}`, fr(1, 6))); await c17_dit(S, 'Ici, on partage. Et la règle marche encore.', `${c17_eg('3', frp(3, 1, '.'))} Son inverse : ${frp(1, 3, '.')} Diviser par 3, c’est prendre un tiers.`);
    S.vif(''); c17_neuf(S); cadre(S, 34, 134); const Q = c17_rang(S, {U:1, n:3, reste:n => n/3, plein:true}); Q.traits(3);
    await quest(S, {q:`Il reste ${fr(1, 3)} de gâteau, pour 2 amis. Chacun reçoit…`, opts:[fr(1, 6), fr(2, 3), fr(1, 5)], apres:() => { Q.coupe(6); Q.numerote(); }, oui:`Chaque tiers coupé en 2 : 6 parts en tout. ${c17_eg(`${fr(1, 3)} ÷ 2`, `${fr(1, 3)} × ${fr(1, 2)}`, frp(1, 6, '.'))}`, non:r => r === 'x1' ? `${fr(2, 3)}, c’est plus que ce qui reste ! On partage entre 2 : c’est plus petit. ${frp(1, 6, '.')}` : `On n’ajoute pas 3 et 2. Chaque tiers coupé en 2 : 6 parts. Donc ${frp(1, 6, '.')}`}); }, undefined, 'partager')
];

/* ───────── le défi ─────────
   Des nombres jamais vus. La plus grande réponse n'est pas toujours la bonne ; la règle seule ne suffit pas. */
const c17_plan = (S, U, n, q, k, o) => { S.svg.textContent = ''; cadre(S, 18, 132); const R = c17_rang(S, Object.assign({U, n}, o)); R.numerote(); R.paq(k, q); return R; };
const c17_pose = (S, J) => () => { cadre(S, 0, 118); c17_calcul(S, J, 56); };
/* au défi : il coupe et il range lui-même, avec deux compteurs */
function c17_atelier(S, U, a, b){ c17_seul(S); cadre(S, 18, 132); const R = c17_rang(S, {U}); let n = 1, k = 0; R.q = a; const bon = U*b/a; $('outils').classList.add('deux'); let c2;
  const maj = () => { k = Math.min(k, Math.floor(U*n/a)); R.n = n; R.paq(k, a); }, c1 = S.compteur({id:'1', min:1, max:8, val:1, mot:'parts par tablette', on:v => { n = v; if(c2) c2.set(0); else maj(); }});
  c2 = S.compteur({id:'2', min:0, max:12, val:0, mot:'morceaux', on:v => { k = v; maj(); if(c2 && k !== v) c2.set(k); }});
  const pose = (x, y) => { c1.set(x); c2.set(y); }, A = {ok:() => n === b && k === bon, gagne(){ pose(b, bon); }, rate(){ pose(b, bon - 1); }, hasard(){ pose(1 + Math.floor(Math.random()*8), Math.floor(Math.random()*13)); }, fige(){ c1.bloque(true); c2.bloque(true); }}; S.at = A; return A; }
const DDI = [
  QD('Combien de fois un morceau rentre', 1, S => { const [n, b] = pick([[4, 2], [3, 3], [2, 6], [4, 4], [3, 5]]);
    return qcm(S, {q:`Combien de ${PL(b)} dans ${n} ? ${n} ÷ ${fr(1, b)} =`, opts:trois(String(n*b), String(n*b + b), fr(n, b)), avant:c17_pose(S, [n + ' ÷', [1, b]]), apres:() => c17_plan(S, n, b, 1, n*b), pq:`Dans 1 tablette : ${b} ${PL(b)}. Dans ${n} : ${c17_table(b, n)}.`}); }),
  QD('Partager entre 2, ou faire des demis', 'moitie', S => { const X = pick([{q:'7 mètres de tissu. Des morceaux d’un demi-mètre. Combien de morceaux ?', n:7, d:1, r:'2 morceaux par mètre'}, {q:'7 kilos de pommes, pour 2 familles. Combien de kilos chacune ?', n:7, d:0}, {q:'9 heures de jeu, pour 2 équipes. Combien d’heures chacune ?', n:9, d:0}, {q:'9 tartes. Chaque personne mange une demi-tarte. Combien de personnes ?', n:9, d:1, r:'2 parts par tarte'}]);
    return qcm(S, {q:X.q + ' Quel calcul ?', opts:[{h:`${X.n} ÷ 2`, v:X.d ? 'x1' : 'b'}, {h:`${X.n} ÷ ${fr(1, 2)}`, v:X.d ? 'b' : 'x1'}, {h:`${X.n} − 2`, v:'x2'}], fixe:true, pq:X.d ? `On compte des parts d’un demi : ${X.r}. C’est ${X.n} ÷ ${frp(1, 2, '.')}` : `On partage entre 2 : chacun a la moitié. C’est ${X.n} ÷ 2.`, apres:() => { S.svg.textContent = ''; if(X.d) c17_plan(S, X.n, 2, 1, 2*X.n); else c17_pose(S, [X.n + ' ÷ 2 = ' + (X.n - 1)/2 + ',5'])(); }}); }),
  QD('Plus grand ou plus petit ?', 'sens', S => { const [N, d, bon] = pick([[8, '0,4', 'plus'], [8, '3', 'moins'], [7, fr(3, 5), 'plus'], [9, '4', 'moins'], [9, '0,8', 'plus'], [5, '1', 'juste']]);
    return qcm(S, {q:`Sans calculer. ${N} ÷ ${d}, ça donne…`, opts:[{h:'Plus que ' + N, v:'plus'}, {h:'Juste ' + N, v:'juste'}, {h:'Moins que ' + N, v:'moins'}], bon, fixe:true, avant:c17_pose(S, d.length < 4 ? [N + ' ÷ ' + d] : [N + ' ÷', [3, 5]]), pq:bon === 'plus' ? `${d} est plus petit que 1 : il rentre plus de ${N} fois.` : bon === 'moins' ? `${d} est plus grand que 1 : il rentre moins de ${N} fois.` : 'Diviser par 1 ne change rien.'}); }),
  QD('L’inverse d’une fraction', 3, S => { const [a, b, o] = pick([[2, 7, [fr(7, 2), fr(5, 7), fr(1, 7)]], [3, 5, [fr(5, 3), fr(2, 5), fr(1, 5)]], [1, 6, ['6', fr(5, 6), fr(1, 12)]], [5, 6, [fr(6, 5), fr(1, 6), fr(5, 1)]]]), q = a === 1 ? [[1, b], '×', String(b), '=', [b, b], '= 1'] : [[a, b], '×', [b, a], '=', [a*b, a*b], '= 1'];
    return qcm(S, {q:`Quel nombre, multiplié par ${frp(a, b, ',')} donne 1 ?`, opts:o, avant:c17_pose(S, [[a, b], '× ? = 1']), apres:() => c17_pose(S, q)(), pq:`C’est son inverse : ${a === 1 ? b : fr(b, a)}. Multipliés, ça fait ${frp(a === 1 ? b : a*b, a === 1 ? b : a*b, ',')} donc 1.`}); }),
  QD('Une fraction dans une fraction', 4, S => { const [a, b, d, r, f] = pick([[2, 3, 6, 4, 12], [1, 2, 6, 3, 12], [3, 4, 12, 9, 36], [2, 5, 10, 4, 20]]);
    return qcm(S, {q:`Combien de ${PL(d)} dans ${fr(a, b)} ?`, opts:trois(String(r), String(f), String(d)), avant:() => { cadre(S, 34, 134); c17_rang(S, {U:1, n:b, reste:() => a, plein:true}); }, apres:() => { S.svg.textContent = ''; const R = c17_rang(S, {U:1, n:d, reste:() => r, plein:true}); R.traits(b); R.numerote(); }, pq:`Chaque ${PART[b]} donne ${d/b} ${PL(d)}. ${a > 1 ? 'On compte : ' + c17_table(d/b, a) : 'Donc ' + r}.`}); }),
  QD('Couper, puis faire des paquets', 'deuxtiers', S => { const [U, a, b] = pick([[3, 2, 4], [3, 3, 5], [4, 2, 4], [3, 2, 6]]), r = U*b/a, A = c17_atelier(S, U, a, b);
    return uneFois(S, A, `${plu(U, 'tablette')}. Fais tous les morceaux de ${frp(a, b, '.')} Coupe d’abord, puis range.`, `Le bas dit de couper en ${b} : ${U*b} parts. Le haut dit de les prendre ${a} par ${a} : ${r} morceaux.`); }),
  QD('Calculer avec l’inverse', 'regle', S => { const [N, a, b] = pick([[4, 2, 5], [6, 2, 3], [2, 4, 6]]), T = N*b, r = T/a, U = N;
    return qcm(S, {q:`${N} ÷ ${fr(a, b)} =`, opts:[String(r), String(T), String(b)], non:x => x === 'x1' ? `${T}, ce sont les ${PL(b)}. Il faut encore les prendre ${a} par ${a} : ${c17_table(a, r)}. Ça fait ${r}.` : `${b}, c’est le nombre du bas : il dit comment couper. ${N} × ${b} = ${T} parts, prises ${a} par ${a} : ${r} morceaux.`, avant:c17_pose(S, [N + ' ÷', [a, b]]), apres:() => c17_plan(S, U, b, a, r), pq:`${c17_eg(`${N} × ${fr(b, a)}`, frp(T, a, '.'))} C’est ${T} ÷ ${a}. ${c17_table(a, r)} : ${r} fois.`}); }),
  QD('Diviser avec une virgule', 6, S => { const X = pick([{q:'2 ÷ 0,1 =', o:['20', '0,2', '2,1'], p:'10 dixièmes par unité : 10, 20.', u:2}, {q:'3 ÷ 0,1 =', o:['30', '0,3', '3,1'], p:'10 dixièmes par unité : 10, 20, 30.', u:3}, {q:'Un carton de jus de 2,5 L. Des verres de 0,5 L. Combien de verres ?', o:['5', '3', '10'], p:'2 verres par litre : 4 pour 2 litres. Et 1 pour le demi-litre : 5.', d:() => c17_plan(S, 3, 2, 1, 5, {reste:() => 5})}, {q:'Un ruban de 4 m, en morceaux de 0,5 m. Combien de morceaux ?', o:['8', '2', '20'], p:'0,5, c’est un demi : 2 morceaux par mètre. 2, 4, 6, 8.', d:() => { cadre(S, 20, 134); c17_ruban(S, 4, 2, 28).set(8); }}]);
    return qcm(S, {q:X.q, opts:X.o, avant:X.q.length < 12 ? c17_pose(S, [X.q.slice(0, -2)]) : undefined, apres:() => { S.svg.textContent = ''; if(X.d) return X.d(); cadre(S, 24, 130); c17_dixiemes(S, X.u, 86).set(X.u); }, pq:X.p}); })
];

/* ───────── le Coup d'œil : chaque paire a sa raison ─────────
   [calcul, valeur, [bonnes réponses], [mauvaises réponses], raison]. Des réponses écrites, ou un autre calcul. */
const C17_OEIL = (() => { const f = fr, L = [
  [['3 ÷', [1, 2]], ['6', '3 × 2'], ['5', '3 ÷ 2'], `2 demis par unité : 3 ÷ ${f(1, 2)} = 3 × 2 = 6`],
  [['2 ÷', [1, 4]], ['8', '2 × 4'], [[[1, 2]], '2 ÷ 4'], `4 quarts par unité : 2 ÷ ${f(1, 4)} = 2 × 4 = 8`],
  [['5 ÷', [1, 10]], ['50', '5 ÷ 0,1'], ['0,5', '15'], `10 dixièmes par unité : 5 ÷ ${f(1, 10)} = 50`],
  [['10 ÷', [1, 2]], ['20', '10 ÷ 0,5'], ['5', '10 ÷ 2'], `2 demis par unité : 10 ÷ ${f(1, 2)} = 20`],
  ['2 ÷ 0,5', ['4', ['2 ÷', [1, 2]]], ['1', '2 ÷ 5'], `0,5, c’est un demi. 2 demis par unité : 2 ÷ 0,5 = 4`],
  [['2 ÷', [2, 3]], ['3', ['2 ×', [3, 2]]], ['6', ['2 ×', [2, 3]]], `6 tiers, pris 2 par 2 : 2 ÷ ${f(2, 3)} = 2 × ${f(3, 2)} = 3`],
  [['3 ÷', [3, 4]], ['4', ['3 ×', [4, 3]]], ['12', ['3 ×', [3, 4]]], `12 quarts, pris 3 par 3 : 3 ÷ ${f(3, 4)} = 3 × ${f(4, 3)} = 4`],
  [['6 ÷', [3, 4]], ['8', ['6 ×', [4, 3]]], ['4', ['6 ×', [3, 4]]], `24 quarts, pris 3 par 3 : 6 ÷ ${f(3, 4)} = 6 × ${f(4, 3)} = 8`],
  [[[1, 2], '÷ 4'], [[[1, 8]], [[1, 2], '×', [1, 4]]], ['2', [[1, 2], '× 4']], `4 parts dans chaque moitié, donc 8 en tout : ${f(1, 2)} ÷ 4 = ${f(1, 8)}`],
  [[[1, 2], '÷', [1, 4]], ['2', [[1, 2], '× 4']], [[[1, 8]], '4'], `Un demi, c’est 2 quarts : ${f(1, 2)} ÷ ${f(1, 4)} = 2`]];
  const E = t => ({type:'ecrit', txt:t}), ec = pq => pq.slice(pq.indexOf(' : ') + 3).replace(/<span class="fr"[^>]*><span class="n">(\d+)<\/span><span class="d">(\d+)<\/span><\/span>/g, '$1/$2');
  return L.flatMap(([c, oui, non, pq]) => { const J = [].concat(ec(pq).split(' = ')), bon = J[0] + ' = ' + J[J.length - 1]; return [[oui, true], [non, false]].flatMap(([R, pareil]) => R.map(r => ({g:E(c), d:Object.assign(E(r), {c17:pq}), pareil, nom:bon}))); }); })();
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c17 ? (p.pareil ? 'C’était le même nombre. ' : 'Ce n’était pas le même nombre. ') + p.d.c17 + '.' : avant(p); }
/* au pont : dire où il est, et ce qui manque (la coupe, ou l'endroit) */
const c17_aide = (n, k, mot, but) => { const C = cur && cur.at; if(!C || !C.n) return ''; const N = C.n(), K = C.k(); if(N !== n) return `Là, il y a ${N} pas entre 0 et 1. ${mot} : il en faut ${n}. Règle avec + et −.`;
  const u = Math.floor(K/N), r = K % N; return `Ton point est à ${r ? (u ? `${u} et ${nom(r, N)}` : nom(r, N)) : u}. Glisse-le jusqu’à ${but}.`; };
/* le pont, 4 ÷ 2/3 : après la réponse, les sauts de 2 tiers se posent un par un sur la droite (x de 42 à 298, y = 228 : la place de pCible) */
const c17_pont = T => { const f0 = pont(T), f = async S => { const c0 = S.choix; let i = 0; S.choix = async (...x) => { const r = await c0.apply(S, x), ok = S.juste; if(++i === 2){ const L = 256/6; for(let k = 0; k < 6; k++){ await S.wait(350); const a = 42 + k*L; S.svg.append(s('path', {d:`M${a + 2},200 Q${a + L/2},168 ${a + L - 2},200`, class:'c17paq'}), tx(a + L/2, 178, k + 1, 'etiq fh', 17)); } } S.juste = ok; return r; };
  try { await f0(S); } finally { S.choix = c0; } }; return Object.assign(f, {id:f0.id, pont:f0.pont}); };
