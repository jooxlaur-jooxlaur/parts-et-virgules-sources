/* ───────── les outils du chapitre 14 (préfixe c14_) ─────────
   La leçon dessine elle-même ses colonnes, au moment où l'élève les remplit. */
const C14_CSS = '.c14vide{fill:var(--carte);stroke:var(--trait2);stroke-width:1.8;stroke-dasharray:5 4}.c14v .corps,.part.c14v.pris .corps{fill:var(--cent)}.c14v{transition:transform .28s ease-out}.c14bloc{fill:var(--pris);stroke:var(--haut);stroke-width:2.5}'
  + '.c14act{fill:var(--accentdoux)}.c14sep{stroke:var(--trait2);stroke-width:1.3}.c14c rect{fill:var(--carte);stroke:var(--trait2);stroke-width:1.8}.c14c.on rect{stroke:var(--accent);stroke-width:3.2}.c14c.gele rect{fill:none;stroke:none}.c14c.pt rect{stroke-dasharray:4 3}.c14c.pt.on rect{stroke-dasharray:none}.c14c.off{opacity:.45}#scene.touche .c14c:not(.gele):not(.off){cursor:pointer}'
  + '.c14ch{font-family:var(--corps);font-weight:700;fill:var(--encre);text-anchor:middle;font-variant-numeric:tabular-nums}.c14ch.gz{fill:var(--doux);opacity:.6}.c14ch.barre{opacity:.4}.c14ch.res{fill:var(--accent)}.c14ch.v{fill:var(--haut)}.c14ch.neuf{fill:var(--haut)}.c14raye{stroke:var(--haut);stroke-width:3;stroke-linecap:round}'
  + '.c14clav{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;width:100%}.c14clav button{min-height:42px;border-radius:12px;border:1.5px solid var(--trait2);background:var(--carte);font-size:22px;font-weight:700;color:var(--encre);padding:0}.c14clav button:disabled{opacity:.4}.c14clav button.ef{grid-column:span 2;font-size:16px;font-weight:600;color:var(--doux)}'
  + '.c14cas{display:flex;gap:8px;width:100%}.c14cas button{flex:1;min-height:44px;border-radius:12px;border:1.5px solid var(--accent);background:var(--carte);color:var(--accent);font-size:15.5px;font-weight:600;padding:2px 8px}.c14cas button:disabled{opacity:.4}'
  + '.c14arc{fill:none;stroke:var(--haut);stroke-width:3;stroke-linecap:round}.c14arc.b{stroke:var(--cent)}.c14pil{fill:var(--carte);stroke:var(--encre);stroke-width:2}.c14pil.fin{fill:var(--okfond);stroke:var(--ok)}.c14etq{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5}'
  + '#scene.touche .piece.c14t{cursor:pointer}.piece.c14t.sel circle{stroke:var(--accent);stroke-width:5}.piece.c14t{transition:transform .3s ease-out}@media (prefers-reduced-motion:reduce){.piece.c14t,.c14v{transition:none}}';
const c14_css = () => { if(typeof document !== 'undefined' && document.head && !$('c14css')) document.head.append(h('style', {id:'c14css'}, C14_CSS)); };
c14_css();
const c14_seul = S => { c14_css(); S.svg.classList.add('stable'); };      // les vues liées restent au moteur (guide, 4 bis)
const c14_neuf = S => { S.vide(); c14_seul(S); };
const c14_net = () => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; };
const c14_dit = async (S, q, note, mot) => { S.ask(q); if(note) S.note(note); await S.suite(mot); $('note').textContent = ''; $('note').className = ''; $('outils').hidden = false; };
const C14_NOM = {'0':'unités', '-1':'dixièmes', '-2':'centièmes'}, C14_UN = {'0':'unité', '-1':'dixième', '-2':'centième'};
const c14_c = t => Math.round(mil(t)/10), c14_t = (c, d) => (c/100).toFixed(d === undefined ? 2 : d).replace('.', ',');      // « 2,5 » ↔ 250 centièmes
const c14_e = c => c % 100 ? EURO(c) : c/100 + ' €';                                       // 400 → « 4 € », 320 → « 3,20 € »
const c14_cent = c => c + (c > 1 ? ' centimes' : ' centime');
const c14_avance = (de, n) => Array.from({length:n}, (_, i) => de + i + 1).join(', '), c14_recule = (de, n) => Array.from({length:n}, (_, i) => de - i - 1).join(', ');
/* compter en avançant, à partir du plus grand des deux : 5 + 7 → « Pars de 7. Avance de 5 : 8, 9, 10, 11, 12. » */
const c14_compte = (a, b) => { const g = Math.max(a, b), p = Math.min(a, b); return p ? `Pars de ${g}. Avance de ${p} : ${c14_avance(g, p)}.` : `${g} et rien : ça reste ${g}.`; };
const c14_op = q => { const [a, s, b] = q.split(' '); return {a, s, b}; };

