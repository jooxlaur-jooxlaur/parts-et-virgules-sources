/* ───────── outils du chapitre 7 (préfixe c07_) ─────────
   Trois sortes de poids seulement : 100 g, 10 g, 1 g. Le chiffre du nombre à virgule compte les poids de chaque sorte.
   Les couleurs sont celles du tableau : dixièmes orange (100 g), centièmes violet (10 g), millièmes vert (1 g). */
const POIDS = [100, 10, 1];
const mx = x => `<span class="lm">${x}</span>`;                                        // chiffre des millièmes (vert)
const kgc = g => String(g/1000).replace('.', ',');                                     // 300 g → « 0,3 »
const kg3 = g => (g/1000).toFixed(3).replace('.', ',');                                // 300 g → « 0,300 »
const chif = g => { const t = String(g % 1000).padStart(3, '0'); return [Math.floor(g/1000), +t[0], +t[1], +t[2]]; };
const kgCoul = g => { const [u, d, c, m] = chif(g); return `${u},${dx(d)}${cx(c)}${mx(m)}`; };
const gram = x => x + ' g';
const pGr = (k, t, d, x) => p(k, t, 101, 999, d, Object.assign({gros:100, aff:y => kg3(y) + ' kg'}, x || {}));      // un poids en grammes, affiché en kilos
const lignesKg = g => { const [U, D, C, M] = chif(g); return [[U ? `${plu(U, 'kilo')} : ${1000*U} g` : '0 kilo'], [`${plu(D, 'dixième')} : ${100*D} g`, 'lh'], [`${plu(C, 'centième')} : ${10*C} g`, 'lc'], [`${plu(M, 'millième')} : ${M} g`, 'lm']]; };
const c07_fr = a => `<span class="fr" data-dit="${plu(a, 'millième')}"><span class="n">${a}</span><span class="d">1000</span></span>`;      // une fraction sur 1000, dite « 125 millièmes »
const C07_RANG = ['1re', '2e', '3e'], C07_RANGM = ['1er', '2e', '3e'], C07_NOMS = ['dixième', 'centième', 'millième'];
if(!document.getElementById('c07css')) document.head.append(h('style', {id:'c07css'}, `
.c07p rect{stroke-width:2.2}
.c07p.k1000 rect{fill:#D5D9E2;stroke:#1E2230}
.c07p.k100 rect{fill:#F7B27E;stroke:#C94A0A}
.c07p.k10 rect{fill:#CBBDF6;stroke:#6A44DB}
.c07p.k1 rect{fill:#BFE3DD;stroke:#0F766E}
.c07p text{font-family:var(--corps);font-weight:700;fill:var(--encre);text-anchor:middle;pointer-events:none}
.c07libre .c07p{cursor:pointer}
.pb.c07b{border-radius:12px;min-width:66px}
.pb.c07b.k1000{background:#D5D9E2;border-color:#1E2230}
.pb.c07b.k100{background:#F7B27E;border-color:#C94A0A}
.pb.c07b.k10{background:#CBBDF6;border-color:#6A44DB}
.pb.c07b.k1{background:#BFE3DD;border-color:#0F766E}
.pb.c07b.eau{background:#DCEBF3;border-color:#1769BF;min-width:84px}
.pb.c07b:disabled{opacity:.35}
.etiq.c07h{fill:var(--haut)}.etiq.c07c{fill:var(--cent)}.etiq.c07m{fill:var(--mil)}
.c07m .c07c{fill:var(--choco)}
.c07m.z .c07c{fill:var(--prisdoux);stroke:var(--haut);stroke-width:1.5}
.c07m.pris .c07c{fill:var(--pris);stroke:var(--haut);stroke-width:2}
.c07m.part{cursor:pointer}
.c07z{fill:var(--pris);stroke:var(--haut);stroke-width:2;opacity:.9}
.c07n{font-family:var(--corps);font-weight:700;text-anchor:middle;pointer-events:none;fill:#fff}
.c07n.e{fill:var(--encre)}
.c07pl .fond{fill:var(--carte);stroke:var(--encre);stroke-width:2}
.c07pl .trame line{stroke:#BDB5A3;stroke-width:.7}
.c07pl.part{cursor:pointer}
.c07pl.pris .fond{fill:var(--prisdoux);stroke:var(--haut)}
.c07pl.pris .trame line{stroke:#D9793A}
.c07col .fond{fill:var(--carte);stroke:#BDB5A3;stroke-width:1}
.c07col .trame line{stroke:#BDB5A3;stroke-width:.8}
.c07col.part{cursor:pointer}
.c07col.pris .fond{fill:var(--prisdoux);stroke:var(--haut)}
.c07col.cent .fond{fill:var(--centdoux);stroke:var(--cent)}
.c07mil{fill:#BFE3DD;stroke:var(--mil);stroke-width:1.5}
.c07cel rect{fill:var(--carte);stroke:var(--encre);stroke-width:2}
.c07cel text{font-family:var(--corps);font-weight:700;text-anchor:middle;font-variant-numeric:tabular-nums;pointer-events:none}
.c07cel.vide rect{stroke-dasharray:5 4;stroke:var(--accent);fill:var(--accentdoux)}
.c07cel.vide{cursor:pointer}
.c07cel.pose text{fill:var(--doux)}
.c07zone{fill:transparent;stroke:none;cursor:pointer}
.c07zone.bonne{stroke:var(--accent);stroke-width:4;pointer-events:none}
.c07sirop{fill:#F0C36A}
.c07eau{fill:#9CC9E8}
.c07bord{fill:none;stroke:var(--encre);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.c07cui{fill:none;stroke:var(--encre);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.c07bt{cursor:pointer}
.c07bt rect{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}
.c07bt text{font-family:var(--corps);font-weight:600;fill:var(--accent);text-anchor:middle;pointer-events:none}
.c07fige .c07bt{display:none}
.c07v .bord{fill:none;stroke:var(--encre);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.c07v .eau{fill:#9CC9E8}
.c07v .gr{stroke:var(--encre);stroke-width:2;stroke-linecap:round}
.c07v .pg{stroke:var(--doux);stroke-width:1.2;stroke-linecap:round}
.c07obj .blanc{fill:#fff;stroke:var(--encre);stroke-width:2.5;stroke-linejoin:round}
.c07obj .bleu{fill:var(--accentdoux);stroke:var(--accent);stroke-width:1.5}
.c07obj .c07fil{fill:none;stroke:var(--doux);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.c07obj .choc{fill:var(--choco);stroke:#5E3920;stroke-width:1.5}
.c07obj .raie{stroke:#5E3920;stroke-width:1}
.c07obj .alu{fill:#D5D9E2;stroke:var(--encre);stroke-width:2.5}
.c07obj .robe{fill:var(--prisdoux);stroke:var(--encre);stroke-width:2.5}
.c07bande{fill:var(--prisdoux);stroke:var(--haut);stroke-width:2;opacity:.75}
.c07bande.part{cursor:pointer}
.c07acc{fill:none;stroke:var(--doux);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
`));

