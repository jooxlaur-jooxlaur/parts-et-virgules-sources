/* ───────── outils du chapitre 21 (préfixe c21_) ─────────
   Une seule idée porte tout : une fraction négative est un endroit, à gauche de zéro. On compte des demis, des tiers, des quarts, comme à droite.
   Mêmes couleurs qu'au chapitre 20 : orange au-dessus de zéro, violet en dessous, zéro en bleu. */
const C21_CSS = `#scene.c21 .c21axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round} #scene.c21 .c21t{stroke:var(--encre);stroke-width:2.2;stroke-linecap:round} #scene.c21 .c21t.fin{stroke-width:1.4} #scene.c21 .c21t.z{stroke:var(--bas);stroke-width:4.5}
#scene.c21 .c21pas,.c21min .c21pas{fill:none;stroke:var(--haut);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round} #scene.c21 .c21pas.neg,.c21min .c21pas.neg{stroke:var(--cent)} #scene.c21 .c21p{fill:var(--haut);stroke:#fff;stroke-width:3} #scene.c21 .c21p.neg{fill:var(--cent)} #scene.c21 .c21p.z{fill:var(--bas)} #scene.c21 .c21dep{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}
#scene.c21 .etiq.o{fill:var(--haut)} #scene.c21 .etiq.n{fill:var(--cent)} #scene.c21 .etiq.z{fill:var(--bas)} #scene.c21 .c21tube{fill:var(--carte);stroke:var(--encre);stroke-width:2.5} #scene.c21 .c21liq{fill:var(--pris)} #scene.c21 .c21liq.neg{fill:var(--cent)} #scene.c21 .c21rep{stroke:var(--cent);stroke-width:2;stroke-dasharray:3 4}
#scene.c21 .c21case{fill:var(--carte);stroke:var(--cent);stroke-width:1.8} #scene.c21 .c21case.dette{fill:var(--centdoux)} #scene.c21 .c21case.pris{fill:var(--cent);stroke:#fff;stroke-width:2.5} #scene.c21 .c21papier{fill:none;stroke:var(--cent);stroke-width:3} #scene.c21 .c21hors{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5} #scene.c21.touche .c21case.t{cursor:pointer}
#scene.c21 .c21carte{fill:var(--carte);stroke:var(--accent);stroke-width:2} #scene.c21.touche .c21carte{cursor:pointer} #scene.c21 .c21bil{fill:var(--pris);stroke:var(--haut);stroke-width:2}
.c21fl{display:flex;align-items:stretch;justify-content:center;gap:14px;width:100%} .c21fl button{flex:1;max-width:180px;min-height:58px;border-radius:16px;border:1.5px solid var(--trait2);background:var(--carte);color:var(--accent);font-size:16px;font-weight:600;line-height:1.15;box-shadow:var(--ombre);padding:4px 6px} .c21fl button b{display:block;font-size:24px;line-height:1} .c21fl button:disabled{opacity:.3;box-shadow:none}
.c21ps{border-bottom:3px solid var(--bas);padding:0 .12em} #vif.gros .c21l{display:block;line-height:1.35}
.c21min{display:block;width:100%;max-width:250px;height:auto;margin:6px 0 0} .c21min text{font-family:var(--corps);font-weight:700;font-size:13px;text-anchor:middle;fill:var(--encre)} .c21min .ax{stroke:var(--encre);stroke-width:2} .c21min .ax.f{stroke-width:1.2} .c21min .ax.z{stroke:var(--bas);stroke-width:4} .c21min circle{fill:var(--haut)} .c21min circle.neg{fill:var(--cent)}`;
const c21_seul = S => { if(!$('c21css')) document.head.append(h('style', {id:'c21css'}, C21_CSS)); S.svg.classList.add('c21', 'stable'); };
const c21_vide = (S, y0, y1) => { S.vide(); c21_seul(S); if(y1) cadre(S, y0, y1); };
const c21_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
/* le signe moins ne quitte jamais sa fraction ; un calcul ne se coupe jamais en fin de ligne */
const c21_c = t => `<span class="nw">${String(t).replace(/<[^>]+>| /g, x => x === ' ' ? '\u00a0' : x)}</span>`;
const c21_f = (a, b, p) => `<span class="nw">${fr(a, b)}${p || ''}</span>`;
const c21_n = (a, b, p) => `<span class="nw">−${fr(a, b)}${p || ''}</span>`;
/* un nombre en k n-ièmes, tel qu'il se compte : « −3/4 », « 0 », « −1 » */
const c21_v = (k, n, p) => k % n === 0 ? `<span class="nw">${rel(k/n)}${p || ''}</span>` : k < 0 ? c21_n(-k, n, p) : c21_f(k, n, p);
const c21_vif = (S, ...L) => { $('vif').className = L.length ? 'gros' : ''; S.vif(L.map(t => `<span class="c21l">${c21_c(t)}</span>`).join('')); };
/* « 3 quarts », « 1 demi » */
const C21_PART = {2:'demi', 3:'tiers', 4:'quart', 5:'cinquième', 6:'sixième', 8:'huitième', 10:'dixième'};
const c21_q = (k, n) => `${k}\u00a0${C21_PART[n]}${k > 1 && n !== 3 ? 's' : ''}`;
const c21_cl = v => v < 0 ? ' n' : v > 0 ? ' o' : ' z';
/* une étiquette dans le dessin : « −3/4 » est écrit l'un sur l'autre, avec son signe collé au trait. (x, y) : le milieu */
function c21_lab(x, y, t, z, cl){ const m = /^(−?)(\d+)\/(\d+)$/.exec(String(t)); if(!m) return tx(x, y + z*.36, t, 'etiq' + (cl || ''), z);
  const g = s('g', {}), l = Math.max(m[2].length, m[3].length), dx = m[1] ? z*.28 : 0; g.append(fsvg(x + dx, y, m[2], m[3], z)); if(m[1]) g.append(s('line', {x1:x + dx - z*(.62 + .1*l) - z*.46, y1:y + 1, x2:x + dx - z*(.62 + .1*l), y2:y + 1, stroke:'var(--encre)', 'stroke-width':Math.max(2, z*.12), 'stroke-linecap':'round'})); return g; }

