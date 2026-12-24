/* ───────── outils du chapitre 25 (préfixe c25_) ─────────
   Le fil : dans la vraie vie, personne ne dit quel calcul faire. 1. Qu'est-ce que je cherche ? 2. Que se passe-t-il dans l'histoire ? 3. Est-ce possible ?
   L'erreur visée partout : prendre les nombres de l'histoire et un mot (« de plus », « % »), et calculer sans se représenter ce qui se passe.
   Les dessins sont ceux des chapitres d'où vient l'idée : la bande d'un prix (19), la droite double (18), le chemin vers le billet (14), l'horloge (1), la pizza (11). */
const C25_CSS = `#scene.c25 .c25boite{fill:var(--carte);stroke:var(--trait2);stroke-width:2} #scene.c25 .c25boite.on{fill:#FFEBD8;stroke:var(--haut)} #scene.c25 .c25boite.manque{fill:none;stroke:var(--doux);stroke-dasharray:5 4} #scene.c25 .c25b{fill:var(--pris);stroke:var(--haut);stroke-width:1.4} #scene.c25 .c25b.plus{fill:var(--cent);stroke:#fff} #scene.c25 .c25b.off{fill:none;stroke:var(--doux);stroke-dasharray:3 3} #scene.c25 .c25b.tom{fill:var(--bas);stroke:#fff}
#scene.c25 .c25fl{fill:none;stroke:var(--haut);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round} #scene.c25 .c25fl.n{stroke:var(--cent)} #scene.c25 .c25axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round} #scene.c25 .c25t{stroke:var(--encre);stroke-width:2} #scene.c25 .c25t.z{stroke:var(--bas);stroke-width:4.5} #scene.c25 .c25pt{fill:var(--haut);stroke:#fff;stroke-width:3} #scene.c25 .c25pt.n{fill:var(--cent)} #scene.c25 .c25paq{fill:none;stroke:var(--encre);stroke-width:3}
#scene.c25 .c25papier{fill:#FFFDF6;stroke:var(--trait2);stroke-width:2} #scene.c25 .c25mur{fill:var(--carte);stroke:#BDB5A3;stroke-width:1.5} #scene.c25 .c25mur.p0{fill:var(--pris)} #scene.c25 .c25mur.p1{fill:var(--cent)} #scene.c25 .c25mur.p2{fill:var(--bas)} #scene.c25 .c25soleil{fill:#F7C948;stroke:#C98B3C;stroke-width:2} #scene.c25 .c25nuage{fill:#C6DCE6;stroke:var(--bas);stroke-width:2} #scene.c25 .c25goutte{stroke:var(--bas);stroke-width:3;stroke-linecap:round} #scene.c25 .c25toise{fill:#FFF2C9;stroke:#B98A4B;stroke-width:1.5}
#scene.c25 .c25x{stroke:var(--doux);stroke-width:2;stroke-dasharray:4 4} .c25ch{display:block;margin-top:7px;font-weight:700;color:var(--accent)} .c25rev{display:flex;flex-direction:column;gap:6px} .c25rev button{align-self:flex-start}`;
const c25_css = () => { if(typeof document === 'undefined' || !document.head) return; if(!$('c25css')) document.head.append(h('style', {id:'c25css'}, C25_CSS)); if(!$('c18css')) document.head.append(h('style', {id:'c18css'}, C18_CSS)); c14_css(); c19_css(); };
/* les vues liées restent au moteur (guide, 4 bis) : rien ici ne les coupe */
const c25_seul = S => { c25_css(); S.svg.classList.add('c25', 'c19', 'c18', 'stable'); };
const c25_vide = (S, y0, y1) => { S.vide(); c25_seul(S); if(y1) cadre(S, y0, y1); };
/* on change de dessin sans toucher au texte */
const c25_page = (S, y0, y1) => { S.svg.textContent = ''; S.svg.classList.remove('touche', 'drag'); c25_seul(S); if(y1) cadre(S, y0, y1); };
const c25_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
const c25_c = t => `<span class="nw">${t}</span>`;                                                      // un calcul ne se coupe jamais en fin de ligne
const c25_v = x => String(Math.round(x*100)/100).replace('.', ',');
const c25_E = c => c % 100 ? EURO(c) : c/100 + ' €';
/* trois réponses de 10 ou 11 signes ne tiennent pas côte à côte : on les empile (le moteur empile à partir de 12 signes) */
const c25_opt = L => { const lg = t => String(t).replace(/<[^>]*>/g, '').length, M = Math.max(...L.map(x => lg(x.h || x))); return (M >= 10 || (innerWidth < 390 && M >= 8) || L.some(x => /^\d{3} \D{5}/.test(x.h || x))) && M < 14 && L.length > 2 ? L.map(x => typeof x === 'string' ? (lg(x) === M ? x + '\u2060'.repeat(14 - M) : x) : x) : L; };
const c25_l = (pas, n) => Array.from({length:n}, (_, i) => c25_v(pas*(i + 1))).join(', ');
async function c25_dis(S, ask, note, ko){ S.ask(ask, !!note); if(note) S.note(note, ko); await S.suite(); c25_net(S); }
/* une question au milieu d'une page. non : [raison de la 2e réponse, raison de la 3e], suivies de la bonne raison. anime(ok, r) : le dessin prouve */
async function c25_q(S, o){ let P = null; const non = Array.isArray(o.non) ? r => (o.non[+r.slice(1) - 1] || '') + ' ' + o.oui : o.non;
  const r = await quest(S, Object.assign({}, o, {opts:o.bon ? o.opts : c25_opt(o.opts), non, apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c25_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. Rend 'b', 'x1' ou 'x2' */
async function c25_pari(S, q, list, fixe){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b'; const L = c25_opt(list).map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}));
  const r = await new Promise(res => { (fixe ? L : shuffle(L)).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x.v); $('ans').append(b); }); if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; c25_net(S); return r; }
/* un compteur. o = {min, max, pas, val, mot, mots, aff(x), on(x)} */
function c25_cpt(S, o){ let val = o.val || 0, bloc = false; const min = o.min || 0, pas = o.pas || 1, moins = h('button', {class:'rond', id:'moins', 'aria-label':'Moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'Plus : ' + o.mot}, '+'), out = h('output', {id:'nparts'}), m = h('small', null, o.mot);
  $('outils').hidden = false; $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, m), plus));
  const maj = () => { out.textContent = o.aff ? o.aff(val) : val; m.textContent = val > 1 && o.mots || o.mot; moins.disabled = bloc || val <= min; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(min, Math.min(o.max, x)); maj(); o.on(val); };
  moins.onclick = () => set(val - pas); plus.onclick = () => set(val + pas); maj(); o.on(val); return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; }
const c25_agit = (S, o, T) => { const c = c25_cpt(S, o), min = o.min || 0, pas = o.pas || 1; return S.at = {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon + pas : T.faux); }, hasard(){ c.set(min + pas*Math.floor(Math.random()*((o.max - min)/pas + 1))); }, fige(){ c.bloque(true); }, val:() => c.val}; };
async function c25_regle(S, o, T){ const A = c25_agit(S, o, T); await essaie(S, A, {but:T.but, nomme:() => T.nomme(A.val()), indice:T.indice, montre:T.montre}); S.at = null; c25_net(S); }
async function c25_geste(S, A, o){ S.at = A; await essaie(S, A, o); S.at = null; c25_net(S); }