/* ce que le dessin « publie » pour le tableau ouvert sous le dessin : toujours le nombre dont parle la page */
const c07_pub = (S, q) => { let g = S.svg.querySelector('.c07q'); if(!g){ g = s('g', {class:'pubq c07q'}); S.svg.append(g); } g.__q = typeof q === 'function' ? q : () => q; lie.sale(); };
const c07_sansVues = () => { lie.moi = true; lie.sale(); };                             // le tableau se tait (il donnerait la réponse, ou il n'a rien à dire)
const c07_vues = (S, q) => { lie.moi = false; c07_pub(S, q); };
/* une phrase de plus, qui attend un bouton */
async function c07_dis(S, html, label, ask){ if(ask) S.ask(ask, true); S.note(html, false, true); await S.suite(label); $('note').textContent = ''; $('note').className = ''; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; }
/* une question au milieu d'une page ; après elle, le dessin reprend sa taille (le moteur le garde petit sinon) */
/* o.anime : un dessin qui bouge pendant que la phrase s'affiche (on n'attend pas la fin du mouvement pour lire ; la page, elle, attend avant de continuer) */
async function c07_q(S, o){ let P = null; const r = await quest(S, o.anime ? Object.assign({}, o, {apres:() => { P = Promise.resolve(o.anime()).catch(() => {}); }}) : o); if(P) await P; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; return r; }
const c07_som = t => `<span class="colle">${t}</span>`;                                // une somme reste sur une seule ligne
const c07_quoi = S => S.svg.append(tx(170, 150, '?', 'etiq doux', 90));

/* un poids */
const C07_T = {1000:{w:46, h:42, t:'1 kg', z:13}, 100:{w:36, h:32, t:'100 g', z:11}, 10:{w:31, h:26, t:'10 g', z:10.5}, 1:{w:25, h:20, t:'1 g', z:10}};
function c07_poids(x, y, g, k){ k = k || 1; const T = C07_T[g], w = T.w*k, hh = T.h*k;
  const G = s('g', {class:'c07p k' + g, transform:`translate(${x},${y})`}, s('rect', {x:-w*.16, y:-hh - 5*k, width:w*.32, height:8*k, rx:2.5}), s('rect', {x:-w/2, y:-hh, width:w, height:hh, rx:5}));
  if(k >= .6){ const t = tx(0, -hh/2 + T.z*k*.36, T.t, '', T.z*k); t.removeAttribute('class'); G.append(t); } return G; }
/* une rangée de poids, avec sa phrase dessous */
function c07_rangP(S, list, y, mot, cls){ const G = s('g'); if(list.length){ const W = list.reduce((t, g) => t + C07_T[g].w + 5, 0), k = Math.min(1.3, 300/W); let x = 170 - W*k/2; list.forEach(g => { const w = (C07_T[g].w + 5)*k; G.append(c07_poids(x + w/2, y, g, k)); x += w; }); }
  if(mot) G.append(tx(170, y + 20, mot, 'etiq' + (cls ? ' ' + cls : ''), 15)); S.svg.append(G); return G; }
/* les poids rangés sur un plateau, par sorte : à gauche les 100 g, au milieu les 10 g, à droite les 1 g (comme les colonnes du tableau) */
function c07_tas(zone, TY, n, PY, k, clic){ const serre = TY.length > 3 ? 6 : 10, cols = g => g === 1000 ? 1 : 3, larg = g => cols(g)*(C07_T[g].w*k + 4), tot = TY.reduce((t, g) => t + larg(g), 0) + serre*(TY.length - 1); let x = 170 - tot/2; zone.textContent = '';
  TY.forEach(g => { const T = C07_T[g], w = T.w*k + 4, hh = T.h*k + 9*k; for(let i = 0; i < n[g]; i++){ const P = c07_poids(x + w*(i % cols(g) + .5), PY - 1 - Math.floor(i/cols(g))*hh, g, k); if(clic) P.addEventListener('click', () => clic(g)); zone.append(P); } x += larg(g) + serre; }); }
/* la balance : on pose des poids (en grammes). L'écran (en kilos) reste éteint : il s'allume quand on valide. Toucher un poids posé l'enlève. */
function c07_balance(S, o){ const TY = o.poids || POIDS, k = TY.length > 3 ? .8 : 1, PY = 222, zone = s('g', {class:'pubq'}), ecran = tx(170, PY + 46, '', 'ecranB', 25), n = {}; TY.forEach(g => n[g] = 0); let libre = true, vu = !!o.lire;
  const total = () => TY.reduce((t, g) => t + g*n[g], 0), B = {}; zone.__q = () => ({a:total(), b:1000, u:'kg', secret:!vu});
  cadre(S, o.haut || (TY.length > 3 ? 44 : 92), PY + 70); S.svg.append(s('g', {class:'balance'}, s('rect', {x:10, y:PY, width:320, height:8, rx:4, class:'plat'}), s('path', {d:`M58,${PY + 8} L282,${PY + 8} L298,${PY + 64} L42,${PY + 64}Z`, class:'socle'}), s('rect', {x:88, y:PY + 18, width:164, height:38, rx:8, class:'cadran'})), zone, ecran); S.svg.classList.add('stable');
  const ts = (t, c) => { const e = s('tspan', {class:c}); e.textContent = t; return e; };
  const maj = () => { c07_tas(zone, TY, n, PY, k, o.fixe ? null : g => { if(libre && n[g] > 0){ n[g]--; change(); } });
    ecran.textContent = ''; if(vu){ const [u, d, c, m] = chif(total()); ecran.append(u + ',', ts(d, 'fh'), ts(c, 'fc'), ts(m, 'fm'), ' kg'); } else ecran.textContent = '? kg';
    TY.forEach(g => { if(B[g]) B[g].disabled = !libre || n[g] >= 9; }); S.svg.classList.toggle('c07libre', libre && !o.fixe); lie.sale(); };
  const change = () => { if(!o.lire) vu = false; maj(); };
  if(!o.fixe){ const box = h('div', {class:'bourse'});
    TY.forEach(g => { const b = h('button', {class:'pb c07b k' + g, 'aria-label':'Ajouter un poids de ' + (g === 1000 ? '1 kilo' : plu(g, 'gramme'))}, C07_T[g].t); b.onclick = () => { if(libre && n[g] < 9){ n[g]++; change(); } }; B[g] = b; box.append(b); });
    const vid = h('button', {class:'pb vider'}, 'Vider'); vid.onclick = () => { if(libre){ TY.forEach(g => n[g] = 0); change(); } }; box.append(vid); $('outils').append(box); }
  const pose = g => { TY.forEach(t => { n[t] = Math.min(9, Math.floor(g/t)); g -= n[t]*t; }); change(); };
  const A = {total, n:g => n[g] || 0, a:g => TY.includes(g), pose, ok:() => total() === o.but, gagne(){ pose(o.but); vu = true; maj(); }, rate(){ pose(o.but < 100 ? o.but*10 : o.but > 1000 ? o.but - 1000 : o.but + 10); }, hasard(){ pose(5*Math.floor(Math.random()*80)); }, allume(){ vu = true; maj(); }, fige(){ libre = false; vu = true; maj(); }};
  if(o.pre) pose(o.pre); else maj(); S.at = A; return A; }