/* un pari : rien n'est jugé tout de suite, c'est le geste qui répondra. Rend {h, v}. */
async function c14_pari(S, q, list, fixe){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b';
  const r = await new Promise(res => { (fixe ? list : shuffle(list)).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x); $('ans').append(b); }); if(list.some(x => x.h.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; $('ans').textContent = ''; $('ans').className = ''; return r; }

/* des cases à dixièmes : 10 places par rangée. Orange : le premier nombre. Violet : celui qu'on ajoute. Pointillés : place vide. */
function c14_cadre10(a, b, x, y, w, hh, mot){ const g = s('g'), t = a + b, L = t > 10 ? 2 : 1;
  for(let r = 0; r < L; r++) for(let i = 0; i < 10; i++){ const k = r*10 + i; g.append(s('rect', {x:x + i*w + 1, y:y + r*(hh + 6), width:w - 2, height:hh, rx:4, class:k < t ? '' : 'c14vide', style:k < a ? 'fill:var(--pris)' : k < t ? 'fill:var(--cent)' : ''})); }
  if(t >= 10) g.append(s('rect', {x:x - 3, y:y - 3, width:10*w + 6, height:hh + 6, rx:6, class:'c14arc', style:'stroke:var(--ok)'}), tx(x + 10*w + 8, y + hh/2 + 5, mot || '= 1 unité', 'etiq g', 14)); return g; }

/* LE geste du chapitre : verser les dixièmes violets, un par un, dans la tablette. Quand elle est pleine, c'est lui qui échange. */
async function c14_verse(S, a, b){ c14_neuf(S); const sv = S.svg, W = 30, X = 20, Y = [32, 112], H = 46, YR = 200; cadre(S, 0, 254); sv.classList.add('touche'); $('vif').className = '';
  const t1 = tx(X, 22, `${dec(a)} : ${plu(a, 'dixième')}`, 'etiq fh g', 16), t2 = tx(X, YR - 9, `+ ${dec(b)} : ${plu(b, 'dixième')} à verser`, 'etiq fc g', 16), vides = s('g'), G = s('g'); sv.append(vides, G, t1, t2);
  const place = r => { for(let i = 0; i < 10; i++) vides.append(s('rect', {x:X + i*W + 2, y:Y[r], width:W - 4, height:H, rx:6, class:'c14vide'})); }; place(0);
  const mk = (i, y, cls) => { const g = s('g', {class:'part ' + cls}, s('rect', {x:X + i*W + 1.5, y, width:W - 3, height:H, rx:7, class:'corps'}), s('rect', {x:X + i*W + 6, y:y + 6, width:W - 12, height:H - 12, rx:3, class:'relief', style:'fill:#fff;opacity:.28'})); G.append(g); return g; };
  const or = Array.from({length:a}, (_, i) => mk(i, Y[0], 'pris')), vi = Array.from({length:b}, (_, i) => mk(i, YR, 'c14v')); let k = 0, go = null, but = 0;
  vi.forEach((g, i) => { g.i0 = i; g.addEventListener('click', () => { if(!go || g.classList.contains('pris')) return; const n = a + k, r = n < 10 ? 0 : 1; g.classList.add('pris'); G.append(g); bouge(g, (n % 10 - g.i0)*W, Y[r] - YR); k++; t2.textContent = b - k ? `encore ${plu(b - k, 'dixième')} à verser` : 'Tout est versé';
      S.vif(plu(a + k, 'dixième')); const f = go; if(a + k === but){ go = null; f(); } else S.ask(a + k < 10 ? `${a + k} dixièmes. Encore un.` : `10 dixièmes échangés, et ${a + k - 10} de plus. Encore un.`, true); }); });
  const jusque = n => { but = n; return new Promise(res => { go = res; }); };
  S.vif(plu(a, 'dixième')); S.ask(`Verse les ${b} dixièmes violets dans la tablette. Touche-les un par un.`); await jusque(Math.min(10, a + b));
  if(a + b >= 10){ sv.classList.remove('touche'); await S.wait(320); t1.textContent = 'La tablette est pleine'; S.ask('10 dixièmes : la tablette est pleine. 10 dixièmes, c’est 1 unité entière.'); await S.bouton('Échanger contre 1 unité');
    const dedans = or.concat(vi.filter(g => g.classList.contains('pris')));
    for(const q of [2, 4, 6]){ dedans.forEach(g => g.querySelector('.corps').setAttribute('width', W - 3 + q/2)); await S.wait(130); }
    dedans.forEach(g => g.remove()); vides.textContent = ''; G.append(s('rect', {x:X, y:Y[0], width:10*W, height:H, rx:9, class:'c14bloc'}), tx(170, Y[0] + 31, '1 unité', 'etiq', 22)); t1.textContent = '10 dixièmes = 1 unité';
    if(a + b > 10){ place(1); sv.classList.add('touche'); S.ask(b - k > 1 ? `Il reste ${b - k} dixièmes violets. Verse-les dans une autre tablette.` : 'Il reste 1 dixième violet. Verse-le dans une autre tablette.'); await jusque(a + b); await S.wait(320); sv.append(tx(X, Y[1] - 7, plu(a + b - 10, 'dixième'), 'etiq fc g', 16)); } }
  sv.classList.remove('touche'); t2.remove(); cadre(S, 0, a + b > 10 ? 168 : 90); S.vif(''); }

/* écrire un nombre dans deux cases (unités, dixièmes) avec les touches */
function c14_cases(S, o){ return c14_grille(S, {res:o.but, y:o.y, dit:o.dit, guide:o.guide}); }

/* L'OPÉRATION EN COLONNES. o = {a, s, b} ; il remplit lui-même les cases du bas, et la petite case du haut (ce qu'on retient).
   Sans a ni b (o.res) : deux cases seulement. Soustraction : deux boutons « Casser ». Les zéros gris : ceux qu'on ajoute. */
function c14_grille(S, o){ const sv = S.svg, plus = o.s !== '−', nu = o.res !== undefined, d = nu ? 1 : Math.max(nbDec(o.a), nbDec(o.b)), n = d + 1, P = 74, X0 = 170 - n*P/2 + (nu ? 0 : 22), X = i => X0 + i*P + P/2, y0 = o.y || 0;
  const u = 10**(2 - d), ch = t => String(Math.round(c14_c(t)/u)).padStart(n, '0').split('').map(Number), T = nu ? [] : ch(o.a), B = nu ? [] : ch(o.b), bon = nu ? ch(o.res) : ch(c14_t(plus ? c14_c(o.a) + c14_c(o.b) : c14_c(o.a) - c14_c(o.b)));
  const ret = Array(n + 1).fill(0); if(!nu && plus) for(let i = n - 1; i >= 0; i--) ret[i - 1 < 0 ? n : i - 1] = T[i] + B[i] + (ret[i] || 0) > 9 ? 1 : 0; ret[n] = 0;      // ret[i] : ce qui arrive dans la colonne i
  const YR = y0 + 24, YT = y0 + 88, YB = y0 + 130, YL = y0 + 141, YC = nu ? y0 + 22 : y0 + 150, bas = YC + 50;
  const V = Array(n).fill(''), R = Array(n).fill(''), K = Array(n).fill(false); let sel = null, act = null, libre = true, vu = false, toi = '';
  const g = s('g'), fond = s('g'), calq = s('g'); sv.append(g); g.append(fond); sv.classList.add('touche');
  const nom = i => C14_NOM[-i], un = i => C14_UN[-i];
  for(let i = 0; i < n; i++) g.append(tx(X(i), y0 + 15, nom(i), 'etiq doux', 13.5)); for(let i = 1; i < n; i++) if(!nu) g.append(s('line', {x1:X0 + i*P, y1:y0 + 22, x2:X0 + i*P, y2:YL, class:'c14sep', 'stroke-dasharray':'2 5'}));
  const chif = (x, y, t, cls, z) => { const e = tx(x, y, t, 'c14ch ' + (cls || ''), z || 34); calq.append(e); return e; };
  if(!nu) g.append(s('line', {x1:X0 - 44, y1:YL, x2:X0 + n*P + 4, y2:YL, class:'ptrait'}), tx(X0 - 24, YB, plus ? '+' : '−', 'c14ch', 34)); g.append(calq);
  const C = {}, cell = (k, x, y, w, hh, z, lab) => { const t = tx(x, y + hh/2 + z*.36, '', 'c14ch res', z), e = s('g', {class:'c14c' + (k[0] === 'c' ? ' pt' : ''), role:'button', 'aria-label':lab}, s('rect', {x:x - w/2, y, width:w, height:hh, rx:8}), t); e.addEventListener('click', () => { if(libre && (!act || act.includes(k))){ sel = k; maj(); } }); C[k] = {e, t}; g.append(e); };
  for(let i = 0; i < n; i++){ cell('r' + i, X(i), YC, 46, 46, 32, 'La case des ' + nom(i)); if(!nu && plus && i < n - 1) cell('c' + i, X(i), YR, 26, 28, 20, 'La petite case des ' + nom(i) + ' : ce qu’on retient'); }
  const haut = i => T[i] - (i < n - 1 && K[i + 1] ? 1 : 0) + (K[i] ? 10 : 0), B9 = [], cas = [];
  const maj = () => { calq.textContent = ''; const col = act && act.length ? +act[0].slice(1) : -1; fond.textContent = ''; if(col >= 0 && !nu && libre) fond.append(s('rect', {x:X0 + col*P + 2, y:y0 + 1, width:P - 4, height:bas - y0 + 2, rx:10, class:'c14act'}));
    if(!nu){ T.forEach((v, i) => { const neuf = haut(i) !== v; const e = chif(X(i), YT, v, (i > nbDec(o.a) ? 'gz' : '') + (neuf ? ' barre' : ''));
        if(neuf){ calq.append(s('line', {x1:X(i) - 13, y1:YT - 3, x2:X(i) + 13, y2:YT - 22, class:'c14raye'})); chif(X(i), YR + 26, haut(i), 'neuf', 25); } });
      B.forEach((v, i) => chif(X(i), YB, v, i > nbDec(o.b) ? 'gz' : '')); chif(X0 + P, YT, ',', 'v' + (nbDec(o.a) ? '' : ' gz')); chif(X0 + P, YB, ',', 'v' + (nbDec(o.b) ? '' : ' gz')); }
    chif(X0 + P, YC + 36, ',', 'v');
    for(const k in C){ const i = +k.slice(1), v = k[0] === 'r' ? V[i] : R[i], a = !act || act.includes(k); C[k].t.textContent = v; C[k].e.classList.toggle('on', libre && sel === k); C[k].e.classList.toggle('off', libre && !a && v === ''); C[k].e.classList.toggle('gele', !libre && k[0] === 'c' || (!a && v !== '')); C[k].e.style.display = k[0] === 'c' && !libre && v === '' ? 'none' : ''; }
    if(toi) calq.append(tx(X(n - 1) + 28, YC + 20, 'toi :', 'etiq doux g', 13), tx(X(n - 1) + 28, YC + 38, toi, 'etiq doux g', 15));
    B9.forEach(b => { b.disabled = !libre || !sel; }); cas.forEach(({b, i}) => { b.disabled = !libre || (!K[i] && haut(i - 1) < 1); b.textContent = K[i] ? 'Recoller : annuler' : `Casser 1 ${un(i - 1)}`; }); };
  const suiv = () => { if(act){ const j = act.indexOf(sel); sel = act[Math.min(j + 1, act.length - 1)]; } else if(sel[0] === 'c') sel = 'r' + sel.slice(1); else if(nu ? +sel.slice(1) < n - 1 : +sel.slice(1) > 0) sel = 'r' + (+sel.slice(1) + (nu ? 1 : -1)); };
  const met = c => { if(!libre || !sel) return; (sel[0] === 'r' ? V : R)[+sel.slice(1)] = c; if(c !== '') suiv(); maj(); };
  const clavier = () => { B9.length = cas.length = 0; const box = h('div', {class:'c14clav'}); '1234567890'.split('').forEach(c => { const b = h('button', {'aria-label':c}, c); b.onclick = () => met(c); B9.push(b); box.append(b); }); const ef = h('button', {class:'ef', 'aria-label':'Vider la case'}, 'Vider'); ef.onclick = () => met(''); B9.push(ef); box.append(ef); $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false;
    if(!plus){ const L = h('div', {class:'c14cas'}); for(let i = 1; i < n; i++){ const b = h('button', {}, ''); b.onclick = () => { if(!libre) return; K[i] = !K[i]; if(!K[i] && i + 1 < n && K[i + 1] && T[i] < 1) K[i + 1] = false; maj(); }; cas.push({b, i}); L.append(b); } $('outils').append(L); }
    $('outils').append(box); maj(); };
  const juste = k => { const i = +k.slice(1); return k[0] === 'r' ? V[i] === String(bon[i]) : act ? R[i] === (ret[i] ? '1' : '') : true; };
  const ordre = () => { const L = []; for(let i = n - 1; i >= 0; i--){ L.push('r' + i); if(C['c' + (i - 1)]) L.push('c' + (i - 1)); } return L.filter(k => !act || act.includes(k)); };
  const faux1 = () => ordre().find(k => !juste(k)), nomCol = i => Maj(nom(i));
  const casseOubli = () => { if(plus) return null; for(let i = n - 1; i > 0; i--) if(!K[i] && haut(i) < B[i]) return 'r' + i; return null; };
  /* d'où sort la retenue de la colonne i : de la colonne de droite, qui a débordé */
  const dou = i => { const q = T[i + 1] + B[i + 1] + ret[i + 1]; return `À droite, ${T[i + 1]} + ${B[i + 1]}${ret[i + 1] ? ' + 1' : ''} = ${q} ${nom(i + 1)} : le ${q - 10} en bas. Et le 1 ? Mets-le dans la petite case des ${nom(i)}.`; };
  const vide = () => { (act || Object.keys(C)).forEach(k => { (k[0] === 'r' ? V : R)[+k.slice(1)] = ''; }); K.fill(false); toi = ''; sel = act ? act[0] : nu ? 'r0' : 'r' + (n - 1); };
  const A = {bas, X, X0, P, n, T, B, ret, bon, nom, un, clavier, haut,
    ecrit:() => V[0] + ',' + V.slice(1).join(''),
    /* n'ouvrir que certaines cases (une colonne à la fois) */
    vise(L){ act = L; libre = true; vu = false; sel = L ? L[0] : nu ? 'r0' : 'r' + (n - 1); S.at = A; maj(); },
    ok:() => !faux1(),
    dit(){ const L = ordre(); if(L.every(k => (k[0] === 'r' ? V : R)[+k.slice(1)] === '')) return 'Rien n’est écrit. Touche un chiffre du clavier.'; if(o.dit) return o.dit(V);
      const k = casseOubli() || faux1(), i = +k.slice(1), v = (k[0] === 'r' ? V : R)[i];
      if(k[0] === 'c') return v === '' ? `Il manque la petite case, en haut des ${nom(i)}. 10 ${nom(i + 1)} font 1 ${un(i)} : retiens 1.` : `Dans la petite case, on écrit seulement le 1 qu’on retient.`;
      if(v === '') return `La case des ${nom(i)} est vide.`; const w = +v, t = T[i], b = B[i];
      if(plus){ const r = ret[i], tt = t + b + r, som = `${t} + ${b}${r ? ' + 1' : ''}`; if(tt > 9 && w === 1 && bon[i] !== 1) return `Le 1, c’est la rangée pleine : elle part à gauche. Ici, écris les ${nom(i)} qui restent.`; if(r && w === (t + b) % 10) return `${nomCol(i)} : tu as écrit ${v}. ` + (R[i] === '1' ? 'Tu as oublié d’ajouter le petit 1 du haut.' : dou(i));
        if(tt > 9) return `${nomCol(i)} : tu as écrit ${v}. ${som} = ${tt}. 10 partent à gauche, il en reste ${tt - 10}.`; if(!r && w === (t + b + 1) % 10 && T[i + 1] !== undefined) return `${nomCol(i)} : tu as écrit ${v}, c’est 1 de trop. Recompte ${t} + ${b}.`; return `${nomCol(i)} : tu as écrit ${v}. Recompte${r ? ' avec la retenue :' : ''} ${som}.`; }
      const h1 = haut(i), manque = K[i] || h1 >= b ? '' : `${h1} en haut, c’est trop peu pour enlever ${b}. Casse 1 ${un(i - 1)}.`;
      if(manque) return `${nomCol(i)} : ` + (w === b - h1 ? `${b} − ${h1}, c’est à l’envers. ` : '') + manque;
      if(h1 - b > 9) return `${nomCol(i)} : pas besoin de casser ici. ${h1 - 10} suffit pour enlever ${b}. Touche « Recoller ».`;
      if(h1 !== t && w === t - b) return `${nomCol(i)} : tu as cassé 1 ${un(i)}. En haut, il reste ${h1}, pas ${t}.`; if(w === t + b) return `${nomCol(i)} : ici, on enlève. ${h1} − ${b}.`; return `${nomCol(i)} : tu as écrit ${v}. Recompte ${h1} − ${b}.`; },
    guide(){ if(o.guide) return o.guide(V); const k = casseOubli() || faux1(), i = +k.slice(1);
      if(k[0] === 'c') return `${T[i + 1]} + ${B[i + 1]} : ça dépasse 9. 10 ${nom(i + 1)} partent, ça fait 1 ${un(i)}. Écris 1 dans la petite case des ${nom(i)}.`;
      if(plus){ const r = ret[i], t = T[i] + B[i] + r; if(r && R[i] !== '1') return `10 ${nom(i + 1)} font 1 ${un(i)}. Écris 1 dans la petite case des ${nom(i)}. Puis compte : ${T[i]} + ${B[i]} + 1.`; return `${nomCol(i)}, ${T[i]} + ${B[i]}. ${c14_compte(T[i], B[i])}${r ? ' Et encore 1 : la retenue.' : ''}${t > 9 ? ' Dans la case du bas, un seul chiffre : le dernier.' : ''}`; }
      const h1 = haut(i), b = B[i]; if(h1 < b) return `${nomCol(i)}, ${h1} − ${b} : pas assez en haut. Touche « Casser 1 ${un(i - 1)} » : ça donne 10 ${nom(i)} de plus.`; if(h1 - b > 9) return A.dit(); return b ? `${nomCol(i)}, ${h1} − ${b}. Pars de ${h1}. Recule de ${b} : ${c14_recule(h1, b)}.` : `${nomCol(i)}, ${h1} − 0 : rien à enlever.`; },
    gagne(){ if(S.etape === 'defi' && V.join('') && !A.ok()) toi = A.ecrit(); vu = true; K.fill(false); if(!plus) for(let i = n - 1; i > 0; i--) if(haut(i) < B[i]) K[i] = true; ordre().forEach(k => { const i = +k.slice(1); if(k[0] === 'r') V[i] = String(bon[i]); else R[i] = ret[i] ? '1' : ''; }); maj(); },
    rate(){ if(vu){ vu = false; vide(); maj(); return; } ordre().forEach(k => { const i = +k.slice(1); if(k[0] === 'r') V[i] = String(act || nu ? (bon[i] + 1) % 10 : plus ? (T[i] + B[i]) % 10 : Math.abs(T[i] - B[i])); }); if(A.ok()) V[n - 1] = String((bon[n - 1] + 1) % 10); maj(); },
    hasard(){ ordre().forEach(k => { if(k[0] === 'r') V[+k.slice(1)] = String(Math.floor(Math.random()*10)); }); if(!nu && Math.random() < .5) V.forEach((_, i) => { V[i] = String(plus ? (T[i] + B[i]) % 10 : Math.abs(T[i] - B[i])); }); maj(); },
    fige(){ libre = false; maj(); }};
  clavier(); A.vise(null); if(!o.y && !nu) cadre(S, 0, bas + 6); return A; }
/* il pose tout seul : toute la grille est ouverte */
const c14_seulGrille = (S, G, but, montre) => essaie(S, G, {but, nomme:() => G.dit(), indice:() => G.guide(), montre});
/* colonne par colonne, de droite à gauche. Dès que ça dépasse 9 : les cases de 10 se dessinent dessous, et il dit ce que ça fait avant d'écrire. */
async function c14_colonnes(S, G){ const zone = s('g'); S.svg.append(zone);
  for(let i = G.n - 1; i >= 0; i--){ const t = G.T[i], b = G.B[i], r = G.ret[i], tot = t + b + r, N = G.nom(i), calc = `${t} + ${b}${r ? ' + 1' : ''}`; zone.textContent = ''; cadre(S, 0, G.bas + (tot > 9 ? 62 : 6));
    if(tot > 9){ G.vise(['r' + i]); $('outils').hidden = true; zone.append(c14_cadre10(t + r, b, 30, G.bas + 12, 20, 18, `= 1 ${G.un(i - 1)}`));
      await quest(S, {q:`${Maj(N)} : ${calc}. Compte les cases du bas.`, opts:[{h:`${tot} ${N}`, v:'b'}, {h:`${tot + 1} ${N}`, v:'x1'}, {h:`${tot - 1} ${N}`, v:'x2'}], oui:`${calc} = ${tot}. ${tot} ${N}.`, non:() => `${c14_compte(t, b)}${r ? ' Et encore 1.' : ''} ${tot} ${N}.`});
      await quest(S, {q:`${tot} ${N}, c’est…`, opts:[{h:`1 ${G.un(i - 1)} et ${plu(tot - 10, G.un(i))}`, v:'b'}, {h:`${tot} ${G.nom(i - 1)}`, v:'x1'}, {h:`${plu(tot - 10, G.un(i - 1))} et 1 ${G.un(i)}`, v:'x2'}], fixe:false,
        oui:`Une rangée pleine : 10 ${N}, c’est 1 ${G.un(i - 1)}. Il reste ${plu(tot - 10, G.un(i))}.`, non:q => (q === 'x1' ? `Ce sont des ${N}, pas des ${G.nom(i - 1)}. ` : 'C’est inversé. ') + `Une rangée pleine : 10 ${N}, c’est 1 ${G.un(i - 1)}. Il reste ${plu(tot - 10, G.un(i))}.`});
      $('outils').hidden = false; G.vise(['r' + i]);
      await essaie(S, G, {but:`Une case garde un seul chiffre. En bas, écris les ${N} qui restent.`, nomme:() => G.dit(), indice:`Regarde la rangée qui n’est pas pleine. Compte ses cases : ce sont les ${N} qui restent.`, montre:`Il reste ${tot - 10}.`});
      G.vise(['c' + (i - 1)]); await essaie(S, G, {but:`La rangée pleine part avec les ${G.nom(i - 1)}. Écris 1 dans la petite case du haut.`, nomme:() => G.dit(), indice:() => G.guide(), montre:`1 dans la petite case des ${G.nom(i - 1)}.`});
      if(!G.mot){ G.mot = true; await c14_dit(S, `Le petit 1, on l’appelle <b>la retenue</b>.`, `On ne le perd pas : il attend en haut, avec les ${G.nom(i - 1)}.`); } }
    else { G.vise(['r' + i]); await essaie(S, G, {but:`${i === G.n - 1 ? 'On commence à droite. ' : ''}${Maj(N)} : ${calc}${r ? ' (le 1 retenu)' : ''}. Écris le résultat en bas.`, nomme:() => G.dit(), indice:() => G.guide(), montre:`${calc} = ${tot}.`}); } }
  zone.textContent = ''; cadre(S, 0, G.bas + 6); G.vise(null); G.fige(); S.at = null; $('outils').textContent = ''; }

/* mettre les virgules l'une sous l'autre : le nombre du bas glisse de colonne en colonne. Au départ, il est calé à droite, comme des nombres entiers. */
function c14_aligne(S, a, b, o){ o = o || {}; const sv = S.svg, P = 74, X0 = 98, d = Math.max(nbDec(a), nbDec(b)), k0 = nbDec(a) - nbDec(b) || 1, YT = 66, YB = 112, g = s('g'), g2 = s('g', {class:'pglisse'}), zr = s('g'); let k = k0, libre = true, vu = false;
  for(let i = 0; i < 3; i++) g.append(tx(X0 + i*P + P/2, 16, C14_NOM[-i], 'etiq doux', 13.5)); for(let i = 0; i <= 3; i++) g.append(s('line', {x1:X0 + i*P, y1:24, x2:X0 + i*P, y2:124, class:'c14sep', 'stroke-dasharray':'2 5'}));
  const met = (G, t, y) => { const [e, de = ''] = t.split(','), c = e.split(''); c.forEach((x, i) => G.append(tx(X0 + (i - c.length + 1)*P + P/2, y, x, 'c14ch', 34))); de.split('').forEach((x, i) => { if(x) G.append(tx(X0 + (i + 1)*P + P/2, y, x, 'c14ch', 34)); }); if(de) G.append(tx(X0 + P, y, ',', 'c14ch v', 38)); };
  met(g, a, YT); met(g2, b, YB); g.append(tx(16, YB, '+', 'c14ch', 34), s('line', {x1:6, y1:128, x2:330, y2:128, class:'ptrait'})); sv.append(g, g2, zr); cadre(S, 0, 140);
  const ga = h('button', {}, '← vers la gauche'), dr = h('button', {}, 'vers la droite →'), maj = () => { g2.style.transform = `translateX(${k*P}px)`; ga.disabled = !libre || k <= -1; dr.disabled = !libre || k >= 1; };
  ga.onclick = () => { if(libre && k > -1){ k--; maj(); } }; dr.onclick = () => { if(libre && k < 1){ k++; maj(); } }; if(!o.muet) $('outils').append(h('div', {class:'c14cas'}, ga, dr)); maj();
  let x0 = null, d0 = 0; sv.classList.add('drag'); sv.onpointerdown = e => { if(!libre) return; x0 = S.x(e); d0 = k; try { sv.setPointerCapture(e.pointerId); } catch(_){} }; sv.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(-1, Math.min(1, d0 + Math.round((S.x(e) - x0)/P))); if(v !== k){ k = v; maj(); } }; sv.onpointerup = sv.onpointercancel = () => { x0 = null; };
  const A = {k:() => k, pose(v){ k = v; maj(); }, ok:() => k === 0, gagne(){ vu = true; if(S.etape === 'defi' && k){ const f = s('g', {style:`transform:translateX(${k*P}px);opacity:.55`}); met(f, b, 166); sv.append(f, tx(6, 164, 'toi :', 'etiq doux g', 16)); cadre(S, 0, 182); } A.pose(0); }, rate(){ vu = false; A.pose(k0); }, hasard(){ A.pose(pick([-1, 0, 1])); }, fige(){ libre = false; maj(); },
    dit:() => k < 0 ? 'La virgule du bas est trop à gauche.' : 'La virgule du bas est trop à droite.',
    zero(){ [[a, YT], [b, YB]].forEach(([t, y]) => { if(!nbDec(t)) zr.append(tx(X0 + P, y, ',', 'c14ch v gz', 38)); for(let i = nbDec(t); i < d; i++) zr.append(tx(X0 + (i + 1)*P + P/2, y, '0', 'c14ch gz', 34)); }); }};
  S.at = A; return A; }