/* ───── les dessins ───── */
/* des calculs écrits l'un sous l'autre, le dernier en orange */
const c25_lignes = (S, L, y, x) => { const z = Math.min(22, ...L.map(t => 560/t.length)); L.forEach((t, i) => S.svg.append(tx(x || 170, y + i*32, t, 'etiq' + (i === L.length - 1 ? ' fh' : ''), z))); };
/* des tas de billes dans des boîtes. L = [[combien, classe, étiquette], …] */
function c25_tas(S, L, y){ const col = 4, d = 21, W = 96, pas = Math.min(112, 330/L.length); L.forEach(([n, cls, lab], u) => { const x = 170 + (u - (L.length - 1)/2)*pas - W/2; S.svg.append(s('rect', {x, y, width:W, height:78, rx:12, class:'c25boite' + (cls === 'off' ? ' manque' : '')}));
    const r = Math.ceil(n/col); for(let i = 0; i < n; i++){ const k = Math.floor(i/col), m = Math.min(col, n - k*col); S.svg.append(s('circle', {cx:x + W/2 + (i % col - (m - 1)/2)*d, cy:y + 39 + (k - (r - 1)/2)*d, r:8, class:'c25b ' + (cls || '')})); } if(lab) S.svg.append(tx(x + W/2, y + 98, lab, 'etiq', 16)); }); }