/* après un essai raté : l'écran s'allume, on dit ce qu'il affiche, et de combien on est loin. Les deux pièges ont leur phrase. */
function c07_ecart(A, but){ A.allume(); const t = A.total(), ch = chif(but).slice(1), i = ch.findIndex(x => x > 0), dit = `L’écran affiche ${kg3(t)} kg : ${plu(t, 'gramme')}.`;
  if(!t) return 'La balance est vide. Pose des poids.';
  if(i >= 0 && but < 1000 && (t*10 === but || t*100 === but || t === but*10 || t === but*100)) return `${dit} Les bons chiffres, mais pas les bons poids. Dans ${kgc(but)}, le ${ch[i]} est à la ${C07_RANG[i]} place après la virgule : des ${C07_NOMS[i]}s, des poids de ${POIDS[i]} g.`;
  return t > but ? `${dit} Il y a ${t - but} g de trop.` : `${dit} Il manque ${but - t} g.`; }
/* l'indice suit les chiffres un par un : le premier chiffre qui n'a pas le bon nombre de poids */
function c07_indice(A, but){ A.allume(); const ch = chif(but), N = [1000, 100, 10, 1];
  for(let i = 0; i < 4; i++){ if(!A.a(N[i]) || A.n(N[i]) === ch[i]) continue; const deb = i > (A.a(1000) ? 0 : 1) ? 'Le début est bon. ' : '';
    if(i === 0) return `Le chiffre avant la virgule est ${ch[0]} : ${plu(ch[0], 'kilo')} ${ch[0] > 1 ? 'entiers' : 'entier'}. Combien de poids de 1 kg ?`;
    return deb + `Le ${C07_RANGM[i - 1]} chiffre après la virgule : ${ch[i]}. ` + (ch[i] ? `Il compte les poids de ${N[i]} g. Combien en faut-il ?` : `Donc aucun poids de ${N[i]} g.`); }
  return ''; }
const c07_recette = (but, TY) => (TY || POIDS).map(g => [Math.floor(but % (g === 1000 ? 10000 : g*10)/g), g]).filter(x => x[0]).map(([q, g]) => `${q} poids de ${C07_T[g].t}`).join(', ') + '.';
/* peser, d'un bout à l'autre : la consigne, les aides, le « Montre-moi » */
const c07_pese = (S, A, but, phrase, o) => essaie(S, A, Object.assign({but:phrase, nomme:() => c07_ecart(A, but), indice:() => c07_indice(A, but), montre:c07_recette(but, A.a(1000) ? [1000, 100, 10, 1] : POIDS)}, o || {}));

/* 1 kilo en longueur : 10 cases de 100 g. Il se remplit case par case, sous les yeux. */
function c07_jauge(S, y, mot, o){ o = o || {}; const X = 30, W = 280, G = s('g', {class:'ligne'}), jus = s('rect', {x:X + 3, y:y + 3, width:0, height:34, rx:5, class:'jus'}), lab = s('g');
  G.append(s('rect', {x:X, y, width:W, height:40, rx:8, class:'pilecorps'}), jus); for(let i = 1; i < 10; i++) G.append(s('line', {x1:X + W*i/10, y1:y + 4, x2:X + W*i/10, y2:y + 36, class:'pilequart'}));
  G.append(lab, tx(X + W - 8, y + 57, o.fin || '1 kg', 'etiq doux', 13)); if(mot) G.append(tx(170, y - 9, mot, 'etiq', 18)); S.svg.append(G);
  const J = {g:G, X, W, y, set(v){ jus.setAttribute('width', Math.max(0, (W - 6)*Math.min(1, v/1000))); },
    async va(v, cumul){ const n = Math.floor(v/100); for(let i = 1; i <= n; i++){ J.set(100*i); if(cumul || i === 1) lab.append(i === 10 ? tx(X + W + 9, y + 57, '1000', 'etiq dr', 12) : tx(X + W*(i - .5)/10, y + 57, cumul ? 100*i : '100 ' + (o.u || 'g'), 'etiq', 12)); await S.wait(80); } if(!n) lab.append(tx(X + W*.05, y + 57, '100 ' + (o.u || 'g'), 'etiq', 12)); if(v % 100){ J.set(v); await S.wait(100); } },
    /* une loupe sur la case entamée : 100 petites cases, celles qui sont prises en orange */
    loupe(v){ const r = v % 100, i = Math.floor(v/100); if(!r || i > 9) return; const c = 7, gx = Math.min(240, Math.max(30, X + W*(i + .5)/10 - 35)), gy = y + 68, L = s('g', {class:'grille'}); for(let q = 0; q < 100; q++) L.append(s('rect', {x:gx + Math.floor(q/10)*c, y:gy + (q % 10)*c, width:c, height:c, class:'gcase' + (q < r ? ' pris' : '')}));
      L.append(s('rect', {x:gx, y:gy, width:70, height:70, rx:2, class:'gcadre'}), s('path', {d:`M${X + W*i/10},${y + 40} L${gx},${gy} M${X + W*(i + 1)/10},${y + 40} L${gx + 70},${gy}`, class:'c07acc'}), tx(gx < 180 ? gx + 78 : gx - 8, gy + 30, 'cette case, en grand :', 'etiq doux ' + (gx < 180 ? 'g' : 'dr'), 13), tx(gx < 180 ? gx + 78 : gx - 8, gy + 52, plu(r, 'gramme') + ' en plus', 'etiq ' + (gx < 180 ? 'g' : 'dr'), 15)); S.svg.append(L); } };
  return J; }

/* le bloc de chocolat : une rangée qu'on coupe en 10, morceau après morceau */
function c07_rang(S, y, hh, z){ const X = 20, W = 300, g = s('g'); S.svg.append(g); const R = {g, parts:[], y, hh};
  R.dessine = k => { g.textContent = ''; R.parts = []; for(let i = 0; i < k; i++){ const x0 = X + W*i/10, pc = s('g', {class:'c07m' + (z ? ' z' : '')}, s('rect', {x:x0 + 1.5, y, width:W/10 - 3, height:hh, rx:5, class:'c07c'})); pc.x0 = x0; pc.i = i; g.append(pc); R.parts.push(pc); }
    if(k < 10) g.append(s('g', {class:'c07m' + (z ? ' z' : '')}, s('rect', {x:X + W*k/10 + 1.5, y, width:W*(10 - k)/10 - 3, height:hh, rx:7, class:'c07c'}))); };
  R.coupe = async () => { for(let k = 1; k <= 10; k++){ R.dessine(k); await S.wait(40); } };
  R.ecris = async t => { for(const pc of R.parts){ pc.append(tx(pc.x0 + W/20, y + hh/2 + 4.5, t, 'c07n' + (z ? ' e' : ''), String(t).length > 2 ? 11 : 13)); await S.wait(45); } };
  R.dessine(0); return R; }
