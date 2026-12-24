/* ───────── outils du chapitre 20 (préfixe c20_) ─────────
   Une seule idée porte tout : un nombre est un endroit, un calcul est un trajet. L'élève fait le trajet pas à pas, le dessin garde la trace.
   Trois décors, un seul moteur (c20_mob) : le thermomètre debout, l'immeuble avec ses sous-sols, la ligne couchée.
   Une couleur par côté, partout : orange au-dessus de zéro, violet en dessous, zéro en bleu. */
const C20_CSS = `#scene.c20 .c20tube{fill:var(--carte);stroke:var(--encre);stroke-width:2.5} #scene.c20 .c20liq{fill:var(--pris)} #scene.c20 .c20liq.neg{fill:var(--cent)} #scene.c20 .c20t{stroke:var(--encre);stroke-width:2;stroke-linecap:round} #scene.c20 .c20t.fin{stroke-width:1.4} #scene.c20 .c20t.z{stroke:var(--bas);stroke-width:4.5}
#scene.c20 .c20pas,.c20min .c20pas{fill:none;stroke:var(--haut);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round} #scene.c20 .c20pas.neg,.c20min .c20pas.neg{stroke:var(--cent)} #scene.c20 .c20p{fill:var(--haut);stroke:#fff;stroke-width:3} #scene.c20 .c20p.neg{fill:var(--cent)} #scene.c20 .c20p.z{fill:var(--bas)} #scene.c20 .c20dep{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}
#scene.c20 .etiq.o{fill:var(--haut)} #scene.c20 .etiq.n{fill:var(--cent)} #scene.c20 .etiq.z{fill:var(--bas)} #scene.c20 .c20axe{stroke:var(--encre);stroke-width:3;stroke-linecap:round}
#scene.c20 .c20et{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5} #scene.c20 .c20et.sous{fill:#DDD6C6} #scene.c20 .c20sol{stroke:var(--bas);stroke-width:4;stroke-linecap:round} #scene.c20 .c20cab{fill:var(--pris);stroke:var(--haut);stroke-width:2} #scene.c20 .c20cab.neg{fill:var(--centdoux);stroke:var(--cent)} #scene.c20 .c20cage{fill:#F3ECDD;stroke:var(--trait2);stroke-width:1.5}
#scene.c20 .c20piece{fill:var(--pris);stroke:var(--haut);stroke-width:2.5} #scene.c20 .c20papier{fill:#F6F1FF;stroke:var(--cent);stroke-width:2} #scene.c20 .c20case{fill:var(--carte);stroke:var(--cent);stroke-width:2;stroke-dasharray:4 3} #scene.c20 .c20case.reste{fill:var(--centdoux);stroke-dasharray:none} #scene.c20 .c20dech{opacity:.32} #scene.c20 .c20fil{stroke:var(--doux);stroke-width:1.5;stroke-dasharray:3 4} #scene.c20.touche .c20main{cursor:pointer}
/* le calcul reste sous les yeux pendant la correction */
#milieu:has(#scene.c20):has(#note.ko:not(:empty)) #vif.gros:not(:empty){display:block}
#scene.c20 .c20t.guide{stroke-width:1.2;stroke:var(--trait2)} #scene.c20 .c20toi{fill:var(--carte);stroke:var(--encre);stroke-width:2.5;stroke-dasharray:4 3}
#scene.c20 .c20cadre{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}
.c20fl{display:flex;align-items:stretch;justify-content:center;gap:12px;width:100%} .c20fl button{flex:1;max-width:150px;min-height:58px;border-radius:16px;border:1.5px solid var(--trait2);background:var(--carte);color:var(--accent);font-size:15px;font-weight:600;line-height:1.15;box-shadow:var(--ombre);padding:4px 6px} .c20fl button{min-width:0} @media (max-width:389px){.c20fl{gap:6px} .c20fl output{min-width:58px} .c20fl button *{white-space:normal}} .c20fl button b{display:block;font-size:24px;line-height:1} .c20fl button:disabled{opacity:.3;box-shadow:none} .c20fl output{align-self:center;min-width:78px;text-align:center;font-size:28px;font-weight:700;white-space:nowrap;color:var(--haut)} .c20fl output.n{color:var(--cent)} .c20fl output.z{color:var(--bas)}
.c20o{color:var(--haut);font-weight:700} .c20n{color:var(--cent);font-weight:700} .c20ps{border-bottom:3px solid var(--bas);padding:0 .12em} #vif.gros .c20sg .sg,#vif.gros .c20sg .trou{vertical-align:baseline;font-size:1.1em;margin:0 .35em} #vif.gros .c20l{display:block;line-height:1.35}
.c20min{display:block;width:100%;max-width:250px;height:auto;margin:6px 0 0} .c20min text{font-family:var(--corps);font-weight:700;font-size:13px;text-anchor:middle;fill:var(--encre)} .c20min .ax{stroke:var(--encre);stroke-width:2} .c20min .ax.z{stroke:var(--bas);stroke-width:4} .c20min circle{fill:var(--haut)} .c20min circle.neg{fill:var(--cent)}`;
const c20_seul = S => { if(!$('c20css')) document.head.append(h('style', {id:'c20css'}, C20_CSS)); S.svg.classList.add('c20', 'stable'); lie.moi = true; lie.sale(); };
const c20_vide = (S, y0, y1) => { S.vide(); c20_seul(S); if(y1) cadre(S, y0, y1); };
const c20_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
/* un calcul ne se coupe jamais en fin de ligne */
const c20_c = t => `<span class="nw">${String(t).replace(/ /g, '\u00a0')}</span>`;
const c20_vif = (S, ...L) => { $('vif').className = L.length ? 'gros' : ''; S.vif(L.map(t => `<span class="c20l">${c20_c(t)}</span>`).join('')); };
const c20_p = n => n + '\u00a0pas';
const c20_cl = v => v < 0 ? ' n' : v > 0 ? ' o' : ' z';
/* une phrase, puis on attend « Continuer » */
async function c20_dis(S, ask, note, info){ S.ask(ask, !!note); if(note) S.note(note, info); await S.suite(); c20_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la raison s'affiche */
async function c20_q(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c20_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra. La 1re réponse de la liste est la bonne. */
async function c20_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = 'long'; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list.map((t, i) => ({h:t, v:i ? 'x' + i : 'b'}))).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c20_net(S); return r; }
async function c20_geste(S, A, o){ S.at = A; await essaie(S, A, o); S.at = null; c20_net(S); }

