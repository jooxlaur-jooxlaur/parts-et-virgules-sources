/* ═════════ LE BUREAU : où vivent les outils ═════════
   Grand écran : la leçon et chaque outil sont des fenêtres rangées côte à côte. On les échange en les tirant par leur barre.
   Téléphone : les outils vivent dans une feuille, en bas (sur le côté quand le téléphone est couché).
   La feuille a trois tailles : réduite (les onglets seuls), à moitié, en grand. On tire sa poignée, ou on touche les flèches.
   Un outil ouvert prend le nombre de la leçon, et le suit tant que le lien n'est pas coupé (le même bouton « Lié » que les vues). */
const bureau = $('bureau'), fenLecon = $('fenLecon'), ouverts = [], etats = {};
let vueTable = false;                                  // les outils seuls : la leçon est cachée
const FE = {etat:'mi', actif:null, h:0, mode:''}, ORD = ['bas', 'mi', 'haut'];
const COURT = {parts:'Couper', entiers:'Plus que 1', egales:'Égales', comparer:'Comparer', droite:'Droite', quantite:'Part de…', tableau:'Tableau', carre:'Carré de 100', convert:'Convertir', glisse:'Glisse-nombre', arrondir:'Arrondir',
  posee:'Poser', ajouter:'Additionner', fois:'Multiplier', diviser:'Diviser', solde:'Pourcentage', proportion:'Proportion', relatifs:'Négatifs', unites:'Unités'};
const fPoig = h('button', {class:'fpoig', 'aria-label':'Agrandir ou réduire les outils'}, h('i')),
  fOngs = h('div', {class:'fongs', role:'tablist', 'aria-label':'Les outils ouverts'}),
  fPlus = h('button', {class:'fb fplus', 'aria-label':'Ouvrir un autre outil', title:'Un autre outil'}, ico('plus')),
  fBas = h('button', {class:'fb fbas', 'aria-label':'Réduire les outils', title:'Réduire'}, ico('bas')),
  fHaut = h('button', {class:'fb fhaut', 'aria-label':'Agrandir les outils', title:'Agrandir'}, ico('haut')),
  fHead = h('div', {class:'fhead'}, fPoig, h('div', {class:'frang'}, fOngs, fPlus, fBas, fHaut, aideBouton())), fPage = h('div', {class:'fpage'}),
  feuilleEl = h('div', {id:'feuille', role:'region', 'aria-label':'Les outils'}, fHead, fPage);
feuilleEl.hidden = true; bureau.append(feuilleEl);
/* quel rangement pour cet écran ? '' : des fenêtres côte à côte · 'bas' : la feuille en bas · 'cote' : la feuille sur le côté (téléphone couché) */
const modeF = () => { const W = document.documentElement.clientWidth, H = document.documentElement.clientHeight; return H < 500 && W > H ? 'cote' : W < 700 ? 'bas' : ''; };
const visibles = () => [...bureau.children].filter(f => f.classList.contains('fen') && (f !== fenLecon || !vueTable));
function tailleF(){ const st = feuilleEl.style; st.height = '';
  if(FE.mode === 'bas' && FE.etat === 'mi'){ const H = bureau.clientHeight; if(!FE.h) FE.h = Math.round(H*.47); FE.h = Math.max(Math.min(220, H - 150), Math.min(H - 150, FE.h)); st.height = FE.h + 'px'; } }
function onglets(){ fOngs.textContent = ''; let actif = null;
  ouverts.forEach(o => { const O = OUTILS.find(x => x.id === o.id), on = o.id === FE.actif, b = h('button', {class:'fnom', role:'tab', 'aria-selected':String(on), 'aria-label':O.t, title:O.t, html:typoColle(typoEsc(ouverts.length > 1 || innerWidth < 380 ? COURT[o.id] || O.t : O.t))}), g = h('div', {class:'fong' + (on ? ' on' : '')}, b);
    b.onclick = () => { FE.actif = o.id; if(FE.etat === 'bas') FE.etat = 'mi'; range(); };
    if(on){ const x = h('button', {class:'fx', 'aria-label':'Fermer l’outil ' + O.t, title:'Fermer'}, ico('croix')); x.onclick = () => fermeOutil(o.id); g.append(x); actif = g; }
    fOngs.append(g); });
  fBas.disabled = FE.etat === 'bas'; fHaut.disabled = FE.etat === 'haut'; if(actif) fOngs.scrollLeft = Math.max(0, actif.offsetLeft - fOngs.offsetLeft - 8); }
