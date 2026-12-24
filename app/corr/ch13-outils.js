/* ───────── outils du chapitre 13 (préfixe c13_) ─────────
   Le fil : un tas de pièces qu'on distribue, puis des groupes qu'on prend, puis une bande coupée en parts pour les grands nombres.
   Bleu = en combien on partage. Orange = ce qu'on prend. */
const C13_CSS = `#scene.c13 .c13it{transition:transform .35s;pointer-events:none} #scene.c13 .c13b{fill:var(--carte);stroke:var(--trait2);stroke-width:2} #scene.c13 .c13g.pris .c13b{fill:#FFEBD8;stroke:var(--haut);stroke-width:3} #scene.c13.c13on .c13g{cursor:pointer}
#scene.c13 .c13bon circle{fill:var(--choco)} #scene.c13 .c13it.pris circle{fill:var(--pris);stroke:var(--haut)} #scene.c13 .c13dix circle{fill:var(--choco)} #scene.c13 .c13dix text{fill:#fff;font-family:var(--corps);font-weight:700;text-anchor:middle}
#scene.c13 .c13x{stroke:var(--encre);stroke-width:4;stroke-linecap:round} #scene.c13 .c13tag{fill:var(--haut)} #scene.c13 .c13tagt{font-family:var(--corps);font-weight:700;fill:#fff;text-anchor:middle} #scene.c13 .c13fl{fill:none;stroke:var(--doux);stroke-width:2.5;stroke-linecap:round}
#scene.c13 .c13plat{fill:#F3ECDD;stroke:var(--trait2);stroke-width:1.5} #scene.c13 .c13libre .part{cursor:pointer} #scene.c13 .numero{transition:transform .6s cubic-bezier(.3,.7,.3,1)} #scene.c13 .numero.on,#scene.c13 .c13it.pris .c13t{fill:var(--encre)}`;
const c13_seul = S => { if(!$('c13css')) document.head.append(h('style', {id:'c13css'}, C13_CSS)); S.svg.classList.add('c13', 'stable'); lie.moi = true; lie.sale(); };
const c13_vide = (S, y0, y1) => { S.vide(); c13_seul(S); if(y1) cadre(S, y0, y1); };
const c13_net = S => { $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('ans').className = ''; $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
const c13_e = x => String(x).replace('.', ',') + ' €';
const c13_l = (pas, n) => Array.from({length:n}, (_, i) => pas*(i + 1)).join(', ');
const c13_plus = (x, n) => Array(n).fill(x).join(' + ');
/* une phrase, puis on attend « Continuer » */
async function c13_dis(S, ask, note, label){ S.ask(ask, !!note); if(note) S.note(note); await S.suite(label); c13_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge ; la réponse donnée reste visible, avec sa raison */
async function c13_q(S, o){ let P = null; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); if(P) await P; c13_net(S); return r; }
/* un pari : rien n'est jugé, le geste répondra */
async function c13_pari(S, q, list){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { shuffle(list).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); lie.serre && lie.serre(); });
  S.bon = undefined; c13_net(S); return r; }

/* une chose qu'on compte : une pièce de 1 €, un bonbon, un paquet de 10 */
const c13_chose = t => { const e = t === 'euro' ? piece(0, 0, 100, 1) : t === 'demi' ? piece(0, 0, 50, 1.15) : s('g', {class:t === 'dix' || t === 'cinq' ? 'c13dix' : 'c13bon'}, s('circle', {r:17})); if(t === 'dix' || t === 'cinq') e.append(tx(0, 6, t === 'dix' ? '10' : '5', 'c13t', 17)); const w = s('g', {class:'c13it'}, e); w.va = (x, y, k) => { w.style.transform = `translate(${x}px,${y}px) scale(${k})`; return w; }; return w; };

/* le tas : N choses, en g groupes égaux. Les choses glissent vers leur groupe quand le nombre de groupes change.
   o.file : au départ, tout est sur une seule ligne (aucun paquet ne se voit).
   o.but [a, b] : le geste demandé. o.cpt : le compteur « nombre de groupes ». o.touche : on prend un groupe en le touchant. */