/* le chemin en étapes : des arrêts dans des boîtes, des sauts au-dessus. L = arrêts, M = sauts (un de moins) */
function c14_chemin(S, L, M, y){ y = y || 110; const n = L.length, w = Math.min(86, 300/n), pas = n > 1 ? (300 - w)/(n - 1) : 0, x = i => 20 + w/2 + i*pas, g = s('g');
  L.forEach((t, i) => g.append(s('rect', {x:x(i) - w/2 + 3, y:y - 18, width:w - 6, height:36, rx:9, class:'c14pil' + (i === n - 1 ? ' fin' : '')}), tx(x(i), y + 6, t, 'etiq', Math.min(18, (w - 12)/(t.length*.56)))));
  M.forEach((t, i) => { const a = x(i) + 8, b = x(i + 1) - 8; g.append(s('path', {d:`M${a},${y - 23} Q${(a + b)/2},${y - 58} ${b},${y - 24}`, class:'c14arc'}), s('path', {d:`M${b - 11},${y - 33} L${b},${y - 23} L${b + 2},${y - 38}`, class:'c14arc'}), tx((a + b)/2, y - 50, t, 'etiq fh', 17)); }); S.svg.append(g); return g; }
/* les étapes pour aller du prix au billet : jusqu'à la dizaine de centimes, jusqu'à l'euro, jusqu'au billet */
const c14_etapes = (c, B) => { const L = [c]; if(c % 10) L.push(c + 10 - c % 10); const e = Math.ceil(c/100)*100; if(!L.includes(e)) L.push(e); if(!L.includes(B)) L.push(B); return L; };
const c14_monChemin = (S, c, B, y) => { const L = c14_etapes(c, B); return c14_chemin(S, L.map(c14_e), L.slice(1).map((v, i) => { const q = v - L[i]; return '+ ' + (q < 100 ? q + ' c' : q/100 + ' €'); }), y); };

