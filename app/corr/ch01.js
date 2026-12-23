/* ───────── outils du chapitre 1 ───────── */
const c01_css = () => { if($('c01css')) return; document.head.append(h('style', {id:'c01css'}, `
.c01h output{color:var(--haut)} .c01titre{font-size:17px;font-weight:400;color:var(--doux);margin-bottom:6px} .c01case{display:inline-block;min-width:.75em;height:.85em;border:2px dashed var(--doux);border-radius:5px;vertical-align:middle}
#ans button .c01nom{display:block;font-size:16px;font-weight:400;margin-top:2px} #vif .c01leg{font-size:19px;font-weight:600}
.c01lame{fill:#C9D3DC;stroke:var(--encre);stroke-width:2;stroke-linejoin:round} .c01manche{fill:var(--encre)} .c01couteau line{stroke:var(--encre);stroke-width:3;stroke-dasharray:7 5}
.c01couteau{cursor:ew-resize} .c01bouge{animation:c01va 1.5s ease-in-out 3} @keyframes c01va{0%,100%{transform:translateX(0)}30%{transform:translateX(-8px)}70%{transform:translateX(8px)}}
@media (prefers-reduced-motion:reduce){.c01bouge{animation:none}}
.c01papier{fill:#DDE2E6;stroke:#A9B2BA;stroke-width:1.5;stroke-linejoin:round} .c01mot{font-family:var(--corps);font-weight:700;fill:#fff;opacity:.45;text-anchor:middle;letter-spacing:5px;pointer-events:none}
.c01copie{fill:var(--pris);fill-opacity:.25;stroke:var(--haut);stroke-width:2;stroke-dasharray:5 4} .c01trait{stroke:var(--encre);stroke-width:2.5}
.c01carre .corps{fill:var(--choco);stroke:var(--carte);stroke-width:3;stroke-linejoin:round} .c01carre .part.pris .corps{fill:var(--pris)}
.c01bon .c01b{fill:var(--choco)} .c01bon.pris .c01b{fill:var(--pris)} .c01boite{fill:#fff;fill-opacity:.01;stroke:var(--trait2);stroke-width:1.5;stroke-dasharray:4 4} .touche .c01clic{cursor:pointer}
.c01zone{fill:#fff;fill-opacity:.01;cursor:pointer} #scene .numero.c01sombre{fill:var(--encre)}
.c01bout{fill:var(--bas);stroke:#fff;stroke-width:3}
.c01ici rect{fill:var(--okfond);stroke:var(--ok);stroke-width:2} .c01nomb rect{fill:var(--carte);stroke:var(--trait2);stroke-width:1.5} .c01nomb.c01ici rect{fill:var(--okfond);stroke:var(--ok);stroke-width:2.5}`)); };
/* le dessin garde sa taille. Les vues liées restent au moteur (guide, §4 bis) */
const c01_seul = S => { c01_css(); S.svg.classList.add('stable'); };
const c01_vide = S => { S.vide(); c01_seul(S); };
const c01_net = () => { $('note').textContent = ''; $('note').className = ''; };
const c01_outils = () => { $('outils').textContent = ''; $('outils').className = ''; $('outils').hidden = false; };
/* une fraction en train de s'écrire : un nombre pas encore trouvé = une case vide */
const c01_ec = (a, b) => `<span class="fr"><span class="n">${a || '<span class="c01case"></span>'}</span><span class="d">${b || '<span class="c01case"></span>'}</span></span>`;
const c01_leg = (a, b, t) => `${c01_ec(a, b)}<span class="c01leg">${t}</span>`;
/* les parts numérotées : blanc sur le chocolat, noir sur la pizza */
const c01_num = (S, F) => { const deja = new Set(S.svg.querySelectorAll('.numero')); numerote(S, F); [...S.svg.querySelectorAll('.numero')].filter(t => !deja.has(t)).forEach((t, i) => { if(F.sors || F.parts[i] && F.parts[i].classList.contains('pris')) t.classList.add('c01sombre'); }); };
const c01_cinq = m => Array.from({length:m/5}, (_, i) => 5*(i + 1)).join(',\u00a0');
/* le couteau : un manche, une lame, un trait pointillé qui montre où il va couper */
const c01_couteau = (y, hh) => s('g', {class:'c01couteau'}, s('rect', {x:-24, y:y - 62, width:48, height:hh + 74, fill:'transparent'}), s('g', {class:'c01dans'}, s('line', {x1:0, y1:y - 6, x2:0, y2:y + hh + 10}),
  s('rect', {x:-6, y:y - 58, width:12, height:22, rx:5, class:'c01manche'}), s('path', {d:`M-6,${y - 35} L6,${y - 35} L6,${y - 15} Q5,${y - 7} -6,${y - 5} Z`, class:'c01lame'})));
/* n - 1 couteaux sur la même tablette. Les morceaux et les bonshommes suivent. Le bon endroit « accroche » un peu. */
function c01_couteaux(S, n, depart){ const o = {x:20, y:72, w:300, h:66}, F = barre(o), K = [], a = Array.from({length:n}, (_, i) => ami(0, 176, COL[i % 4], n > 4 ? .8 : 1)), rep = s('g'); let pos = depart.slice(), libre = true, tire = -1; cadre(S, 4, 224); S.svg.append(F.g, rep);
  a.forEach(x => S.svg.append(x.g)); for(let i = 1; i < n; i++){ const k = c01_couteau(o.y, o.h); K.push(k); S.svg.append(k); }
  const w = () => [...pos, 1].map((x, i) => x - (i ? pos[i - 1] : 0)), maj = () => { F.draw([0, ...pos, 1]); K.forEach((k, i) => k.setAttribute('transform', `translate(${o.x + o.w*pos[i]},0)`)); F.parts.forEach((part, i) => a[i].va(part.cx)); };
  const calme = () => a.forEach(x => x.hum('neutre').dit(''));
  const sv = S.svg; sv.classList.add('drag'); K.forEach(k => k.querySelector('.c01dans').classList.add('c01bouge'));
  sv.onpointerdown = e => { if(!libre) return; const x = (S.x(e) - o.x)/o.w; tire = pos.reduce((m, q, i) => Math.abs(q - x) < Math.abs(pos[m] - x) ? i : m, 0); calme(); K.forEach(k => k.querySelector('.c01dans').classList.remove('c01bouge')); try { sv.setPointerCapture(e.pointerId); } catch(_){} };
  sv.onpointermove = e => { if(tire < 0 || !libre) return; let x = (S.x(e) - o.x)/o.w; const i = tire, bon = (i + 1)/n; x = Math.max((i ? pos[i - 1] : 0) + .05, Math.min((i < n - 2 ? pos[i + 1] : 1) - .05, x)); if(Math.abs(x - bon) < .022) x = bon; pos[i] = x; maj(); };
  sv.onpointerup = sv.onpointercancel = () => { tire = -1; };
  const A = {pont:true, F, a, ok:() => w().every(x => Math.abs(x - 1/n) < .001), gagne(){ pos = pos.map((_, i) => (i + 1)/n); calme(); maj(); }, rate(){ pos = depart.slice(); maj(); }, hasard(){ pos = depart.slice(); maj(); },
    /* le plus petit morceau se plaint, le plus gros est content */
    plainte(){ const W = w(), p = W.indexOf(Math.min(...W)), g = W.indexOf(Math.max(...W)); calme(); a[p].hum('triste').dit('J’ai moins !'); a[p].g.querySelector('.bulle').setAttribute('x', Math.max(52, Math.min(288, a[p].x)) - a[p].x); a[g].hum('content'); return [p, g]; },
    reperes(){ rep.textContent = ''; for(let i = 1; i < n; i++) rep.append(s('line', {x1:o.x + o.w*i/n, y1:o.y + o.h + 3, x2:o.x + o.w*i/n, y2:o.y + o.h + 15, class:'repere'})); },
    fige(){ libre = false; rep.textContent = ''; K.forEach(k => k.remove()); a.forEach(x => x.hum('content').dit('')); sv.classList.remove('drag'); sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; }};
  maj(); S.at = A; return A; }