/* « touche une part » : les parts deviennent touchables, la part touchée passe à l'orange */
const c07_touche = (S, parts) => new Promise(res => { S.svg.classList.add('touche'); parts.forEach(pc => { pc.classList.add('part'); pc.onclick = () => { parts.forEach(x => { x.onclick = null; if(x !== pc) x.classList.remove('part'); }); pc.classList.add('pris'); S.svg.classList.remove('touche'); res(pc); }; }); });
/* la part touchée grossit lentement jusqu'à prendre toute la largeur, une rangée plus bas */
async function c07_grossit(S, pc, y0, hh, y1, mot){ const X = 20, W = 300, z = s('rect', {class:'c07z', rx:5}), tr = s('path', {class:'zoomc'}); S.svg.append(tr, z);
  for(let k = 0; k <= 10; k++){ const f = k/10, x = pc.x0 + (X - pc.x0)*f, w = W/10 + (W - W/10)*f, y = y0 + (y1 - y0)*f; z.setAttribute('x', x + 1.5); z.setAttribute('y', y); z.setAttribute('width', w - 3); z.setAttribute('height', hh);
    tr.setAttribute('d', `M${pc.x0 + 1},${y0 + hh} L${pc.x0 + W/10 - 1},${y0 + hh} L${x + w},${y} L${x},${y}Z`); await S.wait(45); }
  z.remove(); if(mot) S.svg.append(s('rect', {x:174 - mot.length*3.4, y:y1 - 19, width:mot.length*6.8 + 12, height:16, rx:6, fill:'#FFFDF7', opacity:.94}), tx(180, y1 - 7, mot, 'etiq', 12.5)); }

/* une plaque de 100 petites cases (10 colonnes de 10) */
function c07_trame(x, y, c){ const g = s('g', {class:'trame'}); for(let i = 1; i < 10; i++) g.append(s('line', {x1:x + c*i/10, y1:y, x2:x + c*i/10, y2:y + c}), s('line', {x1:x, y1:y + c*i/10, x2:x + c, y2:y + c*i/10})); return g; }
/* tout le kilo : 10 plaques de 100 miettes. On touche chaque plaque : le compte s'écrit dessus (100, 200… 1000). */
function c07_plaques(S){ const c = 56, P = [], G = s('g'); cadre(S, 8, 200); S.svg.append(G); let n = 0, fini;
  for(let i = 0; i < 10; i++){ const x = 14 + (i % 5)*(c + 8), y = 20 + Math.floor(i/5)*(c + 12), pl = s('g', {class:'c07pl part'}, s('rect', {x, y, width:c, height:c, rx:3, class:'fond'}), c07_trame(x, y, c)); pl.x = x; pl.y = y; G.append(pl); P.push(pl);
    pl.onclick = () => { if(pl.classList.contains('pris')) return; pl.classList.add('pris'); n++; pl.append(s('rect', {x:x + c/2 - 24, y:y + c/2 - 13, width:48, height:26, rx:8, class:'badge'}), tx(x + c/2, y + c/2 + 6, 100*n, 'etiq', 16)); $('vif').className = 'gros'; S.vif(100*n + ' miettes'); if(n === 10){ S.svg.classList.remove('touche'); fini(); } }; }
  S.svg.classList.add('touche', 'stable'); return {P, c, compte:() => new Promise(res => { fini = res; })}; }
/* les 10 carrés du kilo, en petit à gauche. On en touche un : il grossit à droite, avec son nom (1 dixième de kilo). Ses 10 colonnes se touchent : 10, 20… 100. */
function c07_plaque(S){ const m = 25, c = 150, x = 158, y = 32, C = [], P = [], fond = s('g'), g0 = s('g'), G = s('g'), lab = s('g'); cadre(S, 2, y + c + 32); S.svg.append(fond, g0, G, lab); S.svg.classList.add('stable'); let n = 0, fini;
  g0.append(tx(49, 22, '1 kilo', 'etiq', 15)); for(let i = 0; i < 10; i++){ const px = 21 + (i % 2)*(m + 6), py = y + Math.floor(i/2)*(m + 6), pl = s('g', {class:'c07pl part'}, s('rect', {x:px, y:py, width:m, height:m, rx:2, class:'fond'}), c07_trame(px, py, m)); pl.x = px; pl.y = py; g0.append(pl); P.push(pl); }
  const col1 = i => { const cx = x + c*i/10, col = s('g', {class:'c07col part'}, s('rect', {x:cx, y, width:c/10, height:c, class:'fond'})), tr = s('g', {class:'trame'}); for(let j = 1; j < 10; j++) tr.append(s('line', {x1:cx, y1:y + c*j/10, x2:cx + c/10, y2:y + c*j/10})); col.append(tr); G.append(col); C.push(col);
    col.onclick = () => { if(!fini || col.classList.contains('pris')) return; col.classList.add('pris'); n++; lab.textContent = ''; lab.append(tx(x + c/2, y + c + 23, 10*n + ' petites cases', 'etiq', 17)); if(n === 10){ S.svg.classList.remove('touche'); fini(); } }; };
  return {C, lab,
    async ouvre(){ const pc = await c07_touche(S, P); P.forEach(q => q.classList.remove('part')); const z = s('rect', {class:'c07z', rx:3}), tr = s('path', {class:'zoomc'}); fond.append(tr); G.append(z);
      for(let k = 0; k <= 10; k++){ const f = k/10, w = m + (c - m)*f, zx = pc.x + (x - pc.x)*f, zy = pc.y + (y - pc.y)*f; z.setAttribute('x', zx); z.setAttribute('y', zy); z.setAttribute('width', w); z.setAttribute('height', w); tr.setAttribute('d', `M${pc.x + m},${pc.y} L${zx},${zy} L${zx},${zy + w} L${pc.x + m},${pc.y + m}Z`); await S.wait(45); }
      z.remove(); G.append(tx(x + c/2, 22, '1 dixième de kilo', 'etiq c07h', 15)); for(let i = 0; i < 10; i++) col1(i); G.append(s('rect', {x, y, width:c, height:c, rx:2, class:'gcadre', fill:'none', stroke:'#1E2230', 'stroke-width':3, 'pointer-events':'none'})); },
    compte:() => new Promise(res => { fini = res; S.svg.classList.add('touche'); }), teinte(k, cls){ C.forEach((col, i) => { col.classList.remove('part', 'pris', 'cent'); if(i < k) col.classList.add(cls); }); }}; }
