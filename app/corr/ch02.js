/* ───────── outils du chapitre 2 (les gestes et les mots viennent du chapitre 1 : c01_…) ───────── */
const c02_css = () => { c01_css(); if($('c02css')) return; document.head.append(h('style', {id:'c02css'}, `
.c02rond{fill:#fff;stroke-width:2;pointer-events:none} .c02rond.b{stroke:var(--bas)} .c02rond.h{stroke:var(--haut)} .c02n{font-family:var(--corps);font-weight:700;text-anchor:middle;pointer-events:none} .c02n.b{fill:var(--bas)} .c02n.h{fill:var(--haut)}
.c02bon{pointer-events:none} .c02bon path{fill:none;stroke:var(--encre);stroke-width:var(--ep,3.4);stroke-linecap:round;stroke-linejoin:round} .c02bon circle{fill:var(--encre)} .c02bon path.halo{stroke:#fff;stroke-width:var(--eh,7.5)} .c02bon circle.halo{fill:#fff;stroke:#fff;stroke-width:4} .c02tr{stroke:var(--bas);stroke-width:7;stroke-linecap:round;opacity:.45;pointer-events:none}
.c02fil{stroke:var(--doux);stroke-width:2;stroke-dasharray:3 4} .c02vol{pointer-events:none;transition:transform .8s ease-in-out} .c02vol .corps{fill:var(--pris)}
.c02pose .bouteille .part:not(.pris) .corps{fill:var(--papier,#fff);fill-opacity:.01} .c02mi{stroke:var(--doux);stroke-width:2;stroke-dasharray:5 4;pointer-events:none}
.c02paire{display:flex;align-items:center;gap:12px;margin-top:6px} .c02paire svg{flex:none} .c02cas{display:block;font-weight:700}`)); };
const c02_pose = S => { c01_seul(S); c02_css(); S.svg.classList.add('c02pose'); };
const c02_neuf = S => { S.vide(); c02_pose(S); };
/* poser la question ; ratée, la même idée revient avec d'autres nombres : il la refait seul */
const c02_encore = async (S, cas, f) => { for(let i = 0; i < cas.length; i++){ if(i) c02_neuf(S); if(await f(cas[i], i)) return true; } return false; };
/* compter des parts sur le dessin : rond bleu = le bas, rond orange = le haut */
/* le bonhomme qui marche sur la droite. Un pas du bonhomme = une tranche de la droite : le pied de devant part d'un trait et se pose sur le trait suivant,
   le corps suit, le pied de derrière le rejoint. Les jambes s'allongent pendant l'enjambée (c'est un dessin, pas un vrai squelette). Pieds en (x, y). */
/* Le bonhomme. Ses jambes ont la longueur qu'il faut pour que l'écart g entre deux traits soit un vrai pas : ni grand écart, ni petits pas.
   Plus l'écart est grand, plus il est grand. Ses bras balancent quand il marche. */
const c02_taille = g => { const Lj = Math.max(30, Math.min(70, g*.9)), rt = Lj > 44 ? 7 : 6, tr = Math.min(Lj*.42, 93 - Lj); return {Lj, tr, rt, haut:Lj + tr + 2*rt + 1}; };
const c02_marcheur = (x, y, g) => { const {Lj, tr, rt, haut} = c02_taille(g), br = tr*1.05 + 4, ep = Math.max(3.2, Math.min(4.4, Lj*.075));
  const mk = c => [s('path', {class:c}), s('circle', {class:c, r:rt})], [ph, ch] = mk('halo'), [pt, ct] = mk(''), G = s('g', {class:'c02bon'}, ph, ch, pt, ct), r1 = v => Math.round(v*10)/10; G.style.setProperty('--ep', ep.toFixed(1)); G.style.setProperty('--eh', (ep*2.2).toFixed(1));
  const pose = (dev, yd, der, yr) => { const hx = (dev + der)/2, e = Math.abs(dev - der)/2, hy = y - Math.sqrt(Math.max(Lj*Lj*.3, Lj*Lj - e*e)), ec = Math.max(0, 3 - e), f = Math.min(1, e/(g/2)), a = .3 + .45*f, ey = hy - tr, bx = br*Math.sin(a), by = br*Math.cos(a), P = (u, w) => r1(u) + ' ' + r1(w),
      d = `M${P(hx, hy)}L${P(dev + ec, yd)}M${P(hx, hy)}L${P(der - ec, yr)}M${P(hx, hy)}L${P(hx, ey)}M${P(hx, ey + 3)}L${P(hx - bx, ey + 3 + by)}M${P(hx, ey + 3)}L${P(hx + bx, ey + 3 + by)}`;
    [ph, pt].forEach(q => q.setAttribute('d', d)); [ch, ct].forEach(q => { q.setAttribute('cx', r1(hx)); q.setAttribute('cy', r1(ey - rt - 1)); }); };
  pose(x, y, x, y);
  return {g:G, haut, async pas(S, a, b){ const N = 9, leve = v => y - Lj*.17*Math.sin(Math.PI*v), doux = v => (1 - Math.cos(Math.PI*v))/2;
      for(let k = 1; k <= N; k++){ await S.wait(34); const v = k/N; pose(a + (b - a)*doux(v), leve(v), a, y); }          // le pied de devant va se poser sur le trait suivant
      for(let k = 1; k <= N; k++){ await S.wait(34); const v = k/N; pose(b, y, a + (b - a)*doux(v), leve(v)); } }}; };          // le pied de derrière le rejoint
const c02_num = (S, L, sorte) => { const g = s('g'); L.forEach((q, i) => g.append(s('circle', {cx:q.cx, cy:q.cy, r:13, class:'c02rond ' + sorte}), s('text', {x:q.cx, y:q.cy + 6, 'font-size':17, class:'c02n ' + sorte}, String(i + 1)))); S.svg.append(g); return g; };
/* les parts qu'il n'a pas prises, avec leur couleur : « jaunes » pour une pizza, « marron » pour une tablette, « vides » pour une bouteille */
const c02_reste = o => /pizza/.test(o) ? 'jaunes' : /tablette/.test(o) ? 'marron' : 'vides';
/* les pas numérotés sous la droite : 1 est ENTRE 0 et le premier trait. Ils arrivent quand il se trompe. */
const c02_pas = (S, T, y) => { if(S.svg.querySelector('.c02pas')) return; const g = s('g', {class:'c02pas'}), z = T > 9 ? 9 : T > 5 ? 10 : 12, h = T > 9 ? 52 : 24; for(let i = 0; i < T; i++){ const x = 30 + 280*(i + .5)/T; g.append(s('circle', {cx:x, cy:y + h, r:z, class:'c02rond b'}), s('text', {x, y:y + h + z*.42, 'font-size':z*1.3, class:'c02n b'}, String(i + 1))); } S.svg.append(g); };
/* une erreur sur la droite : les pas se numérotent, et le message dit où il est ET où aller (à chaque erreur) */
const c02_aide = (S, A, T, y, dit) => { const f = () => { c02_pas(S, T, y); return A.i() ? dit() : 'La flèche est encore à 0. Glisse-la vers la droite.'; }; return {nomme:f, indice:f}; };
const c02_pris = M => M.parts.filter(q => q.classList.contains('pris'));
/* il touche k parts. dit(c) : ce qui s'écrit à chaque part touchée. fixe(part) : une part qu'on ne peut plus rendre. */
const c02_touche = (S, M, k, dit, fixe) => new Promise(res => { S.svg.classList.add('touche'); S.cible = {k}; M.touche = part => { if(fixe && fixe(part)) return; prendre(part, !part.classList.contains('pris')); const c = c02_pris(M).length; if(dit) dit(c); if(c === k){ M.touche = null; S.svg.classList.remove('touche'); S.cible = null; res(); } }; });
/* les parts prises se rassemblent : celles de la pizza 2 glissent une par une dans les trous de la pizza 1. Rend vrai si quelque chose a bougé. */
async function c02_rassemble(S, M){ const trous = M.F[0].parts.filter(q => !q.classList.contains('pris')), venues = M.F[1].parts.filter(q => q.classList.contains('pris')), k = Math.min(trous.length, venues.length), deg = a => a*180/Math.PI;
  for(let i = 0; i < k; i++){ const de = venues[i], a = trous[i], A = M.F[1].o, B = M.F[0].o, w = Math.PI/M.n, c = s('g', {class:'c02vol'}, s('path', {d:arc(0, 0, A.r*.84, -w, w), class:'corps'})), r0 = deg(de.am); let r1 = deg(a.am); if(r1 - r0 > 180) r1 -= 360; if(r1 - r0 < -180) r1 += 360;
    c.style.transform = `translate(${A.cx}px,${A.cy}px) rotate(${r0}deg)`; prendre(de, false); S.svg.append(c); await S.wait(60); c.style.transform = `translate(${B.cx}px,${B.cy}px) rotate(${r1}deg)`; await S.wait(900); c.remove(); prendre(a); }
  return k > 0; }