const C01_RANG = ['Le premier', 'Le deuxième', 'Le troisième', 'Le quatrième', 'Le cinquième', 'Le sixième'];
const c01_coupeEssai = (S, A, n, but) => essaie(S, A, {but, nomme:() => { const [p, g] = A.plainte(); return `Les ${n} parts ne sont pas égales. ${C01_RANG[g]} morceau est plus gros que ${C01_RANG[p].toLowerCase()}.`; },
  indice:() => { A.plainte(); A.reperes(); return 'Regarde les petits traits verts, sous la tablette. Mets un couteau sur chaque trait.'; }, montre:`${n} parts égales : les ${n} morceaux sont pareils.`});
/* il écrit lui-même la fraction : deux compteurs, celui du haut et celui du bas */
function c01_ecris(S, a, b, titre){ let H = 0, D = 0; $('vif').className = 'gros'; const maj = () => S.vif((titre ? `<div class="c01titre">${titre}</div>` : '') + c01_ec(H, D));
  const cH = S.compteur({id:'H', min:0, max:12, val:0, mot:'en haut', on:x => { H = x; maj(); }}), cD = S.compteur({id:'D', min:0, max:12, val:0, mot:'en bas', on:x => { D = x; maj(); }}); $('outils').firstChild.classList.add('c01h');
  const A = {pont:true, h:() => H, d:() => D, ok:() => H === a && D === b, gagne(){ cH.set(a); cD.set(b); }, rate(){ cH.set(b); cD.set(a); }, hasard(){ cH.set(1 + Math.floor(Math.random()*12)); cD.set(1 + Math.floor(Math.random()*12)); }, fige(){ cH.bloque(true); cD.bloque(true); },
    dit(){ return !H || !D ? 'Il manque un nombre. Il en faut un en haut et un en bas.' : H === b && D === a ? 'Tu as inversé les deux nombres. En bas : toutes les parts.' : D === b - a ? `En bas, tu as mis ${D}. Tu as compté seulement les parts pas orange. Il faut toutes les parts.` : D !== b ? `En bas, tu as mis ${D}. Compte toutes les parts : les orange et les autres.` : `En bas, ${D} : c’est bon. En haut, tu as mis ${H}. Compte les parts orange.`; }};
  S.at = A; return A; }
/* l'horloge sans les heures : autour, seulement les minutes, assez grosses pour être lues */
function c01_horloge(S){ const H = horloge(170, 134, 100), m0 = H.minute; H.g.querySelectorAll('text').forEach(t => t.remove()); cadre(S, 0, 264);
  const etiqs = () => [...H.g.querySelectorAll('.hmin')]; H.minute = (m, fin) => { m0(m, fin); const t = etiqs().pop(), f = m/60*2*Math.PI; t.setAttribute('x', 170 + 120*Math.sin(f)); t.setAttribute('y', 134 - 117*Math.cos(f) + 6); t.setAttribute('font-size', 19); return H; };
  H.dans = (q, n, mot) => { const f = (q + .5)/n*2*Math.PI, d = n === 2 ? 50 : 58; const t = tx(170 + d*Math.sin(f), 134 - d*Math.cos(f) + 7, mot, 'etiq', n > 4 ? 13 : 20); S.svg.append(t); return t; };
  S.svg.append(H.g); return H; }
/* l'aiguille avance de 5 en 5 : c'est lui qui la pousse, le compte s'écrit à mesure */
function c01_avance(S, H, but, max){ let k = 0, c = true; const out = h('output', {id:'nparts'}), moins = h('button', {class:'rond', id:'moins', 'aria-label':'5 minutes de moins'}, '−5'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'5 minutes de plus'}, '+5');
  $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, 'minutes')), plus)); $('vif').className = '';
  const set = x => { k = Math.max(0, Math.min(max/5, x)); H.aiguille(k/12); H.balaye(k/12); out.textContent = 5*k; moins.disabled = !c || k <= 0; plus.disabled = !c || 5*k >= max; S.vif(k ? c01_cinq(5*k) : 'Départ : 0'); };
  moins.onclick = () => set(k - 1); plus.onclick = () => set(k + 1); set(0);
  const A = {pont:true, m:() => 5*k, ok:() => 5*k === but, gagne(){ set(but/5); }, rate(){ set(but/5 - 1); }, hasard(){ set(Math.floor(Math.random()*(max/5 + 1))); }, fige(){ c = false; set(k); }}; S.at = A; return A; }
/* un carré de chocolat coupé en 4 : en petits carrés, ou en triangles. La forme change, pas le quart. */
function c01_carre(sorte, pris){ const x = 95, y = 26, c = 150, m = c/2, P = sorte === 'triangles' ? [[[0, 0], [c, 0], [m, m]], [[c, 0], [c, c], [m, m]], [[c, c], [0, c], [m, m]], [[0, c], [0, 0], [m, m]]] : [[[0, 0], [m, 0], [m, m], [0, m]], [[m, 0], [c, 0], [c, m], [m, m]], [[0, m], [m, m], [m, c], [0, c]], [[m, m], [c, m], [c, c], [m, c]]];
  const g = s('g', {class:'c01carre'}), C = {g, C:[]}; P.forEach((L, i) => { const p = s('g', {class:'part'}, s('path', {d:'M' + L.map(q => `${x + q[0]},${y + q[1]}`).join(' L') + 'Z', class:'corps'})); prendre(p, i === pris); g.append(p); C.C.push([x + L.reduce((t, q) => t + q[0], 0)/L.length, y + L.reduce((t, q) => t + q[1], 0)/L.length]); });
  C.num = () => C.C.forEach((q, i) => g.append(tx(q[0], q[1] + 7, i + 1, 'numero', 20))); return C; }
/* la preuve : on recopie la part orange, bout à bout, sous la tablette */
function c01_copies(S, F, n, y){ const X = F.parts.find(q => q.classList.contains('pris')), w = X.w; for(let i = 0; i < n; i++) S.svg.append(s('rect', {x:F.o.x + i*w + 1.5, y, width:w - 3, height:24, rx:4, class:'c01copie'}), tx(F.o.x + (i + .5)*w, y + 18, i + 1, 'etiq', 15)); }
/* des bonbons à donner, un par un */
function c01_bonbons(S, N, g){ const sv = S.svg, z = s('g'), cx = i => 170 + (i - (g - 1)/2)*Math.min(78, 310/g), a = [], cnt = Array(g).fill(0); let libre = true, montre = -1; cadre(S, 0, 252); sv.append(z); for(let i = 0; i < g; i++){ const x = ami(cx(i), 206, COL[i % 4]); a.push(x); sv.append(x.g); x.g.style.pointerEvents = 'none'; }
  sv.append(tx(cx(0), 243, 'toi', 'etiq', 15)); const reste = () => N - cnt.reduce((x, y) => x + y, 0);
  const bon = (x, y, o) => s('g', {class:'c01bon' + (o ? ' pris' : '')}, s('path', {d:`M${x - 7},${y} l-7,-6 v12 Z M${x + 7},${y} l7,-6 v12 Z`, class:'c01b'}), s('circle', {cx:x, cy:y, r:8.5, class:'c01b'}));
  const calme = () => a.forEach(x => x.hum('neutre').dit(''));
  const maj = () => { z.textContent = ''; const r = reste(); for(let i = 0; i < r; i++) z.append(bon(170 + (i % 6 - 2.5)*38, 18 + 24*Math.floor(i/6), false));
    for(let i = 0; i < g; i++){ const w = Math.min(70, 310/g - 8), q = s('g', {class:'c01clic', role:'button', 'aria-label':'Donner un bonbon'}, s('rect', {x:cx(i) - w/2, y:84, width:w, height:148, rx:12, class:'c01boite'})); q.addEventListener('click', () => { if(!libre || !reste()) return; cnt[i]++; calme(); maj(); }); z.append(q);
      for(let j = 0; j < cnt[i]; j++){ const b = bon(cx(i) + (cnt[i] > 4 ? (j % 2 ? 16 : -16) : 0), 174 - 23*(cnt[i] > 4 ? Math.floor(j/2) : j), montre === i); b.addEventListener('click', e => { e.stopPropagation(); if(!libre) return; cnt[i]--; calme(); maj(); }); z.append(b); } } };
  sv.classList.add('touche'); maj();
  const A = {pont:true, reste, cnt, ok:() => !reste() && cnt.every(x => x === N/g), gagne(){ cnt.fill(N/g); calme(); maj(); }, rate(){ cnt.fill(N/g); cnt[0]++; cnt[g - 1]--; maj(); }, hasard(){ cnt.fill(0); for(let i = 0; i < N; i++) cnt[Math.floor(Math.random()*g)]++; maj(); },
    plainte(){ const m = Math.min(...cnt), M = Math.max(...cnt); if(m < M){ a[cnt.indexOf(m)].hum('triste').dit('J’ai moins !'); a[cnt.indexOf(M)].hum('content'); } }, fige(){ libre = false; a.forEach(x => x.hum('content')); sv.classList.remove('touche'); }, orange(i){ montre = i; maj(); }}; S.at = A; return A; }
