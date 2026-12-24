/* ───────── les outils du chapitre 9 (préfixe c09_) ───────── */
/* Les vues liées (droite, tableau) se taisent sur les pages de la leçon : chaque page dessine elle-même sa ligne, au moment où l'élève s'en sert. */
const C09_CSS = '.c09axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round}.c09or{stroke:var(--pris);stroke-width:10}.c09br{stroke:var(--choco);stroke-width:10;opacity:.82}'
  + '.etiq.c09o{fill:var(--haut)}.etiq.c09m{fill:var(--choco)}.etiq.c09b{fill:var(--bas)}.etiq.c09g{fill:var(--doux);opacity:.42}.etiq.c09v{fill:var(--ok)}.etiq.c09k{fill:#7A4E00}'
  + '.c09z{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}.c09z.on{fill:var(--infofond);stroke:var(--encre);stroke-width:2.5}'
  + '.c09tag{fill:var(--carte);stroke:var(--encre);stroke-width:2}.c09tag.ici{stroke:var(--bas);stroke-width:4}.c09trou{fill:var(--fond);stroke:var(--encre);stroke-width:1.5}'
  + '.c09bout{fill:#fff;fill-opacity:.01;stroke:none;pointer-events:all}.part.pris .c09bout{fill:var(--prisdoux);fill-opacity:.8}'
  + '.c09fil{stroke:var(--doux);stroke-width:1.5;stroke-dasharray:4 4;fill:none}.c09loupe{fill:none;stroke:var(--bas);stroke-width:2.5}'
  + '.c09c{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}.c09c.di{stroke:var(--haut)}.c09c.trop{stroke-dasharray:7 5;fill:var(--infofond)}.c09vol{fill:var(--pris);stroke:var(--haut);stroke-width:2}'
  + '.c09rond{fill:var(--infofond);stroke:var(--bas);stroke-width:3}.c09sl{stroke:var(--encre);stroke-width:3.5;stroke-linecap:round}.c09ecran{fill:#E4EAD9;stroke:var(--encre);stroke-width:2.5}.c09calc{fill:#DDD6C6;stroke:var(--trait2);stroke-width:2}.c09key{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}'
  + '.c09ts{fill:#A9CBEF;stroke:var(--encre);stroke-width:2;stroke-linejoin:round}.part.pris .c09ts{fill:var(--pris)}.c09tk{fill:#fff;stroke:var(--trait2);stroke-width:1.5}.c09bil{fill:#CFE3F7;stroke:var(--bas);stroke-width:2}'
  + '.c09chip{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}.part.pris .c09chip{fill:var(--prisdoux);stroke:var(--haut);stroke-width:3}.c09mq{pointer-events:none}'
  + '.c09souv{display:block;width:100%;max-width:310px;margin:8px 0 2px}';
const c09_seul = () => { if(!$('c09css')) document.head.append(h('style', {id:'c09css'}, C09_CSS)); lie.moi = true; lie.sale(); };
const c09_vide = S => { S.vide(); c09_seul(); };
const c09_efface = S => { $('note').textContent = ''; $('note').className = ''; if(S) S.svg.classList.remove('petit'); };
/* une question, un geste : le dessin reprend d'abord toute sa place (le moteur le garde petit une fois qu'un long texte l'a rétréci) */
const c09_q = (S, o) => { S.svg.classList.remove('petit'); return quest(S, o); };
const c09_e = (S, A, o) => { S.svg.classList.remove('petit'); return essaie(S, A, o); };
const c09_pas = n => n + (n > 1 ? ' petits pas' : ' petit pas');
const c09_cts = n => n + (n > 1 ? ' centimes' : ' centime');
/* le signe « à peu près égal », que la voix sait lire : entre deux nombres, ou tout seul */
const c09_env = '<span class="sg" data-dit=" est à peu près égal à ">≈</span>';
const c09_sig = '<span class="nw" data-dit="le signe à peu près égal">≈</span>';
const c09_ap = (a, b) => `<span class="nw">${a}${c09_env}${b}</span>`;
/* un pari : il choisit, rien n'est jugé tout de suite. C'est la suite de la page qui répondra. Rend {v, h}. */
async function c09_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = list[0].v;      // S.bon : pour que les robots sachent qu'il faut toucher un bouton
  const r = await new Promise(res => { list.forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }
/* un nombre écrit chiffre par chiffre, à pas fixe : on peut souligner ceux qu'on garde (o.garde), entourer celui qui décide (o.rond), griser les suivants (o.gris) */
function c09_chiffres(cx, y, t, z, o){ o = o || {}; const g = s('g'), L = [...String(t)], w = c => c === ',' || c === ' ' ? z*.3 : c === '…' ? z*.85 : c === '€' ? z*.72 : z*.6, tot = L.reduce((a, c) => a + w(c), 0); let x = cx - tot/2; const x0 = x;
  L.forEach((c, k) => { const m = x + w(c)/2; if(c !== ' ') g.append(tx(m, y, c, 'etiq' + (o.gris !== undefined && k >= o.gris ? ' c09g' : ''), z)); if(k === o.rond) g.insertBefore(s('rect', {x:m - w(c)/2 - 1, y:y - z*.84, width:w(c) + 2, height:z*1.06, rx:z*.12, class:'c09rond'}), g.firstChild);
    x += w(c); if(k + 1 === o.garde) g.append(s('line', {x1:x0, y1:y + z*.2, x2:x - 1, y2:y + z*.2, class:'c09sl'})); }); return g; }
/* une étiquette de prix ; dessous, la place de son prix rond */
function c09_tag(cx, cy, prix, w){ w = w || 96; const r = s('rect', {x:cx - w/2, y:cy - 22, width:w, height:44, rx:9, class:'c09tag'}), rd = tx(cx, cy + 45, '', 'etiq', 16);
  const T = {g:s('g', null, r, s('circle', {cx:cx - w/2 + 10, cy, r:3.5, class:'c09trou'}), tx(cx + 5, cy + 7, prix, 'etiq', 19), rd), ici(on){ r.classList.toggle('ici', !!on); return T; }, rond(t){ rd.textContent = t; return T; }}; return T; }
/* un petit carton : un titre gris, une valeur en gros */
const c09_carton = (x, y, w, titre, val, cls) => s('g', null, s('rect', {x, y, width:w, height:74, rx:10, class:cls || 'c09tk'}), tx(x + w/2, y + 24, titre, 'etiq doux', 14.5), tx(x + w/2, y + 58, val, 'etiq', 27));
/* LA ligne du chapitre : le morceau entre deux voisins (o.lo, o.hi), en gros, coupé en 10 petits pas.
   o.fleche : une flèche à glisser (but : o.but) · o.chiffres : sous chaque trait, le chiffre qui compte les pas · o.labs : un nom sous chaque trait · o.zones : [texte avant le milieu, texte à partir du milieu], qui s'allument sous la flèche, sauf avec o.eteint
   Z.sauts(k) : le chemin se colorie pas à pas (orange : les pas faits depuis la gauche ; marron : ceux qui restent), chaque pas numéroté · Z.chemin(k) : le même, d'un coup
   Z.milieu(t) : le trait du milieu · Z.marque(pos, nom) : un nombre posé · Z.ecart(a, b, t, orange) : un bout de chemin et sa longueur en mots */
function c09_zoom(S, o){ const n = o.n || 10, X0 = 30, W = 280, y = o.y || 150, px = i => X0 + W*i/n, zl = o.zl || 20;
  const g = s('g', {class:'ligne'}), zon = s('g'), mil = s('g'), chem = s('g'), fixes = s('g'), eG = tx(px(0), y + 38, o.lo, 'etiq', zl), eD = tx(px(n), y + 38, o.hi, 'etiq', zl), zr = [];
  if(o.titre) g.append(tx(170, y - 100, o.titre, 'etiq doux', 16));
  g.append(zon, mil, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'c09axe'}), chem);
  for(let i = 0; i <= n; i++){ const maj = i === 0 || i === n, mi = 2*i === n, d = maj ? 13 : mi ? 9 : 6; g.append(s('line', {x1:px(i), y1:y - d, x2:px(i), y2:y + d, class:maj ? 'tmaj' : 'tmin'}));
    const lab = maj ? '' : o.labs ? o.labs[i] || '' : o.chiffres ? i : ''; if(lab !== '') g.append(tx(px(i), y + 29, lab, o.labs ? 'etiq doux' : 'etiq fh', o.labs ? 13 : 15)); }
  g.append(eG, eD, fixes);
  if(o.zones){ const yz = y + 50, xm = px(n/2) - W/n/2; [[px(0) - 14, xm - 2, o.zones[0]], [xm + 2, px(n) + 14, o.zones[1]]].forEach(([a, b, t]) => { const r = s('rect', {x:a, y:yz, width:b - a, height:32, rx:9, class:'c09z'}), m = tx((a + b)/2, yz + 22, t, 'etiq doux', 15); zon.append(r, m); zr.push([r, m]); }); }
  let mt = '', mq = null, i = o.depart || 0, libre = !!o.fleche, fl = null, nomF = null;
  if(o.fleche){ fl = s('g', {class:'curseur'}, s('path', {d:`M0,${y - 13} l-8,-17 l16,0Z`}), s('circle', {cx:0, cy:y - 40, r:12})); nomF = tx(0, y - 60, '', 'etiq', 20); g.append(fl, nomF); }
  const dy = o.dy || 66, seg = (j, or) => s('line', {x1:px(j - 1) + 2, y1:y, x2:px(j) - 2, y2:y, class:or ? 'c09or' : 'c09br'}), num = (j, t, or) => o.chiffres ? s('g') : tx((px(j - 1) + px(j))/2, y - 12, t, 'etiq ' + (or ? 'c09o' : 'c09m'), 14);
  const compte = (k, a, b) => { if(o.zones) return; if(a && k) chem.append(tx(Math.max(74, (px(0) + px(k))/2), y + dy, c09_pas(k), 'etiq c09o', 15)); if(b && n - k) chem.append(tx(Math.min(266, (px(k) + px(n))/2), y + dy, c09_pas(n - k), 'etiq c09m', 15)); };
  const maj = () => { if(fl){ fl.setAttribute('transform', `translate(${px(i)},0)`); nomF.setAttribute('x', Math.max(40, Math.min(300, px(i)))); } if(zr.length && !o.eteint) Z.zone(i); if(o.lire) S.vif(o.lire(i)); };
  const Z = {g, px, y, n, i:() => i,
    milieu(t, haut){ mt = t; if(mq && /\d/.test(t)) mq.remove(); mil.textContent = ''; const x = px(n/2), h1 = haut || 82; mil.append(s('line', {x1:x, y1:y - h1 + 9, x2:x, y2:y + 17, class:'mi'}), tx(x, y - h1, t, 'etiq c09b', 15)); return Z; },
    zone(k){ zr.forEach(([r, m], q) => { const on = k !== null && (q ? 2*k >= n : 2*k < n); r.classList.toggle('on', on); m.setAttribute('class', on ? 'etiq' : 'etiq doux'); }); return Z; },
    pose(v){ i = v; if(nomF) nomF.textContent = ''; maj(); return Z; }, nomme(t){ if(nomF) nomF.textContent = t; return Z; }, fin(t){ eD.textContent = t; return Z; },
    marque(pos, lab){ fixes.append(s('path', {d:`M${px(pos)},${y - 14} l-9,-16 l18,0Z`, class:'marque c09mq'})); if(lab && !(2*pos === n && /\d/.test(mt))){ const e = tx(Math.max(40, Math.min(300, px(pos))), y - 40, lab, 'etiq', 19); fixes.append(e); if(2*pos === n) mq = e; } return Z; },
    chemin(k){ chem.textContent = ''; for(let j = 1; j <= n; j++) chem.append(seg(j, j <= k), num(j, j <= k ? j : j - k, j <= k)); compte(k, true, true); return Z; },
    async sauts(k){ chem.textContent = ''; for(let j = 1; j <= k; j++){ chem.append(seg(j, true), num(j, j, true)); await S.wait(230); } compte(k, true, false); await S.wait(300); for(let j = k + 1; j <= n; j++){ chem.append(seg(j, false), num(j, j - k, false)); await S.wait(230); } compte(k, false, true); await S.wait(150); },
    ecart(a, b, t, orange){ chem.append(s('line', {x1:px(a), y1:y, x2:px(b), y2:y, class:orange ? 'c09or' : 'c09br'})); const dr = b >= n; chem.append(tx(dr ? px(n) + 14 : px(0) - 14, y + dy, t, 'etiq ' + (dr ? 'dr ' : 'g ') + (orange ? 'c09o' : 'c09m'), 16)); return Z; },
    vise(b){ o.but = b; libre = true; return Z; }, cache(){ if(fl){ fl.style.display = 'none'; nomF.textContent = ''; } return Z; },
    ok:() => i === o.but, gagne(){ Z.pose(o.but); }, rate(){ Z.pose(o.but > 1 ? o.but - 1 : o.but + 1); }, hasard(){ Z.pose(Math.floor(Math.random()*(n + 1))); }, fige(){ libre = false; }};
  if(o.fleche){ S.glisse(x => { if(!libre) return; i = Math.max(0, Math.min(n, Math.round((x - X0)/W*n))); nomF.textContent = ''; maj(); }); S.at = Z; }
  S.svg.append(g); maj(); return Z; }