function range(){ const B = document.body, mode = ouverts.length ? modeF() : ''; if(modeF()) vueTable = false; FE.mode = mode;
  B.classList.toggle('feuille', !!mode); B.classList.toggle('fcote', mode === 'cote'); B.classList.toggle('plein', !!mode && FE.etat === 'haut');
  if(mode){ if(!ouverts.some(o => o.id === FE.actif)) FE.actif = ouverts[ouverts.length - 1].id;
    ouverts.forEach(o => { if(o.el.parentNode !== fPage) fPage.append(o.el); o.el.hidden = o.id !== FE.actif; });
    feuilleEl.hidden = false; feuilleEl.dataset.etat = FE.etat; B.classList.remove('multi', 'table'); $('tablebar').hidden = true; const v = $('tablevide'); if(v) v.remove();
    bureau.style.setProperty('--cols', 1); bureau.style.setProperty('--rmin', '0px'); tailleF(); onglets(); lie.sale(); suis(); return; }
  feuilleEl.hidden = true; ouverts.forEach(o => { if(o.el.parentNode !== bureau) bureau.insertBefore(o.el, feuilleEl); o.el.hidden = false; });
  const V = visibles(), n = V.length, multi = vueTable || n > 1;
  B.classList.toggle('multi', multi); B.classList.toggle('table', vueTable); $('tablebar').hidden = !vueTable;
  let vide = $('tablevide'); if(vueTable && !n){ if(!vide) bureau.append(h('div', {id:'tablevide'}, 'Aucun outil n’est ouvert. Touche « Outils » pour en choisir un.')); } else if(vide) vide.remove();
  /* la leçon garde une colonne entière, de haut en bas : elle ne rétrécit plus quand on ouvre des outils. Les outils se rangent à côté (et défilent s'ils sont nombreux). */
  let lecon = !vueTable && n > 1 && V.includes(fenLecon);
  if(lecon){ const i = V.indexOf(fenLecon); if(i > 0 && i < n - 1){ if(i < n/2) bureau.insertBefore(fenLecon, V[0]); else V[n - 1].after(fenLecon); } }
  const V2 = lecon ? visibles() : V, droite = lecon && V2[n - 1] === fenLecon;
  let cols = 1, rangs = 1; if(n > 1){ const W = bureau.clientWidth - 20, H = bureau.clientHeight - 20; let best = -1;         // on choisit le rangement qui laisse les plus grandes fenêtres
    if(lecon){ const t = n - 1, part = t === 1 ? 1 : 1.15;
      for(let c = 1; c <= t; c++){ const r = Math.ceil(t/c), w = (W - 10*c)/(c + part), hh = (H - 10*(r - 1))/r; if(c > 1 && w < 290) break; const note = Math.min(w/400, Math.max(hh, 340)/520)*Math.max(.5, Math.min(1, H/(340*r + 10*(r - 1))))*(w < 300 ? .8 : 1)*(w*part < 330 ? .6 : 1); if(note > best + 1e-6){ best = note; cols = c; rangs = r; } }
      const col = 'minmax(0,1fr)', L = `minmax(0,${part}fr)`, T = Array(cols).fill(col).join(' ');
      bureau.style.setProperty('--gtc', droite ? T + ' ' + L : L + ' ' + T); bureau.style.setProperty('--lcol', droite ? cols + 1 : 1); bureau.style.setProperty('--rangs', rangs); bureau.style.setProperty('--hl', Math.max(300, H) + 'px'); }
    else for(let c = 1; c <= n; c++){ const r = Math.ceil(n/c), w = (W - 10*(c - 1))/c, hh = (H - 10*(r - 1))/r; if(c > 1 && w < 290) break;   /* une fenêtre de moins de 290 px coupe ses titres et ses tableaux : on empile plutôt, et ça défile */ const note = Math.min(w/400, Math.max(hh, 340)/520)*Math.max(.5, Math.min(1, H/(340*r + 10*(r - 1))))*(w < 300 ? .8 : 1); if(note > best + 1e-6){ best = note; cols = c; } } }
  B.classList.toggle('lfixe', lecon);
  const Hb = bureau.clientHeight - 20, haut = !lecon && cols === 1 && n > 1 && (Hb - 10*(n - 1))/n < 480 ? Math.round(Math.max(340, Math.min(600, Hb*.8))) : 340;
  bureau.style.setProperty('--cols', cols); bureau.style.setProperty('--rmin', multi ? haut + 'px' : '0px');
  if(lecon){ const O = V2.filter(f => f !== fenLecon); O.forEach((f, i) => { const m = f.querySelectorAll('.fbar button[data-mv]'); m[0].disabled = i === 0 && droite; m[1].disabled = i === O.length - 1 && !droite; }); const m = fenLecon.querySelectorAll('.fbar button[data-mv]'); m[0].disabled = !droite; m[1].disabled = droite; }
  else V.forEach((f, i) => { const m = f.querySelectorAll('.fbar button[data-mv]'); m[0].disabled = i === 0; m[1].disabled = i === n - 1; });
  lie.sale(); suis(); }