/* la bourse : il pose des pièces, une pièce posée se retire en la touchant. Aucun total n'est écrit : c'est à lui d'additionner. */
function c14_bourse(S, o){ const zone = s('g'); S.svg.append(zone); S.svg.classList.add('touche'); let tas = [], fixe = 0, libre = true, vu = false, P = o.pieces; const max = 14, y0 = o.y || 34, r0 = 7;
  const total = () => tas.reduce((x, y) => x + y, 0), dess = () => { zone.textContent = ''; const n = tas.length; tas.forEach((c, i) => { const r = Math.floor(i/r0), m = Math.min(r0, n - r*r0), e = piece(170 - (m - 1)*23 + (i % r0)*46, y0 + r*44, c, .98); e.classList.add('c14t'); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'Enlever cette pièce'); e.addEventListener('click', () => { if(libre && i >= fixe){ tas.splice(i, 1); maj(); } }); zone.append(e); });
      if(!n) zone.append(tx(170, y0 + 26, o.vide || 'Tes pièces arriveront ici', 'etiq doux', 15)); }, maj = () => { dess(); if(o.on) o.on(tas, fixe); };
  const box = () => { const b0 = h('div', {class:'bourse'}); P.forEach(c => { const b = h('button', {class:'pb ' + (c >= 100 ? 'p1' : c >= 10 ? 'p10' : 'p1c'), 'aria-label':'Poser une pièce de ' + (c >= 100 ? c/100 + ' euro' : c + ' centimes')}, c >= 100 ? c/100 + ' €' : c + ' c'); b.onclick = () => { if(libre && tas.length < max){ tas.push(c); maj(); } }; b0.append(b); }); $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; $('outils').append(b0); };
  const pose = c => { tas = tas.slice(0, fixe); if(o.pas){ tas.push(...o.pas(total(), c, P)); maj(); return; } let r = c - total(); P.slice().sort((a, b) => b - a).forEach(v => { while(r >= v && tas.length < max){ tas.push(v); r -= v; } }); maj(); };
  const A = {tas:() => tas, total, but:o.but, vise(but, pieces){ fixe = tas.length; A.but = but; P = pieces; libre = true; vu = false; S.at = A; box(); }, ok:() => total() === A.but, gagne(){ vu = true; pose(A.but); }, rate(){ if(vu){ vu = false; tas = tas.slice(0, fixe); maj(); return; } pose(A.but); if(tas.length < max) tas.push(P[0] <= 10 ? P[0] : Math.min(...P)); maj(); }, hasard(){ const L = tas.length; for(let i = 0; i < 1 + Math.floor(Math.random()*6); i++) tas.push(pick(P)); maj(); }, fige(){ libre = false; }};
  box(); maj(); S.at = A; return A; }
