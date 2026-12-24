/* ───────── outils du chapitre 12 (préfixe c12_) ─────────
   Le fil : la batterie coupée en 100 petites parts, puis le même 100 rangé en carré, puis le prix coupé en parts.
   Orange = ce qu'on prend. Tout ce que l'élève règle se compte à voix haute : 10, 20, 30… ou 25, 50, 75, 100. */
const C12_CSS = `#scene.c12 .pilejus,#scene.c12 .c12jus{fill:var(--pris)} #scene.c12 .c12fin path{stroke-width:.5!important} #scene.c12 .c12corps{fill:#FFFCF5;stroke:var(--encre);stroke-width:3} #scene.c12 .c12dix{stroke:var(--encre);stroke-width:1.6} #scene.c12 .c12cent{stroke:var(--encre);stroke-width:.6;opacity:.55}
#scene.c12 .c12saut{fill:none;stroke:var(--haut);stroke-width:2.5;stroke-linecap:round} #scene.c12 .c12zone{fill:transparent;cursor:pointer} #scene.c12 .c12sep{stroke:var(--bas);stroke-width:3.2;stroke-linecap:round} #scene.c12 .c12une{fill:none;stroke:var(--haut);stroke-width:3.5}
#scene.c12 .c12billet rect{fill:#DDEFE0;stroke:var(--encre);stroke-width:2} #scene.c12 .c12billet{cursor:pointer} #scene.c12 .c12tas{fill:none;stroke:var(--doux);stroke-width:2;stroke-dasharray:6 5} #scene.c12 .c12tag{fill:var(--haut)} #scene.c12 .c12tagt{font-family:var(--corps);font-weight:700;fill:#fff;text-anchor:middle}
.pdes .c12jus{fill:var(--pris)} .pdes .c12corps{fill:var(--carte);stroke:var(--encre);stroke-width:2.5} .pdes .c12bout{fill:var(--encre)} #scene.c12 .c12bout{fill:var(--encre)} .pdes .c12sep{stroke:var(--bas);stroke-width:2.6}`;
const c12_css = () => { if(typeof document !== 'undefined' && document.head && !$('c12css')) document.head.append(h('style', {id:'c12css'}, C12_CSS)); };
/* le tableau de vues se tait : le dessin de la page suffit */
const c12_seul = S => { c12_css(); S.svg.classList.add('c12', 'stable'); lie.moi = true; lie.sale(); };
const c12_vide = S => { S.vide(); c12_seul(S); };
const c12_net = S => { $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('ans').className = ''; $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
/* une phrase, puis on attend « Continuer » */
async function c12_dis(S, ask, note, label){ S.ask(ask, !!note); if(note) S.note(note); await S.suite(label); c12_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la phrase s'affiche */
async function c12_q(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c12_net(S); return r; }
/* un pari : rien n'est jugé, le dessin répondra */
async function c12_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c12_net(S); return r; }
/* « 10, 20, 30 » */
const c12_l = (pas, n) => Array.from({length:n}, (_, i) => pas*(i + 1)).join(', ');
const c12_e = x => x + ' €';
/* un compteur qui avance de « pas » en « pas » */
function c12_cpt(S, o){ let val = o.val, bloc = false; const id = o.id || '', moins = h('button', {class:'rond', id:'moins' + id, 'aria-label':'Moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus' + id, 'aria-label':'Plus : ' + o.mot}, '+'), out = h('output', {id:'nparts' + id});
  $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, o.mot)), plus));
  const maj = () => { out.textContent = val + (o.u || ''); moins.disabled = bloc || val <= o.min; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(o.min, Math.min(o.max, x)); maj(); o.on(val); };
  moins.onclick = () => set(val - o.pas); plus.onclick = () => set(val + o.pas); maj(); o.on(val); return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; }