/* les bouts de la ligne, à toucher : « entre quels traits ? » */
function c09_bouts(S, Z, but){ let sel = -1, libre = true; const P = []; S.svg.classList.add('touche');
  const pose = k => { sel = k; P.forEach((part, q) => prendre(part, q === k)); };
  for(let k = Z.n - 1; k >= 0; k--){ const part = s('g', {class:'part'}, s('rect', {x:Z.px(k) + 1, y:Z.y - 26, width:Z.px(k + 1) - Z.px(k) - 2, height:48, rx:5, class:'c09bout'})); part.addEventListener('click', () => { if(libre) pose(k); }); P[k] = part; Z.g.insertBefore(part, Z.g.firstChild); }
  const A = {sel:() => sel, ok:() => sel === but, gagne(){ pose(but); }, rate(){ pose(but > 0 ? but - 1 : but + 1); }, hasard(){ pose(Math.floor(Math.random()*Z.n)); }, fige(){ libre = false; }}; S.at = A; return A; }
/* un nombre posé sous la grande ligne de 0 à 10 (compté en dixièmes) */
const c09_repere = (S, x10) => { const X = 30 + 280*x10/100; S.svg.append(s('g', null, s('path', {d:`M${X},204 l-8,14 l16,0Z`, class:'marque'}), tx(X, 240, dec(x10), 'etiq fh', 19))); };
/* sous la grande ligne : le morceau entre les deux voisins, en gros, avec ses petits pas. Il vient à la première erreur, quand on parle des petits pas. */
function c09_loupe(S, U, D){ const sv = S.svg; if(sv.querySelector('.c09lp')) return; const X = u => 30 + 28*u, g = s('g', {class:'c09lp'}); cadre(S, 104, 352);
  g.append(s('path', {d:`M${X(U)},202 L30,270 M${X(U + 1)},202 L310,270`, class:'c09fil'})); sv.append(g); const Z = c09_zoom(S, {lo:U, hi:U + 1, y:290, dy:56, labs:{[D]:dec(10*U + D)}}); Z.chemin(D); g.append(Z.g); }
/* le tableau à deux cases : unités, dixièmes. set(u, d) · trop(oui) : la case des dixièmes déborde */
function c09_cases(S, y){ const cx = 170, w = 64, hh = 52, ec = 30, xu = cx - ec/2 - w, xd = cx + ec/2;
  const rd = s('rect', {x:xd, y, width:w, height:hh, rx:10, class:'c09c di'}), tu = tx(xu + w/2, y + hh - 13, '', 'etiq', 36), td = tx(xd + w/2, y + hh - 13, '', 'etiq fh', 36);
  const g = s('g', null, tx(xu + w, y - 9, 'unités', 'etiq doux dr', 14.5), tx(xd, y - 9, 'dixièmes', 'etiq fh g', 14.5), s('rect', {x:xu, y, width:w, height:hh, rx:10, class:'c09c'}), rd, tu, td, tx(cx, y + hh - 5, ',', 'etiq', 50)); S.svg.append(g);
  const T = {g, xu:xu + w/2, xd:xd + w/2, y, set(u, d){ tu.textContent = u; td.textContent = d; td.setAttribute('font-size', String(d).length > 1 ? 29 : 36); return T; }, trop(on){ rd.classList.toggle('trop', !!on); return T; }}; return T; }
/* cinq tee-shirts à compter : on les touche un par un, le compte s'écrit dessus (20, 40, 60…) */
function c09_tee(S, prix, pas){ const N = 5, g = s('g'), P = [], nums = [], tags = []; let ordre = [], libre = false; S.svg.append(g);
  const maj = () => P.forEach((part, q) => { const r = ordre.indexOf(q); prendre(part, r >= 0); nums[q].textContent = r >= 0 ? pas*(r + 1) : ''; });
  for(let q = 0; q < N; q++){ const cx = 42 + 64*q, cy = 62, part = s('g', {class:'part'}, s('path', {d:`M${cx - 11},${cy - 24} l-13,7 l-6,12 l8,6 l5,-6 l0,32 l34,0 l0,-32 l5,6 l8,-6 l-6,-12 l-13,-7 q-11,9 -22,0Z`, class:'c09ts'})), t = tx(cx, cy + 17, '', 'numero', 18), e = tx(cx, cy + 59, prix, 'ptx', 13.5);
    part.append(t); part.addEventListener('click', () => { if(libre && !ordre.includes(q)){ ordre.push(q); maj(); } }); g.append(part, s('rect', {x:cx - 29, y:cy + 42, width:58, height:24, rx:6, class:'c09tk'}), e); P.push(part); nums.push(t); tags.push(e); }
  const A = {g, k:() => ordre.length, tag(t){ tags.forEach(e => { e.textContent = t; }); }, touche(){ libre = true; S.svg.classList.add('touche'); S.at = A; }, ok:() => ordre.length === N, gagne(){ ordre = [0, 1, 2, 3, 4]; maj(); }, rate(){ ordre = [0, 1]; maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; }}; return A; }
/* trois étiquettes ; sous chacune, deux prix ronds à choisir (l'euro d'en dessous, l'euro d'au-dessus) */
function c09_etiq(S, PR){ const g = s('g'), lo = PR.map(c => Math.floor(c/100)), bon = PR.map(c => Math.round(c/100)), sel = PR.map(() => null), chips = [], sens = s('g'); let libre = true; S.svg.append(g, sens); S.svg.classList.add('touche');
  const maj = () => chips.forEach((C, k) => C.forEach((part, q) => prendre(part, sel[k] === lo[k] + q)));
  PR.forEach((c, k) => { const cx = 62 + 108*k; g.append(c09_tag(cx, 36, EURO(c)).g);
    chips.push([0, 1].map(q => { const v = lo[k] + q, x = cx + (q ? 25 : -25), part = s('g', {class:'part'}, s('rect', {x:x - 23, y:68, width:46, height:38, rx:9, class:'c09chip'}), tx(x, 94, v + ' €', 'ptx', 17)); part.addEventListener('click', () => { if(libre){ sel[k] = v; maj(); } }); g.append(part); return part; })); });
  const A = {g, sel, bon, lo, faux:() => PR.findIndex((c, k) => sel[k] !== bon[k]), ok:() => A.faux() < 0, gagne(){ bon.forEach((b, k) => { sel[k] = b; }); maj(); }, rate(){ bon.forEach((b, k) => { sel[k] = k ? b : 2*lo[0] + 1 - b; }); maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; },
    /* sous chaque étiquette : de quel côté on a arrondi */
    cote(){ sens.textContent = ''; PR.forEach((c, k) => sens.append(tx(62 + 108*k, 128, bon[k] > lo[k] ? '↑ au-dessus' : '↓ en dessous', 'etiq ' + (bon[k] > lo[k] ? 'c09o' : 'c09b'), 14.5))); }}; S.at = A; return A; }
/* le zoom entre deux voisins, avec un nombre posé et son chemin : le dessin d'après une réponse */
function c09_montre(S, lo, hi, k, nomN, o){ o = o || {}; S.svg.classList.add('stable'); cadre(S, o.y0 || (o.zones ? 52 : 32), o.y1 || (o.zones ? 238 : 228)); const Z = c09_zoom(S, Object.assign({lo, hi, titre:o.zones ? null : `Zoom entre ${lo} et ${hi}`}, o)); if(o.mil) Z.milieu('le milieu : ' + o.mil); Z.marque(k, nomN); if(Number.isInteger(k)) Z.chemin(k); return Z; }

/* l'image-souvenir de l'écran de fin : la ligne entre 3 et 4, le milieu, les deux côtés. Que des <line>, <rect>, <text> : pas de tracé que nb() pourrait abîmer. */
const c09_SOUV = (() => { let t = '<svg class="c09souv" viewBox="0 0 310 104" role="img" aria-label="La ligne entre 3 et 4. Avant le milieu, on reste à 3. À partir du milieu, on va à 4."><rect x="6" y="62" width="141" height="34" rx="9" fill="#E2E8FA"/><rect x="151" y="62" width="153" height="34" rx="9" fill="#FFF2D6"/>'
    + '<line x1="15" y1="38" x2="295" y2="38" stroke="#1E2230" stroke-width="3" stroke-linecap="round"/>';
  for(let i = 0; i <= 10; i++){ const x = 15 + 28*i, d = i % 10 ? 5 : 11; t += `<line x1="${x}" y1="${38 - d}" x2="${x}" y2="${38 + d}" stroke="#1E2230" stroke-width="${i % 10 ? 1.6 : 3}" stroke-linecap="round"/>`; }
  return t + '<line x1="155" y1="12" x2="155" y2="58" stroke="#1769BF" stroke-width="3" stroke-dasharray="5,4"/><text x="15" y="22" class="etiq" font-size="18">3</text><text x="295" y="22" class="etiq" font-size="18">4</text><text x="155" y="10" class="etiq c09b" font-size="12.5">le milieu : 3,5</text>'
    + '<text x="76" y="84" class="etiq" font-size="14">on reste à 3</text><text x="228" y="84" class="etiq" font-size="14">on va à 4</text></svg>'; })();

lexAjoute('apeupres', 'à peu près égal', 'À peu près égal', 'Tout près, mais pas exactement pareil. Le signe : deux petites vagues, ≈.');

