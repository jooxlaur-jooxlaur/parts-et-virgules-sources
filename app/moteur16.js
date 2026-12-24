
/* ═════════ SECTION 16 : QUI JOUE ? · SUIVI PAR IDÉE · RÉVEIL · MISSION ═════════
   L'app sert à plusieurs personnes, à des moments différents (un élève, un autre, une classe entière devant un écran).
   Chacun a son nom (un prénom, « 5eA »…) et sa propre sauvegarde. « Invité » : rien n'est gardé. Tout reste sur l'appareil. */
const cleDe = id => id ? 'parts-virgules@' + id : 'parts-virgules';
const gardeProfils = () => { try { localStorage.setItem('parts-virgules-profils', JSON.stringify(__prof)); } catch(e){} };
const nomProfil = () => window.__invite ? 'Invité' : ((__prof.liste.find(x => x.id === __prof.actif) || {}).nom || 'Moi');
const lisSave = id => { try { const v = JSON.parse(localStorage.getItem(cleDe(id)) || 'null'); return v && typeof v === 'object' ? convertis(v) : {}; } catch(e){ return {}; } };
/* on vide et on remplit le même objet : tout le reste du code garde sa référence */
function chargeSave(v){ Object.keys(save).forEach(k => delete save[k]); Object.assign(save, {v:2, fait:{}, voix:true, regl:{}, rev:{}}, v || {}); if(!save.rev || typeof save.rev !== 'object') save.rev = {}; if(!save.lie || typeof save.lie !== 'object') save.lie = {}; if(!save.lie.c || typeof save.lie.c !== 'object') save.lie.c = {}; if(!save.fait || typeof save.fait !== 'object') save.fait = {}; if(!save.regl || typeof save.regl !== 'object') save.regl = {}; if(typeof assainis === 'function') assainis(); }
function prendsProfil(id){ window.__invite = false; __prof.actif = id; window.__cleSave = cleDe(id); gardeProfils(); chargeSave(lisSave(id)); apresProfil(); }
function prendsInvite(){ window.__invite = true; chargeSave({aideVue:1}); apresProfil(); }
function apresProfil(){ document.documentElement.classList.toggle('lectFacile', !!save.lect); const lb = $('lectB'); if(lb) lb.setAttribute('aria-pressed', String(!!save.lect)); majQui(); accueil(); }
const majQui = () => { const b = $('quiBtn'); if(b){ b.lastChild.textContent = ' ' + nomProfil(); b.classList.toggle('inv', !!window.__invite); } };
const faitsDe = v => Object.keys((v && v.fait) || {}).filter(k => v.fait[k]).length;