/* la batterie, dessinée grande. va(pc) : elle se remplit cran par cran. cent() : elle se coupe en 100, par paquets de 10. */
function c12_pile(S, o){ const X = 36, W = 260, y = o.y, H = o.h || 84, g = s('g'), jus = s('rect', {x:X + 5, y:y + 5, width:0, height:H - 10, rx:5, class:'c12jus'}), tr = s('g'), lab = s('g'), P = {g, X, W, y, H, pc:0};
  g.append(s('rect', {x:X, y, width:W, height:H, rx:9, class:'c12corps'}), s('rect', {x:X + W + 3, y:y + H*.3, width:9, height:H*.4, rx:3, class:'c12bout'}), jus, tr, lab); S.svg.append(g);
  P.px = pc => X + 5 + (W - 10)*pc/100; P.set = pc => { P.pc = pc; jus.setAttribute('width', (W - 10)*pc/100); return P; };
  P.mot = (t, z) => { lab.textContent = ''; if(t) lab.append(tx(X + W/2, y + H/2 + (z || 34)*.36, t, 'etiq', z || 34)); return P; };
  P.sous = t => { lab.textContent = ''; lab.append(tx(X + W/2, y + H + 28, t, 'etiq', 19)); return P; };
  P.va = async pc => { const n = Math.max(1, Math.round(pc/10)); for(let i = 1; i <= n; i++){ await S.wait(110); P.set(pc*i/n); } };
  P.mi = () => { g.append(s('line', {x1:P.px(50), y1:y - 12, x2:P.px(50), y2:y + H + 12, class:'mi'})); return P; };
  P.cent = async () => { for(let d = 0; d < 10; d++){ await S.wait(170); for(let i = 1; i <= 10; i++) if(d*10 + i < 100) tr.append(s('line', {x1:P.px(d*10 + i), y1:y + 5, x2:P.px(d*10 + i), y2:y + H - 5, class:i === 10 ? 'c12dix' : 'c12cent'})); g.append(tx(P.px(d*10 + 10), y + H + 18, 10*(d + 1), 'etiq', 13)); } };
  if(o.pc) P.set(o.pc); return P; }
/* la batterie (ou la barre) qu'on charge au doigt */
function c12_charge(S, o){ S.svg.classList.add('stable'); cadre(S, o.haut === undefined ? 48 : o.haut, 248); const A = ligne(S, {max:1, n:o.n, pile:true, but:o.but, etiq:o.etiq || (i => i === 0 ? '0 %' : i === o.n ? '100 %' : ''), lire:o.lire}); if(o.barre) S.svg.querySelectorAll('.pilebout').forEach(x => x.remove()); return A; }
/* des sauts pareils au-dessus de la batterie, comptés : 25, 50, 75… */
async function c12_sauts(S, n, sur, pas){ const x0 = 30, w = 280/sur, g = s('g'); S.svg.append(g); for(let i = 0; i < n; i++){ await S.wait(260); g.append(s('path', {d:`M${x0 + i*w + 3},66 Q${x0 + (i + .5)*w},${36} ${x0 + (i + 1)*w - 3},66`, class:'c12saut'}), tx(x0 + (i + .5)*w, 42, '+ ' + pas, 'etiq', 15)); } }

/* le carré de 100. mode 'col' : l'orange remplit les colonnes. mode 'bloc' : 4 blocs de 5 rangées de 5.
   t : la taille d'un groupe qu'on touche (10 : une colonne, 20 : deux colonnes, 25 : un bloc). sel : les groupes pris. */
