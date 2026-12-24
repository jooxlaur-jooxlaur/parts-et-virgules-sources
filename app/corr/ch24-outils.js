/* ───────── outils du chapitre 24 (préfixe c24_) ─────────
   1. LE CALCUL QUI SE RÉDUIT : l'élève touche le signe qui se calcule en premier, puis donne le résultat. Une ligne de moins à chaque fois.
   2. LES PAQUETS : × et ÷ font des paquets, + et − ajoutent ou enlèvent. On voit pourquoi × passe avant.
   3. LE CAHIER : un long problème, une ligne par étape.
   4. LES DALLES : la racine carrée est le côté d'un carré qu'on construit. */
const C24_CSS = `#scene.c24 .c24op{fill:var(--accentdoux);stroke:var(--accent);stroke-width:1.8} #scene.c24 .c24op.choisi{fill:var(--accent)} #scene.c24 .c24opt{pointer-events:none} #scene.c24 .c24opt.choisi{fill:#fff;stroke:none} #scene.c24.touche .c24o{cursor:pointer}
#scene.c24 .c24paq{fill:none;stroke:var(--haut);stroke-width:2.6} #scene.c24 .c24paq.t{stroke-dasharray:6 5} #scene.c24 .c24fl{fill:none;stroke:var(--haut);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round} #scene.c24 .c24fl.b{stroke:var(--accent)}
#scene.c24 .c24sou{fill:var(--pris);stroke:var(--haut);stroke-width:1.6} #scene.c24 .c24sou.off{fill:none;stroke:var(--doux);stroke-dasharray:3 3} #scene.c24 .c24bille{fill:var(--accent);stroke:var(--encre);stroke-width:1.2} #scene.c24 .c24bille.off{fill:none;stroke:var(--doux);stroke-dasharray:3 3}
#scene.c24 .c24cah{fill:var(--accent);stroke:var(--encre);stroke-width:2} #scene.c24 .c24pap{fill:var(--carte);stroke:var(--encre);stroke-width:1.6} #scene.c24 .c24sty{fill:var(--cent);stroke:var(--encre);stroke-width:1.8;stroke-linejoin:round} #scene.c24 .c24tag{fill:var(--carte);stroke:var(--trait2);stroke-width:1.6}
#scene.c24 .c24lig{fill:var(--carte);stroke:var(--trait2);stroke-width:1.6} #scene.c24 .c24lig.la{stroke:var(--accent);stroke-width:2.6} #scene.c24 .c24lig.fait{fill:var(--okfond);stroke:var(--okbord)} #scene.c24 .c24num{fill:var(--accent)} #scene.c24 .c24numt{font-family:var(--corps);font-weight:700;fill:#fff;text-anchor:middle;pointer-events:none} #scene.c24.touche .c24ca{cursor:pointer}
#scene.c24 .c24d{fill:var(--prisdoux);stroke:var(--choco);stroke-width:1.4} #scene.c24 .c24d.on{fill:var(--pris)} #scene.c24 .c24d.vide{fill:none;stroke:var(--doux);stroke-dasharray:4 4} #scene.c24 .c24d.neuf{fill:var(--pris)} #scene.c24 .c24mur{stroke:var(--haut);stroke-width:6;stroke-linecap:round} #scene.c24 .etiq.o{fill:var(--haut)} #scene.c24 .etiq.n{fill:var(--cent)} #scene.c24 .etiq.z{fill:var(--accent)}
#scene.c24 .c24rac{fill:none;stroke:var(--encre);stroke-linecap:round;stroke-linejoin:round} #scene.c24 .c24calc{fill:#4B4F63;stroke:var(--encre);stroke-width:2.5} #scene.c24 .c24ecr{fill:#E4F0DA;stroke:var(--encre);stroke-width:2} #scene.c24 .c24case{fill:var(--carte);stroke:var(--trait2);stroke-width:1.6} #scene.c24 .c24case.on{fill:var(--okfond);stroke:var(--ok);stroke-width:2.4} #scene.c24 .c24case.entre{fill:var(--infofond);stroke:var(--haut);stroke-width:2.4}
#scene.c24 .c24bout{fill:var(--prisdoux);stroke:var(--choco);stroke-width:1.8} #scene.c24 .c24bout.pris{fill:var(--pris);stroke:var(--haut)} #scene.c24 .c24bout.brun{fill:var(--choco)} #scene.c24 .c24bout.moins{fill:none;stroke:var(--doux);stroke-dasharray:5 4} #scene.c24.touche .c24bout.t{cursor:pointer} #scene.c24 .c24pt{fill:var(--haut);stroke:#fff;stroke-width:3}
.c24r{white-space:nowrap} .c24r i{font-style:normal;display:inline-block;line-height:.98;height:.98em;border-top:.09em solid currentColor;padding:0 .1em 0 .06em;margin-left:-.07em} .c24mini{display:block;height:auto;max-width:100%;margin:6px 0 2px}`;
const c24_seul = S => { if(!$('c24css')) document.head.append(h('style', {id:'c24css'}, C24_CSS)); S.svg.classList.add('c24', 'stable'); };
const c24_vide = (S, y0, y1) => { S.vide(); c24_seul(S); if(y1) cadre(S, y0, y1); };
const c24_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.svg.classList.remove('petit', 'touche'); S.svg.style.maxHeight = ''; };
/* un calcul ne se coupe jamais en fin de ligne */
const c24_c = t => `<span class="nw">${String(t).replace(/<[^>]+>| /g, x => x === ' ' ? '\u00a0' : x)}</span>`;
const c24_f = (a, b, p) => `<span class="nw">${fr(a, b)}${p || ''}</span>`;
/* √16 : le petit toit couvre tout le nombre */
const c24_r = (n, p) => `<span class="c24r"><span data-dit="racine carrée de ${n}">√<i>${n}</i></span>${p || ''}</span>`;
const c24_li = (b, n) => Array.from({length:n}, (_, i) => b*(i + 1)).join(', ');
const c24_e = x => String(Number.isInteger(x) ? x : x.toFixed(2)).replace('.', ',') + ' €';