function ouvreQui(){ fermeQui(); const fond = h('div', {id:'qui', role:'dialog', 'aria-modal':'true', 'aria-label':'Qui joue ?'}), carte = h('div', {class:'qcarte'}); fond.append(carte); document.body.append(fond);
  fond.onclick = e => { if(e.target === fond) fermeQui(); };
  const dessine = () => { carte.textContent = ''; const x = h('button', {class:'qx', 'aria-label':'Fermer'}, '✕'); x.onclick = fermeQui;
    carte.append(h('div', {class:'qtete'}, h('h2', null, 'Qui joue ?'), x), h('p', {class:'qsous'}, 'Chacun garde sa progression. Tout reste sur cet appareil.'));
    const L = h('div', {class:'qliste'}); carte.append(L);
    __prof.liste.forEach(P => { const actif = !window.__invite && P.id === __prof.actif, n = faitsDe(actif ? save : lisSave(P.id)),
        b = h('button', {class:'qnom' + (actif ? ' actif' : '')}, h('b', null, P.nom || 'Moi'), h('small', null, n ? plu(n, 'chapitre') + (n > 1 ? ' réussis' : ' réussi') : 'pas encore commencé')),
        e = h('button', {class:'qedit', 'aria-label':'Changer le nom ou effacer ' + (P.nom || 'Moi')}, '✎');
      b.onclick = () => { fermeQui(); prendsProfil(P.id); }; e.onclick = () => edite(P); L.append(h('div', {class:'qligne'}, b, e)); });
    const plus = h('button', {class:'qplus'}, '＋ Ajouter un prénom ou une classe'); plus.onclick = () => edite(null);
    const inv = h('button', {class:'qinv' + (window.__invite ? ' actif' : '')}, h('b', null, 'Invité'), h('small', null, 'pour montrer ou essayer : rien n’est gardé')); inv.onclick = () => { fermeQui(); prendsInvite(); };
    carte.append(plus, inv); };
  const edite = P => { carte.textContent = ''; const champ = h('input', {type:'text', maxlength:'18', placeholder:'Prénom ou classe', 'aria-label':'Prénom ou classe', autocomplete:'off'}); champ.value = P ? (P.nom || 'Moi') : '';
    const ok = h('button', {class:'agir'}, P ? 'Garder ce nom' : 'Ajouter'), ret = h('button', null, 'Retour'), msg = h('p', {class:'qsous'}, '');
    const valide = () => { const nom = champ.value.trim().slice(0, 18); if(!nom){ msg.textContent = 'Écris un prénom ou une classe.'; return; }
      if(__prof.liste.some(x => x !== P && (x.nom || 'Moi').toLowerCase() === nom.toLowerCase())){ msg.textContent = 'Ce nom existe déjà.'; return; }
      if(P){ P.nom = nom; gardeProfils(); majQui(); dessine(); } else { const id = 'p' + Date.now().toString(36); __prof.liste.push({id, nom}); gardeProfils(); fermeQui(); prendsProfil(id); } };
    ok.onclick = valide; ret.onclick = dessine; champ.onkeydown = e => { if(e.key === 'Enter') valide(); };
    carte.append(h('div', {class:'qtete'}, h('h2', null, P ? 'Changer le nom' : 'Nouveau nom')), champ, msg, h('div', {class:'qbtns'}, ok, ret));
    if(P && __prof.liste.length > 1){ const sup = h('button', {class:'qsup'}, 'Effacer ' + (P.nom || 'Moi') + ' et sa progression');
      sup.onclick = () => { carte.textContent = ''; const oui = h('button', {class:'qsup'}, 'Oui, effacer'), non = h('button', {class:'agir'}, 'Non, garder');
        oui.onclick = () => { try { localStorage.removeItem(cleDe(P.id)); } catch(e){} __prof.liste = __prof.liste.filter(x => x !== P); const etait = P.id === __prof.actif; if(etait) __prof.actif = __prof.liste[0].id; gardeProfils(); if(etait && !window.__invite){ fermeQui(); prendsProfil(__prof.actif); } else dessine(); };
        non.onclick = dessine; carte.append(h('div', {class:'qtete'}, h('h2', null, 'Effacer ' + (P.nom || 'Moi') + ' ?')), h('p', {class:'qsous'}, 'Sa progression sera perdue. On ne peut pas revenir en arrière.'), h('div', {class:'qbtns'}, non, oui)); };
      carte.append(sup); }
    setTimeout(() => champ.focus(), 50); };
  dessine(); }
function fermeQui(){ const q = $('qui'); if(q) q.remove(); }
(() => { const b = h('button', {id:'quiBtn', class:'pilule', type:'button', 'aria-label':'Qui joue ? Changer de personne'}, h('span', {'aria-hidden':'true'}, '👤'), ' '); b.onclick = ouvreQui;
  const hd = document.querySelector('#home h1'); if(hd) hd.after(b); majQui();
  /* plusieurs noms sur cet appareil : on demande qui joue à chaque ouverture (ce n'est pas forcément la même personne qu'hier) */
  if(__prof.liste.length > 1 && (!TEST || location.search.includes('qui'))) setTimeout(ouvreQui, 300); })();

/* ───────── le suivi par idée ─────────
   Chaque question de défi étiquetée QD('idée', page) laisse une trace : juste ou raté, et quand. Une idée « fragile » = sa dernière réponse était fausse. */