/* deux gros boutons, avec leur flèche ET leur mot ; au milieu, le nombre où l'on est */
function c20_boutons(S, o){ const mk = (d, f, t) => { const b = h('button', {type:'button', id:d < 0 ? 'moins' : 'plus', html:`<b aria-hidden="true">${f}</b>${t}`}); b.onclick = () => o.on(d); return b; }, A = mk(-1, ...o.a), B = o.b ? mk(1, ...o.b) : null, out = h('output', {id:'nparts'}); let bloc = false;
  $('outils').append(h('div', {class:'c20fl'}, ...(B ? [A, out, B] : [A, out])));
  const R = {maj(){ const [t, c] = o.lit(); out.textContent = t; out.className = c || ''; A.disabled = bloc || !o.peut(-1); if(B) B.disabled = bloc || !o.peut(1); }, bloque(){ bloc = true; R.maj(); }}; R.maj(); return R; }

/* LE mobile : un endroit sur une échelle, qu'on déplace pas à pas. o = {type 'th' | 'im' | 'li', min, max, v, n (pas par unité), cache (les noms sous zéro restent « ? » tant qu'on ne les a pas appris), x, y, seul (rien à droite), muet (pas de trace)}
   M.v l'endroit · M.dep le départ · M.pts [[valeur, étiquette]] des repères posés · M.sauts [[de, vers, texte]] de grandes flèches · M.va(v) y va sous les yeux */