async function c24_dis(S, ask, note, ko){ S.ask(ask, !!note); if(note) S.note(note, ko); await S.suite(); c24_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la raison s'affiche */
async function c24_q(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c24_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. Rend 'b', 'x1', 'x2' */
async function c24_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list.map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}))).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x.v); $('ans').append(b); }); if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; c24_net(S); return r; }
async function c24_geste(S, A, o){ S.at = A; await essaie(S, A, o); S.at = null; c24_net(S); }
/* un compteur qui règle un dessin. T = {bon, faux, but, nomme, indice, montre} */
function c24_regle(S, o, T){ const c = S.compteur(o); return c24_geste(S, {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon - 1 : T.faux); }, hasard(){ c.set(o.min + Math.floor(Math.random()*(o.max - o.min + 1))); }, fige(){ c.bloque(true); }}, {but:T.but, nomme:() => T.nomme(c.val), indice:T.indice, montre:T.montre}); }

/* ───── 1. le calcul qui se réduit ───── */
const c24_RANG = {'×':2, '÷':2, '+':1, '−':1}, c24_estop = t => typeof t === 'string' && t in c24_RANG, c24_atome = t => Array.isArray(t) || typeof t === 'number';
const c24_mots = t => String(t).split(' ').flatMap(m => { const L = []; while(m[0] === '('){ L.push('('); m = m.slice(1); } let f = 0; while(m.endsWith(')')){ f++; m = m.slice(0, -1); } L.push(/^\d+\/\d+$/.test(m) ? m.split('/').map(Number) : /^\d/.test(m) ? Number(m.replace(',', '.')) : m); return L.concat(Array(f).fill(')')); });
/* une opération est prête quand ses deux voisins sont des nombres, et que personne ne passe avant elle */
function c24_pret(T, i){ if(!c24_atome(T[i - 1]) || !c24_atome(T[i + 1])) return false; const r = c24_RANG[T[i]], g = T[i - 2], d = T[i + 2]; return !(c24_estop(g) && c24_RANG[g] >= r) && !(c24_estop(d) && c24_RANG[d] > r); }
function c24_val(a, op, b){ const [x, p] = Array.isArray(a) ? a : [a, 1], [y, q] = Array.isArray(b) ? b : [b, 1]; let n, d; if(op === '×'){ n = x*y; d = p*q; } else if(op === '÷'){ n = x*q; d = p*y; } else { d = ppcm(p, q); n = x*d/p + (op === '+' ? 1 : -1)*y*d/q; } return Array.isArray(a) || Array.isArray(b) ? [n, d] : Math.round(n/d*1000)/1000; }
const c24_h = t => Array.isArray(t) ? fr(t[0], t[1]) : String(t).replace('.', ',');
/* C.T : ce qu'il reste à calculer. Chaque réduction écrit une nouvelle ligne dessous. o = {y, z, pas} */
function c24_calc(S, t, o){ const g = s('g'), C = {g, T:c24_mots(t), L:[], sel:-1, libre:false, fin:false}; o = Object.assign({y:40, z:28}, o); const frac = C.T.some(Array.isArray), pas = o.pas || (frac ? 58 : 46); S.svg.append(g);
  const large = t => Array.isArray(t) ? o.z*(.7 + .5*Math.max(String(t[0]).length, String(t[1]).length)) : c24_estop(t) ? o.z*1.5 : t === '(' || t === ')' ? o.z*.45 : String(t).length*o.z*.64 + 4;
  C.draw = () => { g.textContent = ''; const LL = C.L.concat([{T:C.T, cur:true, neuf:C.neuf}]); LL.forEach((L, li) => { const y = o.y + li*pas, W = L.T.map(large), z = o.z; let x = 170 - W.reduce((a, b) => a + b, 0)/2; const X = W.map(w => { x += w; return x - w/2; }), s1 = L.cur ? C.sel : L.sel;
      if(s1 >= 0){ const q = L.T[s1 - 2] === '(' && L.T[s1 + 2] === ')' ? 2 : 1, m = t => t === '(' || t === ')' ? 0 : 5, a = X[s1 - q] - W[s1 - q]/2 - (q > 1 ? 4 : m(L.T[s1 - 1])), b = X[s1 + q] + W[s1 + q]/2 + (q > 1 ? 4 : m(L.T[s1 + 1])), hh = frac ? 53 : 38; g.append(s('rect', {x:a, y:y - hh/2, width:b - a, height:hh, rx:10, class:'c24paq'})); }
      L.T.forEach((t, i) => { if(Array.isArray(t)) g.append(fsvg(X[i], y, t[0], t[1], z*.86)); else if(c24_estop(t) && L.cur && C.libre){ const on = i === C.sel, b = s('g', {class:'c24o', role:'button', 'aria-label':'le signe ' + ({'×':'fois', '÷':'divisé par', '+':'plus', '−':'moins'})[t]}, s('rect', {x:X[i] - z*.62, y:y - z*.66, width:z*1.24, height:z*1.32, rx:9, class:'c24op' + (on ? ' choisi' : '')}), tx(X[i], y + z*.36, t, 'etiq c24opt' + (on ? ' choisi' : ''), z)); b.addEventListener('click', () => { if(C.libre){ C.sel = i; C.draw(); } }); g.append(b); }
        else g.append(tx(X[i], y + z*.36, String(t).replace('.', ','), 'etiq' + (i === L.neuf ? ' o' : ''), z)); });
      if(li) g.append(tx(Math.max(24, X[0] - W[0]/2 - 22), y + z*.34, '=', 'etiq doux', z*.8)); }); return C; };
  C.ops = () => C.T.map((t, i) => c24_estop(t) ? i : -1).filter(i => i >= 0); C.bons = () => C.ops().filter(i => c24_pret(C.T, i));
  C.joue = () => { C.libre = true; C.sel = -1; C.draw(); S.svg.classList.add('touche'); const p = i => { C.sel = i; C.draw(); };
    return {ok:() => C.sel >= 0 && c24_pret(C.T, C.sel), gagne(){ p(C.bons()[0]); }, rate(){ p(C.ops().find(i => !c24_pret(C.T, i))); }, hasard(){ p(pick(C.ops())); }, fige(){ C.libre = false; C.draw(); S.svg.classList.remove('touche'); }}; };
  /* pourquoi pas ce signe-là */
  C.nomme = () => { const T = C.T, i = C.sel; if(i < 0) return 'Touche un des signes bleus.'; const h1 = c24_h, g = T[i - 2], d = T[i + 2], r = c24_RANG[T[i]];
    if(!c24_atome(T[i - 1]) || !c24_atome(T[i + 1])) return `Tu as touché le « ${T[i]} ». Mais les parenthèses disent : d’abord nous.`;
    if(c24_estop(d) && c24_RANG[d] > r) return c24_atome(T[i + 3]) ? `Tu as touché le « ${T[i]} ». Mais ${c24_c(`${h1(T[i + 1])} ${d} ${h1(T[i + 3])}`)}, c’est un paquet. On calcule le paquet d’abord.` : `Tu as touché le « ${T[i]} ». Mais ce qui est entre parenthèses passe d’abord.`;
    if(c24_estop(g) && c24_RANG[g] > r) return `Tu as touché le « ${T[i]} ». Mais ${c24_c(`${h1(T[i - 3])} ${g} ${h1(T[i - 1])}`)}, c’est un paquet. On calcule le paquet d’abord.`;
    return `Tu as touché le « ${T[i]} ». Les deux signes sont de la même famille : on va de gauche à droite.`; };
  C.trio = () => { const i = C.sel >= 0 ? C.sel : C.bons()[0]; return [C.T[i - 1], C.T[i], C.T[i + 1]]; };
  C.reduit = () => { const i = C.sel >= 0 ? C.sel : C.bons()[0], T = C.T, r = c24_val(T[i - 1], T[i], T[i + 1]), par = T[i - 2] === '(' && T[i + 2] === ')', a = i - (par ? 2 : 1), n = par ? 5 : 3; C.L.push({T, sel:i, neuf:C.neuf}); C.T = T.slice(0, a).concat([r], T.slice(a + n)); C.neuf = a; C.sel = -1; return C.draw(); };
  return C.draw(); }
