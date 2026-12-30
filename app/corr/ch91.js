/* ═════════ ACCUEIL, AIDE, BARRE DE LEÇON : refaits d'après l'audit élève (AOU-01…15, 20…22, 107…126, 131…150) ═════════ */
/* ── de quoi parle chaque chapitre, en mots de tous les jours (l'écriture savante n'arrive qu'une fois le chapitre réussi) ── */
var SIMPLE = {part:'Couper en parts égales, et en prendre une', parts:'Prendre 2, 3, 4 parts d’un gâteau', egal:'Couper plus fin sans rien changer', comparer:'Voir qui a la plus grosse part',
  virgule:'Écrire une mesure avec une virgule', centimes:'Lire un prix, avec ses centimes', milliemes:'Des grammes dans un kilo', fois10:'10 fois plus, 10 fois moins', arrondir:'Dire un prix à peu près',
  division:'Partager 3 pizzas entre 4 amis', mixte:'3 pizzas et demie', pourcent:'Lire une batterie à 50 %', quantite:'Trouver une part d’un prix', addvirgule:'Compter ses courses, rendre la monnaie', addfrac:'Mettre des parts ensemble',
  multiplier:'La moitié d’une moitié', diviser:'Combien de verres dans la bouteille', proportion:'Refaire une recette pour plus de monde', evolution:'Les soldes, les hausses', relatifs:'Le froid sous zéro, les dettes', fracneg:'Des parts, mais sous zéro',
  puissances:'Écrire court les très grands nombres', cache:'Retrouver le nombre qui manque', brevet:'Plusieurs calculs à la suite', vie:'Des situations de la vie, avec tout ce que tu as appris'};
const motSimple = C => C.id === 'vie' ? `À faire en dernier. ${plu(C.scenes.length, 'page')}, puis le défi` : save.fait[C.id] || !SIMPLE[C.id] ? C.d : SIMPLE[C.id];
const nbFaits = () => Object.keys(save.fait || {}).filter(k => save.fait[k]).length;

/* ── les pages : pas vue (rien), vue (1), faite jusqu'au bout (2). Et l'endroit où on s'est arrêté, chapitre par chapitre. ── */
const idPage = (C, i) => { const X = C.scenes[i]; return String(X && X.id !== undefined ? X.id : i); };
function etatPage(C, i){ const P = save.pages && save.pages[C.id]; return P ? etatDans(P, C, i) : save.fait[C.id] ? 2 : 0; }
/* « tout » seul : tout le chapitre est fait. Mais une page du chapitre 1 s'appelle aussi « tout » : elle se range sous « page tout », sinon la voir cochait toutes les pages. */
function clePage(C, i){ const k = idPage(C, i); return k === 'tout' ? 'page tout' : k; }
function toutFait(P){ return !!P.tout && Object.keys(P).length === 1; }
function etatDans(P, C, i){ return toutFait(P) ? 2 : P[clePage(C, i)] || idPage(C, i) === 'tout' && P.tout || 0; }
function marquePage(C, i, v){ if(!save.pages || typeof save.pages !== 'object') save.pages = {}; if(etatPage(C, i) >= v) return;
  let P = save.pages[C.id]; if(!P || typeof P !== 'object' || Array.isArray(P)) P = save.pages[C.id] = {}; P[clePage(C, i)] = v; garde(); }
const pagesQuiRestent = C => C.scenes.map((X, i) => i).filter(i => etatPage(C, i) < 2);
/* fini pour de bon : le défi réussi ET toutes les pages faites. La coche ne dit rien d'autre. */
const complet = C => !!save.fait[C.id] && !pagesQuiRestent(C).length;
const resteChez = (C, v) => { const P = v.pages && v.pages[C.id]; return P ? C.scenes.filter((X, i) => etatDans(P, C, i) < 2).length : 0; };      // la même chose, dans la sauvegarde de quelqu'un d'autre
const pageDe = (C, p) => p === undefined ? -1 : C.scenes.findIndex(X => String(X.id) === String(p));
/* défi réussi sans la leçon : on ne rejoue que les pages qui restent, puis l'écran de fin */
let resteCi = -1;
function ouvreReste(ci){ const R = pagesQuiRestent(CH[ci]); resteCi = R.length ? ci : -1; jouer(ci, R.length ? R[0] : 0); }
/* défi raté : on retient la page à revoir (ou le début de la leçon, s'il y a trop d'idées ratées) */
function noteRate(C, rates){ if(!C || !C.scenes.length) return; const L = (rates || []).filter(x => pageDe(C, x.page) >= 0); if(!save.rate || typeof save.rate !== 'object') save.rate = {}; save.rate[C.id] = L.length && rates.length <= 4 ? String(L[0].page) : ''; if(!save.fait[C.id]) gardePlace(C, 'rate'); }
function gardePlace(C, v){ if(save.reste && save.reste !== C.id) save.reste = ''; if(!save.place || typeof save.place !== 'object') save.place = {}; if(v === null || save.fait[C.id] && v !== 'rate') delete save.place[C.id]; else { save.place[C.id] = v; save.der = C.id; } garde(); }
/* où reprendre ? {i, t} ou rien */
function placeDe(C){ const v = save.place && save.place[C.id]; if(v === undefined || save.fait[C.id]) return null; const n = C.scenes.length;
  if(v === 'defi') return {i:n, t:'le défi t’attend'}; if(v === 'rate'){ const k = Math.max(0, pageDe(C, (save.rate || {})[C.id] || undefined)); return {i:k, t:k ? `page ${k + 1}, à revoir` : 'la leçon, à revoir'}; } const i = C.scenes.findIndex((X, k) => idPage(C, k) === String(v)); return i > 0 ? {i, t:`page ${i + 1} sur ${n}`} : null; }
