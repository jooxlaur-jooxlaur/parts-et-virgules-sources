/* ───────── outils du chapitre 19 (préfixe c19_) ─────────
   Le fil : le prix de départ est une bande. Toute la bande, c'est 100 %. On la coupe en 10 : une part, c'est 10 %.
   Le prix monte : on pose des parts violettes au bout. Le prix baisse : des parts marron s'en vont.
   « Multiplier par 1,2 » n'arrive qu'après : c'est la même bande, lue plus vite (12 parts sur 10). */
const C19_CSS = `#scene.c19 .c19trou .corps{fill:none;stroke:var(--doux);stroke-width:2;stroke-dasharray:6 5} #scene.c19 .c19trou .relief{display:none} #scene.c19 .c19tag{fill:var(--haut)} #scene.c19 .c19tagt{font-family:var(--corps);font-weight:700;fill:#fff;text-anchor:middle}
#scene.c19 .c19case{fill:var(--carte);stroke:var(--trait2);stroke-width:1} #scene.c19 .c19case.pris{fill:var(--pris)} #scene.c19 .c19case.plus{fill:var(--cent);stroke:var(--carte)} #scene.c19 .c19case.off{fill:var(--choco);stroke:var(--carte)} #scene.c19 .c19bord{fill:none;stroke:var(--encre);stroke-width:2.2}
#scene.c19 .c19calc{fill:#4B4F63;stroke:var(--encre);stroke-width:2.5} #scene.c19 .c19ecran{fill:#E4F0DA;stroke:var(--encre);stroke-width:2} #scene.c19 .c19touche{fill:#F3ECDD} #scene.c19 .c19fl{fill:none;stroke:var(--haut);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round} #scene.c19 .c19fil{stroke:var(--doux);stroke-width:1.6;stroke-dasharray:4 4} #scene.c19 .c19et{fill:none;stroke:var(--trait2);stroke-width:1.5} #scene.c19 .c19et.ici{fill:var(--carte);stroke:var(--bas);stroke-width:3} #scene.c19 .c19pale{fill:var(--carte);stroke:var(--haut);stroke-width:2.5;stroke-dasharray:4 3} #scene.c19 .c19pt{fill:var(--haut);stroke:#fff;stroke-width:3}
.c19mini{display:block;width:190px;max-width:100%;height:auto;margin:6px 0 2px}`;
const c19_css = () => { if(typeof document !== 'undefined' && document.head && !$('c19css')) document.head.append(h('style', {id:'c19css'}, C19_CSS)); };
const c19_seul = S => { c19_css(); S.svg.classList.add('c19', 'stable'); lie.moi = true; lie.sale(); };
const c19_vide = (S, y0, y1) => { S.vide(); c19_seul(S); if(y1) cadre(S, y0, y1); };
const c19_net = S => { ['note', 'ans', 'outils'].forEach(x => { $(x).textContent = ''; $(x).className = ''; }); $('outils').hidden = false; S.svg.classList.remove('petit'); S.svg.style.maxHeight = ''; };
const c19_e = x => String(x).replace('.', ',') + ' €';
const c19_l = (pas, n) => Array.from({length:n}, (_, i) => pas*(i + 1)).join(', ');
/* un calcul ne se coupe jamais en fin de ligne */
const c19_c = t => `<span class="nw">${t}</span>`;
/* le pari était faux, mais le geste a réussi : on le dit dans cet ordre. ok : a-t-il trouvé le bon résultat ? */
const c19_perdu = (pari, ok, bon, pq) => `Regarde. Ton pari : ${pari}. ${ok === false ? 'Le bon calcul' : 'Ton calcul, lui, est juste'} : ${bon}. ${pq}`;
/* où j'en suis : trois étapes, une seule à la fois */
async function c19_etape(S, n){ const L = [['1', 'Calculer le nouveau prix', '+20 %, −20 %'], ['2', 'Chercher à l’envers', 'le pourcentage, ou le prix d’avant'], ['3', 'Les petits pourcentages', '1 %, 2 %, 3 %']]; c19_vide(S, 4, 236);
  L.forEach(([k, t, d], i) => { const y = 12 + i*74, ici2 = i === n - 1; S.svg.append(s('rect', {x:10, y, width:320, height:64, rx:14, class:'c19et' + (ici2 ? ' ici' : '')}), tx(38, y + 42, i < n - 1 ? '✓' : k, 'etiq' + (ici2 ? '' : ' doux'), 27), tx(64, y + 28, t, 'etiq g' + (ici2 ? '' : ' doux'), 17), tx(64, y + 50, d, 'etiq doux g', 14)); });
  await c19_dis(S, ['Ce chapitre a trois étapes. D’abord : calculer le nouveau prix.', 'Deuxième étape : chercher à l’envers.', 'Troisième étape : les petits pourcentages.'][n - 1], n === 2 ? 'Rappel : on prend le % du prix juste avant. Besoin d’une pause ? C’est le bon moment.' : n === 3 ? 'Besoin d’une pause ? C’est le bon moment.' : ''); }