/* trois résultats possibles, et la raison de chaque piège */
function c24_res(a, op, b){ const r = c24_val(a, op, b), F = [], add = (v, pq) => { if(v !== r && v > 0 && Number.isInteger(v) && !F.some(x => x[0] === v)) F.push([v, pq]); };
  if(op === '×'){ add(a + b, `${a + b}, c’est ${a} + ${b}. Ici, on prend ${a} fois ${b}.`); add(a*(b - 1), 'Recompte.'); add(a*b + a, 'Recompte.'); } else if(op === '÷'){ add(a - b, `${a - b}, c’est ${a} − ${b}. Ici, on partage ${a} en ${b}.`); add(r + 1, 'Recompte.'); add(r - 1, 'Recompte.'); }
  else if(op === '+'){ add(a*b, `${a*b}, c’est ${a} × ${b}. Ici, on ajoute.`); add(r + 1, 'Recompte.'); add(r - 1, 'Recompte.'); } else { add(a + b, `${a + b}, c’est ${a} + ${b}. Ici, on enlève.`); add(r + 1, 'Recompte.'); add(r - 1, 'Recompte.'); }
  const pt = a <= 5 ? a : b, gd = a <= 5 ? b : a, oui = op === '×' ? (pt === 1 ? `1 fois ${gd} : ${gd}.` : `${pt} fois ${gd} : ${c24_li(gd, pt)}.`) : op === '÷' ? (r === 1 ? `${a} partagé en ${b} : 1 chacun.` : `${a} partagé en ${b} : ${r} chacun. Vérifie : ${c24_li(r, b)}.`) : `${c24_c(`${a} ${op} ${b} = ${r}`)}.`; return {r, F:F.slice(0, 2), oui}; }