function ouvreChap(ci){ const C = CH[ci], P = placeDe(C); if(save.fait[C.id] && !complet(C)) return ouvreReste(ci); jouer(ci, P ? P.i : undefined); }
let passee = -1;             // la page qu'on vient de passer avec « › »

/* la liste des pages : on touche les traits du haut (trop fins pour un doigt), elle s'ouvre en grand */
function ouvrePages(){ const C = CH[ici.ci]; if(!C) return; fermeQui(); const n = C.scenes.length, avant = document.activeElement, fond = h('div', {id:'qui', class:'pagesL', role:'dialog', 'aria-modal':'true', 'aria-label':'Les pages du chapitre'}), x = h('button', {class:'qx', 'aria-label':'Fermer la liste'}, '✕'), G = h('div', {id:'pagesG'});
  const ferme = () => { fond.remove(); if(avant && avant.isConnected) avant.focus(); }; x.onclick = ferme; fond.onclick = e => { if(e.target === fond) ferme(); };
  for(let k = 0; k < n; k++){ const e = etatPage(C, k), b = h('button', {class:(k === ici.i ? 'la ' : '') + (e === 2 ? 'vu' : e === 1 ? 'vue' : ''), 'aria-label':`Page ${k + 1}, ${k === ici.i ? 'tu es ici' : e === 2 ? 'faite' : e === 1 ? 'vue, pas finie' : 'pas encore vue'}`}, h('b', null, String(k + 1)), h('small', null, k === ici.i ? 'ici' : e === 2 ? '✓ faite' : e === 1 ? 'vue' : '')); b.onclick = () => { fond.remove(); passee = -1; jouer(ici.ci, k); }; G.append(b); }
  const d = h('button', {class:'def' + (ici.i === n ? ' la' : save.fait[C.id] ? ' vu' : '')}, h('b', null, n ? 'Le défi' : 'Le bilan'), h('small', null, ici.i === n ? 'ici' : save.fait[C.id] ? '✓ réussi' : 'sans aide')); d.onclick = () => { fond.remove(); passee = -1; jouer(ici.ci, n); }; G.append(d);
  fond.append(h('div', {class:'qcarte'}, h('div', {class:'qtete'}, h('h2', null, 'Les pages'), x), h('p', {class:'qsous'}, `Chapitre ${ici.ci + 1} · ${nbT(C.t)}`, h('br'), 'Touche une page pour y aller.'), G)); document.body.append(fond); x.focus(); }
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ const q = document.querySelector('#qui.pagesL'); if(q) q.remove(); } });

/* « › » : tant que la page n'est pas finie, il dit « Passer ». Rien n'est bloqué. */
function motSuiv(){ const C = CH[ici.ci], m = $('suiv').querySelector('.mot'); if(!C || !m) return; const passe = ici.i < C.scenes.length && etatPage(C, ici.i) < 2 && $('next').hidden, t = passe ? 'Passer' : 'Suite';
  if(m.textContent !== t){ m.textContent = t; $('suiv').setAttribute('aria-label', passe ? 'Passer cette page sans la finir' : 'Page suivante'); } }

/* ── un débutant voit d'abord la question : Refaire, Régler, Outils et les vues attendent derrière « Autres boutons ».
      Touché une fois (ou un chapitre réussi) : ils restent. Les robots (?test) voient tout, sauf avec ?test&novice. ── */
const novice = () => (!TEST || location.search.includes('novice')) && !save.plus && !nbFaits();
function barreLecon(){ $('play').classList.toggle('novice', novice()); motSuiv(); }