function c20_mob(S, o){ const g = s('g', {class:o.type === 'li' ? 'ligne' : ''}), n = o.n || 1, li = o.type === 'li', im = o.type === 'im', E = o.max - o.min, u = o.type === 'th' ? '\u00a0°C' : '';
  const M = {g, v:o.v || 0, dep:o.dep === undefined ? o.v || 0 : o.dep, pts:[], sauts:[], o, n, trace:!o.muet, pion:!o.sanspion, libre:false}; S.svg.append(g);
  const X0 = 24, W = 292, y0 = o.y || 150, yh = o.yh || 14, H = o.H || 212, cx = o.x || 112;
  M.px = v => X0 + W*(v - o.min)/E; M.py = v => yh + H*(o.max - v)/E; M.fmt = v => rel(v) + u; M.nu = v => rel(v); const un = li ? W/E : H/E, deux = li && (un < 23 || o.min < -9);      // deux : trop de nombres pour une seule rangée, les impairs descendent d'un cran
  const arcs = () => { const a = M.dep, b = M.v, d = Math.sign(b - a); if(!d || !M.trace) return; let k = 0;
    for(let p = a; d*(b - p) > 1e-9; ){ let q = p + d; if(d*(q - b) > 0) q = b; k++; const neg = (p + q)/2 < 0 ? ' neg' : '', c = (p + q)/2 < 0 ? ' n' : ' o', demi = Math.abs(q - p) < .9, bout = d*(b - q) <= 1e-9;
      if(li){ const x1 = M.px(p) + 1.5*d, x2 = M.px(q) - 1.5*d, yy = y0 - (o.serre ? 12 : 17), hh = o.serre ? 20 : 28; g.append(s('path', {d:`M${x1},${yy} Q${(x1 + x2)/2},${yy - hh} ${x2},${yy}`, class:'c20pas' + neg})); if(bout) g.append(s('path', {d:`M${x2 - 7*d},${yy - 3} L${x2},${yy} L${x2 - 1*d},${yy - 9}`, class:'c20pas' + neg}));
        if(!o.serre) g.append(tx((x1 + x2)/2, yy - 21, demi ? 'demi' : k, 'etiq' + c, demi ? 13 : Math.min(16, un*.8))); }
      else { const y1 = M.py(p) - 1.5*d, y2 = M.py(q) + 1.5*d, xx = cx + (im ? 62 : 15); g.append(s('path', {d:`M${xx},${y1} Q${xx + 24},${(y1 + y2)/2} ${xx},${y2}`, class:'c20pas' + neg})); if(bout) g.append(s('path', {d:`M${xx + 9},${y2 + 1*d} L${xx},${y2} L${xx + 4},${y2 + 8*d}`, class:'c20pas' + neg})); g.append(tx(xx + 23, (y1 + y2)/2 + 5, k, 'etiq' + c, Math.min(15, un*.75))); }
      p = q; } };
  M.draw = () => { g.textContent = ''; const nom = v => o.cache && v < 0 ? '?' : M.nu(v), zl = Math.min(17, un*(li ? .72 : .82));
    if(li){ g.append(s('line', {x1:X0 - 12, y1:y0, x2:X0 + W + 12, y2:y0, class:'c20axe'}));
      for(let i = 0; i <= E*n; i++){ const v = o.min + i/n, e = Number.isInteger(v); g.append(s('line', {x1:M.px(v), y1:y0 - (v ? (e ? 10 : 6) : 14), x2:M.px(v), y2:y0 + (v ? (e ? 10 : 6) : 14), class:'c20t' + (v ? (e ? '' : ' fin') : ' z')})); if(e && !o.sansnoms){ const bas = deux && v % 2; if(bas) g.append(s('line', {x1:M.px(v), y1:y0 + 11, x2:M.px(v), y2:y0 + 32, class:'c20t guide'})); g.append(tx(M.px(v), y0 + (bas ? 46 : 29), nom(v), 'etiq' + (v < 0 ? ' n' : v ? '' : ' z'), deux ? 15 : zl)); } } }
    else if(im){ for(let v = o.min; v <= o.max; v++) g.append(s('rect', {x:cx - 58, y:M.py(v) - un/2, width:112, height:un, class:'c20et' + (v < 0 ? ' sous' : '')}), tx(cx - 78, M.py(v) + 6, nom(v), 'etiq' + (v < 0 ? ' n' : v ? '' : ' z'), 17));
      g.append(s('rect', {x:cx - 20, y:M.py(o.max) - un/2 + 2, width:36, height:un*(E + 1) - 4, class:'c20cage'}), s('line', {x1:4, y1:M.py(0) + un/2, x2:cx + 58, y2:M.py(0) + un/2, class:'c20sol'})); if(o.rue !== false) g.append(tx(cx + 116, M.py(0) + un/2 + 5, 'la rue', 'etiq z g', 15)); }
    else { const yb = M.py(o.min) + 16; g.append(s('rect', {x:cx - 9, y:yh - 10, width:18, height:yb - yh + 6, rx:9, class:'c20tube'}), s('rect', {x:cx - 5, y:M.py(M.v), width:10, height:yb - M.py(M.v), class:'c20liq' + (M.v < 0 ? ' neg' : '')}), s('circle', {cx, cy:yb + 2, r:12, class:'c20liq' + (M.v < 0 ? ' neg' : ''), stroke:'var(--encre)', 'stroke-width':2.5}));
      for(let v = o.min; v <= o.max; v++) g.append(s('line', {x1:cx - (v ? 20 : 26), y1:M.py(v), x2:cx - 10, y2:M.py(v), class:'c20t' + (v ? '' : ' z')}), tx(cx - 30, M.py(v) + zl*.36, nom(v), 'etiq dr' + (v < 0 ? ' n' : v ? '' : ' z'), zl)); }
    M.pts.forEach(([v, lab, bas]) => { if(li) g.append(s('circle', {cx:M.px(v), cy:y0, r:8.5, class:'c20p' + (v < 0 ? ' neg' : v ? '' : ' z')}), ...(lab === '' ? [] : [tx(M.px(v), bas ? y0 + 52 : y0 - 20, lab === undefined ? M.nu(v) : lab, 'etiq' + c20_cl(v), 19)])); });
    M.sauts.forEach(([a, b, lab, haut]) => { const d = Math.sign(b - a), c = (a + b)/2 < 0; if(li){ const x1 = M.px(a), x2 = M.px(b), yy = y0 - (o.serre ? 12 : 19), hh = o.serre ? 9 : Math.min(60, 22 + Math.abs(x2 - x1)*.3) + (haut || 0); g.append(s('path', {d:`M${x1 + 2*d},${yy} Q${(x1 + x2)/2},${yy - 2*hh} ${x2 - 2*d},${yy}`, class:'c20pas' + (c ? ' neg' : '')}), s('path', {d:`M${x2 - 11*d},${yy - 5} L${x2 - 2*d},${yy} L${x2 - 1*d},${yy - 13}`, class:'c20pas' + (c ? ' neg' : '')}), tx((x1 + x2)/2, yy - hh - 7, lab, 'etiq' + (c ? ' n' : ' o'), 18)); }
      else { const ya = M.py(a), yb2 = M.py(b), xx = cx + 16, my = (ya + yb2)/2; g.append(s('path', {d:`M${xx},${ya - 2*d} Q${xx + 60},${my} ${xx},${yb2 + 2*d}`, class:'c20pas' + (c ? ' neg' : '')}), s('path', {d:`M${xx + 12},${yb2 + 3*d} L${xx},${yb2 + 2*d} L${xx + 5},${yb2 + 13*d}`, class:'c20pas' + (c ? ' neg' : '')}), tx(xx + 38, my + 6, lab, 'etiq g' + (c ? ' n' : ' o'), 18)); } });
    if(M.pion){ arcs(); if(M.dep !== M.v && M.trace){ if(li) g.append(s('circle', {cx:M.px(M.dep), cy:y0, r:7, class:'c20dep'}), ...(o.serre ? [] : [tx(Math.max(30, Math.min(310, M.px(M.dep))), y0 + (deux ? 65 : 50), 'départ', 'etiq doux', 14)])); else if(!im){ if(Math.abs(M.v - M.dep) > 1) g.append(tx(cx + 56, M.py(M.dep) + 5, 'départ', 'etiq doux g', 14)); } else g.append(tx(cx + 116, M.py(M.dep) + (M.dep ? 5 : -7), 'départ', 'etiq doux g', 14)); }
      if(li) g.append(s('circle', {cx:M.px(M.v), cy:y0, r:11, class:'c20p' + (M.v < 0 ? ' neg' : M.v ? '' : ' z')}));
      else if(im) g.append(s('rect', {x:cx - 17, y:M.py(M.v) - un/2 + 4, width:30, height:un - 8, rx:4, class:'c20cab' + (M.v < 0 ? ' neg' : '')}), s('circle', {cx:cx - 2, cy:M.py(M.v) - 3, r:4.5, fill:'var(--encre)'}), s('path', {d:`M${cx - 8},${M.py(M.v) + un/2 - 5} v-4 q6,-7 12,0 v4Z`, fill:'var(--encre)'}));
      else if(!o.seul) { const t = o.dit ? o.dit(M.v) : M.fmt(M.v); g.append(tx(cx + 56, M.py(M.v) + 9, t, 'etiq g' + c20_cl(M.v), t.length > 8 ? 23 : 27)); } }
    if(M.plus) M.plus(g); if(o.lire) o.lire(M.v); if(M.bt) M.bt.maj(); return M; };
  M.met = x => { Object.assign(M, x); return M.draw(); };
  M.set = v => { M.v = Math.max(o.min, Math.min(o.max, Math.round(v*n)/n)); M.draw(); };
  M.va = async (v, ms) => { const d = Math.sign(v - M.v)/n; while(Math.abs(M.v - v) > 1e-9){ await S.wait(ms || 380); M.v = Math.round((M.v + d)*n)/n; M.draw(); } };
  /* l'élève prend la main : les deux boutons, ou le doigt sur l'échelle */
  M.joue = but => { M.but = but; M.libre = true; S.svg.classList.add('drag'); let bas = false; const va = e => { const q = ptSvg(S.svg, e), v = li ? o.min + (q.x - X0)/W*E : o.max - (q.y - yh)/H*E; M.set(v); };
    S.svg.onpointerdown = e => { if(!M.libre) return; const q = ptSvg(S.svg, e); if(li ? Math.abs(q.y - y0) > 48 : Math.abs(q.x - cx) > 80) return; bas = true; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} va(e); }; S.svg.onpointermove = e => { if(bas && M.libre) va(e); }; S.svg.onpointerup = S.svg.onpointercancel = () => { bas = false; };
    const mots = o.mots || (li ? (n > 1 ? [['←', 'un demi-pas à gauche'], ['→', 'un demi-pas à droite']] : [['←', '1 pas à gauche'], ['→', '1 pas à droite']]) : im ? [['↓', '1 étage plus bas'], ['↑', '1 étage plus haut']] : [['↓', '1 degré de moins'], ['↑', '1 degré de plus']]);
    M.bt = c20_boutons(S, {a:mots[0], b:mots[1], on:d => { if(M.libre) M.set(M.v + d/n); }, lit:() => [o.secret ? '' : o.dit ? o.dit(M.v) : M.fmt(M.v), c20_cl(M.v).trim()], peut:d => d < 0 ? M.v > o.min : M.v < o.max});
    return {ok:() => M.v === M.but, gagne(){ M.set(M.but); }, rate(){ const d = Math.sign(M.but - M.dep) || 1; M.set(M.but - d/n); }, hasard(){ M.set(o.min + Math.floor(Math.random()*(E*n + 1))/n); }, fige(){ M.libre = false; S.svg.classList.remove('drag'); M.bt.bloque(); }}; };
  return M.draw(); }