function c12_carre(S, o){ const g = s('g', {class:'grille'}), G = {g, x:o.x === undefined ? 70 : o.x, y:o.y === undefined ? 14 : o.y, c:o.c || 200, n:o.n || 0, mode:o.mode || 'col', t:o.t || 10, sel:o.sel || null, sep:!!o.sep, labs:[], une:false};
  G.rang = (c, r) => G.mode === 'bloc' ? (r < 5 ? 0 : 2)*25 + (c < 5 ? 0 : 25) + (c % 5)*5 + r % 5 : c*10 + r;
  G.boite = k => { const u = G.c/10; return G.mode === 'bloc' ? {x:G.x + (k % 2)*5*u, y:G.y + Math.floor(k/2)*5*u, w:5*u, h:5*u} : {x:G.x + k*u*G.t/10, y:G.y, w:u*G.t/10, h:G.c}; };
  G.cases = () => G.sel ? G.sel.size*G.t : G.n;
  G.draw = () => { g.textContent = ''; const u = G.c/10; for(let c = 0; c < 10; c++) for(let r = 0; r < 10; r++){ const i = G.rang(c, r), on = G.sel ? G.sel.has(Math.floor(i/G.t)) : i < G.n; g.append(s('rect', {x:G.x + c*u, y:G.y + r*u, width:u, height:u, class:'gcase' + (on ? ' pris' : '')})); }
    g.append(s('rect', {x:G.x, y:G.y, width:G.c, height:G.c, rx:2, class:'gcadre'}));
    if(G.sep){ if(G.mode === 'bloc') g.append(s('line', {x1:G.x + G.c/2, y1:G.y - 6, x2:G.x + G.c/2, y2:G.y + G.c + 6, class:'c12sep'}), s('line', {x1:G.x - 6, y1:G.y + G.c/2, x2:G.x + G.c + 6, y2:G.y + G.c/2, class:'c12sep'})); else for(let k = 1; k < 100/G.t; k++) g.append(s('line', {x1:G.x + G.c*k*G.t/100, y1:G.y - 6, x2:G.x + G.c*k*G.t/100, y2:G.y + G.c + 6, class:'c12sep'})); }
    if(G.une) g.append(s('rect', {x:G.x - 1, y:G.y - 1, width:u + 2, height:u + 2, class:'c12une'}));
    G.labs.forEach((t, k) => { if(!t) return; const B = G.boite(k); g.append(tx(B.x + B.w/2, G.mode === 'bloc' ? B.y + B.h/2 + 7 : G.y + G.c + 20, t, 'etiq', G.mode === 'bloc' ? 21 : Math.min(15, B.w*.62))); }); return G; };
  /* l'orange avance de « pas » en « pas » */
  G.va = async (n, pas, f) => { while(G.n < n){ await S.wait(o.vite || (pas >= 10 ? 130 : 60)); G.n = Math.min(n, G.n + pas); G.draw(); if(f) f(G.n); } };
  S.svg.append(g); return G.draw(); }
/* on touche des groupes du carré pour les colorier */
function c12_touche(S, G, but, maj, max){ const Z = s('g'), N = 100/G.t; let libre = true; if(!G.sel) G.sel = new Set(); S.svg.append(Z);
  const pose = n => { G.sel = new Set(Array.from({length:n}, (_, i) => i)); G.draw(); maj && maj(); }, k = () => G.sel.size;
  for(let i = 0; i < N; i++){ const B = G.boite(i), r = s('rect', {x:B.x, y:B.y, width:B.w, height:B.h, class:'c12zone', role:'button', tabindex:0, 'aria-label':'Groupe ' + (i + 1)}), f = () => { if(!libre) return; G.sel.has(i) ? G.sel.delete(i) : G.sel.add(i); G.draw(); maj && maj(); };
    r.addEventListener('click', f); r.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); S.svg.dispatchEvent(new Event('pointerdown')); f(); } }); Z.append(r); }
  maj && maj(); const A = {k, ok:() => k() === but, gagne(){ pose(but); }, rate(){ pose(but > 1 ? but - 1 : but + 1); }, hasard(){ pose(Math.floor(Math.random()*(N + 1))); }, fige(){ libre = false; Z.remove(); if(A.ok()) pose(but); /* les colonnes prises se rangent côte à côte */ }}; S.at = A; return A; }