async function c21_dis(S, ask, note, info){ S.ask(ask, !!note); if(note) S.note(note, info); await S.suite(); c21_net(S); }
async function c21_quest(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c21_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. */
async function c21_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = list.some(t => String(t).replace(/<[^>]+>/g, '').length > 9) ? 'long' : ''; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list.map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}))).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c21_net(S); return r; }
async function c21_geste(S, A, o){ S.at = A; await essaie(S, A, o); S.at = null; c21_net(S); }
function c21_boutons(S, o){ const mk = (d, f, t) => { const b = h('button', {type:'button', id:d < 0 ? 'moins' : 'plus', html:`<b aria-hidden="true">${f}</b>${t}`}); b.onclick = () => o.on(d); return b; }, A = o.a ? mk(-1, ...o.a) : null, B = o.b ? mk(1, ...o.b) : null; let bloc = false;
  $('outils').append(h('div', {class:'c21fl'}, ...[A, B].filter(x => x)));
  const R = {maj(){ if(A) A.disabled = bloc || !o.peut(-1); if(B) B.disabled = bloc || !o.peut(1); }, bloque(){ bloc = true; R.maj(); }}; R.maj(); return R; }

/* LE mobile : un endroit sur une ligne (ou un thermomètre), qu'on déplace d'une petite part à la fois. Aucun nombre ne s'affiche sous le pion : c'est à l'élève de compter.
   o = {type 'li' | 'th', min, max, n (parts par unité), v, y, sanspion, muet (pas de trace), unite (nom sous les entiers)}. Tout se compte en parts : k = −3 veut dire « 3 parts à gauche de zéro ».
   M.k où il est · M.dep le départ · M.pts [[k, étiquette, 'bas']] · M.sauts [[de, vers, texte]] */