function echange(a, b){ const m = document.createComment(''); a.replaceWith(m); b.replaceWith(a); m.replaceWith(b); }
/* déplacer une fenêtre : on la tire par sa barre et on la lâche sur une autre, elles échangent leurs places. Ou les deux flèches. */
function attrape(f){ const bar = f.querySelector('.fbar');
  bar.addEventListener('pointerdown', e => { if(e.target.closest('button') || !document.body.classList.contains('multi')) return; e.preventDefault();
    const x0 = e.clientX, y0 = e.clientY; let cible = null, parti = false;
    const move = ev => { const mx = ev.clientX - x0, my = ev.clientY - y0; if(!parti && Math.hypot(mx, my) < 6) return; parti = true; f.classList.add('bouge'); f.style.transform = `translate(${mx}px,${my}px)`;
      const sous = visibles().find(g => { if(g === f) return false; const r = g.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom; }) || null;
      if(sous !== cible){ if(cible) cible.classList.remove('cible'); cible = sous; if(cible) cible.classList.add('cible'); } };
    const fini = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', fini); removeEventListener('pointercancel', fini); f.classList.remove('bouge'); f.style.transform = '';
      if(cible){ cible.classList.remove('cible'); echange(f, cible); range(); } };
    addEventListener('pointermove', move); addEventListener('pointerup', fini); addEventListener('pointercancel', fini); });
  bar.querySelectorAll('button[data-mv]').forEach(b => { b.onclick = () => { const fixe = document.body.classList.contains('lfixe'), d = Number(b.dataset.mv);
    /* la leçon passe d'un bord à l'autre ; un outil échange sa place avec l'outil voisin */
    if(fixe && f === fenLecon){ const V = visibles(); if(d > 0) V[V.length - 1].after(f); else bureau.insertBefore(f, V[0]); range(); const autre = f.querySelector(`.fbar button[data-mv="${-d}"]`); (b.disabled && autre ? autre : b).focus(); return; }
    const V = visibles().filter(g => !fixe || g !== fenLecon), j = V.indexOf(f) + d; if(V[j]){ echange(f, V[j]); range(); b.focus(); }
    /* au bout de la rangée, du côté de la leçon : l'outil passe devant elle (la leçon change de bord) */
    else if(fixe){ const T = visibles(); if(d < 0 && T[0] === fenLecon) T[T.length - 1].after(fenLecon); else if(d > 0 && T[T.length - 1] === fenLecon) bureau.insertBefore(fenLecon, T[0]); range(); const autre = f.querySelector(`.fbar button[data-mv="${-d}"]`); (b.disabled && autre ? autre : b).focus(); } }; });
}
/* la feuille : on tire son en-tête vers le haut ou vers le bas, elle garde la hauteur où on la lâche (tout en bas : réduite ; tout en haut : en grand) */
let tirait = false, tapPoig = 0;
fHead.addEventListener('pointerdown', e => { if(FE.mode !== 'bas' || e.target.closest('.fb, .fx')) return; const y0 = e.clientY, H = bureau.clientHeight, h0 = feuilleEl.offsetHeight; let parti = false, hh = h0;
  const move = ev => { const dy = ev.clientY - y0; if(!parti && Math.abs(dy) < 8) return;
    if(!parti){ parti = true; feuilleEl.classList.add('tire'); document.body.classList.remove('plein'); feuilleEl.dataset.etat = 'mi'; }
    hh = Math.max(fHead.offsetHeight, Math.min(H, h0 - dy)); feuilleEl.style.height = hh + 'px'; };
  const fini = ev => { removeEventListener('pointermove', move); removeEventListener('pointerup', fini); removeEventListener('pointercancel', fini);
    if(!parti){ if(ev.type === 'pointerup' && e.target.closest('.fpoig')){ tapPoig = Date.now(); etatF(FE.etat === 'bas' ? 'mi' : 'bas'); } return; }     // un toucher sur la poignée (sans attendre le « clic » : un navigateur peut l'avaler juste après un glissé)
    feuilleEl.classList.remove('tire'); tirait = true; setTimeout(() => { tirait = false; }, 80);
    if(hh < fHead.offsetHeight + 80) FE.etat = 'bas'; else if(hh > H - 110) FE.etat = 'haut'; else { FE.etat = 'mi'; FE.h = Math.round(hh); } range(); };
  addEventListener('pointermove', move); addEventListener('pointerup', fini); addEventListener('pointercancel', fini); });