/* le carré réglé avec deux compteurs : les colonnes, puis les cases en plus */
function c12_deuxCpt(S, but){ $('outils').classList.add('deux'); const G = c12_carre(S, {y:10}), lab = tx(170, 238, '', 'etiq', 18); S.svg.append(lab); cadre(S, 0, 250); let a = 0, b = 0;
  const maj = () => { G.n = 10*a + b; G.draw(); lab.textContent = `${plu(a, 'colonne')}, ${plu(b, 'case')} en plus`; }, D = Math.floor(but/10), C = but % 10;
  const ca = S.compteur({id:'A', min:0, max:9, val:0, mot:'colonnes', on:x => { a = x; maj(); }}), cb = S.compteur({id:'B', min:0, max:9, val:0, mot:'cases en plus', on:x => { b = x; maj(); }});
  const A = {a:() => a, b:() => b, n:() => 10*a + b, G, lab, ok:() => 10*a + b === but, gagne(){ ca.set(D); cb.set(C); }, rate(){ ca.set(C); cb.set(D); }, hasard(){ ca.set(Math.floor(Math.random()*10)); cb.set(Math.floor(Math.random()*10)); }, fige(){ ca.bloque(true); cb.bloque(true); }}; S.at = A; return A; }
/* deux carrés côte à côte : [cases, légende (texte ou [haut, bas]), cases écrites] */
async function c12_deux(S, L){ S.svg.textContent = ''; cadre(S, 0, 232); const GG = L.map((d, i) => c12_carre(S, {x:20 + i*160, y:12, c:140, vite:70}));
  L.forEach(([n, t], i) => { const cx = 90 + i*160; if(Array.isArray(t)) S.svg.append(fsvg(cx - 38, 178, t[0], t[1], 20), tx(cx + 20, 188, '= ' + n + ' %', 'etiq', 20)); else S.svg.append(tx(cx, 186, t, 'etiq', 20)); S.svg.append(tx(cx, 222, plu(n, 'case'), 'etiq doux', 16)); });
  for(let i = 0; i < L.length; i++) await GG[i].va(L[i][0], 10); }

/* un prix en bande : coupé en b parts égales, chaque part avec ses euros. x, w : la bande peut être courte (un petit prix). */
function c12_bande(S, o){ const g = s('g'), D = {g, n:1, val:o.val, pris:o.pris || 0, bas:'', haut:o.haut || ''}, x = o.x === undefined ? 20 : o.x, w = o.w || 300, hh = o.h || 70; S.svg.append(g);
  D.draw = () => { g.textContent = ''; const F = barre({x, y:o.y, w, h:hh, n:D.n}); D.F = F; g.append(F.g); D.labs = F.parts.map((q, i) => { prendre(q, i < D.pris); if(D.val === undefined || D.val === null) return null; const t = tx(q.cx, q.cy + 6, D.val ? D.val + (D.n >= 10 ? '' : ' €') : '?', 'numero', D.n >= 10 ? Math.min(20, q.w*.6) : Math.max(9, Math.min(20, q.w*.78/(String(D.val).length + 1.6)/.6))); g.append(t); return t; });
    if(D.haut) g.append(s('path', {d:`M${x + 2},${o.y - 6} v-7 H${x + w - 2} v7`, class:'pacc'}), o.gauche ? tx(x, o.y - 20, D.haut, 'etiq g', 18) : tx(x + w/2, o.y - 20, D.haut, 'etiq', 18));
    if(D.cumul) F.parts.forEach((q, i) => g.append(tx(q.cx, o.y + hh + 19, D.val*(i + 1), 'etiq', 13)));
    if(D.bas) g.append(tx(170, o.y + hh + (D.cumul ? 48 : 34), D.bas, 'etiq', 18)); return D; };
  return D.draw(); }
