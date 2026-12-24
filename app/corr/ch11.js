/* ═════════ DES ENTIERS ET UN RESTE : 7/2 = 3 + 1/2 ═════════ (refait d'après l'audit élève A11-01 à A11-44)
   Le fil : j'ai des morceaux en vrac. J'en refais des tablettes entières, moi-même. Ce qui n'en fait pas une : le reste.
   Puis : entre deux fractions, je recoupe, et il y en a toujours une autre.
   Les idées fausses visées : « 7/2, c'est 7,2 » · « 2 et 3 quarts, c'est 23/4 » · « il y a toujours un reste » · « entre 1/2 et 3/4 il n'y a rien ».
   Un seul dessin partout : la tablette couchée, une par unité, côte à côte. Une part qui manque est en pointillés. */
/* « pile » sert encore à deux autres chapitres : des tablettes empilées (4e réglage : un objet), ou une batterie. Avant, la 2e définition écrasait la batterie du chapitre des pourcentages. */
function pile(S, a, b, o){
  if(!o || typeof o === 'string'){ const y = b || 95, X = 50, W = 240, g = s('g', {class:'ligne'}, s('rect', {x:X, y, width:W, height:70, rx:14, class:'pilecorps'}), s('rect', {x:X + W + 2, y:y + 21, width:10, height:28, rx:3, class:'pilebout'}), s('rect', {x:X + 7, y:y + 7, width:Math.max(4, (W - 14)*a/100), height:56, rx:9, class:'pilejus' + (a <= 20 ? ' vide' : '')}));
    g.classList.add('pubq'); g.__q = () => ({a, b:100, tout:1}); S.svg.append(g); if(o) S.svg.append(tx(170, y + 98, o, 'etiq', 20)); return g; }
  const n = Math.max(1, Math.ceil(a/b)), h = Math.min(50, (o.h || 196)/n - 12), g = s('g', {class:'pubq'}), Fs = [];
  for(let u = 0; u < n; u++){ const F = barre({x:40, y:(o.y || 34) + u*(h + 12), w:260, h, n:b}); F.parts.forEach((part, i) => prendre(part, u*b + i < a)); g.append(F.g); Fs.push(F); }
  g.__q = () => ({a, b}); S.svg.append(g); return Fs; }

/* ───────── les outils du chapitre (préfixe c11_) ───────── */
const C11_CSS = '.barre .part.c11vide .corps{fill:var(--carte);stroke:var(--doux);stroke-width:1.5;stroke-dasharray:4 4}.c11vide .relief{display:none}.c11plein{fill:none;stroke:var(--encre);stroke-width:3}'
  + '.c11zone{fill:var(--pris);opacity:.3}.c11trop{fill:var(--infofond);stroke:var(--encre);stroke-width:2;stroke-dasharray:6 5}.c11pt{fill:var(--haut)}.c11gris{fill:#8C93A6}.c11arc{fill:none;stroke:var(--doux);stroke-width:2}'
  + '.bouteille .part.c11vide .corps{fill:var(--carte);stroke:var(--doux);stroke-width:1.5;stroke-dasharray:4 4}.c11verre{fill:none;stroke:var(--encre);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}.c11coupe{display:block;max-width:132px;line-height:1.25}'
  + '.c11tas .part{transition:transform .45s cubic-bezier(.3,.7,.3,1)}@media (prefers-reduced-motion:reduce){.c11tas .part{transition:none}}';