fHead.addEventListener('click', e => { if(tirait){ e.stopPropagation(); e.preventDefault(); } }, true);
const etatF = e => { FE.etat = e; range(); };
fHaut.onclick = () => etatF(ORD[Math.min(2, ORD.indexOf(FE.etat) + 1)]);
fBas.onclick = () => etatF(ORD[Math.max(0, ORD.indexOf(FE.etat) - 1)]);
fPoig.onclick = () => { if(Date.now() - tapPoig > 600) etatF(FE.etat === 'bas' ? 'mi' : 'bas'); };
fPlus.onclick = () => ouvreTiroir();

/* suivre la leçon : chaque outil dit comment il prend le nombre de la page (ou rien, si ce nombre ne lui va pas) */
const entreQ = (x, a, b) => Number.isInteger(x) && x >= a && x <= b, seulQ = f => L => L.length === 1 ? f(L[0]) : null;
const SUIT = {
  parts:seulQ(q => entreQ(q.b, 2, 12) && entreQ(q.a, 0, q.b) ? {n:q.b, pris:Array.from({length:q.a}, (_, i) => i)} : null),
  entiers:seulQ(q => entreQ(q.b, 2, 8) && entreQ(q.a, 1, 4*q.b) ? {d:q.b, a:q.a} : null),
  egales:seulQ(q => entreQ(q.b, 2, 6) && entreQ(q.a, 1, q.b) ? {a:q.a, b:q.b} : null),
  droite:seulQ(q => entreQ(q.b, 2, 10) && entreQ(q.a, 0, 20*q.b) ? {d:q.b, a:q.a, de:0} : null),
  comparer:L => L.length === 2 && L.every(q => entreQ(q.b, 2, 6) && entreQ(q.a, 1, q.b)) ? {a1:L[0].a, b1:L[0].b, a2:L[1].a, b2:L[1].b, rec:false} : null,
  quantite:seulQ(q => q.de && entreQ(q.b, 2, 6) && entreQ(q.a, 0, q.b) && q.de % q.b === 0 && q.de <= 60 ? {N:q.de, b:q.b, a:q.a} : null),
  tableau:seulQ(q => q.b > 0 && 1000 % q.b === 0 && q.a >= 0 && q.a < 10*q.b ? (m => ({u:Math.floor(m/1000), d:Math.floor(m/100) % 10, c:Math.floor(m/10) % 10, m:m % 10,
    niv:Math.max(m % 10 ? 3 : m % 100 ? 2 : 1, (LIE_CH[(lie.aide() || {}).id] || {}).niv || 3)}))(q.a*1000/q.b) : null),
  unites:seulQ(q => { const g = Object.keys(GRANDEURS).find(k => GRANDEURS[k][1].includes(q.u)); if(!g || q.a <= 0 || (q.a*1000) % q.b || q.a/q.b >= 10000) return null;
    const U = GRANDEURS[g][1], de = U.indexOf(q.u); return {g, n:String(q.a*1000/q.b/1000).replace('.', ','), de, vers:Math.min(U.length - 1, de + ({L:2, kg:3, km:3, m:2}[q.u] || 1))}; }),
  carre:seulQ(q => { if(!(q.b > 0 && 100 % q.b === 0 && entreQ(q.a, 0, 10*q.b - 1))) return null; let u = Math.floor(q.a/q.b), r = q.a - u*q.b; if(!r && u){ u--; r = q.b; } return {u, n:r*100/q.b, cases:null}; }),
  convert:seulQ(q => BAS100.includes(q.b) && entreQ(q.a, 0, q.b) ? {bi:BAS100.indexOf(q.b), a:q.a} : null)
};
/* le nombre que la leçon montre en ce moment (rien pendant un pari, rien si la leçon est cachée ou le lien coupé) */
function nombreLecon(){ const B = document.body; if(save.lie.off || !lie.aide() || lie.voile() || B.classList.contains('table') || B.classList.contains('plein')) return null;
  const L = (lie.libre ? [lie.libre] : lie.L).map(vQ); return L.length ? L : null; }