const C12_PART = {2:50, 4:25, 5:20, 10:10}, C12_MOT = {50:'la moitié', 25:'un quart', 10:'un dixième'};
/* geste 1 : couper le prix en parts égales */
async function c12_coupe(S, D, pc){ const b = 100/pc, c = S.compteur({min:1, max:12, val:1, mot:'nombre de parts', on:n => { D.n = n; D.pris = 0; D.draw(); }});
  const A = {ok:() => c.val === b, gagne(){ c.set(b); }, rate(){ c.set(b === 2 ? 4 : b === 4 ? 2 : 5); }, hasard(){ c.set(1 + Math.floor(Math.random()*12)); }, fige(){ c.bloque(true); }}; S.at = A;
  await essaie(S, A, {but:`Il faut trouver ${pc} % du prix. Coupe le prix en parts égales : une part doit faire ${pc} %.`,
    nomme:() => c.val === 1 ? 'Le prix n’est pas coupé. Une seule part : c’est 100 % du prix.' : C12_PART[c.val] ? `Coupé en ${c.val} : une part, c’est ${C12_PART[c.val]} % du prix. Je veux ${pc} %.` : `Coupé en ${c.val} : une part, ce n’est pas ${pc} %. ${pc} %, c’est ${C12_MOT[pc]}.`,
    indice:`${pc} %, c’est ${C12_MOT[pc]} : une part quand on coupe en ${b}. Mets le compteur sur ${b}.`, montre:`Coupé en ${b} : une part, c’est ${C12_MOT[pc]}. ${pc} %.`});
  c12_net(S); D.pris = 1; D.draw(); }
/* geste 2 : combien vaut une part ? Il essaie un nombre, le total s'écrit : 10 + 10 + 10 + 10 = 40. Pas de division de tête. */
async function c12_vaut(S, D, N, b, pas, but){ const r = N/b, tot = x => b <= 4 ? Array(b).fill(x).join(' + ') + ` = ${b*x} €` : `${b} parts de ${x} € : ${b*x} €`;
  const c = c12_cpt(S, {pas, min:0, max:Math.max(r + 3*pas, 4*pas), val:0, u:' €', mot:'dans chaque part', on:x => { D.val = x; D.cumul = b > 4 && x > 0; D.bas = x ? tot(x) : 'Combien dans chaque part ?'; D.draw(); }});
  const A = {ok:() => c.val === r, gagne(){ c.set(r); }, rate(){ c.set(r + pas); }, hasard(){ c.set(pas*Math.floor(Math.random()*4)); }, fige(){ c.bloque(true); }}; S.at = A;
  await essaie(S, A, {but:but || `Combien d’euros dans chaque part ? Règle le nombre. En tout, il faut ${N} €.`,
    nomme:() => `${b} parts de ${c.val} €, ça fait ${b*c.val} €. Il faut ${N} €. ${b*c.val < N ? 'Mets plus dans chaque part.' : 'Mets moins dans chaque part.'}`,
    indice:() => b <= 4 ? `Cherche un nombre. ${b === 2 ? '2 fois' : '4 fois'} ce nombre, ça doit faire ${N}. Lis le total sous la bande.` : `Lis les nombres sous la bande : le dernier doit être ${N}.`, montre:b <= 4 ? `${tot(r)}.` : `${c12_l(r, b)}. Le dernier est ${N} : c’est bon.`});
  c12_net(S); }
/* la part orange s'en va : ce qui reste, c'est ce qu'on paie */
async function c12_enleve(S, D, N, r){ for(let i = 1; i <= 5; i++){ await S.wait(90); bouge(D.F.parts[0], 0, 15*i); if(D.labs[0]) D.labs[0].style.transform = `translate(0px,${15*i}px)`; }
  const q = D.F.parts[0], p1 = D.F.parts[1], fin = D.F.parts[D.F.parts.length - 1], y = D.F.o.y; D.g.querySelectorAll('.etiq, .pacc').forEach(x => x.remove());
  D.g.append(tx(Math.max(86, q.cx), y + D.F.o.h + 96, 'en moins : ' + r + ' €', 'etiq fh', 17), s('path', {d:`M${p1.x0 + 2},${y - 6} v-7 H${fin.x0 + fin.w - 2} v7`, class:'pacc'}), tx((p1.x0 + fin.x0 + fin.w)/2, y - 20, `tu paies : ${N - r} €`, 'etiq', 18)); }