/* ── la voix : elle se tait tant qu'on n'a pas dit oui (elle ne passe jamais sur « oui » toute seule). La question reste jusqu'au premier défi réussi ; ensuite, le bouton « Voix : non ». ── */
const aVoix = 'speechSynthesis' in window;
function voixADire(){ return aVoix && !save.voixVue && !nbFaits() && (!TEST || location.search.includes('voixq')); }
function voixOK(){ return !!save.voix && (!!save.voixVue || TEST && !location.search.includes('voixq')); }
function regleVoix(oui){ save.voix = !!oui; save.voixVue = 1; garde(); if(!oui && aVoix) speechSynthesis.cancel(); boutonVoix(); poseVoixAccueil(); }
function poseVoixAccueil(){ const v = $('voixB'), q = $('voixQ'), dem = voixADire(); if(!v || !q) return; v.hidden = !aVoix || dem; v.lastChild.textContent = 'Voix : ' + (voixOK() ? 'oui' : 'non'); v.setAttribute('aria-pressed', String(voixOK()));
  const i = v.querySelector('.ic'); if(i) i.replaceWith(ico(voixOK() ? 'son' : 'muet')); q.hidden = !dem; }
let lu = null;
const surligne = el => { if(lu) lu.classList.remove('parle'); lu = el; if(el) el.classList.add('parle'); };
const suisVoix = (u, el) => { u.addEventListener('start', () => surligne(el)); u.addEventListener('end', () => { if(lu === el) surligne(null); }); };
/* « Écouter » : relit la phrase. Il ne coupe jamais la voix, et marche même si la voix est coupée. */
function lisBloc(el){ if(!aVoix || !el) return; const d = document.createElement('div'); d.innerHTML = el.innerHTML; d.querySelectorAll('.ecoute').forEach(x => x.remove()); d.querySelectorAll('[data-dit]').forEach(f => f.replaceWith(' ' + f.dataset.dit + ' ')); const t = voixMots(d.textContent); if(!t) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .9; suisVoix(u, el); surligne(el); speechSynthesis.speak(u); } catch(e){} }
function ecouteBt(el){ if(!aVoix || !el.firstChild || el.querySelector('.ecoute') || !el.textContent.trim()) return; const bt = h('button', {class:'ecoute', type:'button', 'data-dit':'', 'aria-label':el.id === 'note' ? 'Écouter l’explication' : 'Écouter la question'}, ico('joue')); if(el.id === 'note') el.prepend(bt); else el.append(' ', bt); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.ecoute'); if(!b) return; e.preventDefault(); e.stopPropagation(); lisBloc(b.closest('#ask, #note, .fquest p') || b.parentNode); });

/* ── ce qui se pose une fois, au démarrage ── */
(() => {
  /* la barre de la leçon : un mot sous chaque dessin */
  const mot = (b, k, t) => { b.textContent = ''; b.append(ico(k), h('span', {class:'mot'}, t)); };
  mot($('prec'), 'gauche', 'Avant'); mot($('suiv'), 'versDroite', 'Suite'); mot($('refaire'), 'refaire', 'Refaire'); mot($('regler'), 'roue', 'Régler'); mot(document.querySelector('#nav .ouvreBoite'), 'outils', 'Outils');
  const pl = h('button', {id:'plusNav', class:'mid', type:'button', 'aria-label':'Montrer les autres boutons : refaire, régler, outils'}, ico('plus'), h('span', {class:'mot'}, 'Autres boutons')); pl.onclick = () => { save.plus = 1; garde(); barreLecon(); lie.sale(); $('refaire').focus(); }; $('prec').after(pl);
  $('suiv').onclick = () => { const C = CH[ici.ci]; if(!C || ici.i >= C.scenes.length) return; passee = $('next').hidden && etatPage(C, ici.i) < 2 ? ici.i : -1; jouer(ici.ci, ici.i + 1); };
  $('prec').onclick = () => { if(CH[ici.ci] && ici.i > 0){ passee = -1; jouer(ici.ci, ici.i - 1); } };
  new MutationObserver(motSuiv).observe($('next'), {attributes:true, attributeFilter:['hidden']});
  $('voix').onclick = () => { regleVoix(!voixOK()); if(save.voix) lisBloc($('ask')); };
  /* le nom de la fenêtre de gauche, et le défi sans outils */
  const m0 = montre; montre = id => { m0(id); const t = document.querySelector('#fenLecon .fbar b'); if(t) t.textContent = id === 'home' ? 'Accueil' : id === 'fin' ? 'Fin du chapitre' : 'La leçon'; $('play').classList.remove('defi'); surligne(null); barreLecon(); };
  /* un outil ouvert depuis l'accueil : en grand, il n'y a pas de leçon à garder visible */
  let parAccueil = false; const f0 = fenOutil; fenOutil = (id, lieu) => { const vide = !ouverts.length; if(vide && ici.ecran !== 'home' && parAccueil){ parAccueil = false; FE.etat = 'mi'; } f0(id, lieu); if(vide && lieu === 'ici' && ici.ecran === 'home' && modeF()){ parAccueil = true; FE.etat = 'haut'; } };
  /* l'accueil */
  const P = $('pilules'), lb = $('lectB'), v = h('button', {id:'voixB', class:'pilule', type:'button'}, ico('son'), h('span', null, 'Voix')); v.onclick = () => regleVoix(!voixOK()); if(P) P.append(v);
  if(lb){ const n = h('span', {class:'oui'}); lb.append(n); const maj = () => { n.textContent = document.documentElement.classList.contains('lectFacile') ? ' : oui' : ''; }; new MutationObserver(maj).observe(document.documentElement, {attributes:true, attributeFilter:['class']}); maj(); }
  const oui = h('button', {class:'agir', type:'button'}, 'Oui, lis'), non = h('button', {type:'button'}, 'Non, sans son'); oui.onclick = () => { regleVoix(true); try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('D’accord. Je lis les questions.'); u.lang = 'fr-FR'; speechSynthesis.speak(u); } catch(e){} }; non.onclick = () => regleVoix(false);
  $('vite').after(h('div', {id:'voixQ', hidden:''}, h('b', null, 'Je lis les questions à voix haute ?'), h('div', {class:'vqb'}, oui, non)));
  const mb = $('motsB'); if(mb){ mb.textContent = ''; mb.append(ico('livre'), h('span', null, 'Les mots')); }
  const qb = $('quiBtn'); if(qb && qb.firstElementChild) qb.firstElementChild.replaceWith(ico('perso')); majQui();
})();

