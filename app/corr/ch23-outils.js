/* ═════════ LE NOMBRE CACHÉ — refait d'après l'audit élève (A23-01 à A23-36) ═════════
   Le fil : un nombre est caché derrière « ? ». Pour le retrouver, on revient en arrière : on défait ce qu'on a fait. C'est toujours l'élève qui fait le geste du retour.
   Un même dessin revient partout : LE CHEMIN (à l'aller, l'opération ; au retour, son contraire). Et à chaque fois, on vérifie en remettant le nombre dans le calcul.
   Les erreurs visées : calculer avec les deux nombres qu'on voit (2 + 6) ; croire que défaire, c'est toujours enlever ; défaire dans le mauvais ordre ;
   prendre « les 3/4 font 6 » pour « 3/4 de 6 » ; croire que 4 × ? ne peut pas donner 3. */
/* ───────── outils du chapitre 23 (préfixe c23_) ───────── */
const C23_CSS = `.c23acc{fill:none;stroke:var(--encre);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c23bte{fill:var(--carte);stroke:var(--trait2);stroke-width:2}.c23bte.q{stroke:var(--haut);stroke-width:3;stroke-dasharray:6 5}.c23bte.ok{fill:#FFEBD8;stroke:var(--haut);stroke-width:3;stroke-dasharray:none}.c23bte.vide{stroke-dasharray:3 5}
.c23al{fill:none;stroke:var(--cent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.c23re{fill:none;stroke:var(--haut);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.c23axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round}.c23t{stroke:var(--encre);stroke-width:2.2;stroke-linecap:round}.c23t.fin{stroke-width:1.2}
.c23p{fill:var(--haut);stroke:#fff;stroke-width:3}.c23dep{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}
.c23bi{fill:var(--pris);stroke:var(--haut);stroke-width:1.5}.c23bi.v{fill:var(--cent);stroke:#4B2DB0}.c23bi.vide{fill:none;stroke:var(--doux);stroke-dasharray:3 3}
.c23sac{fill:#FFF3DC;stroke:#B98A4B;stroke-width:2}.c23coul .corps{fill:var(--c)!important}.c23coul .croute{fill:var(--c)!important;filter:brightness(.8)}.c23vid .corps{fill:var(--carte)!important;stroke:var(--trait2);stroke-width:1.2;stroke-dasharray:4 4}.c23vid .croute,.c23vid .relief{fill:none!important;stroke:none}
.c23ote .corps{fill:var(--carte)!important;stroke:var(--cent);stroke-width:2;stroke-dasharray:5 4}.c23ote .relief{display:none}.c23plus .corps{fill:var(--cent)!important}
.c23x{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;color:var(--haut);font-size:1.12em}.c23xs{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;fill:var(--haut);text-anchor:middle}
.c23fl{display:flex;align-items:stretch;justify-content:center;gap:14px;width:100%}.c23fl button{flex:1;max-width:180px;min-height:58px;border-radius:16px;border:1.5px solid var(--trait2);background:var(--carte);color:var(--accent);font-size:16px;font-weight:600;line-height:1.15;box-shadow:var(--ombre);padding:4px 6px}.c23fl button b{display:block;font-size:24px;line-height:1}.c23fl button:disabled{opacity:.3;box-shadow:none}
#ans.c23q4{grid-template-columns:1fr 1fr}.c23l{display:block;line-height:1.35}b.c23l{font-size:22px;color:var(--encre);font-weight:600}.c23min{display:block;width:100%;max-width:270px;height:auto;margin:6px 0 0}.c23min text{font-family:var(--corps);font-weight:700;font-size:14px;text-anchor:middle;fill:var(--encre)}.c23min .r{fill:var(--haut)}.c23min .v{fill:var(--cent)}`;
const c23_css = () => { if(!$('c23css')) document.head.append(h('style', {id:'c23css'}, C23_CSS)); };
const c23_vide = (S, y0, y1) => { S.vide(); c23_css(); S.svg.classList.add('stable'); if(y1) cadre(S, y0, y1); };
const c23_net = () => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; };
/* un calcul qui ne se coupe jamais en fin de ligne ; un nombre à virgule écrit à la française */
const c23_c = t => `<span class="nw">${String(t).replace(/<[^>]+>| /g, x => x === ' ' ? '\u00a0' : x)}</span>`;
/* tout texte passe par ici : un calcul (« ? − 6 = 15 ») ou une liste (« 4, 8, 12 ») ne se coupe jamais en deux lignes */
const c23_t = t => typeof t === 'function' ? (...a) => c23_t(t(...a)) : typeof t !== 'string' ? t : t.replace(/(?:\?|\d+(?:,\d+)?)(?: [+−×÷=] (?:\?|\d+(?:,\d+)?))+/g, m => c23_c(m)).replace(/\d+(?:, \d+)+(?![\d,])/g, m => c23_c(m));
const c23_o = o => { const r = Object.assign({}, o); ['q', 'oui', 'non', 'pq', 'but', 'nomme', 'indice', 'montre'].forEach(k => { if(r[k] !== undefined) r[k] = c23_t(r[k]); }); return r; };
const c23_v = x => String(x).replace('.', ',').replace(/^-/, '−');
const c23_x = '<span class="c23x" data-dit=" ixe ">x</span>';
const c23_l = (v, n) => Array.from({length:n}, (_, i) => c23_v(v*(i + 1))).join(', ');
const c23_vif = (S, ...L) => { $('vif').className = L.length ? 'gros' : ''; S.vif(L.map(t => `<span class="c23l">${c23_c(t)}</span>`).join('')); };
async function c23_dis(S, ask, note, info){ S.ask(c23_t(ask), !!note); if(note) S.note(c23_t(note), info); await S.suite(); c23_net(); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la raison s'affiche (o.attend : la raison attend que le dessin soit fini) */
async function c23_q(S, o){ let P = null; const Q = quest(S, Object.assign(c23_o(o), {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); if(o.attend) return P; }})); if(o.opts.length === 4) $('ans').classList.add('c23q4'); const r = await Q; if(P) await P; c23_net(); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. */
async function c23_pari(S, q, list, fixe){ S.ask(q); $('ans').textContent = ''; $('ans').className = list.some(t => String(t).replace(/<[^>]+>/g, '').length > 10) ? 'long' : ''; S.bon = 'b'; const L = list.map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}));
  const r = await new Promise(res => { (fixe ? fixe.map(i => L[i]) : shuffle(L)).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c23_net(); return r; }
async function c23_geste(S, A, o){ S.at = A; await essaie(S, A, c23_o(o)); S.at = null; c23_net(); }
/* un geste « règle le compteur » : c, la bonne valeur, l'erreur que fait le robot */
const c23_A = (c, bon, faux, max) => ({ok:() => c.val === bon, gagne(){ c.set(bon); }, rate(){ c.set(faux); }, hasard(){ c.set(Math.floor(Math.random()*(max + 1))); }, fige(){ c.bloque(true); }});

/* ───── les petits morceaux de dessin ───── */
/* une étiquette qui sait écrire « − 1/2 » et « 3/2 » l'un sur l'autre. (x, y) : le milieu */
function c23_lab(x, y, t, z, cl){ const m = /^([−+] )?(\d+)\/(\d+)$/.exec(String(t)); if(!m) return tx(x, y + z*.36, t, 'etiq' + (cl || ''), z);
  const d = m[1] ? z*.55 : 0, g = s('g', null, fsvg(x + d, y, m[2], m[3], z)); if(m[1]) g.append(tx(x + d - z*1.2, y + z*.36, m[1].trim(), 'etiq' + (cl || ''), z*1.1)); return g; }
/* une accolade entre x1 et x2 ; au-dessus (haut) ou en dessous */
function c23_acc(x1, x2, y, t, bas, cl, z){ const d = bas ? -1 : 1, F = String(t).includes('/'), m = (x1 + x2)/2, r = Math.min(8, (x2 - x1)/5);
  return s('g', null, s('path', {d:`M${x1},${y + 9*d} Q${x1},${y} ${x1 + r},${y} H${m - r} Q${m},${y} ${m},${y - 7*d} Q${m},${y} ${m + r},${y} H${x2 - r} Q${x2},${y} ${x2},${y + 9*d}`, class:'c23acc'}), c23_lab(m, y - (F ? 30 : 20)*d, t, F ? 18 : z || 21, cl || '')); }
/* une case pleine (orange), pas encore trouvée (marron), ou ajoutée (violet) */
function c23_case(g, x, y, w, hh, t, on, cls){ const F = barre({x, y, w, h:hh, n:1}); F.g.classList.remove('forme'); prendre(F.parts[0], !!on); if(cls) F.g.classList.add(cls); g.append(F.g);
  if(t !== '' && t !== undefined && t !== null) g.append(tx(x + w/2, y + hh/2 + 7, t, 'etiq pnum' + (on ? ' on' : ''), Math.min(21, w/(String(t).length*.62)))); return F; }

/* LA bande : n cases égales. R.on : combien sont remplies ; R.txt(i) ; R.cumul(i) : le compte dessous ; R.acc : [[de, à, texte, 'bas']] */
function c23_bande(S, o){ const g = s('g'), R = Object.assign({n:4, x:14, w:312, y:62, h:60, on:0, txt:() => '', cumul:null, acc:[], qui:null}, o); S.svg.append(g); const X = i => R.x + R.w*i/R.n;
  R.draw = () => { g.textContent = ''; for(let i = 0; i < R.n; i++){ c23_case(g, X(i), R.y, R.w/R.n, R.h, R.txt(i), i < R.on, R.cls && R.cls(i)); if(R.cumul){ const t = R.cumul(i); if(t !== '' && t !== undefined) g.append(tx(X(i) + R.w/R.n/2, R.y + R.h + 24, t, 'etiq fh', 18)); } }
    R.acc.forEach(([a, b, t, bas]) => g.append(c23_acc(X(a) + 3, X(b) - 3, bas ? R.y + R.h + 16 : R.y - 14, t, bas))); return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }

/* LE chemin : ce qu'on a fait (à l'aller, violet, au-dessus), ce qu'on défait (au retour, orange, en dessous).
   o = {vals:['?', '', '7'], ops:['× 2', '+ 1'], rets:['÷ 2', '− 1']}. R.ret : combien de retours sont faits (en partant de la fin) ; R.ok(i) : case trouvée ; R.al : combien d'allers sont dessinés */
function c23_chemin(S, o){ const g = s('g'), R = Object.assign({y:104, ret:0, al:9, ok:[]}, o), N = R.vals.length; S.svg.append(g); const X = i => N === 2 ? 74 + 192*i : 46 + 124*i, L = N === 2 ? 92 : 74, H = 52;
  const arc23 = (a, b, y, d, t, cls, ct) => { const x1 = X(a) + (b > a ? 12 : -12), x2 = X(b) + (b > a ? -12 : 12), v = Math.sign(x2 - x1), m = (x1 + x2)/2, ht = 34*d; g.append(s('path', {d:`M${x1},${y} Q${m},${y + ht*1.5} ${x2},${y}`, class:cls}), s('path', {d:`M${x2 - 3*v},${y + 12*d} L${x2},${y} L${x2 - 13*v},${y + 3*d}`, class:cls}), c23_lab(m, y + (d < 0 ? -42 : 42), t, 21, ct)); };
  R.draw = () => { g.textContent = ''; if(R.al) g.append(tx(8, R.y - H/2 - 56, 'à l’aller', 'etiq g doux', 15)); if(R.ret) g.append(tx(8, R.y + H/2 + 62, 'au retour', 'etiq g doux', 15));
    R.vals.forEach((v, i) => { const t = String(v); g.append(s('rect', {x:X(i) - L/2, y:R.y - H/2, width:L, height:H, rx:12, class:'c23bte' + (R.ok.includes(i) ? ' ok' : t[0] === '?' ? ' q' : t === '' ? ' vide' : '')})); if(t !== '') g.append(c23_lab(X(i), R.y, t, t.includes('/') ? 17 : Math.min(25, L*1.45/Math.max(2, t.length)), t[0] === '?' || R.ok.includes(i) ? ' fh' : '')); });
    R.ops.forEach((t, i) => { if(i < R.al) arc23(i, i + 1, R.y - H/2 - 5, -1, t, 'c23al', ' fc'); }); for(let j = 0; j < R.ret; j++){ const i = N - 2 - j; arc23(i + 1, i, R.y + H/2 + 5, 1, R.rets[i], 'c23re', ' fh'); } return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; cadre(S, 0, 208); return R.draw(); }

/* LA droite de l'aller-retour. L'élève part de l'arrivée (o.dep) et revient. Tout se compte en petits pas (n par unité).
   o = {max, n, dep, d (l'aller : + ou − tant de pas), but, lab(k) → texte, dis (nom de la distance), nu (pas d'arcs), grad (un nombre tous les tant)} */
function c23_route(S, o){ const g = s('g', {class:'pubq'}), T = o.max*o.n, X0 = 22, W = 296, y = o.y || 100, M = {k:o.dep, aller:false, libre:true, ferme:false}, lab = o.lab || (k => c23_v(k/o.n)), px = k => X0 + W*k/T; S.svg.append(g); if(!o.y) cadre(S, ...(lab(1).includes('/') ? [2, 216] : [18, 196]));
  if(o.pub) g.__q = () => ({a:M.k, b:o.n, secret:$('next').hidden}); else g.__q = () => null;
  const saut = (a, b, y0, d, t, cls, ct) => { const x1 = px(a), x2 = px(b), v = Math.sign(x2 - x1) || 1, m = (x1 + x2)/2, ht = Math.min(40, 12 + Math.abs(x2 - x1)*.3)*d; g.append(s('path', {d:`M${x1},${y0} Q${m},${y0 + ht*1.7} ${x2},${y0}`, class:cls}), s('path', {d:`M${x2 - 4*v},${y0 + 11*d} L${x2},${y0} L${x2 - 12*v},${y0 + 4*d}`, class:cls}), c23_lab(Math.max(30, Math.min(310, m)), y0 + ht*.85 + (t.includes('/') ? 29 : 15)*d, t, t.includes('/') ? 17 : 19, ct)); };
  const sg23 = x => x < 0 ? '− ' : '+ ';
  M.draw = () => { g.textContent = ''; g.append(s('line', {x1:X0 - 10, y1:y, x2:X0 + W + 10, y2:y, class:'c23axe'}));
    for(let i = 0; i <= T; i++){ const E = i % o.n === 0; g.append(s('line', {x1:px(i), y1:y - (E ? 10 : 6), x2:px(i), y2:y + (E ? 10 : 6), class:'c23t' + (E ? '' : ' fin')})); if(E && (i/o.n) % (o.grad || 1) === 0) g.append(tx(px(i), y + 29, i/o.n, 'etiq', o.max > 9 ? 15 : 17)); }
    if(!o.nu){ if(M.k !== o.dep) saut(o.dep, M.k, y - 15, -1, sg23(M.k - o.dep) + lab(Math.abs(M.k - o.dep)), 'c23re', ' fh'); if(M.aller && M.k + o.d >= 0 && M.k + o.d <= T) saut(M.k, M.k + o.d, y + 36, 1, sg23(o.d) + lab(Math.abs(o.d)), 'c23al', ' fc'); g.append(s('circle', {cx:px(o.dep), cy:y, r:8, class:'c23dep'})); }
    g.append(s('circle', {cx:px(M.k), cy:y, r:11, class:'c23p'})); if(o.nu) g.append(c23_lab(Math.max(30, px(M.k)), y - 30, lab(M.k) + (o.u || ''), 21, ' fh'));
    if(!M.ferme) S.vif(o.nu ? '' : (o.rap ? `<b class="c23l">${c23_c(o.rap)}</b>` : '') + `Tu es à ${lab(M.k).includes('/') ? fr(...lab(M.k).split('/')) : lab(M.k)}`); if(M.bt) M.bt(); lie.sale(); return M; };
  M.set = k => { M.k = Math.max(0, Math.min(T, k)); M.aller = false; return M.draw(); };
  M.essai = () => { M.aller = true; return M.draw(); };
  if(!o.fixe){ S.glisse(x => { if(M.libre) M.set(Math.round((x - X0)/W*T)); });
    const mk = (d, f, t) => { const b = h('button', {type:'button', id:d < 0 ? 'moins' : 'plus', html:`<b aria-hidden="true">${f}</b>${t}`}); b.onclick = () => M.set(M.k + d); return b; }, A = mk(-1, '←', 'reculer'), B = mk(1, '→', 'avancer'); $('outils').append(h('div', {class:'c23fl'}, A, B)); M.bt = () => { A.disabled = !M.libre || M.k <= 0; B.disabled = !M.libre || M.k >= T; }; }
  Object.assign(M, {ok:() => M.k === o.but, gagne(){ M.set(o.but); }, rate(){ M.set(o.faux === undefined ? o.dep + o.d : o.faux); }, hasard(){ M.set(Math.floor(Math.random()*(T + 1))); }, fige(){ M.libre = false; S.svg.classList.remove('drag'); if(M.bt) M.bt(); }});
  return M.draw(); }
/* tout le geste d'une addition (ou d'une soustraction) à défaire. f(k) écrit un endroit en HTML */
async function c23_retour(S, o){ const M = c23_route(S, o), f = k => { const t = (o.lab || (z => c23_v(z/o.n)))(k); return t.includes('/') ? fr(...t.split('/')) : t; }, D = f(Math.abs(o.d)), av = o.d > 0, ici = f(o.dep);
  await c23_geste(S, M, {but:o.dit, nomme:() => { const a = M.k + o.d; M.essai(); return M.k === o.dep ? `Tu n’as pas encore bougé. Tu es toujours à ${ici}.` : a < 0 ? `Essaie : de ${f(M.k)}, on ne peut pas reculer de ${D} sans passer sous zéro. Il fallait arriver à ${ici}.` : `Essaie ${f(M.k)} : ${av ? 'avance' : 'recule'} de ${D}, tu arrives à ${f(a)}. Il fallait ${ici}.`; },
    indice:() => `Pars de ${ici}. ${av ? 'On avait avancé' : 'On avait reculé'} de ${D}. Pour revenir, ${av ? 'recule' : 'avance'} de ${D}.`, montre:`De ${ici}, on ${av ? 'recule' : 'avance'} de ${D}.`});
  M.ferme = true; S.vif(''); return M; }

/* « combien dans une part ? » : il essaie un nombre, le total s'écrit tout seul, DANS le dessin (o.on le reçoit) : il reste là pendant la correction. Pas de division de tête. o = {n, N, u, mot, but, on(x), pas} */
async function c23_vaut(S, o){ const r = o.N/o.n, u = o.u || '', c = S.compteur({min:0, max:o.max || r + 3, val:0, mot:o.mot, on:x => { o.on(x, x ? `${Array(o.n).fill(x).join(' + ')} = ${o.n*x}${u}` : ''); }});
  await c23_geste(S, c23_A(c, r, o.faux || r + 1, o.max || r + 3), {but:o.but, nomme:() => c.val ? `${o.n} fois ${c.val}${u}, ça fait ${o.n*c.val}${u}. Il faut ${o.N}${u}. Mets ${o.n*c.val < o.N ? 'plus' : 'moins'}.` : `C’est encore à 0. Touche +. Il faut arriver à ${o.N}${u}.`,
    indice:`Lis le total, sous les cases. Change le nombre jusqu’à ${o.N}${u}.`, montre:`${o.n} fois ${r}${u} : ${o.N}${u}. C’est le bon total.`}); return r; }
/* « ajoute les parts une par une » : le compte s'écrit : 4, 8, 12… o = {n, de, v, u, mot, but, on(k)} */
async function c23_ajoute(S, o){ const c = S.compteur({min:o.de || 0, max:o.n, val:o.de || 0, mot:o.mot, on:k => { o.on(k); S.vif(k ? c23_c(`${plu(k, 'part')} : ${c23_v(k*o.v)}${o.u || ''}`) : ''); }}), u = o.u || '';
  await c23_geste(S, c23_A(c, o.n, Math.max(o.de || 0, o.n - 1), o.n), {but:o.but, nomme:() => `Tu as ${plu(c.val, 'part')}. Il y a ${o.n} parts en tout.`, indice:`Continue jusqu’à la dernière part : ${c23_l(o.v, o.n)}.`, montre:`${o.n} parts de ${c23_v(o.v)}${u} : ${c23_l(o.v, o.n)}.`}); S.vif(''); }

/* des billes en tas dans une boîte de largeur w */
const c23_tas = (g, n, x, y, cols, r, cl) => { for(let i = 0; i < n; i++) g.append(s('circle', {cx:x + (i % cols)*(2*r + 4), cy:y + Math.floor(i/cols)*(2*r + 4), r, class:'c23bi ' + (cl || '')})); };
/* la boîte fermée, et les billes ajoutées à côté */
function c23_boite(S){ const g = s('g'); S.svg.append(g); cadre(S, 0, 170); const R = {ote:0, ouvre:false};
  R.draw = () => { g.textContent = ''; const reste = 2 - R.ote; g.append(s('rect', {x:44, y:62, width:128, height:78, rx:10, class:'c23sac'}), s('rect', {x:36, y:50, width:144, height:18, rx:6, class:'c23sac'})); if(R.ouvre) c23_tas(g, 4, 66, 104, 4, 12); else g.append(tx(108, 118, '?', 'etiq fh', 42));
    for(let i = 0; i < 2; i++) g.append(s('circle', {cx:222 + 42*i, cy:104, r:15, class:'c23bi ' + (i < reste ? 'v' : 'vide')})); if(reste) g.append(tx(243, 144, 'ajoutées', 'etiq fc', 15)); g.append(c23_acc(38, reste === 2 ? 282 : reste ? 240 : 178, 36, `${4 + reste} en tout`, false, '', 20)); return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }
/* 4 amis ont chacun une part : ils la rendent, le sachet se remplit */
function c23_rend(S, n, v){ const g = s('g'); S.svg.append(g); cadre(S, 0, 222); const w = 312/n, R = {k:0, tot:false};
  R.draw = () => { g.textContent = ''; for(let i = 0; i < n; i++){ const x = 14 + i*w, on = i < R.k; if(on){ c23_case(g, x, 50, w, 48, String(v), true); g.append(tx(x + w/2, 122, v*(i + 1), 'etiq fh', 18)); } else { g.append(s('rect', {x:x + 2, y:50, width:w - 4, height:48, rx:8, class:'c23bte vide'})); c23_case(g, x + 8, 178, w - 16, 34, String(v), true); }
      g.append(ami(x + w/2, 156, COL[i % 4], .85).hum('content').g); } if(R.k) g.append(c23_acc(16, 14 + R.k*w - 2, 36, R.tot || String(R.k*v))); return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }
/* 12 billes à ranger dans 3 sachets pareils : à chaque tour, 1 bille dans chaque sachet */
function c23_sachets(S, n, N){ const g = s('g'); S.svg.append(g); cadre(S, 0, 206); const w = 312/n, R = {x:0};
  R.draw = () => { g.textContent = ''; const reste = N - n*R.x; g.append(tx(170, 18, reste ? `${reste} à ranger` : 'tout est rangé', 'etiq doux', 15)); c23_tas(g, reste, 170 - (Math.min(reste, 12) - 1)*12, 38, 12, 10); 
    for(let i = 0; i < n; i++){ const x = 14 + i*w; g.append(s('rect', {x:x + 6, y:66, width:w - 12, height:88, rx:14, class:'c23sac'})); const cols = Math.min(3, R.x); c23_tas(g, R.x, x + w/2 - (cols - 1)*13, 90, 3, 11); if(!R.x) g.append(tx(x + w/2, 122, '?', 'etiq fh', 34)); }
    if(R.x) g.append(c23_acc(18, 322, 166, reste ? `${n*R.x} rangées` : `${N} en tout`, true, '', 20)); return R; };
  R.met = v => { Object.assign(R, v); return R.draw(); }; return R.draw(); }
/* N objets (pizzas ou tablettes) pour m personnes. R.n : la coupe ; R.t : combien d'objets sont déjà distribués ; R.paq : les parts recollées, un paquet par personne */
const C23_C = ['#F98B2E', '#4f9cf7', '#34b889', '#b07cf0', '#f06f9b', '#C9A227'];
function c23_partage(S, o){ const {N, m} = o, pz = o.forme === 'pizza', g = s('g', {class:'pubq'}); S.svg.append(g); const R = {n:1, t:0, paq:false, vu:false}, pas = 312/N, pm = 312/m; cadre(S, 0, pz ? 210 : 196); g.__q = () => R.vu ? {a:N, b:m, secret:$('next').hidden} : null;
  const objet = (i, n) => { const F = pz ? pizza({cx:14 + pas*(i + .5), cy:52, r:44, n}) : barre({x:14 + pas*i + 5, y:24, w:pas - 10, h:48, n}); F.g.classList.remove('forme'); g.append(F.g); return F; }, coul = (p, c) => { p.classList.add(c === null ? 'c23vid' : 'c23coul'); if(c !== null) p.style.setProperty('--c', C23_C[c]); };
  R.draw = () => { g.textContent = ''; for(let i = 0; i < N; i++){ const F = objet(i, R.n); F.parts.forEach((p, j) => { prendre(p); if(R.paq) coul(p, Math.floor((i*m + j)/N)); else if(i < R.t) coul(p, null); }); }
    const yA = pz ? 128 : 104; for(let j = 0; j < m; j++){ const x = 14 + pm*(j + .5); g.append(o.sac ? tx(x, yA + 6, o.sac + ' ' + (j + 1), 'etiq doux', 14) : ami(x, yA, C23_C[j], .8).hum(R.t === N ? 'content' : 'neutre').g);
      if(pz){ const F = pizza({cx:x, cy:176, r:28, n:4}); F.g.classList.remove('forme'); F.parts.forEach((p, q) => { prendre(p); coul(p, q < R.t && !R.paq ? j : null); }); g.append(F.g); }
      else if(!R.paq){ const lw = Math.min(34, (pm - 14)/N); for(let q = 0; q < N; q++){ const F = barre({x:x - lw*N/2 + q*lw, y:128, w:lw, h:40, n:1}); F.g.classList.remove('forme'); prendre(F.parts[0]); coul(F.parts[0], q < R.t ? j : null); g.append(F.g); } } }
    return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }
/* le geste complet : couper, puis distribuer un objet à la fois */
async function c23_partager(S, o){ const {N, m} = o, R = c23_partage(S, o), nomO = o.forme === 'pizza' ? 'pizza' : 'tablette', qui = o.qui || 'amis'; $('vif').className = '';
  const c = S.compteur({min:1, max:6, val:1, mot:`parts par ${nomO}`, on:n => R.met({n})});
  await c23_geste(S, c23_A(c, m, m > 2 ? m - 1 : 3, 6), {but:o.b1, nomme:() => c.val === 1 ? `Les ${nomO}s ne sont pas coupées. Touche +.` : `Là, une ${nomO} donne ${c.val} parts. Il y a ${m} ${qui}.`, indice:`${m} ${qui} : il faut ${m} parts égales dans chaque ${nomO}.`, montre:`Chaque ${nomO} en ${m} : une part pour chacun.`});
  const e = S.compteur({min:0, max:N, val:0, mot:`${nomO}s données`, on:t => { R.met({t}); S.vif(t ? `Chacun a ${plu(t, PART[m]).replace('tierss', 'tiers')}` : ''); }});
  await c23_geste(S, c23_A(e, N, N - 1, N), {but:o.b2, nomme:() => `Tu as donné ${e.val ? plu(e.val, nomO) : 'aucune ' + nomO}. Il y en a ${N}.`, indice:`Donne les ${N} ${nomO}s, une par une.`, montre:`${N} ${nomO}s données : chacun a ${N} parts.`});
  S.vif(''); return R; }

/* une histoire à deux opérations : il choisit l'ordre, il remplit la case du milieu, puis le début, puis on vérifie.
   T = {dit, ops, rets, dep, mil, fin, fm:[2 erreurs du milieu], fd:[2 erreurs du début], nd:r => raison, u}
   T.libre = [un mauvais contraire pour la 1re opération, un pour la 2e] : les flèches du retour restent vides, il choisit lui-même chaque contraire */
async function c23_deux(S, T){ const u = T.u || '', L = T.libre, C = c23_chemin(S, {vals:['?', '', T.fin + u], ops:T.ops, rets:L ? ['?', '?'] : T.rets, y:102});
  const dit = {'+':'On avait ajouté : on enlève', '−':'On avait enlevé : on remet', '×':'On avait multiplié : on partage', '÷':'On avait partagé : on recolle'}, contraire = i => c23_q(S, {q:`On avait fait ${c23_c(T.ops[i])}. Pour défaire, tu fais…`, opts:[T.rets[i], T.ops[i], L[i]], anime:() => { C.rets[i] = T.rets[i]; C.draw(); }, oui:`${dit[T.ops[i][0]]}, ${c23_c(T.rets[i])}.`, non:r => (r === 'x1' ? `Là, tu refais ${c23_c(T.ops[i])}.` : `${c23_c(L[i])} ne défait pas ${c23_c(T.ops[i])}.`) + ` ${dit[T.ops[i][0]]}, ${c23_c(T.rets[i])}.`});
  await c23_q(S, {q:`${T.dit} Tu reviens en arrière. Tu défais quoi en premier ?`, opts:[{h:`${T.ops[1]}`, v:'b'}, {h:`${T.ops[0]}`, v:'x1'}], anime:async () => { await S.wait(300); C.met({ret:1}); },
    oui:`${c23_c(T.ops[1])}, c’est ce qu’on a fait en dernier. On le défait en premier${L ? '' : ` : ${c23_c(T.rets[1])}`}.`, non:() => `${c23_c(T.ops[0])}, c’était le premier geste. Comme les chaussettes : elles sont dessous. On défait d’abord le dernier : ${c23_c(T.ops[1])}.`});
  C.met({ret:1}); if(L) await contraire(1);
  await c23_q(S, {q:`${c23_c(`${T.fin}${u} ${T.rets[1]}`)} : quel nombre dans la case du milieu ?`, opts:[T.mil + u, T.fm[0] + u, T.fm[1] + u], anime:() => C.met({vals:['?', T.mil + u, T.fin + u], ok:[1], ret:2}), oui:`${c23_c(`${T.fin} ${T.rets[1]} = ${T.mil}`)}. Il reste à défaire ${c23_c(T.ops[0])}.`, non:() => `On défait ${c23_c(T.ops[1])} : on fait ${c23_c(`${T.fin} ${T.rets[1]} = ${T.mil}`)}.`});
  if(L) await contraire(0);
  await c23_q(S, {q:`${L ? c23_c(`${T.mil}${u} ${T.rets[0]}`) : `Et maintenant ${c23_c(T.rets[0])}`}. Le nombre caché :`, opts:[T.dep + u, T.fd[0] + u, T.fd[1] + u], anime:() => C.met({vals:[T.dep + u, T.mil + u, T.fin + u], ok:[0, 1]}), oui:T.aide || `${c23_c(`${T.mil} ${T.rets[0]} = ${T.dep}`)}.`, non:T.nd});
  S.ask('On vérifie : on refait le chemin, à l’aller.'); C.met({ret:0, ok:[0], al:0, vals:[T.dep + u, '', '']}); await S.wait(400); C.met({al:1, vals:[T.dep + u, T.mil + u, '']}); await S.wait(500); C.met({al:2, vals:[T.dep + u, T.mil + u, T.fin + u]});
  await c23_dis(S, 'On vérifie : on refait le chemin, à l’aller.', `${c23_c(`${T.dep} ${T.ops[0]} = ${T.mil}`)}. Puis ${c23_c(`${T.mil} ${T.ops[1]} = ${T.fin}`)}. ${T.dep} est le bon nombre.`); return C; }
/* le même calcul en cases : n fois « ? », et un bout ajouté (violet) ou enlevé (en pointillés) */
function c23_modele(S, o){ const g = s('g'); S.svg.append(g); cadre(S, 0, 132); const W = 312, wb = o.b ? 50 : 0, w = (W - (o.plus ? wb : 0))/o.n, R = {v:o.v || '?', bout:true};
  R.draw = () => { g.textContent = ''; const on = R.v !== '?'; for(let i = 0; i < o.n; i++){ const coup = !o.plus && R.bout && i === o.n - 1; c23_case(g, 14 + i*w, 56, w, 56, coup ? '' : R.v, on); if(coup) g.append(tx(14 + i*w + (w - wb)/2, 91, R.v, 'etiq pnum', 21)); } const xb = o.plus ? 14 + o.n*w : 14 + W - wb; if(o.b && R.bout) c23_case(g, xb, 56, wb, 56, o.plus ? String(o.b) : '− ' + o.b, true, o.plus ? 'c23plus' : 'c23ote');
    g.append(c23_acc(16, o.plus ? (R.bout ? 324 : 14 + o.n*w - 2) : (R.bout ? xb - 2 : 324), 42, String(R.bout ? o.fin : o.plus ? o.fin - o.b : o.fin + o.b))); if(R.paq) g.append(c23_acc(16, 14 + o.n*w - 2, 128, 'le paquet', true, ' fh', 18)); cadre(S, 0, R.paq ? 164 : 132); return R; };
  R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }
/* des étiquettes de prix (places, tickets…) sous une accolade */
function c23_tickets(S, n, t, tot){ const g = s('g'), R = {t, tot}, w = 312/n; S.svg.append(g); cadre(S, 0, 146); R.draw = () => { g.textContent = ''; for(let i = 0; i < n; i++){ const x = 14 + i*w + 5; g.append(s('path', {d:`M${x},56 H${x + w - 10} V74 A9,9 0 0 0 ${x + w - 10},92 V112 H${x} V92 A9,9 0 0 0 ${x},74Z`, class:'c23sac'}), tx(x + w/2 - 5, 92, R.t, 'etiq' + (R.t[0] === '?' ? ' fh' : ''), 24)); } g.append(c23_acc(18, 322, 40, R.tot)); if(R.som) g.append(tx(170, 136, R.som, 'etiq fh', 18)); return R; }; R.met = x => { Object.assign(R, x); return R.draw(); }; return R.draw(); }
/* un calcul écrit en grand ; « ? » et x en orange, x en lettre penchée pour ne pas ressembler au signe × */
function c23_calcul(S, t, y, z){ z = z || 44; const T = String(t).split(' '), L = T.map(m => m.includes('/') ? z*.9 : m.length*z*.6), tot = L.reduce((a, b) => a + b, 0) + (T.length - 1)*z*.3, k = Math.min(1, 312/tot); let x = 170 - tot*k/2; const g = s('g');
  T.forEach((m, i) => { const w = L[i]*k, c = x + w/2, f = m.split('/'); g.append(f.length === 2 ? fsvg(c, y, f[0], f[1], z*k*.68) : m === 'x' ? tx(c, y + z*k*.32, 'x', 'c23xs', z*k*1.15) : tx(c, y + z*k*.36, m, 'etiq' + (m === '?' ? ' fh' : ''), z*k)); x += w + z*k*.3; }); S.svg.append(g); return g; }
const c23_pose = (S, t) => () => { c23_css(); cadre(S, 0, 120); c23_calcul(S, t, 60); };

/* les petits dessins de l'écran de fin */
function c23_mini(vals, ops, rets){ const N = vals.length, X = i => N === 2 ? 60 + 150*i : 34 + 101*i; let t = `<svg class="c23min" viewBox="0 0 270 104" aria-hidden="true">`;
  vals.forEach((v, i) => { t += `<rect x="${X(i) - 24}" y="37" width="48" height="30" rx="7" fill="var(--carte)" stroke="var(--trait2)" stroke-width="1.5"/><text x="${X(i)}" y="57" class="${i ? '' : 'r'}">${v}</text>`; });
  ops.forEach((o, i) => { const a = X(i) + 10, b = X(i + 1) - 10, m = (a + b)/2; t += `<path d="M${a},33 Q${m},8,${b},33M${b - 9},30L${b},33L${b - 3},24" fill="none" stroke="var(--cent)" stroke-width="2"/><text x="${m}" y="13" class="v">${o}</text><path d="M${b},71 Q${m},96,${a},71M${a + 9},74L${a},71L${a + 3},80" fill="none" stroke="var(--haut)" stroke-width="2"/><text x="${m}" y="101" class="r">${rets[i]}</text>`; }); return t + '</svg>'; }
function c23_mini4(){ let t = `<svg class="c23min" viewBox="0 0 270 62" aria-hidden="true">`; for(let i = 0; i < 12; i++) t += `<rect x="${8 + Math.floor(i/4)*86 + (i % 4)*20}" y="8" width="18" height="26" rx="3" fill="${C23_C[Math.floor(i/3)]}"/>`; return t + '<text x="135" y="54">4 paquets de 3 quarts : 3 entiers</text></svg>'; }

/* chaussettes, puis chaussures */
const c23_pieds = S => { cadre(S, 0, 120); S.svg.append(tx(80, 84, '🧦', 'ico', 60), tx(170, 74, '→', 'etiq doux', 34), tx(258, 84, '👟', 'ico', 60), tx(80, 114, 'd’abord', 'etiq doux', 15), tx(258, 114, 'ensuite', 'etiq doux', 15)); };

lexAjoute('nombrecache', 'nombres? cachés?', 'Un nombre caché', 'Un nombre qu’on ne connaît pas encore. On écrit « ? » à sa place. Plus tard, on écrit une lettre : x.');
lexAjoute('defaire', 'défai(?:re|s|t|sait)', 'Défaire', 'Faire le contraire, pour revenir au début. Tu as ajouté 2 ? Tu enlèves 2. Comme un nœud qu’on défait.');
lexAjoute('operation', 'opérations?', 'Une opération', 'Un calcul qu’on fait avec un nombre : +, −, × ou ÷.');
lexAjoute('double', 'doubl(?:e|er|é)', 'Doubler', 'Multiplier par 2. Le double de 3, c’est 6.');