/* rendre la monnaie : la même bourse, et une ligne du prix au billet. Chaque pièce rendue fait avancer. o.muet : le nombre atteint n'est pas écrit. */
function c14_rendre(S, o){ const {prix, billet} = o, lo = Math.floor(prix/100), hi = o.max || billet/100, X = 30, W = 280, y = 172, px = c => Math.min(X + W + 16, X + W*(c - lo*100)/((hi - lo)*100)), g = s('g', {class:'ligne'}), mob = s('g');
  g.append(s('line', {x1:X - 8, y1:y, x2:X + W + 14, y2:y, class:'axe'})); for(let i = lo*10; i <= hi*10; i++){ const m = i % 10 === 0, q = m ? 12 : i % 5 === 0 ? 8 : 5; g.append(s('line', {x1:px(i*10), y1:y - q, x2:px(i*10), y2:y + q, class:m ? 'tmaj' : 'tmin'})); if(m) g.append(tx(px(i*10), y + 31, i/10 + ' €', 'etiq', 16)); }
  g.append(s('path', {d:`M${px(prix)},${y + 7} l-7,12 l14,0Z`, class:'marque', style:'fill:var(--bas)'}), tx(Math.max(62, px(prix)), y + 51, 'le prix : ' + c14_e(prix), 'etiq fb', 15)); S.svg.append(g, mob); cadre(S, 0, 230);
  const A = c14_bourse(S, {pieces:o.pieces, but:o.but || billet - prix, y:26, pas:(de, a, Q) => { const L = c14_etapes(prix + de, prix + a); return L.slice(1).flatMap((v, i) => enPieces(v - L[i], Q.slice().sort((x, y) => y - x))); }, vide:'Les pièces que tu rends arrivent ici', on(tas){ mob.textContent = ''; let c = prix; tas.forEach((v, i) => { const a = px(c), b = px(c + v), hh = Math.min(30, 12 + (b - a)*.35); if(c + v <= hi*100) mob.append(s('path', {d:`M${a},${y - 13} Q${(a + b)/2},${y - 13 - 2*hh + 6} ${b},${y - 13}`, class:'c14arc'}));
        else if(c <= hi*100) mob.append(s('path', {d:`M${a},${y - 13} Q${a + 2},${y - 30} ${a + 14},${y - 30} H${X + W + 22}`, class:'c14arc'}), s('path', {d:`M${X + W + 14},${y - 37} L${X + W + 23},${y - 30} L${X + W + 14},${y - 23}`, class:'c14arc'})); c += v; });
      if(tas.length && c > hi*100){ if(!o.muet) mob.append(tx(334, y - 58, 'ça dépasse', 'etiq fh dr', 16)); }
      else if(tas.length){ mob.append(s('circle', {cx:px(c), cy:y, r:8, class:'marque'})); if(!o.muet) mob.append(tx(Math.max(34, Math.min(306, px(c))), y - 46, c14_e(c), 'etiq fh', 18)); } }});
  const g0 = A.gagne; A.gagne = () => { const t = S.etape === 'defi' && A.tas().length && !A.ok() ? A.total() : 0; g0(); if(t) S.svg.append(tx(12, 104, 'toi : ' + c14_e(t), 'etiq doux g', 16)); };
  A.la = () => prix + A.total(); A.dit = vers => { const c = A.la(), v = vers || prix + A.but; return !A.tas().length ? 'Tu n’as rendu aucune pièce. Touche une pièce, en bas.' : c < v ? `Là, tu arrives à ${c14_e(c)}. Il faut aller jusqu’à ${c14_e(v)} : pas assez.` : `Là, tu arrives à ${c14_e(c)}. Tu as dépassé ${c14_e(v)} : c’est trop. Touche une pièce posée pour l’enlever.`; };
  return A; }