/* ── le dessin épinglé : sur un petit écran, l'explication qui déborde défile SOUS le dessin, qui reste visible ── */
function epingle(M, sv){ const K = $('cadre'), N = $('note'), H = M.clientHeight; if(!N.textContent || !H || M.scrollHeight - H <= 6 || getComputedStyle($('play')).display === 'grid') return;
  const bord = K.offsetHeight - sv.getBoundingClientRect().height; if(bord > 12) return;      // une vue est ouverte sous le dessin : elle garde sa place
  const tout = H - [...M.children].filter(x => x !== K && x.id !== 'plusBas' && x.offsetHeight).reduce((t, x) => t + x.offsetHeight + 10, 0) - bord, mini = Math.max(96, H*.32);
  if(tout >= mini){ sv.style.maxHeight = Math.floor(tout) + 'px'; return; }                  // en plus petit, tout tient
  /* sinon la question, déjà lue, passe derrière le dessin (elle revient si on fait défiler vers le haut) */
  const haut = Math.round(Math.max(H*.3, H - N.offsetHeight - 10)); sv.style.maxHeight = haut - bord + 'px'; M.classList.add('epingle'); M.style.setProperty('--ep', haut + 9 + 'px'); M.style.setProperty('--ch', haut + 'px'); N.scrollIntoView({block:'nearest'}); }
/* ── « Les mots » : le chapitre de chaque mot (MOT_CH est rempli au montage, d'après les chapitres) ── */
const MOT_CH = {};
const MOT_BASE = {fraction:1, moitie:1, tiers:1, quart:1, numerateur:2, denominateur:2, demi:2, entier:2, unite:2, litre:2, recouper:3, recoller:3, simplifier:3, encadrer:4, repere:4, dixieme:5, virgule:5, chiffre:5, centieme:6, millieme:7, kilo:7, arrondir:9, decimal:10, pourcentage:12, reduction:12, inverse:17, proportion:18, oppose:20, negatif:20, relatif:20, exposant:22, puissance:22};
(() => { const mot = k => LEX.find(x => x.k === k), T = (x, y, t, n, st) => { const e = tx(x, y, t, 'etiq', n); if(st) e.setAttribute('style', st); return e; };
  /* la fraction s'écrit à côté du dessin ; sur la carte du haut (ou du bas), c'est ce nombre-là qui est entouré */
  const ecrite = q => g => { const F = barre({x:6, y:14, w:84, h:42, n:4}); F.parts.forEach((p, i) => prendre(p, i < 3)); g.append(F.g, T(110, 32, '3', 26, 'fill:var(--haut);font-weight:700'), s('line', {x1:98, y1:37, x2:122, y2:37, stroke:'var(--encre)', 'stroke-width':2.5}), T(110, 61, '4', 26, 'fill:var(--bas);font-weight:700'));
    if(q !== 'bas') g.append(T(161, 27, 'parts prises', 10)); if(q !== 'haut') g.append(T(162, 56, 'parts en tout', 10)); if(q) g.append(s('rect', {x:97, y:q === 'haut' ? 9 : 39, width:26, height:26, rx:7, fill:'none', stroke:q === 'haut' ? 'var(--haut)' : 'var(--bas)', 'stroke-width':2})); };
  [['fraction', ''], ['numerateur', 'haut'], ['denominateur', 'bas']].forEach(([k, q]) => { const M = mot(k); if(M) M.f = ecrite(q); });
  /* le tableau, avec la croix */
  const C = mot('prodcroix'); if(C){ C.d = '2 kilos coûtent 3 €. Et 4 kilos ? On multiplie en suivant le trait orange : 4\u00a0×\u00a03\u00a0=\u00a012. On divise par le nombre qui reste : 12\u00a0÷\u00a02\u00a0=\u00a06. Donc 4 kilos coûtent 6 €.';
    C.f = g => { g.append(s('line', {x1:108, y1:26, x2:130, y2:46, stroke:'var(--doux)', 'stroke-width':2, 'stroke-dasharray':'3 3'}), s('line', {x1:108, y1:46, x2:130, y2:26, stroke:'var(--haut)', 'stroke-width':4, 'stroke-linecap':'round'}));
      [[46, 6, '2 kilos'], [132, 6, '4 kilos'], [46, 38, '3 €'], [132, 38, '?']].forEach(([x, y, t], i) => g.append(s('rect', {x, y, width:60, height:27, rx:6, fill:i === 1 || i === 2 ? '#FFE3C7' : 'var(--carte)', stroke:'var(--trait2)', 'stroke-width':1.5}), T(x + 30, y + 18, t, 14))); g.append(T(23, 24, 'poids', 12), T(23, 56, 'prix', 12)); }; }
  const D = mot('droite'); if(D) D.d = D.d.replace(' Elle part de 0.', '');
  /* un nom sans la lettre « n » */
  /* (le nom « Réciter une table » est posé par la zone outils) */ })();