/* le nombre de la leçon, dit en court (pour la ligne d'état d'un outil) */
const nomQ = L => L.map(q => (q.ent ? String(q.a/q.b) : q.b > 24 && 1000 % q.b === 0 ? decT(q.a, q.b) : frS(q.a, q.b)) + (q.de ? ' de ' + q.de : '') + (q.u ? ' ' + q.u : '')).join(' et ');
/* ce que l'outil a reçu de la leçon : une photo, pour voir si l'élève l'a changé depuis */
const photo = w => w.p ? JSON.stringify(Object.keys(w.p).map(k => etats[w.id][k])) : '';
function basculeLien(){ save.lie.off = !save.lie.off; lie.libre = null; garde(); pied(); lie.maj(); ouverts.forEach(w => { w.sg = null; }); suis(); }
/* la ligne d'état : l'outil dit s'il suit la leçon, s'il ne peut pas, ou si l'élève l'a changé */
function dis(w){ const el = w.st, B = document.body; let t = '', cls = '', bt = null, k = 'lien';
  if(!lie.aide() || B.classList.contains('table') || B.classList.contains('plein')){ el.hidden = true; el.dataset.e = ''; return; }
  if(save.lie.off){ t = 'Lien coupé : ne suit pas la leçon.'; cls = 'non'; k = 'delie'; bt = ['Relier', basculeLien]; }
  else if(lie.voile()){ t = lie.moi ? 'À toi d’abord : l’outil répond après.' : lie.pari ? 'Parie d’abord : l’outil répond après.' : 'Valide d’abord : l’outil répond après.'; cls = 'att'; }
  else { const L = (lie.libre ? [lie.libre] : lie.L).map(vQ); if(!L.length){ el.hidden = true; el.dataset.e = ''; return; } const nom = nomQ(L);
    if(!SUIT[w.id]){ t = 'Ne suit pas la leçon : règle-le toi-même.'; cls = 'non'; k = 'delie'; }
    else if(!w.p){ t = `Ne peut pas montrer ${nom} : garde son réglage.`; cls = 'non'; k = 'delie'; }
    else if(photo(w) !== w.ref){ t = 'Tu as changé l’outil.'; cls = 'moi'; k = 'delie'; bt = ['Reprendre ' + nom, () => { w.sg = null; suis(); }]; }
    else { t = (lie.libre ? 'Suit ton essai : ' : 'Suit la leçon : ') + nom; cls = 'oui'; } }
  const cle = cls + '|' + t + '|' + (bt ? bt[0] : ''); el.hidden = false; if(el.dataset.cle === cle) return; el.dataset.cle = cle; el.dataset.e = cls; el.textContent = '';
  el.append(ico(k), h('span', null, nbT(t))); if(bt){ const b = h('button', {type:'button'}, nbT(bt[0])); b.onclick = bt[1]; el.append(b); } }