/* dire où il est, et ce qu'il a fait ; puis le trajet en deux morceaux, en passant par zéro */
function c20_nomme(M){ const v = M.v, d = M.dep, b = M.but, L = M.fmt(v), m = M.o.type === 'li' ? ['vers la gauche', 'vers la droite'] : ['vers le bas', 'vers le haut'], pas = M.o.type === 'th' ? 'degré' : M.o.type === 'im' ? 'étage' : '', P = x => pas ? plu(x, pas) : x + ' pas', f = Math.abs(v - d), F = Math.abs(b - d);
  if(v === d) return `Tu es encore au départ, sur ${L}. Il faut aller ${m[b > d ? 1 : 0]}.`;
  if(Math.sign(v - d) !== Math.sign(b - d)) return `Là, c’est ${L}. Tu vas ${m[v > d ? 1 : 0]}. Il faut aller de l’autre côté, ${m[b > d ? 1 : 0]}.`;
  return `Là, c’est ${L}. Tu as fait ${P(f)}. Il en faut ${F}.`; }
function c20_ind(d, b){ if(d*b < 0) return `De ${rel(d)} à 0 : ${Math.abs(d)} pas. Puis encore ${Math.abs(b)} de l’autre côté de zéro.`; const q = Math.sign(b - d); return `Pars de ${rel(d)}. Un pas : ${rel(d + q)}. ${Math.abs(b - d) > 1 ? `Encore un : ${rel(d + 2*q)}. ` : ''}En tout, ${Math.abs(b - d)} pas.`; }
/* un trajet à faire soi-même : le départ, l'arrivée, la phrase */
async function c20_trajet(S, M, but, o){ o = o || {}; const A = M.joue(but); await c20_geste(S, A, Object.assign({nomme:() => c20_nomme(M), indice:() => c20_ind(M.dep, but), montre:c20_ind(M.dep, but)}, o)); M.bt = null; }