async function c19_dis(S, ask, note, ko){ S.ask(ask, !!note); if(note) S.note(note, ko); await S.suite(); c19_net(S); }
/* une question au milieu d'une page. o.anime(ok, réponse) : le dessin bouge pendant que la raison s'affiche */
let c19_vite = false;   // il a déjà touché Continuer : le dessin finit d'un coup, sans le faire attendre
async function c19_q(S, o){ let P = null; c19_vite = false; const r = await quest(S, Object.assign({}, o, {apres:(ok, x) => { if(o.anime) P = Promise.resolve(o.anime(ok, x)).catch(() => {}); }})); c19_vite = true; if(P) await P; c19_vite = false; c19_net(S); return r; }
/* des réponses différentes et plus grandes que 0 : la bonne, puis les 2 premiers pièges possibles. v = 'b' ou 'x' + la valeur */
const c19_3 = (bon, L, f) => { const F = []; L.forEach(x => { if(x > 0 && x !== bon && !F.includes(x)) F.push(x); }); return [{h:(f || c19_e)(bon), v:'b'}, ...F.slice(0, 2).map(x => ({h:(f || c19_e)(x), v:'x' + x}))]; };
/* un pari : rien n'est jugé, le geste répondra. Rend 'b' ou 'x…' */
async function c19_pari(S, q, list, fixe){ S.ask(q); $('ans').textContent = ''; $('ans').className = ''; S.bon = 'b'; const L = list.map((t, i) => typeof t === 'string' ? {h:t, v:i ? 'x' + i : 'b'} : t);
  const r = await new Promise(res => { (fixe ? L : shuffle(L)).forEach(x => { const b = h('button', {html:nb(x.h)}); b.dataset.v = x.v; b.onclick = () => res(x.v); $('ans').append(b); }); if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); lie.serre && lie.serre(); });
  S.bon = undefined; c19_net(S); return r; }
/* un compteur qui avance de « pas » en « pas ». mot : une chose, mots : plusieurs */
function c19_cpt(S, o){ let val = o.val || 0, bloc = false; const min = o.min || 0, pas = o.pas || 1, moins = h('button', {class:'rond', id:'moins', 'aria-label':'Moins : ' + o.mot}, '−'), plus = h('button', {class:'rond', id:'plus', 'aria-label':'Plus : ' + o.mot}, '+'), out = h('output', {id:'nparts'}), m = h('small', null, o.mot);
  $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, m), plus));
  const maj = () => { out.textContent = val + (o.u || ''); m.textContent = val > 1 && o.mots || o.mot; moins.disabled = bloc || val <= min; plus.disabled = bloc || val >= o.max; }, set = x => { val = Math.max(min, Math.min(o.max, x)); maj(); o.on(val); };
  moins.onclick = () => set(val - pas); plus.onclick = () => set(val + pas); maj(); o.on(val); return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; }
/* un geste réglé au compteur, puis validé */
async function c19_regle(S, o, T){ const c = c19_cpt(S, o), min = o.min || 0, pas = o.pas || 1; S.at = {ok:() => c.val === T.bon, gagne(){ c.set(T.bon); }, rate(){ c.set(T.faux === undefined ? T.bon + pas : T.faux); }, hasard(){ c.set(min + pas*Math.floor(Math.random()*((o.max - min)/pas + 1))); }, fige(){ c.bloque(true); }};
  await essaie(S, S.at, {but:T.but, nomme:() => T.nomme(c.val), indice:T.indice, montre:T.montre}); S.at = null; c19_net(S); }