function suis(){ const L = nombreLecon();
  if(L){ const sg = JSON.stringify(L.map(q => [q.a, q.b, q.de || 0]));
    ouverts.forEach(w => { if(w.sg === sg) return; w.sg = sg; const f = SUIT[w.id]; w.p = f ? f(L) : null; if(!w.p) return; Object.assign(etats[w.id], w.p);
      if(w.pret){ w.ob.textContent = ''; OUTILS.find(o => o.id === w.id).monte(w.ob, etats[w.id]); w.ref = photo(w); w.el.classList.remove('suivi'); void w.el.offsetWidth; w.el.classList.add('suivi'); } }); }
  ouverts.forEach(w => { if(w.pret) dis(w); }); }
function fermeOutil(id){ const i = ouverts.findIndex(o => o.id === id); if(i < 0) return; ouverts[i].el.remove(); ouverts.splice(i, 1); if(FE.actif === id) FE.actif = null; range(); }
function fenOutil(id, lieu){ const O = OUTILS.find(o => o.id === id); if(!O) return; let w = ouverts.find(o => o.id === id); FE.actif = id;
  if(w){ w.lieu = lieu; w.el.dataset.lieu = lieu; return; }
  const ob = h('div', {class:'ob'}), ferme = h('button', {class:'ferme', 'aria-label':'Fermer l’outil ' + O.t, title:'Fermer'}, ico('croix')), st = h('div', {class:'fsuit', role:'status'}); st.hidden = true;
  const el = h('div', {class:'fen', 'data-id':id, 'data-lieu':lieu}, h('div', {class:'fbar'}, h('span', {class:'poig', 'aria-hidden':'true'}, '⠿⠿'), h('b', null, O.t),
    h('button', {'data-mv':'-1', 'aria-label':'Déplacer ' + O.t + ' avant', title:'Avant'}, ico('gauche')), h('button', {'data-mv':'1', 'aria-label':'Déplacer ' + O.t + ' après', title:'Après'}, ico('versDroite')), ferme), st, h('div', {class:'fcorps'}, ob));
  bureau.insertBefore(el, feuilleEl); etats[id] = Object.assign(JSON.parse(JSON.stringify(O.e)), etats[id] || {});
  w = {id, lieu, el, ob, st, sg:null, p:null, ref:'', pret:false}; ouverts.push(w); suis(); O.monte(ob, etats[id]); w.pret = true; w.ref = photo(w); dis(w); attrape(el);
  let tv = 0; const vois = () => { clearTimeout(tv); tv = setTimeout(() => { if(ouverts.includes(w)) dis(w); }, 40); }; ['pointerup', 'keyup', 'input', 'change', 'click'].forEach(k => ob.addEventListener(k, vois));
  ferme.onclick = () => fermeOutil(id); }
attrape(fenLecon); addEventListener('resize', range); lie.suiveurs.push(suis);
/* la pastille « vues cachées » de la leçon : on réduit la feuille d'outils, les vues reviennent */
lie.rouvre = () => { if(!FE.mode || FE.etat === 'bas') return false; etatF('bas'); return true; };

/* les petits dessins des boutons qui sont écrits dans la page */
const poseIco = (el, ...k) => { if(el){ el.textContent = ''; el.append(...k); } };
fenLecon.querySelectorAll('.fbar button[data-mv]').forEach(b => poseIco(b, ico(b.dataset.mv === '1' ? 'versDroite' : 'gauche')));
document.querySelectorAll('.ouvreBoite').forEach(b => { const sp = b.querySelector('span[aria-hidden]'); if(sp) poseIco(sp, ico('outils')); else poseIco(b, ico('outils'), ' Boîte à outils'); });
poseIco($('regler').querySelector('span[aria-hidden]'), ico('roue')); poseIco($('refaire').querySelector('span[aria-hidden]'), ico('refaire'));
poseIco($('tableOutils'), ico('outils'), ' Outils'); poseIco($('tiroir').querySelector('.ttete b'), ico('outils'), ' Boîte à outils');
poseIco($('tiroirFermer'), ico('croix')); poseIco($('quitter'), ico('croix'));