const CA = [
  /* 0. Les courses. Il parie, puis c'est LUI qui choisit le prix rond de chaque article (l'écart en centimes se voit), et lui qui additionne. Le vrai total vient à la fin, à côté de l'à-peu-près. */
  sc([p('a', 'Argent en poche (€)', 5, 15, 10)], async (S, v) => { c09_seul(); const a = v.a, sv = S.svg, PR = [395, 210, 190], assez = a >= 8; sv.classList.add('stable'); cadre(S, 8, 244);
    const T = PR.map((c, k) => { const t = c09_tag(62 + 108*k, 36, EURO(c)); sv.append(t.g); return t; }), bas = s('g'); sv.append(bas);
    bas.append(s('rect', {x:100, y:118, width:140, height:70, rx:10, class:'c09bil'}), tx(170, 165, a + ' €', 'etiq', 34), tx(170, 214, 'ton argent', 'etiq doux', 16));
    const P = await c09_pari(S, `Trois articles : 3,95 €, 2,10 € et 1,90 €. Tu as ${a} €. Assez ? Fais un pari.`, [{h:'Oui', v:'oui'}, {h:'Non', v:'non'}]);
    for(let k = 0; k < 3; k++){ const c = PR[k], lo = Math.floor(c/100), hi = lo + 1, bon = Math.round(c/100), plus = c - 100*lo, manque = 100*hi - c; bas.textContent = ''; T[k].ici(true);
      const Z = c09_zoom(S, {lo:lo + ' €', hi:hi + ' €', y:166}); Z.marque(plus/10, EURO(c));
      await c09_q(S, {q:(k ? '' : `Ton pari : ${P.h}. On vérifie, sans tout calculer. `) + `${EURO(c)}, c’est tout près de…`, opts:[lo + ' €', hi + ' €'], bon:bon + ' €', fixe:true,
        apres:() => { if(bon === hi) Z.ecart(plus/10, 10, `il manque ${c09_cts(manque)}`); else Z.ecart(0, plus/10, `${c09_cts(plus)} en trop`, true); T[k].rond('près de ' + bon + ' €'); },
        oui:bon === hi ? `Il manque ${c09_cts(manque)} pour faire ${hi} €. C’est tout près.` : `${EURO(c)}, c’est ${lo} € et ${c09_cts(plus)}. Tout près de ${lo} €.`,
        non:() => bon === hi ? `${lo} € est à ${c09_cts(plus)}. ${hi} € est à ${c09_cts(manque)} seulement. Le plus près : ${hi} €.` : `${hi} € est à ${c09_cts(manque)}. ${lo} € est à ${c09_cts(plus)} seulement. Le plus près : ${lo} €.`});
      T[k].ici(false); Z.g.remove(); }
    const som = tx(170, 170, '4 + 2 + 2 = ?', 'etiq', 40); bas.textContent = ''; bas.append(som);
    await c09_q(S, {q:'Maintenant, c’est facile à additionner. 4 + 2 + 2, ça fait…', opts:[{h:'8 €', v:'b'}, {h:'7 €', v:'x1'}, {h:'9 €', v:'x2'}], apres:() => { som.textContent = '4 + 2 + 2 = 8'; },
      oui:'4 + 2 = 6. Et encore 2 : 8. Les trois articles coûtent à peu près 8 €.'});
    /* d'abord son pari, tout seul à l'écran ; le ticket vient après */
    const gagne = P.v === (assez ? 'oui' : 'non'), rai = `8 €, c’est ${assez ? 'moins' : 'plus'} que ${a} €.`;
    bas.textContent = ''; bas.append(c09_carton(20, 122, 140, 'les trois articles', '≈ 8 €'), c09_carton(180, 122, 140, 'ton argent', a + ' €', 'c09bil'));
    S.ask(`On revient à ton pari : ${a} €, est-ce assez ?`);
    S.note(gagne ? `Oui. Tu avais parié ${P.h}. ${rai}` + (assez ? ' Tu as assez.' : ' Tu n’as pas assez.') : `Regarde. Tu avais parié ${P.h}. C’était ${assez ? 'Oui' : 'Non'} : ${rai}`, !gagne); await S.suite(); c09_efface(S);
    bas.textContent = ''; bas.append(c09_carton(20, 112, 140, 'ton à-peu-près', '8 €', 'c09bil'), c09_carton(180, 112, 140, 'le ticket de caisse', '7,95 €'), tx(170, 222, 'écart : 5 centimes', 'etiq c09m', 19));
    S.ask('À la caisse, le ticket dit : 7,95 €. Ton à-peu-près : 8 €.'); S.note('Seulement 5 centimes d’écart. Et tu n’as pas fait la grande addition.'); await S.suite(); c09_efface(S);
    S.ask('Remplacer un nombre par un nombre rond, tout près : ça s’appelle <b>arrondir</b>.');
    S.note('Un nombre rond : un nombre simple, sans centimes. 4 €, c’est rond. 3,95 €, non.'); await S.suite(); c09_efface(S);
    S.ask('Attention : le vrai prix reste 3,95 €.'); S.note('Arrondir sert à compter vite, de tête. À la caisse, tu paies le vrai prix.'); await S.suite(); },
    v => { if(v.a === 8) v.a = 9; }),

  /* Le signe ≈ : il naît de l'écart (pas le même prix, donc pas « = »). Puis il le choisit lui-même trois fois, contre « = ». */
  sc([], async S => { c09_seul(); const sv = S.svg; sv.classList.add('stable'); cadre(S, 40, 226); const mil = tx(170, 128, '?', 'etiq doux', 46), bas = s('g'); sv.append(tx(136, 124, '3,95 €', 'etiq dr', 34), mil, tx(204, 124, '4 €', 'etiq g', 34), bas);
    await c09_q(S, {q:'3,95 € et 4 € : est-ce exactement le même prix ?', opts:['Oui', 'Non'], bon:'Non', fixe:true, apres:() => bas.append(tx(170, 186, 'écart : 5 centimes', 'etiq c09m', 19)),
      oui:'Il y a 5 centimes d’écart. Ce n’est pas le même prix. On n’a pas le droit d’écrire « = ».', non:() => 'Presque ! Mais il y a 5 centimes d’écart : ce n’est pas exactement le même prix. On n’a pas le droit d’écrire « = ».'});
    mil.textContent = '≈'; mil.setAttribute('class', 'etiq c09b'); mil.setAttribute('font-size', 56); mil.setAttribute('y', 126); bas.textContent = ''; bas.append(tx(170, 180, '= : exactement pareil', 'etiq doux', 17), tx(170, 208, '≈ : tout près, mais pas pareil', 'etiq c09b', 17));
    S.ask('Pour dire « tout près, mais pas pareil », on écrit un autre signe : deux petites vagues.'); S.note('Il se lit : « à peu près égal ». Ici : 3,95 € est à peu près égal à 4 €.'); await S.suite(); c09_efface(S);
    const SIG = [{h:'<span class="gsg">=</span>', v:'eg'}, {h:`<span class="gsg" data-dit="à peu près égal">≈</span>`, v:'ap'}];
    for(const [x, z, bon, pq, ec] of [['1,90 €', '2 €', 'ap', 'Il manque 10 centimes pour faire 2 €. Tout près, mais pas pareil.', 'écart : 10 centimes'], ['2,50 €', '2,5 €', 'eg', 'Après la virgule, un zéro à la fin ne change rien : 2,5 €, c’est 2 euros et 50 centimes. Exactement le même prix.', 'écart : rien'], ['4,05 €', '4 €', 'ap', 'Il y a 5 centimes de plus que 4 €. Tout près, mais pas pareil.', 'écart : 5 centimes']]){
      c09_vide(S); S.svg.classList.add('stable'); cadre(S, 40, 226); const m = tx(170, 128, '?', 'etiq doux', 46), b2 = s('g'); S.svg.append(tx(136, 124, x, 'etiq dr', 34), m, tx(204, 124, z, 'etiq g', 34), b2);
      await c09_q(S, {q:'Quel signe va entre les deux ?', opts:SIG, bon, fixe:true, apres:() => { m.textContent = bon === 'ap' ? '≈' : '='; m.setAttribute('class', 'etiq c09b'); m.setAttribute('font-size', 56); b2.append(tx(170, 186, ec, 'etiq c09m', 19)); },
        oui:pq + (bon === 'ap' ? ` On écrit ${c09_ap(x, z)}.` : ` On écrit ${x} = ${z}.`), non:() => (bon === 'ap' ? 'Tu as mis le signe « = ». ' : `Tu as mis le signe « à peu près égal ». `) + pq + (bon === 'ap' ? ` On écrit ${c09_ap(x, z)}.` : ` On écrit ${x} = ${z}.`)}); } }, undefined, 'signe'),

  /* 1. Le plus près, sur la ligne : il pose lui-même le nombre, les pas se comptent sous ses yeux de chaque côté, il dit le plus près. Deux fois : un qui va au-dessus, un qui reste en dessous. */
  sc([pDix('x', 'Le nombre', 11, 89, 37)], async (S, v) => { const U = Math.floor(v.x/10), D0 = v.x % 10, D1 = 9 - D0 === 5 ? 6 : 9 - D0 || 1;
    for(const [t, D] of [[0, D0], [1, D1]]){ if(t) S.vide(); c09_seul(); const X = dec(10*U + D), bon = D >= 5 ? U + 1 : U, autre = 2*U + 1 - bon, dB = Math.min(D, 10 - D), dA = 10 - dB; S.svg.classList.add('stable'); cadre(S, 32, 228);
      const Z = c09_zoom(S, {lo:U, hi:U + 1, titre:`Zoom entre ${U} et ${U + 1}`, fleche:true, but:D});
      await c09_e(S, Z, {but:(t ? 'Un autre nombre. ' : `Voici le morceau entre ${U} et ${U + 1}, en gros : dix petits pas. `) + `Glisse la flèche jusqu’à ${X}.`, nomme:() => Z.i() % 10 ? `Là, c’est ${dec(10*U + Z.i())}. Je veux ${X}.` : `Là, c’est ${U + Z.i()/10}. Je veux ${X}.`, indice:`Pars de ${U}. Avance de ${c09_pas(D)}.`, montre:`${c09_pas(D)} depuis ${U} : ${X}.`});
      Z.nomme(X); await Z.sauts(D);
      await c09_q(S, {q:`Les pas sont comptés des deux côtés. ${X} est plus près de…`, opts:[String(U), String(U + 1)], bon:String(bon), fixe:true,
        oui:`${c09_pas(D)} depuis ${U}. ${c09_pas(10 - D)} jusqu’à ${U + 1}. Le chemin le plus court : vers ${bon}.`,
        non:() => `Tu as choisi ${autre}. Mais ${autre} est à ${c09_pas(dA)}. ${bon} est à ${c09_pas(dB)} seulement. Le plus près : ${bon}.`});
      $('vif').className = 'gros'; S.vif(`${X} ≈ ${bon}`);
      if(!t){ S.ask('Prendre le nombre entier le plus près : ça s’appelle <b>arrondir à l’unité</b>.'); S.note(`${X} arrondi à l’unité : ${bon}. « À l’unité » veut dire : on veut un nombre entier, sans rien après la virgule.`); }
      else { S.ask(`${X} arrondi à l’unité : ${bon}.`); S.note('Arrondir, ce n’est pas toujours aller au-dessus. On va au plus près : des fois au-dessus, des fois en dessous.'); }
      await S.suite(); } },
    v => { if(v.x % 10 === 0) v.x += 3; if(v.x % 10 === 5) v.x++; }),

  /* Pile au milieu : aucun n'est plus près. C'est une règle décidée, et on le dit. */
  sc([], async S => { c09_seul(); S.svg.classList.add('stable'); cadre(S, 32, 228); const Z = c09_zoom(S, {lo:3, hi:4, titre:'Zoom entre 3 et 4', fleche:true, but:5});
    await c09_e(S, Z, {but:'Un nombre spécial. Glisse la flèche jusqu’à 3,5.', nomme:() => Z.i() % 10 ? `Là, c’est ${dec(30 + Z.i())}. Je veux 3,5.` : `Là, c’est ${3 + Z.i()/10}. Je veux 3,5.`, indice:'Pars de 3. Avance de 5 petits pas.', montre:'5 petits pas depuis 3 : 3,5.'});
    Z.nomme('3,5'); await Z.sauts(5);
    await c09_q(S, {q:'Compte les pas des deux côtés. 3,5 est plus près de…', opts:[{h:'3', v:'x1'}, {h:'4', v:'x2'}, {h:'Aucun', v:'b'}], fixe:true,
      oui:'5 petits pas depuis 3. 5 petits pas jusqu’à 4. Pareil : 3,5 est pile au milieu.', non:r => `Tu as choisi ${r === 'x1' ? 3 : 4}. Mais compte : 5 petits pas depuis 3. 5 petits pas jusqu’à 4. Pareil : 3,5 est pile au milieu.`});
    Z.nomme(''); Z.milieu('le milieu : 3,5'); $('vif').className = 'gros'; S.vif('3,5 ≈ 4');
    S.ask('Au milieu, aucun n’est plus près. Alors il a fallu décider une règle.'); S.note('La règle : au milieu, on va au nombre d’au-dessus. 3,5 arrondi à l’unité : 4. C’est un choix : comme ça, tout le monde trouve pareil.'); await S.suite();
    c09_vide(S); S.svg.append(tx(170, 150, '7,5', 'etiq', 76));
    await c09_q(S, {q:'Et 7,5 ? Arrondi à l’unité, c’est…', opts:['7', '8'], bon:'8', fixe:true, apres:() => { S.svg.textContent = ''; c09_montre(S, 7, 8, 5, '', {mil:'7,5'}); },
      oui:'7,5 est pile au milieu, entre 7 et 8. La règle : au milieu, on va au nombre d’au-dessus. Ici, 8.', non:() => 'Tu as choisi 7. Mais 7,5 est pile au milieu, entre 7 et 8. La règle dit : au milieu, on va au nombre d’au-dessus. Ici, 8.'}); }, undefined, 'milieu'),

  /* 2. Il arrondit lui-même sur la grande ligne : la flèche va sur l'entier le plus près. La correction dit où il est, et compare les deux chemins. Deux nombres : un qui reste, un qui va au-dessus. */
  sc([pDix('x', 'Le nombre', 2, 98, 62)], async (S, v) => { const U0 = Math.floor(v.x/10), D0 = v.x % 10, L = [[U0, D0], [(U0 + 5) % 9, 9 - D0 === 5 ? 6 : 9 - D0 || 1]];
    for(let t = 0; t < 2; t++){ if(t) S.vide(); c09_seul(); const [U, D] = L[t], x = 10*U + D, X = dec(x), bon = D >= 5 ? U + 1 : U, autre = 2*U + 1 - bon, dB = Math.min(D, 10 - D);
      const A = ligne(S, {max:10, n:1, but:bon}); S.svg.classList.add('stable'); cadre(S, 90, 252); A.pose(bon > 5 ? 0 : 10); c09_repere(S, x);
      await c09_e(S, A, {but:`Arrondis ${X} à l’unité : glisse la flèche sur le nombre entier le plus près.`,
        nomme:() => { c09_loupe(S, U, D); return A.i() === autre ? `Là, c’est ${autre}. Regarde le zoom : ${autre} est à ${c09_pas(10 - dB)}. ${bon} est à ${c09_pas(dB)} seulement.` : `Là, c’est ${A.i()}. Regarde le zoom : ${X} est entre ${U} et ${U + 1}.`; },
        indice:() => { c09_loupe(S, U, D); return `Regarde le zoom, en bas. De ${U} à ${X} : ${c09_pas(D)}. De ${X} à ${U + 1} : ${c09_pas(10 - D)}.`; }, montre:`${X} est tout près de ${bon}.`});
      c09_vide(S); c09_montre(S, U, U + 1, D, X, {mil:U + ',5'}); $('vif').className = 'gros'; S.vif(`${X} ≈ ${bon}`);
      S.ask(`${X} arrondi à l’unité : ${bon}.`);
      S.note(`Oui. ${c09_pas(D)} depuis ${U}. ` + (D < 5 ? `Il en faudrait 5 pour arriver au milieu : ${X} est resté du côté de ${U}.` : `Le milieu est à 5 pas : ${X} l’a dépassé. Il est du côté de ${U + 1}.`)); await S.suite(); } },
    v => { if(v.x % 10 === 0) v.x += 2; if(v.x % 10 === 5) v.x++; }),

  /* LE pont entre « le plus près » et « le chiffre qui décide » : le chiffre après la virgule compte les petits pas ; 5 pas, c'est le milieu.
     Deux zones sous la ligne. Il pose des nombres dedans, il arrondit. La règle n'est dite qu'après. Puis sans la ligne. */
  sc([], async S => { c09_seul(); S.svg.classList.add('stable'); cadre(S, 52, 238); $('vif').className = 'gros';
    const Z = c09_zoom(S, {lo:4, hi:5, chiffres:true, zones:['on reste à 4', 'on va à 5'], eteint:true, fleche:true, but:3, lire:i => i % 10 ? dec(40 + i) : String(4 + i/10)}); Z.milieu('le milieu : 4,5');
    S.ask('Un raccourci, pour aller plus vite. Voici la ligne entre 4 et 5. Sous chaque trait : le chiffre après la virgule.'); S.note('4,1 · 4,2 · 4,3… Ce chiffre compte les petits pas depuis 4. Le milieu, 4,5 : c’est 5 petits pas.', false, true); await S.suite(); c09_efface(S);
    for(const D of [3, 8]){ const X = dec(40 + D), bon = D >= 5 ? 5 : 4; Z.vise(D).zone(null);
      await c09_e(S, Z, {but:`Glisse la flèche jusqu’à ${X}.`, nomme:() => Z.i() % 10 ? `Là, c’est ${dec(40 + Z.i())}. Je veux ${X}.` : `Là, c’est ${4 + Z.i()/10}. Je veux ${X}.`, indice:`Le chiffre après la virgule est ${D} : ${c09_pas(D)} depuis 4.`, montre:`${X} : ${c09_pas(D)} depuis 4.`});
      await c09_q(S, {q:`${X} arrondi à l’unité, c’est…`, opts:['4', '5'], bon:String(bon), fixe:true, apres:() => Z.zone(D),
        oui:`Le chiffre après la virgule est ${D} : ${c09_pas(D)} depuis 4. ` + (D < 5 ? 'Pas encore au milieu. Le plus près : 4.' : 'Le milieu est dépassé. Le plus près : 5.'),
        non:() => `Tu as choisi ${9 - bon}. Regarde la flèche : ${c09_pas(D)} depuis 4. ` + (D < 5 ? 'Elle n’a pas atteint le milieu. Le plus près : 4.' : 'Elle a dépassé le milieu. Le plus près : 5.')}); }
    Z.pose(4).zone(null);
    await c09_q(S, {q:'Et 4,4, le dernier trait avant le milieu ? Arrondi à l’unité…', opts:['4', '5'], bon:'4', fixe:true, apres:() => Z.zone(4), oui:'4 petits pas : encore avant le milieu. On reste à 4.', non:() => 'Tu as choisi 5. Mais 4,4 n’a pas atteint le milieu. Il est encore du côté de 4 : on reste à 4.'});
    Z.pose(5).zone(null);
    await c09_q(S, {q:'Et 4,5, pile sur le milieu ? Arrondi à l’unité…', opts:['4', '5'], bon:'5', fixe:true, apres:() => Z.zone(5), oui:'Pile au milieu : la règle dit d’aller au nombre d’au-dessus. Ici, 5.', non:() => 'Tu as choisi 4. Mais 4,5 est pile au milieu. La règle dit : au milieu, on va au nombre d’au-dessus. Ici, 5.'});
    }, undefined, 'chiffre'),

  /* Le raccourci dit en mots, sous la même ligne. Puis sans la ligne. */
  sc([], async S => { c09_seul(); S.svg.classList.add('stable'); cadre(S, 52, 238); c09_zoom(S, {lo:4, hi:5, chiffres:true, zones:['on reste à 4', 'on va à 5'], eteint:true}).milieu('le milieu : 4,5');
    S.ask('Voilà le raccourci : le chiffre juste après la virgule décide.'); S.note('0, 1, 2, 3, 4 : avant le milieu. On reste au nombre entier d’en dessous. 5, 6, 7, 8, 9 : au milieu ou après. On va au nombre entier d’au-dessus.'); await S.suite();
    for(const [x, pq, piege] of [[83, 'Le chiffre après la virgule est 3 : avant le milieu. On reste à 8.', 'Arrondir, ce n’est pas toujours aller au-dessus. '], [16, 'Le chiffre après la virgule est 6 : le milieu est dépassé. On va à 2.', 'Tu as coupé. Mais couper, ce n’est pas arrondir. ']]){
      const U = Math.floor(x/10), D = x % 10, bon = D >= 5 ? U + 1 : U; c09_vide(S); S.svg.append(tx(170, 150, dec(x), 'etiq', 76));
      await c09_q(S, {q:`Sans la ligne. ${dec(x)} arrondi à l’unité, c’est…`, opts:[String(U), String(U + 1)], bon:String(bon), fixe:true,
        apres:() => { S.svg.textContent = ''; c09_montre(S, U, U + 1, D, dec(x), {chiffres:true, zones:[`on reste à ${U}`, `on va à ${U + 1}`], mil:U + ',5'}).zone(D); }, oui:pq, non:() => piege + pq}); } }, undefined, 'raccourci'),

  /* Deux chiffres après la virgule, à l'unité : un seul décide. Pari sur 9,49, loupe sur la ligne, puis la raison. (Le piège « arrondir deux fois » attend qu'il sache arrondir au dixième : page 'deuxfois'.) */
  sc([], async S => { c09_seul(); S.svg.append(tx(170, 150, '9,49', 'etiq', 76));
    const P = await c09_pari(S, 'Un nombre avec deux chiffres après la virgule. 9,49 arrondi à l’unité : ton pari ?', [{h:'9', v:'b'}, {h:'10', v:'x'}]);
    c09_vide(S); const sv = S.svg; sv.classList.add('stable'); cadre(S, 22, 124); const Z = c09_zoom(S, {lo:9, hi:10, y:70, chiffres:true}); Z.milieu('le milieu : 9,5', 30);
    await c09_q(S, {q:`Ton pari : ${P.h}. On vérifie sur la ligne. Le milieu, 9,5, s’écrit aussi 9,50. Où est 9,49 ?`, opts:[{h:'Avant', v:'b'}, {h:'Après', v:'x1'}, {h:'Au milieu', v:'x2'}], fixe:true,
      apres:async () => { const x1 = Z.px(4), x2 = Z.px(5); cadre(S, 22, 258); sv.insertBefore(s('rect', {x:x1 - 3, y:52, width:x2 - x1 + 6, height:38, rx:6, class:'c09loupe'}), Z.g);
        for(let k = 1; k <= 4; k++){ await S.wait(170); const a = x1 + (22 - x1)*k/4, b = x2 + (318 - x2)*k/4, old = sv.querySelector('.c09gr'); if(old) old.remove(); sv.append(s('g', {class:'c09gr'}, s('path', {d:`M${x1 - 3},112 L${a},138 M${x2 + 3},112 L${b},138`, class:'c09fil'}), s('line', {x1:a + 8, y1:190, x2:b - 8, y2:190, class:'c09axe'}))); }
        sv.querySelector('.c09gr').lastChild.remove(); const Z2 = c09_zoom(S, {lo:'9,4', hi:'9,5', y:190, dy:60}); Z2.marque(9, '9,49'); Z2.ecart(9, 10, 'il manque 1 centième'); Z2.g.append(s('line', {x1:Z2.px(10), y1:160, x2:Z2.px(10), y2:206, class:'mi'})); },
      oui:'49 centièmes, c’est moins que 50. 9,49 est juste avant le milieu. Regarde le zoom, en bas.',
      non:() => '49 centièmes, c’est moins que 50. 9,49 est juste avant le milieu. Regarde le zoom, en bas.'});
    $('vif').className = 'gros'; S.vif('9,49 ≈ 9'); S.ask('9,49 est avant le milieu : il est plus près de 9.');
    S.note(P.v === 'b' ? 'Oui. Ton pari était bon : 9,49 arrondi à l’unité, c’est 9.' : 'Regarde. Tu avais parié 10. Mais 9,49 n’a pas atteint le milieu. Arrondi à l’unité : 9.', P.v !== 'b'); await S.suite();
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 56, 224); S.svg.append(c09_chiffres(170, 150, '9,49', 84, {rond:2, gris:3}), tx(170, 204, 'le chiffre juste après la virgule', 'etiq c09b', 16));
    S.ask('Pour arrondir à l’unité, un seul chiffre décide : celui juste après la virgule.'); S.note('Dans 9,49, c’est le 4 : avant le milieu. On reste à 9. Le dernier 9 ne compte pas : il est trop petit pour faire passer le milieu.'); await S.suite();
    for(const [n, U, bon, pq, piege] of [['7,51', 7, 8, 'Le chiffre juste après la virgule est 5 : le milieu est atteint. On va à 8.', 'Tu as choisi 7 : tu as coupé. '], ['3,46', 3, 3, 'Le chiffre juste après la virgule est 4 : avant le milieu. On reste à 3.', 'Tu as choisi 4. Le 6 ne compte pas : il est trop petit. '], ['6,08', 6, 6, 'Le chiffre juste après la virgule est 0 : on reste à 6.', 'Tu as regardé le 8. Ce n’est pas lui qui décide. ']]){
      c09_vide(S); S.svg.classList.add('stable'); cadre(S, 24, 232); const ch = s('g'); S.svg.append(ch); ch.append(c09_chiffres(170, 158, n, 84));
      await c09_q(S, {q:`${n} arrondi à l’unité, c’est…`, opts:[String(U), String(U + 1)], bon:String(bon), fixe:true,
        apres:() => { ch.textContent = ''; ch.append(c09_chiffres(170, 76, n, 56, {rond:2, gris:3})); const Z3 = c09_zoom(S, {lo:U, hi:U + 1, y:186, chiffres:true}); Z3.milieu('le milieu', 52); Z3.marque(+n.replace(',', '.')*10 - 10*U, ''); },
        oui:pq, non:() => piege + pq}); } }, undefined, 'deux'),

  /* À quoi on arrondit ? Le même nombre, de deux façons. Il arrondit 2,37 à l'unité, puis il cherche lui-même entre quels dixièmes il se trouve ; le bout de ligne grossit ; il pose 2,37 dedans. */
  sc([], async S => { c09_seul(); const sv = S.svg; sv.classList.add('stable'); cadre(S, 26, 136); const labs = {}; for(let k = 1; k < 10; k++) labs[k] = dec(20 + k);
    const Z = c09_zoom(S, {lo:2, hi:3, y:84, labs}); Z.marque(3.7, '2,37');
    await c09_q(S, {q:'Tu sais arrondir à l’unité : au nombre entier le plus près. 2,37 arrondi à l’unité, c’est…', opts:['2', '3'], bon:'2', fixe:true, apres:() => Z.milieu('', 30),
      oui:'Le chiffre juste après la virgule est 3 : avant le milieu. 2,37 arrondi à l’unité : 2.', non:() => 'Le chiffre juste après la virgule est 3 : 2,37 n’a pas atteint le milieu. Arrondi à l’unité : 2.'});
    S.ask('Mais 2, c’est loin de 2,37. Parfois, on veut être plus précis.'); S.note('Alors on garde 1 chiffre après la virgule. Ça s’appelle arrondir <b>au dixième</b>. Les dixièmes, ce sont les traits de la ligne : 2,1 · 2,2 · 2,3…'); await S.suite(); c09_efface(S);
    const B = c09_bouts(S, Z, 3);
    await c09_e(S, B, {but:'2,37 tombe entre deux traits. Lesquels ? Touche ce bout de ligne.', nomme:() => B.sel() < 0 ? 'Touche un bout de ligne, entre deux traits.' : `Tu as touché le bout entre ${B.sel() ? dec(20 + B.sel()) : 2} et ${B.sel() < 9 ? dec(21 + B.sel()) : 3}. 2,37 n’est pas là : regarde la pointe orange.`,
      indice:'2,37, c’est 2,3 et encore 7 centièmes. Il a dépassé 2,3. Il n’est pas arrivé à 2,4.', montre:'2,37 est entre 2,3 et 2,4.'});
    cadre(S, 26, 254); sv.setAttribute('viewBox', sv.dataset.vb); S.ask('2,37 est entre 2,3 et 2,4 : ce sont ses deux voisins, au dixième.');
    const x1 = Z.px(3), x2 = Z.px(4); for(let k = 1; k <= 4; k++){ await S.wait(170); const a = x1 + (22 - x1)*k/4, b = x2 + (318 - x2)*k/4, old = sv.querySelector('.c09gr'); if(old) old.remove(); sv.append(s('g', {class:'c09gr'}, s('path', {d:`M${x1},124 L${a},158 M${x2},124 L${b},158`, class:'c09fil'}), s('line', {x1:a + 8, y1:206, x2:b - 8, y2:206, class:'c09axe'}))); }
    sv.querySelector('.c09gr').lastChild.remove(); c09_zoom(S, {lo:'2,3', hi:'2,4', y:206}).marque(7, '2,37');
    S.note('Regarde en bas : le bout de ligne entre 2,3 et 2,4, en gros. Dedans, dix petits pas : les centièmes.'); await S.suite();
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 32, 228); const Z2 = c09_zoom(S, {lo:'2,3', hi:'2,4', titre:'Zoom entre 2,3 et 2,4', fleche:true, but:7});
    await c09_e(S, Z2, {but:'Entre 2,3 et 2,4 : dix petits pas de 1 centième. Glisse la flèche jusqu’à 2,37.', nomme:() => `Là, c’est ${dec(230 + Z2.i(), 100)}. Je veux 2,37.`, indice:'2,3, c’est 2,30. Pars de 2,30. Avance de 7 petits pas : 2,31 · 2,32 · … · 2,37.', montre:'7 petits pas depuis 2,30 : 2,37.'});
    Z2.nomme('2,37'); await Z2.sauts(7);
    await c09_q(S, {q:'2,37 est plus près de…', opts:['2,3', '2,4'], bon:'2,4', fixe:true, oui:'7 petits pas depuis 2,3. 3 petits pas jusqu’à 2,4. Le plus près : 2,4.', non:() => 'Tu as coupé le 7. Mais 2,3 est à 7 petits pas, et 2,4 à 3 seulement. Le plus près : 2,4.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 50, 236); S.svg.append(tx(170, 80, 'à l’unité', 'etiq doux', 17), tx(170, 122, '2,37 ≈ 2', 'etiq', 38), tx(170, 172, 'au dixième', 'etiq doux', 17), tx(170, 214, '2,37 ≈ 2,4', 'etiq', 38));
    S.ask('Le même nombre, arrondi de deux façons.'); S.note('À l’unité : entre deux nombres entiers. Au dixième : entre deux nombres à 1 chiffre après la virgule. On dit toujours à quoi on arrondit.'); await S.suite(); }, undefined, 'voisins'),

  /* 3. Au dixième, avec le raccourci. Pour chaque nombre : il trouve d'abord les deux voisins, puis le plus près. Un qui reste, un qui va au-dessus, et un milieu aux centièmes (0,45). */
  sc([p('x', 'Le nombre (en centièmes)', 111, 989, 461, {gros:100, aff:x => dec(x, 100)})], async (S, v) => { const C0 = v.x % 10, L = [v.x, v.x - C0 + (C0 < 5 ? 8 : 2), 45];
    for(let t = 0; t < 3; t++){ if(t) S.vide(); c09_seul(); const x = L[t], T = Math.floor(x/10), C = x % 10, U = Math.floor(x/100), X = dec(x, 100), lo = dec(T), hi = dec(T + 1), bon = C >= 5 ? hi : lo; let Z = null;
      S.svg.classList.add('stable'); cadre(S, 32, 228); const ch = s('g'); S.svg.append(ch); ch.append(c09_chiffres(170, 156, X, 84));
      await c09_q(S, {q:(t ? '' : 'Arrondir au dixième : on garde 1 chiffre après la virgule. ') + `Les deux voisins de ${X}, au dixième ?`, opts:[{h:`${lo} et ${hi}`, v:'b'}, {h:`${U} et ${U + 1}`, v:'x1'}, {h:`${X} et ${dec(x + 1, 100)}`, v:'x2'}],
        apres:() => { ch.remove(); Z = c09_zoom(S, {lo, hi, titre:`Zoom entre ${lo} et ${hi}`}); Z.marque(C, X); },
        oui:`${X} a dépassé ${lo}. Il n’est pas arrivé à ${hi}. Ses deux voisins, au dixième : ${lo} et ${hi}.`,
        non:r => r === 'x1' ? `${U} et ${U + 1} : ses voisins à l’unité. Au dixième, on garde 1 chiffre : ${lo} et ${hi}.` : `Eux ont 2 chiffres après la virgule. Au dixième, on en garde 1 : ${lo} et ${hi}.`});
      await c09_q(S, {q:`${X} arrondi au dixième, c’est…`, opts:[lo, hi], bon, fixe:true, apres:() => { Z.chemin(C); Z.milieu('le milieu : ' + dec(10*T + 5, 100)); },
        oui:C === 5 ? `5 petits pas de chaque côté : pile au milieu. La règle : on va au-dessus, à ${hi}.` : `Le chiffre d’après est ${C} : ${c09_pas(C)} depuis ${lo}. ` + (C < 5 ? `Avant le milieu : on reste à ${lo}.` : `Le milieu est dépassé : on va à ${hi}.`),
        non:r => r === lo ? `Tu as choisi ${lo} : tu as coupé le ${C}. Mais ${c09_pas(C)}, ` + (C === 5 ? `c’est pile le milieu : la règle dit d’aller au-dessus, à ${hi}.` : `c’est après le milieu. Le plus près : ${hi}.`) : `Tu as choisi ${hi}. Mais le chiffre d’après est ${C} : ${c09_pas(C)} seulement depuis ${lo}. Avant le milieu : on reste à ${lo}.`});
      $('vif').className = 'gros'; S.vif(`${X} ≈ ${bon}`);
      if(t === 2){ S.ask('Au dixième, c’est le même raccourci qu’à l’unité.'); S.note('On garde 1 chiffre après la virgule. Le chiffre d’après décide. 0 à 4 : on reste. 5 à 9 : on va au dixième d’au-dessus.'); await S.suite(); } } },
    v => { if(v.x % 10 === 0) v.x += 1; if(Math.floor(v.x/10) % 10 === 9) v.x -= 10; }),

  /* Le piège : arrondir deux fois de suite. Il fait lui-même les deux arrondis (il sait maintenant arrondir au dixième), puis l'arrondi direct : pas le même résultat. */
  sc([], async S => { c09_seul(); const sv = S.svg; sv.classList.add('stable'); cadre(S, 50, 230); const T = tx(170, 152, '3,46', 'etiq', 44); sv.append(T);
    await c09_q(S, {q:'Léo veut arrondir 3,46 à l’unité. Il commence au dixième. 3,46 arrondi au dixième, c’est…', opts:['3,4', '3,5'], bon:'3,5', fixe:true, apres:() => { T.textContent = '3,46 → 3,5'; },
      oui:'Le chiffre d’après est 6 : le milieu est dépassé. Au dixième : 3,5.', non:() => 'Tu as choisi 3,4 : tu as coupé le 6. Mais 6 petits pas, c’est après le milieu. Au dixième : 3,5.'});
    await c09_q(S, {q:'Puis Léo arrondit 3,5 à l’unité. Il trouve…', opts:['3', '4'], bon:'4', fixe:true, apres:() => { T.textContent = '3,46 → 3,5 → 4'; T.setAttribute('font-size', 36); },
      oui:'3,5 est pile au milieu : on va au-dessus. Léo trouve 4.', non:() => 'Tu as choisi 3. Mais 3,5 est pile au milieu : on va au-dessus. Léo trouve 4.'});
    T.textContent = '3,46'; T.setAttribute('font-size', 76);
    await c09_q(S, {q:'Léo trouve 4. Et toi, en une seule fois ? 3,46 arrondi à l’unité, c’est…', opts:['3', '4'], bon:'3', fixe:true, apres:() => { sv.textContent = ''; c09_montre(S, 3, 4, 4.6, '3,46', {mil:'3,5'}); },
      oui:'3,46 est avant le milieu. Le plus près : 3. Léo s’est trompé.', non:() => 'Tu as choisi 4, comme Léo. Mais 3,46 est avant le milieu. Le plus près : 3.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 50, 230); S.svg.append(tx(170, 92, '3,46 → 3,5 → 4', 'etiq c09g', 30), tx(170, 120, 'deux arrondis à la suite : faux', 'etiq c09k', 16), tx(170, 180, '3,46 → 3', 'etiq', 36), tx(170, 210, 'un seul arrondi : juste', 'etiq c09v', 16));
    S.ask('Le piège de Léo : arrondir deux fois de suite.'); S.note('À chaque fois, il pousse un peu. À la fin, il a sauté par-dessus le milieu. On arrondit une seule fois, depuis le vrai nombre.'); await S.suite(); }, undefined, 'deuxfois'),

  /* 4. Quand le 9 déborde. D'abord : qu'y a-t-il après 2,9 ? Le tableau le montre cran par cran (9 dixièmes, 10 dixièmes, 1 unité de plus). Puis il pose 2,96 entre 2,9 et 3,0. Puis 3,0 = 3. Puis 4,97 et 9,5. */
  sc([], async S => { c09_seul(); const sv = S.svg; sv.classList.add('stable'); cadre(S, 30, 262);
    const Z = c09_zoom(S, {lo:2, hi:'?', y:92, zl:17, labs:{7:'2,7', 8:'2,8', 9:'2,9'}}); Z.marque(9, '2,9'); const T = c09_cases(S, 196).set(2, 9);
    await c09_q(S, {q:'Compte de dixième en dixième : <span class="nw">2,7 · 2,8 · 2,9.</span> Et juste après ?', opts:[{h:'3,0', v:'b'}, {h:'2,10', v:'x1'}, {h:'2,91', v:'x2'}],
      apres:async (ok, r) => { await S.wait(350); T.set(2, 10).trop(true); await S.wait(700); const vol = s('rect', {x:T.xd - 26, y:T.y + 14, width:52, height:20, rx:5, class:'c09vol'}); sv.append(vol); T.set(2, 0).trop(false);
        for(let k = 1; k <= 4; k++){ await S.wait(140); vol.setAttribute('x', T.xd - 26 + (T.xu - T.xd)*k/4); } await S.wait(200); vol.remove(); T.set(3, 0); Z.fin('3,0'); Z.ecart(9, 10, '1 dixième de plus'); if(r === 'x1') Z.marque(1, '2,10'); },
      oui:'9 dixièmes, et 1 de plus : 10 dixièmes. 10 dixièmes font 1 unité : elle passe à gauche de la virgule. Après 2,9 vient 3,0.',
      non:r => r === 'x1' ? '2,10, c’est 2,1. Il est tout à gauche, bien avant 2,9. Après 9 dixièmes : 10 dixièmes, donc 1 unité de plus. C’est 3,0.' : 'De 2,9 à 2,91, il n’y a qu’un centième. On compte de dixième en dixième. Après 9 dixièmes : 10 dixièmes, donc 1 unité de plus. C’est 3,0.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 32, 228); const Z2 = c09_zoom(S, {lo:'2,9', hi:'3,0', titre:'Zoom entre 2,9 et 3,0', fleche:true, but:6});
    await c09_e(S, Z2, {but:'Arrondis 2,96 au dixième. Ses deux voisins : 2,9 et 3,0. Glisse la flèche jusqu’à 2,96.', nomme:() => `Là, c’est ${dec(290 + Z2.i(), 100)}. Je veux 2,96.`, indice:'2,9, c’est 2,90. Pars de 2,90. Chaque petit pas : 1 centième. Avance de 6 petits pas.', montre:'6 petits pas depuis 2,90 : 2,96.'});
    Z2.nomme('2,96'); await Z2.sauts(6);
    await c09_q(S, {q:'2,96 est plus près de…', opts:['2,9', '3,0'], bon:'3,0', fixe:true, oui:'6 petits pas depuis 2,9. 4 petits pas jusqu’à 3,0. 2,96 arrondi au dixième : 3,0.', non:() => 'Tu as choisi 2,9 : tu as coupé le 6. Mais 2,9 est à 6 petits pas, et 3,0 à 4 seulement. 2,96 arrondi au dixième : 3,0.'});
    $('vif').className = 'gros'; S.vif('3,0 = 3'); S.ask('3,0 et 3 : c’est le même nombre.'); S.note('Après la virgule, un zéro à la fin ne change rien. Ici, on écrit 3,0 pour montrer qu’on a arrondi au dixième : 1 chiffre après la virgule.'); await S.suite();
    c09_vide(S); S.svg.append(tx(170, 150, '4,97', 'etiq', 76));
    await c09_q(S, {q:'4,97 arrondi au dixième, c’est…', opts:[{h:'5,0', v:'b'}, {h:'4,9', v:'x1'}, {h:'4,10', v:'x2'}], apres:() => { S.svg.textContent = ''; c09_montre(S, '4,9', '5,0', 7, '4,97', {mil:'4,95'}); },
      oui:'Le chiffre d’après est 7 : le milieu est dépassé. On va au dixième d’au-dessus. Après 4,9 vient 5,0.',
      non:r => r === 'x1' ? 'Tu as coupé le 7. Mais 7 petits pas, c’est après le milieu : on va au dixième d’au-dessus. Après 4,9 vient 5,0.' : '4,10, c’est 4,1 : bien plus petit que 4,97. Après 4,9 vient 5,0 : 10 dixièmes font 1 unité de plus.'});
    c09_vide(S); S.svg.append(tx(170, 150, '9,5', 'etiq', 76));
    await c09_q(S, {q:'9,5 arrondi à l’unité, c’est…', opts:[{h:'10', v:'b'}, {h:'9', v:'x1'}, {h:'9,6', v:'x2'}], apres:() => { S.svg.textContent = ''; c09_montre(S, 9, 10, 5, '9,5', {mil:'9,5'}); },
      oui:'9,5 est pile au milieu, entre 9 et 10. La règle : on va au nombre entier d’au-dessus. Après 9 vient 10.',
      non:r => r === 'x1' ? 'Tu as choisi 9. Mais 9,5 est pile au milieu : la règle dit d’aller au nombre entier d’au-dessus. Après 9 vient 10.' : 'À l’unité, il ne reste rien après la virgule. 9,6 a encore un chiffre. C’est le nombre entier qui change : après 9 vient 10.'}); }),

  /* 5. Au centième : d'abord un nombre qui s'arrête (0,668), avec ses voisins et le zoom. Ensuite seulement la calculatrice, les trois petits points, et le signe ≈ qu'il connaît déjà. */
  sc([], async S => { c09_seul(); S.svg.classList.add('stable'); cadre(S, 32, 228); const ch = s('g'); S.svg.append(ch); ch.append(c09_chiffres(170, 156, '0,668', 78)); let Z = null;
    await c09_q(S, {q:'Arrondir <b>au centième</b> : on garde 2 chiffres après la virgule. Les deux voisins de 0,668 ?', opts:[{h:'0,66 et 0,67', v:'b'}, {h:'0,6 et 0,7', v:'x1'}, {h:'0 et 1', v:'x2'}],
      apres:() => { ch.remove(); Z = c09_zoom(S, {lo:'0,66', hi:'0,67', titre:'Zoom entre 0,66 et 0,67'}); Z.marque(8, '0,668'); },
      oui:'0,668 a dépassé 0,66. Il n’est pas arrivé à 0,67. Il est entre les deux.',
      non:r => r === 'x1' ? '0,6 et 0,7 : ses voisins au dixième. Au centième, on garde 2 chiffres : 0,66 et 0,67.' : '0 et 1 : ses voisins à l’unité. Au centième, on garde 2 chiffres : 0,66 et 0,67.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 32, 228); Z = c09_zoom(S, {lo:'0,66', hi:'0,67', titre:'Zoom entre 0,66 et 0,67', fleche:true, but:8});
    await c09_e(S, Z, {but:'Ici, chaque petit pas : 1 millième. Glisse la flèche jusqu’à 0,668.', nomme:() => `Là, c’est ${Z.i() === 10 ? '0,67' : Z.i() ? '0,66' + Z.i() : '0,66'}. Je veux 0,668.`, indice:'0,66, c’est 0,660. Pars de 0,660. Avance de 8 petits pas : 0,661 · 0,662 · … · 0,668.', montre:'8 petits pas depuis 0,660 : 0,668.'});
    Z.nomme('0,668');
    await c09_q(S, {q:'0,668 est plus près de…', opts:['0,66', '0,67'], bon:'0,67', fixe:true, apres:() => { Z.chemin(8); Z.milieu('le milieu : 0,665'); },
      oui:'Le chiffre d’après est 8 : 8 petits pas depuis 0,66. Le milieu est dépassé. 0,668 arrondi au centième : 0,67.', non:() => 'Tu as choisi 0,66 : tu as coupé le 8. Mais 0,66 est à 8 petits pas, et 0,67 à 2 seulement. 0,668 arrondi au centième : 0,67.'});
    c09_vide(S); S.svg.append(tx(170, 150, '4,823', 'etiq', 70));
    await c09_q(S, {q:'4,823 arrondi au centième, c’est…', opts:[{h:'4,82', v:'b'}, {h:'4,83', v:'x1'}, {h:'4,8', v:'x2'}], apres:() => { S.svg.textContent = ''; c09_montre(S, '4,82', '4,83', 3, '4,823', {mil:'4,825'}); },
      oui:'Le chiffre d’après est 3 : avant le milieu. On reste à 4,82.',
      non:r => r === 'x1' ? 'Tu as choisi 4,83. Mais le chiffre d’après est 3 : avant le milieu. On reste à 4,82.' : '4,8, c’est arrondi au dixième. Au centième, on garde 2 chiffres. Le chiffre d’après est 3 : on reste à 4,82.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 30, 250); const ec = s('g'), res = s('g');
    S.svg.append(s('rect', {x:36, y:40, width:268, height:156, rx:18, class:'c09calc'}), s('rect', {x:52, y:56, width:236, height:84, rx:10, class:'c09ecran'}), tx(66, 78, '2 ÷ 3 =', 'etiq doux g', 16), ec, res);
    for(let k = 0; k < 5; k++) S.svg.append(s('rect', {x:58 + 46*k, y:154, width:38, height:28, rx:7, class:'c09key'})); ec.append(c09_chiffres(170, 126, '0,666666…', 34));
    S.ask('Tu partages 2 € entre 3 amis. Tu tapes 2 ÷ 3. La calculatrice affiche 0,666666…'); S.note('Les trois petits points veulent dire : les 6 continuent, sans jamais s’arrêter. Impossible de tout écrire. Alors on arrondit.'); await S.suite(); c09_efface(S);
    await c09_q(S, {q:'Arrondis 0,666666… au centième : on garde 2 chiffres après la virgule.', opts:[{h:'0,67', v:'b'}, {h:'0,66', v:'x1'}, {h:'0,7', v:'x2'}],
      apres:() => { ec.textContent = ''; ec.append(c09_chiffres(170, 126, '0,666666…', 34, {garde:4, rond:4, gris:5})); res.append(tx(170, 232, '0,666666… ≈ 0,67', 'etiq', 25)); },
      oui:'On garde 0,66. Le chiffre d’après est un 6 : le milieu est dépassé. On va au centième d’au-dessus : 0,67. Les 6 plus loin ne comptent pas.',
      non:r => r === 'x1' ? 'Tu as coupé. Mais le chiffre d’après est un 6 : le milieu est dépassé. On va au centième d’au-dessus : 0,67.' : '0,7, c’est arrondi au dixième : 1 seul chiffre après la virgule. Au centième, on en garde 2. Le chiffre d’après est un 6 : 0,67.'});
    S.ask('Chacun reçoit à peu près 0,67 € : 67 centimes.'); S.note(`Ce n’est pas exactement 0,67 : on écrit le signe ${c09_sig}. En pièces : 67, 67 et 66 centimes.`); await S.suite(); }),

  /* 6. Dans sa vie. L'essence, au centime : une fois on va au-dessus, une fois on reste. Les tee-shirts : il arrondit, il compte de 20 en 20 en les touchant, puis il dit si le vrai total est un peu plus ou un peu moins. */
  sc([], async S => { c09_seul();
    const pompe = (n, apr) => { S.svg.classList.add('stable'); cadre(S, 32, 228); const ec = s('g'), res = s('g'); S.svg.append(s('rect', {x:60, y:36, width:220, height:128, rx:14, class:'c09ecran'}), tx(170, 62, 'essence · 1 litre', 'etiq doux', 15), ec, tx(170, 152, 'euros', 'etiq doux', 15), res); ec.append(c09_chiffres(170, 124, n, 56));
      return () => { ec.textContent = ''; ec.append(c09_chiffres(170, 124, n, 56, {garde:4, rond:4})); res.append(tx(170, 212, `${n} € ≈ ${apr} €`, 'etiq', 26)); }; };
    let fin = pompe('1,859', '1,86');
    await c09_q(S, {q:'L’essence : 1,859 € le litre. Tu prends 1 litre. La plus petite pièce, c’est 1 centime. Tu paies…', opts:[{h:'1,86 €', v:'b'}, {h:'1,85 €', v:'x1'}, {h:'1,859 €', v:'x2'}], apres:() => fin(),
      oui:'Ici, pas le choix : 1,859 € n’existe pas en pièces. La caisse arrondit au centime. Le chiffre d’après est 9 : 1,86 €.',
      non:r => r === 'x1' ? 'La caisse arrondit au centime. Toi, tu as coupé le 9. Mais 9, c’est après le milieu : 1,86 €.' : 'D’habitude, tu paies le vrai prix. Mais 1,859 € n’existe pas en pièces. Ici, la caisse arrondit au centime. Le chiffre d’après est 9 : 1,86 €.'});
    c09_vide(S); fin = pompe('1,744', '1,74');
    await c09_q(S, {q:'Une autre station : 1,744 € le litre. Pour 1 litre, tu paies…', opts:[{h:'1,74 €', v:'b'}, {h:'1,75 €', v:'x1'}, {h:'1,744 €', v:'x2'}], apres:() => fin(),
      oui:'On garde 1,74. Le chiffre d’après est 4 : avant le milieu. On reste à 1,74 €.',
      non:r => r === 'x1' ? 'Tu es allé au-dessus. Mais le chiffre d’après est 4 : avant le milieu. On reste à 1,74 €. Arrondir, ce n’est pas toujours aller au-dessus.' : '1,744 € n’existe pas en pièces. La caisse arrondit au centime. Le chiffre d’après est 4 : on reste à 1,74 €.'});
    c09_vide(S); S.svg.classList.add('stable'); cadre(S, 16, 226); const A = c09_tee(S, '19,90 €', 20), bas = s('g'); S.svg.append(bas);
    await c09_q(S, {q:'5 tee-shirts à 19,90 € chacun. Pour compter vite : 19,90 €, c’est tout près de…', opts:[{h:'20 €', v:'b'}, {h:'19 €', v:'x1'}, {h:'10 €', v:'x2'}], apres:() => A.tag('≈ 20 €'),
      oui:'Il manque 10 centimes pour faire 20 €. C’est tout près.', non:r => r === 'x1' ? '19 € est à 90 centimes. 20 € est à 10 centimes seulement. Le plus près : 20 €.' : '10 €, c’est bien trop loin : presque la moitié du prix. Il manque seulement 10 centimes pour faire 20 €.'});
    A.touche();
    await c09_e(S, A, {but:'Cinq fois 20 €. Touche les tee-shirts, un par un : on compte de 20 en 20.', nomme:() => A.k() ? `Tu as compté ${plu(A.k(), 'tee-shirt')} : ${20*A.k()} €. Il en reste ${5 - A.k()}.` : 'Touche le premier tee-shirt : 20 €.', indice:'Chaque tee-shirt ajoute 20 : 20, 40, 60, 80, 100.', montre:'20, 40, 60, 80, 100.'});
    bas.append(tx(170, 168, 'à peu près 100 €', 'etiq', 28));
    await c09_q(S, {q:'Chaque prix a été arrondi au-dessus. Le vrai total : moins que 100 €, ou plus ?', opts:[{h:'Moins', v:'b'}, {h:'Plus', v:'x1'}, {h:'Pile 100 €', v:'x2'}], apres:() => { bas.append(tx(170, 195, '5 fois 10 centimes = 50 centimes', 'etiq c09m', 16), tx(170, 218, '100 € moins 50 centimes = 99,50 €', 'etiq c09m', 16)); },
      oui:'Chaque prix : 10 centimes de moins que 20 €. Les cinq : 50 centimes de moins.'}); }),

  /* Quand l'à-peu-près tombe pile sur son argent : de quel côté a-t-il arrondi ? Deux paniers, le même total rond (10 €), deux réponses opposées. */
  sc([], async S => { c09_seul();
    for(const [PR, vrai, haut, fin] of [[[490, 295, 195], '9,80 €', true, 'Tu as assez, c’est sûr.'], [[510, 305, 220], '10,35 €', false, 'Avec 10 €, il manque 35 centimes.']]){ if(!haut) c09_vide(S); S.svg.classList.add('stable'); cadre(S, 6, 240);
      const A = c09_etiq(S, PR), bas = s('g'); S.svg.append(bas); bas.append(s('rect', {x:115, y:132, width:110, height:58, rx:9, class:'c09bil'}), tx(170, 172, '10 €', 'etiq', 30), tx(170, 214, 'ton argent', 'etiq doux', 16));
      await c09_e(S, A, {but:(haut ? 'Tu as 10 €. ' : 'Encore 10 €. Trois autres articles. ') + 'Arrondis chaque prix à l’euro : touche le prix rond le plus près.',
        nomme:() => { const k = A.faux(), c = PR[k], lo = A.lo[k]; return A.sel[k] === null ? `Il manque le prix rond de ${EURO(c)} : touche ${lo} € ou ${lo + 1} €.` : `Regarde ${EURO(c)}. ${A.sel[k]} € est à ${c09_cts(Math.abs(c - 100*A.sel[k]))}. ${A.bon[k]} € est à ${c09_cts(Math.abs(c - 100*A.bon[k]))} seulement.`; },
        indice:'Regarde le chiffre juste après la virgule. 0 à 4 : l’euro d’en dessous. 5 à 9 : l’euro d’au-dessus.', montre:PR.map((c, k) => `${EURO(c)} ≈ ${A.bon[k]} €.`).join(' ')});
      bas.textContent = ''; bas.append(tx(170, 172, '5 + 3 + 2 = 10', 'etiq', 34)); A.cote();
      await c09_q(S, {q:`À peu près 10 € : pile ton argent ! Mais tu as arrondi les trois prix ${haut ? 'au-dessus' : 'en dessous'}. Le vrai total : moins que 10 €, ou plus ?`, opts:[{h:'Moins', v:haut ? 'b' : 'x1'}, {h:'Plus', v:haut ? 'x1' : 'b'}, {h:'Pile 10 €', v:'x2'}], fixe:true,
        apres:() => bas.append(tx(170, 204, 'vrai total : ' + vrai, 'etiq c09m', 19), tx(170, 230, 'ton argent : 10 €', 'etiq c09b', 19)),
        oui:(haut ? 'Chaque vrai prix est un peu moins que son prix rond. Le vrai total aussi : ' : 'Chaque vrai prix est un peu plus que son prix rond. Le vrai total aussi : ') + vrai + '. ' + fin,
        non:r => (r === 'x2' ? '10 €, c’est seulement un à-peu-près. ' : '') + (haut ? 'Chaque vrai prix est un peu moins que son prix rond. Le vrai total aussi : ' : 'Chaque vrai prix est un peu plus que son prix rond. Le vrai total aussi : ') + vrai + '. ' + fin}); }
    S.ask('Un à-peu-près, ce n’est pas le vrai prix.'); S.note('Si ton à-peu-près tombe tout près de ton argent : regarde de quel côté tu as arrondi. Au-dessus : le vrai total est un peu moins. En dessous : un peu plus.'); await S.suite(); }, undefined, 'trop')
];

/* le défi : chaque question dit son idée et sa page. Les nombres ne sont jamais ceux de la leçon.
   Un tirage par partie (c09_tir) : parmi les questions « unité sur la ligne » et « au dixième », l'une reste en dessous et l'autre va au-dessus. Toujours monter, ou toujours couper, ne suffit pas. */
let c09_T = null;
const c09_tir = S => { if(!c09_T || typeof S.q !== 'number' || S.q <= c09_T.q) c09_T = {haut:Math.random() < .5}; c09_T.q = typeof S.q === 'number' ? S.q : 99; return c09_T; };
/* un nombre du défi ne revient pas au passage suivant : on tire parmi ceux qu'il n'a pas encore vus */
const c09_vus = {};
const c09_neuf = (cle, L) => { const V = c09_vus[cle] = c09_vus[cle] || []; let R = L.filter(x => !V.includes(String(x))); if(!R.length){ const d = V[V.length - 1]; V.length = 0; R = L.filter(x => String(x) !== d); } const x = pick(R); V.push(String(x)); return x; };
const DA = [
  QD('Égal, ou à peu près', 'signe', S => { const [x, z, bon, pq] = c09_neuf('signe', [['5,90 €', '6 €', 'ap', 'Il manque 10 centimes pour faire 6 € : tout près, mais pas pareil.'], ['3,5', '3,50', 'eg', 'Après la virgule, un zéro à la fin ne change rien : c’est exactement le même nombre.'], ['7,05 €', '7 €', 'ap', 'Il y a 5 centimes de plus que 7 € : tout près, mais pas pareil.'], ['0,80 €', '0,8 €', 'eg', 'Après la virgule, un zéro à la fin ne change rien : c’est exactement le même prix.'], ['9,95 €', '10 €', 'ap', 'Il manque 5 centimes pour faire 10 € : tout près, mais pas pareil.']]); let m;
    return qcm(S, {q:'Quel signe va entre les deux ?', opts:[{h:'<span class="gsg">=</span>', v:'eg'}, {h:'<span class="gsg" data-dit="à peu près égal">≈</span>', v:'ap'}], bon, fixe:true, garde:true,
      avant:() => { c09_seul(); S.svg.classList.add('stable'); cadre(S, 50, 200); m = tx(170, 128, '?', 'etiq doux', 46); S.svg.append(tx(136, 124, x, 'etiq dr', 34), m, tx(204, 124, z, 'etiq g', 34)); },
      apres:() => { m.textContent = bon === 'ap' ? '≈' : '='; m.setAttribute('class', 'etiq c09b'); m.setAttribute('font-size', 56); }, pq:pq + (bon === 'ap' ? ' On met le signe « à peu près égal ».' : ' On met le signe « = ».')}); }),
  QD('Arrondir à l’unité, sur la ligne', 2, S => { c09_seul(); const haut = c09_tir(S).haut, x = c09_neuf('ligne' + haut, haut ? [57, 76, 19, 88, 36] : [71, 34, 52, 81, 14]), U = Math.floor(x/10), D = x % 10, bon = Math.round(x/10), A = ligne(S, {max:10, n:1, but:bon}); S.svg.classList.add('stable'); cadre(S, 90, 252); A.pose(bon > 5 ? 0 : 10); c09_repere(S, x);
    return uneFois(S, A, `Arrondis ${dec(x)} à l’unité : place la flèche sur le nombre entier le plus près.`, () => { c09_loupe(S, U, D); return `Ta flèche était sur ${A.i()}. Regarde le zoom : ${bon} est à ${c09_pas(Math.min(D, 10 - D))} seulement.`; }); }),
  QD('Pile au milieu', 'milieu', S => { c09_seul(); const x = c09_neuf('milieu', [65, 25, 15, 55, 125]), U = Math.floor(x/10);
    return qcm(S, {q:`${dec(x)} arrondi à l’unité, c’est…`, opts:[{h:String(U + 1), v:'b'}, {h:String(U), v:'x1'}, {h:dec(x + 1), v:'x2'}], avant:() => S.svg.append(tx(170, 150, dec(x), 'etiq', 76)),
      apres:() => { S.svg.textContent = ''; c09_montre(S, U, U + 1, 5, '', {mil:dec(x)}); }, pq:`${dec(x)} est pile au milieu, entre ${U} et ${U + 1} : 5 petits pas de chaque côté. La règle : au milieu, on va au-dessus. Ici, ${U + 1}.`}); }),
  QD('Un chiffre décide', 'deux', S => { c09_seul(); const [n, U] = c09_neuf('deux', [['5,48', 5], ['8,47', 8], ['1,49', 1], ['2,45', 2], ['6,48', 6]]);
    return qcm(S, {q:`${n} arrondi à l’unité, c’est…`, opts:[{h:String(U), v:'b'}, {h:String(U + 1), v:'x1'}, {h:U + ',5', v:'x2'}], avant:() => S.svg.append(tx(170, 150, n, 'etiq', 76)),
      apres:() => { S.svg.textContent = ''; S.svg.classList.add('stable'); cadre(S, 24, 232); S.svg.append(c09_chiffres(170, 76, n, 56, {rond:2, gris:3})); const Z = c09_zoom(S, {lo:U, hi:U + 1, y:186, chiffres:true}); Z.milieu('le milieu', 52); Z.marque(+n.replace(',', '.')*10 - 10*U, ''); },
      pq:`Un seul chiffre décide : le 4, juste après la virgule. Avant le milieu : on reste à ${U}. On arrondit une seule fois.`}); }),
  QD('Arrondir au dixième', 3, S => { c09_seul(); const haut = !c09_tir(S).haut, x = c09_neuf('dix' + haut, haut ? [587, 126, 738, 69] : [582, 123, 731, 64]), T = Math.floor(x/10), C = x % 10, X = dec(x, 100), lo = dec(T), hi = dec(T + 1), ent = String(Math.round(x/100));
    return qcm(S, {q:`${X} arrondi au dixième, c’est…`, opts:[{h:haut ? hi : lo, v:'b'}, {h:haut ? lo : hi, v:'x1'}, {h:ent, v:'x2'}], avant:() => S.svg.append(tx(170, 150, X, 'etiq', 76)), apres:() => c09_montre(S, lo, hi, C, X, {mil:dec(10*T + 5, 100)}),
      pq:`Au dixième : 1 chiffre après la virgule. Les voisins : ${lo} et ${hi}. Le chiffre d’après est ${C} : ` + (haut ? `le milieu est dépassé. On va à ${hi}.` : `avant le milieu. On reste à ${lo}.`)}); }),
  QD('Quand le 9 déborde', 4, S => { c09_seul(); const [n, lo, hi, C, piege] = c09_neuf('neuf', [['6,98', '6,9', '7,0', 8, '6,10'], ['1,97', '1,9', '2,0', 7, '1,10'], ['7,96', '7,9', '8,0', 6, '7,10'], ['0,98', '0,9', '1,0', 8, '0,10'], ['5,99', '5,9', '6,0', 9, '5,10']]);
    return qcm(S, {q:`${n} arrondi au dixième, c’est…`, opts:[{h:hi, v:'b'}, {h:lo, v:'x1'}, {h:piege, v:'x2'}], avant:() => S.svg.append(tx(170, 150, n, 'etiq', 76)), apres:() => c09_montre(S, lo, hi, C, n),
      pq:`Le chiffre d’après est ${C} : le milieu est dépassé. On va au dixième d’au-dessus. Après ${lo} vient ${hi} : 10 dixièmes font 1 unité de plus.`}); }),
  QD('Arrondir au centième, au centime', 5, S => { c09_seul(); const [q, n, lo, hi, C, autre, pq] = c09_neuf('cent', [['0,333… arrondi au centième, c’est…', '0,333…', '0,33', '0,34', 3, '0,3', 'On garde 0,33. Le chiffre d’après est 3 : avant le milieu. On reste à 0,33.'],
      ['L’essence : 1,932 € le litre. Pour 1 litre, tu paies…', '1,932', '1,93', '1,94', 2, '1,932', 'Au centime : 2 chiffres après la virgule. Le chiffre d’après est 2 : avant le milieu. On reste à 1,93 €.'],
      ['0,164 arrondi au centième, c’est…', '0,164', '0,16', '0,17', 4, '0,2', 'On garde 0,16. Le chiffre d’après est 4 : avant le milieu. On reste à 0,16.'],
      ['L’essence : 1,681 € le litre. Pour 1 litre, tu paies…', '1,681', '1,68', '1,69', 1, '1,681', 'Au centime : 2 chiffres après la virgule. Le chiffre d’après est 1 : avant le milieu. On reste à 1,68 €.']]), eu = q.includes('€') ? ' €' : '';
    return qcm(S, {q, opts:[{h:lo + eu, v:'b'}, {h:hi + eu, v:'x1'}, {h:autre + eu, v:'x2'}], avant:() => S.svg.append(tx(170, 150, n, 'etiq', 70)), apres:() => c09_montre(S, lo, hi, n.includes('…') ? 3.3 : C, n), pq}); }),
  QD('Estimer un total : un peu plus, ou un peu moins ?', 'trop', async S => { c09_seul(); const [PR, r, faux, haut] = c09_neuf('total', [[[390, 595], [4, 6], 9, true], [[410, 305], [4, 3], 8, false], [[285, 590], [3, 6], 8, true], [[520, 310], [5, 3], 9, false], [[185, 490], [2, 5], 6, true], [[620, 305], [6, 3], 10, false]]), N = r[0] + r[1], calc = `${r[0]} + ${r[1]} = ${N}`;
    S.svg.classList.add('stable'); cadre(S, 30, 200); const bas = s('g'); S.svg.append(c09_tag(96, 70, EURO(PR[0]), 110).g, tx(170, 78, '+', 'etiq', 30), c09_tag(244, 70, EURO(PR[1]), 110).g, bas);
    const ok1 = await qcm(S, {q:`${EURO(PR[0])} + ${EURO(PR[1])}, c’est à peu près…`, opts:[{h:N + ' €', v:'b'}, {h:faux + ' €', v:'x1'}, {h:`${r[0]}${r[1]} €`, v:'x2'}], garde:true, avant:() => {}, apres:() => bas.append(tx(170, 150, calc, 'etiq', 34))});
    if(!ok1){ S.pourquoi = `${EURO(PR[0])}, c’est tout près de ${r[0]} €. ${EURO(PR[1])}, tout près de ${r[1]} €. ${calc} : à peu près ${N} €.`; return false; }
    $('ans').textContent = ''; $('ans').className = '';
    return qcm(S, {q:`Oui, à peu près ${N} €. Tu as arrondi les deux prix ${haut ? 'au-dessus' : 'en dessous'}. Le vrai total : moins que ${N} €, ou plus ?`, opts:[{h:'Moins', v:haut ? 'b' : 'x1'}, {h:'Plus', v:haut ? 'x1' : 'b'}, {h:`Pile ${N} €`, v:'x2'}], fixe:true, garde:true, avant:() => {},
      apres:() => bas.append(tx(170, 186, 'vrai total : ' + EURO(PR[0] + PR[1]), 'etiq c09m', 19)), pq:haut ? `Arrondi au-dessus : chaque vrai prix est un peu en dessous de son prix rond. Le vrai total est un peu moins que ${N} € : ${EURO(PR[0] + PR[1])}.` : `Arrondi en dessous : chaque vrai prix est un peu au-dessus de son prix rond. Le vrai total est un peu plus que ${N} € : ${EURO(PR[0] + PR[1])}.`}); })
];

/* ───────── « Refais-le ici » du chapitre 9 : tout le chemin, seul. Les deux voisins, la place sur la ligne, le côté du milieu, l'arrondi.
   Deux nombres neufs : un qui va au-dessus (à l'unité), un qui reste (au dixième, avec un 9 qui ne déborde pas). Le milieu est toujours marqué, les pas toujours comptés des deux côtés. */
const C09_PONT = [
  {X:'8,7', a:'à l’unité', lo:'8', hi:'9', k:7, mil:'8,5', u:d => dec(80 + d), dep:'8', vois:[{h:'8 et 9', v:'b'}, {h:'8,6 et 8,8', v:'x1'}, {h:'7 et 8', v:'x2'}],
    nv:{x1:'À l’unité, on veut deux nombres entiers, sans virgule : 8 et 9.', x2:'8,7 a déjà dépassé 8. Il est entre 8 et 9.'},
    fin:[{h:'9', v:'b'}, {h:'8', v:'x1'}, {h:'8,5', v:'x2'}], nf:{x1:'Tu as coupé le 7. Mais 8,7 est après le milieu. Le plus près : 9.', x2:'8,5, c’est le milieu. On veut le voisin le plus près : 9.'}},
  {X:'3,94', a:'au dixième', lo:'3,9', hi:'4,0', k:4, mil:'3,95', u:d => dec(390 + d, 100), dep:'3,90', vois:[{h:'3,9 et 4,0', v:'b'}, {h:'3 et 4', v:'x1'}, {h:'3,93 et 3,95', v:'x2'}],
    nv:{x1:'3 et 4 : ses voisins à l’unité. Au dixième, on garde 1 chiffre après la virgule : 3,9 et 4,0.', x2:'Eux ont 2 chiffres après la virgule. Au dixième, on en garde 1 : 3,9 et 4,0.'},
    fin:[{h:'3,9', v:'b'}, {h:'4,0', v:'x1'}, {h:'3,8', v:'x2'}], nf:{x1:'4,0 est à 6 petits pas. 3,9 est à 4 petits pas seulement. On reste à 3,9.', x2:'3,8, c’est trop loin : 3,94 est entre 3,9 et 4,0. Le plus près : 3,9.'}}];
function c09_pont(){ const f = async S => { for(let t = 0; t < C09_PONT.length; t++){ const T = C09_PONT[t], D = T.k, tag = 'Refais-le ici · nombre ' + (t + 1) + ' sur ' + C09_PONT.length; c09_vide(S); S.vif(tag); S.svg.classList.add('stable'); cadre(S, 32, 228);
      const g0 = s('g', null, tx(170, 128, T.X, 'etiq', 76), tx(170, 186, T.a, 'etiq c09b', 24)); S.svg.append(g0);
      await c09_q(S, {q:`À toi, sans aide. Arrondis ${T.X} ${T.a}. D’abord : ses deux voisins ?`, opts:T.vois, oui:`${T.X} a dépassé ${T.lo}. Il n’est pas arrivé à ${T.hi}. Il est entre les deux.`, non:r => T.nv[r]});
      g0.remove(); const Z = c09_zoom(S, {lo:T.lo, hi:T.hi, titre:`Zoom entre ${T.lo} et ${T.hi}`, fleche:true, but:D});
      await c09_e(S, Z, {but:`Glisse la flèche jusqu’à ${T.X}.`, nomme:() => `Là, c’est ${Z.i() % 10 ? T.u(Z.i()) : Z.i() ? T.hi : T.lo}. Je veux ${T.X}.`, indice:(T.dep === T.lo ? '' : `${T.lo}, c’est ${T.dep}. `) + `Pars de ${T.dep}. Avance de ${c09_pas(D)}.`, montre:`${c09_pas(D)} depuis ${T.dep} : ${T.X}.`});
      Z.nomme(T.X); Z.milieu('le milieu : ' + T.mil);
      await c09_q(S, {q:`Le milieu, c’est ${T.mil}. ${T.X} est…`, opts:[{h:'avant le milieu', v:D < 5 ? 'b' : 'x1'}, {h:'pile au milieu', v:'x2'}, {h:'après le milieu', v:D < 5 ? 'x1' : 'b'}], fixe:true, apres:() => Z.chemin(D),
        oui:`${c09_pas(D)} depuis ${T.lo}. ${c09_pas(10 - D)} jusqu’à ${T.hi}. ` + (D < 5 ? `Le milieu n’est pas atteint.` : `Le milieu est dépassé.`), non:() => `${c09_pas(D)} depuis ${T.lo}. Le milieu, c’est 5 petits pas. ` + (D < 5 ? `${T.X} est avant.` : `${T.X} est après.`)});
      await c09_q(S, {q:`Alors ${T.X} arrondi ${T.a}, c’est…`, opts:T.fin, oui:(D < 5 ? `Avant le milieu : on reste à ${T.lo}.` : `Après le milieu : on va à ${T.hi}.`) + ' On prend le voisin le plus près.', non:r => T.nf[r]});
      if(t === C09_PONT.length - 1){ $('vif').className = 'gros'; S.vif(`${T.X} ≈ ${T.lo}`); S.ask('Voilà tout le chemin, pour n’importe quel nombre.'); S.note('Je trouve les deux voisins. Je regarde le milieu. Je prends le plus près. Pile au milieu : je vais au-dessus.'); await S.suite(); } } };
  f.id = 'pont'; f.pont = C09_PONT; return f; }

/* ───────── le Coup d'œil : des nombres neufs, à l'unité ET au dixième, autant qui restent que d'autres qui vont au-dessus. Chaque erreur reçoit sa raison (c09_PQ). */
const c09_PQ = {};
const C09_OEIL = [['2,8', 'u', '3', '2'], ['5,3', 'u', '5', '6'], ['10,5', 'u', '11', '10'], ['14,2', 'u', '14', '15'], ['0,9', 'u', '1', '0'], ['19,6', 'u', '20', '19'], ['4,48', 'u', '4', '5'], ['6,52', 'u', '7', '6'], ['11,47', 'u', '11', '12'], ['9,07', 'u', '9', '10'],
  ['3,28', 'd', '3,3', '3,2'], ['5,41', 'd', '5,4', '5,5'], ['0,75', 'd', '0,8', '0,7'], ['6,93', 'd', '6,9', '7,0'], ['8,96', 'd', '9,0', '8,10'], ['2,14', 'd', '2,1', '2,2']].flatMap(([x, m, bon, faux]) => {
    const c = +x.split(',')[1][m === 'u' ? 0 : 1], pq = (m === 'u' ? `Le chiffre juste après la virgule <span class="nw">est ${c}.</span> ` : `Au dixième, on garde 1 chiffre. Le chiffre d’après <span class="nw">est ${c}.</span> `) + (c < 5 ? `Avant le milieu : on reste à ${bon}.` : c === 5 ? `Au milieu ou après : on va à ${bon}.` : `Après le milieu : on va à ${bon}.`),
      g = {type:'ecrit', lignes:[x, m === 'u' ? 'à l’unité' : 'au dixième']}, n1 = `${x} ≈ ${bon}`, n2 = `${x} ≈ ${bon} (pas ${faux})`; c09_PQ[n1] = 'C’est bien arrondi. ' + pq; c09_PQ[n2] = 'C’est mal arrondi. ' + pq + (faux === '8,10' ? ' Et 8,10, c’est 8,1.' : '');
    return [{g, d:{type:'ecrit', txt:'≈ ' + bon}, pareil:1, nom:n1}, {g, d:{type:'ecrit', txt:'≈ ' + faux}, pareil:0, nom:n2}]; });
{ const av = oeilPourquoi; oeilPourquoi = p => (p.nom && c09_PQ[p.nom]) || av(p); }