/* tout un calcul, fait par lui : le signe, le résultat, la ligne suivante. o = {but, dit:{0:…} (une phrase en plus après l'étape i), anime(i), nomme (la raison dite avec l'histoire), res:{i:{oui, non:[…]}} (les raisons de l'étape i, dites avec le dessin)} */
async function c24_tout(S, C, o){ o = o || {}; for(let i = 0; C.ops().length; i++){
    if(C.ops().length > 1) await c24_geste(S, C.joue(), {but:o.but || 'Touche le signe qui se calcule en premier.', nomme:() => C.sel >= 0 && o.nomme ? o.nomme() : C.nomme(), indice:() => { const [a, p, b] = (C.sel = C.bons()[0], C.trio()); C.sel = -1; C.draw(); return `Commence par ${c24_c(`${c24_h(a)} ${p} ${c24_h(b)}`)}.`; }, montre:o.montre || 'Le cadre orange entoure ce qu’on calcule d’abord.'});
    const [a, p, b] = C.trio(), X = c24_res(a, p, b), Z = o.res && o.res[i]; if(Z){ X.oui = Z.oui; X.F.forEach((f, j) => { f[1] = Z.non[j]; }); } if(o.anime) o.anime(i);
    await c24_q(S, {q:`${C.L.length ? 'Il reste ' : ''}${c24_c(`${a} ${p} ${b}`)} =`, opts:[String(X.r), ...X.F.map(x => String(x[0]))], anime:() => C.reduit(), oui:X.oui + (o.dit && o.dit[i] ? ' ' + o.dit[i] : ''), non:r => X.F[+r.slice(1) - 1][1] + ' ' + X.oui}); } }

/* ───── 2. les paquets : des pièces de 1 € (ou des billes) ───── */
/* G = [{n, cad (un cadre autour), off (partis), lab}] */
function c24_sous(S, y, G, o){ o = o || {}; const R = {g:s('g')}; S.svg.append(R.g); R.met = G => { R.g.textContent = ''; const e = 22, L = G.map(q => Math.min(6, q.n > 10 ? 6 : q.n > 6 ? 5 : q.n > 4 ? 3 : q.n > 3 ? 2 : q.n)*e + 16), tot = L.reduce((a, b) => a + b, 0) + 14*(G.length - 1), hq = (q, i) => Math.ceil(q.n/Math.round((L[i] - 16)/e)), hm = Math.max(...G.map(hq)); let x = 170 - tot/2;
    G.forEach((q, i) => { const c = Math.round((L[i] - 16)/e); if(q.cad) R.g.append(s('rect', {x, y:y - 15, width:L[i], height:hq(q, i)*e + 8, rx:10, class:'c24paq' + (q.off ? ' t' : '')})); for(let k = 0; k < q.n; k++) R.g.append(s('circle', {cx:x + 8 + (k % c + .5)*e, cy:y + Math.floor(k/c)*e, r:9.2, class:(o.billes ? 'c24bille' : 'c24sou') + (q.off ? ' off' : '')}));
      if(q.lab) R.g.append(tx(x + L[i]/2, y + (q.cad ? hq(q, i) : hm)*e + 14, q.lab, 'etiq', 14)); x += L[i] + 14; }); return R; }; return R.met(G); }