/* il écrit la fraction lui-même (geste du chapitre 1). o : {quoi:'la pizza', U (nombre d'unités dessinées), titre} */
function c02_ecris(S, a, b, o){ o = o || {}; const A = c01_ecris(S, a, b, o.titre), U = o.U || 1, quoi = o.quoi || 'la tablette';
  A.dit = () => { const H = A.h(), D = A.d(); return !H || !D ? 'Il manque un nombre. Il en faut un en haut et un en bas.' : H === b && D === a ? `Tu as inversé les deux nombres. En bas : en combien de parts égales on coupe ${quoi}.` : U > 1 && D === U*b ? `En bas, tu as mis ${D} : toutes les parts des ${U} dessins. Mais chaque dessin est coupé en ${b}.` :
    D === b - a ? `En bas, tu as mis ${D} : seulement les parts ${c02_reste(quoi)}. Il faut toutes les parts.` : D !== b ? `En bas, tu as mis ${D}. En combien de parts égales on coupe ${quoi} ? Compte-les.` : `En bas, ${D} : c’est bon. En haut, tu as mis ${H}. Combien de parts prises ?`; };
  A.indice = () => `En bas : on coupe ${quoi} en ${b}. En haut : ${plu(a, 'part')}.`; A.montre = `Coupé en ${b} : ${b} en bas. ${plu(a, 'part')} : ${a} en haut.`; return A; }
const c02_ecrisEssai = (S, A, but) => essaie(S, A, {but, nomme:A.dit, indice:A.indice, montre:A.montre});
/* une fraction que la voix ne lit pas quand on demande justement comment elle se lit */
const c02_muet = (a, b) => `<span class="fr" data-dit="cette fraction"><span class="n">${a}</span><span class="d">${b}</span></span>`;
/* l'atelier (couper, puis prendre) : quand on recoupe, un mot le dit ; et il dit toujours ce que l'élève a fabriqué */
function c02_atelier(S, a, b, forme){ const multi = a > b, titre = $('vif').innerHTML, A = S.atelier({forme, multi}), M = A.F, coupe0 = M.coupe, t0 = M.touche, pose0 = A.pose, o = OBJ(forme); A.pont = true; S.cible = {n:b, k:a}; let seul = false;
  M.coupe = n => { const k = A.k(); const r = coupe0(n); if(k && !seul){ c01_net(); S.vif('On recoupe. Reprends tes parts : touche-les.'); } return r; }; M.touche = q => { t0(q); if(!seul) S.vif(titre); }; A.pose = (n, k) => { seul = true; pose0(n, k); S.vif(titre); seul = false; };
  A.dit = () => { const n = A.n(), k = A.k(); return n === 1 && !k ? 'Rien n’est coupé. Appuie sur + pour couper.' : !k ? 'Tu n’as encore rien pris. Touche des parts.' : `Ça, c’est ${frp(k, n, '.')} ${A.indice()}`; };
  A.indice = () => A.n() !== b ? `En bas, il faut ${b} : ${COUPEE(forme) === 'coupée' ? 'coupe' : 'partage'} ${multi ? 'chaque ' + o + ' ' : ''}en ${b} parts${A.n() === 1 ? '' : ` avec ${b > A.n() ? '+' : '−'}`}.` : multi && A.U()*b < a ? `${a} parts : une ${o} ne suffit pas. Ajoute une ${o}.` : `En haut, il faut ${a} : prends ${plu(a, 'part')}.${A.k() ? ` Tu en as ${A.k()}.` : ''}`; return A; }
/* combien de minutes dans une part d'heure ? Il avance de 5 en 5 jusqu'au premier trait, puis la somme redonne 60. (Le quart est déjà fait au chapitre 1.) */
async function c02_minutes(S, n){ const part = 60/n; c02_neuf(S); const H = c01_horloge(S); H.coupe(n); H.minute(60, true); const V = c01_avance(S, H, part, 60);
  await essaie(S, V, {but:`Une heure, coupée en ${n}. Avance jusqu’au premier trait.`, nomme:() => V.m() ? `Tu es à ${V.m()} minutes. ${V.m() > part ? 'Tu as passé le premier trait. Recule.' : 'Le premier trait est plus loin.'}` : 'L’aiguille est encore en haut. Avance avec +5.', indice:'Regarde les traits bleus. Avance de 5 en 5, jusqu’au premier à droite.', montre:`${c01_cinq(part)} : l’aiguille est sur le premier trait.`});
  c01_outils(); const so = Array.from({length:n - 1}, (_, i) => `${part*(i + 1)}\u00a0+\u00a0${part}\u00a0=\u00a0${part*(i + 2)}`); for(let i = 0; i < n; i++){ H.dans(i, n, part + ' min'); await S.wait(300); }
  S.ask(`Une part : <b>${part} minutes</b>.`); S.note(`Oui. On vérifie. ${so.join('. ')} : c’est bien 1 heure.`); await S.suite(); }
/* une page « Fabrique » : il coupe (le bas), puis il prend (le haut). Le nom vient après. apres(S, v) : la suite de la page. */
const c02_fabrique = (a, b, forme, apres) => sc([p('b', 'Bas : parts égales par unité', 2, 12, b), p('a', 'Haut : parts à prendre', 1, v => 3*v.b, a), pForme(forme)], async (S, v) => { c02_pose(S); const {a, b} = v, o = OBJ(v.forme), A = c02_atelier(S, a, b, v.forme); if(v.forme === 'barre' && a <= b) cadre(S, 80, 220);
  await essaie(S, A, {but:`Fabrique ${fr(a, b)} de ${o}. ${v.forme === 'bouteille' ? 'Partage' : 'Coupe'} avec +. Puis touche tes parts.`, nomme:A.dit, indice:A.dit, montre:`En bas, ${b} : ${v.forme === 'bouteille' ? 'on partage' : 'on coupe'} en ${b} parts. En haut, ${a} : on prend ${plu(a, 'part')}.`});
  c01_outils(); S.ask(`Tu as fabriqué ${nom(a, b)}.`); S.note((a > b ? `Oui. Chaque ${o} est ${COUPEE(v.forme)} en ${b}. Tu prends ${a} parts : plus qu’une ${o}.` : `Oui. Coupé en ${b} : des ${PL(b)}. Tu en prends ${a}.`) + lecture(a, b, plu(a, 'part'), `coupé en ${b}`)); await S.suite(); c01_net(); if(apres) await apres(S, v); });
/* deux tablettes ou deux pizzas : coupées, pas encore orange. Il parie, puis l'orange arrive. */
function c02_duo(S, f1, f2, forme){ const piz = forme === 'pizza', mk = piz ? (i, n) => pizza({cx:88 + 164*i, cy:88, r:72, n}) : (i, n) => barre({x:20, y:24 + 88*i, w:250, h:62, n}); cadre(S, 6, piz ? 218 : 190);
  const F = [f1, f2].map((f, i) => { const X = mk(i, f[1]); S.svg.append(X.g, piz ? fsvg(88 + 164*i, 188, f[0], f[1]) : fsvg(305, 53 + 88*i, f[0], f[1])); return X; }); return async () => { for(let i = 0; i < 2; i++){ F[i].parts.forEach((q, j) => prendre(q, j < [f1, f2][i][0])); await S.wait(450); } }; }
const c02_plusDe = (S, f1, f2, forme, q) => { const [a, b] = f1, [c, d] = f2, un = a*d > c*b, G = un ? f1 : f2, P = un ? f2 : f1, mot = forme === 'pizza' ? 'pizza' : 'tablette', fin = c02_duo(S, f1, f2, forme);
  return quest(S, {q:`${q || ''}${fr(a, b)} ou ${fr(c, d)} de ${mot} : où en prends-tu le plus ?`, opts:[{h:fr(a, b), v:un ? 'b' : 'x'}, {h:fr(c, d), v:un ? 'x' : 'b'}], fixe:true, apres:fin,
    oui:b === d ? `Les mêmes parts : des ${PL(b)}. ${plu(G[0], 'part')}, c’est plus que ${P[0]}.` : `Même nombre de parts : ${a}. Mais les ${PL(G[1])} sont plus gros que les ${PL(P[1])}.`,
    non:() => b === d ? `Regarde ce que tu prends, en orange. Les parts sont les mêmes : des ${PL(b)}. ${plu(G[0], 'part')}, c’est plus que ${P[0]}.` : `Coupé en ${P[1]}, chaque part est plus petite. Regarde ce que tu prends, en orange : les ${PL(G[1])} sont plus gros.`}); };