/* la poche : des pièces de 1 € (en haut), des papiers de dette (dessous) avec une case par euro dû. Une pièce est en face d'une case : elle peut la payer.
   o = {pieces, dettes:[5]}. P.fait : 1 = la dette est payée en partie (« je devais »), 2 = on écrit ce qu'il reste. P.paye = nombre de pièces posées sur une case ; P.dech[i] = papier déchiré */
function c20_poche(S, o){ const g = s('g'), P = {g, n:o.pieces, dettes:o.dettes, paye:0, dech:o.dettes.map(() => false), fils:false, on:null}, tot = o.dettes.reduce((a, b) => a + b, 0), pas = Math.min(40, 300/Math.max(tot, o.pieces, 6)), ec = o.dettes.length > 1 ? 26 : 0, large = Math.max(tot*pas + ec*(o.dettes.length - 1), o.pieces*pas), x0 = 170 - large/2, r = Math.min(15, pas*.42);
  S.svg.append(g); const slot = k => { let i = 0, t = 0; while(i < P.dettes.length - 1 && k >= t + P.dettes[i]){ t += P.dettes[i]; i++; } return x0 + pas*(k + .5) + ec*i; }, X0P = i => slot(P.dettes.slice(0, i).reduce((a, b) => a + b, 0)) - pas/2;
  P.draw = () => { g.textContent = ''; g.append(tx(x0, 14, P.n ? (P.dech.every(x => x) || !tot ? 'dans ta poche' : 'tes pièces de 1 €') : '', 'etiq o g', 14));
    P.dettes.forEach((d, i) => { const x = X0P(i), w = d*pas, k0 = P.dettes.slice(0, i).reduce((a, b) => a + b, 0), G = s('g', {class:'c20main' + (P.dech[i] ? ' c20dech' : ''), role:'button', 'aria-label':'dette de ' + d + ' €'}), moit = P.dech[i] ? [s('g', {transform:`rotate(${ec ? -4 : -7} ${x + w/2} 160) translate(${ec ? -3 : -7} 8)`}), s('g', {transform:`rotate(${ec ? 4 : 8} ${x + w/2} 160) translate(${ec ? 3 : 9} 12)`})] : null;
      if(P.dech[i]){ const m = x + w/2, z = `L${m + 6},104 L${m - 6},118 L${m + 6},132 L${m - 4},146`; moit[0].append(s('path', {d:`M${x},90 L${m},90 ${z} L${x},146Z`, class:'c20papier'})); moit[1].append(s('path', {d:`M${x + w},90 L${m},90 ${z} L${x + w},146Z`, class:'c20papier'})); G.append(...moit); }
      else { G.append(s('rect', {x:x - 3, y:82, width:w + 6, height:70, rx:8, class:'c20papier'})); for(let j = 0; j < d; j++) G.append(s('rect', {x:slot(k0 + j) - r - 1, y:90, width:2*r + 2, height:2*r + 2, rx:5, class:'c20case' + (P.reste && k0 + j >= P.n ? ' reste' : '')})); const R = Math.max(0, d - P.n); G.append(tx(x + w/2, 143, P.fait ? (P.fait < 2 ? `je devais ${d} €` : R ? `il reste ${R} € à payer` : 'tout est payé') : d > 2 ? `je dois ${d} €` : `${d} €`, 'etiq n', 15)); }
      G.addEventListener('click', () => P.on && P.on('dette', i)); g.append(G); const nom = !P.fait ? '−' + d : P.fait > 1 && d > P.n ? '−' + (d - P.n) : ''; if(!P.dech[i] && P.noms !== false && nom) g.append(tx(x + w/2, 172, nom, 'etiq n', 20)); });
    for(let k = 0; k < P.n; k++){ const pose = k < P.paye, c = s('g', {class:'c20main', role:'button', 'aria-label':'une pièce de 1 €'}, s('circle', {cx:slot(k), cy:pose ? 91 + r : 38, r, class:'c20piece'}), tx(slot(k), (pose ? 91 + r : 38) + 5, '1', 'etiq', r)); if(P.fils && k < tot && !pose && !P.dech.every(x => x)) g.append(s('line', {x1:slot(k), y1:38 + r + 2, x2:slot(k), y2:88, class:'c20fil'})); c.addEventListener('click', () => P.on && P.on('piece', k)); g.append(c); } return P; };
  P.met = x => { Object.assign(P, x); return P.draw(); };
  /* donner ses pièces : il touche, une par une */
  P.donne = () => { S.svg.classList.add('touche'); P.on = q => { if(q === 'piece' && P.paye < P.n) P.met({paye:P.paye + 1}); }; const f = Math.min(P.n, tot); return {ok:() => P.paye === f, gagne(){ P.met({paye:f}); }, rate(){ P.met({paye:Math.max(0, f - 1)}); }, hasard(){ P.met({paye:Math.floor(Math.random()*(f + 1))}); }, fige(){ P.on = null; S.svg.classList.remove('touche'); }}; };
  /* déchirer k papiers */
  P.dechire = k => { S.svg.classList.add('touche'); const nb0 = () => P.dech.filter(x => x).length, pose = q => P.met({dech:P.dettes.map((_, i) => i < q)}); P.on = (q, i) => { if(q === 'dette'){ P.dech[i] = !P.dech[i]; P.draw(); } }; return {nb:nb0, ok:() => nb0() === k, gagne(){ pose(k); }, rate(){ pose(k - 1); }, hasard(){ pose(Math.floor(Math.random()*(P.dettes.length + 1))); }, fige(){ P.on = null; S.svg.classList.remove('touche'); }}; };
  return P.draw(); }