function c21_mob(S, o){ const g = s('g', {class:'c21m pubq'}), li = o.type !== 'th', M = {g, o, n:o.n || 1, k:o.k || 0, dep:o.dep === undefined ? o.k || 0 : o.dep, pts:[], sauts:[], trace:!o.muet, pion:!o.sanspion, libre:false, su:false}; S.svg.append(g);
  const X0 = 26, W = 288, y0 = o.y || 130, yh = 20, H = 200, cx = 104, E = () => (o.max - o.min)*M.n;
  /* les vues liées lisent ce qui est déjà dessiné ; tant qu'une question attend sa réponse, elles se taisent */
  g.__q = () => { const q = $('next').hidden, L = M.pion ? (M.su && !M.libre ? [M.k] : []) : M.pts.map(x => x[0]); return L.length && L.length <= 3 && L.every(Number.isInteger) ? L.map(k => ({a:k, b:M.n, secret:q})) : null; };
  M.px = k => X0 + W*(k/M.n - o.min)/(o.max - o.min); M.py = k => yh + H*(o.max - k/M.n)/(o.max - o.min);
  const XY = (k, h0) => li ? [M.px(k), y0 - h0] : [cx + 14 + (h0 - 14), M.py(k)];
  const arc = (a, b, h0, ht, cl, bout, num, z) => { const d = Math.sign(b - a), [x1, y1] = XY(a, h0), [x2, y2] = XY(b, h0), c = cl ? ' neg' : '', q = 1.5*d; if(li){ g.append(s('path', {d:`M${x1 + q},${y1} Q${(x1 + x2)/2},${y1 - 2*ht} ${x2 - q},${y2}`, class:'c21pas' + c})); if(bout) g.append(s('path', {d:`M${x2 - 8*d},${y2 - 3} L${x2 - q},${y2} L${x2},${y2 - 10}`, class:'c21pas' + c})); if(num !== '') g.append(c21_lab((x1 + x2)/2, y1 - ht - (/\//.test(num) ? z*1.15 : z*.55), num, z, cl ? ' n' : ' o')); }
    else { g.append(s('path', {d:`M${x1},${y1 - q} Q${x1 + 2*ht},${(y1 + y2)/2} ${x2},${y2 + q}`, class:'c21pas' + c})); if(bout) g.append(s('path', {d:`M${x2 + 10},${y2 + 1*d} L${x2},${y2 + q} L${x2 + 4},${y2 + 9*d}`, class:'c21pas' + c})); if(num !== '') g.append(tx(x1 + ht + 13, (y1 + y2)/2 + z*.36, num, 'etiq' + (cl ? ' n' : ' o'), z)); } };
  M.draw = () => { g.textContent = ''; const n = M.n, un = li ? W/E() : H/E(), N = E();
    if(li) g.append(s('line', {x1:X0 - 12, y1:y0, x2:X0 + W + 12, y2:y0, class:'c21axe'}));
    else { const yb = M.py(o.min*n) + 16, neg = M.k < 0 ? ' neg' : ''; g.append(s('rect', {x:cx - 9, y:yh - 12, width:18, height:yb - yh + 8, rx:9, class:'c21tube'}), s('rect', {x:cx - 5, y:M.py(M.k), width:10, height:yb - M.py(M.k), class:'c21liq' + neg}), s('circle', {cx, cy:yb + 2, r:12, class:'c21liq' + neg, stroke:'var(--encre)', 'stroke-width':2.5})); }
    for(let i = 0; i <= N; i++){ const k = o.min*n + i, e = k % n === 0, l = k === 0 ? 15 : e ? 11 : 6, c = 'c21t' + (k === 0 ? ' z' : e ? '' : ' fin'), v = Math.round(k/n);
      if(li) g.append(s('line', {x1:M.px(k), y1:y0 - l, x2:M.px(k), y2:y0 + l, class:c})); else g.append(s('line', {x1:cx - 13 - l, y1:M.py(k), x2:cx - 10, y2:M.py(k), class:c}));
      if(e) g.append(li ? tx(M.px(k), y0 + 33, o.nomU ? o.nomU(v) : rel(v), 'etiq' + (v < 0 ? ' n' : v ? '' : ' z'), o.zl || 17) : tx(cx - 32, M.py(k) + 6, rel(v), 'etiq dr' + (v < 0 ? ' n' : v ? '' : ' z'), 17)); }
    /* deux fractions trop proches : leurs noms s'écartent, un fil les relie à leur point */
    const PX = new Map(); if(li) [false, true].forEach(b0 => { const Q = M.pts.filter(p => p[1] && !!p[2] === b0).sort((a, b) => a[0] - b[0]), x = Q.map(p => M.px(p[0])); for(let t = 0; t < 30; t++) for(let i = 1; i < x.length; i++){ const m = 50 - (x[i] - x[i - 1]); if(m > .5){ x[i] += m/2; x[i - 1] -= m/2; } } Q.forEach((p, i) => PX.set(p, x[i])); });
    M.pts.forEach(p => { const [k, lab, bas] = p, lx = PX.has(p) ? PX.get(p) : 0; if(lab && li && Math.abs(lx - M.px(k)) > 3) g.append(s('line', {x1:M.px(k), y1:y0 - 10, x2:lx + 3, y2:y0 - 22, class:'c21rep'}));
      const z = lab && /\//.test(lab) ? 20 : 18; if(li) g.append(s('circle', {cx:M.px(k), cy:y0, r:8.5, class:'c21p' + (k < 0 ? ' neg' : k ? '' : ' z')})); else g.append(s('line', {x1:cx + 12, y1:M.py(k), x2:cx + 118, y2:M.py(k), class:'c21rep'}));
      if(lab) g.append(li ? c21_lab(lx, bas ? y0 + 66 : y0 - 46, lab, z, c21_cl(k)) : c21_lab(cx + 158, M.py(k), lab, 22, c21_cl(k))); });
    M.sauts.forEach(([a, b, lab]) => arc(a, b, li ? 18 : 16, li ? Math.min(46, 14 + Math.abs(b - a)*un*.22) : 30, a + b < 0, true, lab || '', /\//.test(lab) ? 18 : 17));
    if(M.pion){ const d = Math.sign(M.k - M.dep); if(d && M.trace){ for(let p = M.dep, i = 1; p !== M.k; p += d, i++) arc(p, p + d, 16, Math.min(li ? 13 : 12, un*.55), 2*p + d < 0, p + d === M.k, un < 13 && i % 2 ? '' : i, Math.min(16, un < 13 ? 13 : un*.8));
        if(li) g.append(s('circle', {cx:M.px(M.dep), cy:y0, r:7, class:'c21dep'}), tx(Math.max(32, Math.min(308, M.px(M.dep))), y0 + 54, M.faux === undefined ? 'départ' : '', 'etiq doux', 14)); }
      if(li) g.append(s('circle', {cx:M.px(M.k), cy:y0, r:11, class:'c21p' + (M.k < 0 ? ' neg' : M.k ? '' : ' z')})); }
    /* au défi : son point à lui reste, en pointillé, à côté du bon */
    if(M.faux !== undefined) g.append(s('circle', {cx:M.px(M.faux), cy:y0, r:12, fill:'none', stroke:'var(--encre)', 'stroke-width':2.5, 'stroke-dasharray':'4 3'}), tx(Math.max(44, Math.min(296, M.px(M.faux))), y0 + 58, 'ta réponse', 'etiq', 16));
    if(M.plus) M.plus(g); if(M.bt) M.bt.maj(); lie.sale(); return M; };
  M.met = x => { Object.assign(M, x); return M.draw(); };
  M.set = k => { M.k = Math.max(o.min*M.n, Math.min(o.max*M.n, Math.round(k))); M.draw(); };
  M.va = async (k, ms) => { while(M.k !== k){ await S.wait(ms || 300); M.k += Math.sign(k - M.k); M.draw(); } };
  /* l'élève prend la main : les deux boutons, ou le doigt */
  M.joue = but => { M.but = but; M.libre = true; M.su = false; S.svg.classList.add('drag'); let bas = false; const va = e => { const q = ptSvg(S.svg, e); M.set((li ? o.min + (q.x - X0)/W*(o.max - o.min) : o.max - (q.y - yh)/H*(o.max - o.min))*M.n); };
    S.svg.onpointerdown = e => { if(!M.libre) return; const q = ptSvg(S.svg, e); if(li ? Math.abs(q.y - y0) > 48 : Math.abs(q.x - cx) > 70) return; bas = true; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} va(e); }; S.svg.onpointermove = e => { if(bas && M.libre) va(e); }; S.svg.onpointerup = S.svg.onpointercancel = () => { bas = false; };
    const u = o.pas || c21_q(1, M.n); M.bt = c21_boutons(S, {a:li ? ['←', u + ' à gauche'] : ['↓', u + ' plus bas'], b:li ? ['→', u + ' à droite'] : ['↑', u + ' plus haut'], on:d => { if(M.libre) M.set(M.k + d); }, peut:d => d < 0 ? M.k > o.min*M.n : M.k < o.max*M.n}); M.draw();
    return {ok:() => M.k === M.but, gagne(){ M.set(M.but); }, rate(){ M.set(M.but - (Math.sign(M.but - M.dep) || 1)); }, hasard(){ M.set(o.min*M.n + Math.floor(Math.random()*(E() + 1))); }, fige(){ M.libre = false; M.su = true; S.svg.classList.remove('drag'); if(M.bt) M.bt.bloque(); M.bt = null; lie.sale(); }}; };
  return M.draw(); }
/* dire ce qu'il a fait, et ce qu'il reste à faire */
function c21_nomme(M){ const f = M.k - M.dep, F = M.but - M.dep, th = M.o.type === 'th', G = th ? ['vers le bas', 'vers le haut'] : ['vers la gauche', 'vers la droite'], w = x => G[x > 0 ? 1 : 0], n = M.n, P = x => c21_q(Math.abs(x), n);
  if(!f) return `Le pion est encore au départ. Il faut aller ${w(F)}.`; if(Math.sign(f) !== Math.sign(F)) return `Le pion est allé ${w(f)}. Il faut aller de l’autre côté, ${w(F)}.`;
  const d = Math.abs(f) - Math.abs(F); return d > 0 ? `Tu as fait ${P(f)}. C’est trop loin : il en faut ${Math.abs(F)}. Reviens de ${P(d)}.` : `Tu as fait ${P(f)}. Ce n’est pas assez : il en faut ${Math.abs(F)}. Encore ${P(d)} ${w(F)}.`; }
async function c21_trajet(S, M, but, o){ o = o || {}; const A = M.joue(but); await c21_geste(S, A, Object.assign({nomme:() => c21_nomme(M), indice:`Compte ${c21_q(Math.abs(but - M.dep), M.n)}, un par un, ${but < M.dep ? 'vers la gauche' : 'vers la droite'}.`}, o)); }

/* le défi : un seul essai. Raté : son point reste en pointillé, et les bons pas se comptent un par un depuis 0. */
async function c21_uneFois(S, M, A, but, pq){ S.ask(but); await S.bouton('Valider'); const ok = A.ok(), k = M.k; A.fige(); if(!ok){ S.pourquoi = pq(k); M.met({faux:k, trace:true, k:M.dep}); await M.va(M.but, 300); } return ok; }

/* son argent en haut, coupé en petites cases ; ses dettes dessous. L'argent d'une dette déchirée devient à lui (orange). o = {n dettes, parts (cases par dette), euros, lab} */
function c21_dettes(S, o){ const g = s('g'), D = {g, dech:new Set(), libre:false}, U = o.n*o.parts, x0 = 26, w = 288/U, e = 288/o.euros, d = o.parts*w; S.svg.append(g);
  D.nb = () => D.dech.size; D.draw = () => { g.textContent = ''; g.append(tx(x0, 20, 'ton argent', 'etiq g', 16));
    for(let i = 0; i < U; i++) g.append(s('rect', {x:x0 + i*w, y:30, width:w, height:46, class:D.dech.has(Math.floor(i/o.parts)) ? 'c21bil' : 'c21hors'}));
    for(let i = 0; i < o.euros; i++) g.append(s('rect', {x:x0 + i*e, y:30, width:e, height:46, rx:4, fill:'none', stroke:'var(--encre)', 'stroke-width':2.2, 'pointer-events':'none'}), tx(x0 + (i + .5)*e, 59, '1 €', 'etiq', 17));
    for(let i = 0; i < o.n; i++){ const x = x0 + i*d + 3, l = d - 6, m = x + l/2, G = s('g', {class:'c21dt', role:'button', 'aria-label':'une dette'});
      if(D.dech.has(i)){ const z = `L${m + 5},106 L${m - 5},122 L${m + 5},138 L${m - 3},156`; G.append(s('path', {d:`M${x},90 L${m},90 ${z} L${x},156Z`, class:'c21case dette', opacity:.55, transform:`rotate(-5 ${m} 160) translate(-3 6)`}), s('path', {d:`M${x + l},90 L${m},90 ${z} L${x + l},156Z`, class:'c21case dette', opacity:.55, transform:`rotate(5 ${m} 160) translate(3 6)`})); }
      else G.append(s('rect', {x, y:90, width:l, height:66, rx:6, class:'c21case t dette', style:'stroke-width:3'}), c21_lab(m, 123, o.lab, 25));
      G.addEventListener('click', () => { if(!D.libre) return; D.dech.has(i) ? D.dech.delete(i) : D.dech.add(i); D.draw(); }); g.append(G); } return D; };
  D.joue = () => { const pose = k => { D.dech = new Set(Array.from({length:k}, (_, i) => i)); D.draw(); }; D.libre = true; S.svg.classList.add('touche'); return {ok:() => D.nb() === o.n, gagne(){ pose(o.n); }, rate(){ pose(o.n - 1); }, hasard(){ pose(Math.floor(Math.random()*(o.n + 1))); }, fige(){ D.libre = false; S.svg.classList.remove('touche'); }}; };
  return D.draw(); }

/* des papiers de dette de 1 € : chacun est coupé en k parts. Il touche les parts qu'il prend. o = {N, k, tot (parts qui sont vraiment de la dette, sinon toutes), noms, y, but, meme (une seule part par papier)} */
function c21_papiers(S, o){ const g = s('g'), w = o.w || 92, hh = o.h || 62, ec = 12, x0 = 170 - (o.N*w + (o.N - 1)*ec)/2, y = o.y || 44, P = {g, pris:new Set(), libre:false, k:o.k, dette:o.tot === undefined ? o.N*o.k : o.tot}; S.svg.append(g);
  P.draw = () => { g.textContent = ''; for(let p = 0; p < o.N; p++){ const x = x0 + p*(w + ec); if(o.noms) g.append(tx(x + w/2, y - 10, o.noms, 'etiq n', 15));
      for(let j = 0; j < P.k; j++){ const id = p*P.k + j, d = id < P.dette, r = s('rect', {x:x + j*w/P.k, y, width:w/P.k, height:hh, class:d ? 'c21case t dette' + (P.pris.has(id) ? ' pris' : '') : 'c21hors'}); r.addEventListener('click', () => { if(!P.libre || !d) return; P.pris.has(id) ? P.pris.delete(id) : P.pris.add(id); P.draw(); }); g.append(r); }
      g.append(s('rect', {x, y, width:w, height:hh, rx:4, class:'c21papier', 'pointer-events':'none'})); }
    if(P.plus) P.plus(g, x0, y, w, hh); return P; };
  P.pose = L => { P.pris = new Set(L); P.draw(); };
  P.joue = (n, L) => { P.libre = true; S.svg.classList.add('touche'); return {ok:() => P.pris.size === n, gagne(){ P.pose(L); }, rate(){ P.pose(L.slice(0, -1)); }, hasard(){ P.pose([...Array(P.dette).keys()].filter(() => Math.random() < .5)); }, fige(){ P.libre = false; S.svg.classList.remove('touche'); }}; };
  return P.draw(); }

/* une carte avec une fraction : on la touche, elle se retourne, tête en bas */
function c21_carte(S, o){ const g = s('g', {class:'c21carteg', role:'button', 'aria-label':'la fraction à retourner'}), C = {g, a:o.a, b:o.b, neg:!!o.neg, tour:false, libre:false}, cx = o.x || 170, cy = o.y || 62; S.svg.append(g);
  C.draw = () => { g.textContent = ''; const [a, b] = C.tour ? [C.b, C.a] : [C.a, C.b]; g.append(s('rect', {x:cx - 66, y:cy - 50, width:132, height:100, rx:16, class:'c21carte'}), c21_lab(cx, cy, (C.neg ? '−' : '') + a + '/' + b, 36), tx(cx + 50, cy - 28, '↻', 'etiq doux', 20)); return C; };
  g.addEventListener('click', () => { if(C.libre){ C.tour = !C.tour; C.draw(); if(C.on) C.on(); } });
  C.joue = () => { C.libre = true; S.svg.classList.add('touche'); const p = t => { C.tour = t; C.draw(); if(C.on) C.on(); }; return {ok:() => C.tour, gagne(){ p(true); }, rate(){ p(false); }, hasard(){ p(Math.random() < .5); }, fige(){ C.libre = false; S.svg.classList.remove('touche'); }}; };
  return C.draw(); }
/* un compteur qui règle un dessin. T = {bon, faux, but, nomme, indice, montre} */
function c21_jusqua(S, o, T){ const c = S.compteur(o); return c21_geste(S, {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon - 1 : T.faux); }, hasard(){ c.set(o.min + Math.floor(Math.random()*(o.max - o.min + 1))); }, fige(){ c.bloque(true); }}, {but:T.but, nomme:() => T.nomme(c.val), indice:T.indice, montre:T.montre}); }
/* la petite ligne d'une carte de l'écran de fin : pts en parts */
function c21_mini(n, a, b, pts){ const w = 240, px = k => 16 + (w - 32)*(k/n - a)/(b - a), y = 38, g = s('svg', {viewBox:`0 24 ${w} 40`, class:'c21min', 'aria-hidden':'true'}, s('line', {x1:6, y1:y, x2:w - 6, y2:y, class:'ax'}));
  for(let k = a*n; k <= b*n; k++){ const e = k % n === 0; g.append(s('line', {x1:px(k), y1:y - (e ? 6 : 3), x2:px(k), y2:y + (e ? 6 : 3), class:'ax' + (k ? e ? '' : ' f' : ' z')})); if(e){ const t = s('text', {x:px(k), y:y + 21}); t.textContent = rel(k/n); g.append(t); } }
  pts.forEach(k => g.append(s('circle', {cx:px(k), cy:y, r:6, class:k < 0 ? 'neg' : ''}))); return g.outerHTML; }

lexAjoute('dette', 'dettes?', 'Une dette', 'De l’argent que tu dois à quelqu’un. Une dette de 6 euros s’écrit −6.');