/* 3 plateaux : un sandwich et une eau pour chaque ami. R.met(5) : le prix d'un repas s'écrit sur chaque plateau */
function c24_repas(S, y){ const g = s('g'), R = {g}; S.svg.append(g); R.met = p => { g.textContent = ''; [8, 119, 230].forEach(x => { g.append(s('rect', {x, y, width:102, height:86, rx:12, class:p ? 'c24paq' : 'c24lig'}), tx(x + 28, y + 30, '🥪', 'ico', 24), tx(x + 70, y + 29, '4 €', 'etiq', 17), tx(x + 28, y + 57, '💧', 'ico', 20), tx(x + 70, y + 57, '1 €', 'etiq', 17)); g.append(tx(x + 51, y + 79, p ? `repas : ${p} €` : 'un ami', 'etiq' + (p ? ' o' : ' doux'), 14)); }); return R; }; return R.met(0); }
/* N morceaux à partager entre b amis. v : combien chacun en reçoit ; ce qui n'est pas donné reste dessous. av : le calcul écrit jusque-là, v est le chiffre suivant */
function c24_partage(S, b, N, av){ const g = s('g'), P = {g, b, N, av, v:0}; S.svg.append(g); const cube = (x, y, cl) => s('rect', {x, y, width:14, height:14, rx:3, class:'c24d' + cl});
  P.draw = () => { g.textContent = ''; const L = (324 - 8*(b - 1))/b, r = Math.max(0, P.N - b*P.v); for(let i = 0; i < b; i++){ const x = 8 + i*(L + 8); g.append(s('rect', {x, y:4, width:L, height:66, rx:10, class:'c24lig'}), tx(x + L/2, 22, `ami ${i + 1}`, 'etiq doux', 14)); for(let j = 0; j < P.v; j++) g.append(cube(x + L/2 + 2 - 9*Math.min(3, P.v) + (j % 3)*18, 29 + Math.floor(j/3)*18, i*P.v + j < P.N ? ' on' : ' vide')); }
    g.append(tx(10, 99, `reste ${r}`, 'etiq g' + (r ? '' : ' o'), 18)); for(let i = 0; i < r; i++) g.append(cube(96 + (i % 10)*22, r > 10 ? 77 + Math.floor(i/10)*18 : 86, '')); g.append(tx(170, 142, P.av + (P.v ? P.v : '…'), 'etiq', 26)); return P; };
  P.met = q => { Object.assign(P, q); return P.draw(); }; return P.draw(); }
/* un carré qui grandit entre le côté 4 et le côté 5, par dixièmes : les dalles du bord sont coupées */
function c24_grandit(S, n){ const g = s('g'), G = {g, v:0}, X = 24, Y = 12, u = 34, fr1 = q => String(Math.round(q*100)/100).replace('.', ','); S.svg.append(g); G.cote = () => fr1(4 + G.v/10); G.aire = () => fr1((40 + G.v)*(40 + G.v)/100);
  G.met = v => { G.v = v; g.textContent = ''; const c = 4 + v/10; for(let i = 0; i < 25; i++){ const a = i % 5, b = Math.floor(i/5), w = Math.min(1, c - a), hh = Math.min(1, c - b); g.append(s('rect', {x:X + a*u + .8, y:Y + b*u + .8, width:u - 1.6, height:u - 1.6, rx:4, class:'c24d vide'})); if(w > 0 && hh > 0) g.append(s('rect', {x:X + a*u + .8, y:Y + b*u + .8, width:Math.max(1, w*u - 1.6), height:Math.max(1, hh*u - 1.6), rx:Math.min(4, w*u/4), class:'c24d on'})); }
    const ok = c*c >= n; g.append(tx(270, 58, 'côté', 'etiq doux', 15), tx(270, 84, G.cote(), 'etiq o', 25), tx(270, 122, G.aire(), 'etiq' + (ok ? ' o' : ''), 25), tx(270, 142, 'dalles', 'etiq doux', 15), tx(270, 166, ok ? `plus que ${n}` : `moins que ${n}`, 'etiq', 14)); return G; }; return G.met(0); }

