/* ───────── les outils du chapitre 16 (préfixe c16_) ─────────
   Une couleur = un seul sens, dans tout le chapitre. Orange clair : ce que j'ai. Orange foncé : ce que j'en prends. Marron : le reste de la tablette.
   Pointillés : ce qui n'est plus là. Un seul dessin sert partout : la tablette en rangées et en colonnes. */
const C16_CSS = '.c16c{fill:var(--choco);stroke:var(--carte);stroke-width:2.4}.c16c.a{fill:#FBC08F}.c16c.x{fill:var(--haut)}.c16c.parti{fill:#F1EADB;stroke:var(--trait2);stroke-width:1.6;stroke-dasharray:5 4}'
  + '.c16c.blanc{fill:var(--carte);stroke:#BDB5A3;stroke-width:1}.c16c.blanc.a{fill:#FBC08F;stroke:#D9793A}.c16c.blanc.x{fill:var(--haut);stroke:var(--carte)}'
  + '.c16bord{fill:none;stroke:var(--encre);stroke-width:2.5;pointer-events:none}.c16cad{fill:none;stroke:var(--encre);stroke-width:4;pointer-events:none}.c16acc{fill:none;stroke-width:4;stroke-linecap:round}.c16acc.h{stroke:var(--pris)}.c16acc.g{stroke:var(--haut)}'
  + '.c16sac{fill:#FBC08F;stroke:var(--haut);stroke-width:2}.c16sac.x{fill:var(--pris)}.c16sac.off{fill:none;stroke:var(--trait2);stroke-dasharray:5 4}'
  + '.c16verre{fill:none;stroke:var(--encre);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.c16eau{fill:var(--pris)}.c16eau.off{fill:none;stroke:var(--trait2);stroke-width:1.6;stroke-dasharray:4 3}.c16grad{stroke:var(--encre);stroke-width:1.8}'
  + '.c16arc{fill:none;stroke:var(--haut);stroke-width:3;stroke-linecap:round}.etiq.c16n{fill:#fff;stroke-width:0;pointer-events:none}.etiq.c16k{stroke-width:0;pointer-events:none}'
  + '.c16mini{display:block;width:230px;max-width:100%;height:auto;margin:8px 0 2px}';