/* enlever avec des pièces, rangées en colonnes : 1 €, 10 centimes, 1 centime. S'il n'y a pas de petite pièce, il casse une pièce de 10. */
function c14_enleve(S, c, but){ const sv = S.svg, X = [62, 170, 278], VAL = [100, 10, 1], N = ['unités : 1 €', 'dixièmes : 10 c', 'centièmes : 1 c'], z = s('g'); sv.classList.add('touche'); let casse = false, libre = true, vu = false, L = [];
  const zero = () => { casse = false; L = []; VAL.forEach((v, j) => { for(let i = 0; i < Math.floor(c/v) % 10; i++) L.push({v, j, o:false}); }); };
  sv.append(...N.map((t, j) => tx(X[j], 15, t, 'etiq doux', 13)), s('line', {x1:116, y1:22, x2:116, y2:228, class:'c14sep'}), s('line', {x1:224, y1:22, x2:224, y2:228, class:'c14sep'}), s('rect', {x:6, y:138, width:328, height:92, rx:12, class:'c14vide'}), tx(14, 154, 'enlevé', 'etiq doux g', 13), z); cadre(S, 0, 236);
  const b = h('button', {}, 'Casser une pièce de 10 c en 10 pièces de 1 c'), maj = () => { z.textContent = ''; [0, 1, 2].forEach(j => [false, true].forEach(o => { const Q = L.filter(p => p.j === j && p.o === o), par = Q.length > 6 ? 5 : 3, dx = par === 5 ? 21 : 33, r = Q.length > 6 ? .74 : .9; Q.forEach((p, i) => { const e = piece(X[j] + (i % par - (Math.min(par, Q.length) - 1)/2)*dx, (o ? 180 : 44) + Math.floor(i/par)*(par === 5 ? 24 : 32), p.v, r); e.classList.add('c14t'); e.addEventListener('click', () => { if(libre){ p.o = !p.o; maj(); } }); z.append(e); }); })); b.disabled = !libre || casse || !L.some(p => p.j === 1 && !p.o); };
  const briser = () => { const i = L.findIndex(p => p.j === 1 && !p.o); if(i < 0 || casse) return; L.splice(i, 1); for(let k = 0; k < 10; k++) L.push({v:1, j:2, o:false}); casse = true; maj(); }; b.onclick = briser; $('outils').append(h('div', {class:'c14cas'}, b));
  const ote = () => L.filter(p => p.o).reduce((t, p) => t + p.v, 0), prends = n => { L.forEach(p => { p.o = false; }); L.slice().sort((p, q) => q.v - p.v).forEach(p => { if(n >= p.v){ p.o = true; n -= p.v; } }); };
  const A = {ote, casse:() => casse, ok:() => ote() === but, gagne(){ vu = true; if(but % 10 > (c % 10) && !casse) briser(); prends(but); maj(); }, rate(){ if(vu){ vu = false; zero(); maj(); return; } prends(but - but % 10); maj(); }, hasard(){ A.rate(); }, fige(){ libre = false; maj(); },
    dit(){ const t = ote(); return !t ? 'Tu n’as rien enlevé. Touche les pièces à enlever.' : t < but ? `Tu as enlevé ${c14_e(t)}. Il faut enlever ${c14_e(but)} : il manque ${but - t < 100 ? c14_cent(but - t) : c14_e(but - t)}.` : `Tu as enlevé ${c14_e(t)}. C’est trop : il faut enlever ${c14_e(but)}. Touche une pièce enlevée pour la reprendre.`; }};
  zero(); maj(); S.at = A; return A; }