/* « Tu paies combien ? » : chaque mauvaise réponse a sa raison */
async function c12_paie(S, D, N, pc){ const r = N*pc/100, bon = N - r, F = []; [r, N - pc, pc, N + r, N].forEach(x => { if(x > 0 && x !== bon && !F.includes(x)) F.push(x); });
  await c12_q(S, {q:`Prix de départ : ${N} €. On enlève la part orange : ${r} €. Tu paies…`, opts:[{h:c12_e(bon), v:'b'}, ...F.slice(0, 2).map(x => ({h:c12_e(x), v:'x' + x}))], anime:() => c12_enleve(S, D, N, r),
    oui:`<span class="nw">${N} − ${r} = ${bon}.</span> Tu paies ${bon} €.`,
    non:v => { const x = +v.slice(1); return (x === r ? `${r} €, c’est ce qu’on enlève. Toi, tu paies le reste.` : x === N - pc ? `Tu as enlevé ${pc} €. Mais ${pc} %, ce n’est pas ${pc} € : c’est ${C12_MOT[pc]} du prix, ${r} €.` : x === pc ? `${pc}, c’est le pourcentage. Ce ne sont pas des euros.` : x === N ? 'Ça, c’est le prix de départ. En soldes, on paie moins.' : 'Ça, c’est plus cher qu’au départ. En soldes, on paie moins.') + ` <span class="nw">${N} − ${r} = ${bon}.</span> Tu paies ${bon} €.`; }}); }
/* une étiquette de soldes */
const c12_tag = (S, x, y, t) => { const g = s('g', null, s('rect', {x:x - 48, y:y - 24, width:96, height:36, rx:8, class:'c12tag'}), s('text', {x, y:y + 2, 'font-size':22, class:'c12tagt'})); g.lastChild.textContent = t; S.svg.append(g); return g; };
/* un billet */
function c12_billet(x, y, v){ const g = s('g', {class:'c12billet', transform:`translate(${x},${y})`}, s('rect', {x:-30, y:-17, width:60, height:34, rx:4}), tx(0, 6, v + ' €', 'etiq', 16)); return g; }