function c13_tas(S, o){ const N = o.N, cy = o.cy || 122, gB = s('g'), gI = s('g'), gL = s('g'), pris = new Set(), R = {labs:null, file:!!o.file}; let g = o.g || 1, libre = !!o.touche, c = null; S.svg.append(gB, gI, gL); if(o.touche) S.svg.classList.add('c13on');
  const I = Array.from({length:N}, () => { const e = c13_chose(o.type); gI.append(e); return e; });
  R.draw = () => { gB.textContent = ''; gL.textContent = ''; if(R.file){ I.forEach((e, q) => e.va(170 + (q - (N - 1)/2)*20.5, cy, .52)); return R; } const t = Math.floor(N/g), reste = N - t*g, cols = Math.max(1, Math.ceil(t/5)), rows = Math.max(1, Math.ceil(t/cols)), d = Math.min(35, (304 - (g - 1)*12)/(g*cols)), gw = Math.max(cols*d, Math.min(44, (304 - (g - 1)*12)/g)), x0 = 170 - (g*gw + (g - 1)*12)/2, y0 = cy - rows*d/2, k = d*.43/19;
    for(let j = 0; j < g; j++){ const gx = x0 + j*(gw + 12), G = s('g', {class:'c13g' + (pris.has(j) ? ' pris' : ''), role:o.touche ? 'button' : 'img', 'aria-label':`Groupe ${j + 1}`}, s('rect', {x:gx - 4, y:y0 - 5, width:gw + 8, height:rows*d + 10, rx:9, class:'c13b'}));
      if(o.touche) G.addEventListener('click', () => { if(!libre) return; pris.has(j) ? pris.delete(j) : pris.add(j); R.draw(); }); gB.append(G);
      const lab = R.labs && R.labs(j); if(lab) gL.append(tx(gx + gw/2, y0 + rows*d + 26, lab, 'etiq', 17));
      for(let q = 0; q < t; q++) I[j*t + q].va(gx + (gw - cols*d)/2 + (q % cols)*d + d/2, y0 + Math.floor(q/cols)*d + d/2, k).classList.toggle('pris', pris.has(j)); }
    for(let q = 0; q < reste; q++){ I[t*g + q].va(150 + q*26, y0 + rows*d + 28, .6).classList.remove('pris'); } if(reste) gL.append(tx(134, y0 + rows*d + 34, 'reste', 'etiq dr', 16)); return R; };
  Object.assign(R, {large(){ I.forEach((e, q) => e.va(170 + (q - (N - 1)/2)*44, cy, 1)); }, g:() => g, k:() => pris.size, t:() => N/g, juste:() => N % g === 0,
    pose(G, K){ R.file = false; if(c) c.set(G); else g = G; pris.clear(); for(let j = 0; j < K; j++) pris.add(j); R.draw(); },
    ok:() => N % g === 0 && pris.size*o.but[1] === o.but[0]*g, gagne(){ R.pose(o.but[1], o.but[0]); }, rate(){ R.pose(o.but[1], o.but[0] > 1 ? o.but[0] - 1 : 2); }, hasard(){ const G = 1 + Math.floor(Math.random()*8); R.pose(G, Math.floor(Math.random()*(G + 1))); }, fige(){ libre = false; S.svg.classList.remove('c13on'); if(c) c.bloque(true); }});
  R.draw(); if(o.cpt) c = S.compteur({min:1, max:Math.min(10, N), val:1, mot:'nombre de groupes', on:v => { g = v; pris.clear(); R.draw(); }});
  S.at = o.but ? R : null; return R; }