/* une rangée de billes, et des places vides en pointillés au bout */
const c25_rang = (g, nomR, n, vide, y, cls) => { g.append(tx(12, y - 16, nomR, 'etiq g', 16)); for(let i = 0; i < n + vide; i++) g.append(s('circle', {cx:20 + i*19.5, cy:y, r:8, class:'c25b ' + (i < n ? cls || '' : 'off')})); };
/* LA bande : n parts, les k premières en orange. dans(i) : écrit dans la part. haut(i), bas(i) : écrit au bout de la part (centre : au milieu). paq : [taille, combien] entoure des paquets */
function c25_bande(S, o){ const g = s('g'), D = Object.assign({x:22, y:86, w:(o.haut || o.bas) && !o.centre && !o.paq ? 272 : 290, h:52, n:1, k:0, dans:null, haut:null, bas:null, centre:false, paq:null, t:'', b:''}, o); S.svg.append(g);
  D.draw = () => { g.textContent = ''; const F = barre({x:D.x, y:D.y, w:D.w, h:D.h, n:D.n}), pw = D.w/D.n; g.append(F.g); D.F = F;
    F.parts.forEach((q, i) => { prendre(q, i < D.k); const t = D.dans && D.dans(i); if(t){ const z = Math.max(9, Math.min(20, pw*.86/(String(t).length*.6))); g.append(tx(q.cx, q.cy + z*.36, t, 'numero', z)); }
      const px = D.centre ? q.cx : q.x0 + q.w, zz = Math.min(16, pw*.62); [[D.haut, D.y - 9], [D.bas, D.y + D.h + 19]].forEach(([f, y], r) => { const t2 = f && f(i); if(t2 !== null && t2 !== undefined && t2 !== '' && t2 !== false) g.append(tx(px, y, t2, 'etiq' + (r ? ' fh' : ''), D.paq ? 16 : Math.max(11, zz))); }); });
    if(D.paq) for(let j = 0; j < D.paq[1]; j++) g.append(s('rect', {x:D.x + j*D.paq[0]*pw, y:D.y - 5, width:D.paq[0]*pw, height:D.h + 10, rx:8, class:'c25paq'}));
    if(D.t) g.append(tx(D.x, D.y - (D.haut ? 32 : 14), D.t, 'etiq g', Math.min(17, 310/(D.t.length*.56)))); if(D.b) g.append(tx(170, D.y + D.h + (D.bas ? 50 : 32), D.b, 'etiq fh', Math.min(20, 330/(D.b.length*.56)))); return D; };
  D.met = x => { Object.assign(D, x); return D.draw(); }; return D.draw(); }
/* n boîtes côte à côte (un cahier, un paquet, un trajet…). dans(i), bas(i) : le compte qui monte. k boîtes allumées */
function c25_boites(S, o){ const g = s('g'), D = Object.assign({y:60, h:64, n:3, k:0, max:0, dans:() => '', bas:null, t:'', b:''}, o); S.svg.append(g);
  D.draw = () => { g.textContent = ''; const N = Math.max(D.n, D.max, 3), w = 318/N; for(let i = 0; i < D.n; i++){ const x = 170 + (i - (D.n - 1)/2)*w, L = String(D.dans(i)).split('|'), z = Math.min(18, (w - 12)/(Math.max(1, ...L.map(t => t.length))*.58)), c = D.bas && D.bas(i); g.append(s('rect', {x:x - w/2 + 3, y:D.y, width:w - 6, height:D.h, rx:10, class:'c25boite' + (i < D.k ? ' on' : '')}), ...L.map((t, j) => tx(x, D.y + D.h/2 + 6 + (j - (L.length - 1)/2)*21, t, 'etiq', z))); if(c) g.append(tx(x, D.y + D.h + 23, c, 'etiq fh', Math.min(17, w/(String(c).length*.56)))); }
    if(D.t) g.append(tx(170, D.y - 16, D.t, 'etiq', Math.min(18, 330/(D.t.length*.56)))); if(D.b) g.append(tx(170, D.y + D.h + 56, D.b, 'etiq fh', Math.min(20, 330/(D.b.length*.56)))); return D; };
  D.met = x => { Object.assign(D, x); return D.draw(); }; return D.draw(); }