const c01_gateaux = (S, a, b) => { const A = pizza({cx:88, cy:92, r:72, n:a}), B = pizza({cx:252, cy:92, r:72, n:b}); cadre(S, 0, 226); S.svg.append(A.g, B.g, fsvg(88, 196, 1, a), fsvg(252, 196, 1, b)); [A, B].forEach(X => { prendre(X.parts[0]); X.sors(X.parts[0]); }); return [A, B]; };
/* QD du moteur, écrit ici parce que ce chapitre est chargé avant lui */
const c01_QD = (idee, page, f) => Object.assign(S => f(S), {idee, page});
const c01_mini = (n, ineg) => { let x = 0; const W = ineg || Array(n).fill(1/n); return `<svg viewBox="0 0 200 34" width="200" height="34" style="display:block;margin-top:8px" aria-hidden="true">` + W.map((w, i) => { const r = `<rect x="${(x + 1).toFixed(1)}" y="1" width="${(200*w - 2).toFixed(1)}" height="32" rx="4" style="fill:var(${i ? '--choco' : '--pris'})"/>`; x += 200*w; return r; }).join('') + '</svg>'; };
/* le pont : « ✓ Juste » dès que le dessin est bon ; et l'aide numérote TOUTES les parts de l'exemple, pas seulement l'orange */
{ const avant = pDessin; pDessin = (sp, B) => { const R = avant(sp, B); if(sp.c01){ const n0 = R.g.querySelectorAll('.part'); R.num = () => { const F = sp.type === 'pizza' ? pizza({cx:B.x + B.w/2, cy:B.y + B.h/2, r:Math.min(B.h/2, B.w/2) - 2, n:sp.b}) : barre({x:B.x, y:B.y, w:B.w, h:B.h, n:sp.b}); if(n0.length) F.parts.forEach((p, i) => R.g.append(tx(p.cx, p.cy + 6, i + 1, 'etiq pnum' + (i < sp.a ? ' on' : ''), 16))); }; } return R; }; }
const c01_pont = T => { const f0 = pont(T), f = async S => { const b0 = S.bouton; S.bouton = async l => { const at = S.at; await b0(l); if(l === 'Valider' && at && at.ok && at.ok()) flash(); }; try { await f0(S); } finally { S.bouton = b0; } }; return Object.assign(f, {id:f0.id, pont:f0.pont}); };
/* le Coup d'œil : deux dessins toujours coupés (on peut compter), ou un dessin et une écriture. La raison compte les parts des deux côtés. */
const c01_F = (t, a, b) => ({type:t, a, b, n:b});
const c01_paires = () => { const mot = {pizza:'La pizza', barre:'La tablette', ecrit:'La fraction écrite'}, dit = x => x.type === 'ecrit' ? `L’écriture dit : coupé en ${x.b}, ${plu(x.a, 'part')}.` : `${mot[x.type]} : coupée en ${x.b}, ${plu(x.a, 'part')} orange.`;
  const L = [[['pizza', 1, 2], ['barre', 1, 2]], [['pizza', 1, 3], ['barre', 1, 3]], [['barre', 1, 4], ['pizza', 1, 4]], [['barre', 1, 5], ['ecrit', 1, 5]], [['pizza', 1, 6], ['ecrit', 1, 6]], [['ecrit', 1, 8], ['pizza', 1, 8]], [['ecrit', 2, 3], ['barre', 2, 3]],
    [['pizza', 1, 4], ['barre', 1, 3]], [['pizza', 1, 3], ['barre', 1, 2]], [['barre', 1, 6], ['pizza', 1, 5]], [['ecrit', 1, 4], ['pizza', 1, 5]], [['ecrit', 1, 3], ['barre', 1, 4]], [['ecrit', 1, 3], ['barre', 2, 3]], [['barre', 1, 8], ['pizza', 1, 6]], [['ecrit', 1, 2], ['pizza', 1, 3]]];
  return L.map(([p, q]) => { const g = c01_F(...p), d = c01_F(...q), ok = p[1] === q[1] && p[2] === q[2]; d.c01pq = `${dit(g)} ${dit(d)} ` + (ok ? `C’est ${nom(p[1], p[2])} des deux côtés.` : p[2] === q[2] ? 'Pas le même nombre de parts prises : pas la même fraction.' : 'Pas le même nombre de parts en tout : pas la même fraction.'); return {g, d, pareil:ok}; }); };
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c01pq ? p.d.c01pq : avant(p); }
lexAjoute('egales', 'égales', 'Des parts égales', 'Des parts pareilles : toutes de la même taille. Personne n’a moins.', ['b', 4, 0]);