/* LA BANDE D'UN PRIX. base : sa longueur à l'écran. n parts. val : les euros d'une part.
   plus : parts violettes ajoutées au bout. moins : parts marron qui descendent. trou : parts absentes (pointillés).
   labs : ['+20 %', '+12 €'] à côté de ce qui change. tot : le prix écrit sous l'accolade du bas. cumul : combien de parts on a comptées. */
function c19_bande(S, o){ const g = s('g', {class:'pubq'}), D = Object.assign({g, x:20, y:84, h:58, base:250, n:1, val:null, plus:0, moins:0, trou:0, labs:null, tot:null, cumul:0, haut:'', sous:null, eur:true}, o); S.svg.append(g);
  g.__q = () => null;   // les vues liées se taisent : elles liraient 11 parts orange et violettes comme « 100 % »
  D.draw = () => { g.textContent = ''; const {x, y, h:hh, base} = D, pw = base/D.n, reste = D.n - D.moins - D.trou, eu = D.eur && pw >= 44, z = D.val ? Math.max(9, Math.min(20, pw*.8/((String(D.val).length + (eu ? 1.6 : .2))*.74))) : 0, F = barre({x, y, w:base, h:hh, n:D.n}); g.append(F.g); D.F = F;
    const num = (q, dy) => { if(D.val) g.append(tx(q.cx, q.cy + z*.36 + dy, D.val + (eu ? ' €' : ''), 'numero', z)); };
    F.parts.forEach((q, i) => { const off = i >= reste, tr = off && i >= D.n - D.trou; prendre(q, !off); if(tr) q.classList.add('c19trou'); else { if(off) bouge(q, 0, 16); num(q, off ? 16 : 0); } });
    let fin = x + reste*pw; if(D.plus){ const P = barre({x:x + base + 3, y, w:pw*D.plus, h:hh, n:D.plus}); g.append(P.g); P.parts.forEach(q => { prendre(q); q.classList.add('ajout'); num(q, 0); }); fin = x + base + 3 + pw*D.plus; D.P = P; }
    if(D.haut){ const t = String(D.haut); g.append(s('path', {d:`M${x + 2},${y - 5} v-7 H${x + base - 2} v7`, class:'pacc'}), tx(x, y - 19, t, 'etiq g', Math.min(17, Math.max(base, 150)/(t.length*.56)))); }
    if(D.labs){ if(D.plus){ const xm = Math.min(308, Math.max(x + base + 35, x + base + 3 + pw*D.plus/2)); D.labs.filter(Boolean).forEach((t, i, L) => g.append(tx(xm, y - 10 - (L.length - 1 - i)*19, t, 'etiq fc', 17))); }
      else if(D.moins){ const xm = Math.min(304, x + base - pw*D.trou - pw*D.moins/2); D.labs.filter(Boolean).forEach((t, i) => g.append(tx(xm, y + hh + 35 + i*20 + (D.cumul && pw*D.moins < 45 ? 8 : 0), t, 'etiq', 17))); } }
    let yb = y + hh + 7; if(D.cumul){ for(let i = 0; i < D.cumul; i++){ const cx = i < D.n ? x + (i + .5)*pw : x + base + 3 + (i - D.n + .5)*pw; g.append(tx(cx, y + hh + 17, D.val*(i + 1), 'etiq', Math.min(15, pw*.52))); } yb += 17; }
    if(D.tot !== null && fin > x) g.append(s('path', {d:`M${x + 2},${yb} v7 H${fin - 2} v-7`, class:'pacc'}), tx(Math.max(x + 24, (x + fin)/2), yb + 28, D.tot, 'etiq fh', 20));
    if(D.sous) g.append(tx(x, yb + 20, D.sous[0], 'etiq g fh', 17), tx(328, yb + 20 + (D.moins ? 19 : 0), D.sous[1], 'etiq dr' + (D.plus ? ' fc' : ''), 17));
    return D; };
  D.met = x => { Object.assign(D, x); return D.draw(); };
  /* compter les parts une par une : 6, 12, 18… */
  D.compte = async n => { for(let i = 1; i <= n; i++){ D.met({cumul:i}); if(!c19_vite) await S.wait(200); } };
  return D.draw(); }