/* les objets du magasin, avec leur prix */
function c24_objet(k, x, y, prix){ const g = s('g', {class:'c24objet'}), i = s('g'); g.append(i); if(k === 'cahier') i.append(s('rect', {x:-19, y:-26, width:38, height:50, rx:4, class:'c24cah'}), s('rect', {x:-9, y:-17, width:22, height:13, rx:2, class:'c24pap'}), ...[-18, -8, 2, 12].map(q => s('line', {x1:-24, y1:q, x2:-14, y2:q, stroke:'var(--encre)', 'stroke-width':2.4, 'stroke-linecap':'round'})));
  else i.append(s('path', {d:'M-6,-26 h12 v36 l-6,14 l-6,-14 Z', class:'c24sty'}), s('path', {d:'M6,-22 h5 v18', fill:'none', stroke:'var(--encre)', 'stroke-width':2.2, 'stroke-linecap':'round'}));
  if(prix) i.append(s('rect', {x:-20, y:30, width:40, height:24, rx:7, class:'c24tag'}), tx(0, 48, prix, 'etiq', 16)); g.va = (a, b) => { g.x = a; g.y = b; g.setAttribute('transform', `translate(${a},${b})`); return g; }; return g.va(x, y); }

/* ───── 3. le cahier : une ligne par étape ───── */
/* L = [{nom, calc}] ; K.met(i, 'calcul') écrit la ligne i. */
function c24_cahier(S, y, L, plan){ const g = s('g'), K = {g, L:L.map(nom => ({nom, t:''})), la:0}; S.svg.append(g);
  K.draw = () => { g.textContent = ''; K.L.forEach((l, i) => { const y0 = y + i*40; g.append(s('rect', {x:8, y:y0, width:324, height:35, rx:9, class:'c24lig' + (l.t ? ' fait' : i === K.la ? ' la' : '')}), s('circle', {cx:26, cy:y0 + 17.5, r:11, class:'c24num'}), Object.assign(s('text', {x:26, y:y0 + 23, 'font-size':15, class:'c24numt'}), {textContent:i + 1}), tx(44, y0 + 23, l.nom, 'etiq g', 15.5)); if(l.t) g.append(tx(322, y0 + 23.5, l.t, 'etiq dr o', 17)); else if(i === K.la && !plan) g.append(tx(322, y0 + 23.5, '?', 'etiq dr doux', 18)); }); return K; };
  K.met = (i, t) => { K.L[i].t = t; K.la = i + 1; return K.draw(); }; return K.draw(); }
/* il met les étapes dans l'ordre : il touche les cartes l'une après l'autre. noms : le bon ordre ; ordre : comment elles sont posées ; non(i) : pourquoi l'étape i ne peut pas venir si tôt */
async function c24_range(S, y, noms, ordre, but, non, indice){ const g = s('g'); let pris = [], libre = true; S.svg.append(g); S.svg.classList.add('touche');
  const maj = () => { g.textContent = ''; ordre.forEach((k, i) => { const y0 = y + i*46, r = pris.indexOf(k), b = s('g', {class:'c24ca', role:'button', 'aria-label':noms[k]}, s('rect', {x:30, y:y0, width:280, height:40, rx:10, class:'c24lig' + (r >= 0 ? ' la' : '')}), s('circle', {cx:54, cy:y0 + 20, r:13, class:r >= 0 ? 'c24num' : 'c24lig'}), tx(78, y0 + 26, noms[k], 'etiq g', 17)); if(r >= 0) b.append(Object.assign(s('text', {x:54, y:y0 + 26, 'font-size':17, class:'c24numt'}), {textContent:r + 1})); b.addEventListener('click', () => { if(!libre) return; if(r >= 0) pris = pris.slice(0, r); else pris.push(k); maj(); }); g.append(b); }); };
  const pose = L => { pris = L; maj(); }, bon = noms.map((_, i) => i); maj();
  await c24_geste(S, {ok:() => pris.length === noms.length && pris.every((k, i) => k === i), gagne(){ pose(bon.slice()); }, rate(){ pose(bon.slice().reverse()); }, hasard(){ pose(shuffle(bon)); }, fige(){ libre = false; }}, {but, nomme:() => { if(pris.length < noms.length) return `Tu as touché ${plu(pris.length, 'carte')}. Il faut numéroter les ${noms.length}.`; const i = pris.findIndex((k, j) => k !== j); return `Tu mets « ${noms[pris[i]]} » en numéro ${i + 1}. ${non[pris[i]]}`; }, indice, montre:'L’étape 1 donne le nombre qu’il faut pour l’étape 2.'}); g.remove(); }