/* des nombres écrits en colonnes, virgule sous virgule. L = [[nom, nombre, zéros ajoutés en orange], …] */
function c25_chiffres(S, L, y0){ const g = s('g'), P = 36, XV = 196; S.svg.append(g); const draw = Q => { g.textContent = ''; Q.forEach(([nomL, t, z], r) => { const y = y0 + r*62, [e, d = ''] = t.split(','); g.append(tx(14, y, nomL, 'etiq g', 17)); e.split('').forEach((c, i) => g.append(tx(XV - (e.length - i)*P + P/2 - 4, y, c, 'etiq', 36))); g.append(tx(XV + 2, y, ',', 'etiq', 38)); (d + '0'.repeat(z || 0)).split('').forEach((c, i) => g.append(tx(XV + i*P + P/2 + 6, y, c, 'etiq' + (i >= d.length ? ' fh' : ''), 36))); }); }; draw(L); return draw; }
/* une ligne qui passe par zéro. pts [[v, texte]], sauts [[de, vers, texte]] */
function c25_axe(S, o){ const X = 24, W = 292, y = o.y || 150, px = v => X + W*(v - o.min)/(o.max - o.min), g = s('g'); S.svg.append(g); g.append(s('line', {x1:X - 10, y1:y, x2:X + W + 10, y2:y, class:'c25axe'}));
  for(let v = o.min; v <= o.max; v += o.pas || 1) g.append(s('line', {x1:px(v), y1:y - (v ? 9 : 15), x2:px(v), y2:y + (v ? 9 : 15), class:'c25t' + (v ? '' : ' z')}), tx(px(v), y + 33, rel(v), 'etiq' + (v ? '' : ' fb'), 15));
  (o.sauts || []).forEach(([a, b, t]) => { const x1 = px(a), x2 = px(b), d = Math.sign(b - a), hh = Math.min(46, 18 + Math.abs(x2 - x1)*.28), n = (a + b)/2 < 0 ? ' n' : ''; g.append(s('path', {d:`M${x1 + 2*d},${y - 15} Q${(x1 + x2)/2},${y - 15 - 2*hh} ${x2 - 2*d},${y - 15}`, class:'c25fl' + n}), s('path', {d:`M${x2 - 12*d},${y - 19} L${x2 - 2*d},${y - 15} L${x2 - 2*d},${y - 27}`, class:'c25fl' + n}), tx((x1 + x2)/2, y - 24 - hh, t, 'etiq ' + (n ? 'fc' : 'fh'), 18)); });
  (o.pts || []).forEach(([v, t]) => g.append(s('circle', {cx:px(v), cy:y, r:9, class:'c25pt' + (v < 0 ? ' n' : '')}), t ? tx(Math.max(40, Math.min(300, px(v))), y + 56, t, 'etiq ' + (v < 0 ? 'fc' : 'fh'), 16) : s('g'))); return g; }