const c16_css = () => { if(typeof document !== 'undefined' && document.head && !$('c16css')) document.head.append(h('style', {id:'c16css'}, C16_CSS)); };
c16_css();
const c16_pose = (S, y0, y1) => { c16_css(); S.svg.classList.add('stable'); cadre(S, y0, y1); };
const c16_neuf = (S, y0, y1) => { S.vide(); c16_pose(S, y0, y1); };
const c16_net = () => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; };
const c16_dit = async (S, q, note) => { S.ask(q); if(note) S.note(note); await S.suite(); c16_net(); };
const c16_eg = (...t) => `<span class="nw">${t.join(' = ')}</span>`;
const c16_x = (f, g) => `${fr(...f)} × ${fr(...g)}`;
const c16_li = (b, n) => { const L = Array.from({length:n}, (_, i) => b*(i + 1)); return L.length < 2 ? L.join('') : L.slice(0, -2).join(', ') + (L.length > 2 ? ', ' : '') + L.slice(-2).join(',\u00a0'); };      // 4, 8, 12
/* une quantité trouvée : elle est donnée aux vues (droite, tablette…), seulement une fois que l'élève a répondu */
const c16_pub = (S, a, b, u) => { S.svg.querySelectorAll('.c16pub').forEach(x => x.remove()); const g = s('g', {class:'pubq c16pub'}); g.__q = () => ({a, b, u}); S.svg.append(g); lie.sale(); };
/* un pari : rien n'est jugé, c'est le geste qui répondra */
async function c16_pari(S, q, list, ordre){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'p0'; lie.pari = true; lie.sale();
  const r = await new Promise(res => { (ordre || list.map((_, i) => i)).forEach(i => { const b = h('button', {html:nb(list[i])}); b.dataset.v = 'p' + i; b.onclick = () => res(i); $('ans').append(b); }); if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; lie.pari = false; lie.sale(); $('ans').textContent = ''; $('ans').className = ''; return r; }

/* LA TABLETTE : b colonnes, d rangées. or(q) : cette colonne est à moi (orange clair). pris : les rangées que je prends (orange foncé).
   demi : seules mes colonnes (ou celles de coupes) sont coupées en rangées. parti : le reste a été mangé. num : 'x' numérote les cases foncées, 'tout' toutes les cases.
   cumul : ce qu'on dit en comptant rangée par rangée (4, 8, 12). cad : le bloc entouré [rangées, colonnes]. haut, gauche : une fraction [a, b], ou un texte. */
function c16_tab(S, o){ const T = Object.assign({x:52, y:58, w:240, h:168, b:1, a:0, d:1, num:'', cumul:null, cad:null, haut:null, gauche:null, clic:null, touche:null}, o), g = s('g'); T.pris = new Set(o.pris || []); if(!T.or) T.or = q => q < T.a; (o.dans || S.svg).append(g); T.g = g;
  T.maj = () => { g.textContent = ''; const cw = T.w/T.b, rh = T.h/T.d; let nx = 0;
    for(let r = 0; r < T.d; r++) for(let q = 0; q < T.b; q++){ const A = T.or(q), seul = T.demi && !(T.coupes ? T.coupes.has(q) : A); if(seul && r) continue; const X = A && (T.pris.has(r) || T.prisC && T.prisC(r, q)), hh = seul ? T.h : rh, x = T.x + q*cw, y = T.y + r*rh, cl = T.clic && T.clic(r, q);
      const c = s('rect', {x, y, width:cw, height:hh, rx:T.blanc ? 0 : 4, class:'c16c' + (T.blanc ? ' blanc' : '') + (X ? ' x' : A ? ' a' : T.parti ? ' parti' : '') + (cl ? ' part' : '')}); if(T.touche || T.clic) c.addEventListener('click', () => T.touche && T.touche(r, q)); g.append(c);
      const z = Math.min(20, cw*.5, hh*.62); if(T.num === 'tout' || T.num === 'x' && X){ nx++; g.append(tx(x + cw/2, y + hh/2 + z*.36, nx, 'etiq ' + (X || !A && !T.parti && !T.blanc ? 'c16n' : 'c16k'), z)); } }
    if(T.blanc) g.append(s('rect', {x:T.x, y:T.y, width:T.w, height:T.h, rx:2, class:'c16bord'}));
    if(T.cad) g.append(s('rect', {x:T.x - 1, y:T.y - 1, width:cw*T.cad[1] + 2, height:rh*T.cad[0] + 2, rx:6, class:'c16cad'}));
    if(T.cumul) T.cumul.forEach((t, r) => g.append(tx(T.x + T.w + 8, T.y + rh*(r + .5) + 7, t, 'etiq g', 19)));
    if(T.haut){ const m = T.x + T.w*T.a/T.b/2; g.append(Array.isArray(T.haut) ? fsvg(m, T.y - 34, T.haut[0], T.haut[1], 18) : tx(m, T.y - 16, T.haut, 'etiq', 18), s('path', {d:`M${T.x + 3},${T.y - 8} h${T.w*T.a/T.b - 6}`, class:'c16acc h'})); }
    if(T.gauche && T.pris.size){ const hy = rh*T.pris.size; g.append(Array.isArray(T.gauche) ? fsvg(T.x - 28, T.y + hy/2 - 4, T.gauche[0], T.gauche[1], 18) : tx(T.x - 28, T.y + hy/2 + 6, T.gauche, 'etiq fh', 17), s('path', {d:`M${T.x - 9},${T.y + 3} v${Math.max(1, hy - 6)}`, class:'c16acc g'})); } };
  T.maj(); return T; }
/* toucher n fois une case permise */
function c16_tape(S, T, peut, fait, n){ S.svg.classList.add('touche'); return new Promise(res => { let k = 0; T.clic = peut; T.touche = (r, q) => { if(!peut(r, q)) return; k++; fait(r, q, k);
  if(k >= (n || 1)){ T.clic = T.touche = null; S.svg.classList.remove('touche'); T.maj(); res(); } else T.maj(); }; T.maj(); }); }
/* un geste réglé par un compteur, puis validé */
async function c16_regle(S, o){ $('outils').hidden = false; let k = o.val || o.min; const cp = S.compteur({min:o.min, max:o.max, val:k, mot:o.mot, on:v => { k = v; o.on(v); }});
  const A = {k:() => k, ok:() => k === o.bon, gagne(){ cp.set(o.bon); }, rate(){ cp.set(o.faux); }, hasard(){ cp.set(o.min + Math.floor(Math.random()*(o.max - o.min + 1))); }, fige(){ cp.bloque(true); }}; S.at = A;
  let rates = 0;      // 1re erreur : ce qu'il a fait. Ensuite, le conseil reste : l'aide ne recule pas
  await essaie(S, A, {but:o.but, nomme:() => rates++ ? o.indice : o.nomme(k), indice:o.indice, montre:o.montre}); S.at = null; c16_net(); }

/* une part d'une part : il coupe en rangées, il touche les rangées qu'il prend. but = [combien prendre, en combien couper] */
function c16_colorie(S, [a, b], but, o){ o = o || {}; let libre = true; $('outils').hidden = false; const T = c16_tab(S, {a, b, haut:[a, b]}); S.svg.classList.add('touche');
  const maj = () => { T.gauche = o.sans ? null : [T.pris.size, T.d]; T.clic = T.touche = null; if(libre){ T.clic = (r, q) => T.or(q); T.touche = r => { T.pris.has(r) ? T.pris.delete(r) : T.pris.add(r); maj(); }; } T.maj(); };
  const cp = S.compteur({min:1, max:6, val:1, mot:'rangées', on:v => { T.d = v; T.pris.clear(); maj(); }}), [C, D] = but;
  const A = {T, c:() => T.pris.size, d:() => T.d, pose(d, c){ cp.set(d); T.pris = new Set(Array.from({length:c}, (_, i) => i)); maj(); }, ok:() => T.d === D && T.pris.size === C, gagne(){ A.pose(D, C); }, rate(){ A.pose(D, C > 1 ? C - 1 : 2); }, hasard(){ const d = 1 + Math.floor(Math.random()*6); A.pose(d, Math.floor(Math.random()*(d + 1))); },
    fige(){ libre = false; cp.bloque(true); S.svg.classList.remove('touche'); maj(); }};
  S.at = A; return A; }
/* les rangées prises remontent en haut : on peut alors les compter comme un bloc */
const c16_range = T => { T.pris = new Set(Array.from({length:T.pris.size}, (_, i) => i)); T.maj(); };

/* une bouteille de 1 litre, vue de face, graduée en n parts. set(k) : k parts pleines ; vide : parts parties (pointillés) ; num : numéro du premier */
function c16_verre(S, o){ const g = s('g'), V = {g, n:o.n, k:0, vide:0, num:0}, {x, y, w, h:H} = o; S.svg.append(g);
  V.maj = () => { g.textContent = ''; const e = H/V.n; if(o.clic) g.append(s('rect', {x, y:y - 6, width:w, height:H + 6, fill:'transparent'}));
    for(let i = 0; i < V.k + V.vide; i++){ const yy = y + H - (i + 1)*e; g.append(s('rect', {x:x + 3, y:yy + 1, width:w - 6, height:Math.max(1, e - 2), rx:2, class:'c16eau' + (i >= V.k ? ' off' : '')})); if(V.num && i < V.k){ const z = Math.min(17, e*.72); g.append(tx(x + w/2, yy + e/2 + z*.36, V.num + i, 'etiq c16k', z)); } }
    for(let i = 1; i < V.n; i++) g.append(s('line', {x1:x, y1:y + H - i*e, x2:x + w*.22, y2:y + H - i*e, class:'c16grad'}));
    g.append(s('path', {d:`M${x},${y - 8} V${y + H} H${x + w} V${y - 8}`, class:'c16verre'})); if(o.nom) g.append(tx(x + w/2, y + H + 20, o.nom, 'etiq doux', 15)); if(o.litre) g.append(s('line', {x1:x, y1:y, x2:x + w, y2:y, class:'c16grad', 'stroke-dasharray':'5 4'}), tx(x + w + 6, y + 6, '1 L', 'etiq g', 15)); };
  V.set = (k, vide) => { V.k = k; V.vide = vide || 0; V.maj(); return V; }; V.maj(); return V; }
/* k parts de b, rangées dans des tablettes entières ; une couleur sur deux par paquet de a : on voit les « fois » */
function c16_paquets(S, k, b, a, y){ const U = Math.ceil(k/b), gap = 12, w = Math.min(150, (300 - gap*(U - 1))/U), x0 = 170 - (U*w + (U - 1)*gap)/2, hh = 54;
  for(let u = 0; u < U; u++) c16_tab(S, {x:x0 + u*(w + gap), y, w, h:hh, b, or:q => u*b + q < k, prisC:(r, q) => Math.floor((u*b + q)/a) % 2 === 0});
  for(let i = 0; i < k; i++){ const u = Math.floor(i/b), q = i % b, z = Math.min(18, w/b*.6); S.svg.append(tx(x0 + u*(w + gap) + (q + .5)*w/b, y + hh/2 + z*.36, i + 1, 'etiq ' + (Math.floor(i/a) % 2 ? 'c16k' : 'c16n'), z)); } }
/* un calcul écrit en grand. Dessous, la béquille : une liste à lire. */
function c16_ecrit(S, J, listes){ S.svg.append(pExpr(J, 170, 58, 46, 310)); (listes || []).forEach((b, i) => S.svg.append(tx(170, 142 + i*32, `de ${b} en ${b} : ${c16_li(b, 5)}`, 'etiq doux', 18))); }
/* une bande : un prix, une longueur */
const c16_bande = (S, x, y, w, t, cls, H) => { const g = s('g', null, s('rect', {x, y, width:w, height:H || 46, rx:8, class:'c16sac ' + (cls || '')})); if(t) g.append(tx(x + w/2, y + (H || 46)/2 + 7, t, 'etiq', Math.min(20, w/(String(t).length*.62)))); S.svg.append(g); return g; };