/* ───── 4. les dalles ───── */
/* c dalles par côté. o = {e (côté max d'une dalle), x, y, num (numéroter combien de dalles d'un côté), cumul (combien de rangées comptées), on (rangées colorées), stock (dalles qu'on a), mur} */
function c24_dalles(S, o){ const g = s('g'), D = Object.assign({g, x:60, y:22, e:30, max:200, c:1, num:0, cumul:0, on:null, stock:null, mur:false}, o); S.svg.append(g);
  D.draw = () => { g.textContent = ''; const c = D.c, u = Math.min(D.e, D.max/c), r = D.rang === undefined ? c : D.rang, W = c*u, X = D.x, Y = D.y; for(let i = 0; i < r*c; i++){ const li = Math.floor(i/c), manque = D.stock !== null && i >= D.stock; g.append(s('rect', {x:X + (i % c)*u + .8, y:Y + li*u + .8, width:u - 1.6, height:u - 1.6, rx:Math.min(4, u/6), class:'c24d' + (manque ? ' vide' : D.on === null || li < D.on ? ' on' : '')})); }
    if(D.mur) g.append(s('line', {x1:X + 2, y1:Y - 7, x2:X + W - 2, y2:Y - 7, class:'c24mur'})); for(let i = 0; i < D.num; i++) g.append(tx(X + (i + .5)*u, Y - 13, i + 1, 'etiq o', Math.min(17, u*.75)));
    for(let i = 0; i < D.cumul; i++) g.append(tx(X + W + 9, Y + (i + .5)*u + Math.min(16, u*.62)*.36, c*(i + 1), 'etiq g' + (i === D.cumul - 1 ? ' o' : ' doux'), Math.min(17, u*.72)));
    if(D.stock !== null && D.stock > r*c){ const n = D.stock - r*c, x0 = X + W + 44, k = Math.min(4, Math.floor((332 - x0)/18)); for(let i = 0; i < n; i++) g.append(s('rect', {x:x0 + (i % k)*18, y:Y + 20 + Math.floor(i/k)*18, width:16, height:16, rx:3, class:'c24d'})); g.append(tx(x0 + 2, Y + 11, `reste ${n}`, 'etiq g', 14)); } if(D.plus) D.plus(g, X, Y, W, u); return D; };
  D.met = x => { Object.assign(D, x); return D.draw(); }; D.numerote = async () => { for(let i = 1; i <= D.c; i++){ D.met({num:i}); await S.wait(230); } }; return D.draw(); }
/* le signe √ dans le dessin. (x, y) : le milieu */
function c24_rac(x, y, n, z, cl){ const w = String(n).length*z*.62, L = w + z*.62, x0 = x - L/2; return s('g', null, tx(x0 + z*.62 + w/2, y + z*.36, n, 'etiq' + (cl || ''), z), s('path', {d:`M${x0},${y + z*.08} l${z*.13},${-z*.07} l${z*.2},${z*.46} L${x0 + z*.52},${y - z*.62} H${x0 + L + z*.08}`, class:'c24rac', fill:'none', stroke:'var(--encre)', 'stroke-linecap':'round', 'stroke-linejoin':'round', 'stroke-width':Math.max(2, z*.09)})); }
/* l'escalier des carrés : 1, 4, 9… une case par côté. o.k : combien de cases remplies ; on : cases en vert ; entre : [i, n] un nombre posé entre la case i et la suivante */
function c24_escal(S, o){ const g = s('g'), E = Object.assign({g, y:236, k:9, on:[], entre:null}, o); S.svg.append(g);
  E.draw = () => { g.textContent = ''; const w = 34.4, x0 = 15, y = E.y; g.append(E.entre && E.entre[0] < 6 ? tx(x0 + 9*w, y - 8, 'dalles sur un côté', 'etiq dr doux', 13) : tx(x0, y - 8, 'dalles sur un côté', 'etiq g doux', 13), tx(x0, y + 63, 'dalles en tout', 'etiq g doux', 13)); for(let i = 1; i <= 9; i++){ const x = x0 + (i - 1)*w, q = i <= E.k, on = E.on.includes(i); g.append(s('rect', {x:x + 1, y, width:w - 2, height:48, rx:7, class:'c24case' + (on ? ' on' : E.entre && (i === E.entre[0] || i === E.entre[0] + 1) ? ' entre' : '')}), tx(x + w/2, y + 18, i, 'etiq o', 15)); if(q) g.append(tx(x + w/2, y + 40, i*i, 'etiq', 17)); }
    if(E.entre){ const x = x0 + E.entre[0]*w; g.append(s('path', {d:`M${x},${y - 3} l-7,-12 h14 Z`, fill:'var(--haut)'}), tx(x, y - 20, E.entre[1], 'etiq o', 19)); } return E; };
  E.met = x => { Object.assign(E, x); return E.draw(); }; return E.draw(); }
/* deux écrans de calculatrice */
function c24_ecran(S, y, t){ const g = s('g'), E = {g}; S.svg.append(g); E.met = (r, fin) => { g.textContent = ''; g.append(s('rect', {x:26, y, width:288, height:84, rx:14, class:'c24calc'}), s('rect', {x:38, y:y + 11, width:264, height:62, rx:7, class:'c24ecr'}), tx(50, y + 34, t, 'etiq g doux', 17), tx(290, y + 62, r, 'etiq dr', 25)); if(fin) g.append(tx(290, y + 34, fin, 'etiq dr o', 15)); return E; }; return E.met('0'); }