/* les mêmes choses en rangées de 10, sans groupes : le dessin ne souffle pas la réponse */
const c13_rang = (S, N, type) => { for(let q = 0; q < N; q++) S.svg.append(c13_chose(type).va(170 + (q % 10 - (Math.min(10, N) - 1)/2)*30.5, 60 + Math.floor(q/10)*36, .76)); };
/* le geste « fais des groupes, prends-en ». Les groupes plus petits (2 sur 6 pour 1 sur 3) marchent : on les recolle sous ses yeux. */
async function c13_groupes(S, o){ const [a, b] = o.but, R = c13_tas(S, Object.assign({cpt:true, touche:true}, o));
  await essaie(S, R, {but:o.dit, nomme:() => !R.juste() ? `${plu(R.g(), 'groupe')} : il y a un reste. Les groupes doivent être égaux.` : R.g() === 1 ? 'Il n’y a qu’un seul groupe. Touche + pour en faire d’autres.' : R.k() === 0 ? `Tu as fait ${R.g()} groupes. Maintenant, touche un groupe pour le prendre.` : `Là, tu prends ${fr(R.k(), R.g())}. Je veux ${frp(a, b, '.')}`,
    indice:`En bas, ${b} : fais ${b} groupes égaux. En haut, ${a} : prends ${plu(a, 'groupe')}.`, montre:`${b} groupes égaux. ${a > 1 ? a + ' groupes sont pris' : '1 groupe est pris'}.`});
  c13_net(S);
  if(R.g() !== b){ const G = R.g(), K = R.k(); S.ask(`Tu as pris ${K} groupes sur ${G}. C’est pareil que ${a} sur ${b}. On recolle les groupes ?`); await S.bouton('Recoller'); R.pose(b, a); await S.wait(450); await c13_dis(S, `${fr(K, G)} et ${frp(a, b, ',')} c’est la même quantité.`, `${K} petits groupes sur ${G}, ou ${plu(a, 'grand groupe').replace('grand groupes', 'grands groupes')} sur ${b}.`); }
  return R; }

/* distribuer : à chaque tour, une pièce dans chaque paquet. Pas de division à savoir : on donne jusqu'à la fin. */
function c13_paquets(S, o){ const {N, b} = o, val = o.val || 1, H = o.h || 96, w = 58, pas = b > 1 ? Math.min(78, 244/(b - 1)) : 0, X = j => 170 + (j - (b - 1)/2)*pas, I = [], G = [], L = [], gL = s('g'), n = Array(b).fill(0); let i = 0;
  for(let j = 0; j < b; j++){ const e = s('g', {class:'c13g'}, s('rect', {x:X(j) - w/2, y:92, width:w, height:H, rx:10, class:'c13b'})); G.push(e); S.svg.append(e); L.push(tx(X(j), 116 + H, '', 'etiq', 18)); gL.append(L[j]); }
  S.svg.append(gL); for(let q = 0; q < N; q++){ const e = c13_chose(o.type || 'euro').va(170 + (q % 10 - (Math.min(10, N) - 1)/2)*30, 22 + Math.floor(q/10)*32, .72); I.push(e); S.svg.append(e); }
  const P = {G, I, L, X, n, reste:() => N - i, async tour(){ for(let j = 0; j < b; j++){ await S.wait(150); I[i++].va(X(j) + (n[j] % 2 ? 13 : -13), 108 + Math.floor(n[j]/2)*28, .66); n[j]++; L[j].textContent = c13_e(n[j]*val); } },
    prend(k){ G.forEach((e, j) => e.classList.toggle('pris', j < k)); const t = Math.max(...n); I.slice(0, i).forEach((e, q) => e.classList.toggle('pris', q % b < k)); return t; }}; return P; }
async function c13_distribue(S, P, b, consigne){ let t = 0; while(P.reste() >= b){ S.ask(t ? `${plu(t, 'tour')} : ${c13_e(t)} dans chaque paquet. Il reste ${plu(P.reste(), 'pièce')}. Encore un tour.` : consigne); await S.bouton('Donner 1 € à chaque paquet'); await P.tour(); t++; } return t; }