/* 132 millièmes en plaques : 1 plaque (un dixième), 3 colonnes (des centièmes), 2 petites cases (des millièmes) */
function c07_blocs(S, g){ const [, D, C, M] = chif(g), c = 70, G = s('g'); let x = 170 - (D*(c + 6) + C*(c/10 + 4) + (M ? c/10 + 8 : 0))/2; const y = 40;
  const xs = [x]; for(let i = 0; i < D; i++){ G.append(s('rect', {x, y, width:c, height:c, rx:2, fill:'#F7B27E', stroke:'#C94A0A', 'stroke-width':2}), c07_trame(x, y, c)); x += c + 6; } xs.push(x);
  for(let i = 0; i < C; i++){ G.append(s('rect', {x, y, width:c/10, height:c, fill:'#CBBDF6', stroke:'#6A44DB', 'stroke-width':1.5})); for(let j = 1; j < 10; j++) G.append(s('line', {x1:x, y1:y + c*j/10, x2:x + c/10, y2:y + c*j/10, stroke:'#6A44DB', 'stroke-width':.6})); x += c/10 + 4; } xs.push(x + 4);
  for(let i = 0; i < M; i++) G.append(s('rect', {x:x + 4, y:y + c - (i + 1)*(c/10 + 2), width:c/10, height:c/10, class:'c07mil'})); xs.push(x + c/10 + 8);
  G.querySelectorAll('.trame line').forEach(l => { l.setAttribute('stroke', '#D9793A'); l.setAttribute('stroke-width', '.6'); });
  G.append(tx((xs[0] + xs[1])/2 - 3, y + c + 22, plu(D, 'dixième'), 'etiq c07h', 14), tx((xs[1] + xs[2])/2, y + c + 44, plu(C, 'centième'), 'etiq c07c', 14), tx((xs[2] + xs[3])/2 + 26, y + c + 22, plu(M, 'millième'), 'etiq c07m', 14)); S.svg.append(G); return G; }

/* les poids rangés pile au-dessus de leur colonne ; rien au-dessus des kilos */
function c07_tasCol(zone, n, XS, PY){ zone.textContent = ''; POIDS.forEach((g, r) => { const T = C07_T[g], plein = g === 10 && n[g] > 6, k = plein ? .66 : .85, cols = g === 1 || plein ? 3 : 2, w = T.w*k + 2.5, hh = T.h*k + 7*k + 1, N = n[g]; for(let i = 0; i < N; i++){ const l = Math.floor(i/cols), enL = Math.min(cols, N - l*cols); zone.append(c07_poids(XS[r + 1] + w*(i % cols - (enL - 1)/2), PY - 1 - l*hh, g, k)); } }); }
/* écrire un poids en kilos, chiffre par chiffre : un + au-dessus de chaque chiffre, un − dessous. Les poids sont déjà posés au-dessus. */
function c07_ecris(S, o){ const PY = 92, XS = [42, 126, 196, 266], COL = ['var(--encre)', 'var(--haut)', 'var(--cent)', 'var(--mil)'], NOM = ['kilos', 'dixièmes', 'centièmes', 'millièmes'], d = [0, 0, 0, 0], T = [], G = s('g'), zone = s('g'); let libre = true;
  const n = {}; POIDS.forEach((g, i) => n[g] = chif(o.but)[i + 1]);
  cadre(S, 0, 258); S.svg.append(s('g', {class:'balance'}, s('rect', {x:10, y:PY, width:320, height:8, rx:4, class:'plat'})), zone, G); const poids = () => c07_tasCol(zone, n, XS, PY); if(o.nu) zone.append(c07_etiquette(S, 26, o.but + ' g')); else poids(); S.svg.classList.add('stable');
  const val = () => 1000*d[0] + 100*d[1] + 10*d[2] + d[3], maj = () => { T.forEach((t, i) => { t.textContent = d[i]; }); G.classList.toggle('c07fige', !libre); };
  const bt = (x, y, signe, f) => { const b = s('g', {class:'c07bt'}, s('rect', {x:x - 31, y, width:62, height:36, rx:10}), tx(x, y + 26, signe, '', 26)); b.lastChild.removeAttribute('class'); b.addEventListener('click', () => { if(libre){ f(); maj(); } }); return b; };
  XS.forEach((x, i) => { const t = tx(x, 197, '0', '', 32); t.removeAttribute('class'); t.setAttribute('fill', COL[i]); T.push(t);
    const tn = tx(x, 116, NOM[i], 'etiq', 10.5); tn.setAttribute('fill', COL[i]); G.append(tn, bt(x, 122, '+', () => { d[i] = (d[i] + 1) % 10; }), s('g', {class:'c07cel'}, s('rect', {x:x - 31, y:162, width:62, height:48, rx:8}), t), bt(x, 214, '−', () => { d[i] = (d[i] + 9) % 10; })); });
  G.append(tx(84, 204, ',', 'etiq', 36), tx(318, 196, 'kg', 'etiq doux', 18)); maj();
  const ecrit = g => { const c = chif(g); d[0] = c[0] % 10; d[1] = c[1]; d[2] = c[2]; d[3] = c[3]; maj(); };
  const A = {val, ok:() => val() === o.but, gagne(){ ecrit(o.but); }, rate(){ ecrit(o.but*10); }, hasard(){ ecrit(Math.floor(Math.random()*999)); }, fige(){ libre = false; if(o.nu) poids(); maj(); }}; S.at = A; return A; }
function c07_ecritNomme(A, but){ const w = A.val(), dit = `${kg3(w)} kg, ça ferait ${w} g.`;
  if(w === but*10 || w === but*100) return `${dit} C’est ${w/but} fois trop : ${w === but*10 ? 'chaque chiffre est une place trop à gauche' : 'les chiffres sont deux places trop à gauche'}.`;
  return `${dit} Sur la balance : ${but} g.`; }
function c07_ecritIndice(A, but){ const ch = chif(but), w = chif(A.val() % 1000), u = Math.floor(A.val()/1000);
  if(u) return 'Il n’y a aucun poids de 1 kg : avant la virgule, c’est 0.';
  for(let i = 1; i < 4; i++) if(w[i] !== ch[i]) return ch[i] ? `Compte les poids de ${POIDS[i - 1]} g : il y en a ${ch[i]}. C’est le ${C07_RANGM[i - 1]} chiffre après la virgule.` : `Aucun poids de ${POIDS[i - 1]} g : le ${C07_RANGM[i - 1]} chiffre après la virgule est 0. Le zéro garde la place.`;
  return ''; }
const c07_ecrit = (S, A, but, phrase) => essaie(S, A, {but:phrase, nomme:() => c07_ecritNomme(A, but), indice:() => c07_ecritIndice(A, but), montre:`${c07_recette(but)} Donc ${kg3(but)} kg.`});