/* les pages où le chapitre fait taire les vues jusqu'au bout : pas de pastille non plus, même à la pause */
const VUES_TUES = {division:['chaine', '5', '6', '7']};
function pageMuette(){ const C = CH[ici.ci], L = C && VUES_TUES[C.id]; return !!L && !!C.scenes[ici.i] && L.includes(idPage(C, ici.i)); }
/* Toucher une vue, c'est l'avoir choisie : elle ne se replie plus sous le doigt quand la place se resserre (trouvé par le robot des vues liées, 24/12). */
lieEl.addEventListener('pointerdown', () => { lie.choisi = true; }, true);
/* Vue « Carré de 100 » : le nombre de cases, écrit sans mentir. 13,2 est exact : pas de « … ». 66,666… est coupé : on le dit. */
function c100(v){ const a = Math.round(v*1e6)/1e6, s = x => String(x).replace('.', ','); return Math.abs(a - Math.round(a)) < 1e-9 ? String(Math.round(a)) : Math.abs(a*10 - Math.round(a*10)) < 1e-6 ? s(Math.round(a*10)/10) : s(Math.floor(a*10 + 1e-6)/10) + '…'; }
/* Vue « Droite » : si la leçon écrit 7,4, le point s'appelle 7,4 lui aussi (et pas 74/10). Sous 1, la fraction reste : c'est le pont 7/10 ↔ 0,7. */
function vuDec(q){ const d = decT(q.a, q.b); return ['ask', 'note', 'scene', 'vif'].some(i => (($(i) || {}).textContent || '').includes(d)); }
/* Une sauvegarde abîmée (ou écrite par une vieille version) ne doit jamais casser une page : chaque rubrique reprend sa forme (trouvé par le robot de solidité, 24/12). */
function assainis(){ const O = x => !!x && typeof x === 'object' && !Array.isArray(x);
  ['pages', 'place', 'quand', 'idee', 'oeil', 'rate'].forEach(k => { if(save[k] !== undefined && !O(save[k])) save[k] = {}; });
  ['fait', 'regl', 'rev', 'lie'].forEach(k => { if(!O(save[k])) save[k] = {}; }); if(!O(save.lie.c)) save.lie.c = {};
  ['pages', 'rev', 'idee'].forEach(k => { const R = save[k]; if(R) Object.keys(R).forEach(c => { if(!O(R[c])) delete R[c]; }); }); }
assainis();
/* Filet de sécurité de la mise en lignes (trouvé par le robot « Lecture facile », 24/12) : une ligne « à ne pas couper » plus large que la place se laisse couper,
   et le calcul écrit en gros rapetisse juste assez. Rien ne sort par le côté : petit téléphone, texte agrandi, colonne étroite. */
{ const Z = ['ask', 'note', 'vif'].map(i => $(i)).filter(Boolean); let dem = 0;
  const tient = () => { dem = 0; const M = $('milieu'); if(!M || !M.clientWidth) return;
    Z.forEach(z => z.querySelectorAll('.plie').forEach(e => e.classList.remove('plie')));
    const V = $('vif'); if(V){ V.style.fontSize = ''; for(let k = 0; k < 3 && V.textContent; k++){ if(V.scrollWidth - V.clientWidth <= 1) break; V.style.fontSize = Math.max(12, parseFloat(getComputedStyle(V).fontSize)*V.clientWidth/V.scrollWidth*.98).toFixed(1) + 'px'; } }
    Z.forEach(z => { if(!z.textContent) return; const d = z.getBoundingClientRect().right + 1;
      for(let k = 0; k < 4; k++){ const L = [...z.querySelectorAll('*')].filter(e => !e.classList.contains('plie') && (e.getBoundingClientRect().right > d || e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0) && getComputedStyle(e).whiteSpace === 'nowrap'); if(!L.length) break; L.forEach(e => e.classList.add('plie')); } }); };
  const demande = () => { if(!dem) dem = requestAnimationFrame(tient); };
  Z.forEach(z => new MutationObserver(demande).observe(z, {childList:true, characterData:true, subtree:true})); addEventListener('resize', demande);
  new MutationObserver(demande).observe(document.documentElement, {attributes:true, attributeFilter:['class']}); }