/* 60 en 4 : 6 paquets de 10 ne se partagent pas en 4. On en donne un à chaque part, puis on change ceux qui restent en 5 et 5. */
async function c13_change(S){ c13_vide(S, 0, 172); const P = c13_paquets(S, {N:6, b:4, type:'dix', val:10, h:36});
  S.ask('60 €, c’est 6 paquets de 10. Partage-les entre les 4 parts.'); await S.bouton('Donner 10 € à chaque part'); await P.tour(); c13_net(S);
  await c13_q(S, {q:'Il reste 2 paquets de 10, pour 4 parts. Que faire ?', opts:[{h:'Changer chaque 10 en 5 et 5', v:'b'}, {h:'Les laisser de côté', v:'x1'}, {h:'Les donner à 2 parts', v:'x2'}],
    anime:async () => { P.I.slice(4).forEach(e => e.remove()); const Q = [0, 1, 2, 3].map(j => { const e = c13_chose('cinq').va(110 + 40*j, 34, .8); S.svg.append(e); return e; }); await S.wait(450); for(let j = 0; j < 4; j++){ Q[j].va(P.X(j) + 13, 108, .66); P.L[j].textContent = '10 + 5'; await S.wait(250); } },
    oui:'2 paquets de 10, c’est 4 fois 5 : 5 de plus pour chaque part.', non:r => (r === 'x1' ? 'On partage tout le prix.' : 'Les 4 parts doivent être égales.') + ' 2 paquets de 10, c’est 4 fois 5 : 5 de plus pour chaque part.'}); }

/* une bande : un prix, des minutes, des grammes. Entière au départ. Coupée en n parts, chaque part avec sa valeur.
   D.cumul : le compte sous les parts prises. */
function c13_bande(S, o){ const g = s('g'), x = o.x === undefined ? 20 : o.x, w = o.w || 300, H = o.h || 66, u = o.u || ' €', D = {g, n:1, val:null, pris:o.pris || 0, haut:o.haut || '', bas:'', cumul:0, u, o, clic:null}; S.svg.append(g);
  D.draw = () => { g.textContent = ''; const F = barre({x, y:o.y, w, h:H, n:D.n}); D.F = F; g.append(F.g); g.classList.toggle('c13libre', !!D.clic);
    F.parts.forEach((q, i) => { prendre(q, i < D.pris); q.addEventListener('click', () => D.clic && D.clic(i)); if(D.val){ const z = t => Math.min(20, (q.w - 14)/(t.length*.6)), long = D.val + u, t = z(long) >= 17.5 ? long : String(D.val), l = tx(q.cx, q.cy + 6, t, 'numero' + (i < D.pris ? ' on' : ''), Math.max(12, z(t))); l.style.pointerEvents = 'none'; g.append(l); }
      if(i < D.cumul) g.append(tx(q.cx, o.y + H + 20, D.val*(i + 1), 'etiq', D.n > 6 ? 13 : 17)); });
    if(D.haut) g.append(s('path', {d:`M${x + 2},${o.y - 6} v-7 H${x + w - 2} v7`, class:'pacc'}), tx(x, o.y - 20, D.haut, 'etiq g', 17));
    if(D.bas) g.append(tx(170, o.y + H + (D.cumul ? 46 : 32), D.bas, 'etiq', 17)); return D; };
  return D.draw(); }
/* geste 1 : en combien couper ? C'est lui qui choisit. */
async function c13_coupe(S, D, b, but, rappel){ const c = S.compteur({min:1, max:10, val:1, mot:'nombre de parts', on:n => { D.n = n; D.draw(); }});
  const A = {ok:() => c.val === b, gagne(){ c.set(b); }, rate(){ c.set(b === 2 ? 4 : b === 4 ? 2 : b - 1); }, hasard(){ c.set(1 + Math.floor(Math.random()*10)); }, fige(){ c.bloque(true); }}; S.at = A;
  await essaie(S, A, {but, nomme:() => c.val === 1 ? 'La bande n’est pas encore coupée. Touche +.' : `Là, tu as coupé en ${c.val}. ${rappel}`, indice:`${rappel} Mets le compteur sur ${b}.`, montre:`Coupé en ${b} parts égales.`}); c13_net(S); }