/* des horloges : q quarts d'heure, 4 par tour */
function c25_quarts(S, q, U){ const n = U || Math.max(1, Math.ceil(q/4)), r = n > 2 ? 46 : n > 1 ? 66 : 92; for(let u = 0; u < n; u++){ const cx = 170 + (u - (n - 1)/2)*(n > 2 ? 110 : 164), H = horloge(cx, 106, r); H.g.classList.remove('pubq'); H.coupe(4); for(let i = 0; i < Math.min(4, q - 4*u); i++) H.part(i, i + 1, 4, r > 50 ? '15' : ''); S.svg.append(H.g); const k = Math.max(0, Math.min(4, q - 4*u)); if(k) S.svg.append(tx(cx, 106 + r + 28, k === 4 ? '1 heure' : 15*k + ' minutes', 'etiq fh', 18)); } }
/* une seule horloge remplie de m minutes */
function c25_minutes(S, m, mot){ const H = horloge(170, 106, 92); H.g.classList.remove('pubq'); S.svg.append(H.g); if(m) H.balaye(m/60); H.aiguille(m/60); if(mot) S.svg.append(tx(170, 226, mot, 'etiq fh', 19)); }
/* p pizzas de b parts, a parts demandées. nu : aucune part comptée */
function c25_pizzas(S, a, b, p, nu){ const N = Math.max(p, 1), r = N > 4 ? 30 : N > 3 ? 38 : N > 2 ? 48 : 58, pas = Math.min(150, 326/N); if(!p) S.svg.append(tx(170, 90, 'aucune pizza', 'etiq doux', 18)); for(let u = 0; u < p; u++){ const P = pizza({cx:170 + (u - (N - 1)/2)*pas, cy:78, r, n:b}); P.parts.forEach((q, i) => prendre(q, !nu && u*b + i < a)); S.svg.append(P.g); if(!nu) S.svg.append(tx(170 + (u - (N - 1)/2)*pas, 78 + r + 24, String(b*(u + 1)), 'etiq fh', 18)); } }
/* la route : 1 heure en haut, les kilomètres en bas. n parts égales dans l'heure, k parts faites */
const c25_route = (S, v, n, k, o) => c25_bande(S, Object.assign({y:92, w:272, h:50, n, k, t:'1 heure : 60 minutes', dans:() => n > 1 && c25_v(v/n).length < 5 ? c25_v(v/n) + (n < 5 ? ' km' : '') : '', b:`1 heure : ${v} km`}, o || {}));
/* des bouteilles de 1 litre coupées en n, q parts versées */
function c25_litres(S, q, n, U){ for(let u = 0; u < U; u++){ const cx = 170 + (u - (U - 1)/2)*Math.min(130, 330/U), F = bouteille({cx, cy:112, r:88, n}); F.parts.forEach((p, i) => { prendre(p, u*n + i < q); if(u*n + i < q) S.svg.append(s('g')); }); S.svg.append(F.g); F.parts.forEach((p, i) => { if(u*n + i < q) S.svg.append(tx(p.cx, p.cy + 6, u*n + i + 1, 'numero', 16)); }); S.svg.append(tx(cx, 224, 'litre ' + (u + 1), 'etiq doux', 15)); } }
/* des jours : p jours de pluie sur n */
function c25_jours(S, p, n, paq){ const w = Math.min(64, 320/Math.min(n, 5)), rg = Math.ceil(n/5); for(let i = 0; i < n; i++){ const x = 170 + (i % 5 - (Math.min(n, 5) - 1)/2)*w, y = 52 + Math.floor(i/5)*78, pl = paq ? i % paq < p/(n/paq) : i < p; S.svg.append(pl ? s('g', null, s('path', {d:`M${x - 19},${y + 6} a10,10 0 0 1 4,-18 a14,14 0 0 1 26,-2 a10,10 0 0 1 6,20Z`, class:'c25nuage'}), ...[-9, 1, 11].map(d => s('line', {x1:x + d, y1:y + 12, x2:x + d - 4, y2:y + 22, class:'c25goutte'}))) : s('circle', {cx:x, cy:y, r:15, class:'c25soleil'})); }
  if(paq) for(let j = 0; j < rg; j++) S.svg.append(s('rect', {x:10, y:18 + j*78, width:320, height:68, rx:14, class:'c25paq'})); }