const c19_tag = (S, x, y, t) => { const g = s('g', null, s('rect', {x:x - 50, y:y - 25, width:100, height:38, rx:8, class:'c19tag'}), s('text', {x, y:y + 2, 'font-size':22, class:'c19tagt'})); g.lastChild.textContent = t; S.svg.append(g); return g; };
const C19_PART = {1:100, 2:50, 4:25, 5:20, 10:10}, C19_MOT = {50:'la moitié', 25:'un quart', 10:'un dixième'};
/* geste 1 : couper le prix */
const c19_coupe = (S, D, pc, but) => { const b = 100/pc; return c19_regle(S, {min:1, max:12, val:1, mot:'part', mots:'parts', on:n => D.met({n})},
  {bon:b, faux:b === 10 ? 5 : b === 4 ? 2 : 4, but:but || `Coupe le prix en parts égales. Une part doit faire ${pc} %.`, nomme:n => n === 1 ? 'Le prix n’est pas coupé. Une seule part : c’est 100 % du prix.' : C19_PART[n] ? `Coupé en ${n} : une part, c’est ${C19_PART[n]} %. Je veux ${pc} %.` : `Coupé en ${n} : une part, ce n’est pas ${pc} %.`,
    indice:`${pc} %, c’est ${C19_MOT[pc]} : une part quand on coupe en ${b}.`, montre:`Coupé en ${b} : une part, c’est ${C19_MOT[pc]}. ${pc} %.`}); };
/* geste 2 : combien vaut une part ? Il essaie un nombre, les parts se comptent toutes seules : 6, 12, 18… Pas de division de tête. n : combien de parts font T euros */
const c19_vaut = (S, D, n, T, pas, but) => { const r = T/n; return c19_regle(S, {pas, max:r + 4*pas, u:' €', mot:'dans chaque part', on:x => { D.met({val:x || null, cumul:x ? n : 0}); S.vif(x ? `${n} parts de ${x} € : ${n*x} €` : `En tout, il faut ${T} €`); }},
  {bon:r, but, nomme:x => x ? `${n} parts de ${x} €, ça fait ${n*x} €. ${n*x < T ? 'Ce n’est pas assez.' : 'C’est trop.'}` : `C’est encore à 0. Touche +. En tout, il faut ${T} €.`, indice:`Lis les nombres sous la bande. Le dernier doit être ${T}.`, montre:`${c19_l(r, n)}. Le dernier est ${T} : c’est bon.`}); };
/* geste 3 : ajouter des parts, ou en enlever. secret : « +? € », il les comptera lui-même. o = {k, max, sens:'plus'|'moins', pct (le % d'une part), but, prix(x) : le prix écrit dessous pendant le geste} */
const c19_change = (S, D, o) => { const P = o.sens === 'plus', sg = P ? '+' : '−', pct = o.pct || 10; return c19_regle(S, {max:o.max || (P ? 2 : 6), mot:P ? 'part ajoutée' : 'part enlevée', mots:P ? 'parts ajoutées' : 'parts enlevées', on:x => D.met({[o.sens]:x, labs:x ? [o.cache ? '' : `${sg}${pct*x} %`, D.val ? `${sg}${o.secret ? '?' : D.val*x} €` : ''] : null, tot:o.prix ? o.prix(x) : '?'})},
  {bon:o.k, faux:o.faux === undefined ? o.k + 1 : o.faux, but:o.but, nomme:o.nomme || (x => x ? `Tu as ${P ? 'ajouté' : 'enlevé'} ${plu(x, 'part')} : ${pct*x} %. Je veux ${pct*o.k} %.` : `Tu n’as encore rien ${P ? 'ajouté' : 'enlevé'}. Touche +.`), indice:o.indice || `Une part, c’est ${pct} %. ${o.k > 1 ? `Compte : ${c19_l(pct, o.k)}.` : 'Une seule part suffit.'}`, montre:o.montre || `${plu(o.k, 'part')} : ${c19_l(pct, o.k)} %.`}); };
/* « 10 % de 60 € ? » : la bande se coupe en 10, les parts se comptent */
const c19_dix = (S, D, N, q) => { const r = N/10; D.met({n:10}); return c19_q(S, {q:q || `Les ${N} € sont coupés en 10. Une part, 10 % de ${N} €, c’est…`, opts:c19_3(r, [10, N - 10, N + 10]), anime:async () => { D.met({val:r}); await D.compte(10); },
  oui:`10 %, c’est un dixième. 10 parts de ${r} € : ${c19_l(r, 3)}… jusqu’à ${N}.`, non:v => (v === 'x10' ? '10 %, ce n’est pas 10 € : c’est un dixième du prix.' : `Tu as ${v === 'x' + (N - 10) ? 'enlevé' : 'ajouté'} 10 €. On cherche un dixième du prix.`) + ` 10 parts de ${r} € font ${N} €.`}); };