/* un compteur qui avance de « pas » en « pas » */
function c13_cpt(S, o){ let val = o.val, bloc = false; const moins = h('button', {class:'rond', id:'moins', 'aria-label':'Moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'Plus : ' + o.mot}, '+'), out = h('output', {id:'nparts'});
  $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, o.mot)), plus));
  const maj = () => { out.textContent = val + o.u; moins.disabled = bloc || val <= 0; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(0, Math.min(o.max, x)); maj(); o.on(val); };
  moins.onclick = () => set(val - o.pas); plus.onclick = () => set(val + o.pas); maj(); o.on(val); return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; }
/* geste 2 : combien dans une part ? Il essaie un nombre, le total s'écrit : 40 + 40 + 40 = 120. Pas de division de tête. */
async function c13_vaut(S, D, N, pas, but){ const b = D.n, r = N/b, u = D.u, tot = x => b <= 5 ? `${c13_plus(x, b)} = ${b*x}${u}` : `${b} parts de ${x}${u} : ${b*x}${u}`;
  const c = c13_cpt(S, {pas, max:r + 3*pas, val:0, u, mot:'dans chaque part', on:x => { D.val = x; D.cumul = b > 5 && x ? b : 0; D.bas = x ? tot(x) : 'Combien dans chaque part ?'; D.draw(); }});
  const A = {ok:() => c.val === r, gagne(){ c.set(r); }, rate(){ c.set(r + pas); }, hasard(){ c.set(pas*Math.floor(Math.random()*4)); }, fige(){ c.bloque(true); }}; S.at = A;
  await essaie(S, A, {but, nomme:() => c.val ? `${b} parts de ${c.val}${u}, ça fait ${b*c.val}${u}. Il faut ${N}${u}. ${b*c.val < N ? 'Mets plus' : 'Mets moins'} dans chaque part.` : `Les parts sont vides. Touche +. En tout, il faut ${N}${u}.`,
    indice:`Lis le total sous la bande. Change le nombre jusqu’à ${N}${u}.`, montre:`${tot(r)}. C’est le bon total.`}); c13_net(S); D.bas = tot(r); D.draw(); }
/* geste 3 : il prend le nombre de parts que dit le haut */
async function c13_prend(S, D, a, but){ const b = D.n; let libre = true; D.bas = ''; D.cumul = 0; D.pris = 0; D.clic = i => { if(!libre) return; D.pris = i < D.pris ? i : i + 1; D.draw(); }; D.draw();
  const A = {ok:() => D.pris === a, gagne(){ D.pris = a; D.draw(); }, rate(){ D.pris = a > 1 ? a - 1 : a + 1; D.draw(); }, hasard(){ D.pris = Math.floor(Math.random()*(b + 1)); D.draw(); }, fige(){ libre = false; D.clic = null; D.draw(); }}; S.at = A;
  await essaie(S, A, {but, nomme:() => D.pris ? `Là, tu prends ${fr(D.pris, b)}. Je veux ${frp(a, b, '.')}` : 'Aucune part n’est prise. Touche une part.', indice:`En haut, ${a} : prends ${plu(a, 'part')}.`, montre:`${plu(a, 'part')} sur ${b}.`}); c13_net(S); }