/* deux nombres l'un sous l'autre, chiffre sous chiffre. Les places vides sont des cases en pointillés : on les touche pour y poser un zéro. */
function c07_aligne(S, t1, t2){ const XS = [70, 146, 204, 262], COL = ['var(--encre)', 'var(--haut)', 'var(--cent)', 'var(--mil)'], NOM = ['kilos', 'dixièmes', 'centièmes', 'millièmes'], G = s('g'); let reste = 0, fini;
  cadre(S, 30, 210); S.svg.append(G); S.svg.classList.add('stable');
  XS.forEach((x, i) => { const t = tx(x, 52, NOM[i], 'etiq', 10.5); t.setAttribute('fill', COL[i]); G.append(t); });
  [t1, t2].forEach((t, r) => { const [e, dc = ''] = t.split(','), y = 62 + r*82; G.append(tx(107, y + 46, ',', 'etiq', 36), tx(310, y + 40, 'kg', 'etiq doux', 17));
    XS.forEach((x, i) => { const ch = i ? dc[i - 1] : e, vide = ch === undefined, cel = s('g', {class:'c07cel' + (vide ? ' vide part' : '')}, s('rect', {x:x - 27, y, width:54, height:54, rx:i === 0 ? 8 : 0})), tt = tx(x, y + 39, vide ? '' : ch, '', 32); tt.removeAttribute('class'); tt.setAttribute('fill', COL[i]); cel.append(tt); G.append(cel);
      if(vide){ reste++; cel.onclick = () => { if(cel.classList.contains('pris')) return; cel.classList.add('pris', 'pose'); cel.classList.remove('vide'); tt.textContent = '0'; tt.setAttribute('fill', '#8A8F9C'); if(!--reste){ S.svg.classList.remove('touche'); fini(); } }; } }); });
  /* la première colonne où les chiffres changent : l'élève la touche, elle est entourée. Une colonne touchée trop tôt reçoit « = ». */
  const A = chif(Math.round(1000*parseFloat(t1.replace(',', '.')))), B = chif(Math.round(1000*parseFloat(t2.replace(',', '.')))), bon = A.findIndex((a, i) => a !== B[i]);
  const differe = () => new Promise(res => { G.querySelectorAll('.part').forEach(c => c.classList.remove('part')); const Z = XS.map((x, i) => { const z = s('rect', {x:x - 29, y:57, width:58, height:146, rx:12, class:'c07zone part'}); G.append(z); z.onclick = () => { if(z.classList.contains('pris')) return; z.classList.add('pris');
      if(i === bon){ S.svg.classList.remove('touche'); Z.forEach(q => { if(q !== z) q.remove(); }); z.classList.remove('part'); z.classList.add('bonne'); $('note').textContent = ''; $('note').className = ''; res(); return; }
      if(i < bon){ G.append(tx(x, 137, '=', 'etiq doux', 22)); S.note(`Pas encore. Les ${NOM[i]} : ${A[i]} et ${B[i]}. C’est pareil. Regarde la colonne d’après, à droite.`, true, true); }
      else S.note(A[i] === B[i] ? `Pas encore. Les ${NOM[i]} : ${A[i]} et ${B[i]}. C’est pareil. Pars de la gauche.` : `Pas encore. Les ${NOM[i]} sont différents. Mais une autre colonne, plus à gauche, change déjà.`, true, true); }; return z; }); S.svg.classList.add('touche'); });
  S.svg.classList.add('touche'); return {differe, fini:() => new Promise(res => { fini = res; if(!reste) res(); })}; }

/* la règle des poids, qu'on peut regarder de plus en plus près : le bout choisi s'étire jusqu'à prendre toute la largeur, puis ses 9 petits traits arrivent */
function c07_regle(S, o){ const X0 = 30, W = 280, y = o.y || 150, G = s('g', {class:'ligne', 'pointer-events':'none'}), deco = s('g'), fl = s('g', {class:'curseur'}, s('path', {d:`M0,${y - 13} l-10,-17 l20,0Z`}), s('circle', {cx:0, cy:y - 40, r:12})); fl.style.display = 'none';
  cadre(S, y - 62, y + 62); S.svg.append(deco, G, fl); S.svg.classList.add('stable'); let lo = o.lo, hi = o.hi, pas = o.pas, etq = 'tous', band = null, idx = 0, libre = false, but = -1;
  const px = v => X0 + W*(v - lo)/(hi - lo), dec = q => q >= 1000 ? 1 : q >= 100 ? 2 : q >= 10 ? 3 : 4, nomV = (v, d) => v === 0 ? '0' : v === 10000 ? '1' : (v/10000).toFixed(d).replace('.', ',');
  /* montre : combien de petits traits sont déjà arrivés. gros : pendant le zoom, on ne dessine que les traits d'avant, avec leurs noms. */
  const draw = (montre, gros) => { G.textContent = ''; G.append(s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'})); const d = dec(pas);
    if(gros){ for(let v = Math.ceil((lo - 1e-6)/gros)*gros; v <= hi + 1e-6; v += gros){ const x = px(v); if(x < X0 - 2 || x > X0 + W + 2) continue; G.append(s('line', {x1:x, y1:y - 13, x2:x, y2:y + 13, class:'tmaj'}), tx(x, y + 34, nomV(v, dec(gros)), 'etiq', 13)); } }
    else for(let j = 0; j <= 10; j++){ const v = lo + j*pas, x = px(v), bout = j === 0 || j === 10, mi = j === 5, dd = bout ? 13 : mi ? 10 : 7; if(!bout && j > montre) continue;
      G.append(s('line', {x1:x, y1:y - dd, x2:x, y2:y + dd, class:bout ? 'tmaj' : 'tmin'}));
      const t = bout ? nomV(v, Math.max(1, d - 1)) : etq === 'tous' ? nomV(v, d) : ''; if(t) G.append(tx(x, y + (bout || d < 2 || j % 2 === 0 ? 34 : 51), t, 'etiq' + (bout ? '' : ' doux'), bout ? 14 : 12.5)); }
    if(band && band.el){ band.el.setAttribute('x', px(band.a)); band.el.setAttribute('width', Math.max(2, px(band.a + band.w) - px(band.a))); } };
  const majF = () => { fl.setAttribute('transform', `translate(${X0 + W*idx/10},0)`); };
  const R = {nom:i => nomV(lo + i*pas, dec(pas)), val:i => lo + i*pas,
    etiq(m){ etq = m; draw(9); },
    /* le bout [a, a + pas] passe en orange ; on peut demander de le toucher */
    bande(a){ if(band && band.el) band.el.remove(); const el = s('rect', {y:y - 20, height:40, rx:6, class:'c07bande'}); deco.append(el); band = {a, w:pas, el}; draw(9); return el; },
    touche(el){ return new Promise(res => { S.svg.classList.add('touche'); el.classList.add('part'); el.onclick = () => { el.onclick = null; el.classList.add('pris'); S.svg.classList.remove('touche'); res(); }; }); },
    async zoom(a){ if(!band) R.bande(a); deco.querySelectorAll('.c07pt').forEach(x => x.remove()); const l0 = lo, h0 = hi, l1 = a, h1 = a + pas, vieux = pas; for(let k = 1; k <= 10; k++){ const f = k/10, e = f*f*(3 - 2*f); lo = l0 + (l1 - l0)*e; hi = h0 + (h1 - h0)*e; draw(-1, vieux); await S.wait(40); }
      lo = l1; hi = h1; pas = vieux/10; if(band.el) band.el.remove(); band = null; for(let m = 0; m <= 9; m++){ draw(m); await S.wait(m ? 40 : 150); } },
    /* une flèche posée sur un trait (pour demander son nom), ou un point avec son nom */
    pointe(i, lab){ const x = X0 + W*i/10, g = s('g', {class:'c07pt'}, s('path', {d:`M${x},${y - 15} l-9,-16 l18,0Z`, class:'marque'})); if(lab) g.append(tx(x, y - 40, lab, 'etiq', 17)); deco.append(g); return g; },
    sansPointe(){ deco.querySelectorAll('.c07pt').forEach(x => x.remove()); },
    /* la flèche à glisser, sans nombre affiché : il faut compter les traits */
    curseur(b){ but = b; idx = 0; libre = true; fl.style.display = ''; majF(); S.glisse(x => { if(!libre) return; idx = Math.max(0, Math.min(10, Math.round((x - X0)/W*10))); majF(); });
      const A = {i:() => idx, pose(v){ idx = v; majF(); }, ok:() => idx === but, gagne(){ A.pose(but); }, rate(){ A.pose(but > 1 ? but - 1 : but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*11)); }, fige(){ libre = false; S.svg.classList.remove('drag'); }}; S.at = A; return A; },
    sansCurseur(){ fl.style.display = 'none'; libre = false; }};
  draw(9); return R; }