/* Bilan du Coup d'œil : une carte de mots (« cinq sixièmes ») s'écrit sur deux lignes, en plus gros ; et le nom de gauche reste court (la fraction du dessin). */
function bilMots(sp){ return sp && sp.type === 'ecrit' && typeof sp.txt === 'string' && sp.txt.length > 9 && sp.txt.split(' ').length === 2 ? Object.assign({}, sp, {txt:undefined, lignes:sp.txt.split(' ')}) : sp; }
function bilNom(p, nom){ const E = [p.g, p.d].filter(sp => sp.type === 'ecrit'); return !p.nom && nom.length > 12 && E.length === 1 ? pNom(E[0] === p.g ? p.d : p.g) : nom; }
/* Le même filet pour les réponses : un mot plus large que son bouton (« La grande » en « Lecture facile ») rapetisse juste assez pour tenir. */
{ const A = $('ans'); let dem = 0;
  const tient = () => { dem = 0; A.querySelectorAll('button').forEach(b => { if(b.dataset.serre){ b.style.fontSize = ''; delete b.dataset.serre; }
    for(let k = 0; k < 3 && b.clientWidth && b.scrollWidth > b.clientWidth + 1; k++){ b.style.fontSize = Math.max(14, parseFloat(getComputedStyle(b).fontSize)*b.clientWidth/b.scrollWidth*.97).toFixed(1) + 'px'; b.dataset.serre = 1; } }); };
  const demande = () => { if(!dem) dem = requestAnimationFrame(tient); };
  new MutationObserver(demande).observe(A, {childList:true, subtree:true, characterData:true}); addEventListener('resize', demande);
  new MutationObserver(demande).observe(document.documentElement, {attributes:true, attributeFilter:['class']}); }
/* Sur un grand écran, la colonne du texte ne défile pas. Si elle dépasse en bas (« Lecture facile », longue explication), le texte rapetisse d'un cran, jusqu'à ce que « Continuer » tienne à l'écran. */
{ const P = $('play'), CR = ['serre1', 'serre2', 'serre3', 'serre4', 'serre5']; let dem = 0;
  const tient = () => { dem = 0; if(!P || !P.clientHeight) return; if(P.classList.contains('serre1')) P.classList.remove(...CR); if(P.clientWidth < 1000) return;
    for(let k = 0; k < CR.length && P.scrollHeight > P.clientHeight + 1; k++) P.classList.add(CR[k]); };
  const demande = () => { if(!dem) dem = requestAnimationFrame(tient); };
  if(P){ new MutationObserver(demande).observe(P, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['hidden']}); addEventListener('resize', demande);
    new MutationObserver(demande).observe(document.documentElement, {attributes:true, attributeFilter:['class']}); } }
/* « stop » est le signal interne « cette page a été quittée » : ce n'est pas une erreur, il ne doit pas s'afficher comme telle dans la console. */
addEventListener('unhandledrejection', e => { if(e.reason === 'stop') e.preventDefault(); });
/* 30/12 — à « Continuer », le dessin s'affichait d'abord dans un grand cadre vide, puis le cadre se resserrait 80 ms plus tard (un saut à chaque page).
   Cause : la puce « Voir un autre dessin » se mettait à jour 20 ms après le rangement, et le rangement ne repassait qu'à l'écho suivant.
   Maintenant : si cette mise à jour change ce qui est affiché, la page est rangée tout de suite, dans le même geste. (Le rangement, lui, fait d'abord la mise à jour en attente : voir ch91.py.) */
{ const maj1 = lie.maj, rc = e => { const q = e.getBoundingClientRect(); return Math.round(q.top) + ':' + Math.round(q.height); },
    vu = () => { try { const c = document.getElementById('lieCache'); return [document.getElementById('lie').hidden, c.hidden, c.dataset.t, c.className, rc($('scene')), rc($('ask')), rc($('note')), rc($('ans')), $('play').className, $('milieu').className, $('ans').className].join('|'); } catch(e){ return ''; } };
  /* si la mise à jour des vues a déplacé quoi que ce soit, le rangement complet repasse tout de suite : un seul résultat possible, celui du rangement */
  lie.maj = function(){ const jouer = ici.ecran === 'play', a = jouer ? vu() : '', r = maj1.apply(lie, arguments); /* vues ouvertes dans la leçon : cette mise à jour fait elle-même tout le rangement, on n'y touche pas */ try { if(jouer && lie.serre && document.getElementById('lie').hidden && vu() !== a) lie.serre(); } catch(e){} return r; }; }