/* une tablette dont la dernière part est coupée en deux par l'élève : « la moitié d'un demi », « la moitié d'un tiers ».
   n parts ; pris : combien sont déjà orange au début ; il touche la dernière part pour la couper en 2, puis un des deux morceaux. moins : le morceau touché s'en va. */
function c24_tab(S, o){ const g = s('g'), T = Object.assign({g, x:20, y:16, w:300, h:66, n:2, pris:1, moins:false, coupe:false, sel:[], fin:0, libre:false}, o); S.svg.append(g);
  T.draw = () => { g.textContent = ''; const {x, y, w, h:hh} = T, m = 2*T.n, r = (a, b, cl, f) => { const q = s('rect', {x:x + w*a + 1.5, y, width:w*(b - a) - 3, height:hh, rx:7, class:'c24bout' + cl}); if(f) q.addEventListener('click', f); g.append(q); };
    if(T.fin) for(let i = 0; i < m; i++) r(i/m, (i + 1)/m, i < T.fin ? ' pris' : ' brun'); else { for(let i = 0; i < T.n - 1; i++) r(i/T.n, (i + 1)/T.n, i < T.pris ? ' pris' : ' brun');
      const d = (T.n - 1)/T.n; if(!T.coupe) r(d, 1, T.moins ? ' pris t' : ' t', () => { if(T.libre){ T.coupe = true; T.draw(); } }); else [0, 1].forEach(j => { const on = T.sel.includes(j); r(d + j/m, d + (j + 1)/m, (T.moins ? (on ? ' moins' : ' pris') : on ? ' pris' : '') + ' t', () => { if(!T.libre) return; T.sel = on ? T.sel.filter(q => q !== j) : T.sel.concat(j); T.draw(); }); }); }
    if(T.labs) T.labs.forEach(([p, t, cl]) => g.append(/\//.test(t) ? fsvg(x + w*p, y + hh + 28, ...t.split('/'), 19) : tx(x + w*p, y + hh + 24, t, 'etiq' + (cl || ''), 16))); return T; };
  T.met = q => { Object.assign(T, q); return T.draw(); };
  T.joue = () => { T.libre = true; S.svg.classList.add('touche'); return {ok:() => T.coupe && T.sel.length === 1, gagne(){ T.met({coupe:true, sel:[0]}); }, rate(){ T.met({coupe:false, sel:[]}); }, hasard(){ T.met({coupe:Math.random() < .7, sel:[0, 1].filter(() => Math.random() < .5)}); }, fige(){ T.libre = false; }}; };
  T.nomme = () => !T.coupe ? 'Ce morceau est encore entier. Touche-le : il se coupe en 2.' : T.sel.length === 2 ? 'Tu as touché les deux moitiés. Il en faut une seule.' : 'Il est coupé en 2. Maintenant, touche une des deux moitiés.';
  return T.draw(); }

/* le petit carré de l'écran de fin : 16 dalles, un bord orange de 4 */
const c24_mini = () => `<svg class="c24mini" viewBox="0 0 180 92" width="180" aria-hidden="true">${Array.from({length:16}, (_, i) => `<rect x="${5 + (i % 4)*19}" y="${11 + Math.floor(i/4)*19}" width="18" height="18" rx="3" fill="var(--prisdoux)" stroke="var(--choco)"/>`).join('')}<path d="M6,5 H80" stroke="var(--haut)" stroke-width="5" stroke-linecap="round"/><text x="92" y="12" font-size="15" font-weight="700" fill="var(--haut)">4 dalles</text></svg>`;

/* les mots neufs du chapitre */
lexAjoute('priorite', 'priorités?', 'Avoir la priorité', 'Passer en premier, comme au carrefour. Dans un calcul, × et ÷ passent avant + et −.');
lexAjoute('racine', 'racines? carrées?', 'La racine carrée', 'Le côté d’un carré. Un carré de 16 dalles a 4 dalles sur chaque côté. La racine carrée de 16, c’est 4.');
lexAjoute('dalle', 'dalles?', 'Une dalle', 'Un grand carreau posé au sol, bien carré.');
lexAjoute('monnaie', 'la monnaie', 'La monnaie', 'L’argent qu’on te rend quand tu donnes trop. Tu dois 8 €, tu donnes 10 € : on te rend 2 €.');
/* le mot « parenthèses » a maintenant deux métiers (le chapitre 20 n'en connaissait qu'un) */
{ const d = 'Deux petits murs : ( et ). Autour d’un calcul, elles disent : calcule-moi d’abord. Autour d’un nombre négatif, elles gardent son signe.', q = (window.__lexPlus || []).find(x => x[0] === 'parenthese'); if(q) q[3] = d; else lexAjoute('parenthese', 'parenthèses?', 'Les parenthèses', d); }