/* le verre mesureur d'un litre : gradué de 100 en 100. On y verse 100 mL ou 10 mL à la fois. */
function c07_verre(S, o){ o = o || {}; const cx = o.cx || 160, Wd = 130, yb = 212, H = 170, xg = cx - Wd/2, G = s('g', {class:'c07v pubq'}), eau = s('rect', {x:xg + 3, width:Wd - 6, rx:4, class:'eau'}), lab = s('g'); let ml = 0, libre = true, vu = !o.geste; const pile = [];
  G.__q = () => o.muet ? null : ({a:ml, b:1000, u:'L', secret:!vu});
  const yy = v => yb - H*v/1000, set = v => { ml = v; eau.setAttribute('y', yy(v)); eau.setAttribute('height', Math.max(0, yb - yy(v) - 3)); lie.sale(); };
  G.append(eau, s('path', {d:`M${xg},${yb - H - 14} V${yb - 9} q0,9 9,9 H${xg + Wd - 9} q9,0 9,-9 V${yb - H - 14}`, class:'bord'}));
  for(let i = 1; i <= 20; i++) G.append(s('line', {x1:xg + Wd - (i % 2 ? 10 : 24), y1:yy(50*i), x2:xg + Wd - 2, y2:yy(50*i), class:i % 2 ? 'pg' : 'gr'}));
  const etiq = i => lab.append(tx(xg + Wd + 8, yy(100*i) + 4.5, i === 10 ? '1000 mL' : 100*i, 'etiq g' + (i === 10 ? '' : ' doux'), i === 10 ? 14 : 13));
  G.append(lab); cadre(S, yb - H - 22, yb + 10); S.svg.append(G); S.svg.classList.add('stable'); if(!o.nu) for(let i = 1; i <= 10; i++) etiq(i); set(0);
  const V = {g:G, set, total:() => ml, xg, Wd, yy,
    /* les graduations arrivent une à une, avec l'eau qui monte : 100, 200… 1000 */
    async gradue(){ for(let i = 1; i <= 10; i++){ set(100*i); etiq(i); await S.wait(80); } },
    async va(v){ for(let t = 100; t <= v; t += 100){ set(t); await S.wait(80); } for(let t = Math.floor(v/100)*100 + 10; t <= v; t += 10){ set(t); await S.wait(60); } set(v); },
    trait(v, mot){ G.append(s('line', {x1:xg - 14, y1:yy(v), x2:xg + Wd + 4, y2:yy(v), class:'mi'}), tx(xg - 18, yy(v) + 5, mot, 'etiq dr', 14)); }};
  if(o.geste){ const box = h('div', {class:'bourse'}), verse = q => { if(libre && ml + q <= 1000){ pile.push(q); set(ml + q); } };
    [100, 10].forEach(q => { const b = h('button', {class:'pb c07b eau', 'aria-label':'Verser ' + q + ' millilitres'}, '+ ' + q + ' mL'); b.onclick = () => verse(q); box.append(b); });
    const en = h('button', {class:'pb vider'}, 'Enlever'); en.setAttribute('aria-label', 'Enlever ce que tu viens de verser'); en.onclick = () => { if(libre && pile.length) set(ml - pile.pop()); }; const vid = h('button', {class:'pb vider'}, 'Vider'); vid.onclick = () => { if(libre){ pile.length = 0; set(0); } }; box.append(en, vid); $('outils').append(box);
    const pose = v => { pile.length = 0; for(let t = v; t >= 100; t -= 100) pile.push(100); for(let t = v % 100; t >= 10; t -= 10) pile.push(10); set(v); };
    const A = {total:() => ml, pose, ok:() => ml === o.but, gagne(){ pose(o.but); }, rate(){ const [, D, C] = chif(o.but), f = 10*(D + C); pose(f === o.but ? o.but + 10 : f); }, hasard(){ pose(10*Math.floor(Math.random()*100)); }, fige(){ libre = false; vu = true; lie.sale(); }}; S.at = A; V.A = A; }
  return V; }

/* un petit gobelet plein, avec ce qu'il contient ; et la petite cuillère de 5 mL qu'on remplit (elle déborde au-delà) */
function c07_dose(x, y, mot, k, cls){ k = k || 1; return s('g', {class:'c07obj', transform:`translate(${x},${y}) scale(${k})`}, s('path', {d:'M-20,-13 H20 L16,17 H-16Z', class:cls || 'c07sirop'}), s('path', {d:'M-21,-19 L-16,17 H16 L21,-19', class:'c07bord'}), tx(0, 6, mot, 'etiq', 11)); }
function c07_cuillere(S, o){ const zone = s('g'), jus = s('path', {class:'c07sirop'}), nom = tx(130, 192, 'petite cuillère', 'etiq', 15), pile = []; let libre = !o.vue; cadre(S, 42, 202);
  S.svg.append(jus, s('path', {d:'M62,128 Q70,166 128,166 Q184,166 198,132 Q206,116 232,112 L322,100', class:'c07cui'}), s('path', {d:'M62,128 H199', class:'c07bord'}), zone, nom); S.svg.classList.add('stable');
  const total = () => pile.reduce((t, q) => t + q, 0), maj = () => { const f = Math.min(1, total()/5), yy = 164 - 33*f, l = 67*Math.sqrt(1 - Math.pow((yy - 128)/38, 2)); jus.setAttribute('d', f ? `M${129 - l},${yy} H${129 + l} Q${129 + l*.85},164 129,164 Q${129 - l*.85},164 ${129 - l},${yy}Z` : ''); zone.textContent = ''; let x = 12; pile.forEach(q => { const k = q === 10 ? 1.1 : .85, w = 44*k; zone.append(c07_dose(x + w/2, q === 10 ? 82 : 86, q + ' mL', k)); x += w; }); if(total() > 5) zone.append(tx(264, 156, 'ça déborde !', 'etiq', 15)); };
  const pose = v => { pile.length = 0; for(let t = v; t >= 10; t -= 10) pile.push(10); for(let t = v % 10; t > 0; t--) pile.push(1); maj(); }, dit = () => { nom.textContent = 'petite cuillère : 5 mL'; };
  if(o.vue){ pose(o.but); dit(); return; }
  const box = h('div', {class:'bourse'}), B = []; [10, 1].forEach(q => { const b = h('button', {class:'pb c07b eau', 'aria-label':'Verser ' + plu(q, 'millilitre')}, '+ ' + q + ' mL'); b.onclick = () => { if(libre && pile.length < 6){ pile.push(q); maj(); } }; B.push(b); box.append(b); });
  const en = h('button', {class:'pb vider', 'aria-label':'Enlever ce que tu viens de verser'}, 'Enlever'); en.onclick = () => { if(libre && pile.length){ pile.pop(); maj(); } }; box.append(en); $('outils').append(box); maj();
  const A = {total, pose, ok:() => total() === o.but, gagne(){ pose(o.but); }, rate(){ pose(10*o.but); }, hasard(){ pose(Math.floor(Math.random()*7)); }, fige(){ libre = false; dit(); B.concat(en).forEach(b => b.disabled = true); }}; S.at = A; return A; }