const cleIdee = (C, f) => C.id + '|' + f.idee;
function noteIdee(C, f, ok){ if(!C || !f || !f.idee) return; if(!save.idee || typeof save.idee !== 'object') save.idee = {};
  const k = cleIdee(C, f), x = save.idee[k] || {j:0, f:0, s:0}; if(ok){ x.j++; x.s++; } else { x.f++; x.s = 0; } x.t = maintenant(); x.p = f.page; save.idee[k] = x; garde(); }
const listeDefi = C => (typeof C.defi === 'function' ? C.defi() : C.defi) || [];
/* les idées fragiles, de la plus ancienne à la plus récente : [{C, idee, page, f (la question)}] */
function fragiles(){ const I = save.idee || {}, out = [];
  Object.keys(I).forEach(k => { const x = I[k]; if(!(x.f > 0 && x.s === 0)) return; const [cid, idee] = k.split('|'), C = CH.find(c => c.id === cid); if(!C) return;
    const f = shuffle(listeDefi(C).filter(q => q.idee === idee))[0]; if(f) out.push({C, idee, page:x.p, f, t:x.t}); });
  return out.sort((a, b) => a.t - b.t); }
/* « À consolider » : jusqu'à 5 questions, une par idée fragile. Raté : la raison, et un bouton vers la page de la leçon. */
async function consolide(){ const F = fragiles().slice(0, 5); if(!F.length){ accueil(); return; }
  const my = ++jeton, S = cur = contexte(my); ici.ci = -1; ici.i = 0; montre('play'); $('play').classList.add('revision'); boutonVoix(); $('points').textContent = '';
  try { S.vide(); S.svg.append(tx(170, 140, 'À consolider', 'etiq', 38), tx(170, 185, plu(F.length, 'idée') + ' · une question chacune', 'etiq doux', 18));
    S.ask('Ces idées t’ont résisté. On les reprend, une par une.'); await S.suite('C’est parti'); const bilan = [];
    for(let i = 0; i < F.length; i++){ S.vide(); S.vif(`À consolider · ${i + 1} sur ${F.length}`); S.q = i; const ok = await F[i].f(S); noteIdee(F[i].C, F[i].f, ok); bilan.push(ok);
      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Regarde. ' + (S.pourquoi || 'La bonne réponse est montrée.'), !ok); await S.suite(); }
    S.q = 'fin'; jeton++; montre('fin'); const bons = bilan.filter(x => x).length; $('finTitre').textContent = bons === F.length ? 'Consolidé. Ces idées tiennent.' : `${bons} sur ${F.length}. Il reste à revoir :`;
    const L = $('finListe'), B = $('finBtns'); L.textContent = ''; B.textContent = '';
    F.forEach((x, i) => { const li = h('li', {class:'revl' + (bilan[i] ? '' : ' non')}, h('span', {class:'m'}, bilan[i] ? '✓' : '↻'), h('b', null, x.idee), h('small', null, nbT(x.C.t)));
      if(!bilan[i]){ const b = h('button', {class:'pilule'}, 'Revoir la page'); b.onclick = () => jouer(CH.indexOf(x.C), Math.max(0, x.C.scenes.findIndex(X => X.id === x.page))); li.append(b); } L.append(li); });
    const m = h('button', {class:'agir'}, 'Accueil'); m.onclick = accueil; B.append(m);
  } catch(e){ if(e !== 'stop') throw e; } }

/* ───────── le réveil : avant un chapitre, 2 questions sur ce qui va servir ─────────
   Jamais un verrou : « Passer » est toujours là. Si c'est raté, on propose de revoir la page d'où vient l'idée, ou de continuer quand même. */
const PRE = {parts:['part'], egal:['parts'], comparer:['egal', 'parts'], virgule:['parts', 'egal'], centimes:['virgule'], milliemes:['centimes'], fois10:['milliemes'], arrondir:['milliemes', 'comparer'],
  division:['parts'], mixte:['division', 'parts'], pourcent:['centimes'], quantite:['parts', 'pourcent'], addvirgule:['milliemes'], addfrac:['egal', 'comparer'], multiplier:['quantite'], diviser:['multiplier'],
  proportion:['multiplier', 'quantite'], evolution:['pourcent', 'quantite'], relatifs:['addvirgule'], fracneg:['relatifs', 'addfrac'], puissances:['fois10', 'multiplier'], cache:['addfrac', 'multiplier'], brevet:['addfrac', 'multiplier', 'evolution']};
const REVEIL_OK = () => !window.__invite && (!TEST || location.search.includes('reveil'));
async function reveil(S, C){ if(!REVEIL_OK() || save.fait[C.id]) return; const pre = (PRE[C.id] || []).map(id => CH.find(c => c.id === id)).filter(Boolean); if(!pre.length) return;
  /* un chapitre réussi il y a moins de 20 heures est encore chaud : pas besoin de le réveiller */
  const froids = pre.filter(P => !(save.quand && save.quand[P.id] && maintenant() - save.quand[P.id] < 20*36e5)); if(!froids.length) return;
  const Q = []; froids.forEach(P => { const L = listeDefi(P), frag = L.filter(f => f.idee && save.idee && save.idee[cleIdee(P, f)] && save.idee[cleIdee(P, f)].s === 0), f = shuffle(frag.length ? frag : L.slice())[0]; if(f) Q.push({C:P, f}); });
  const deux = Q.slice(0, 2); if(!deux.length) return; $('points').textContent = ''; $('play').classList.add('revision'); const finR = () => { $('play').classList.remove('revision'); S.q = undefined; };
  S.vide(); S.svg.append(tx(170, 135, 'Le réveil', 'etiq', 40), tx(170, 180, plu(deux.length, 'question') + ' sur ce qui va servir', 'etiq doux', 18));
  S.ask('Avant ce chapitre, on réveille ce qu’il te faut.'); const passe = h('button', {class:'second', id:'passe'}, 'Passer'); let saute = false; const pr = S.suite('C’est parti'); passe.onclick = () => { saute = true; $('next').click(); }; $('ans').append(passe); await pr; passe.remove(); if(saute){ finR(); return; }
  for(let i = 0; i < deux.length; i++){ S.vide(); S.vif(`Le réveil · question ${i + 1} sur ${deux.length}`); S.q = 'r' + i; const {C:P, f} = deux[i], ok = await f(S); noteIdee(P, f, ok);
    if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Regarde. ' + (S.pourquoi || 'La bonne réponse est montrée.'), !ok);
    if(ok){ await S.suite(); continue; }
    /* raté : cette idée sert dans le chapitre qui vient. On propose d'y retourner. */
    const pg = f.page === undefined ? 0 : Math.max(0, P.scenes.findIndex(X => X.id === f.page)), va = h('button', {class:'second', id:'vaRevoir'}, 'Revoir : ' + P.t); let part = false;
    const pr2 = S.suite('Continuer quand même'); va.onclick = () => { part = true; $('next').click(); }; $('ans').append(va); S.vif('Cette idée sert dans ce chapitre.'); await pr2; va.remove();
    if(part){ finR(); setTimeout(() => jouer(CH.indexOf(P), pg), 0); return 'part'; } }
  finR(); S.vide(); }

/* ───────── la mission sans écran ─────────
   À la fin d'un chapitre : un geste à faire chez soi. À l'ouverture suivante (3 heures plus tard au moins), l'accueil demande : « Tu l'as faite ? » */
function poseMission(C){ if(!C.mission) return; $('finListe').append(h('li', {class:'mission', html:'<b>Ta mission, sans écran.</b> ' + nb(C.mission)})); if(window.__invite) return; save.mission = {id:C.id, t:maintenant()}; garde(); }
function carteMission(){ const M = save.mission, C = M && CH.find(c => c.id === M.id); if(!C || !C.mission || maintenant() - M.t < 3*36e5) return null;
  const oui = h('button', {class:'agir'}, 'Oui'), non = h('button', null, 'Pas encore'), d = h('div', {class:'carteMis', id:'mis'}, h('b', null, 'Ta mission, sans écran'), h('span', {html:nb(C.mission)}), h('span', {class:'misq'}, 'Tu l’as faite ?'), h('div', {class:'misb'}, oui, non));
  oui.onclick = () => { delete save.mission; garde(); d.textContent = ''; d.append(h('b', null, 'Bien joué.'), h('span', null, 'Ce que tu fais avec tes mains reste plus longtemps.')); };
  non.onclick = () => { save.mission.t = maintenant(); garde(); d.remove(); }; return d; }
function cartesAccueil(){ const vite = $('vite'), F = fragiles(); if(F.length){ const b = h('button', {class:'chap cons', id:'cons'}, h('div', {class:'num'}, '◎'), h('div', null, h('b', null, 'À consolider'), h('span', null, plu(F.length, 'idée') + ' : ' + F.slice(0, 2).map(x => x.idee).join(' · ') + (F.length > 2 ? '…' : '')))); b.onclick = consolide; vite.append(b); }
  const m = carteMission(); if(m) vite.after(m); else { const v = $('mis'); if(v) v.remove(); } }
if(TEST) Object.assign(window.__P, {prendsProfil, prendsInvite, ouvreQui, fragiles, consolide, noteIdee, PRE, profils:() => __prof});

/* ───── Coup d'œil « le plus grand ? » (chapitre 4) : d'abord deux dessins, puis un dessin et une écriture, puis deux écritures ───── */
function oeilGrand(o){ const H = L => L[Math.floor(Math.random()*L.length)], P = [], vus = new Set();
  const fam = {
    bas(){ const b = H([4, 5, 6, 8]), a = 1 + Math.floor(Math.random()*(b - 2)); let c = a; while(c === a) c = 1 + Math.floor(Math.random()*(b - 1)); return [[a, b], [c, b]]; },
    haut(){ const a = H([1, 2, 3]), L = [4, 5, 6, 8].filter(x => x > a), b = H(L); let c = b; while(c === b) c = H(L); return [[a, b], [a, c]]; },
    moitie(){ return [H([[1, 3], [1, 4], [2, 5], [3, 8], [2, 6], [1, 5]]), H([[2, 3], [3, 4], [3, 5], [5, 8], [4, 6], [4, 5]])]; },
    egal(){ return H([[[1, 2], [2, 4]], [[1, 2], [3, 6]], [[1, 2], [4, 8]], [[2, 3], [4, 6]], [[1, 3], [2, 6]], [[3, 4], [6, 8]], [[1, 4], [2, 8]]]); } };
  const plan = [['bas', 'dd'], ['haut', 'dd'], ['moitie', 'dd'], ['egal', 'dd'], ['haut', 'de'], ['moitie', 'de'], ['egal', 'de'], ['bas', 'ee'], ['haut', 'ee'], ['moitie', 'ee']];
  plan.forEach(([f, forme]) => { let q, c, garde = 0; do { q = fam[f](); c = q.map(v => v.join()).sort().join('|'); } while(vus.has(c) && ++garde < 40); vus.add(c);
    const td = forme === 'dd' ? (f === 'egal' ? ['barre', 'droite'] : H([['barre', 'barre'], ['droite', 'droite']])) : forme === 'de' ? ['barre', 'ecrit'] : ['ecrit', 'ecrit'];
    let A = {type:td[0], a:q[0][0], b:q[0][1], n:q[0][1]}, B = {type:td[1], a:q[1][0], b:q[1][1], n:q[1][1]}; if(Math.random() < .5){ const ta = A.type; A.type = B.type; B.type = ta; } if(Math.random() < .5) [A, B] = [B, A];
    const va = A.a/A.b, vb = B.a/B.b; P.push({g:A, d:B, fam:f, pareil:Math.abs(va - vb) < 1e-9, grand:Math.abs(va - vb) < 1e-9 ? 'p' : va > vb ? 'g' : 'd'}); });
  return P; }
function pqGrand(p){ const A = p.g, B = p.d, X = p.grand === 'd' ? B : A, Y = p.grand === 'd' ? A : B, F = sp => fr(sp.a, sp.b);
  if(p.fam === 'egal') return `${F(A)} et ${F(B)} : la même quantité. ${F(A.b > B.b ? A : B)} est juste coupé plus fin.`;
  if(p.fam === 'bas') return `${F(X)} est plus grand que ${F(Y)}. Les parts sont les mêmes : ${plu(X.a, 'part')}, c’est plus que ${Y.a}.`;
  if(p.fam === 'haut') return `${F(X)} est plus grand que ${F(Y)}. Autant de parts, mais coupé en ${X.b}, chaque part est plus grosse que coupé en ${Y.b}.`;
  return `${F(X)} est plus grand que ${F(Y)}. ${F(Y)} : moins que la moitié. ${F(X)} : plus que la moitié.`; }

/* un nom écrit dans le dessin (« 8/10 et 3/10 ») : chaque fraction l'une sur l'autre, comme partout */
function nomSvg(x, y, txt, z){ const T = String(txt).split(' '), W = T.map(t => /^\d+\/\d+$/.test(t) ? Math.max(...t.split('/').map(q => q.length))*z*.6 + 6 : t.length*z*.56), esp = z*.32, tot = W.reduce((a, b) => a + b, 0) + esp*(T.length - 1), g = s('g'); let cx = x - tot/2;
  T.forEach((t, i) => { const m = /^(\d+)\/(\d+)$/.exec(t), c = cx + W[i]/2; g.append(m ? fsvg(c, y - z*.5, +m[1], +m[2], z*.8) : tx(c, y, t, 'etiq', z)); cx += W[i] + esp; }); return g; }

/* après chaque mise à jour des vues, le dessin reprend la place libre (voir lie.regonfle) */
{ const maj0 = lie.maj; lie.maj = function(){ const r = maj0.apply(lie, arguments); try { if(ici.ecran === 'play' && lie.regonfle) lie.regonfle(); } catch(e){} return r; }; }

/* réponses rangées après une erreur : côte à côte si les deux textes sont courts, l'une sous l'autre sinon (un texte long dans un demi-bouton tenait sur 4 lignes) */
new MutationObserver(() => { const A = $('ans'); if(!A.classList.contains('court')){ if(A.classList.contains('empile')) A.classList.remove('empile'); return; }
  const long = [...A.querySelectorAll('button.bon, button.pasbon')].some(b => { const c = b.cloneNode(true); c.querySelectorAll('.fr').forEach(x => x.replaceWith('00')); return c.textContent.replace(/[✓✗×]?\s*(la bonne|ta réponse)/, '').trim().length > 16; });
  if(long !== A.classList.contains('empile')) A.classList.toggle('empile', long); }).observe($('ans'), {attributes:true, attributeFilter:['class'], childList:true});

/* un bouton de réponse dont le texte se coupe en deux lignes (« 20 | minutes ») : on empile les réponses au lieu de les serrer en colonnes */
{ const plie = b => { if(b.querySelector('br, .fr, svg, small') || !b.textContent.trim()) return false; const r = document.createRange(); r.selectNodeContents(b); const T = [...r.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top)); return T.length > 1 && Math.max(...T) - Math.min(...T) > 8; };
  new MutationObserver(() => { const A = $('ans'); if(A.classList.contains('long') || A.classList.contains('vu') || A.classList.contains('court')) return; const B = [...A.children].filter(x => x.tagName === 'BUTTON'); if(B.length < 2 || B.length !== A.children.length) return;
    try { if(B.some(plie)){ A.classList.add('long'); lie.serre && lie.serre(); } } catch(e){} }).observe($('ans'), {childList:true}); }