const c13_compte = async (S, D, a) => { D.pris = a; D.bas = ''; for(let i = 1; i <= a; i++){ D.cumul = i; D.draw(); await S.wait(380); } };
const c13_tag = (S, x, y, t) => { const l = s('text', {x, y:y + 2, 'font-size':22, class:'c13tagt'}), g = s('g', null, s('rect', {x:x - 48, y:y - 24, width:96, height:36, rx:8, class:'c13tag'}), l); l.textContent = t; S.svg.append(g); return g; };
/* la part enlevée descend, elle est barrée ; « tu paies » est écrit sous les autres, comptées une par une */
async function c13_enleve(S, D, N, pc){ const b = D.n, r = N/b, y = D.o.y, H = D.o.h || 66; D.pris = 1; D.bas = ''; D.cumul = 0; D.draw(); const q = D.F.parts[0], lab = D.g.querySelector('.numero'), p1 = D.F.parts[1], z = D.F.parts[b - 1];
  for(let i = 1; i <= 5; i++){ await S.wait(90); bouge(q, 0, 19*i); if(lab) lab.style.transform = `translate(0px,${19*i}px)`; }
  D.g.append(s('line', {x1:q.x0 + 8, y1:y + 95 + H - 8, x2:q.x0 + q.w - 8, y2:y + 103, class:'c13x'}), tx(q.x0 + q.w + 8, y + 95 + H/2 + 6, `−${pc} % : en moins ${r} €`, 'etiq g', 17));
  D.g.querySelectorAll('.pacc').forEach(e => e.remove()); [...D.g.querySelectorAll('.etiq')].filter(e => e.textContent === D.haut).forEach(e => e.remove());
  for(let i = 1; i < b; i++){ await S.wait(260); D.g.append(tx(D.F.parts[i].cx, y + H + 20, r*i, 'etiq', 16)); }
  D.g.append(s('path', {d:`M${p1.x0 + 2},${y - 6} v-7 H${z.x0 + z.w - 2} v7`, class:'pacc'}), tx((p1.x0 + z.x0 + z.w)/2, y - 20, `tu paies : ${N - r} €`, 'etiq', 18)); }

/* le pourboire s'ajoute : la bande du repas reste entière (10 parts), une 11e part orange se pose au bout */
async function c13_enPlus(S, D, N){ const r = N/10; D.g.remove(); const E = c13_bande(S, {y:D.o.y, w:266, haut:D.haut}); Object.assign(E, {n:10, val:r, cumul:10}).draw(); await S.wait(450);
  const X = c13_bande(S, {x:292, y:D.o.y, w:28}); Object.assign(X, {n:1, val:r, pris:1}).draw(); S.svg.append(tx(306, D.o.y + 86, N + r, 'etiq fh', 13), tx(320, D.o.y - 20, '+ pourboire', 'etiq g dr fh', 16), tx(170, D.o.y + 112, `${N} + ${r} = ${N + r} €`, 'etiq', 17)); }

/* le pont : la bande juste au-dessus de la droite (même début, même fin). L'élève glisse la flèche. */
async function c13_pontTour(S, T, t){ const {a, b, N} = T, r = N/b, bon = a*r, u = 280/N; c13_vide(S, 0, 236); S.vif(t ? 'Refais-le ici · un deuxième, avec d’autres nombres' : 'Refais-le ici');
  /* le premier est montré ; au suivant, la bande est entière : il coupe, il prend, il partage, puis il place */
  const F = c13_bande(S, {x:30, y:46, w:280, h:52, haut:'En tout : ' + c13_e(N)});
  if(T.vu) Object.assign(F, {n:b, pris:a, val:r}).draw(); else { cadre(S, 4, 150); await c13_coupe(S, F, b, `${fr(a, b)} de ${N} €. En combien de parts tu coupes la bande ?`, `En bas, ${b} : on partage en ${b}.`); await c13_prend(S, F, a, `Prends ${fr(a, b)} de la bande : touche les parts.`); for(const ph of T.phrases) await c13_q(S, ph); cadre(S, 0, 236); }
  const A = ligne(S, {max:1, n:N, but:bon, etiq:i => i === 0 || i === N ? c13_e(i) : '', lire:i => c13_e(i)}); S.at = A; S.at.rate = () => A.pose(r); $('vif').className = 'gros'; let aide = null;
  const parts = () => { if(aide) return; aide = s('g'); for(let i = 1; i < b; i++) aide.append(s('line', {x1:30 + 280*i/b, y1:100, x2:30 + 280*i/b, y2:172, class:'mi'}), tx(30 + 280*i/b, 194, r*i, 'etiq', 15)); S.svg.insertBefore(aide, S.svg.lastChild); };
  await essaie(S, A, {but:`${fr(a, b)} de ${N} €, c’est combien ? Touche la droite, ou glisse la flèche.`, nomme:() => { const i = A.i(); parts(); return i === r ? `${r} €, c’est un seul ${PART[b]}. Il en faut ${a}.` : i === 0 ? 'La flèche est encore à 0. Touche la droite.' : i === N ? `${N} €, c’est tout. Prends seulement ${a} parts sur ${b}.` : `Là, tu es à ${i} €. ${i < bon ? 'C’est trop peu' : 'C’est trop'}. La flèche doit être sous le bout de l’orange.`; },
    indice:() => { parts(); return `Une part : ${r} €. Compte ${a} parts : ${c13_l(r, a)}.`; }, montre:`${c13_l(r, a)} : la flèche est à ${bon} €.`});
  c13_net(S); parts(); if(T.vu) for(const ph of T.phrases) await c13_q(S, ph);
  await c13_dis(S, `${fr(a, b)} de ${N} € : ${bon} €.`, `On partage par le bas : ${N} en ${b}, ça fait ${r}. Puis on prend le haut : ${c13_l(r, a)}.`); }