/* avancer sur la ligne, un petit pas à la fois, à partir d'un nombre. Les pas se dessinent et se comptent. */
function c14_pas(S, o){ const {x, but, lo, hi} = o, X = 26, W = 288, y = 150, T = (hi - lo)*10, px = i => X + W*(i - lo*10)/T, g = s('g', {class:'ligne'}), mob = s('g'); let i = x, libre = true, vu = false;
  g.append(s('line', {x1:X - 8, y1:y, x2:X + W + 8, y2:y, class:'axe'})); for(let j = lo*10; j <= hi*10; j++){ const m = j % 10 === 0, q = m ? 13 : j % 5 === 0 ? 9 : 6; g.append(s('line', {x1:px(j), y1:y - q, x2:px(j), y2:y + q, class:m ? 'tmaj' : 'tmin'})); if(m) g.append(tx(px(j), y + 35, j/10, 'etiq', 19)); }
  g.append(s('path', {d:`M${px(x)},${y + 8} l-8,14 l16,0Z`, class:'marque', style:'fill:var(--bas)'}), tx(px(x), y + 58, 'départ ' + dec(x), 'etiq fb', 15)); S.svg.append(g, mob); cadre(S, 60, 214);
  const maj = () => { mob.textContent = ''; for(let j = x; j < i; j++) mob.append(s('path', {d:`M${px(j)},${y - 14} Q${(px(j) + px(j + 1))/2},${y - 34} ${px(j + 1)},${y - 14}`, class:'c14arc' + (j >= Math.ceil(x/10)*10 ? ' b' : '')}), tx((px(j) + px(j + 1))/2, y - 33, j - x + 1, 'etiq', 12)); mob.append(s('g', {class:'curseur', transform:`translate(${px(i)},0)`}, s('path', {d:`M0,${y - 13} l-9,-15 l18,0Z`, transform:`translate(0,${i > x ? -30 : 0})`}))); };
  const va = v => { if(!libre) return; i = Math.max(x, Math.min(hi*10, v)); maj(); }, mk = (t, l, d) => { const b = h('button', {class:'rond', 'aria-label':l}, t); b.onclick = () => va(i + d); return b; };
  S.glisse(q => va(Math.round((q - X)/W*T) + lo*10)); $('outils').append(h('div', {class:'compteur'}, mk('←', 'Un petit pas en arrière', -1), h('div', {class:'cval'}, h('small', null, 'un petit pas')), mk('→', 'Un petit pas en avant', 1))); maj();
  const A = {i:() => i, ok:() => i === but, gagne(){ vu = true; i = but; maj(); }, rate(){ i = vu ? x : but - 1; vu = false; maj(); }, hasard(){ i = x + Math.floor(Math.random()*9); maj(); }, fige(){ libre = false; }}; S.at = A; return A; }