/* des objets de tous les jours */
function c07_sucre(S, x, y, k){ k = k || 1; const g = s('g', {class:'c07obj', transform:`translate(${x},${y}) scale(${k})`}, s('path', {d:'M-40,-58 L-30,-70 H30 L40,-58Z', class:'blanc'}), s('rect', {x:-40, y:-58, width:80, height:116, rx:5, class:'blanc'}), s('rect', {x:-40, y:-34, width:80, height:34, class:'bleu'}), tx(0, -10, 'SUCRE', 'etiq', 17), tx(0, 34, '1 kg', 'etiq', 22)); S.svg.append(g); return g; }
function c07_trombone(S, x, y){ const g = s('g', {class:'c07obj', transform:`translate(${x},${y})`}, s('path', {d:'M-9,18 V-20 a9,9 0 0 1 18,0 V24 a6,6 0 0 1 -12,0 V-14 a3,3 0 0 1 6,0 V14', class:'c07fil'}), tx(0, 58, '1 g', 'etiq', 22)); S.svg.append(g); return g; }
function c07_tablette(x, y, mot){ const w = 46, hh = 34, g = s('g', {class:'c07obj'}, s('rect', {x, y, width:w, height:hh, rx:4, class:'choc'})); for(let i = 1; i < 4; i++) g.append(s('line', {x1:x + w*i/4, y1:y + 2, x2:x + w*i/4, y2:y + hh - 2, class:'raie'})); g.append(s('line', {x1:x + 2, y1:y + hh/2, x2:x + w - 2, y2:y + hh/2, class:'raie'})); if(mot !== undefined) g.append(tx(x + w/2, y + hh/2 + 5, mot, 'c07n', 14)); return g; }
function c07_canette(S, x, y, mot){ const g = s('g', {class:'c07obj', transform:`translate(${x},${y})`}, s('rect', {x:-30, y:-58, width:60, height:116, rx:10, class:'robe'}), s('ellipse', {cx:0, cy:-58, rx:28, ry:7, class:'alu'}), s('rect', {x:-5, y:-63, width:12, height:5, rx:2, class:'alu'}), tx(0, 8, mot, 'etiq', 17)); S.svg.append(g); return g; }
/* l'étiquette d'un sachet */
function c07_etiquette(S, y, mot, sous){ const g = s('g', {class:'c07obj'}, s('rect', {x:80, y, width:180, height:sous ? 58 : 44, rx:8, class:'blanc'}), s('circle', {cx:96, cy:y + 14, r:4, class:'bleu'}), tx(170, y + 30, mot, 'etiq', 24)); if(sous) g.append(tx(170, y + 50, sous, 'etiq doux', 13)); S.svg.append(g); return g; }

/* ───────── le pont et le Coup d'œil du chapitre : mêmes pages que partout, mais la phrase suit l'erreur ───────── */
let c07_Sp = null;
/* la page du moteur, avec deux phrases à nous : « voici la bonne réponse » (au lieu de « Compare avec l'exemple »), et la raison de chaque paire ratée */
function c07_page(f0, id, plus, change){ const f = async S => { const n0 = S.note; c07_Sp = S; S.note = (t, ...r) => n0.call(S, change(String(t), S), ...r); try { return await f0(S); } finally { S.note = n0; } }; return Object.assign(f, {id}, plus); }
const c07_pont = tours => c07_page(pont(tours), 'pont', {pont:tours}, (t, S) => /c’est là/.test(t) && S.at ? `Voici la bonne réponse : ${kg3(S.at.k())}. Regarde bien la place de chaque chiffre.` : t);
const c07_oeil = o => { let M = null; return c07_page(oeil(o), 'oeil', {oeil:o}, t => { if(!M) M = new Map(o.paires.map(p => ['Regarde. ' + oeilPourquoi(p), p.dit])); return M.has(t) ? 'Regarde. ' + M.get(t) : t; }); };
/* la 1re aide du pont : elle dit ce qui est écrit, et ce qui va déjà bien */
function c07_pontAide(but){ const w = c07_Sp && c07_Sp.at ? c07_Sp.at.k() : 0, a = chif(w), b = chif(but), meme = a.every((x, i) => !x === !b[i]);
  if(!w) return `Tout est encore à zéro. ${but} millièmes : quel chiffre va dans quelle colonne ?`;
  if(but < 10) return meme ? `La colonne est bonne. Tu as ${plu(w, 'millième')}, il en faut ${but}.` : `Tu as écrit ${kg3(w)}. Les millièmes : la 3e place après la virgule.`;
  const i = a.findIndex((x, j) => x !== b[j]);
  return `Tu as écrit ${kg3(w)}. Il faut ${but} millièmes. ` + (i ? `Regarde le ${C07_RANGM[i - 1]} chiffre après la virgule.` : 'C’est moins qu’une unité : avant la virgule, 0.'); }

/* les mots nouveaux du chapitre, à toucher */
lexAjoute('gramme', 'grammes?', 'Un gramme', 'Une toute petite mesure de poids. Un trombone pèse à peu près 1 gramme. Il faut 1000 grammes pour faire 1 kilo.');
lexAjoute('millilitre', 'millilitres?', 'Un millilitre', 'Un litre coupé en 1000 parts égales : une part, c’est 1 millilitre. On écrit mL. Une petite cuillère contient 5 millilitres.');
lexAjoute('kilometre', 'kilomètres?', 'Un kilomètre', 'Une longueur de 1000 mètres. On écrit km. À pied, il faut à peu près un quart d’heure.');
lexAjoute('millier', 'milliers?', 'Un millier', '1000 choses. C’est grand. Un millième, au contraire, est tout petit : 1 part sur 1000.');