/* ───── pour le pont et le Coup d'œil : deux dessins de plus. {type:'c12blocs'} le carré rempli par blocs de 25, {type:'c12pile'} une batterie ───── */
{ const avant = pDessin; pDessin = function(sp, B){ if(sp.type !== 'c12blocs' && sp.type !== 'c12pile') return avant(sp, B); c12_css(); const g = s('g', {class:'pdes'}), pc = sp.a*100/sp.b;
    if(sp.type === 'c12blocs'){ const c = Math.min(B.h, B.w) - 8, u = c/10, x = B.x + (B.w - c)/2, y = B.y + (B.h - c)/2;
      for(let a = 0; a < 10; a++) for(let r = 0; r < 10; r++){ const i = (r < 5 ? 0 : 2)*25 + (a < 5 ? 0 : 25); g.append(s('rect', {x:x + a*u, y:y + r*u, width:u, height:u, class:'pc' + (i < pc ? ' pris' : '')})); }
      g.append(s('rect', {x, y, width:c, height:c, rx:2, class:'pcadre'}), s('line', {x1:x + c/2, y1:y - 4, x2:x + c/2, y2:y + c + 4, class:'c12sep'}), s('line', {x1:x - 4, y1:y + c/2, x2:x + c + 4, y2:y + c/2, class:'c12sep'})); }
    else { const w = B.w - 12, hh = Math.min(B.h, w*.42), x = B.x + 2, y = B.y + (B.h - hh)/2; g.append(s('rect', {x, y, width:w, height:hh, rx:7, class:'c12corps'}), s('rect', {x:x + w + 2, y:y + hh*.3, width:6, height:hh*.4, rx:2, class:'c12bout'}), s('rect', {x:x + 4, y:y + 4, width:(w - 8)*pc/100, height:hh - 8, rx:3, class:'c12jus'}));
      [1, 2, 3].forEach(q => g.append(s('line', {x1:x + w*q/4, y1:y + 4, x2:x + w*q/4, y2:y + hh - 4, class:'pilequart'}))); }
    return {g, sp, num(){}}; }; }
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c12 ? (p.pareil ? 'C’était pareil. ' : 'Ce n’était pas pareil. ') + p.d.c12 : avant(p); }
/* le pont : deux mots plus clairs sous le compteur (« nombre de parts » au lieu de « 1 parts », « morceaux » au lieu de « pas entre 0 et 1 ») */
const c12_pont = T => { const f0 = pont(T), f = async S => { c12_css(); const c0 = S.compteur, n0 = S.note; S.compteur = o => c0.call(S, Object.assign({}, o, {mot:o.mot === 'parts' ? 'nombre de parts' : /^pas entre/.test(o.mot || '') ? 'nombre de morceaux' : o.mot}));
    try { return await f0(S); } finally { S.compteur = c0; S.note = n0; } }; return Object.assign(f, {id:'pont', pont:T}); };
/* le Coup d'œil : au bilan, le moteur nomme les 3 premières paires ratées. Ici, on ajoute ce qui est vrai pour les « pas pareil » : 2 rappels au plus. */
const c12_oeil = o => { const f0 = oeil(o), f = async S => { c12_css(); const n0 = S.note, rate = []; const N = new Map(o.paires.map(p => ['Regarde. ' + oeilPourquoi(p), p]));
    S.note = (t, ...r) => { t = String(t); if(N.has(t)) rate.push(N.get(t)); if(t.startsWith('Pour réussir')){ const vrai = [...new Set(rate.slice(0, 3).filter(p => !p.pareil).map(p => p.vrai))].slice(0, 2).map(x => `<b class="nw">${x.replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(a, b))}</b>`); if(vrai.length) t = `À retenir : ${vrai.join('. ')}. ` + t; rate.length = 0; } return n0.call(S, t, ...r); };
    try { return await f0(S); } finally { S.note = n0; } }; return Object.assign(f, {id:'oeil', oeil:o}); };