/* un ticket : des lignes « nom … prix ». Un prix vide = « ? » */
function c25_ticket(S, L){ const H = 26 + L.length*34; S.svg.append(s('rect', {x:36, y:12, width:268, height:H, rx:8, class:'c25papier'})); L.forEach(([a, b, on], i) => S.svg.append(tx(52, 45 + i*34, a, 'etiq g' + (on ? ' fh' : ''), 17), tx(288, 45 + i*34, b, 'etiq dr' + (on ? ' fh' : b === '?' ? ' doux' : ''), 18))); return H + 24; }
/* une étiquette de magasin : un seul prix, la taxe est dedans */
function c25_etiquette(S, nomE, prix){ S.svg.append(s('path', {d:'M84,24 H300 a10,10 0 0 1 10,10 V130 a10,10 0 0 1 -10,10 H84 L38,82 Z', class:'c25papier'}), s('circle', {cx:70, cy:82, r:8, class:'c25boite'}), tx(196, 58, nomE, 'etiq', 18), tx(196, 104, prix, 'etiq fh', 38), tx(196, 128, 'taxe comprise', 'etiq doux', 14)); }
/* la toise : de 1,40 m à 1,60 m, un trait par centimètre */
function c25_toise(S, a, k, lo, fin){ const X = 36, W = 268, y = 96, px = v => X + W*(v - lo)/20; S.svg.append(s('rect', {x:X - 28, y, width:W + 56, height:50, rx:6, class:'c25toise'})); for(let i = 0; i <= 20; i++){ const m = i % 10 === 0; S.svg.append(s('line', {x1:px(lo + i), y1:y, x2:px(lo + i), y2:y + (m ? 20 : i % 5 ? 9 : 14), class:'c25t'})); if(m) S.svg.append(tx(px(lo + i), y + 40, EURO(lo + i).replace(' €', ' m'), 'etiq', 15)); }
  for(let i = 0; i < k; i++) S.svg.append(s('path', {d:`M${px(a + i)},${y - 4} Q${px(a + i + .5)},${y - 24} ${px(a + i + 1)},${y - 4}`, class:'c25fl'}), tx(px(a + i + .5), y - 20, i + 1, 'etiq fh', 12)); S.svg.append(s('circle', {cx:px(a), cy:y - 4, r:6, class:'c25pt'}), tx(px(a), y + 74, 'avant : ' + EURO(a).replace(' €', ' m'), 'etiq', 16)); if(fin) S.svg.append(s('circle', {cx:px(a + k), cy:y - 4, r:8, class:'c25pt'}), tx(px(a + k), y - 44, fin, 'etiq fh', 20)); }
/* un prix qui baisse (moins) ou qui monte (plus) : la bande du chapitre 19, déjà remplie */
const c25_prix = (S, N, n, o) => c19_bande(S, Object.assign({haut:`Le prix : ${N} €`, base:o.plus ? 300*n/(n + o.plus) - 4 : 300, y:70, n, val:N/n}, o));

/* ───── les mots neufs de ce chapitre ───── */
lexAjoute('horstaxe', 'hors taxe', 'Le prix hors taxe', '« Hors » veut dire : sans. C’est le prix avant la taxe. Il faut encore l’ajouter.');
lexAjoute('tva', 'TVA', 'La TVA', 'C’est le nom de la taxe qu’on ajoute à presque tous les prix. Souvent, elle est de 20 %.');
lexAjoute('taxe', 'taxes?', 'Une taxe', 'Un peu d’argent ajouté au prix. Il va à l’État. Il paie les écoles, les routes, les hôpitaux.');
lexAjoute('kmh', 'km/h|kilomètres par heure', 'Kilomètres par heure', 'On écrit : km/h. 15 km/h, c’est 15 kilomètres en 1 heure.');
lexAjoute('vitesse', 'vitesses?', 'La vitesse', 'Elle dit combien de chemin tu fais en 1 heure.');
lexAjoute('metrecarre', 'mètres? carrés?', 'Un mètre carré', 'Un carré de 1 mètre de côté. On s’en sert pour dire si un mur est grand.');
lexAjoute('risque', 'risques?', 'Un risque', 'Ça peut arriver, mais ce n’est pas sûr. 20 % : à peu près 1 fois sur 5.');