const C02_TRI = [{h:'Moins que 1', v:'m'}, {h:'Pile 1', v:'e'}, {h:'Plus que 1', v:'p'}], c02_sens = (a, b) => a < b ? 'm' : a > b ? 'p' : 'e';
const c02_triDit = (a, b, o) => a < b ? `Une ${o} entière, c’est ${b} ${PL(b)}. Tu en as ${a} : il en manque ${b - a}.` : a === b ? `${b} ${PL(b)} : c’est toute la ${o}. Pile 1.` : `Une ${o} entière, c’est ${b} ${PL(b)}. Tu en as ${a} : ${a - b} de plus.`;
/* des tablettes dans le résumé de fin */
const c02_mini = (a, b) => { const U = Math.max(1, Math.ceil(a/b)), W = U > 1 ? 112 : 200; return `<svg viewBox="0 0 ${U*(W + 10)} 34" width="${U*(W + 10)}" height="34" style="display:block;margin-top:8px;max-width:100%" aria-hidden="true">` + Array.from({length:U*b}, (_, i) => `<rect x="${((W + 10)*Math.floor(i/b) + W*(i % b)/b + 1).toFixed(1)}" y="1" width="${(W/b - 2).toFixed(1)}" height="32" rx="4" style="fill:var(${i < a ? '--pris' : '--choco'})"/>`).join('') + '</svg>'; };
/* ── le pont : deux tablettes bien séparées, avec leur nom, posées pile au-dessus de la droite de 0 à 2 ── */
{ const avant = pDessin; pDessin = (sp, B) => { if(sp.c02 === 'seule'){ const F = barre({x:36, y:B.y + 22, w:268, h:58, n:sp.b}); F.parts.forEach((q, i) => prendre(q, i < sp.a)); const g = s('g', {class:'pdes'}, F.g); return {g, sp, num(){ F.parts.forEach((q, i) => g.append(tx(q.cx, q.cy + 6, i + 1, 'etiq pnum' + (i < sp.a ? ' on' : ''), 17))); }}; }
    if(!sp.c02 || sp.type !== 'barre' || sp.a <= sp.b) return avant(sp, B); const g = s('g', {class:'pdes'}), pont = sp.c02 === 'pont', x0 = pont ? 42 : B.x, W = pont ? 128 : (B.w - 14)/2, hh = Math.min(48, B.h - 34), y = B.y + (B.h - hh)/2 + 8, P = [];
    for(let u = 0; u < 2; u++){ const x = x0 + u*(pont ? W : W + 14), F = barre({x:x + 5, y, w:W - 10, h:hh, n:sp.b}); F.parts.forEach((q, i) => { if(u*sp.b + i < sp.a){ prendre(q); P.push(q); } }); g.append(s('rect', {x:x + 1, y:y - 22, width:W - 2, height:hh + 28, rx:9, class:'plateau'}), ...(W >= 90 ? [tx(x + 7, y - 7, 'Tablette ' + (u + 1), 'unom', 13)] : []), F.g); }
    return {g, sp, num(){ P.forEach((q, i) => g.append(tx(q.cx, q.cy + 6, i + 1, 'etiq pnum on', 17))); }}; }; }
/* la cible du pont : quand on recoupe le chemin, le point revient à 0 (il ne se promène plus tout seul) */
let c02_C = null;
{ const avant = pCible; pCible = (S, c, B, deux) => { if(!c.c02) return avant(S, c, B, deux); let C = null, seul = false; const c0 = S.compteur;
    S.compteur = o => c0.call(S, Object.assign({}, o, {on:n => { o.on(n); if(C && !seul && C.k()){ seul = true; C.pose(n, 0); seul = false; S.vif('Refais-le ici · le point repart de 0'); } }}));
    try { C = avant(S, c, B, deux); } finally { S.compteur = c0; } const p0 = C.pose; { const n0 = C.nomme; C.nomme = t => { n0(t); const z = [...C.g.children].pop(); if(z && z.tagName === 'g') z.setAttribute('transform', 'translate(0,-15)'); }; }
    C.pose = (n, k) => { const s0 = seul; seul = true; p0(n, k); seul = s0; }; c02_C = C; return C; }; }
/* l'aide du pont : où aller, en repartant de la tablette de l'exemple */
{ const avant = pAide; pAide = (p, C, sol, niv) => { if(!p.cible.c02) return avant(p, C, sol, niv); const {a, b} = p.ex, U = a > b; return C.n() !== b ? `Regarde l’exemple : ${U ? 'chaque' : 'la'} tablette est coupée en ${b}. Coupe le chemin de 0 à 1 en ${b}, avec +.` : `Regarde l’exemple : ${a} parts orange, donc ${a} pas depuis 0.`; }; }
/* « ✓ Juste » dès que le point est bon ; et après « J'ai vu », c'est à lui de replacer le point */
const c02_pont = T => { const f0 = pont(T), f = async S => { const b0 = S.bouton; let tour = -1; const v0 = S.vide; S.vide = () => { v0.call(S); tour++; c02_css(); };
    S.bouton = async l => { const at = S.at; if(l === 'J’ai vu' && T[tour]) $('ask').innerHTML = `Voici ${frp(T[tour].ex.a, T[tour].ex.b, '')} sur la droite.`; await b0(l); if(l === 'Valider' && at && at.ok){ if(at.ok()) flash(); else if(c02_C) c02_C.num(); }
      if(l === 'J’ai vu' && c02_C && at){ const {a, b} = T[tour].ex; c02_C.pose(1, 0); c01_net(); S.ask(`À toi de le refaire. Coupe avec +. Puis touche l’endroit où tu t’arrêtes.`);
        for(;;){ await b0('Valider'); if(at.ok() && c02_C.n() === b) break; S.note(`Pas encore. Coupe le chemin de 0 à 1 en ${b}. Puis avance de ${a} pas depuis 0.`, true, true); } flash(); c01_net(); } };
    try { await f0(S); } finally { S.bouton = b0; S.vide = v0; } }; return Object.assign(f, {id:f0.id, pont:f0.pont}); };
/* ── le Coup d'œil : des dessins toujours coupés, 6 parts au plus ──
   ATTENTION : « pas coupé en autant de parts » n'est JAMAIS une raison (1/2 = 2/4). Une paire « pas pareil » n'est là que si sa raison est vraie et déjà vue :
   mêmes parts, pas le même compte · même compte, parts plus grosses · l'un fait plus que 1, l'autre moins que 1. Et 3 paires coupées autrement font pareil : deux entiers. */
const c02_bandes = (x, y) => { const U = Math.max(1, Math.ceil(x[1]/x[2]), Math.ceil(y[1]/y[2])), W = 236/U;
  return [x, y].map(([, a, b]) => `<span class="c02paire">${fr(a, b)}<svg viewBox="0 0 236 24" width="236" height="24" aria-hidden="true">${Array.from({length:Math.max(1, Math.ceil(a/b))*b}, (_, i) => `<rect x="${(W*Math.floor(i/b) + (W - 8)*(i % b)/b + 1).toFixed(1)}" y="1" width="${((W - 8)/b - 2).toFixed(1)}" height="22" rx="3" style="fill:var(${i < a ? '--pris' : '--choco'})"/>`).join('')}</svg></span>`).join(''); };
const c02_raison = (x, y) => { const [, a, b] = x, [, c, d] = y, v = a/b, w = c/d;
  if(v === w) return b === d ? `C’est ${nom(a, b)} des deux côtés.` : 'Pas coupé pareil. Mais tout est orange : 1 entier des deux côtés. C’est la même quantité.';
  if(b === d) return `Les mêmes parts : des ${PL(b)}. Mais ${a} d’un côté, ${c} de l’autre.`;
  if(a === c && v < 1 && w < 1) return `${plu(a, 'part')} des deux côtés. Mais les ${PL(Math.min(b, d))} sont plus gros que les ${PL(Math.max(b, d))}.`;
  if((v > 1) !== (w > 1)) return v > 1 ? `${fr(a, b)}, c’est plus que 1. ${fr(c, d)}, c’est moins que 1.` : `${fr(a, b)}, c’est moins que 1. ${fr(c, d)}, c’est plus que 1.`;
  throw new Error('Coup d’œil du chapitre 2 : pas de raison vraie pour ' + [a, b, c, d]); };
const c02_paires = () => { const mk = ([t, a, b, mot]) => mot ? {type:'ecrit', a, b, txt:mot, c02:true} : {type:t, a, b, n:b, c02:true},
    dit = ([t, a, b, mot]) => mot ? (mot === '1' ? '1, c’est une tablette entière.' : `« ${Maj(mot)} » : coupé en ${b}, ${plu(a, 'part')}.`) : t === 'droite' ? `La droite : ${a} pas. De 0 à 1, il y en a ${b}.` : t === 'barre' && a > b ? `Chaque tablette est coupée en ${b}.` : '';   // le reste se lit sur les deux bandes, avec leur fraction devant
  const L = [[['barre', 3, 4], ['pizza', 3, 4]], [['barre', 2, 5], ['droite', 2, 5]], [['pizza', 5, 6], ['ecrit', 5, 6, 'cinq sixièmes']], [['droite', 3, 4], ['ecrit', 3, 4]], [['barre', 5, 4], ['droite', 5, 4]], [['barre', 4, 3], ['ecrit', 4, 3]], [['barre', 4, 4], ['ecrit', 4, 4, '1']], [['pizza', 3, 3], ['barre', 5, 5]], [['pizza', 6, 6], ['pizza', 4, 4]], [['barre', 3, 3], ['barre', 6, 6]],
    [['pizza', 3, 4], ['pizza', 3, 5]], [['barre', 2, 5], ['barre', 2, 3]], [['ecrit', 4, 3], ['barre', 3, 4]], [['droite', 3, 5], ['barre', 2, 5]], [['barre', 5, 4], ['ecrit', 5, 6]], [['droite', 4, 3], ['barre', 4, 6]], [['pizza', 4, 6], ['pizza', 4, 5]], [['barre', 7, 5], ['droite', 6, 5]], [['pizza', 1, 4], ['ecrit', 3, 4]]];
  return L.map(([x, y]) => { const g = mk(x), d = mk(y), ok = x[1]*y[2] === y[1]*x[2]; d.c02pq = `${[dit(x), dit(y)].filter(Boolean).join(' ')} ${c02_raison(x, y)}` + c02_bandes(x, y); return {g, d, pareil:ok}; }); };
{ const avant = oeilPourquoi; oeilPourquoi = q => q.d && q.d.c02pq ? q.d.c02pq : avant(q); }
lexAjoute('droite', '(?<=\\bla[ \\u00a0])droites?', 'La droite', 'Une ligne avec des nombres. Elle part de 0. De 0 à 1, c’est 1 unité entière : 1 tablette, 1 pizza.', ['ligne', 0, 2, [1]]);