/* vues liées : quand la page n'a rien publié, à la pause on prend le dernier nombre à virgule écrit en grand (le résultat que l'élève vient d'obtenir).
   Jamais pendant une question, jamais après une erreur, jamais un nombre négatif ou un grand nombre coupé par une espace. */
{ const lis0 = lie.lis; lie.lis = function(){ const r = lis0.call(lie); try {
    if(r.L.length || ici.ecran !== 'play' || ici.ci < 4 || $('next').hidden || $('note').classList.contains('ko')) return r;
    if(/^(oeil|pont)$/.test((CH[ici.ci].scenes[ici.i] || {}).id || '') || sceneEl.querySelector('.pubq, .forme')) return r;
    const V = $('vif'), B = $('ans').querySelector('button.bon'), src = V && !V.hidden && /\d,\d/.test(V.textContent) ? V : B && !B.querySelector('.fr, svg') && /^\D{0,3}\d+,\d{1,3}\D{0,12}$/.test(B.textContent.replace(/(la bonne|ta réponse)/g, '').replace(/[✓✗×]/g, '').trim()) ? B : null;
    if(!src || src.querySelector('.fr, svg')) return r;
    const T = src.textContent.replace(/(la bonne|ta réponse)/g, '').replace(/[\u00a0\u202f]/g, ' '); let m, der = null; const re = /\d+,\d{1,3}(?!\d)/g; while((m = re.exec(T))) der = m;
    if(!der || /[−\-–]\s?$/.test(T.slice(0, der.index)) || /\d $/.test(T.slice(0, der.index)) || /^\s?(%|°)/.test(T.slice(der.index + der[0].length))) return r;
    const [e, d] = der[0].split(','), b = 10**d.length, a = +e*b + +d; if(!(a > 0) || a/b > 20) return r; return {L:[{a, b, tout:0}], recoit:null};
  } catch(x){} return r; }; }