const c11_css = () => { if(typeof document !== 'undefined' && document.head && !$('c11css')) document.head.append(h('style', {id:'c11css'}, C11_CSS)); };
c11_css();
/* la leçon dessine tout elle-même : les vues liées se taisent */
const c11_seul = S => { c11_css(); lie.moi = true; lie.sale(); S.svg.classList.add('stable'); };
const c11_vide = S => { S.vide(); c11_seul(S); };
const c11_net = () => { $('note').textContent = ''; $('note').className = ''; };
const c11_outils = () => { $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; };
const c11_mix = (q, r, b, fin) => r ? `<span class="nw">${q} + ${fr(r, b)}${fin || ''}</span>` : q + (fin || '');
const c11_eg = (...t) => `<span class="nw">${t.join(' = ')}</span>`;                     // une égalité ne se coupe jamais en fin de ligne
const c11_creux = S => S.svg.querySelectorAll('.pdes .barre .part, .pvu .barre .part').forEach(x => x.classList.toggle('c11vide', !x.classList.contains('pris')));   // une part pas prise : toujours en pointillés
const c11_der = {}, c11_tire = (cle, L) => { const i = pick(L.map((_, j) => j).filter(j => j !== c11_der[cle])); c11_der[cle] = i; return L[i]; };   // au défi : jamais deux fois de suite les mêmes nombres
const c11_te = n => n + (n > 1 ? ' tablettes entières' : ' tablette entière');
const c11_table = (b, n) => Array.from({length:n}, (_, i) => b*(i + 1)).join(', ');       // « 5, 10, 15 »
const c11_nomR = (r, b) => r ? r + ' ' + (r > 1 ? PL(b) : PART[b]) : 'rien';
/* un pari : il choisit, rien n'est jugé. C'est son propre geste qui répondra. Rend {v, h}. */
async function c11_pari(S, q, list, o){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; const L = o && o.fixe ? list : shuffle(list); S.bon = 'b';
  const r = await new Promise(res => { L.forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); if(L.some(x => x.h.replace(/<[^>]*>/g, '').length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }

/* des tablettes côte à côte, une par unité. o = {U, n (parts, un nombre ou une liste), y, h, noms}. set(ps, ns) : parts prises dans chaque tablette. */
function c11_rang(S, o){ const U = o.U, gap = U > 6 ? 5 : 10, X = o.x || 14, w = Math.min(o.wmax || 150, ((o.w || 312) - gap*(U - 1))/U), x0 = X + ((o.w || 312) - w*U - gap*(U - 1))/2, y = o.y, hh = o.h || 44, g = s('g'), sous = s('g'), nums = s('g'); S.svg.append(g, sous, nums);
  let ns = Array.isArray(o.n) ? o.n.slice() : Array(U).fill(o.n); const R = {g, w, hh, y, x:u => x0 + u*(w + gap), F:[], ps:Array(U).fill(0), touche:null,
    set(ps, n2){ if(n2) ns = n2.slice(); R.ps = ps.slice(); g.textContent = ''; R.F = []; nums.textContent = '';
      for(let u = 0; u < U; u++){ const F = barre({x:R.x(u), y, w, h:hh, n:ns[u]}); F.parts.forEach((part, i) => { const on = i < ps[u]; prendre(part, on); part.classList.toggle('c11vide', !on); }); F.g.addEventListener('click', () => R.touche && R.touche(u)); g.append(F.g); R.F.push(F);
        if(o.noms) g.append(tx(R.x(u) + w/2, y - 9, (typeof o.noms === 'string' ? o.noms + ' ' : w >= 62 ? 'Tablette ' : '') + (u + 1), 'etiq doux', 13));
        if(ps[u] && ps[u] === ns[u]) g.append(s('rect', {x:R.x(u) - 2.5, y:y - 3.5, width:w + 5, height:hh + 7, rx:9, class:'c11plein'})); } return R; },
    sous(L){ sous.textContent = ''; L.forEach((t, u) => { if(t !== '' && t !== undefined && t !== null) sous.append(tx(R.x(u) + w/2, y + hh + 24, t, 'etiq' + (/reste/.test(t) ? ' fh' : ''), /reste/.test(t) ? 16 : 18)); }); return R; },
    num(){ let c = 0; nums.textContent = ''; R.F.forEach((F, u) => F.parts.forEach((part, i) => { if(i < R.ps[u]) nums.append(tx(part.cx, part.cy + 5, ++c, 'numero', Math.min(17, part.w*.72))); })); nums.style.pointerEvents = 'none'; return R; }};
  return R.set(R.ps); }
/* a parts de 1/b, rangées dans des tablettes */
const c11_ps = (a, b, U) => Array.from({length:U}, (_, u) => Math.max(0, Math.min(b, a - u*b)));
function c11_pile(S, a, b, o){ o = o || {}; const U = Math.ceil(a/b), R = c11_rang(S, {U, n:b, y:o.y || 60, h:o.h || 52, noms:o.noms !== false, wmax:o.wmax}); R.set(c11_ps(a, b, U)); if(o.num) R.num(); return R; }

/* LE geste du chapitre : des morceaux en vrac en haut, des moules vides en bas.
   o.touche : il touche les morceaux un par un. Sinon : le compteur « tablettes », chaque + prend un paquet de b morceaux, et la liste b, 2b, 3b s'écrit dessous.
   Réussi quand toutes les tablettes entières possibles sont faites, et pas une de trop. */
function c11_tas(S, a, b, o){ o = o || {}; const q = Math.floor(a/b), r = a - q*b, U = q + 1, hh = 46, w = (312 - 10*(U - 1))/U, pw = w/b, pas = Math.max(pw + 7, 20), parL = Math.min(a, Math.floor(316/pas)), L = Math.ceil(a/parL), y0 = 34, yM = y0 + L*(hh + 12) + 30;
  c11_seul(S); cadre(S, 0, yM + hh + 36); S.svg.append(tx(14, 18, o.titre || 'En vrac', 'etiq doux g', 14)); const M = c11_rang(S, {U, n:b, y:yM, h:hh, noms:true}), G = s('g', {class:'barre c11tas'}), vus = s('g'); S.svg.append(G, vus);
  const P = Array.from({length:a}, () => { const p = s('g', {class:'part pris'}, s('rect', {x:-pw/2 + 1.5, y:-hh/2, width:Math.max(pw - 3, 3), height:hh, rx:Math.min(7, pw/3), class:'corps'}), s('rect', {x:-pw/2 + 5, y:-hh/2 + 6, width:Math.max(pw - 10, 0), height:hh - 12, rx:3, class:'relief'})); G.append(p); return p; });
  let ordre = [], n = 0, libre = true, fini = false;       // ordre : les morceaux déjà rangés · n : les tablettes demandées
  const place = () => { P.forEach((p, i) => { const k = ordre.indexOf(i); if(k >= 0){ const u = Math.floor(k/b), j = k % b; p.style.transform = `translate(${M.x(u) + pw*(j + .5)}px,${yM + hh/2}px)`; }
      else { const li = Math.floor(i/parL), n0 = li === L - 1 ? a - parL*(L - 1) : parL, co = i % parL; p.style.transform = `translate(${170 + (co - (n0 - 1)/2)*pas}px,${y0 + hh/2 + li*(hh + 12)}px) rotate(${[-5, 4, -2, 6, -4][i % 5]}deg)`; } });
    vus.textContent = ''; const pl = Math.floor(ordre.length/b); for(let u = 0; u < pl; u++) vus.append(s('rect', {x:M.x(u) - 2.5, y:yM - 3.5, width:M.w + 5, height:hh + 7, rx:9, class:'c11plein'}));
    const lab = Array.from({length:U}, (_, u) => u < pl ? (o.touche ? '' : String((u + 1)*b)) : ''); if(!o.touche && n > q) lab[q] = r ? `${U*b} : trop` : 'vide'; if(fini && r) lab[q] = 'le reste'; M.sous(lab); };
  const paq = k => { n = k; ordre = Array.from({length:Math.min(a, k*b)}, (_, i) => i); place(); };
  const A = {pleines:() => Math.floor(ordre.length/b), n:() => n, libres:() => a - ordre.length, M,
    ok:() => o.touche ? ordre.length >= q*b : n === q, gagne(){ o.touche ? paq(q) : c.set(q); }, rate(){ o.touche ? paq(q - 1) : c.set(q > 1 ? q - 1 : 0); }, hasard(){ o.touche ? paq(Math.floor(Math.random()*(q + 1))) : c.set(Math.floor(Math.random()*(q + 2))); },
    fige(){ libre = false; if(c) c.bloque(true); }, range(){ fini = true; ordre = P.map((_, i) => i); place(); cadre(S, yM - 26, yM + hh + 36); }};
  let c = null; if(o.touche){ S.svg.classList.add('touche'); P.forEach((p, i) => p.addEventListener('click', () => { if(!libre || ordre.includes(i)) return; ordre.push(i); place(); })); place(); } else c = S.compteur({min:0, max:q + 1, val:0, mot:'tablettes', on:paq});
  S.at = A; return A; }
/* les phrases de ce geste */
const c11_essaieTas = (S, A, a, b, but) => { const q = Math.floor(a/b); return essaie(S, A, {but,
  nomme:() => A.n() > q ? (a % b ? `${plu(A.n(), 'tablette')}, il faudrait ${A.n()*b} ${PL(b)}. Tu en as ${a}. La dernière n’est pas entière.` : 'La dernière est vide. Il n’y a plus de morceau.') : `Là : ${A.pleines() ? c11_te(A.pleines()) : 'aucune tablette entière'}. Il reste ${A.libres()} morceaux en vrac. Tu peux en faire encore une.`,
  indice:`1 tablette entière, c’est ${b} ${PL(b)}. Continue tant qu’il en reste au moins ${b}.`, montre:`${c11_te(q)}. ` + (a % b ? 'Pas assez de morceaux pour une de plus.' : 'Et plus rien en vrac.')}); };

/* « Combien de fois b dans a ? » sans dessin : il fait avancer la liste b, 2b, 3b… et s'arrête avant de dépasser. */
function c11_liste(S, a, b){ const q = Math.floor(a/b), max = q + 1, w = Math.min(66, 316/max), x = k => 170 + (k - (max + 1)/2)*w, g = s('g'); c11_seul(S); cadre(S, 0, 176); S.svg.append(fsvg(170, 32, a, b, 27), g); let n = 0;
  const maj = v => { n = v; g.textContent = ''; for(let k = 1; k <= n; k++){ const trop = k*b > a; g.append(s('rect', {x:x(k) - w/2 + 5, y:92, width:w - 10, height:42, rx:9, class:trop ? 'c11trop' : 'saut'}), tx(x(k), 121, k*b, 'etiq', 22), tx(x(k), 156, trop ? 'trop' : k === 1 ? '1 entier' : k + (w > 58 ? ' entiers' : ''), 'etiq doux', 12.5)); if(k > 1) g.append(tx(x(k) - w/2, 84, '+ ' + b, 'etiq doux', 14)); } };
  const c = S.compteur({min:0, max, val:0, mot:'fois ' + b, on:maj}), A = {n:() => n, ok:() => n === q, gagne(){ c.set(q); }, rate(){ c.set(q - 1); }, hasard(){ c.set(Math.floor(Math.random()*(max + 1))); }, fige(){ c.bloque(true); }}; S.at = A; return A; }
const c11_essaieListe = (S, A, a, b, but) => { const q = Math.floor(a/b); return essaie(S, A, {but,
  nomme:() => A.n() > q ? `${A.n()*b}, c’est plus que ${a}. Reviens d’un cran.` : `Tu es à ${A.n()*b}. Encore ${b} : ${A.n()*b + b}. Ça ne dépasse pas ${a}.`,
  indice:`Avance de ${b} en ${b} : ${c11_table(b, q + 1)}. Arrête-toi juste avant de dépasser ${a}.`, montre:`${c11_table(b, q)}. Après, ${q*b + b} : trop.`}); };

/* au défi : la flèche de l'élève reste, en gris, avec « toi » du côté opposé à la bonne place */
const c11_toi = (S, xx, xb, y) => { const c = xb > xx && xx > 45 ? -1 : xb < xx && xx < 295 ? 1 : xx < 170 ? 1 : -1; S.svg.append(s('g', {transform:`translate(${xx},0)`}, s('path', {d:`M0,${y - 14} l-11,-18 l22,0Z`, class:'c11gris'}), s('circle', {cx:0, cy:y - 43, r:13, class:'c11gris'})), tx(xx + c*30, y - 37, 'toi', 'etiq doux', 17)); };
/* la ligne des nombres. o = {max, n, but, barre, depart, ici (où écrire la fraction lue)}. Les fractions s'y plantent en petits drapeaux (drapeau), la zone entre deux nombres se colorie (zone). */
function c11_ligne(S, o){ c11_seul(S); const X0 = 26, W = 288, U = o.max, haut = !!o.barre, y = haut ? 176 : 122, pv = v => X0 + W*v/U, sv = S.svg, gz = s('g'), g = s('g', {class:'ligne'}), gt = s('g'), gs = s('g'), gf = s('g'), gb = s('g'), gi = s('g'), gp = s('g'); let n = o.n, i = o.depart || 0, libre = true, but = o.but, clair = false;
  sv.append(gz, g, gb, gs, gp, gf, gi); g.append(s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'}), gt); cadre(S, 0, y + (o.sous ? 88 : 48));
  const bars = []; if(haut) for(let u = 0; u < U; u++) { const x = pv(u) + 4, w = W/U - 8; gb.append(tx(x + w/2, 32, 'Tablette ' + (u + 1), 'etiq doux', 12.5)); bars.push({x, w, G:s('g')}); gb.append(bars[u].G); }
  const fleche = s('g', {class:'curseur'}, s('path', {d:`M0,${y - 14} l-11,-18 l22,0Z`}), s('circle', {cx:0, cy:y - 43, r:13}));
  const traits = () => { gt.textContent = ''; for(let k = 0; k <= U*n; k++){ const maj = k % n === 0, d = maj ? 13 : n > 16 ? 5 : 7; gt.append(s('line', {x1:pv(k/n), y1:y - d, x2:pv(k/n), y2:y + d, class:maj ? 'tmaj' : 'tmin'})); if(maj) gt.append(tx(pv(k/n), y + 36, k/n, 'etiq', 19)); } };
  const maj = () => { fleche.setAttribute('transform', `translate(${pv(i/n)},0)`); bars.forEach((B, u) => { B.G.textContent = ''; const F = barre({x:B.x, y:42, w:B.w, h:46, n}), k = Math.max(0, Math.min(n, i - u*n)); F.parts.forEach((part, j) => { prendre(part, j < k); part.classList.toggle('c11vide', j >= k); }); B.G.append(F.g);
      if(k === n) B.G.append(s('rect', {x:B.x - 2.5, y:38.5, width:B.w + 5, height:53, rx:9, class:'c11plein'})); if(clair) F.parts.forEach((part, j) => { if(j < k) B.G.append(tx(part.cx, part.cy + 6, u*n + j + 1, 'numero', 16)); }); });
    if(clair){ gs.textContent = ''; for(let k = 1; k <= U*n; k++) gs.append(tx(pv((k - .5)/n), y + 22, k, 'etiq' + (k <= i ? ' fh' : ' doux'), 13)); } if(o.ici){ gi.textContent = ''; gi.append(tx(o.ici - 32, 36, 'ici :', 'etiq doux', 15), fsvg(o.ici, 30, i, n, 24)); } };
  traits(); if(!o.fixe){ g.append(fleche); S.glisse(x => { if(!libre) return; i = Math.max(0, Math.min(U*n, Math.round((x - X0)/W*U*n))); maj(); }); } maj();
  const A = {i:() => i, n:() => n, y, pv, pose(k, m){ if(m && m !== n){ n = m; traits(); } i = k; maj(); }, coupe(m){ i = Math.round(i*m/n); n = m; traits(); maj(); }, numerote(){ clair = true; maj(); }, efface(){ clair = false; gs.textContent = ''; maj(); }, vise(b){ but = b; libre = true; },
    drapeau(a, b, lab, cls){ const v = b ? a/b : a, xx = pv(v); gf.append(s('line', {x1:xx, y1:y - 10, x2:xx, y2:haut ? y - 50 : 62, class:'mi'}), lab || !b ? tx(xx, haut ? y - 58 : 48, lab || a, 'etiq ' + (cls || ''), 21) : fsvg(xx, haut ? y - 74 : 30, a, b, 21)); return A; },
    zone(v1, v2){ gz.append(s('rect', {x:pv(v1), y:y - 12, width:pv(v2) - pv(v1), height:24, class:'c11zone'})); return A; },
    sous(L, z){ gs.textContent = ''; L.forEach(([a, b, t]) => gs.append(t !== undefined ? tx(pv(a/b), y + 62, t, 'etiq doux', z || 17) : fsvg(pv(a/b), y + 62, a, b, z || 17))); return A; },
    points(L){ gp.textContent = ''; L.forEach(([a, b]) => gp.append(s('circle', {cx:pv(a/b), cy:y, r:n > 16 ? 3.6 : 5.5, class:'c11pt'}))); return A; },
    ok:() => i === but, gagne(){ A.pose(but); }, rate(){ A.pose(but > 1 ? but - 1 : but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*(U*n + 1))); }, fige(){ libre = false; lie.sale(); },
    /* au défi : sa place reste, en gris ; la flèche va à la bonne */
    corrige(){ const xx = pv(i/n); A.gagne(); c11_toi(S, xx, pv(i/n), y); }};
  S.at = A; return A; }

/* chercher une fraction entre f1 et f2 : il recoupe la ligne lui-même (compteur), puis il glisse la flèche. Toute bonne place est acceptée. sauf : une place déjà trouvée. */
function c11_cherche(S, f1, f2, base, o){ o = o || {}; const v1 = f1[0]/f1[1], v2 = f2[0]/f2[1], sauf = o.sauf;
  const L = c11_ligne(S, {max:1, n:base, sous:true, ici:v1 + v2 < 1.1 ? 308 : 54}); L.zone(v1, v2); [f1, f2].forEach(f => f[0] === f[1] ? L.drapeau(1) : L.drapeau(f[0], f[1])); if(sauf) L.points([sauf]);
  const bornes = () => L.sous([[v1*L.n(), L.n()], [v2*L.n(), L.n()]]), dedans = (i, n) => i/n > v1 + 1e-9 && i/n < v2 - 1e-9 && !(sauf && i*sauf[1] === sauf[0]*n);
  const c = S.compteur({min:1, max:4, val:1, mot:'', on:k => { L.coupe(base*k); bornes(); }}), txt = $('nparts').nextSibling, ecrit = () => { const k = L.n()/base; $('nparts').textContent = L.n(); txt.textContent = 'parts'; if(k > 1){ txt.textContent = ''; txt.append(h('span', {class:'c11coupe'}, `parts : chaque ${PART[base]} coupé en ${k}`)); } }, set0 = c.set; ecrit();
  ['moins', 'plus'].forEach(id => $(id).addEventListener('click', ecrit)); const pose = (i, k) => { set0(k); ecrit(); L.pose(i); };
  const bon = () => { for(let k = 2; k <= 4; k++) for(let i = 1; i < base*k; i++) if(dedans(i, base*k)) return [i, k]; };
  const A = Object.assign({}, L, {base, ok:() => dedans(L.i(), L.n()), gagne(){ pose(...bon()); }, rate(){ pose(Math.round(v1*base*2), 2); }, hasard(){ const k = 1 + Math.floor(Math.random()*4); pose(Math.floor(Math.random()*(base*k + 1)), k); }, fige(){ L.fige(); c.bloque(true); ecrit(); },
    corrige(){ const xx = L.pv(L.i()/L.n()); A.gagne(); c11_toi(S, xx, L.pv(L.i()/L.n()), L.y); },
    ou:() => { const i = L.i(), n = L.n(), v = i/n, D = f => f[0] === f[1] ? '1' : fr(f[0], f[1]); if(n === base) return `Avec ${n} parts, aucun trait entre ${D(f1)} et ${D(f2)}. Recoupe d’abord, avec +.`;
      if(sauf && i*sauf[1] === sauf[0]*n) return `Là, c’est ${frp(i, n, '.')} Tu l’as déjà trouvée.`;
      return Math.abs(v - v1) < 1e-9 ? `Là, c’est ${fr(i, n)} : c’est ${D(f1)} tout juste. Va un peu plus loin.` : Math.abs(v - v2) < 1e-9 ? `Là, c’est ${fr(i, n)} : c’est déjà ${D(f2)}. Reviens un peu.` : `Là, c’est ${frp(i, n, '.')} ${v < v1 ? 'Trop à gauche.' : 'Trop à droite.'} Vise la zone orange.`; }}); S.at = A; return A; }
const c11_D = f => f[0] === f[1] ? '1' : fr(f[0], f[1]);
const c11_essaieEntre = (S, A, f1, f2, but) => essaie(S, A, {but, nomme:A.ou, indice:() => `Recoupe avec + jusqu’à voir des traits dans la zone orange. Puis glisse la flèche sur un de ces traits.`, montre:'Un trait dans la zone orange : entre les deux.'});
const c11_bilan = (A, f1, f2) => { const n = A.n(), i = A.i(); return `${fr(i, n)} est entre ${c11_D(f1)} et ${c11_D(f2)}. Regarde en bas de la ligne : ${i} est entre ${Math.round(f1[0]*n/f1[1])} et ${Math.round(f2[0]*n/f2[1])}.`; };

/* une carafe : un bec, une anse, pas de bouchon */
function c11_carafe(o){ const g = s('g', {class:'bouteille'}), H = 2*o.r, W = o.r*.9, x = o.cx - W/2 - 4, y = o.cy - o.r, yb = o.cy + o.r, ph = (H*.84 - 4)/o.n, parts = [];
  for(let i = 0; i < o.n; i++){ const p = s('g', {class:'part'}, s('rect', {x:x + 3.5, y:yb - 3 - (i + 1)*ph + 1, width:W - 7, height:ph - 2, rx:4, class:'corps'})); g.append(p); parts.push(p); }
  g.append(s('path', {class:'c11verre', d:`M${x - 9},${y + 2} L${x},${y + H*.12} V${yb - 8} q0,8 8,8 H${x + W - 8} q8,0 8,-8 V${y + 2} Z`}), s('path', {class:'c11verre', d:`M${x + W},${y + H*.2} h7 q9,0 9,10 V${y + H*.6} q0,10 -9,10 h-7`})); return {g, parts}; }
/* « 1 carafe : 5 verres », dessiné ; et dessous, ce qu'il faut */
function c11_table5(S){ cadre(S, 0, 204); const C = c11_carafe({cx:66, cy:72, r:56, n:5}); C.parts.forEach(q => prendre(q)); S.svg.append(C.g, tx(66, 152, '1 carafe', 'etiq', 17), tx(128, 84, ':', 'etiq', 28), tx(234, 152, '5 verres', 'etiq', 17), tx(170, 192, '12 personnes : 12 verres', 'etiq', 21));
  for(let i = 0; i < 5; i++){ const x = 146 + i*37; S.svg.append(s('g', {class:'bouteille'}, s('g', {class:'part pris'}, s('path', {class:'corps', d:`M${x + 2.5},${72} h23 l-2.5,36 h-18Z`})), s('path', {class:'c11verre', d:`M${x},${62} l4,48 h20 l4,-48`}))); } }

/* des horloges d'une heure (quarts d'heure), ou des bouteilles d'un litre (demi-litres), qu'on remplit part par part */
function c11_objets(S, o){ const {U, b, forme} = o, r = U > 2 ? 47 : 66, cy = 84, pas = U > 2 ? 108 : 160, g = s('g'); S.svg.append(g); cadre(S, 0, 194);
  const R = {k:0, set(k){ R.k = k; g.textContent = ''; for(let u = 0; u < U; u++){ const cx = 170 + (u - (U - 1)/2)*pas, p = Math.max(0, Math.min(b, k - u*b));
      if(forme === 'horloge'){ const H = s('g', {class:'horloge'}, s('circle', {cx, cy, r, class:'cadran'})); if(p) H.append(s('path', {d:arc(cx, cy, r - 3, -Math.PI/2, -Math.PI/2 + p/b*2*Math.PI), class:'hpart'}));
        for(let j = 0; j < (u < (o.nets || 0) ? 0 : b); j++){ const a = j*2*Math.PI/b; H.append(s('line', {x1:cx, y1:cy, x2:cx + (r - 3)*Math.sin(a), y2:cy - (r - 3)*Math.cos(a), class:'hcoupe'})); }
        for(let j = 0; j < 12; j++){ const a = j*Math.PI/6; H.append(s('line', {x1:cx + (r - 7)*Math.sin(a), y1:cy - (r - 7)*Math.cos(a), x2:cx + (r - 1)*Math.sin(a), y2:cy - (r - 1)*Math.cos(a)})); } g.append(H); }
      else { const B = (forme === 'carafe' ? c11_carafe : bouteille)({cx, cy, r:r + 8, n:b}); B.parts.forEach((part, j) => { prendre(part, j < p); part.classList.toggle('c11vide', j >= p); }); g.append(B.g); }
      g.append(tx(cx, 180, p === b ? o.plein : p ? (o.noms ? o.noms[p] : '') : forme === 'horloge' ? '' : 'vide', 'etiq', U > 2 ? 15 : 17)); } return R; }}; return R.set(0); }
/* parier, puis compter soi-même, puis lire la réponse */
async function c11_vie(S, o){ c11_vide(S); S.svg.append(tx(170, 96, o.titre, 'etiq', o.z || 30)); cadre(S, 50, 130); const P = await c11_pari(S, o.q, o.opts); c11_vide(S); const R = c11_objets(S, o), c = S.compteur({min:0, max:o.U*o.b, val:0, mot:o.mots, on:k => R.set(k)});
  const A = {ok:() => R.k === o.a, gagne(){ c.set(o.a); }, rate(){ c.set(o.a - 1); }, hasard(){ c.set(Math.floor(Math.random()*(o.U*o.b + 1))); }, fige(){ c.bloque(true); }}; S.at = A;
  await essaie(S, A, {but:`Ton pari : ${P.h}. Vérifie avec + : ${o.geste}`, nomme:() => `Là : ${plu(R.k, o.un)}${o.de || ''}. Il en faut ${o.a}.`, indice:`Appuie sur +, et compte jusqu’à ${o.a}.`, montre:o.montre});
  c11_outils(); S.ask(o.dit); S.note((P.v === 'b' ? 'Oui. ' : `Regarde. Ton pari : ${P.h}. `) + (P.v !== 'b' && o.non[P.v] || o.oui), P.v !== 'b'); await S.suite(); }

/* ───────── les pages ───────── */
const CMX = [
  /* 1. Il parie devant 7 demis en vrac. Il refait les tablettes lui-même, morceau par morceau. Le mot « reste » et le signe + viennent après. */
  sc([], async S => { const T = () => c11_tas(S, 7, 2, {touche:true, titre:'7 demi-tablettes, en vrac'}); let A = T(); A.fige(); S.at = null;
    const P = await c11_pari(S, '7 demi-tablettes de chocolat. Ça fait combien de tablettes ? Parie !', [{h:'3 tablettes et demie', v:'b'}, {h:'7 tablettes', v:'x1'}, {h:'2 tablettes et 7 morceaux', v:'x2'}]);
    c11_vide(S); A = T(); await c11_essaieTas(S, A, 7, 2, `Ton pari : ${P.h}. Vérifie : touche les morceaux. Fais des tablettes entières.`); A.range();
    S.ask('3 tablettes entières. Et il reste 1 demi.');
    S.note(P.v === 'b' ? 'Oui. Il faut 2 demis pour 1 tablette. Le dernier demi est tout seul : c’est le reste.' : `Regarde. Ton pari : ${P.h}. ` + (P.v === 'x1' ? 'Mais il faut 2 demis pour faire 1 tablette. Le dernier demi est tout seul : c’est le reste.' : 'Mais les morceaux sont déjà dans les tablettes : on ne les compte pas 2 fois. Il reste 1 seul demi.'), P.v !== 'b'); await S.suite(); c11_net();
    $('vif').className = 'gros'; S.vif(`${fr(7, 2)}= ${c11_mix(3, 1, 2)}`); S.ask(`3 tablettes et ${fr(1, 2)}, ça s’écrit ${c11_mix(3, 1, 2, '.')}`); S.note(`Le signe + veut dire « et ». ${fr(7, 2)}, c’était : 7 demis. Le même chocolat, deux écritures.`); await S.suite(); }),

  /* Quand ça tombe juste : pas de reste. Il prend des paquets avec le compteur ; la liste s'écrit dessous. */
  sc([], async S => { for(const [a, b, titre] of [[6, 2, '6 demis, en vrac'], [8, 4, '8 quarts, en vrac']]){ const q = a/b; if(b > 2) c11_vide(S); const A = c11_tas(S, a, b, {titre});
      await c11_essaieTas(S, A, a, b, b === 2 ? '6 demis. Fais des tablettes entières avec +. Arrête-toi quand tu ne peux plus.' : 'Maintenant 8 quarts. Combien de tablettes entières ?'); c11_outils();
      await quest(S, {q:'Il reste combien de morceaux en vrac ?', opts:[{h:'Aucun', v:'b'}, {h:'1', v:'x1'}, {h:String(b), v:'x2'}], fixe:true, oui:`${q} tablettes entières, et rien en vrac. Ça tombe juste.`, non:() => `Regarde en haut : plus aucun morceau. Tout est dans les ${q} tablettes. Ça tombe juste.`});
      A.range(); $('vif').className = 'gros'; S.vif(c11_eg(fr(a, b), q)); S.ask(`${a} ${PL(b)}, c’est ${q}. Un nombre entier.`); S.note(b === 2 ? 'Des fois, il y a un reste. Des fois, il n’y en a pas.' : `Pas de reste : on n’écrit rien après le ${q}.`); await S.suite(); c11_net(); } }, undefined, 'juste'),

  /* 2. La même quantité sur la ligne. Le compte n'est plus écrit : c'est lui qui compte, puis lui qui dit combien d'entiers il a remplis. */
  sc([p('a', 'Combien de demis', 3, 7, 7)], async (S, v) => { const a = v.a, q = Math.floor(a/2); let e = 0; const A = c11_ligne(S, {max:4, n:2, but:a, barre:true});
    await essaie(S, A, {but:`Glisse la flèche jusqu’à ${frp(a, 2, '.')} Un petit pas, c’est un demi.`, nomme:() => { if(++e > 1) A.numerote(); return `Là : ${plu(A.i(), 'demi')}. Il en faut ${a}.`; }, indice:() => { A.numerote(); return `J’ai numéroté les pas. Va jusqu’au numéro ${a}.`; }, montre:`${a} petits pas depuis 0.`});
    await quest(S, {q:'Regarde au-dessus. Combien de tablettes entières as-tu remplies ?', opts:[String(q), String(q + 1), String(a)], bon:String(q), oui:`${c11_te(q)}, et encore 1 demi.`, non:r => r === String(a) ? `${a}, ce sont les demis. Il en faut 2 pour une tablette entière : ça fait ${q}.` : `La tablette ${q + 1} n’est pas pleine : il manque un demi. ${c11_te(q)} seulement.`});
    A.efface(); await quest(S, {q:`Et sur la ligne ? ${fr(a, 2)} est entre quels gros nombres ?`, opts:[`${q} et ${q + 1}`, `${a} et ${a + 1}`, `${q - 1} et ${q}`], bon:`${q} et ${q + 1}`, oui:`On a dépassé ${q}. On n’est pas encore à ${q + 1}. ${c11_eg(fr(a, 2), c11_mix(q, 1, 2, '.'))}`,
      non:r => r.startsWith(a + ' ') ? `${a}, ce sont des demis, pas des entiers. La flèche est juste après ${q}.` : `La flèche a dépassé ${q}. Elle est entre ${q} et ${q + 1}.`}); },
    v => { if(v.a % 2 === 0) v.a++; }),

  /* Trois écritures pour le même endroit : 7/2, 3 + 1/2, 3,5. Et 7,2 est ailleurs, bien plus loin. */
  sc([], async S => { const dix = async () => { cadre(S, 26, 196); const g = s('g'); const t = tx(170, 144, 'La dernière tablette, en grand : un demi', 'etiq doux', 14); S.svg.append(t, g); for(const n of [2, 10]){ g.textContent = ''; if(n > 2) t.textContent = 'En grand : un demi, c’est 5 dixièmes'; const F = barre({x:30, y:152, w:280, h:36, n}); F.parts.forEach((part, i) => { prendre(part, i < n/2); part.classList.toggle('c11vide', i >= n/2); }); g.append(F.g); await S.wait(450); } }; let R; const pose = q => { c11_seul(S); cadre(S, 26, 146); R = c11_rang(S, {U:q + 1, n:[...Array(q).fill(1), 2], y:62, h:56, noms:q < 5}); R.set([...Array(q).fill(1), 1]); };
    pose(3); $('vif').className = 'gros'; S.vif(`${fr(7, 2)}= ${c11_mix(3, 1, 2)}`);
    await quest(S, {q:'3 tablettes et demie. Avec une virgule, ça s’écrit…', opts:[{h:'3,5', v:'b'}, {h:'3,2', v:'x1'}, {h:'7,2', v:'x2'}], apres:dix, oui:'Le demi, coupé en dixièmes : 5 dixièmes. Donc 3 entiers et 5 dixièmes : 3,5.',
      non:r => r === 'x1' ? 'Après la virgule, on compte des dixièmes. Un demi, c’est 5 dixièmes. Donc 3,5.' : '7,2, ce serait 7 tablettes entières, et un peu plus. Ici, 3 entières et un demi. Un demi, c’est 5 dixièmes : 3,5.'});
    c11_vide(S); const L = c11_ligne(S, {max:8, n:2, fixe:true}); L.drapeau(7, 2); S.at = null;
    await quest(S, {q:`Voici ${fr(7, 2)} sur la ligne : 3,5. Et 7,2, où est-il ?`, opts:[{h:'Juste après 7', v:'b'}, {h:'Au même endroit', v:'x1'}, {h:'Entre 3 et 4', v:'x2'}], apres:() => L.drapeau(7.2, 0, '7,2'),
      oui:`7,2 : 7 entiers et 2 dixièmes. ${fr(7, 2)} : 7 demis, donc 3 entiers et demi. Le trait de fraction n’est pas une virgule.`, non:() => `7,2, c’est 7 entiers et 2 dixièmes : bien plus loin. ${fr(7, 2)}, c’est 3 et demi. Le trait de fraction n’est pas une virgule.`});
    c11_vide(S); pose(5); $('vif').className = 'gros'; S.vif(fr(11, 2));
    await quest(S, {q:`À toi. ${fr(11, 2)} avec une virgule, c’est…`, opts:[{h:'5,5', v:'b'}, {h:'11,2', v:'x1'}, {h:'5,2', v:'x2'}], apres:async () => { await dix(); S.vif(`${fr(11, 2)}= <span class="nw">${c11_mix(5, 1, 2)} = 5,5</span>`); }, oui:'5 tablettes entières, et un demi. Un demi, c’est 0,5. Donc 5,5.',
      non:r => r === 'x1' ? '11,2, ce serait 11 tablettes entières. Ici, 5 entières et un demi. Un demi, c’est 5 dixièmes : 5,5.' : 'Le reste est un demi. Un demi, c’est 5 dixièmes : 0,5. Donc 5,5.'}); }, undefined, 'trois'),

  /* 3. Dans l'autre sens. Les tablettes sont entières ; c'est lui qui les coupe, une par une. Puis il compte. */
  sc([], async S => { const P = await (async () => { c11_seul(S); c11_coupe(S, 2, 3, 4).fige(); S.at = null; return c11_pari(S, 'Voici 2 tablettes entières, et 3 quarts. Si tout est en quarts, ça fait… Parie !', [{h:fr(11, 4), v:'b'}, {h:fr(5, 4), v:'x1'}, {h:fr(23, 4), v:'x2'}]); })();
    c11_vide(S); const A = c11_coupe(S, 2, 3, 4);
    await quest(S, {q:'On veut des quarts partout. 1 tablette entière, c’est combien de quarts ?', opts:['4', '1', '2'], bon:'4', oui:'Un quart : on coupe en 4. Donc 4 quarts dans 1 tablette.'}); S.at = A;
    await c11_essaieCoupe(S, A, 2, 4, 'Coupe les 2 tablettes entières en quarts : touche-les.');
    await quest(S, {q:'Compte tous les quarts. Il y en a…', opts:['11', '5', '7'], bon:'11', apres:() => A.R.num(), oui:'4, et encore 4 : 8. Et encore 3 : 11 quarts.', non:r => r === '5' ? 'Une tablette entière, ce n’est pas 1 quart : c’est 4 quarts. 4, 8, et encore 3 : 11.' : '2 tablettes entières : 4 et 4, donc 8 quarts. Et encore 3 : 11.'});
    $('vif').className = 'gros'; S.vif(`<span class="nw">${c11_mix(2, 3, 4)} = ${fr(11, 4)}</span>`); S.ask(`8 quarts et 3 quarts : 11 quarts.`);
    if(P.v === 'x2'){ cadre(S, 26, 238); S.svg.append(tx(170, 172, '23 quarts, ce serait :', 'etiq doux', 15)); c11_rang(S, {U:6, n:4, y:184, h:36}).set(c11_ps(23, 4, 6)); }
    S.note(P.v === 'b' ? `Oui. Le 2 compte des tablettes. Il cache 8 quarts.` : P.v === 'x1' ? `Regarde. Ton pari : ${P.h}. 2 et 3, ça fait 5. Mais le 2 compte des tablettes, pas des quarts. Il cache 8 quarts.` : `Regarde. Ton pari : ${P.h}. 2 et 3 ne se collent pas. 23 quarts, ce serait presque 6 tablettes.`, P.v !== 'b'); await S.suite(); }),

  /* Encore deux, seul : il coupe, puis il écrit la fraction. */
  sc([], async S => { await tours(S, [[1, 3, 5], [2, 2, 3]], async ([q, r, b]) => { const n = q*b + r; c11_seul(S); const A = c11_coupe(S, q, r, b); $('vif').className = 'gros'; S.vif(c11_mix(q, r, b));
    await c11_essaieCoupe(S, A, q, b, `${c11_te(q)} et ${r} ${PL(b)}. ${q > 1 ? 'Coupe les tablettes entières' : 'Coupe la tablette entière'} en ${PL(b)} : touche-${q > 1 ? 'les' : 'la'}.`);
    await quest(S, {q:`${c11_mix(q, r, b, ',')} en une seule fraction, c’est…`, opts:[{h:fr(n, b), v:'b'}, {h:fr(q + r, b), v:'x1'}, {h:fr(q*10 + r, b), v:'x2'}], apres:() => { A.R.num(); S.vif(c11_eg(c11_mix(q, r, b), fr(n, b))); },
      oui:`${c11_te(q)} : ${q*b} ${PL(b)}. Et encore ${r} : ${n} ${PL(b)}. Le bas reste ${b}.`, non:x => x === 'x1' ? `Tu as peut-être fait ${q} et ${r}. Mais ${c11_te(q)}, c’est ${q*b} ${PL(b)}. Et encore ${r} : ${n}.` : `${q} et ${r} ne se collent pas. ${q*b} ${PL(b)}, et encore ${r} : ${n}.`}); });
    S.ask('Ce que tu viens de faire, en une phrase :'); S.note('Combien de tiers dans les 2 entiers ? 3, 6. J’ajoute les 2 en plus : 8. Le 8 va en haut. Le bas ne change pas.'); await S.suite();
    /* la même chose sans dessin : au défi, il n'y en aura pas */
    c11_vide(S); cadre(S, 30, 130); S.svg.append(pExpr(['2 +', [2, 5]], 170, 80, 46, 300));
    await quest(S, {q:'Sans dessin, maintenant. 2 entiers, ça fait combien de cinquièmes ?', opts:['10', '2', '7'], bon:'10', oui:'1 entier : 5 cinquièmes. 2 entiers : 5, 10.', non:x => x === '2' ? '2, ce sont les entiers. Dans chaque entier, il y a 5 cinquièmes : 5, 10.' : '2 fois 5, pas 2 et 5. Compte : 5, 10.'});
    await quest(S, {q:`10 cinquièmes. Alors ${c11_mix(2, 2, 5, ',')} en une seule fraction, c’est…`, opts:[{h:fr(12, 5), v:'b'}, {h:fr(4, 5), v:'x1'}, {h:fr(22, 5), v:'x2'}], apres:() => { S.svg.textContent = ''; cadre(S, 26, 146); c11_pile(S, 12, 5, {y:62, h:52, num:true}); $('vif').className = 'gros'; S.vif(c11_eg(c11_mix(2, 2, 5), fr(12, 5))); },
      oui:'10 cinquièmes, et encore 2 : 12. Le bas reste 5.', non:x => x === 'x1' ? 'Le premier 2 compte des entiers : 10 cinquièmes. Et encore 2 : 12.' : '2 et 2 ne se collent pas. 10 cinquièmes, et encore 2 : 12.'}); }, undefined, 'retour2'),

  /* 4. La méthode, faite à la main : 17 cinquièmes en vrac, des paquets de 5. Il s'arrête quand 20, c'est trop. La phrase vient après. */
  sc([], async S => { const A = c11_tas(S, 17, 5, {titre:'17 cinquièmes. 5 cinquièmes : 1 tablette.'});
    await c11_essaieTas(S, A, 17, 5, `Voici ${frp(17, 5, '.')} Fais des tablettes entières avec +. Arrête-toi quand tu ne peux plus.`); c11_outils();
    await quest(S, {q:'3 tablettes entières : 5, 10, 15. Il reste combien de cinquièmes en vrac ?', opts:['2', '5', '3'], bon:'2', apres:() => A.range(), oui:'17, c’est 15 et encore 2. Il reste 2 cinquièmes.', non:() => 'Compte les morceaux encore en vrac : il y en a 2. De 15 à 17 : 2 aussi.'});
    await quest(S, {q:`Alors ${frp(17, 5, ',')} c’est…`, opts:[{h:c11_mix(3, 2, 5), v:'b'}, {h:'17,5', v:'x1'}, {h:c11_mix(5, 2, 17), v:'x2'}], apres:() => { $('vif').className = 'gros'; S.vif(c11_eg(fr(17, 5), c11_mix(3, 2, 5))); }, oui:'3 entiers, et 2 cinquièmes. Les morceaux sont toujours des cinquièmes.',
      non:r => r === 'x1' ? '17,5, ce serait 17 tablettes entières et demie. Regarde : il y en a 3, et 2 cinquièmes. Le trait n’est pas une virgule.' : 'Les morceaux sont des cinquièmes : le bas reste 5. Et il y a 3 tablettes entières, pas 5.'});
    S.ask('Ce que tu viens de faire, en une phrase :'); S.note('Dans 17, combien de fois 5 ? 3 fois. Il reste 2. Le nombre de fois : ce sont les entiers. Le reste va en haut. Le bas ne change pas.'); await S.suite(); }),

  /* La même chose sans morceaux : la liste suffit. Trois fois, dont une qui tombe juste. */
  sc([], S => tours(S, [[14, 3], [19, 5], [20, 5]], async ([a, b]) => { const q = Math.floor(a/b), r = a % b, A = c11_liste(S, a, b);
    await c11_essaieListe(S, A, a, b, a === 14 ? `Sans dessin. Dans 14, combien de fois 3 ? Avance de 3 en 3, avec +. Arrête-toi avant de dépasser 14.` : `Dans ${a}, combien de fois ${b} ?`); c11_outils();
    const fini = () => { S.svg.textContent = ''; cadre(S, 26, 146); c11_pile(S, a, b, {y:62, h:52}); $('vif').className = 'gros'; S.vif(c11_eg(fr(a, b), c11_mix(q, r, b))); };
    if(a === 14) await quest(S, {q:'4 fois 3 : 12. De 12 à 14, il reste…', opts:['2', '3', '4'], bon:'2', oui:'14, c’est 12 et encore 2. Il reste 2 tiers.', non:() => '12, puis 13, 14 : 2 de plus. Il reste 2 tiers.'});
    await quest(S, {q:`Alors ${frp(a, b, ',')} c’est…`, opts:r ? [{h:c11_mix(q, r, b), v:'b'}, {h:c11_mix(r, q, b), v:'x1'}, {h:`${a},${b}`, v:'x2'}] : [{h:String(q), v:'b'}, {h:c11_mix(q, 1, b), v:'x1'}, {h:`${a},${b}`, v:'x2'}], apres:fini,
      oui:r ? `${q} fois ${b} : ${q*b}. Donc ${q} entiers. Il reste ${c11_nomR(r, b)}.` : `${q} fois ${b} : ${a}, pile. Pas de reste. ${q} entiers, c’est tout.`,
      non:x => x === 'x2' ? `${a},${b}, ce serait ${a} entiers. Le trait n’est pas une virgule. ${q} fois ${b} : ${q*b}. Donc ${q} entiers${r ? `, et ${c11_nomR(r, b)}` : ', pile'}.` : r ? `Tu as échangé les deux. Le nombre de fois, ${q} : ce sont les entiers. Le reste, ${r}, va en haut.` : `${q} fois ${b} : ${a}, pile. Il ne reste rien. Donc juste ${q}.`}); }), undefined, 'seul'),

  /* 5. Encadrer, avec une table qu'il ne connaît pas : la liste le sauve. 7, 14, 21, 28 s'écrivent sous 1, 2, 3, 4. */
  sc([], async S => { const A = c11_liste(S, 22, 7);
    await c11_essaieListe(S, A, 22, 7, 'Dans 22, combien de fois 7 ? Tu ne sais pas la table de 7 ? Appuie sur + : la liste s’écrit toute seule.'); c11_outils();
    c11_vide(S); const L = c11_ligne(S, {max:4, n:7, fixe:true, sous:true}); S.at = null; L.sous([1, 2, 3, 4].map(k => [k, 1, 7*k])); S.svg.append(tx(170, 202, 'le nombre de septièmes', 'etiq doux', 14));
    await quest(S, {q:`Sous la ligne : les septièmes, comptés par 7. ${fr(22, 7)} est entre…`, opts:['3 et 4', '2 et 3', '22 et 23'], bon:'3 et 4', apres:() => { [0, 1, 2].forEach(k => L.zone(k + .06, k + .94)); L.drapeau(22, 7); }, oui:'21 septièmes : 3 entiers. 28 septièmes : 4 entiers. 22 est entre 21 et 28.',
      non:r => r === '22 et 23' ? '22, ce sont des septièmes : de petits morceaux. 21 septièmes font seulement 3 entiers. 22 : juste après 3.' : '3 entiers, c’est 21 septièmes. 22 a déjà dépassé 21. Donc juste après 3.'});
    await quest(S, {q:`21 septièmes font 3 entiers. ${frp(22, 7, ',')} c’est donc…`, opts:[{h:c11_mix(3, 1, 7), v:'b'}, {h:c11_mix(3, 22, 7), v:'x1'}, {h:'22,7', v:'x2'}], oui:'22, c’est 21 et encore 1. Il reste 1 septième.',
      non:r => r === 'x1' ? '21 septièmes sont déjà dans les 3 entiers. De 21 à 22, il en reste 1 seul.' : '22,7, ce serait 22 entiers. Le trait n’est pas une virgule. Ici : 3 entiers, et 1 septième.'}); }),

  /* 6. Entre deux fractions. Il parie. En quarts, elles se touchent. Il recoupe, il compte, il recoupe encore : 1, 3, 7… */
  sc([], async S => { const L = c11_ligne(S, {max:1, n:1, fixe:true, sous:true}); S.at = null;
    S.ask('Tu sais sortir les entiers. On change de sujet.'); S.note('Deuxième étape : trouver une fraction entre deux autres.'); await S.suite(); c11_net(); L.zone(.5, .75).drapeau(1, 2).drapeau(3, 4);
    const P = await c11_pari(S, `Entre ${fr(1, 2)} et ${frp(3, 4, ',')} dans la zone orange, y a-t-il d’autres fractions ? Parie !`, [{h:'Non, aucune', v:'x1'}, {h:'Oui, une seule', v:'x2'}, {h:'Oui, autant qu’on veut', v:'b'}], {fixe:true});
    await quest(S, {q:`Pour comparer : les mêmes parts. ${frp(1, 2, ',')} en quarts, c’est…`, opts:[{h:fr(2, 4), v:'b'}, {h:fr(1, 4), v:'x1'}, {h:fr(3, 4), v:'x2'}], apres:() => { L.coupe(4); L.sous([[2, 4], [3, 4]]); }, oui:'2 quarts, puis 3 quarts : deux traits voisins. Aucun trait entre les deux. Pour l’instant !', non:() => `La moitié de 4, c’est 2 : ${frp(2, 4, '.')} Regarde la ligne : 2 quarts et 3 quarts se suivent. Aucun trait entre les deux. Pour l’instant !`});
    S.ask('En quarts, on ne voit rien entre les deux. Coupe chaque quart en 2.'); await S.bouton('Couper en 2'); L.coupe(8); await S.wait(450); L.sous([]);
    await quest(S, {q:'8 parts maintenant. Combien de traits à l’intérieur de la zone orange ?', opts:['0', '1', '2'], bon:'1', fixe:true, apres:() => L.sous([[4, 8], [5, 8], [6, 8]]).points([[5, 8]]), oui:`Un trait : ${frp(5, 8, '.')} Et ${c11_eg(fr(1, 2), frp(4, 8, ','))} ${c11_eg(fr(3, 4), frp(6, 8, '.'))}`, non:() => `Les bords ne comptent pas : ce sont ${fr(1, 2)} et ${frp(3, 4, '.')} Entre les deux, il y a ${frp(5, 8, '.')}`});
    S.ask('Coupe encore chaque part en 2.'); await S.bouton('Couper en 2'); L.coupe(16); L.sous([]).points([]); await S.wait(450);
    await quest(S, {q:'16 parts. Combien de traits à l’intérieur, maintenant ?', opts:['1', '3', '5'], bon:'3', fixe:true, apres:() => L.sous([8, 9, 10, 11, 12].map(k => [k, 16]), 13).points([9, 10, 11].map(k => [k, 16])), oui:'Il y en avait 1. Il y en a 3. En bas, tu lis leurs noms.', non:() => `Les bords ne comptent pas. Compte les points orange : il y en a 3. En bas, tu lis leurs noms.`});
    S.ask('Et encore une fois.'); await S.bouton('Couper en 2'); L.coupe(32); await S.wait(450); L.sous([]).points(Array.from({length:7}, (_, k) => [17 + k, 32]));
    S.ask(`1, puis 3, puis 7. On peut toujours recouper.`); S.note(P.v === 'b' ? 'Oui. Chaque fois qu’on recoupe, de nouvelles fractions arrivent. Ça ne s’arrête jamais.' : P.v === 'x1' ? 'Regarde. Ton pari : aucune. En quarts, on ne voyait rien. Mais en recoupant, de nouvelles fractions arrivent. Autant qu’on veut.' : 'Regarde. Ton pari : une seule. La première fois, oui. Mais en recoupant, il en arrive d’autres. Autant qu’on veut.', P.v !== 'b'); await S.suite(); }),

  /* 7. À lui : une autre paire. Il choisit la coupe et la place. Puis il en trouve une deuxième. */
  sc([], async S => { const f1 = [1, 4], f2 = [1, 2]; let A = c11_cherche(S, f1, f2, 4);
    await c11_essaieEntre(S, A, f1, f2, `Trouve une fraction <span class="nw">entre ${fr(1, 4)} et ${frp(1, 2, '.')}</span> Recoupe avec +, puis glisse la flèche.`); S.note(c11_bilan(A, f1, f2)); await S.suite(); const un = [A.i(), A.n()];
    c11_vide(S); A = c11_cherche(S, f1, f2, 4, {sauf:un}); await c11_essaieEntre(S, A, f1, f2, `Tu as trouvé ${frp(un[0], un[1], '.')} Trouves-en une autre.`); S.note(c11_bilan(A, f1, f2)); await S.suite(); c11_net(); c11_outils();
    S.ask('Pour trouver une fraction entre deux autres :'); S.note('Je mets les mêmes parts. Rien entre les deux ? Je recoupe. Je prends un trait entre les deux.'); await S.suite(); }),

  /* Trois autres paires : des tiers, une borne entière, et deux bas différents. Puis choisir sans ligne, en comparant aux deux bords. */
  sc([], async S => { let A;
    for(const [f1, f2, base, but, fin] of [[[1, 3], [2, 3], 3, `Des tiers, maintenant. Trouve une fraction <span class="nw">entre ${fr(1, 3)} et ${frp(2, 3, '.')}</span>`, ` Le milieu, avec 6 parts, c’est ${c11_eg(fr(3, 6), frp(1, 2, '.'))}`],
      [[1, 2], [2, 2], 2, `Entre ${fr(1, 2)} et 1. Le 1, c’est toute la tablette. Trouve une fraction.`, ''],
      [[1, 3], [1, 2], 6, `Trouve une fraction <span class="nw">entre ${fr(1, 3)} et ${frp(1, 2, '.')}</span> Recoupe avec +, puis glisse la flèche.`, '']]){
      if(A) c11_vide(S); if(base === 6){ cadre(S, 0, 118); S.svg.append(fsvg(52, 34, 1, 3, 24), tx(196, 42, '3, 6, 9', 'etiq', 25), fsvg(52, 90, 1, 2, 24), tx(196, 98, '2, 4, 6, 8', 'etiq', 25));
        await quest(S, {q:`Avant : les mêmes parts pour ${fr(1, 3)} et ${frp(1, 2, '.')} Quel nombre est dans les deux listes ?`, opts:['6', '3', '4'], bon:'6', oui:`6 parts pour les deux : ${c11_eg(fr(1, 3), fr(2, 6))} et ${c11_eg(fr(1, 2), frp(3, 6, '.'))}`, non:x => `${x} est dans une seule liste. 6 est dans la liste de 3 et dans la liste de 2. On coupe en 6.`}); c11_vide(S); } A = c11_cherche(S, f1, f2, base); await c11_essaieEntre(S, A, f1, f2, but); S.note(c11_bilan(A, f1, f2) + fin); await S.suite(); }
    c11_vide(S); const L = c11_ligne(S, {max:1, n:2, fixe:true, sous:true}); S.at = null; L.zone(.5, 1).drapeau(1, 2);
    await quest(S, {q:`Et sans recouper ? Laquelle est entre ${fr(1, 2)} et 1 ?`, opts:[{h:fr(5, 6), v:'b'}, {h:fr(1, 6), v:'x1'}, {h:fr(7, 6), v:'x2'}], apres:() => { L.coupe(6); L.sous([[1, 6], [3, 6], [5, 6]]).points([[5, 6]]); }, oui:`${fr(5, 6)} : plus que la moitié, et moins que 1. On regarde les deux bords.`,
      non:r => r === 'x1' ? `${fr(1, 6)} : 1 part sur 6. C’est moins que la moitié : avant la zone. ${fr(5, 6)} est dedans.` : `${fr(7, 6)} : 7 parts, et 6 suffisent pour faire 1. C’est plus que 1 : après la zone. ${fr(5, 6)} est dedans.`}); }, undefined, 'tiers'),

  /* 8. Dans sa vie : il compte lui-même les quarts d'heure sur des horloges, il verse les demi-litres. */
  sc([], async S => {
    await c11_vie(S, {forme:'horloge', U:2, b:4, a:5, plein:'1 heure', noms:['', '1 quart d’heure', '2 quarts', '3 quarts'], titre:'5 quarts d’heure', q:'Tu attends 5 quarts d’heure. C’est… Parie !', opts:[{h:'1 heure et quart', v:'b'}, {h:'5 heures', v:'x1'}, {h:'1 heure 5 minutes', v:'x2'}],
      mots:'quarts d’heure', un:'quart', de:' d’heure', geste:'compte 5 quarts d’heure.', montre:'5 quarts d’heure : 1 tour entier, et 1 quart de plus.', dit:`1 heure, et encore 1 quart d’heure. ${c11_eg(fr(5, 4), c11_mix(1, 1, 4))}`,
      oui:'4 quarts d’heure font 1 heure. Il en reste 1.', non:{x1:'4 quarts d’heure font déjà 1 heure. 5 quarts, c’est à peine plus : 1 heure et quart.', x2:'Le reste, c’est 1 quart d’heure, pas 5 minutes. Un quart d’heure dure 15 minutes.'}});
    await c11_vie(S, {forme:'bouteille', U:2, b:2, a:3, plein:'1 litre', noms:['', 'un demi-litre'], titre:'3 demi-litres', q:'Une recette demande 3 demi-litres de lait. C’est… Parie !', opts:[{h:'1 litre et demi', v:'b'}, {h:'3 litres', v:'x1'}, {h:'3,2 litres', v:'x2'}],
      mots:'demi-litres', un:'demi-litre', geste:'verse 3 demi-litres. En orange : le lait.', montre:'1 bouteille pleine, et une demie.', dit:`1 litre et demi : 1,5 litre. ${c11_eg(fr(3, 2), c11_mix(1, 1, 2))}`,
      oui:'2 demi-litres font 1 litre. Il en reste 1.', non:{x1:'3 litres, ce serait 3 bouteilles pleines. 2 demi-litres font 1 litre. Il en reste 1.', x2:`${fr(3, 2)} n’est pas 3,2. Le trait n’est pas une virgule. 3 demis : 1 entier et demi.`}}); }),

  /* D'autres situations : un reste qui se dit plus simplement ; l'autre sens ; et un reste qui oblige à en prendre un de plus. */
  sc([], async S => {
    await c11_vie(S, {forme:'horloge', U:3, b:4, a:10, plein:'1 heure', noms:['', '1 quart', '2 quarts', '3 quarts'], titre:'10 quarts d’heure', q:'Un train met 10 quarts d’heure. C’est… Parie !', opts:[{h:'2 heures et demie', v:'b'}, {h:'10 heures', v:'x1'}, {h:'2 heures 2 minutes', v:'x2'}],
      mots:'quarts d’heure', un:'quart', de:' d’heure', geste:'compte 10 quarts d’heure.', montre:'2 tours entiers, et 2 quarts de plus.', dit:`2 heures et 2 quarts d’heure. <span class="nw">${fr(2, 4)} = ${frp(1, 2, ' :')}</span> 2 heures et demie.`,
      oui:`Le reste se dit plus simplement. ${c11_eg(fr(10, 4), c11_mix(2, 2, 4), c11_mix(2, 1, 2))}`, non:{x1:'4 quarts d’heure font 1 heure. 8 quarts : 2 heures. Il reste 2 quarts : une demi-heure.', x2:'Le reste, ce sont 2 quarts d’heure, pas 2 minutes. 2 quarts : une demi-heure.'}});
    c11_vide(S); let R = c11_objets(S, {forme:'horloge', U:3, b:4, nets:2, plein:'1 heure', noms:['', 'et quart']}); R.set(9);
    await quest(S, {q:'Un film dure 2 heures et quart. Combien de quarts d’heure ?', opts:['9', '3', '21'], bon:'9', apres:async () => { S.svg.textContent = ''; R = c11_objets(S, {forme:'horloge', U:3, b:4, plein:'4 quarts', noms:['', '1 quart']}); R.set(9); },
      oui:'2 heures : 4 quarts et 4 quarts, donc 8. Et encore 1 : 9.', non:r => r === '3' ? 'Une heure, ce n’est pas 1 quart : c’est 4 quarts. 2 heures : 8 quarts. Et encore 1 : 9.' : '2 et 1 ne se collent pas. 2 heures : 8 quarts. Et encore 1 : 9.'});
    c11_vide(S); c11_table5(S);
    await quest(S, {q:'Une carafe remplit 5 verres. 12 personnes veulent un verre. Il faut combien de carafes ?', opts:['3', '2', '12'], bon:'3', apres:() => { S.svg.textContent = ''; c11_objets(S, {forme:'carafe', U:3, b:5, plein:'5 verres', noms:['', '1 verre', '2 verres', '3 verres', '4 verres']}).set(12); },
      oui:'2 carafes : 10 verres. Il en manque 2. On prend une 3e carafe. Ici, le reste compte : 2 personnes attendent.', non:r => r === '2' ? '2 carafes : 10 verres seulement. Il reste 2 personnes sans verre. Il faut une 3e carafe.' : 'Une carafe suffit pour 5 personnes. 5, 10, 15 : avec 3 carafes, tout le monde boit.'}); }, undefined, 'vie2')
];
/* q tablettes entières pas encore coupées, et r parts de 1/b. Il touche une tablette entière : elle se coupe en b. Le compte s'écrit dessous. */
function c11_coupe(S, q, r, b){ c11_seul(S); cadre(S, 26, 150); const U = q + 1, R = c11_rang(S, {U, n:b, y:62, h:52, noms:true}); let fait = Array(q).fill(false), libre = true; S.svg.classList.add('touche');
  const maj = () => { R.set([...fait.map(x => x ? b : 1), r], [...fait.map(x => x ? b : 1), b]); let c = 0; R.sous([...fait.map(x => x ? String(c += b) : 'entière'), fait.every(Boolean) ? '' : `${c11_nomR(r, b)}`]); };
  R.touche = u => { if(!libre || u >= q || fait[u]) return; fait[u] = true; maj(); }; maj();
  const A = {R, n:() => fait.filter(Boolean).length, ok:() => fait.every(Boolean), gagne(){ fait.fill(true); maj(); }, rate(){ fait.fill(false); maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; }}; S.at = A; return A; }
const c11_essaieCoupe = (S, A, q, b, but) => essaie(S, A, {but, nomme:() => q === 1 ? 'La tablette est encore entière. Touche-la : elle se coupe.' : `Tu en as coupé ${A.n()} sur ${q}. Touche les tablettes marquées « entière ».`, indice:`Touche une tablette entière : elle se coupe en ${b}.`, montre:`Chaque tablette entière donne ${b} ${PL(b)}.`});

/* ───────── le défi : 8 questions, des nombres jamais vus dans la leçon ───────── */
const c11_place = async (S, A, but, pq, puis) => { S.ask(but); await S.bouton('Valider'); const ok = A.ok(); if(!ok){ S.pourquoi = pq; await S.wait(500); A.corrige(); if(puis) puis(); } A.fige(); return ok; };
const c11_dessin = (S, a, b) => { cadre(S, 26, 150); c11_pile(S, a, b, {y:62, h:52}); };
const DMX = [
  QD('Sortir les entiers d’une fraction', 3, S => { const [a, b] = c11_tire(1, [[9, 2], [7, 3], [11, 3], [13, 5], [9, 4]]), q = Math.floor(a/b), r = a % b;
    return qcm(S, {q:`${frp(a, b, ',')} c’est…`, opts:[{h:c11_mix(q, r, b), v:'b'}, {h:`${a},${b}`, v:'x1'}, {h:c11_mix(b, r, a), v:'x2'}], apres:() => c11_dessin(S, a, b),
      non:x => (x === 'x1' ? 'Le trait n’est pas une virgule. ' : 'Le bas ne change pas. ') + `Dans ${a}, combien de fois ${b} ? ${q} fois : ${q*b}. Il reste ${r}.`}); }),
  QD('Des entiers et un reste, en une seule fraction', 'retour2', S => { const [q, r, b] = c11_tire(2, [[4, 1, 4], [3, 1, 5], [1, 2, 3], [1, 4, 5]]), n = q*b + r;
    return qcm(S, {q:`${c11_mix(q, r, b, ',')} en une seule fraction, c’est…`, opts:[{h:fr(n, b), v:'b'}, {h:fr(q + r, b), v:'x1'}, {h:fr(q*10 + r, b), v:'x2'}], apres:() => c11_dessin(S, n, b),
      non:x => (x === 'x1' ? `Le ${q} compte des entiers, pas des ${PL(b)}. ` : `${q} et ${r} ne se collent pas. `) + `${plu(q, 'entier')} : ${q*b} ${PL(b)}. Et encore ${r} : ${n}.`}); }),
  QD('Placer une fraction plus grande que 1', 1, S => { const [a, b] = c11_tire(3, [[7, 4], [4, 3], [6, 5], [7, 5]]); const A = c11_ligne(S, {max:2, n:b, but:a, sous:true}); return c11_place(S, A, `Place ${fr(a, b)} sur la ligne.`, `1 entier : ${b} petits pas. Puis encore ${a - b} : ${a} petits pas. En gris : ta place.`, () => { A.numerote(); A.drapeau(a, b); }); }),
  QD('Entre quels entiers ?', 4, S => { const [a, b] = c11_tire(4, [[19, 4], [13, 3], [14, 5], [18, 5]]), q = Math.floor(a/b);
    return qcm(S, {q:`${fr(a, b)} est entre…`, opts:[{h:`${q} et ${q + 1}`, v:'b'}, {h:`${q - 1} et ${q}`, v:'x1'}, {h:`${a} et ${a + 1}`, v:'x2'}], apres:() => { const L = c11_ligne(S, {max:q + 1, n:b, fixe:true, sous:true}); S.at = null; L.sous(Array.from({length:q + 1}, (_, k) => [k + 1, 1, b*(k + 1)])).drapeau(a, b); },
      pq:`${c11_table(b, q + 1)} : ${q} entiers, c’est ${q*b} ${PL(b)}. ${q + 1} entiers, c’est ${q*b + b}. ${a} est entre les deux.`}); }),
  QD('Quand ça tombe juste', 'juste', S => { const [a, b] = c11_tire(5, [[12, 4], [10, 5], [9, 3], [10, 2], [15, 5]]), q = a/b;
    return qcm(S, {q:`${frp(a, b, ',')} c’est…`, opts:[{h:String(q), v:'b'}, {h:c11_mix(q, 1, b), v:'x1'}, {h:`${a},${b}`, v:'x2'}], apres:() => c11_dessin(S, a, b), pq:`${q} fois ${b} : ${a}, pile. Pas de reste. C’est ${q}, un nombre entier.`}); }),
  QD('Et demi : virgule 5', 'trois', S => { const a = c11_tire(6, [5, 13, 15]), q = (a - 1)/2;
    return qcm(S, {q:`${fr(a, 2)} avec une virgule, c’est…`, opts:[{h:q + ',5', v:'b'}, {h:a + ',2', v:'x1'}, {h:q + ',2', v:'x2'}], apres:() => c11_dessin(S, a, 2), pq:`${a} demis : ${q} entiers et un demi. Un demi, c’est 5 dixièmes : 0,5. Donc ${q},5.`}); }),
  QD('Une fraction entre deux autres', 'tiers', S => { const [f1, f2, b] = c11_tire(7, [[[1, 5], [2, 5], 5], [[3, 4], [4, 4], 4], [[2, 3], [3, 3], 3], [[2, 5], [3, 5], 5]]); return c11_place(S, c11_cherche(S, f1, f2, b), `Trouve une fraction <span class="nw">entre ${c11_D(f1)} et ${c11_D(f2)}.</span>`, `On recoupe avec +, puis on prend un trait dans la zone orange. En gris : ta place.`); }),
  QD('Les entiers et le reste, dans la vie', 'vie2', S => { const Q = c11_tire(8, [
      {q:'Tu marches 9 quarts d’heure. C’est…', o:['2 heures et quart', '9 heures', '2 heures 9 minutes'], d:{forme:'horloge', U:3, b:4, plein:'1 heure', noms:['', '1 quart']}, a:9, pq:'4 quarts d’heure font 1 heure. 8 quarts : 2 heures. Il en reste 1.'},
      {q:'Il faut 5 demi-litres d’eau. C’est…', o:['2 litres et demi', '5 litres', '5,2 litres'], d:{forme:'bouteille', U:3, b:2, plein:'1 litre', noms:['', 'un demi']}, a:5, pq:'2 demi-litres font 1 litre. 4 : 2 litres. Il en reste 1 : un demi-litre.'},
      {q:'Une boîte contient 4 œufs. Tu as besoin de 11 œufs. Combien de boîtes ?', o:['3', '2', '11'], p:[11, 4], pq:'2 boîtes : 8 œufs. Il en manque 3. Il faut une 3e boîte.'}]);
    return qcm(S, {q:Q.q, opts:Q.o, apres:() => Q.d ? c11_objets(S, Q.d).set(Q.a) : c11_rang(S, (cadre(S, 32, 146), {U:3, n:4, y:62, h:46, noms:'Boîte'})).set(c11_ps(...Q.p, 3)).sous(['4 œufs', '4 œufs', '3 œufs']), pq:Q.pq}); })
];

/* ───────── autour du pont et du Coup d'œil du moteur : ce qui manquait à ce chapitre, sans toucher au moteur ───────── */
const c11_autour = (S, plus) => new Proxy(S, {get:(t, k) => k in plus ? plus[k] : t[k], set:(t, k, v) => { t[k] = v; return true; }});
/* le pont : après « Regarde : c'est là », il refait le geste lui-même ; et les tablettes entières se coupent sous ses yeux quand on parle de quarts */
function c11_pont(f0, coupes){ const f = S => { let but = null, rates = 0; return f0(c11_autour(S, {
    async bouton(l){ const pr = S.bouton(l); if(l === 'Valider' && rates >= 2 && S.cible === but && S.at){ const m = h('button', {class:'second', id:'montre'}, 'Montre-moi'); m.onclick = () => { S.at.rate(); const b = $('ans').querySelector('.agir'); if(b) b.click(); }; $('ans').append(m); }
      await pr; const mm = $('montre'); if(mm) mm.remove(); if(l !== 'J’ai vu' || !S.at) return; const m = $('moins'); while(m && !m.disabled) m.click(); c11_net(); S.ask('À toi : refais-le.'); for(;;){ await S.bouton('Valider'); if(S.at.ok()) return; S.note('Pas encore. Les pas sont numérotés. Compte-les depuis 0.', true, true); } },
    /* à l'erreur : ce qui manque, dit avec le dessin du haut */
    note(html, info, garde){ if(/^Pas encore\./.test(html) && S.at && S.cible && !S.at.ok()){ if(S.cible !== but){ but = S.cible; rates = 0; } rates++; const k = S.at.k(), {k:K, n:b} = S.cible, ou = `Pas encore. Là, tu es à ${k} ${k > 1 ? 'petits pas' : 'petit pas'}. `;
        html = b === 3 ? ou + (rates < 2 ? `Compte les tiers orange du haut. Il ${k < K ? 'te manque des pas' : 'y a trop de pas'}.` : `En haut, il y a ${K} tiers orange. Va jusqu’au pas numéro ${K}.`)
          : rates < 2 ? ou + (k < K - 1 ? 'Tu n’as pas encore les 3 entiers. Va d’abord au 3.' : k < K ? 'Tu as les 3 entiers. Il manque le quart.' : 'C’est trop loin. 3 entiers, puis 1 seul quart.') : ou + '3 entiers : 4, 8, 12. Et encore 1 quart : va au pas numéro 13.'; }
      S.note(html, info, garde); },
    ask(html, muet){ S.ask(html, muet); c11_creux(S); const L = S.svg.querySelector('.pligne.fige');
      /* la fraction posée monte au-dessus des numéros de pas ; et les numéros s'effacent quand on demande « entre quels gros nombres » */
      if(L){ if(/gros nombres/.test(html)) L.querySelectorAll('.pnum').forEach(x => x.remove()); const q = L.lastElementChild; if(L.querySelector('.pl-curseur') !== q && q.tagName === 'g') q.setAttribute('transform', 'translate(0,-22)'); }
      const c = coupes.find(x => html.startsWith(x.q) && !html.includes('pfin')); if(c) (async () => { for(const V of c.vues){ await S.wait(550); const v = S.svg.querySelector('.pvu'); if(!v) return; v.replaceWith(pVu(V, {x:38, y:66, w:264, h:64})); c11_creux(S); } })().catch(() => {}); }})); };
  return Object.assign(f, {id:'pont', pont:f0.pont}); }
/* le Coup d'œil : à l'erreur, les deux nombres sont dessinés en tablettes, avec la raison ; à la fin, un bouton ramène à la page qui explique */
const C11_OEIL = (() => { const F = (a, b) => ({type:'ecrit', a, b, txt:[[a, b]]}), M = (q, r, b) => ({type:'ecrit', a:q*b + r, b, txt:[q + ' +', [r, b]]}), N = (t, a, b) => ({type:'ecrit', a, b, txt:t}), D = (a, b) => ({type:'barre', a, b, n:b});
  return [ // [à gauche, à droite, le nom, la raison, la page qui l'explique]
    [F(3, 2), N('1,5', 15, 10), '3/2 = 1,5', '3 demis : 1 entier et un demi. Un demi, c’est 0,5.', 'trois'], [F(7, 2), N('3,5', 35, 10), '7/2 = 3,5', '7 demis : 3 entiers et un demi. Un demi, c’est 0,5.', 'trois'], [F(5, 2), N('2,5', 25, 10), '5/2 = 2,5', '5 demis : 2 entiers et un demi. Un demi, c’est 0,5.', 'trois'],
    [F(15, 4), M(3, 3, 4), '15/4 = 3 + 3/4', '3 fois 4 : 12. Il reste 3 quarts.', 3], [F(11, 5), M(2, 1, 5), '11/5 = 2 + 1/5', '2 fois 5 : 10. Il reste 1 cinquième.', 3], [M(1, 1, 3), F(4, 3), '1 + 1/3 = 4/3', '1 entier : 3 tiers. Et encore 1 : 4 tiers.', 2],
    [F(16, 4), N('4', 4, 1), '16/4 = 4', '4 fois 4 : 16, pile. Pas de reste.', 'juste'], [F(6, 3), N('2', 2, 1), '6/3 = 2', '2 fois 3 : 6, pile. Pas de reste.', 'juste'], [F(14, 4), M(3, 1, 2), '14/4 = 3 + 1/2', '3 fois 4 : 12. Il reste 2 quarts : c’est un demi.', 'vie2'],
    [M(2, 3, 4), D(11, 4), '2 + 3/4 = 11/4', '2 tablettes entières, et 3 quarts.', 2], [F(8, 5), D(8, 5), '8/5 = 8/5', '8 cinquièmes : 5 font 1 entier. Il en reste 3.', 3], [M(3, 1, 3), D(10, 3), '3 + 1/3 = 10/3', '3 tablettes entières, et 1 tiers.', 3],
    [F(7, 2), N('7,2', 72, 10), '7/2 ≠ 7,2', '7 demis : 3 entiers et demi. 7,2 : 7 entiers et un peu plus. Le trait n’est pas une virgule.', 'trois'], [F(3, 2), N('3,2', 32, 10), '3/2 ≠ 3,2', '3 demis : 1 entier et demi. 3,2 : 3 entiers et un peu plus. Le trait n’est pas une virgule.', 'trois'],
    [F(15, 4), M(4, 3, 4), '15/4 ≠ 4 + 3/4', '4 fois 4 : 16. C’est trop. 15 quarts : 3 entiers, et 3 quarts.', 3], [F(11, 5), N('11,5', 115, 10), '11/5 ≠ 11,5', '11 cinquièmes : 2 entiers, et 1 cinquième. Le trait n’est pas une virgule.', 3],
    [M(1, 1, 3), F(11, 3), '1 + 1/3 ≠ 11/3', '1 et 1 ne se collent pas. 3 tiers, et encore 1 : 4 tiers.', 2], [M(2, 3, 4), F(5, 4), '2 + 3/4 ≠ 5/4', 'Le 2 compte des entiers : 8 quarts. Et encore 3 : 11 quarts.', 2], [F(16, 4), M(4, 1, 4), '16/4 ≠ 4 + 1/4', '4 fois 4 : 16, pile. Il ne reste rien.', 'juste'],
    [F(6, 3), N('6,3', 63, 10), '6/3 ≠ 6,3', '6 tiers : 2 entiers, pile. Le trait n’est pas une virgule.', 'juste'], [F(14, 4), M(4, 1, 4), '14/4 ≠ 4 + 1/4', '4 fois 4 : 16. C’est trop. 14 quarts : 3 entiers, et 2 quarts.', 3], [F(7, 2), M(4, 1, 2), '7/2 ≠ 4 + 1/2', '4 fois 2 : 8. C’est trop. 7 demis : 3 entiers, et 1 demi.', 3], [F(11, 5), M(2, 2, 5), '11/5 ≠ 2 + 2/5', '2 fois 5 : 10. Il reste 1 cinquième, pas 2.', 3], [F(6, 3), N('3', 3, 1), '6/3 ≠ 3', '6 tiers : 2 fois 3 tiers. Donc 2 entiers, pas 3.', 'juste'], [F(8, 5), D(5, 8), '8/5 ≠ 5/8', '8 cinquièmes : plus que 1 entier. Le dessin : moins que 1.', 1], [M(3, 1, 3), D(7, 3), '3 + 1/3 ≠ 7/3', 'Compte les tablettes pleines du dessin : 2, pas 3.', 2]]; })();
const C11_PAIRES = C11_OEIL.map(([g, d, nom, r, page]) => ({g, d, nom, r, page, pareil:nom.includes(' = ')}));
function c11_oeil(f0){ const f = S => { let rates = []; const val = x => /^\d+$/.test(String(x.txt)) ? [+x.txt, 1] : [x.a, x.b];
    const vers = pg => jouer(ici.ci, Math.max(0, CH[ici.ci].scenes.findIndex(X => X.id === pg)));
    return f0(c11_autour(S, {
      /* dans la question, une part pas prise est en pointillés, comme partout. À la fin : une paire par ligne, toutes à la même taille. */
      ask(html, muet){ S.ask(html, muet); c11_creux(S); if(S.q !== 'fin' || !rates.length) return; const sv = S.svg; sv.textContent = ''; cadre(S, 0, 52 + 48*Math.min(3, rates.length)); sv.append(tx(170, 34, S.pts + ' sur 10', 'etiq', 28));
        rates.slice(0, 3).forEach((p, i) => { const y = 80 + i*48; sv.append(nomSvg(118, y, p.nom.replace(' ≠ ', ' et '), 23), tx(278, y + 1, p.pareil ? 'pareil' : 'pas pareil', 'etiq doux', 18)); }); },
      note(html, info, garde){ const m = /pareil : (.*)\.$/.exec(html), p = m && C11_PAIRES.find(x => x.nom.replace(' ≠ ', ' et ') === m[1]);
        if(p){ rates.push(p); const sv = S.svg; sv.textContent = ''; const zoom = val(p.d)[1] === 10 && val(p.d)[0] % 10; cadre(S, 0, zoom ? 260 : 222); [p.g, p.d].forEach((x, i) => { const [a, b] = val(x), U = Math.ceil(a/b), dix = b === 10, y = i ? (zoom ? 146 : 160) : 48; sv.append(x.type === 'ecrit' ? pExpr(x.txt, 170, y - 24, 23, 300) : tx(170, y - 16, 'le dessin', 'etiq doux', 16));
            const R = c11_rang(S, {U, n:dix ? 1 : b, y:y + 10, h:36, wmax:96}).set(dix ? c11_ps(a, 10, U).map(k => k === 10 ? 1 : 0) : c11_ps(a, b, U));
            /* un nombre à virgule : ses dixièmes sont trop fins ici. La dernière tablette revient dessous, en grand. */
            if(dix && a % 10){ sv.append(s('g', {class:'barre'}, s('g', {class:'part pris'}, s('rect', {x:R.x(U - 1) + 1.5, y:y + 10, width:(R.w - 3)*(a % 10)/10, height:36, rx:3, class:'corps'}))), tx(170, 219, `La dernière, en grand : ${plu(a % 10, 'dixième')}`, 'etiq doux', 15)); const F = barre({x:30, y:229, w:280, h:28, n:10}); F.parts.forEach((q, j) => { prendre(q, j < a % 10); q.classList.toggle('c11vide', j >= a % 10); }); sv.append(F.g); } });
          S.note('Regarde. ' + (p.pareil ? 'C’était le même nombre. ' : 'Ce n’était pas le même nombre. ') + p.r, info, garde); return; }
        S.note(html, info, garde); if(/^Pour réussir/.test(html) && rates.length){ const pg = rates[0].page, b = h('button', {class:'second', id:'c11revoir'}, 'Revoir la leçon'); b.onclick = () => vers(pg); $('ans').append(b); rates = []; } }})); };
  return Object.assign(f, {id:'oeil', oeil:f0.oeil}); }

/* les mots que ce chapitre apporte */
lexAjoute('reste', '(?:le|un|de|du) reste', 'Le reste', 'Les morceaux qui ne suffisent pas pour faire une unité entière de plus. 7 demis : 3 tablettes entières, et il reste 1 demi.', g => { [0, 1, 2, 3].forEach(u => { const F = barre({x:8 + u*47, y:14, w:42, h:36, n:2}); F.parts.forEach((part, i) => { const on = u*2 + i < 7; prendre(part, on); part.classList.toggle('c11vide', !on); }); g.append(F.g); }); });
lexAjoute('cinquieme', 'cinquièmes?', 'Un cinquième', 'Tu coupes en 5 parts égales. Une part, c’est un cinquième.', ['b', 5, 1]);
lexAjoute('septieme', 'septièmes?', 'Un septième', 'Tu coupes en 7 parts égales. Une part, c’est un septième.', ['b', 7, 1]);