const C2 = [
  /* 1. Trois quarts, c'est « un quart » pris 3 fois : le compte s'écrit à chaque part touchée. Puis il l'écrit lui-même. Puis ce qui reste. */
  sc([p('b', 'Coupé en', 2, 12, 4), p('a', 'Parts prises', 1, v => v.b, 3), pForme('pizza')], async (S, v) => { c02_pose(S); const {a, b} = v, o = OBJ(v.forme), bois = v.forme === 'bouteille', P = une(S, v.forme, b); if(v.forme === 'pizza') cadre(S, 14, 266); $('vif').className = 'gros';
    S.ask(`Une ${o} ${COUPEE(v.forme)} en ${b}. Chaque part, c’est ${nom(1, b)}. Tu en ${bois ? 'bois' : 'manges'} ${a}. Touche-les.`);
    await c02_touche(S, P, a, c => S.vif(c ? `${c} ${c > 1 ? PL(b) : PART[b]}` : ''));
    S.ask(`Tu as ${bois ? 'bu' : 'mangé'} ${nom(a, b)}.`); S.note(a > 1 && a < 5 ? `${Array(a).fill('1 ' + PART[b]).join(', et ')}. Ça fait ${a} ${PL(b)}.` : `${a} fois ${nom(1, b)}.`); await S.suite(); c01_net(); $('outils').hidden = false;
    const A = c02_ecris(S, a, b, {quoi:'la ' + o}); await c02_ecrisEssai(S, A, `Écris ${nom(a, b)} avec deux nombres.`);
    c01_outils(); S.vif(c01_leg(a, b, nom(a, b))); S.ask(`${Maj(nom(a, b))}.`); S.note(`Oui. En bas, ${b} : on coupe une ${o} en ${b} parts égales. En haut, ${a} : tu prends ${plu(a, 'part')}.`); await S.suite(); c01_net(); if(a === b) return;
    S.vif(''); const R = b - a; await quest(S, {q:`Tu as ${bois ? 'bu' : 'mangé'} ${nom(a, b)} de la ${o}. Il reste…`, opts:trois(Maj(nom(R, b)), Maj(nom(a, b)), 'Rien', `Toute la ${o}`).map((x, i) => ({h:x, v:i ? 'x' + i : 'b'})),
      oui:`Compte les parts ${c02_reste(o)} : ${R}. ${Maj(nom(a, b))} et ${nom(R, b)}, ça fait toute la ${o}.`, non:() => `Compte les parts ${c02_reste(o)} : ${R}. Il reste ${nom(R, b)}.`});
  }),
  /* 2. Lire une image. Le piège connu : compter « orange contre marron » au lieu de « orange sur tout ». Puis il écrit seul, avec des parts qui ne se touchent pas. */
  sc(['Il choisit', p('b', 'Tablette coupée en', 3, 12, 5), p('a', 'Parts orange', 1, v => v.b - 1, 2), 'Il écrit', p('b2', 'Pizza coupée en', 4, 10, 6), p('a2', 'Parts orange', 2, v => v.b2 - 1, 4)], async (S, v) => { c02_pose(S); const {a, b, a2, b2} = v; cadre(S, 80, 210);
    const F = B1(S, a, b);
    await quest(S, {q:'Quelle fraction est orange ?', opts:[{h:fr(a, b), v:'b'}, {h:fr(a, b - a), v:'x'}, {h:fr(b, a), v:'y'}], apres:() => c01_num(S, F), oui:`${plu(a, 'part')} orange. Et la tablette est coupée en ${b}.`,
      non:r => r === 'x' ? `${b - a}, ce sont seulement les parts marron. En bas : en combien de parts égales on coupe la tablette. Compte-les toutes : ${b}.` : `C’est inversé. En bas : en combien de parts égales on coupe la tablette. Ici, en ${b}. En haut : ${plu(a, 'part')} orange.`});
    c02_neuf(S); cadre(S, 6, 166); const Z = pizza({cx:170, cy:86, r:74, n:b2}), ord = [...Array(b2).keys()].filter(i => i % 3 !== 1).concat([...Array(b2).keys()].filter(i => i % 3 === 1)); S.svg.append(Z.g); ord.slice(0, a2).forEach(i => prendre(Z.parts[i]));
    const A = c02_ecris(S, a2, b2, {quoi:'la pizza'}); await c02_ecrisEssai(S, A, 'À toi d’écrire. Quelle fraction de la pizza est orange ?');
    c01_outils(); S.vif(c01_leg(a2, b2, nom(a2, b2))); c02_num(S, Z.parts.filter(q => q.classList.contains('pris')), 'h'); S.ask(`${Maj(nom(a2, b2))}.`); S.note('Oui. Les parts orange ne se touchent pas toutes. Ça ne change rien : on les compte.'); await S.suite();
  }),
  /* 3 et 4. Fabriquer : c'est lui qui choisit le bas (couper) puis le haut (prendre). */
  c02_fabrique(2, 3, 'barre'),
  c02_fabrique(5, 8, 'pizza', async (S, v) => { const {a, b} = v; if(a < 2 || a === b || !PART[b]) return;
    await quest(S, {q:`${c02_muet(a, b)} : comment ça se lit ?`, opts:[{h:Maj(nom(a, b)), v:'b'}, {h:Maj(nom(a, 2).split(' ')[0]) + ' ' + nom(b, 2).split(' ')[0], v:'x'}, {h:Maj(nom(b, a)), v:'y'}],
      oui:`Le haut compte : ${a}. Le bas donne le nom : des ${PL(b)}.`, non:r => r === 'x' ? `Il manque la fin du mot. Coupé en ${b}, une part s’appelle ${nom(1, b)}. ${a} parts : ${nom(a, b)}.` : `C’est inversé. On lit d’abord le haut, ${a}. Puis le bas donne le nom : des ${PL(b)}.`}); }),
  /* À voix haute : comment on fabrique le nom d'une fraction. Demi, tiers, quart sont à part. Puis dans l'autre sens : du nom à l'écriture. */
  sc([p('b', 'À écrire : bas', 5, 12, 7), p('a', 'À écrire : haut', 2, v => v.b - 1, 4)], async (S, v) => { c02_pose(S); cadre(S, 80, 210); let F = B1(S, 2, 5);
    await quest(S, {q:`${c02_muet(2, 5)} : comment ça se lit ?`, opts:[{h:'Deux cinquièmes', v:'b'}, {h:'Deux cinq', v:'x'}, {h:'Cinq deuxièmes', v:'y'}], oui:'Cinq, cinquième. On ajoute « ième » au nombre du bas.', non:r => r === 'x' ? 'Il manque la fin du mot. Coupé en 5, une part s’appelle un cinquième. Deux parts : deux cinquièmes.' : 'On lit d’abord le haut : deux. Puis le bas : des cinquièmes.'});
    c02_neuf(S); cadre(S, 80, 210); B1(S, 2, 3);
    await quest(S, {q:`Et ${c02_muet(2, 3)} ?`, opts:[{h:'Deux tiers', v:'b'}, {h:'Deux troisièmes', v:'x'}, {h:'Deux quarts', v:'y'}], oui:'Coupé en 3 : des tiers. Trois noms sont spéciaux : demi, tiers, quart.', non:r => r === 'x' ? 'C’est bien pensé. Mais coupé en 3, une part a un nom spécial : un tiers.' : 'Un quart, c’est quand on coupe en 4. Ici, on coupe en 3 : des tiers.'});
    c02_neuf(S); cadre(S, 80, 210); F = barre({x:20, y:105, w:300, h:80, n:1}); S.svg.append(F.g); const A = c02_ecris(S, v.a, v.b);
    A.dit = () => { const H = A.h(), D = A.d(); return !H || !D ? 'Il manque un nombre. Il en faut un en haut et un en bas.' : H === v.b && D === v.a ? `Tu as inversé les deux nombres. Regarde : des ${PL(v.b)}, c’est coupé en ${v.b}. Le ${v.b} va en bas.` : D !== v.b ? `En bas, tu as mis ${D}. ${Maj(PART[v.b])} : quel nombre entends-tu dans ce mot ? Compte les parts du dessin.` : `En bas, ${D} : c’est bon. En haut, tu as mis ${H}. Combien de parts orange ?`; };
    const dit0 = A.dit, voir = () => { if(!A.h() || !A.d() || F.n === v.b) return; F.coupe(v.b); F.parts.forEach((q, i) => prendre(q, i < v.a)); }; A.dit = () => { voir(); return dit0(); };
    A.indice = () => `${Maj(PART[v.b])} : ${v.b} en bas. ${Maj(nom(v.a, v.b).split(' ')[0])} : ${v.a} en haut.`; A.montre = A.indice();
    await c02_ecrisEssai(S, A, `Dans l’autre sens. Écris : <b>${nom(v.a, v.b)}</b>.`); c01_outils(); F.coupe(v.b); F.parts.forEach((q, i) => prendre(q, i < v.a)); S.vif(c01_leg(v.a, v.b, nom(v.a, v.b))); S.ask(`${Maj(nom(v.a, v.b))}.`); S.note(`Oui. Coupé en ${v.b}, ${v.a} parts prises.`); await S.suite();
  }, undefined, 'noms'),
  /* Les mots de l'école. Ils arrivent après le geste : le bas NOMme les parts (déNOMinateur), le haut les compte (NUMérateur : le nombre de parts prises). Puis il s'en sert 4 fois. */
  sc(['La fraction du dessin', p('b', 'Bas', 2, 10, 4), p('a', 'Haut', 1, v => v.b - 1, 3), 'La fraction sans dessin', p('b2', 'Bas', 2, 12, 7), p('a2', 'Haut', 1, v => v.b2 - 1, 2)], async (S, v) => { c02_pose(S); const {a, b, a2, b2} = v; cadre(S, 10, 246); const F = B1(S, a, b, 150), deux = [{h:String(a), v:'a'}, {h:String(b), v:'b'}]; S.svg.append(fsvg(170, 52, a, b, 40)); let G;
    await quest(S, {q:`Voici ${frp(a, b, '.')} Quel nombre donne le <b>nom</b> des parts ?`, opts:deux, bon:'b', fixe:true, apres:async () => { G = c02_num(S, [], 'b'); for(let i = 1; i <= b; i++){ G.remove(); G = c02_num(S, F.parts.slice(0, i), 'b'); await S.wait(300); } },
      oui:`Coupé en ${b} : des ${PL(b)}. À l’école, le bas s’appelle le dé<b>nom</b>inateur.`, non:() => `${a}, c’est le haut : il compte. Coupé en ${b} parts égales : des ${PL(b)}. Le bas donne le nom : c’est le dé<b>nom</b>inateur.`});
    G.remove(); await quest(S, {q:'Et quel nombre <b>compte</b> les parts orange ?', opts:deux, bon:'a', fixe:true, apres:() => { c02_num(S, F.parts.slice(0, a), 'h'); },
      oui:`Le haut. À l’école, il s’appelle le <b>num</b>érateur : le nombre de parts prises.`, non:() => `${b}, c’est le bas : en combien on coupe. Les parts orange, il y en a ${a}. Le haut les compte : c’est le <b>num</b>érateur.`});
    const NUM = 'Le <b>num</b>érateur : le nombre de parts prises. Il est en haut', DEN = 'Le dé<b>nom</b>inateur donne le nom des parts. Il est en bas', f0 = (x, y) => () => { cadre(S, 10, 246); S.svg.append(fsvg(170, 112, x, y, 62)); }, ap = (x, y) => () => { S.svg.textContent = ''; B1(S, x, y, 150); S.svg.append(fsvg(170, 52, x, y, 40)); };
    const Q = [{x:a2, y:b2, q:`Le dénominateur de ${frp(a2, b2, ',')} c’est…`, o:[String(b2), String(a2), String(a2 + b2)], t:`${DEN} : ${b2}, des ${PL(b2)}.`},
      {x:5, y:6, q:`Le numérateur de ${frp(5, 6, ',')} c’est…`, o:['5', '6', '11'], t:`${NUM} : 5.`},
      {x:4, y:9, q:`Dans ${frp(4, 9, ',')} le 9 s’appelle…`, o:['Le\u00a0dénominateur', 'Le\u00a0numérateur'], t:`${DEN} : 9, des neuvièmes.`}];
    for(const k of Q){ c02_neuf(S); f0(k.x, k.y)(); await quest(S, {q:k.q, opts:k.o, bon:k.o[0], apres:ap(k.x, k.y), fixe:true, oui:k.t}); }
    c02_neuf(S); cadre(S, 80, 210); S.svg.append(tx(170, 156, 'numérateur : 8', 'etiq', 30)); await quest(S, {q:'Dans quelle fraction le numérateur est 8 ?', opts:[{h:fr(8, 9), v:'b'}, {h:fr(3, 8), v:'x'}], oui:`${NUM}.`, non:() => `Là, 8 est en bas : c’est le dénominateur. ${NUM}.`});
  }, null, 'mots'),
  /* 5. Toutes les parts = l'objet entier. */
  sc([p('b1', 'Pizza coupée en', 2, 12, 4), p('b2', 'Tablette coupée en', 2, 12, 3)], async (S, v) => { c02_pose(S); const n = v.b1, P = pizza({cx:170, cy:140, r:118, n}); cadre(S, 14, 266); S.svg.append(P.g); $('vif').className = 'gros';
    S.ask('Mange toute la pizza. Touche chaque part.'); await c02_touche(S, P, n, c => S.vif(c ? `${c} ${c > 1 ? PL(n) : PART[n]}` : ''));
    S.vif(`${fr(n, n)}= 1`); S.ask(`${n} ${PL(n)}, c’est la pizza entière.`); S.note(`Tu as pris toutes les parts : ça fait 1. Le signe = veut dire : c’est la même quantité.`); await S.suite();
    c02_neuf(S); await c02_encore(S, [v.b2, v.b2 === 6 ? 5 : 6], async (m, i) => { cadre(S, 80, 210); const F = barre({x:20, y:105, w:300, h:80, n:m}); S.svg.append(F.g); F.parts.forEach(q => prendre(q));
      return quest(S, {q:`${i ? 'Encore une. ' : ''}${fr(m, m)} de tablette, c’est…`, opts:[{h:'Toute la tablette', v:'b'}, {h:m + ' tablettes', v:'x'}, {h:'Une seule part', v:'y'}], apres:() => { c02_num(S, F.parts, 'h'); },
        oui:`${m} parts prises, et la tablette en a ${m}. Toutes les parts : 1 tablette entière.`, non:r => r === 'x' ? `Le ${m} du haut compte des parts, pas des tablettes. ${m} parts sur ${m} : 1 seule tablette, toute entière.` : `Une seule part, ce serait ${fr(1, m)}. Ici, le haut dit ${m} : les ${m} parts sont prises.`}); });
  }),
  /* 6. Plus que 1. Il s'arrête à 4 quarts : ils se rassemblent en 1 pizza entière. Puis le 5e. Puis : pourquoi le bas reste 4 (le piège 5/8), et à quoi ressemble 5/8. */
  sc([p('b', 'Chaque pizza coupée en', 3, 6, 4), p('a', 'Parts à prendre', v => v.b + 1, v => 2*v.b - 1, 5)], async (S, v) => { c02_pose(S); const {a, b} = v, r = a - b, B2x = 2*b, boite = {x:20, y:34, w:300, h:200};
    const M = unites({forme:'pizza', U:2, n:b, box:boite}), cpt = c => S.vif(c ? `${c} ${c > 1 ? PL(b) : PART[b]}` : ''); cadre(S, 34, 226); S.svg.append(M.g); $('vif').className = 'gros';
    S.ask(`Très grosse faim. Tu veux ${a} ${PL(b)}. Commence par en prendre ${b}, où tu veux.`); await c02_touche(S, M, b, cpt); await S.wait(300);
    const bouge2 = c02_pris(M).some(q => q.u === 1); if(bouge2){ S.ask(`Tes ${b} ${PL(b)} se rassemblent.`); await c02_rassemble(S, M); }
    S.vif(`${b} ${PL(b)} = 1 pizza`); S.ask(`${b} ${PL(b)} : ça fait 1 pizza entière.`); S.note(bouge2 ? 'On a seulement rangé les parts orange ensemble. Il y en a toujours autant.' : 'La pizza 1 est toute orange. Pour en prendre encore, il faut la pizza 2.'); await S.suite(); c01_net(); S.vif(`${b} ${PL(b)}`);
    S.ask(r > 1 ? `Tu en veux ${a}. Prends encore ${r} parts.` : `Tu en veux ${a}. Prends encore 1 part.`); await c02_touche(S, M, a, cpt, q => q.u === 0);
    S.vif(''); S.ask(`${a} ${PL(b)} : 1 pizza entière, et encore ${nom(r, b)}.`); S.note('C’est plus qu’une pizza.'); await S.suite(); c01_net();
    await quest(S, {q:`Comment écrire ${a} ${PL(b)} de pizza ?`, opts:[{h:fr(a, b), v:'b'}, {h:fr(a, B2x), v:'x'}, {h:fr(b, a), v:'y'}], apres:() => { c02_num(S, c02_pris(M), 'h'); },
      oui:`Chaque pizza est coupée en ${b}. Alors ce sont toujours des ${PL(b)}. Une pizza de plus ne change pas le bas.`,
      non:q => q === 'x' ? `${B2x}, c’est toutes les parts des 2 pizzas. Mais en bas : en combien on coupe <b>une</b> pizza. Chaque pizza est coupée en ${b}. Le bas reste ${b}.` : `C’est inversé. En bas : en combien on coupe une pizza, ${b}. En haut : les parts prises, ${a}.`});
    c02_neuf(S); cadre(S, 0, 210); const pl = (x, w, t, L) => { S.svg.append(s('rect', {x, y:34, width:w, height:150, rx:14, class:'plateau'}), tx(x + w/2, 24, t, 'etiq', 22)); L.forEach(([cx, n, k]) => { const Z = pizza({cx, cy:109, r:46, n}); Z.parts.forEach((q, i) => prendre(q, i < k)); S.svg.append(Z.g); }); };
    pl(8, 206, 'A', [[60, b, b], [162, b, r]]); pl(224, 108, 'B', [[278, B2x, a]]);
    await quest(S, {q:`Et ${fr(a, B2x)} de pizza, c’est quel dessin ?`, opts:['A', 'B'], bon:'B', oui:`En B, la pizza est coupée en ${B2x} : c’est moins qu’une pizza. En A, il y a plus qu’une pizza.`,
      non:() => `En A, chaque pizza est coupée en ${b} : c’est ${frp(a, b, '.')} Pour ${fr(a, B2x)}, on coupe une pizza en ${B2x} : c’est B.`});
    c02_neuf(S); const Z = unites({forme:'pizza', U:2, n:b, box:boite}); cadre(S, 34, 226); S.svg.append(Z.g); Z.colorie(a); c02_num(S, c02_pris(Z), 'h'); S.vif(''); S.ask(`${Maj(nom(a, b))}.`); S.note(`Le haut peut être plus grand que le bas. Alors, c’est plus que 1.` + lecture(a, b, `numérateur : ${a} parts`, `dénominateur : des ${PL(b)}`)); await S.suite();
  }),
  /* Encore plus que 1 : 7 quarts, puis des tablettes en tiers, où il écrit la fraction lui-même. */
  sc(['Les pizzas', p('b', 'Chaque pizza coupée en', 3, 6, 4), p('a', 'Parts à prendre', v => v.b + 1, v => 2*v.b - 1, 7), 'Les tablettes', p('b2', 'Chaque tablette coupée en', 2, 6, 3), p('a2', 'Parts orange', v => v.b2 + 1, v => 2*v.b2 - 1, 4)], async (S, v) => { c02_pose(S); const {a, b, a2, b2} = v, r = a - b, r2 = a2 - b2;
    const M = unites({forme:'pizza', U:2, n:b, box:{x:20, y:34, w:300, h:200}}); cadre(S, 34, 226); S.svg.append(M.g); $('vif').className = 'gros';
    S.ask(`Encore plus faim. Prends ${a} ${PL(b)}, où tu veux.`); await c02_touche(S, M, a, c => S.vif(c ? `${c} ${c > 1 ? PL(b) : PART[b]}` : '')); await S.wait(300); await c02_rassemble(S, M);
    await quest(S, {q:`${a} ${PL(b)}, c’est 1 pizza entière et…`, opts:trois(Maj(nom(r, b)), Maj(nom(a, b)), Maj(nom(b, b)), Maj(nom(1, b))).map((x, i) => ({h:x, v:i ? 'x' + i : 'b'})), apres:() => { c02_num(S, M.F[1].parts.filter(q => q.classList.contains('pris')), 'h'); },
      oui:`${b} ${PL(b)} font la pizza 1. Il en reste ${r} dans la pizza 2.`, non:() => `La pizza 1 prend déjà ${b} ${PL(b)}. Compte l’orange de la pizza 2 : ${r}.`});
    c02_neuf(S); const T = unites({forme:'barre', U:2, n:b2, box:{x:20, y:10, w:300, h:200}}); cadre(S, 4, 216); S.svg.append(T.g); T.colorie(a2); const A = c02_ecris(S, a2, b2, {quoi:'une tablette', U:2});
    await c02_ecrisEssai(S, A, 'Compte tout l’orange des deux tablettes. C’est quelle fraction d’<b>une</b> tablette ? Écris-la.'); c01_outils(); S.vif(c01_leg(a2, b2, nom(a2, b2))); c02_num(S, c02_pris(T), 'h');
    S.ask(`${Maj(nom(a2, b2))}.`); S.note(`Oui. Chaque tablette est coupée en ${b2} : le bas reste ${b2}. En haut : ${a2} parts orange en tout.`); await S.suite(); c01_net(); S.vif('');
    await quest(S, {q:`${Maj(nom(a2, b2))} de tablette, c’est…`, opts:[{h:`1 tablette et ${nom(r2, b2)}`, v:'b'}, {h:`${a2} tablettes`, v:'x'}, {h:'Moins qu’une tablette', v:'y'}],
      oui:`${b2} ${PL(b2)} font la tablette 1. Et ${nom(r2, b2)} de plus.`, non:q => q === 'x' ? `${a2}, ce sont des parts. ${b2} ${PL(b2)} font 1 tablette. Il reste ${nom(r2, b2)}.` : `La tablette 1 est toute orange : ça fait déjà 1. Et il y a encore ${nom(r2, b2)}.`});
  }, undefined, 'sept'),
  /* Moins que 1, pile 1, plus que 1. D'abord avec le dessin, puis il dit comment il sait, puis sans dessin (avec de grands nombres qui trompent). */
  sc([p('b', 'Chaque pizza coupée en', 3, 8, 4)], async (S, v) => { const b = v.b; let i = 0;
    for(const a of [b - 1, b + 1, b]){ c02_neuf(S); const M = unites({forme:'pizza', U:2, n:b, box:{x:20, y:34, w:300, h:200}}); cadre(S, 34, 226); S.svg.append(M.g); M.colorie(a);
      await quest(S, {q:`${i++ ? 'Et ' : ''}${fr(a, b)} de pizza, c’est…`, opts:C02_TRI, bon:c02_sens(a, b), fixe:true, oui:c02_triDit(a, b, 'pizza')}); }
    c02_neuf(S); cadre(S, 40, 200); [[b - 1, 'moins que 1'], [b, 'pile 1'], [b + 1, 'plus que 1']].forEach(([a, t], j) => S.svg.append(fsvg(62 + 108*j, 104, a, b, 38), tx(62 + 108*j, 184, t, 'etiq', 17)));
    await quest(S, {q:'Regarde les trois. Comment le savoir sans dessin ?', opts:[{h:'Je compare le haut et le bas', v:'b'}, {h:'Je regarde si les nombres sont grands', v:'x'}, {h:'Je regarde seulement le bas', v:'y'}],
      oui:'Haut plus petit que le bas : moins que 1. Haut et bas pareils : pile 1. Haut plus grand que le bas : plus que 1.', non:q => (q === 'x' ? 'Grands ou petits, ça ne dit rien. On compare le haut et le bas.' : `Ici, le bas est toujours ${b}. On le compare avec le haut.`) + ['Haut plus petit : moins que 1.', 'Haut et bas pareils : pile 1.', 'Haut plus grand : plus que 1.'].map(x => ` <span class="c02cas">${x}</span>`).join('')});
    for(const [a, n] of [[8, 9], [6, 5]]){ c02_neuf(S); cadre(S, 40, 200); S.svg.append(fsvg(170, 112, a, n, 56));
      await quest(S, {q:`Sans dessin. ${fr(a, n)} de tablette, c’est…`, opts:C02_TRI, bon:c02_sens(a, n), fixe:true, apres:() => { S.svg.textContent = ''; const M = unites({forme:'barre', U:a > n ? 2 : 1, n, box:{x:20, y:10, w:300, h:a > n ? 200 : 100}}); S.svg.append(M.g); M.colorie(a); cadre(S, 0, a > n ? 216 : 120); }, oui:c02_triDit(a, n, 'tablette')}); }
  }, undefined, 'tri'),
  /* 7. Comparer, deux cas simples : mêmes parts, puis même nombre de parts. Les pizzas sont déjà coupées : il voit les parts avant de parier. */
  sc(['Mêmes parts (même bas)', p('b', 'Les deux pizzas coupées en', 3, 12, 8), p('a1', 'Parts de la première', 1, v => v.b, 3), p('a2', 'Parts de la deuxième', 1, v => v.b, 5),
      'Même nombre de parts (même haut)', p('b3', 'Première pizza coupée en', 2, 12, 8), p('b4', 'Deuxième pizza coupée en', 2, 12, 4), p('a', 'Parts prises dans chacune', 1, v => Math.min(v.b3, v.b4), 3)], async (S, v) => { c02_pose(S);
    await c02_encore(S, [[[v.a1, v.b], [v.a2, v.b]], [[4, 6], [2, 6]]], ([f, g], i) => c02_plusDe(S, f, g, 'pizza', i ? 'Encore une. ' : ''));
    c02_neuf(S); await c02_encore(S, [[[v.a, v.b3], [v.a, v.b4]], [[2, 3], [2, 6]]], ([f, g], i) => c02_plusDe(S, f, g, 'pizza', i ? 'Encore une. ' : 'Regarde la taille des parts. '));
    c02_neuf(S); await c02_encore(S, [[[2, 5], [2, 3]], [[4, 5], [4, 10]]], ([f, g], i) => c02_plusDe(S, f, g, 'barre', i ? 'Encore deux. ' : ''));
  }, v => { differents(v, 'a1', 'a2', v.b); differents(v, 'b3', 'b4', 12); v.a = Math.min(v.a, v.b3, v.b4); }),
  /* 8. Dans sa vie : l'heure. Il touche les parts d'heure, il parie, puis les minutes se comptent une part après l'autre. */
  sc(['Première question', po('n', 'L’heure coupée en', HEURE.filter(x => x > 2), 4), p('k', 'Parts d’heure', 2, v => Math.min(4, v.n - 1), 3), 'Deuxième question', po('n2', 'L’heure coupée en', HEURE.filter(x => x > 2), 3), p('k2', 'Parts d’heure', 2, v => Math.min(4, v.n2 - 1), 2)], async (S, v) => {
    for(const [n, k, quoi] of [[v.n, v.k, 'Le film pour enfants dure'], [v.n2, v.k2, 'Le trajet en bus dure']]){ if(n !== 2 && n !== 4 && n < 12) await c02_minutes(S, n); c02_neuf(S); const part = 60/n, tot = k*part, H = c01_horloge(S), M = {parts:[], touche:null}, Z = s('g'); H.coupe(n); H.minute(60, true); S.svg.append(Z); $('vif').className = 'gros';
      for(let i = 0; i < n; i++){ const z = s('path', {d:arc(170, 134, 97, -Math.PI/2 + i*2*Math.PI/n, -Math.PI/2 + (i + 1)*2*Math.PI/n), class:'c01zone part'}); M.parts.push(z); Z.append(z); }
      S.ask(`${quoi} ${duree(k, n)}. L’heure est coupée en ${n}. Prends ${k} parts, dans l’ordre.`); S.svg.classList.add('touche'); S.cible = {k}; let c = 0;
      await new Promise(res => M.parts.forEach((z, i) => z.addEventListener('click', () => { if(c >= k || z.classList.contains('pris')) return; if(i !== c){ S.ask(`L’aiguille part du haut, et tourne vers la droite. Prends la part numéro ${c + 1}.`, true); return; } z.classList.add('pris'); H.part(i, i + 1, n); c++; S.vif(c > 1 ? duree(c, n) : duree(1, n)); if(c === k) res(); })));
      S.svg.classList.remove('touche'); Z.remove(); S.cible = null; H.dans(0, n, part + ' min');
      const sous = Array.from({length:k}, (_, i) => part*(i + 1)), plus = sous.slice(1).map((x, i) => `${sous[i]}\u00a0+\u00a0${part}\u00a0=\u00a0${x}`).join('. ');
      await quest(S, {q:`Une part, c’est ${part} minutes. Alors ${duree(k, n)}, c’est combien ?`, opts:trois(tot + ' min', part + ' min', (tot + 10) + ' min', (tot + 5) + ' min').sort((x, y) => parseInt(x) - parseInt(y)), bon:tot + ' min', fixe:true,
        apres:async () => { for(let i = 0; i < k; i++){ if(i) H.dans(i, n, part + ' min'); if(sous[i] !== 60) H.minute(sous[i]); S.vif(sous.slice(0, i + 1).join(', ')); await S.wait(600); } },
        oui:`On ajoute ${part} à chaque part. ${plus}.`, non:r => r === part + ' min' ? `${part}, c’est une seule part. Il y en a ${k}. ${plus}.` : `Compte une part après l’autre. ${plus}.`}); }
  }),
  /* Dans sa vie : un litre et demi. Une autre fraction plus grande que 1, qu'il a déjà dite au magasin. */
  sc([], async S => { c02_pose(S); const M = unites({forme:'bouteille', U:2, n:2, box:{x:20, y:0, w:300, h:240}}); cadre(S, 0, 240); S.svg.append(M.g); $('vif').className = 'gros';
    M.F.forEach(F => { const y = (F.parts[0].cy + F.parts[1].cy)/2, w = Math.min(F.o.r*.95, 130)/2; S.svg.append(s('line', {x1:F.o.cx - w, y1:y, x2:F.o.cx + w, y2:y, class:'c02mi'})); });
    S.ask('Deux bouteilles vides, de 1 litre. Jusqu’au trait, c’est un demi-litre. Verse 3 demi-litres : touche les parts.'); S.svg.classList.add('touche'); S.cible = {k:3}; let c = 0;
    await new Promise(res => { M.touche = q => { if(c >= 3) return; const L = M.F[q.u].parts, x = L.find(y => !y.classList.contains('pris')); if(!x) return; prendre(x); c++; S.vif(c > 1 ? c + ' demi-litres' : '1 demi-litre'); if(c === 3) res(); }; }); M.touche = null; S.svg.classList.remove('touche'); S.cible = null;
    await quest(S, {q:'Une bouteille est pleine. L’autre est à moitié. Au magasin, on dit…', opts:[{h:'1 litre et demi', v:'b'}, {h:'3 litres', v:'x'}, {h:'Un demi-litre', v:'y'}], oui:'2 demi-litres font 1 litre. Et encore un demi-litre.', non:r => r === 'x' ? '3, c’est le nombre de demi-litres. 2 demi-litres font 1 litre. Il en reste 1 : un demi-litre.' : 'Un demi-litre, c’est une seule part. Il y a déjà 1 litre plein, et encore un demi-litre.'});
    S.vif(''); const A = c02_ecris(S, 3, 2, {quoi:'1 litre', U:2}); await c02_ecrisEssai(S, A, 'Et avec une fraction ? Écris : 3 demis de litre.'); c01_outils(); S.vif(c01_leg(3, 2, 'trois demis')); S.ask('1 litre et demi : trois demis de litre.'); S.note('Oui. Chaque litre est partagé en 2 : 2 en bas. 3 parts versées : 3 en haut.'); await S.suite();
  }, undefined, 'litres'),
  /* La droite : la tablette se pose sur une ligne. Ses parts deviennent des pas. Puis sans la tablette. Puis plus loin que 1. */
  sc([p('n', 'Tablette coupée en', 3, 8, 4), p('k', 'Parts à prendre', 2, v => v.n - 1, 3)], async (S, v) => { c02_pose(S); const {n, k} = v, px = (i, T) => 30 + 280*i/T, pas = i => i ? i + ' pas' : ''; cadre(S, 50, 246);
    cadre(S, 40, 170); S.svg.append(barre({x:31, y:70, w:278, h:56, n}).g); S.ask('Nouvelle idée : la droite.'); S.note('Tu es fatigué ? Tu peux t’arrêter ici. La prochaine fois, tu reprends à cette page.'); await S.suite();
    const YL = Math.max(200, Math.round(134 + c02_taille(280/n).haut)); /* la droite descend juste ce qu'il faut : la place d'un bonhomme qui fait de vrais pas */ c02_neuf(S); cadre(S, 50, YL + 46); const F = barre({x:31, y:70, w:278, h:56, n}), L = s('g', {class:'ligne'}, s('line', {x1:22, y1:YL, x2:318, y2:YL, class:'axe'})); S.svg.append(F.g);
    S.ask('Voici une tablette, coupée en ' + n + '. On va poser une ligne dessous.'); await S.suite();
    S.svg.append(L); for(const [i, t] of [[0, '0'], [n, '1']]){ L.append(s('line', {x1:px(i, n), y1:YL - 12, x2:px(i, n), y2:YL + 12, class:'tmaj'}), tx(px(i, n), YL + 34, t, 'etiq', 20), s('line', {x1:px(i, n), y1:130, x2:px(i, n), y2:YL - 16, class:'c02fil'})); await S.wait(450); }
    S.ask('Au début de la tablette : 0. Au bout : 1.'); S.note('0, c’est rien du tout. 1, c’est 1 tablette entière. Cette ligne avec des nombres s’appelle <b>la droite</b>.'); await S.suite(); c01_net();
    for(let i = 1; i < n; i++){ L.append(s('line', {x1:px(i, n), y1:130, x2:px(i, n), y2:YL - 16, class:'c02fil'}), s('line', {x1:px(i, n), y1:YL - 6, x2:px(i, n), y2:YL + 6, class:'tmin'})); await S.wait(450); }
    /* un bonhomme part de 0 et marche : un pas par part. Chaque pas couvre une tranche de la droite (elle se colore), d'un trait au suivant, et reçoit son numéro. */
    S.ask('Chaque part de la tablette devient un pas sur la droite.'); const B = c02_marcheur(px(0, n), YL - 2, 280/n), T = s('g'), rr = Math.min(13, 139/n - 7); L.append(T, B.g); await S.wait(600);
    for(let i = 1; i <= n; i++){ await B.pas(S, px(i - 1, n), px(i, n)); T.append(s('line', {x1:px(i - 1, n) + 3, y1:YL, x2:px(i, n) - 3, y2:YL, class:'c02tr'}), s('circle', {cx:px(i - .5, n), cy:YL + 26, r:rr, class:'c02rond b'}), s('text', {x:px(i - .5, n), y:YL + (rr > 11 ? 32 : 31), 'font-size':rr > 11 ? 17 : 14, class:'c02n b'}, String(i))); await S.wait(320); }
    S.note(`${n} parts dans la tablette : ${n} pas de 0 à 1.`); await S.suite();
    c02_neuf(S); cadre(S, 50, 246); $('vif').className = 'gros'; const A = ligne(S, {max:1, n, barre:true, but:k, lire:pas}); A.pont = true;
    await essaie(S, A, {but:`À toi. Prends ${k} parts : glisse la flèche de ${k} pas.`, ...c02_aide(S, A, n, 200, () => `Tu as avancé de ${A.i()} pas. Il en faut ${k}. Compte les pas bleus depuis 0.`), montre:`${k} pas depuis 0 : ${k} parts orange.`});
    await quest(S, {q:'Où es-tu sur la droite ?', opts:[{h:'À ' + fr(k, n), v:'b'}, {h:'À ' + fr(n, k), v:'x'}, {h:'À ' + k, v:'y'}], oui:`De 0 à 1 : ${n} pas. Tu en as fait ${k}. Tu es à ${frp(k, n, '.')}`, non:r => r === 'x' ? `C’est inversé. En bas : le nombre de pas de 0 à 1, ${n}. En haut : les pas que tu as faits, ${k}.` : `À ${k}, il y aurait ${k} tablettes entières. Ici, tu n’es pas encore à 1. Tu as fait ${k} pas sur ${n}.`});
  }, undefined, 'droite'),
  /* La droite, suite : sans la tablette, puis plus loin que 1. */
  sc([p('n2', 'De 0 à 1 : pas', 3, 10, 5), p('k2', 'Avancer de', 2, v => v.n2 - 1, 4)], async (S, v) => { c02_pose(S); const {n2, k2} = v, pas = i => i ? i + ' pas' : '';
    cadre(S, 96, 206); let A = ligne(S, {max:1, n:n2, but:k2}); A.pont = true;
    await essaie(S, A, {but:`Sans la tablette. Glisse la flèche jusqu’à ${frp(k2, n2, '.')}`, ...c02_aide(S, A, n2, 160, () => `Là, tu es à ${frp(A.i(), n2, '.')} En haut, il faut ${k2} : avance de ${k2} pas depuis 0.`), montre:`${k2} pas depuis 0.`});
    S.ask(`Tu es à ${frp(k2, n2, '.')}`); c02_pas(S, n2, 160); S.note(`Oui. De 0 à 1 : ${n2} pas, donc ${n2} en bas. Tu en as fait ${k2} : ${k2} en haut.`); await S.suite();
    c02_neuf(S); cadre(S, 34, 246); $('vif').className = 'gros'; A = ligne(S, {max:2, n:4, barre:true, but:5, lire:pas}); A.pont = true; S.svg.append(tx(100, 60, 'Tablette 1', 'etiq doux', 16), tx(240, 60, 'Tablette 2', 'etiq doux', 16));
    await essaie(S, A, {but:`Deux tablettes : la droite va jusqu’à 2. Glisse la flèche jusqu’à ${frp(5, 4, '.')}`, ...c02_aide(S, A, 8, 200, () => `Là, tu es à ${frp(A.i(), 4, '.')} En haut, il faut 5 : avance de 5 pas depuis 0. Continue après 1.`), montre:'4 pas mènent à 1. Encore 1 pas : 5 pas.'});
    await quest(S, {q:`${fr(5, 4)}, c’est où ?`, opts:['Avant 1', 'Pile sur 1', 'Après 1'], bon:'Après 1', fixe:true, oui:'4 pas mènent à 1 : une tablette entière. Encore 1 pas : on est après 1.', non:() => 'Regarde le 1 sur la droite. 4 pas mènent à 1. Encore 1 pas : on est après 1.'});
  }, undefined, 'droite2')
];
/* le défi : 8 questions, des nombres jamais vus dans la leçon. Chaque erreur dit ce qu'il a fait, et pourquoi. */
const c02_titre = () => $('vif').textContent;
const D2 = [
  c01_QD('Écrire une fraction', 1, async S => { c02_css(); const [a, b] = pick([[3, 7], [5, 7], [5, 9], [7, 9]]), t = c02_titre(); cadre(S, 30, 140); const F = barre({x:20, y:44, w:300, h:80, n:b}); shuffle(F.parts).slice(0, a).forEach(q => prendre(q)); S.svg.append(F.g); const A = c02_ecris(S, a, b, {titre:t});
    const ok = await uneFois(S, A, 'Quelle fraction est orange ? Écris-la.', () => `${A.h() && A.d() ? 'Tu as écrit ' + c01_ec(A.h(), A.d()) + '.' : 'Il manquait un nombre.'} Coupé en ${b} : ${b} en bas. ${plu(a, 'part')} orange : ${a} en haut.`); c02_num(S, F.parts.filter(q => q.classList.contains('pris')), 'h'); return ok; }),
  c01_QD('Fabriquer une fraction', 2, async S => { c02_css(); const [a, b] = pick([[3, 6], [6, 8], [2, 8], [2, 4]]), f = pick(['barre', 'pizza']), A = c02_atelier(S, a, b, f);
    return uneFois(S, A, `Fabrique ${fr(a, b)} de ${OBJ(f)}.`, () => `Tu as fait ${A.k() ? c02_muet(A.k(), A.n()).replace('cette fraction', nom(A.k(), A.n())) : plu(A.n(), 'part') + ', et rien pris'}. En bas, ${b} : on coupe en ${b}. En haut, ${a} : on prend ${a} parts.`); }),
  c01_QD('Le nom d’une fraction', 'noms', async S => { const [a, b] = pick([[2, 9], [3, 10], [7, 10], [2, 8]]);
    return qcm(S, {q:`<b>${Maj(nom(a, b))}</b>, ça s’écrit…`, opts:[{h:fr(a, b), v:'b'}, {h:fr(b, a), v:'x'}, {h:fr(a, a + b), v:'y'}], apres:() => { cadre(S, 80, 210); B1(S, a, b); }, non:r => r === 'x' ? `C’est inversé. ${Maj(PART[b])} : ${b} en bas. ${Maj(nom(a, b).split(' ')[0])} parts : ${a} en haut.` : `${Maj(PL(b))} : on coupe en ${b}, donc ${b} en bas. Pas ${a + b}.`}); }),
  c01_QD('Moins que 1, pile 1, plus que 1', 'tri', async S => { const n = pick([7, 8, 10]), a = n + pick([-1, 0, 1]); cadre(S, 40, 200); S.svg.append(fsvg(170, 112, a, n, 56));
    return qcm(S, {avant(){}, garde:true, fixe:true, q:`${fr(a, n)} de tablette, c’est…`, opts:C02_TRI, bon:c02_sens(a, n), apres:() => { S.svg.textContent = ''; const M = unites({forme:'barre', U:a > n ? 2 : 1, n, box:{x:20, y:10, w:300, h:a > n ? 200 : 100}}); S.svg.append(M.g); M.colorie(a); cadre(S, 0, a > n ? 216 : 120); }, pq:c02_triDit(a, n, 'tablette')}); }),
  c01_QD('Où y en a-t-il le plus ?', 6, async S => { const [f, g] = shuffle(pick([[[2, 4], [2, 9]], [[3, 6], [3, 10]], [[5, 7], [5, 10]], [[3, 9], [7, 9]], [[3, 7], [6, 7]]])), un = f[0]*g[1] > g[0]*f[1], G = un ? f : g, P = un ? g : f, fin = c02_duo(S, f, g, 'pizza');
    return qcm(S, {avant(){}, garde:true, fixe:true, q:`${fr(...f)} ou ${fr(...g)} de pizza : où en prends-tu le plus ?`, opts:[{h:fr(...f), v:un ? 'b' : 'x'}, {h:fr(...g), v:un ? 'x' : 'b'}], apres:fin, pq:f[1] === g[1] ? `Les mêmes parts : des ${PL(f[1])}. ${G[0]} parts, c’est plus que ${P[0]}.` : `${f[0]} parts des deux côtés. Mais coupé en ${P[1]}, chaque part est plus petite que coupé en ${G[1]}.`}); }),
  c01_QD('Numérateur, dénominateur', 'mots', async S => { const [a, b] = pick([[5, 9], [4, 11], [7, 10], [2, 11]]), haut = Math.random() < .5; cadre(S, 40, 200); S.svg.append(fsvg(170, 112, a, b, 56));
    return qcm(S, {avant(){}, garde:true, q:`Le ${haut ? 'numérateur' : 'dénominateur'} de ${frp(a, b, ',')} c’est…`, opts:[String(a), String(b), String(a + b)], bon:String(haut ? a : b), fixe:true, apres:() => { S.svg.textContent = ''; cadre(S, 10, 246); B1(S, a, b, 150); S.svg.append(fsvg(170, 52, a, b, 40)); },
      pq:haut ? `Le <b>num</b>érateur : le nombre de parts prises. Il est en haut : ${a}.` : `Le dé<b>nom</b>inateur donne le nom des parts : des ${PL(b)}. Il est en bas : ${b}.`}); }),
  c01_QD('Plus qu’une tablette', 5, async S => { c02_css(); const [a, b] = pick([[8, 5], [9, 5], [7, 6], [8, 6]]), M = unites({forme:'barre', U:2, n:b, box:{x:20, y:10, w:300, h:200}}); cadre(S, 4, 216); S.svg.append(M.g); M.colorie(a);
    return qcm(S, {avant(){}, garde:true, q:'Tout l’orange des deux tablettes : c’est quelle fraction d’une tablette ?', opts:[{h:fr(a, b), v:'b'}, {h:fr(a, 2*b), v:'x'}, {h:fr(a - b, b), v:'y'}], apres:() => { c02_num(S, c02_pris(M), 'h'); },
      non:r => r === 'x' ? `${2*b}, c’est toutes les parts des 2 tablettes. Mais chaque tablette est coupée en ${b} : le bas reste ${b}.` : `Tu as compté seulement la tablette 2. La tablette 1 est orange aussi : ${b} et ${a - b}, ça fait ${a} parts.`}); }),
  c01_QD('Placer sur la droite', 'droite2', async S => { c02_css(); const [a, n] = pick([[6, 4], [10, 6], [11, 6], [2, 4]]), A = ligne(S, {max:2, n, but:a}); A.pont = true; cadre(S, 96, 206);
    return uneFois(S, A, `Glisse la flèche jusqu’à ${frp(a, n, '.')}`, () => { if(n > 4) cadre(S, 96, 226); c02_pas(S, 2*n, 160); return `${A.i() ? `Tu étais à ${frp(A.i(), n, '.')}` : 'La flèche était restée à 0.'} De 0 à 1, il y a ${n} pas. Pour ${fr(a, n)}, avance de ${a} pas depuis 0.`; }); })
];