/* des lignes de calcul écrites en grand dans le dessin, l'une sous l'autre. [[texte, classe], …] */
function c20_lignes(S, y, pas, z){ const g = s('g'); S.svg.append(g); return {met(L){ g.textContent = ''; L.forEach(([t, c], i) => t && g.append(tx(170, y + i*pas, t, 'etiq' + (c ? ' ' + c : ''), z || 24))); }}; }
/* un geste « + ou − » simple : un compteur qui règle un nombre. o = {min, max, val, mot, on} ; T = {bon, faux, but, nomme, indice, montre} */
function c20_jusqua(S, o, T){ const c = S.compteur(o); return c20_geste(S, {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon - 1 : T.faux); }, hasard(){ c.set(o.min + Math.floor(Math.random()*(o.max - o.min + 1))); }, fige(){ c.bloque(true); }}, {but:T.but, nomme:() => T.nomme(c.val), indice:T.indice, montre:T.montre}); }
/* la petite ligne dessinée dans une carte de l'écran de fin : [de, vers] = un trajet, pts = des repères */
function c20_mini(a, b, pts, traj){ const w = 240, px = v => 16 + (w - 32)*(v - a)/(b - a), y = 40, g = s('svg', {viewBox:traj ? `0 0 ${w} 66` : `0 26 ${w} 40`, class:'c20min', 'aria-hidden':'true'}, s('line', {x1:6, y1:y, x2:w - 6, y2:y, class:'ax'}));
  for(let v = a; v <= b; v++){ g.append(s('line', {x1:px(v), y1:y - 5, x2:px(v), y2:y + 5, class:'ax' + (v ? '' : ' z')})); const t = s('text', {x:px(v), y:y + 21}); t.textContent = rel(v); g.append(t); }
  if(traj){ const [p, q] = traj, d = Math.sign(q - p), n = (p + q)/2 < 0 ? ' neg' : ''; g.append(s('path', {d:`M${px(p)},${y - 9} Q${(px(p) + px(q))/2},${y - 48} ${px(q)},${y - 9}`, class:'c20pas' + n}), s('path', {d:`M${px(q) - 9*d},${y - 12}L${px(q)},${y - 9}L${px(q)},${y - 19}`, class:'c20pas' + n})); }
  (pts || []).forEach(v => g.append(s('circle', {cx:px(v), cy:y, r:6, class:v < 0 ? 'neg' : ''}))); return g.outerHTML; }
/* une ligne vide sous une question ; puis le trajet s'y dessine, pas à pas. t = [départ, arrivée] */
function c20_ligneVide(S, o){ return c20_mob(S, Object.assign({type:'li', min:-8, max:8, v:0, sanspion:true, y:120}, o || {})); }
async function c20_montre(M, t, ms){ M.met({pion:true, dep:t[0], v:t[0]}); await M.va(t[1], ms || 260); }

lexAjoute('positif', 'positi(?:f|fs|ve|ves)', 'Positif', 'À droite de zéro, sur la ligne. 3 est positif. On peut aussi l’écrire +3.', ['ligne', -3, 3, [2]]);
lexAjoute('degre', 'degrés?', 'Un degré', 'La mesure du chaud et du froid. On écrit °C. L’eau gèle à 0 degré.');
lexAjoute('dette', 'dettes?', 'Une dette', 'De l’argent que tu dois à quelqu’un. Une dette de 6 euros s’écrit −6.');
lexAjoute('parenthese', 'parenthèses?', 'Les parenthèses', 'Deux petits murs autour d’un nombre. Ici, elles gardent le signe moins collé à son nombre.');