/* ═════════ LA BOÎTE À OUTILS : le tiroir sur le côté. On touche un outil, il s'ouvre. ═════════ */
const POUR = {part:['parts'], parts:['parts', 'entiers'], egal:['egales', 'droite'], comparer:['comparer', 'droite'], virgule:['tableau', 'convert', 'droite'], centimes:['carre', 'tableau', 'convert'],
  milliemes:['tableau', 'unites', 'glisse'], fois10:['glisse', 'unites'], arrondir:['arrondir'], division:['convert', 'entiers'], pourcent:['carre', 'solde', 'convert'], quantite:['quantite', 'solde'],
  addvirgule:['posee', 'tableau'], addfrac:['ajouter', 'comparer'], multiplier:['fois', 'quantite'], diviser:['diviser'], proportion:['proportion', 'unites'], relatifs:['relatifs'], puissances:['glisse', 'unites'],
  brevet:['convert', 'ajouter', 'fois', 'posee'], vie:['solde', 'quantite', 'convert', 'proportion', 'unites']};
let retour = null;
function ligneOutil(O, reco){ const w = ouverts.find(o => o.id === O.id), b = h('button', {class:'tout' + (reco ? ' reco' : '') + (w ? ' la' : '')}, h('span', {class:'tnom'}, h('b', null, O.t), h('small', null, O.d)), w ? h('span', {class:'ou'}, 'ouvert') : ico('versDroite', 'va'));
  b.dataset.outil = O.id; b.onclick = () => { fenOutil(O.id, 'ici'); if(FE.etat === 'bas') FE.etat = 'mi'; fermeTiroir(true); range(); const f = ouverts.find(o => o.id === O.id); if(f){ f.el.classList.remove('suivi'); void f.el.offsetWidth; f.el.classList.add('suivi'); } }; return b; }
function pied(){ const tel = !!modeF(), L = $('lienOutils'); $('allerTable').hidden = tel || vueTable || !ouverts.length; $('toutFermer').hidden = !ouverts.length;
  L.setAttribute('aria-pressed', String(!save.lie.off)); L.textContent = ''; L.append(ico(save.lie.off ? 'delie' : 'lien'), save.lie.off ? ' Lien coupé : les outils ne suivent pas la leçon' : ' Les outils suivent la leçon'); }
function ouvreTiroir(){ retour = document.activeElement; const L = $('tliste'), C = lie.aide(); L.textContent = '';
  $('tiroir').querySelector('.tsous').textContent = modeF() ? 'Touche un outil : il s’ouvre en bas de l’écran.' : 'Touche un outil : il s’ouvre à côté de la leçon.';
  const reco = C ? (POUR[C.id] || []).map(id => OUTILS.find(o => o.id === id)).filter(Boolean) : [];
  if(reco.length){ L.append(h('h3', {class:'rayon'}, 'Utiles pour ce chapitre')); reco.forEach(O => L.append(ligneOutil(O, true))); }
  OUTILS.forEach(O => { const ray = rayonDe(O.id); if(ray) L.append(h('h3', {class:'rayon'}, ray)); L.append(ligneOutil(O, false)); });
  pied(); if(window.speechSynthesis) speechSynthesis.cancel(); $('voile').hidden = $('tiroir').hidden = false; L.scrollTop = 0; $('tiroirFermer').focus(); }
function fermeTiroir(sansRetour){ $('voile').hidden = $('tiroir').hidden = true; if(sansRetour !== true && retour && retour.isConnected && retour.offsetParent) retour.focus(); }
document.querySelectorAll('.ouvreBoite').forEach(b => { b.onclick = ouvreTiroir; }); $('tableOutils').onclick = ouvreTiroir;
$('tiroirFermer').onclick = $('voile').onclick = fermeTiroir;
$('lienOutils').onclick = basculeLien;
$('allerTable').onclick = () => { vueTable = true; fermeTiroir(true); range(); };
$('tableRetour').onclick = () => { vueTable = false; range(); };
$('toutFermer').onclick = () => { ouverts.forEach(o => o.el.remove()); ouverts.length = 0; vueTable = false; FE.actif = null; fermeTiroir(); range(); };
addEventListener('keydown', e => { if(e.key !== 'Escape') return; if(!$('tiroir').hidden) fermeTiroir(); else if(reglOuvert) fermeRegl(); });