/* le nouveau prix : chaque mauvaise réponse a sa raison. k parts de r euros, pc % */
const c19_nouveau = (S, D, o) => { const {N, pc, k, r} = o, P = o.sens === 'plus', m = k*r, bon = P ? N + m : N - m, sg = P ? '+' : '−', n = D.n, calc = c19_c(`${N} ${sg} ${m} = ${bon}.`);
  return c19_q(S, {q:o.q || `Avant : ${N} €. On ${P ? 'ajoute' : 'enlève'} ${m} €. ${P ? 'Nouveau prix ?' : 'Tu paies…'}`, opts:c19_3(bon, [P ? N + pc : N - pc, m, P ? N - m : N + m]), anime:async () => { D.met({tot:c19_e(bon)}); if(!P && n - k <= 10) await D.compte(n - k); },
    oui:P ? calc : `${calc} Ou compte les parts qui restent : ${c19_l(r, n - k)}.`, non:v => { const x = +v.slice(1); return (x === m ? `${m} €, c’est seulement ce qu’on ${P ? 'ajoute' : 'enlève'}.` : x === (P ? N + pc : N - pc) ? `Tu as ${P ? 'ajouté' : 'enlevé'} ${pc} €. Mais ${sg}${pc} %, ce n’est pas ${sg}${pc} €.` : `Ici, le prix ${P ? 'monte' : 'baisse'}. Il faut ${P ? 'ajouter' : 'enlever'}.`) + ' ' + calc; }}); };
/* le lien vers l'outil « Pourcentage d'un prix », réglé sur les nombres de la page. On n'est pas obligé. */
async function c19_outil(S, ask, note, N, p, sens){ S.ask(ask, true); S.note(note); const b = h('button', {class:'second', id:'c19outil'}, 'Essaie avec l’outil');
  b.onclick = () => { if(ouverts.some(o => o.id === 'solde')) fermeOutil('solde'); etats.solde = {N:String(N), p, sens}; fenOutil('solde', 'ici'); if(FE.etat === 'bas') FE.etat = 'mi'; range(); }; $('ans').textContent = ''; $('ans').className = ''; $('ans').append(b); await S.suite(); c19_net(S); }

/* deux carrés de 100 : le premier est tout le prix (100 %), le deuxième se remplit quand le prix monte */
function c19_carres(S){ const g = s('g'), R = {n:100}, c = 142, u = c/10; S.svg.append(g);
  R.set = (n, t) => { R.n = n; g.textContent = ''; [0, 1].forEach(q => { const x = 16 + q*166, y = 10; if(q && n <= 100 && !R.deux) return; for(let i = 0; i < 100; i++){ const on = q*100 + i < n; g.append(s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'c19case' + (on ? q ? ' plus' : ' pris' : '')})); } g.append(s('rect', {x, y, width:c, height:c, class:'c19bord'})); });
    g.append(tx(87, 176, '100 cases', 'etiq', 17)); if(n > 100) g.append(tx(253, 176, `+ ${n - 100} cases`, 'etiq fc', 17)); if(t) g.append(tx(170, 206, t, 'etiq fh', 21)); return R; }; return R.set(100); }