/* les paires : [gauche, droite, la raison, le nom de la paire au bilan, l'égalité vraie (si la paire n'était pas pareille)]. « 40 % » s'écrit, [2, 5] est une fraction, {…} est un dessin */
const c12_paires = () => { const d = x => typeof x === 'string' ? {type:'ecrit', txt:x} : Array.isArray(x) ? {type:'ecrit', txt:[x]} : Object.assign({}, x), P = (a, b) => ({type:'c12pile', a, b:100, n:0}), C = a => ({type:'carre', a, b:100}), Q = a => ({type:'c12blocs', a, b:100}), T = (a, b) => ({type:'barre', a, b}), Z = (a, b) => ({type:'pizza', a, b});
  const oui = [['50 %', [1, 2], '50 cases sur 100 : la moitié.', '50 % = 1/2'], ['25 %', Q(25), 'Un bloc orange : 25 cases sur 100. 25 %.', '25 % = 1/4'], ['75 %', T(3, 4), 'Une part, c’est 25 %. 3 parts : 25, 50, 75 %.', '75 % = 3/4'], ['10 %', C(10), 'Une colonne : 10 cases sur 100. 10 %.', '10 % = 1/10'], ['20 %', T(1, 5), 'Coupé en 5 : une part, c’est 20 %.', '20 % = 1/5'], ['40 %', [2, 5], 'Un cinquième : 20 %. Deux cinquièmes : 40 %.', '40 % = 2/5'],
    ['100 %', Z(4, 4), 'Toute la pizza est orange : 100 %.', '100 % = tout'], ['0,5', '50 %', '0,5 = 0,50 : 50 centièmes. 50 %.', '0,5 = 50 %'], ['0,3', '30 %', '0,3 = 0,30 : 30 centièmes. 30 %.', '0,3 = 30 %'], ['0,06', '6 %', '0,06 : 6 centièmes. 6 %.', '0,06 = 6 %'], ['50 %', P(50), 'La batterie est pleine à moitié : 50 %.', '50 % = 1/2'], ['25 %', Z(1, 4), 'Un quart de la pizza : 25 %.', '25 % = 1/4'], ['30 %', [3, 10], '3 colonnes sur 10 : 30 cases. 30 %.', '30 % = 3/10']],
  non = [['4 %', [1, 4], 'Un quart, c’est 25 %. 4 %, c’est 4 cases sur 100.', '4 % et 1/4', '1/4 = 25 %'], ['5 %', T(1, 5), 'Un cinquième, c’est 20 %. 5 %, c’est 5 cases sur 100.', '5 % et 1/5', '1/5 = 20 %'], ['0,5', '5 %', '0,5 = 0,50 : c’est 50 %. Et 5 %, c’est 0,05.', '0,5 et 5 %', '0,5 = 50 %'], ['10 %', C(1), 'Une seule case : 1 %. 10 %, c’est une colonne entière.', '10 % et 1 %', '10 % = 1/10'], ['2 %', [1, 2], 'La moitié, c’est 50 %. 2 %, c’est 2 cases sur 100.', '2 % et 1/2', '1/2 = 50 %'], ['20 %', [1, 20], '20 %, c’est 2 colonnes sur 10 : un cinquième. Pas un vingtième.', '20 % et 1/20', '20 % = 1/5'],
    ['75 %', [7, 5], '7 cinquièmes, c’est plus que 1 entier. 75 %, c’est 3 quarts.', '75 % et 7/5', '75 % = 3/4'], ['0,08', '80 %', '0,08 : 8 centièmes, 8 %. Et 80 %, c’est 0,80.', '0,08 et 80 %', '0,08 = 8 %'], ['25 %', P(75), 'La batterie est aux trois quarts : 75 %.', '25 % et 75 %', '25 % = 1/4'], ['75 %', Q(50), '2 blocs orange : 50 cases. C’est 50 %. 75 %, c’est 3 blocs.', '75 % et 50 %', '75 % = 3/4'], ['100 %', Z(3, 4), 'Il manque un quart. C’est 75 %.', '100 % et 3/4', '3/4 = 75 %'], ['40 %', T(1, 4), 'Un quart, c’est 25 %. Pas 40 %.', '40 % et 1/4', '1/4 = 25 %'], ['0,4', '4 %', '0,4 = 0,40 : c’est 40 %. Et 4 %, c’est 0,04.', '0,4 et 4 %', '0,4 = 40 %']];
  return [[oui, true], [non, false]].flatMap(([L, pareil]) => L.map(([g, x, dit, nom, vrai]) => ({g:d(g), d:Object.assign(d(x), {c12:dit}), pareil, nom, vrai:vrai || nom}))); };
lexAjoute('pourcent', 'pour cent', 'Pour cent', 'Ça veut dire : sur 100. Le signe est %. 50 %, c’est 50 parts sur 100.');
lexAjoute('cinquieme', 'cinquièmes?', 'Un cinquième', 'Tu coupes en 5 parts égales. Une part, c’est un cinquième. C’est 20 %.', ['b', 5, 1]);
lexAjoute('soldes', 'soldes', 'Les soldes', 'Des jours où les magasins baissent les prix. −50 % : on enlève la moitié du prix.');