/* 30/12 — « Revoir » : rejouer ce que le dessin vient de faire tout seul, sans refaire la page. Vaut pour toutes les pages des 25 chapitres.
   Comment : après chaque geste, on garde une copie du dessin, puis la liste de tout ce qui y change (avec l'heure). Si le dessin a bougé un moment,
   une puce « Revoir » se pose dans un coin libre du cadre. Elle rejoue la liste dans le vrai dessin (mêmes couleurs, mêmes glissements), puis remet le dessin d'aujourd'hui.
   La puce est posée par-dessus le cadre : elle ne pousse rien, la page ne bouge pas quand elle arrive. */
{ const sv = $('scene'), K = $('cadre'), ID = new WeakMap(); let nid = 0, rec = null, pret = null, jeu = null, tCalme = 0;
  const idDe = n => { let i = ID.get(n); if(!i){ i = ++nid; ID.set(n, i); } return i; };
  const marche = r => { const w = document.createTreeWalker(r, 5), L = [r]; let n; while((n = w.nextNode())) L.push(n); return L; };          // 5 : les balises et les textes
  const copie = n => ({c:n.cloneNode(true), ids:marche(n).map(idDe)});
  const bt = h('button', {id:'revoir', type:'button', 'aria-label':'Revoir ce que le dessin vient de faire'}, s('svg', {viewBox:'0 0 24 24', 'aria-hidden':'true'}, s('path', {d:'M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5'})), h('b', null, 'Revoir')); bt.hidden = true; K.append(bt);
  const cache = () => { pret = null; bt.hidden = true; };
  /* le coin où la puce recouvre le moins le dessin : bas-gauche, haut-gauche, haut-droite, bas-droite (un fond qui prend presque tout le cadre ne compte pas) */
  const pose = () => { const R = sv.getBoundingClientRect(), fond = R.width*R.height*.85, c = $('lieCache'), F = [...sv.querySelectorAll('text,rect,circle,path,line,ellipse,polygon,polyline,image,use')].map(e => e.getBoundingClientRect()).filter(r => r.width*r.height > 0 && r.width*r.height < fond); if(c && !c.hidden) F.push(c.getBoundingClientRect());
    let mieux = '', min = Infinity; for(const coin of ['', 'hg', 'hd', 'bd']){ bt.className = coin; const b = bt.getBoundingClientRect(); let a = 0; for(const r of F){ const w = Math.min(r.right, b.right + 2) - Math.max(r.left, b.left - 2), hh = Math.min(r.bottom, b.bottom + 2) - Math.max(r.top, b.top - 2); if(w > 0 && hh > 0) a += w*hh; } if(a < min){ min = a; mieux = coin; } if(!a) break; } bt.className = mieux; };
  const montre = () => { bt.hidden = false; try { pose(); } catch(e){ bt.className = ''; } };
  const debut = () => { if(jeu) return; clearTimeout(tCalme); rec = ici.ecran === 'play' ? {t0:performance.now(), base:copie(sv), ops:[], plein:false} : null; if(ici.ecran !== 'play') cache(); };
  /* le dessin s'est calmé : s'il a vraiment bougé (au moins 5 temps, sur plus de 0,6 s), on propose de le revoir */
  const calme = () => { if(!rec || jeu || ici.ecran !== 'play') return; const O = rec.ops; if(O.length < 4) return; const temps = new Set(O.map(o => Math.round(o.t/40))); if(temps.size < 5 || O[O.length - 1].t - O[0].t < 600) return; pret = {base:rec.base, ops:O.slice()}; montre(); };
  const obs = new MutationObserver(L => { if(jeu || !rec || rec.plein) return; const t = performance.now() - rec.t0, neufs = new Set();
    for(const m of L){ if(m.type === 'attributes'){ if(m.target === sv && m.attributeName !== 'viewBox') continue; rec.ops.push({t, k:'a', id:idDe(m.target), n:m.attributeName, v:m.target.getAttribute(m.attributeName)}); }
      else if(m.type === 'characterData') rec.ops.push({t, k:'c', id:idDe(m.target), v:m.target.data});
      else { m.removedNodes.forEach(n => rec.ops.push({t, k:'-', id:idDe(n)})); m.addedNodes.forEach(n => { if(n.nodeType !== 1 && n.nodeType !== 3 || neufs.has(n)) return; marche(n).forEach(x => neufs.add(x)); const c = copie(n); rec.ops.push({t, k:'+', id:idDe(m.target), av:m.nextSibling ? idDe(m.nextSibling) : 0, c:c.c, ids:c.ids}); }); } }
    if(rec.ops.length > 6000) rec.plein = true; /* un simple recadrage (la page se range, l'aide s'ouvre) ne périme pas la redite ; un vrai changement du dessin, si */ if(pret && L.some(m => !(m.target === sv && m.type === 'attributes'))) cache(); clearTimeout(tCalme); tCalme = setTimeout(calme, 600); });
  obs.observe(sv, {subtree:true, childList:true, attributes:true, characterData:true});
  const stop = () => { if(!jeu) return; const J = jeu; cancelAnimationFrame(J.raf); clearTimeout(J.fin); sv.textContent = ''; sv.append(J.vivants); J.vb === null ? sv.removeAttribute('viewBox') : sv.setAttribute('viewBox', J.vb); J.st === null ? sv.removeAttribute('style') : sv.setAttribute('style', J.st); K.classList.remove('rejoue'); obs.takeRecords(); jeu = null; if(lie.revoir.du){ lie.revoir.du = false; try { lie.serre(); } catch(e){} obs.takeRecords(); } };
  const joue = () => { if(!pret || jeu) return; const P = pret, r = sv.getBoundingClientRect(), J = jeu = {vivants:document.createDocumentFragment(), vb:sv.getAttribute('viewBox'), st:sv.getAttribute('style'), raf:0, fin:0}, M = new Map();
    try { speechSynthesis.cancel(); } catch(e){}
    K.classList.add('rejoue'); sv.style.width = r.width + 'px'; sv.style.height = r.height + 'px'; sv.style.maxHeight = 'none'; while(sv.firstChild) J.vivants.append(sv.firstChild);
    const B = P.base.c.cloneNode(true), LB = marche(B); P.base.ids.forEach((id, k) => M.set(id, k ? LB[k] : sv)); const vb = B.getAttribute('viewBox'); if(vb) sv.setAttribute('viewBox', vb); while(B.firstChild) sv.append(B.firstChild);
    const fais = o => { const n = M.get(o.id); if(!n) return; try {
        if(o.k === 'a'){ o.v === null ? n.removeAttribute(o.n) : n.setAttribute(o.n, o.v); } else if(o.k === 'c') n.data = o.v; else if(o.k === '-'){ if(n !== sv) n.remove(); }
        else { const c = o.c.cloneNode(true), Lc = marche(c); o.ids.forEach((id, i) => M.set(id, Lc[i])); const av = o.av && M.get(o.av); n.insertBefore(c, av && av.parentNode === n ? av : null); } } catch(e){} };
    /* les heures : comme en vrai, mais un silence de plus de 1,2 s est ramené à 1,2 s */
    const T = []; let d = 450; P.ops.forEach((o, i) => { if(i) d += Math.min(1200, o.t - P.ops[i - 1].t); T.push(d); }); let k = 0; const t0 = performance.now();
    const pas = () => { if(jeu !== J) return; const t = performance.now() - t0; while(k < T.length && T[k] <= t) fais(P.ops[k++]); if(k < T.length) J.raf = requestAnimationFrame(pas); else J.fin = setTimeout(stop, 900); }; J.raf = requestAnimationFrame(pas); };
  bt.onclick = () => { if(bt.dataset.stop){ delete bt.dataset.stop; return; } joue(); };
  /* un geste, n'importe où : s'il y a une redite en cours, elle s'arrête. Sur le dessin ou sur la puce, ce geste ne fait que l'arrêter. */
  addEventListener('pointerdown', e => { if(!jeu) return; const sur = e.target.closest && (e.target.closest('#revoir') ? 1 : e.target.closest('#scene') ? 2 : 0); stop(); if(sur === 1) bt.dataset.stop = '1'; if(sur){ e.stopPropagation(); if(sur === 2) e.preventDefault(); } }, true);
  let tDeb = 0; const geste = e => { if(e.target.closest && e.target.closest('#revoir')) return; const m = performance.now(); if(m - tDeb < 60) return; tDeb = m; debut(); };
  addEventListener('pointerup', geste, true); addEventListener('click', geste, true); addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') geste(e); }, true);
  lie.revoir = {joue, stop, pret:() => !!pret, enJeu:() => !!jeu, debut}; }

/* 30/12 — après « Valider », le nombre n'est plus secret : les vues liées s'ouvraient, puis l'explication arrivait un dixième de seconde après et les repliait.
   On voyait un panneau s'ouvrir et se refermer. Maintenant, quand le voile tombe pendant une question, les vues attendent un instant :
   si l'explication arrive, tout se range en une seule fois ; sinon elles s'ouvrent, à peine plus tard. */
{ const v0 = lie.voile, D = TEST && !location.search.includes('lent') ? 40 : 260; let brut = false, chute = -1e9, page = '', tA = 0;
  lie.voile = function(){ const v = v0.apply(lie, arguments); if(ici.ecran !== 'play'){ brut = v; return v; } const t = performance.now(), cle = ici.ci + ':' + ici.i;
    if(v){ brut = true; page = cle; return true; }
    if(brut){ brut = false; chute = page === cle ? t : -1e9; }
    if(t - chute < D && !$('note').textContent && $('next').hidden){ if(!tA) tA = setTimeout(() => { tA = 0; try { if(ici.ecran === 'play') lie.maj(); } catch(e){} }, Math.ceil(D - (t - chute)) + 5); return true; }
    return false; }; }