const c13_pont = L => Object.assign(async S => { for(let t = 0; t < L.length; t++) await c13_pontTour(S, L[t], t); }, {id:'pont', pont:L});
/* le Coup d'œil : le calcul, un résultat, la raison avec le calcul */
const c13_oeil = () => { const L = [[[1, 2], 10, 5, 2, '10 en 2 : 5.'], [[3, 4], 20, 15, 5, '20 en 4 : 5. Trois parts : 5, 10, 15.'], [[1, 4], 12, 3, 4, '12 en 4 : 3.'], [[2, 3], 9, 6, 3, '9 en 3 : 3. Deux parts : 3, 6.'], [[2, 5], 20, 8, 4, '20 en 5 : 4. Deux parts : 4, 8.'], [[1, 10], 50, 5, 10, '50 en 10 : 5.'], [[3, 4], 8, 6, 2, '8 en 4 : 2. Trois parts : 2, 4, 6.'], [[1, 3], 15, 5, 12, '15 en 3 : 5.'], [[1, 5], 20, 4, 15, '20 en 5 : 4.'], [[3, 5], 10, 6, 2, '10 en 5 : 2. Trois parts : 2, 4, 6.'], [[1, 4], 80, 20, 40, '8 en 4 : 2. Donc 80 en 4 : 20.'], [[2, 3], 90, 60, 30, '9 en 3 : 3. Donc 90 en 3 : 30. Deux parts : 30, 60.']];
  const f0 = oeil({q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Prends ton temps : partage, puis compte les parts.',
    paires:L.flatMap(([[a, b], N, bon, faux, pq]) => [bon, faux].map((x, i) => ({g:{type:'ecrit', txt:[[a, b], 'de ' + N], a:0, b:1}, d:{type:'ecrit', txt:String(x), a:0, b:1, pq:`${pq} ${fr(a, b)} de ${N}, c’est ${bon}.`}, pareil:!i, nom:`${a}/${b} de ${N} = ${bon}`})))});
  return Object.assign(async S => { const n0 = S.note; S.note = (t, ...r) => { t = String(t); return n0.call(S, t.startsWith('Pour réussir') ? 'Un doute ? Revois la page des 12 bonbons. ' + t : t, ...r); }; try { return await f0(S); } finally { S.note = n0; } }, {id:'oeil', oeil:f0.oeil}); };
lexAjoute('pourboire', 'pourboires?', 'Un pourboire', 'Un peu d’argent en plus, laissé au serveur pour dire merci. On n’est pas obligé.');