/* un carré de 100 (le prix entier) et quelques cases violettes en plus, ou marron en moins : 1 % à la fois */
function c19_cent(S, o){ const g = s('g'), R = {val:null, plus:0, moins:0, tot:null, tl:null}, c = 170, u = 17, X = 18, Y = 34; S.svg.append(g);
  R.met = x => { Object.assign(R, x); g.textContent = ''; for(let i = 0; i < 100; i++) g.append(s('rect', {x:X + Math.floor(i/10)*u, y:Y + (i % 10)*u, width:u, height:u, class:'c19case ' + (i >= 100 - R.moins ? 'off' : 'pris')})); g.append(s('rect', {x:X, y:Y, width:c, height:c, class:'c19bord'}), tx(X, 22, o.haut, 'etiq g', 17));
    const d = 204; g.append(s('rect', {x:d, y:Y, width:u, height:u, class:'c19case pris'}), tx(d + 24, Y + 15, `1 case : 1 %`, 'etiq g', 15), tx(d + 24, Y + 36, R.val ? R.val + ' €' : '? €', 'etiq g fh', 19));
    if(R.plus){ for(let i = 0; i < R.plus; i++) g.append(s('rect', {x:X + c + 3, y:Y + c - u*(i + 1), width:u, height:u, class:'c19case plus'})); }
    const k = R.plus || R.moins; if(k) g.append(tx(d + 24, Y + 86, `${R.plus ? '+' : '−'}${k} %`, 'etiq g' + (R.plus ? ' fc' : ''), 19), R.val ? tx(d + 24, Y + 109, `${R.plus ? '+' : '−'}${k*R.val} €`, 'etiq g' + (R.plus ? ' fc' : ''), 19) : s('g')); if(R.tl) g.append(tx(d, Y + 136, R.tl, 'etiq g', 15)); if(R.tot) g.append(tx(d + 24, Y + 160, R.tot, 'etiq g fh', 21)); return R; }; return R.met({}); }
/* une calculatrice : ce qu'on tape, et ce qu'elle répond */
function c19_calc(S, x, y, t, res){ const g = s('g', null, s('rect', {x, y, width:150, height:186, rx:14, class:'c19calc'}), s('rect', {x:x + 12, y:y + 12, width:126, height:58, rx:6, class:'c19ecran'}), tx(x + 75, y + 34, t, 'etiq', 17), tx(x + 75, y + 60, res, 'etiq fh', 21)); for(let r = 0; r < 3; r++) for(let c = 0; c < 4; c++) g.append(s('rect', {x:x + 13 + c*32, y:y + 82 + r*32, width:27, height:25, rx:6, class:'c19touche'})); S.svg.append(g); return g; }