/* l'élève a touché « Vues » : s'il n'y a aucune vue ouverte par défaut dans ce chapitre, on ouvre la première qui sait dessiner ce nombre (pas une barre de boutons vide) */
{ const conf0 = lie.conf; let dedans = false; lie.conf = function(){ const c = conf0.call(lie); if(!c || dedans || !lie.voulu || c.ouv.length || c.perso || !c.dock.length) return c;
    dedans = true; try { const D = lie.lis().L; if(D.length){ const v = c.dock.find(id => { try { return lie.peut(id, D); } catch(e){ return false; } }); if(v) c.ouv = [v]; } } catch(e){} dedans = false; return c; }; }

/* après « Pas encore » : dès que l'élève retouche le dessin ou un compteur, l'ancien message pâlit : il parlait de l'essai d'avant (C08-04) */
document.addEventListener('pointerdown', e => { const N = $('note'); if(!N || N.classList.contains('vieux') || !N.classList.contains('ko')) return;
  const v = N.querySelector('.verd'); if(!v || !/Pas encore/.test(v.textContent)) return;
  if(e.target.closest && e.target.closest('#scene, .compteur')) N.classList.add('vieux'); }, true);

/* Écran de fin : quand la liste continue sous les boutons, une pastille « La suite » le dit et fait descendre (C14-13). */
(() => { const F = document.getElementById('fin'); if(!F) return;
  const maj = () => { const B = F.querySelector('.btns'); if(!B) return; let c = B.querySelector('.finbas');
    if(!c){ c = document.createElement('button'); c.type = 'button'; c.className = 'finbas'; c.setAttribute('aria-label', 'Voir la suite, plus bas'); c.textContent = 'La suite ⌄'; c.onclick = () => F.scrollBy({top:F.clientHeight*.6, behavior:'smooth'}); B.prepend(c); }
    const v = F.scrollHeight - F.scrollTop - F.clientHeight < 40; if(c.hidden !== v) c.hidden = v; };
  F.addEventListener('scroll', maj, {passive:true}); window.addEventListener('resize', maj);
  new MutationObserver(maj).observe(F, {childList:true, subtree:true, attributes:true, attributeFilter:['hidden', 'class']}); })();