/* 10 € en longueur : les achats se mettent bout à bout, le reste est en pointillés. L = [[centimes, étiquette]…] */
function c14_bande(S, L, B, o){ o = o || {}; const X = 20, W = 300, y = o.y || 70, hh = 48, COL = ['var(--pris)', 'var(--cent)', 'var(--bas)'], g = s('g'); let c = 0;
  g.append(s('rect', {x:X, y, width:W, height:hh, rx:8, class:'c14vide'})); L.forEach(([v, t], i) => { const x = X + W*c/B, w = W*v/B; g.append(s('rect', {x:x + 1, y, width:w - 2, height:hh, rx:6, style:'fill:' + (o.col ? o.col[i] : COL[i])}), tx(x + w/2, y + hh + 20 + (i % 2 && L.length > 1 && !o.plat ? 20 : 0), t, 'etiq', 15)); c += v; });
  for(let e = 0; e <= B/100; e++) g.append(s('line', {x1:X + W*e*100/B, y1:y - 8, x2:X + W*e*100/B, y2:y - 2, class:'tmaj', style:'stroke:var(--doux);stroke-width:2'})); g.append(tx(X, y - 14, '0', 'etiq doux', 14), tx(X + W - 4, y - 14, B/100 + ' €', 'etiq doux', 14));
  if(o.reste) g.append(tx(X + W*(c + B)/(2*B), y + hh/2 + 6, o.reste, 'etiq', 16)); S.svg.append(g); return g; }
const c14_gros = (S, t, y, z) => S.svg.append(tx(170, y || 120, t, 'etiq', z || Math.min(54, 300/(t.length*.55))));