const C1 = [
  /* 1. Ce que tout le monde sait déjà : plus on est, moins on a. */
  sc([p('A', 'Amis à gauche', 2, 6, 2), p('B', 'Amis à droite', 2, 6, 4)], async (S, v) => { c01_seul(S); cadre(S, 2, 240);
    const A = pizza({cx:88, cy:88, r:70}), B = pizza({cx:252, cy:88, r:70}), pt = Math.min(v.A, v.B), gd = Math.max(v.A, v.B); S.svg.append(A.g, B.g);
    amisRang(S, v.A, 88, 194, 150, 44); amisRang(S, v.B, 252, 194, 150, 44);
    S.svg.append(tx(88, 232, 'à ' + v.A, 'etiq', 20), tx(252, 232, 'à ' + v.B, 'etiq', 20));
    await quest(S, {q:'Même pizza. Où ta part est-elle la plus grosse ?', opts:['À ' + v.A, 'À ' + v.B, 'Pareil'], bon:'À ' + pt,
      apres:async () => { await S.wait(300); A.coupe(v.A); await S.wait(600); B.coupe(v.B); await S.wait(600); [A, B].forEach(P => { prendre(P.parts[0]); P.sors(P.parts[0]); }); await S.wait(400); },
      oui:'Plus on est nombreux, plus la part est petite.',
      non:r => r === 'Pareil' ? `La pizza est la même. Mais ta part change : à ${gd}, elle est plus petite. Plus on est nombreux, plus la part est petite.` : `À ${gd}, on coupe en ${gd}. Regarde l’orange : ta part est plus petite. Plus on est nombreux, plus la part est petite.`});
  }, v => differents(v, 'A', 'B', 6)),
  /* 2. Partager à 2 : il coupe lui-même. Si ce n'est pas égal, quelqu'un se plaint. Puis l'écriture se fabrique : le bas (on a coupé en 2), le haut (il prend 1 part). */
  sc([po('aide', 'Le repère du milieu apparaît', ['apres', 'debut', 'jamais'], 'apres', x => ({apres:'après 2 essais', debut:'tout de suite', jamais:'jamais'})[x])], async (S, v) => { c01_seul(S); cadre(S, 4, 264);
    const o = {x:20, y:70, w:300, h:70}, F = barre(o), a = [ami(95, 222, COL[0]), ami(245, 222, COL[1])], sv = S.svg;
    const bord = (x, d) => s('path', {d:`M${x},${o.y - 5} l${7*d},8 l${-7*d},8 l${7*d},8 l${-7*d},8 l${7*d},8 l${-7*d},8 l${7*d},8 l${-7*d},8 l${7*d},8 l${-7*d},8 V${o.y + o.h + 5} H${x - 14*d} V${o.y - 5} Z`, class:'c01papier'});
    const papier = s('g', null, bord(30, 1), bord(310, -1), tx(170, o.y + 44, 'CHOCOLAT', 'c01mot', 25));
    const k = c01_couteau(o.y, o.h), dans = k.querySelector('.c01dans'); dans.classList.add('c01bouge');
    const milieu = s('line', {x1:170, y1:o.y + o.h + 3, x2:170, y2:o.y + o.h + 17, class:'repere', opacity:v.aide === 'debut' ? 1 : 0});
    sv.append(F.g, papier, milieu, k, a[0].g, a[1].g);
    let pos = .27, actif = true, essais = 0;
    const place = () => k.setAttribute('transform', `translate(${o.x + o.w*pos},0)`); place();
    S.glisse(x => { if(!actif) return; dans.classList.remove('c01bouge'); pos = Math.min(.94, Math.max(.06, (x - o.x)/o.w)); if(Math.abs(pos - .5) < .035) pos = .5; place(); });
    const but = 'Une tablette de chocolat. Vous êtes 2. Glisse le couteau, puis coupe.'; S.ask(but);
    for(;;){ await S.bouton('Couper'); actif = false; essais++; c01_net();
      papier.style.opacity = 0; F.draw([0, pos, 1]); k.style.opacity = 0; milieu.setAttribute('opacity', 0); await S.wait(250);
      bouge(F.parts[0], -7, 58); bouge(F.parts[1], 7, 58); a[0].va(F.parts[0].cx - 7); a[1].va(F.parts[1].cx + 7); await S.wait(750);
      if(pos === .5){ a.forEach(x => x.hum('content')); break; }
      const petit = pos < .5 ? 0 : 1; a[petit].hum('triste').dit('J’ai moins !'); a[1 - petit].hum('content');
      S.note('Pas encore. Les 2 parts ne sont pas égales : un morceau est plus petit.', true); await S.suite('Réessayer'); c01_net();
      a[0].va(95); a[1].va(245); a.forEach(x => x.hum('neutre').dit('')); F.coupe(1); papier.style.opacity = 1; k.style.opacity = 1; actif = true; const aide = v.aide === 'debut' || essais >= 2 && v.aide !== 'jamais'; if(aide) milieu.setAttribute('opacity', 1);
      S.ask(aide ? 'Coupe juste au milieu : sur le petit trait vert.' : but); }
    k.remove(); milieu.remove(); papier.remove(); sv.classList.remove('drag'); sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; cadre(S, 112, 252);
    S.ask('Partage juste : 2 parts <b>égales</b>.'); S.note('Oui. Égales, ça veut dire pareilles. Chacun a la moitié.'); await S.suite(); c01_net();
    $('vif').className = 'gros'; S.vif(c01_leg('', 2, 'coupé en 2 parts égales')); sv.classList.add('touche'); S.cible = {k:1};
    S.ask('On l’écrit avec des nombres. En bas : 2, car il y a 2 parts égales. Touche une part : la tienne.');
    await new Promise(res => { F.touche = part => { F.touche = null; prendre(part); res(); }; }); sv.classList.remove('touche');
    S.vif(c01_leg(1, 2, '1 part sur 2')); S.ask('En haut : 1, car tu prends 1 part.'); S.note('Ça se lit : <b>un demi</b>. Un demi, c’est la moitié.'); await S.suite();
  }),
  /* 3. Des amis arrivent : il recoupe chaque part. À 4, un quart, c'est la moitié d'une moitié. */
  sc([p('P', 'Personnes au départ', 1, 4, 2), p('m', 'Chaque part recoupée en', 2, 3, 2)], async (S, v) => { c01_seul(S); cadre(S, 6, 232);
    const T = v.P*v.m, arr = T - v.P, F = barre({x:20, y:20, w:300, h:70}); let cuts = Array.from({length:v.P + 1}, (_, i) => i/v.P);
    F.draw(cuts); S.svg.append(F.g); const a = amisRang(S, T, 170, 188, 300); S.svg.classList.add('touche');
    S.ask(`${arr} ami${arr > 1 ? 's arrivent' : ' arrive'}. Vous êtes ${T}. Touche une part pour la recouper.`);
    await new Promise(res => { F.touche = part => { const w = cuts[part.i + 1] - cuts[part.i]; if(w < 1/v.P - 1e-9){ S.ask('Celle-là est déjà recoupée. Touche une grande part.'); return; }
      const plus = []; for(let j = 1; j < v.m; j++) plus.push(cuts[part.i] + w*j/v.m); cuts.splice(part.i + 1, 0, ...plus); F.draw(cuts); const m = cuts.length - 1; if(m === T){ a.forEach(x => x.hum('neutre').dit('')); res(); return; }
      a.forEach((x, i) => x.hum(i >= m ? 'triste' : 'neutre').dit('')); a[T - 1].dit('Et moi ?'); S.ask(`${m} morceaux pour ${T}, et pas égaux. Ce n’est pas encore juste. Recoupe une autre grande part.`); }; });
    F.touche = null; S.svg.classList.remove('touche'); await S.wait(450);
    F.parts.forEach((part, i) => bouge(part, a[i].x - part.cx, 76)); await S.wait(750); a.forEach(x => x.hum('content')); cadre(S, 86, 216); prendre(F.parts[0]);
    $('vif').className = 'gros'; S.vif(c01_leg(1, '', '1 part pour toi'));
    await quest(S, {q:`Partage juste : ${T} parts égales. Et en bas, quel nombre ?`, opts:trois(String(T), String(v.P), '1', String(T + 1)).sort((x, y) => x - y), bon:String(T), apres:() => S.vif(c01_leg(1, T, `1 part sur ${T}`)),
      oui:`${T} parts égales : ${T} en bas. Ça se lit : <b>${nom(1, T)}</b>.` + (T === 4 ? ' « Quart » ressemble à « quatre ».' : ''),
      non:r => `En bas : toutes les parts égales. Il y en a ${T}. Ça se lit : <b>${nom(1, T)}</b>.` + (T === 4 ? ' « Quart » ressemble à « quatre ».' : '')});
  }),
  /* Un quart de quoi ? Une grande et une petite pizza : même nom, pas autant à manger. « Un quart » n'est pas une taille. */
  sc([p('n', 'Les deux pizzas coupées en', 2, 8, 4)], async (S, v) => { c01_seul(S); cadre(S, -8, 184); const n = v.n, N = nom(1, n), A = pizza({cx:92, cy:86, r:74}), B = pizza({cx:262, cy:86, r:38}); S.svg.append(A.g, B.g, tx(262, 178, 'la petite', 'etiq doux', 16), tx(92, 179, 'la grande', 'etiq doux', 16));
    await quest(S, {q:`${Maj(N)} de la grande pizza, ou ${N} de la petite. Où manges-tu le plus ?`, opts:[{h:'La\u00a0grande', v:'La grande'}, {h:'La\u00a0petite', v:'La petite'}, 'Pareil'], bon:'La grande',
      apres:async () => { await S.wait(300); A.coupe(n); B.coupe(n); await S.wait(600); [A, B].forEach(P => { prendre(P.parts[0]); P.sors(P.parts[0]); }); await S.wait(300); },
      oui:'La grande pizza est plus grosse. Alors sa part est plus grosse aussi.', non:r => r === 'Pareil' ? 'Regarde les deux parts orange. Elles ont le même nom, mais pas la même taille. Grande pizza : grosse part.' : 'Regarde les deux parts orange. Celle de la petite pizza est plus petite.'});
    await quest(S, {q:'La part orange de la petite pizza, comment elle s’appelle ?', opts:[{h:`${Maj(N)} aussi`, v:'b'}, {h:'Un demi-morceau', v:'x1'}, {h:`Pas ${N} : elle est trop petite`, v:'x2'}],
      oui:`${n} parts égales, 1 prise. C’est ${N} de la petite pizza.`, non:() => `La taille ne compte pas. Compte : ${n} parts égales, 1 prise. C’est ${N} de la petite pizza.`});
    S.ask(`${Maj(N)}, ce n’est pas une taille.`); S.note(`C’est 1 part sur ${n} parts égales. Pour savoir si c’est gros, on demande : « ${N} de quoi ? »`); await S.suite();
  }, undefined, 'tout'),
  /* 4. Il choisit le nombre de parts. Puis il coupe vraiment en 3, avec deux couteaux : « égales », ça demande un effort. */
  sc([p('N', 'Nombre de personnes', 2, 6, 3)], async (S, v) => { c01_seul(S); cadre(S, 6, 232);
    const N = v.N, F = barre({x:20, y:20, w:300, h:70}); S.svg.append(F.g); const a = amisRang(S, N, 170, 188, 300, 100), X0 = a.map(x => x.x);
    const but = `Vous êtes ${N}. Choisis le nombre de parts. Chacun doit en avoir une.`; S.ask(but); S.cible = {n:N};
    const c = S.compteur({min:1, max:12, val:1, on:n => F.coupe(n)});
    for(;;){ await S.bouton('Partager'); c.bloque(true); const n = c.val, q = Math.floor(n/N);
      if(n >= N){ F.parts.forEach((part, i) => { if(i < N*q){ const j = Math.floor(i/q); bouge(part, a[j].x + (i % q - (q - 1)/2)*part.w - part.cx, 76); } }); await S.wait(750); }
      else { F.parts.forEach((part, i) => { bouge(part, 0, 76); a[i].va(part.cx); }); a.slice(n).forEach((x, i) => x.va(312 - (N - n - 1 - i)*42)); await S.wait(750); }
      if(n === N){ a.forEach(x => x.hum('content')); break; }
      if(n < N){ a.forEach((x, i) => x.hum(i < n ? 'content' : 'triste')); a[N - 1].dit('Et moi ?'); S.note(`Pas encore. ${plu(n, 'part')} pour ${N} : ${N - n > 1 ? N - n + ' n’ont rien' : 'il y en a un qui n’a rien'}.`, true); }
      else if(n % N === 0){ a.forEach(x => x.hum('content')); S.note(`C’est juste aussi : ${q} parts chacun. Essaie avec 1 seule part chacun.`, true); }
      else S.note(`Pas encore. ${n} parts pour ${N} : il en reste ${n - N*q} en haut, pour personne.`, true);
      await S.suite('Réessayer'); c01_net(); $('outils').hidden = false; a.forEach((x, i) => x.va(X0[i]).hum('neutre').dit('')); F.coupe(n); c.bloque(false); S.ask(but); }
    c01_outils(); cadre(S, 86, 216); prendre(F.parts[0]); $('vif').className = 'gros'; S.vif(c01_leg(1, N, nom(1, N)));
    S.ask(`Partage juste : ${N} parts égales.`); S.note(`Oui. Chacun a <b>${nom(1, N)}</b>.` + (N === 3 ? ' « Tiers » ressemble à « trois ».' : '')); await S.suite();
    c01_vide(S); const A = c01_couteaux(S, N, Array.from({length:N - 1}, (_, i) => (i + 1)/N*.62 + .04*(i % 2)));
    await c01_coupeEssai(S, A, N, `Cette fois, c’est toi qui coupes. ${N > 2 ? 'Glisse les ' + (N - 1) + ' couteaux' : 'Glisse le couteau'} pour faire ${N} parts égales.`);
    S.ask(`${N} parts égales.`); S.note(`Oui. Chaque morceau, c’est ${nom(1, N)}. Si un morceau était plus petit, ce ne serait plus ${nom(1, N)}.`); await S.suite();
  }),
  /* 5. Le piège, vécu avec les doigts : plus le nombre du bas monte, plus la part rapetisse. Et la règle des noms, sous ses yeux. */
  sc([p('max', 'Nombre de parts au maximum', 4, 12, 12)], async (S, v) => { c01_seul(S); cadre(S, 14, 176); const mx = v.max;
    const F = barre({x:20, y:24, w:300, h:76}), noms = s('g'); S.svg.append(F.g, noms); S.cible = {n:mx}; $('vif').className = 'gros';
    const liste = n => { noms.textContent = ''; [['2', 'demi', n === 2], ['3', 'tiers', n === 3], ['4', 'quart', n === 4], [n > 4 ? String(n) : '5, 6, 7…', '…ième', n > 4]].forEach(([k, t, ici], i) => { const x = 20 + i*76; noms.append(s('g', {class:'c01nomb' + (ici ? ' c01ici' : '')}, s('rect', {x, y:118, width:70, height:48, rx:9})), tx(x + 35, 138, k, 'etiq fb', 17), tx(x + 35, 158, t, 'etiq', 16)); }); };
    const ieme = n => nom(1, n).replace(/ième$/, '<u>ième</u>');
    S.ask(`Appuie sur + jusqu’à ${mx}. Regarde la part orange.`);
    await new Promise(res => { S.compteur({min:2, max:mx, val:2, on:n => { F.coupe(n); prendre(F.parts[0]); liste(n); S.vif(`${fr(1, n)}${ieme(n)}`); if(n > 2) S.ask(n < mx ? `Coupé en ${n}. La part orange rapetisse. Continue jusqu’à ${mx}.` : `Coupé en ${mx}.`, true); if(n === mx) res(); }}); });
    c01_outils(); S.cible = null;
    await quest(S, {q:`Coupé en ${mx} : ${nom(1, mx)}. Et si on coupait en 20, la part serait…`, opts:['Encore plus petite', 'Plus grosse', 'Pareille'], bon:'Encore plus petite', apres:() => { F.coupe(20); prendre(F.parts[0]); noms.textContent = ''; $('vif').textContent = ''; },
      oui:'On peut toujours couper plus : 20, 50, 100… Plus le nombre du bas est grand, plus la part est petite.', non:() => 'Regarde : coupée en 20, la part est toute mince. 20, c’est un grand nombre. Mais ça fait beaucoup de parts, donc des petites parts.'});
    F.coupe(9); prendre(F.parts[0]); liste(0);
    await quest(S, {q:'Regarde les noms. Après 4, on ajoute « ième » au nombre. Coupé en 9, une part s’appelle…', opts:[{h:'un neuvième', v:'b'}, {h:'un neuf', v:'x1'}, {h:'un quart', v:'x2'}], apres:() => liste(9),
      oui:'Neuf, neuvième. Cinq, cinquième. Seuls demi, tiers et quart ont un nom spécial.', non:r => r === 'x1' ? 'Il manque la fin du mot. Neuf : un neuvième.' : 'Un quart, c’est quand on coupe en 4. Coupé en 9 : un neuvième.'});
  }),
  /* Il écrit lui-même la fraction d'un dessin : le bas, le haut. Une fois avec 2 parts : le haut n'est pas toujours 1. Le mot « fraction » arrive ici. */
  sc([p('b1', 'Pizza coupée en', 2, 10, 5), p('b2', 'Tablette coupée en', 3, 8, 3), p('a2', 'Tablette : parts orange', 1, v => v.b2 - 1, 2)], async (S, v) => {
    for(const [forme, a, b, q] of [['pizza', 1, v.b1, 'À toi d’écrire. La part orange de cette pizza, c’est quelle fraction ?'], ['barre', v.a2, v.b2, `Et là ? ${plu(v.a2, 'part')} orange.`]]){ c01_vide(S); let F;
      if(forme === 'pizza'){ cadre(S, 6, 166); F = pizza({cx:170, cy:86, r:74, n:b}); } else { cadre(S, 30, 140); F = barre({x:20, y:44, w:300, h:80, n:b}); } S.svg.append(F.g); F.parts.forEach((part, i) => prendre(part, i < a));
      const A = c01_ecris(S, a, b);
      await essaie(S, A, {but:forme === 'pizza' ? 'À toi d’écrire la part orange. En bas : toutes les parts.' : q, nomme:A.dit, indice:() => { if(!F.num){ F.num = true; c01_num(S, F); } return `En bas, toutes les parts : ${b}. En haut, les orange : ${a}.`; }, montre:`${b} parts en tout : ${b} en bas. ${plu(a, 'part')} orange : ${a} en haut.`});
      c01_outils(); S.vif(c01_leg(a, b, nom(a, b))); if(!F.num) c01_num(S, F); S.ask(`${plu(a, 'part')} sur ${b}.`); S.note(`Oui. Ça se lit : <b>${nom(a, b)}</b>.` + (a > 1 ? ` Le haut a changé : tu prends ${a} parts.` : '')); await S.suite(); }
    c01_net(); S.ask('Ces nombres à deux étages s’appellent des <b>fractions</b>.'); S.note('En bas : en combien de parts égales on coupe. En haut : combien de parts on prend.' ); await S.suite();
  }, undefined, 'ecrire'),
  /* 6. Le même piège, maintenant avec les écritures seules. Deux objets différents. */
  sc(['Les deux pizzas', p('b1', 'Première pizza coupée en', 2, 12, 4), p('b2', 'Deuxième pizza coupée en', 2, 12, 8), 'Les deux tablettes', p('b3', 'Première tablette coupée en', 2, 12, 6), p('b4', 'Deuxième tablette coupée en', 2, 12, 3)], async (S, v) => {
    const op = (b, quoi) => ({h:`${fr(1, b)} de ${quoi}<span class="c01nom">${nom(1, b)}</span>`, v:String(b)}), non = (b, quoi) => () => `${Math.max(...b)} est un plus grand nombre. Mais coupée en ${Math.max(...b)}, ${quoi} donne des parts plus petites.`;
    c01_seul(S); cadre(S, 10, 210); const P = pizza({cx:170, cy:110, r:86}); S.svg.append(P.g);
    await quest(S, {q:'Une pizza. Tu as très faim. Tu prends…', opts:[op(v.b1, 'pizza'), op(v.b2, 'pizza')], bon:String(Math.min(v.b1, v.b2)), apres:async () => { P.g.remove(); c01_gateaux(S, v.b1, v.b2); await S.wait(300); },
      oui:`Coupée en ${Math.max(v.b1, v.b2)}, les parts sont plus petites.`, non:non([v.b1, v.b2], 'la pizza')});
    c01_vide(S); cadre(S, 60, 220); const T = barre({x:20, y:104, w:300, h:70}); S.svg.append(T.g);
    await quest(S, {q:'Une tablette. La plus grosse part :', opts:[op(v.b3, 'tablette'), op(v.b4, 'tablette')], bon:String(Math.min(v.b3, v.b4)), apres:() => { T.g.remove(); cadre(S, 8, 178); [v.b3, v.b4].forEach((b, i) => { const U = barre({x:20, y:20 + i*84, w:250, h:60, n:b}); prendre(U.parts[0]); S.svg.append(U.g, fsvg(305, 47 + i*84, 1, b)); }); },
      oui:`En ${Math.max(v.b3, v.b4)} parts, chaque part est plus petite qu’en ${Math.min(v.b3, v.b4)}.`, non:non([v.b3, v.b4], 'la tablette')});
  }, v => { differents(v, 'b1', 'b2', 12); differents(v, 'b3', 'b4', 12); }),
  /* 7. « Égales » : 4 morceaux ne font pas des quarts s'ils ne sont pas pareils. */
  sc([p('n', 'Nombre de parts', 2, 6, 4)], async (S, v) => { c01_seul(S); cadre(S, 24, 236);
    const n = v.n, eq = Array.from({length:n + 1}, (_, i) => i/n), poids = Array.from({length:n}, (_, i) => .52 + .96*i/(n - 1)), ineg = [0]; poids.forEach(w => ineg.push(ineg[ineg.length - 1] + w/n)); ineg[n] = 1;
    const haut = Math.random() < .5, bon = haut ? 'A' : 'B';
    const A = barre({x:52, y:32, w:268, h:56}).draw(haut ? eq : ineg), B = barre({x:52, y:138, w:268, h:56}).draw(haut ? ineg : eq);
    S.svg.append(A.g, B.g, tx(26, 68, 'A', 'etiq', 24), tx(26, 174, 'B', 'etiq', 24)); prendre(A.parts[0]); prendre(B.parts[0]);
    await quest(S, {q:`Une seule montre ${frp(1, n, '.')} Laquelle ?`, opts:['A', 'B'], bon, apres:() => { c01_copies(S, A, n, 94); c01_copies(S, B, n, 200); },
      oui:`On recopie ${n} fois la part orange. En ${bon}, ça remplit pile la tablette : ${n} parts <b>égales</b>.`, non:r => `On recopie ${n} fois la part orange. En ${r}, ça ne remplit pas la tablette. Les parts ne sont pas égales : ce n’est pas ${nom(1, n)}.`});
  }),
  /* Quart ou pas quart ? Quatre pièges différents, un par un. Puis il répare un mauvais partage, et il finit la phrase. */
  sc([], async S => { const QP = [{h:'Un quart', v:'o'}, {h:'Pas un quart', v:'n'}];
    const L = shuffle([
      {bon:'n', f(){ cadre(S, 20, 130); const F = barre({x:20, y:30, w:300, h:56}).draw([0, .4, .6, .8, 1]); prendre(F.parts[0]); S.svg.append(F.g); return () => { cadre(S, 20, 130); S.svg.append(s('rect', {x:21.5, y:92, width:117, height:24, rx:4, class:'c01copie'}), s('rect', {x:141.5, y:92, width:117, height:24, rx:4, class:'c01copie'}), tx(80, 110, 1, 'etiq', 15), tx(200, 110, 2, 'etiq', 15)); }; }, t:'Il y a 4 morceaux, mais pas égaux. La part orange est trop grosse : 2 copies remplissent presque tout.'},
      {bon:'o', f(){ cadre(S, 16, 186); const C = c01_carre('triangles', 1); S.svg.append(C.g); return C.num; }, t:'4 parts égales, en triangles. La forme ne compte pas. 1 part sur 4 : un quart.'},
      {bon:'n', f(){ cadre(S, 20, 130); const F = barre({x:20, y:42, w:300, h:66, n:3}); prendre(F.parts[0]); S.svg.append(F.g); return () => c01_num(S, F); }, t:'Les parts sont égales, mais il y en a 3. C’est un tiers.'},
      {bon:'o', f(){ cadre(S, 16, 186); const C = c01_carre('carres', 2); S.svg.append(C.g); return C.num; }, t:'4 parts égales, en carrés. N’importe laquelle des 4 est un quart.'}]);
    for(let i = 0; i < L.length; i++){ c01_vide(S); const fin = L[i].f(); await quest(S, {q:i ? 'Et là ? La part orange, c’est…' : 'Quart ou pas quart ? La part orange, c’est…', opts:QP, bon:L[i].bon, apres:fin, oui:L[i].t}); }
    c01_vide(S); const A = c01_couteaux(S, 4, [.14, .46, .8]); await c01_coupeEssai(S, A, 4, 'Ce partage n’est pas juste. Répare-le : glisse les couteaux pour faire des quarts.');
    S.ask('Réparé : 4 parts égales.'); prendre(A.F.parts[0]); S.note('Oui. Maintenant, chaque morceau est un quart.'); await S.suite(); c01_net();
    await quest(S, {q:'Finis la phrase. Un quart, c’est…', opts:[{h:'1 part, quand on coupe en 4 parts égales', v:'b'}, {h:'1 morceau, quand il y a 4 morceaux', v:'x1'}, {h:'4 parts égales', v:'x2'}],
      oui:'4 parts, et égales. Il faut les deux.', non:r => r === 'x1' ? 'Il manque un mot : égales. Avec 4 morceaux pas pareils, ce n’est pas un quart.' : '4 parts égales, c’est toute la tablette. Un quart, c’est 1 seule de ces parts.'});
  }, undefined, 'pasquart'),
  /* 8. L'heure. L'aiguille fait un tour (60 minutes). Il coupe l'heure en 2 lui-même, puis il avance l'aiguille jusqu'au trait : 30. */
  sc([], async S => { c01_seul(S); let H = c01_horloge(S); H.aiguille(0); $('vif').className = 'gros';
    S.ask('Tu dis déjà « un quart d’heure ». On va voir d’où ça vient.'); await S.suite();
    S.ask('La grande aiguille compte les minutes. Fais-lui faire un tour.'); await S.bouton('Faire un tour');
    for(let m = 5; m <= 60; m += 5){ H.aiguille(m/60); H.balaye(m/60); H.minute(m, m === 60); S.vif(m + ' minutes'); await S.wait(260); }
    S.ask('Un tour complet : <b>60 minutes</b>.'); S.note('60 minutes, c’est <b>1 heure</b>. Autour de l’horloge, ce sont les minutes.'); await S.suite();
    c01_vide(S); H = c01_horloge(S); const zone = s('g'), sv = S.svg; let m = 40, libre = true, bas = false; H.minute(60, true); sv.append(zone);
    const maj = () => { H.balaye(m/60); zone.textContent = ''; const f = m/60*2*Math.PI, x = 170 + 97*Math.sin(f), y = 134 - 97*Math.cos(f); H.g.append(zone); zone.append(s('line', {x1:170, y1:134, x2:170, y2:37, class:'hcoupe'}), s('line', {x1:170, y1:134, x2:x, y2:y, class:'hcoupe'}), s('circle', {cx:x, cy:y, r:13, class:'c01bout'})); }; maj();
    const va = e => { const q = ptSvg(sv, e), an = Math.atan2(q.x - 170, 134 - q.y); m = Math.max(5, Math.min(55, Math.round(((an < 0 ? an + 2*Math.PI : an)/(2*Math.PI))*12)*5)); maj(); };
    sv.classList.add('drag'); sv.onpointerdown = e => { if(!libre) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} va(e); }; sv.onpointermove = e => { if(bas && libre) va(e); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; };
    const A = {pont:true, ok:() => m === 30, gagne(){ m = 30; maj(); }, rate(){ m = 40; maj(); }, hasard(){ m = 5 + 5*Math.floor(Math.random()*11); maj(); }, fige(){ libre = false; zone.querySelector('circle').remove(); sv.classList.remove('drag'); sv.onpointerdown = sv.onpointermove = sv.onpointerup = null; }}; S.at = A;
    await essaie(S, A, {but:'Voici 1 heure. Coupe-la en 2 parts égales : glisse le rond bleu.', nomme:() => `Les 2 parts ne sont pas égales. La part orange est trop ${m > 30 ? 'grosse' : 'petite'}.`, indice:'Le trait doit aller tout droit : du haut jusqu’en bas.', montre:'Tout droit, du haut jusqu’en bas : 2 parts égales.'});
    H.balaye(0); H.coupe(2); zone.remove(); const V = c01_avance(S, H, 30, 60);
    await essaie(S, V, {but:'La moitié : combien de minutes ? Avance jusqu’au trait du bas.', nomme:() => `Tu es à ${V.m()} minutes. L’aiguille n’est pas sur le trait.`, indice:'Pars du haut. Avance de 5 en 5, et arrête-toi pile sur le trait du bas.', montre:'5, 10, 15, 20, 25, 30 : l’aiguille est sur le trait.'});
    c01_outils(); H.minutes(2); H.dans(1, 2, '30 min'); H.dans(0, 2, '30 min'); S.ask('Une demi-heure : <b>30 minutes</b>.'); S.note('Oui. Une moitié : 30 minutes. L’autre moitié : 30 aussi. 30 + 30 = 60.'); await S.suite();
  }),
  /* Le même geste qu'avec la tablette : recouper chaque moitié. Il compte les minutes d'une part, puis il vérifie que 4 parts font bien 60. */
  sc([], async S => { c01_seul(S); const sv = S.svg; let H = c01_horloge(S); H.coupe(2); H.minutes(2); const Z = s('g'), trait = f => { const x = 170 + 97*Math.sin(f*2*Math.PI), y = 134 - 97*Math.cos(f*2*Math.PI); H.g.append(s('line', {x1:170, y1:134, x2:x, y2:y, class:'hcoupe'})); }; sv.append(Z); sv.classList.add('touche'); S.cible = {k:1};
    S.ask('L’heure est coupée en 2. Recoupe chaque moitié : touche-les.'); let reste = 2;
    await new Promise(res => [0, 1].forEach(i => { const z = s('path', {d:arc(170, 134, 97, -Math.PI/2 + i*Math.PI, Math.PI/2 + i*Math.PI), class:'c01zone part'}); z.addEventListener('click', () => { z.remove(); trait(i ? .75 : .25); if(!--reste) res(); else S.ask('3 morceaux, pas égaux. Recoupe l’autre moitié.'); }); Z.append(z); }));
    sv.classList.remove('touche'); c01_vide(S); H = c01_horloge(S); H.coupe(4); H.minute(60, true); const V = c01_avance(S, H, 15, 60);
    await essaie(S, V, {but:'Voilà des quarts d’heure. Avance jusqu’au premier trait.', nomme:() => `Tu es à ${V.m()} minutes. L’aiguille n’est pas sur le premier trait.`, indice:'Le premier trait est à droite. Avance de 5 en 5 jusqu’à lui.', montre:'5, 10, 15 : l’aiguille est sur le premier trait.'});
    S.ask('Un quart d’heure : <b>15 minutes</b>.'); S.note('Oui. 5, 10, 15 : la première part est finie.'); await S.suite();
    c01_vide(S); H = c01_horloge(S); H.coupe(4); const Y = s('g'); S.svg.append(Y); S.svg.classList.add('touche'); S.cible = {k:4}; $('vif').className = 'gros'; let q = 0; const som = ['15', '15 + 15 = 30', '30 + 15 = 45', '45 + 15 = 60'];
    S.ask('Est-ce que 4 fois 15 minutes font bien 1 heure ? Touche les 4 parts.');
    await new Promise(res => [0, 1, 2, 3].forEach(i => { const z = s('path', {d:arc(170, 134, 97, -Math.PI/2 + i*Math.PI/2, i*Math.PI/2), class:'c01zone part'}); z.addEventListener('click', () => { if(z.classList.contains('pris')) return; z.classList.add('pris'); H.part(i, i + 1, 4); H.dans(i, 4, '15 min').style.pointerEvents = 'none'; S.vif(som[q++]); if(q === 4) res(); }); Y.append(z); }));
    S.svg.classList.remove('touche'); H.minutes(4); S.ask('4 parts de 15 minutes : 60 minutes.'); S.note('Oui. C’est bien 1 heure entière. Donc 1 part sur 4, un quart d’heure, c’est 15 minutes.'); await S.suite();
  }, undefined, 'quartheure'),
  /* 9. Dans sa vie : il le dit déjà tous les jours. L'horloge n'est plus coupée : c'est à lui d'y penser. */
  sc([po('n1', 'Première question : l’heure coupée en', HEURE, 4), po('n2', 'Deuxième question : l’heure coupée en', HEURE, 2)], async (S, v) => {
    for(const [n, phrase] of [[v.n1, d => `Le gâteau cuit ${d}. Combien de minutes ?`], [v.n2, d => `La récré dure ${d}. Combien de minutes ?`]]){ c01_vide(S); const H = c01_horloge(S), m = 60/n; H.minute(60, true);
      await quest(S, {q:phrase(duree(1, n)), opts:trois(String(m), String(m + 10), String(n), String(m + 5)).sort((x, y) => x - y), bon:String(m), apres:() => { H.coupe(n); H.part(0, 1, n); H.minutes(n); H.dans(0, n, m + ' min'); },
        oui:`L’heure coupée en ${n}. Jusqu’au premier trait : ${c01_cinq(m)}. C’est ${m} minutes.`, non:r => (r === String(n) ? `${n}, c’est le nombre de parts. Dans une part, compte les minutes : ` : 'Compte de 5 en 5 jusqu’au premier trait : ') + `${c01_cinq(m)}. C’est ${m} minutes.`}); }
    S.ask('Tu dis déjà des fractions tous les jours.'); S.note(`Un quart d’heure : ${fr(1, 4)} d’heure. Une demi-heure : ${fr(1, 2)} heure.`); await S.suite();
  }),
  /* Un quart d'un tas de bonbons : il distribue lui-même, un par un. */
  sc([p('g', 'Amis', 2, 4, 4), p('c', 'Bonbons pour chacun', 1, 3, 3)], async (S, v) => { c01_seul(S); const g = v.g, c = v.c, N = g*c, A = c01_bonbons(S, N, g);
    await essaie(S, A, {but:`${plu(N, 'bonbon')}, vous êtes ${g}. Touche une case pour y mettre un bonbon.`, nomme:() => { A.plainte(); return A.reste() ? `Il reste ${plu(A.reste(), 'bonbon')} en haut. Donne tout.` : 'Les parts ne sont pas égales. Touche un bonbon donné pour le reprendre.'; }, indice:'Donne 1 bonbon à chacun. Puis encore 1 à chacun. Continue jusqu’à la fin.', montre:`${plu(c, 'bonbon')} pour chacun : ${g} parts égales.`});
    A.orange(0); const L = trois(String(c), String(g), String(N), String(c + 2)).sort((x, y) => x - y);
    await quest(S, {q:`Ta part, c’est ${nom(1, g)} des ${N} bonbons. Ça fait combien de bonbons ?`, opts:L, bon:String(c), oui:`${N} bonbons en ${g} parts égales : ${c} dans chaque part. ${Maj(nom(1, g))}, c’est 1 part : ${plu(c, 'bonbon')}.`,
      non:r => r === String(g) ? `${g}, c’est le nombre de parts. Regarde dans ta part orange : ${plu(c, 'bonbon')}.` : r === String(N) ? `${N}, c’est tout le tas. Ta part, c’est l’orange : ${plu(c, 'bonbon')}.` : `Compte dans ta part orange : ${plu(c, 'bonbon')}.`});
  }, undefined, 'bonbons')
];
const D1 = [
  c01_QD('Écrire une fraction', 'ecrire', async S => { const b = pick([6, 7, 8]); c01_css(); cadre(S, 30, 140); const F = barre({x:20, y:44, w:300, h:80, n:b}); prendre(F.parts[0]); S.svg.append(F.g); const A = c01_ecris(S, 1, b, 'Défi · question 1 sur 8');
    const ok = await uneFois(S, A, 'Écris la fraction orange.', () => `Tu as écrit ${A.h() && A.d() ? c01_ec(A.h(), A.d()) : 'un seul nombre'}. Il y a ${b} parts égales : ${b} en bas. 1 part orange : 1 en haut.`); c01_num(S, F); return ok; }),
  c01_QD('Grand nombre en bas, petite part', 4, async S => { const [a, b] = pick([[3, 9], [5, 7], [7, 10], [2, 5]]), gros = Math.random() < .5;
    return qcm(S, {q:`Le même gâteau. La part la plus ${gros ? 'grosse' : 'petite'} ?`, opts:[{h:fr(1, a), v:gros ? 'b' : 'x'}, {h:fr(1, b), v:gros ? 'x' : 'b'}], apres:() => c01_gateaux(S, a, b), pq:`Coupé en ${b}, il y a plus de parts. Alors chaque part est plus petite.`}); }),
  c01_QD('Fabriquer une part', 'pont', async S => { const b = pick([5, 7, 9]), A = S.atelier({forme:'barre'}); c01_css(); cadre(S, 80, 220); S.cible = {n:b, k:1}; S.ask(`Fabrique ${frp(1, b, '.')} Choisis le nombre de parts, puis touche.`); await S.bouton('Valider'); const n = A.n(), k = A.k(), ok = n === b && k === 1;
    if(!ok){ S.pourquoi = `Tu as fait ${plu(n, 'part')}, et ${k ? 'pris ' + k : 'rien pris'}. ${Maj(nom(1, b))} : coupe en ${b}, prends 1 part.`; await S.wait(500); A.pose(b, 1); } A.fige(); return ok; }),
  c01_QD('Des parts égales', 6, async S => { const L = ['A', 'B', 'C'], defs = shuffle([{c:[0, 1/3, 2/3, 1], v:'b'}, {c:shuffle([[0, .2, .52, 1], [0, .5, .75, 1]])[0], v:'x'}, {c:[0, .25, .5, .75, 1], v:'y'}]), Fs = []; cadre(S, 8, 262);
    defs.forEach((d, i) => { const X = barre({x:52, y:18 + i*84, w:268, h:56}).draw(d.c); prendre(X.parts[0]); Fs.push(X); S.svg.append(X.g, tx(26, 54 + i*84, L[i], 'etiq', 24)); }); const N = L[defs.findIndex(d => d.v === 'b')];
    return qcm(S, {avant(){}, garde:true, fixe:true, q:`Laquelle montre ${fr(1, 3)} ?`, opts:defs.map((d, i) => ({h:L[i], v:d.v})), apres:() => Fs.forEach(F => c01_num(S, F)), non:r => r === 'x' ? `Là, 3 morceaux, mais pas égaux. En ${N} : 3 parts égales, 1 orange.` : `Là, il y a 4 parts : c’est un quart. En ${N} : 3 parts égales, 1 orange.`}); }),
  c01_QD('Le nom des parts', 4, async S => { const [t, b] = pick([['tiers', 3], ['quart', 4]]);
    return qcm(S, {q:`Tu veux un ${t} du gâteau. Tu coupes en combien de parts égales ?`, opts:['2', '3', '4'], bon:String(b), apres:() => { cadre(S, 0, 216); const P = pizza({cx:170, cy:108, r:92, n:b}); prendre(P.parts[0]); S.svg.append(P.g); c01_num(S, P); }, pq:b === 3 ? 'Tiers, comme « trois » : on coupe en 3. En 4, ce serait un quart.' : 'Quart, comme « quatre » : on coupe en 4. En 3, ce serait un tiers.'}); }),
  c01_QD('Un quart de quoi ?', 'tout', async S => { const n = pick([3, 5]), haut = Math.random() < .5, A = barre({x:20, y:24, w:haut ? 300 : 150, h:haut ? 76 : 44}), B = barre({x:20, y:128, w:haut ? 150 : 300, h:haut ? 44 : 76}); cadre(S, 10, 214); S.svg.append(A.g, B.g);
    return qcm(S, {avant(){}, garde:true, fixe:true, q:`${Maj(nom(1, n))} de la tablette du haut, ou ${nom(1, n)} de celle du bas. Où as-tu le plus de chocolat ?`, opts:[{h:'En haut', v:haut ? 'b' : 'x'}, {h:'Pareil', v:'p'}, {h:'En bas', v:haut ? 'x' : 'b'}], apres:() => [A, B].forEach(X => { X.coupe(n); prendre(X.parts[0]); }), non:r => r === 'p' ? `Le même nom, oui : ${nom(1, n)}. Mais la grande tablette donne une plus grosse part.` : 'Regarde les parts orange. La grande tablette donne une plus grosse part.'}); }),
  c01_QD('Le quart d’heure', 'quartheure', async S => { const [q, n, o, pq] = pick([['Le bus arrive dans une demi-heure. Combien de minutes ?', 2, ['30', '50', '2'], 'L’heure coupée en 2. L’aiguille va du haut jusqu’en bas : 30 minutes.'], ['Tu marches un quart d’heure. Combien de minutes ?', 4, ['15', '25', '4'], `L’heure coupée en 4. Jusqu’au premier trait : ${c01_cinq(15)}. C’est 15 minutes.`]]);
    return qcm(S, {q, opts:o, apres:() => { const H = c01_horloge(S); H.coupe(n); H.part(0, 1, n); H.minutes(n); H.dans(0, n, 60/n + ' min'); }, pq}); }),
  c01_QD('Partager un tas', 'bonbons', async S => { const [N, g] = pick([[10, 5], [15, 5], [20, 5], [8, 4]]), c = N/g; c01_css();
    return qcm(S, {q:`${N} bonbons pour ${g} amis. ${Maj(nom(1, g))} des bonbons, c’est combien ?`, opts:trois(String(c), String(N - g), String(N), String(g)).map((x, i) => ({h:x, v:i ? 'x' + i : 'b'})), apres:() => { S.vif(''); const A = c01_bonbons(S, N, g); A.gagne(); A.orange(0); A.fige(); S.at = null; }, pq:`${N} bonbons en ${g} parts égales : ${c} dans chaque part. ${Maj(nom(1, g))}, c’est 1 part.`}); })
];