/* LA DROITE DES EUROS du pont : la bande du prix est posée juste au-dessus, à la même échelle, en partant de 0. o = {max, pas, bon, bande} */
function c19_droite(S, o){ const X = 26, W = 288, e = W/o.max, y = 172, g = s('g', {class:'ligne'}), gc = s('g'), T = o.max/o.pas, px = v => X + v*e; let v = 0, libre = true; const D = o.N ? c19_bande(S, Object.assign({x:X, y:52, h:46, base:o.N*e, haut:o.haut}, o.b || {})) : null; S.svg.append(g, gc); g.append(s('line', {x1:X - 8, y1:y, x2:X + W + 10, y2:y, class:'axe'}));
  for(let i = 0; i <= T; i++){ const q = i*o.pas, M = q % (o.lab || 10) === 0; g.append(s('line', {x1:px(q), y1:y - (M ? 12 : 6), x2:px(q), y2:y + (M ? 12 : 6), class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(q), y + 32, q, 'etiq', 16)); }
  g.append(tx(170, y + 56, `des euros · 1 petit trait = ${o.pas} €`, 'etiq doux', 14)); if(o.N) g.append(s('line', {x1:px(0), y1:100, x2:px(0), y2:y, class:'c19fil'}), s('line', {x1:px(o.N), y1:100, x2:px(o.N), y2:y, class:'c19fil'}));
  const maj = () => { gc.textContent = ''; gc.append(s('circle', {cx:px(v), cy:y, r:12, class:'c19pt'}), tx(Math.max(30, Math.min(314, px(v))), y - 24, v + ' €', 'etiq fh', 20)); }; S.glisse(x => { if(!libre) return; v = o.pas*Math.max(0, Math.min(T, Math.round((x - X)/e/o.pas))); maj(); }); maj();
  const A = {D, v:() => v, pose(x){ v = x; maj(); }, ok:() => v === o.bon, gagne(){ A.pose(o.bon); }, rate(){ A.pose(o.faux || o.bon - o.pas); }, hasard(){ A.pose(o.pas*Math.floor(Math.random()*(T + 1))); }, fige(){ libre = false; S.svg.classList.remove('drag'); }}; S.at = A; return A; }
/* le pont : quatre prix à placer soi-même */
const c19_pont = L => Object.assign(async S => { for(let t = 0; t < L.length; t++){ const T = L[t]; c19_vide(S, 6, 236); S.vif(`Refais-le ici · ${t + 1} sur ${L.length}`); const A = c19_droite(S, T);
    await essaie(S, A, {but:T.but, nomme:() => A.v() === 0 ? 'Le point est encore sur 0. Glisse-le.' : `Là, tu es à ${A.v()} €. ` + (T.piege[A.v()] || T.aide1), indice:T.aide2, montre:T.aide2}); S.at = null; c19_net(S);
    if(A.D && T.fin) A.D.met(T.fin); if(T.fin2){ S.svg.querySelectorAll('.c19fil').forEach(x => x.remove()); c19_bande(S, T.fin2); } S.ask(`${T.bon} € : c’est le bon endroit.`, true); S.note('Oui. ' + T.dit); await S.suite(); c19_net(S);
    for(const q of T.qs || []) await c19_q(S, {q:q.q, opts:q.o, oui:q.oui, non:r => q.non[+r.slice(1) - 1] + ' ' + q.oui}); } }, {id:'pont', pont:L});

/* sur la carte du Coup d'œil : le calcul écrit, et dessous sa bande : [parts du prix, violettes, marron] */
{ const avant = pDessin; pDessin = (sp, B) => {
  if(sp.c19cent){ const g = s('g', {class:'pdes'}), large = B.w > 1.5*B.h, u = Math.floor((B.h - (large ? 16 : 56))/10), x = large ? B.x + B.w - 11*u - 18 : B.x + B.w/2 - 5*u, y = B.y + (large ? (B.h - 10*u)/2 : 46); g.append(large ? pExpr(sp.txt, (B.x + x)/2, B.y + B.h/2 - 13, 24, x - B.x - 16) : pExpr(sp.txt, B.x + B.w/2, B.y + 22, 23, B.w - 12)); for(let i = 0; i < 100; i++) g.append(s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u - .6, height:u - .6, fill:'var(--pris)'})); for(let i = 0; i < sp.c19cent; i++) g.append(s('rect', {x:x + 10*u + 3, y:y + (9 - i)*u, width:u - .6, height:u - .6, fill:'var(--cent)'})); return {g, sp, num(){}}; }
  if(!sp.c19b) return avant(sp, B); const g = s('g', {class:'pdes'}), [k, p, m] = sp.c19b, n = k + p + m, L = sp.lignes || [sp.txt], cx = B.x + B.w/2, x = B.x + 12, w = (B.w - 24)/n, hb = L.length > 1 ? 26 : 42, y = B.y + B.h - hb - 14, z = L.length > 1 ? 18 : 25;
  L.forEach((t, i) => g.append(pExpr(t, cx, B.y + (L.length > 1 ? 10 : 24) + i*z*1.22, z, B.w - 12))); for(let i = 0; i < n; i++) g.append(s('rect', {x:x + i*w + 1, y, width:w - 2, height:hb, rx:Math.min(5, w/4), fill:`var(--${i < k ? 'pris' : i < k + p ? 'cent' : 'choco'})`})); return {g, sp, num(){}}; }; }
/* le Coup d'œil : la raison est toujours le calcul de la leçon */
{ const avant = oeilPourquoi; oeilPourquoi = p => p.d && p.d.c19 ? p.d.c19.replace(/€\. (\d+ % :)/, '€, $1') : avant(p); }
/* une petite bande pour l'écran de fin : k parts orange, p violettes, m marron */
const c19_mini = (k, p, m) => { const n = k + p + m, w = 180/n; return `<svg class="c19mini" viewBox="0 0 190 26" aria-hidden="true">${Array.from({length:n}, (_, i) => `<rect x="${(5 + i*w + 1).toFixed(1)}" y="2" width="${(w - 2).toFixed(1)}" height="20" rx="4" fill="var(--${i < k ? 'pris' : i < k + p ? 'cent' : 'choco'})"/>`).join('')}</svg>`; };
c19_css();
lexAjoute('hausse', 'hausses?', 'Une hausse', 'Le prix monte. La hausse, c’est ce qu’on ajoute au prix.');
lexAjoute('baisse', 'baisses?', 'Une baisse', 'Le prix descend. La baisse, c’est ce qu’on enlève du prix. En magasin, on dit aussi : une réduction.');
lexAjoute('prixdepart', 'prix de départ', 'Le prix de départ', 'Le prix avant le changement. C’est lui qui vaut 100 %.');
