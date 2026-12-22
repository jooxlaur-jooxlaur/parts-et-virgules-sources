
'use strict';
/* ───────── petits outils ───────── */
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
const TEST = location.search.includes('test');
/* les petits dessins des boutons : des traits, jamais des émojis (un téléphone les colorie à sa façon) */
const ICO = {
  barre:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M9 7v10M15 7v10"/>',
  pizza:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
  bouteille:'<path d="M10 2.5h4V6l2.5 3.5V20.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V9.5L10 6z"/><path d="M7.5 14h9"/>',
  droite:'<path d="M2 16h20M4 13v6M12 13v6M20 13v6"/><path d="M15 10.5l-2.2-4.5h4.4z" fill="currentColor"/>',
  carre:'<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
  tableau:'<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M2.5 10.5h19M8.8 6v12M15.2 6v12"/>',
  ecrit:'<path d="M5 9.5h14M5 14.5h14"/>',
  pieces:'<circle cx="9" cy="14" r="6"/><path d="M13.5 6.4A6 6 0 1 1 17 17.3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', moins:'<path d="M5 12h14"/>',
  lien:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  delie:'<path d="M13.8 6.5l1.2-1.2a4 4 0 0 1 5.7 5.7l-1.2 1.2M10.2 17.5L9 18.7A4 4 0 0 1 3.3 13l1.2-1.2M4 4l16 16"/>',
  gauche:'<path d="M14.5 5l-7 7 7 7"/>', versDroite:'<path d="M9.5 5l7 7-7 7"/>', haut:'<path d="M5 14.5l7-7 7 7"/>', bas:'<path d="M5 9.5l7 7 7-7"/>',
  retour:'<path d="M4 9h10a5 5 0 0 1 0 10H9"/><path d="M8 5L4 9l4 4"/>',
  croix:'<path d="M6 6l12 12M18 6L6 18"/>',
  roue:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  refaire:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.8 4v4.2h-4.2"/>',
  outils:'<rect x="3" y="8" width="18" height="11.5" rx="2"/><path d="M9 8V6.2a1.2 1.2 0 0 1 1.2-1.2h3.6A1.2 1.2 0 0 1 15 6.2V8M3 13h7M14 13h7M10 11.5h4v3h-4z"/>',
  son:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  muet:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  loupe:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
  joue:'<path d="M8.5 5.5v13l10-6.5z" fill="currentColor"/>',
  grand:'<path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/>',
  unite:'<path d="M3 8h18v8H3zM7 8v3.5M11 8v5M15 8v3.5M19 8v5"/>'
};
const ico = (k, cls) => { const e = s('svg', {viewBox:'0 0 24 24', class:'ic' + (cls ? ' ' + cls : ''), 'aria-hidden':'true'}); e.innerHTML = ICO[k] || ''; return e; };
function h(tag, props, ...kids){ const e = document.createElement(tag);
  for(const k in props || {}){ if(k === 'class') e.className = props[k]; else if(k === 'html') e.innerHTML = props[k]; else e.setAttribute(k, props[k]); }
  kids.flat().forEach(c => e.append(c)); return e; }
function s(tag, at, ...kids){ const e = document.createElementNS(NS, tag); for(const k in at || {}) e.setAttribute(k, at[k]); kids.flat().forEach(c => e.append(c)); return e; }
const nbT = x => String(x).replace(/ ([:?!%€»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (°C|°|kg|mg|g|km|cm|mm|m|cL|mL|L|h|min|ans|fois)(?![A-Za-zÀ-ÿ])/g, '$1\u00a0$2').replace(/(\d\u00a0h) (\d)/g, '$1\u00a0$2').replace(/(étage) (−?\d)/g, '$1\u00a0$2');      // pour un texte simple (pas de balise)
const nb = x => nbT(x).replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '<sup class="ex">' + [...m].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + '</sup>');
/* Ce que la voix dit : les signes sont dits en mots, pour ne pas dépendre de la voix du téléphone. */
const voixMots = t => t.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => ' puissance ' + [...m].map(c => c === '⁻' ? 'moins ' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + ' ').replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/√/g, ' racine de ').replace(/−/g, ' moins ').replace(/ \+ /g, ' plus ').replace(/=/g, ' égale ').replace(/…/g, ' ').replace(/[«»]/g, ' ').replace(/\s+/g, ' ').trim();
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const Maj = t => t.charAt(0).toUpperCase() + t.slice(1);
const plu = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
const ppcm = (a, b) => a*b/pgcd(a, b);
/* trois réponses différentes : la bonne, puis les premières fausses qui ne font pas doublon */
const trois = (bon, ...c) => { const r = [bon]; c.forEach(x => { if(r.length < 3 && !r.includes(x)) r.push(x); }); return r; };

/* ───────── les mots ───────── */
const PART = {2:'demi', 3:'tiers', 4:'quart', 5:'cinquième', 6:'sixième', 7:'septième', 8:'huitième', 9:'neuvième', 10:'dixième', 11:'onzième', 12:'douzième', 15:'quinzième', 20:'vingtième', 30:'trentième', 100:'centième'};
const NB = ['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'];
const nom = (a, b) => PART[b] ? (NB[a] || a) + ' ' + PART[b] + (a > 1 && b !== 3 ? 's' : '') : a + ' sur ' + b;
const PL = b => PART[b] ? PART[b] + (b === 3 ? '' : 's') : b + 'es';                        // « des quarts »
const duree = (k, n) => n === 2 ? (k === 1 ? 'une demi-heure' : k + ' demi-heures') : nom(k, n) + ' d’heure';
const fr = (a, b) => `<span class="fr" data-dit="${nom(a, b)}"><span class="n">${a}</span><span class="d">${b}</span></span>`;
const frp = (a, b, signe) => `<span class="nw">${fr(a, b)}${signe}</span>`;      // une fraction et le signe qui la suit, jamais séparés par un retour à la ligne
const lecture = (a, b, haut, bas) => `<div class="lect">${fr(a, b)}<div><div class="lh">${haut || a + (a > 1 ? ' parts' : ' part')}</div><div class="lb">${bas || 'sur ' + b + ' parts égales'}</div></div></div>`;

/* ───────── sauvegarde (sur l'appareil seulement) ───────── */
let save = {v:2, fait:{}, voix:true, regl:{}, rev:{}};
/* Depuis la version 2, chaque chapitre et chaque page a un nom fixe : on peut en ajouter au milieu sans rien perdre.
   Une ancienne sauvegarde rangeait tout par numéro (9 chapitres) : on la convertit une fois. Les pages d'alors gardent leur numéro d'alors. */
const ANCIENS = ['part', 'parts', 'egal', 'comparer', 'virgule', 'centimes', 'pourcent', 'quantite', 'vie'];
function convertis(v){ const fait = {}, regl = {}, F = v.fait && typeof v.fait === 'object' ? v.fait : {}, R = v.regl && typeof v.regl === 'object' ? v.regl : {};
  if(v.v === 2) return Object.assign(v, {fait:F, regl:R});
  Object.keys(F).forEach(k => { if(ANCIENS[k] && F[k]) fait[ANCIENS[k]] = true; });
  Object.keys(R).forEach(k => { const [c, i] = k.split('.'); if(ANCIENS[c] && /^\d+$/.test(i || '')) regl[ANCIENS[c] + '.' + i] = R[k]; });
  return Object.assign(v, {v:2, fait, regl}); }
try { const v = JSON.parse(localStorage.getItem('parts-virgules') || 'null'); if(v && typeof v === 'object') save = Object.assign(save, convertis(v)); } catch(e){}
if(!save.rev || typeof save.rev !== 'object') save.rev = {};
const garde = () => { try { localStorage.setItem('parts-virgules', JSON.stringify(save)); } catch(e){} };

/* ───────── la voix : elle dit la même phrase que l'écran ───────── */
let reglOuvert = false;
let direT = -1e9, gesteT = 0; ['pointerdown', 'keydown'].forEach(n => addEventListener(n, () => { gesteT = performance.now(); }, true));
function dire(html, suite){ if(!save.voix || !window.speechSynthesis || TEST && !location.search.includes('voix') || reglOuvert) return;
  const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('.fr').forEach(f => f.replaceWith(' ' + f.dataset.dit + ' '));
  const t = voixMots(d.textContent); if(!t) return;
  try { const m = performance.now(); if(!(suite && m - direT < 500 && gesteT <= direT)) speechSynthesis.cancel(); direT = m; const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); } catch(e){} }
function boutonVoix(){ $('voix').textContent = ''; $('voix').append(ico(save.voix ? 'son' : 'muet')); $('voix').setAttribute('aria-label', save.voix ? 'Couper la voix' : 'Mettre la voix'); }

/* ───────── les dessins ───────── */
const COL = ['#4f9cf7', '#34b889', '#b07cf0', '#f06f9b'];
const tx = (x, y, str, cls, z) => { const t = s('text', {x, y, class:cls || 'etiq', 'font-size':z || 17}); t.textContent = str; return t; };
const bouge = (p, dx, dy) => { p.style.transform = `translate(${dx}px,${dy}px)`; };
const prendre = (p, oui) => p.classList.toggle('pris', oui !== false);
const arc = (cx, cy, r, a0, a1) => a1 - a0 >= 2*Math.PI - 1e-6
  ? `M${cx - r},${cy} a${r},${r} 0 1,0 ${2*r},0 a${r},${r} 0 1,0 ${-2*r},0Z`
  : `M${cx},${cy} L${cx + r*Math.cos(a0)},${cy + r*Math.sin(a0)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + r*Math.cos(a1)},${cy + r*Math.sin(a1)}Z`;

function barre(o){                                   // une tablette : o = {x, y, w, h, n}
  const g = s('g', {class:'forme barre'}), F = {g, parts:[], o, touche:null};
  F.draw = cuts => { g.textContent = ''; F.parts = []; F.cuts = cuts; F.n = cuts.length - 1;
    for(let i = 0; i < cuts.length - 1; i++){ const x0 = o.x + o.w*cuts[i], w = o.w*(cuts[i + 1] - cuts[i]);
      const p = s('g', {class:'part'}, s('rect', {x:x0 + 1.5, y:o.y, width:Math.max(w - 3, 1), height:o.h, rx:Math.min(7, w/3), class:'corps'}),
        s('rect', {x:x0 + 6, y:o.y + 6, width:Math.max(w - 12, 0), height:Math.max(o.h - 12, 0), rx:3, class:'relief'}));
      p.cx = x0 + w/2; p.cy = o.y + o.h/2; p.w = w; p.x0 = x0; p.i = i; p.addEventListener('click', () => F.touche && F.touche(p)); g.append(p); F.parts.push(p); } return F; };
  F.coupe = n => F.draw(Array.from({length:n + 1}, (_, i) => i/n));
  return F.coupe(o.n || 1); }

function pizza(o){                                   // une pizza : o = {cx, cy, r, n}
  const g = s('g', {class:'forme pizza'}), F = {g, parts:[], o, touche:null};
  F.coupe = n => { g.textContent = ''; F.parts = []; F.n = n;
    for(let i = 0; i < n; i++){ const a0 = -Math.PI/2 + i*2*Math.PI/n, a1 = a0 + 2*Math.PI/n, am = (a0 + a1)/2;
      const p = s('g', {class:'part'}, s('path', {d:arc(o.cx, o.cy, o.r, a0, a1), class:'croute'}), s('path', {d:arc(o.cx, o.cy, o.r*.84, a0, a1), class:'corps'}));
      p.am = am; p.i = i; p.cx = o.cx + o.r*.55*Math.cos(am); p.cy = o.cy + o.r*.55*Math.sin(am);
      p.addEventListener('click', () => F.touche && F.touche(p)); g.append(p); F.parts.push(p); } return F; };
  F.sors = p => bouge(p, 13*Math.cos(p.am), 13*Math.sin(p.am));
  return F.coupe(o.n || 1); }

/* plusieurs unités bien séparées : chaque tablette (ou pizza) est posée sur son plateau, avec son nom.
   o = {forme:'barre'|'pizza', U (combien d'unités), n (parts par unité), box:{x, y, w, h}} */
function unites(o){
  const g = s('g', {class:'unites pubq'}), M = {g, parts:[], F:[], touche:null, n:o.n || 1, U:o.U || 1, o}; g.__q = () => ({a:M.parts.filter(x => x.classList.contains('pris')).length, b:M.n, tout:M.U});
  const piz = ROND(o.forme), B = o.box || {x:20, y:10, w:300, h:270}, mot = o.forme === 'bouteille' ? 'Bouteille' : piz ? 'Pizza' : 'Tablette';
  M.draw = () => { g.textContent = ''; M.parts = []; M.F = []; const U = M.U;
    for(let u = 0; u < U; u++){ let F;
      if(piz){ const cols = U <= 2 ? U : 2, rows = Math.ceil(U/cols), cw = B.w/cols, chh = B.h/rows, lab = U > 1 ? 22 : 0;
        const row = Math.floor(u/cols), col = u % cols, rang = row === rows - 1 ? U - (rows - 1)*cols : cols;
        const cx = B.x + B.w/2 + (col - (rang - 1)/2)*cw, r = Math.min(118, cw/2 - 12, (chh - lab)/2 - 8), cy = B.y + row*chh + lab + (chh - lab)/2;
        if(U > 1) g.append(s('rect', {x:cx - r - 10, y:cy - r - 28, width:2*r + 20, height:2*r + 38, rx:14, class:'plateau'}), tx(cx - r - 1, cy - r - 11, mot + ' ' + (u + 1), 'unom', 13));
        F = o.forme === 'bouteille' ? bouteille({cx, cy, r, n:M.n}) : pizza({cx, cy, r, n:M.n});
      } else { const gap = U > 1 ? 12 : 0, sh = (B.h - gap*(U - 1))/U, lab = U > 1 ? 20 : 0, hh = Math.min(U > 1 ? 70 : 80, sh - lab - (U > 1 ? 10 : 0)), y0 = B.y + u*(sh + gap);
        const by = U > 1 ? y0 + lab + (sh - lab - hh)/2 - 1 : B.y + (B.h - hh)/2;
        if(U > 1) g.append(s('rect', {x:B.x - 8, y:y0, width:B.w + 16, height:sh, rx:12, class:'plateau'}), tx(B.x, y0 + 15, mot + ' ' + (u + 1), 'unom', 13));
        F = barre({x:B.x, y:by, w:B.w, h:hh, n:M.n}); }
      F.touche = p => M.touche && M.touche(p); F.parts.forEach(p => { p.u = u; M.parts.push(p); }); M.F.push(F); g.append(F.g); }
    return M; };
  M.coupe = n => { M.n = n; return M.draw(); };
  M.set = U => { M.U = U; return M.draw(); };
  M.colorie = k => { M.parts.forEach((p, i) => prendre(p, i < k)); return M; };
  return M.draw(); }

function ami(x, y, c, k){                            // un ami : un rond avec une humeur (k : sa taille, 1 par défaut)
  k = k || 1; const m = s('path', {class:'bouche'}), b = tx(0, 38, '', 'bulle', 16), tr = nx => `translate(${nx},${y}) scale(${k})`;
  const g = s('g', {class:'ami', transform:tr(x)}, s('circle', {r:17, fill:c}), s('circle', {cx:-6, cy:-4, r:2.4, class:'oeil'}), s('circle', {cx:6, cy:-4, r:2.4, class:'oeil'}), m, b);
  const A = {g, x, y, hum(t){ m.setAttribute('d', t === 'triste' ? 'M-7,10 Q0,3 7,10' : t === 'content' ? 'M-7,5 Q0,13 7,5' : 'M-6,7 L6,7'); return A; }, dit(t){ b.textContent = t; return A; }, va(nx){ A.x = nx; g.setAttribute('transform', tr(nx)); return A; }};
  return A.hum('neutre'); }
/* une rangée d'amis, serrés (et plus petits) s'ils sont nombreux */
function amisRang(S, n, cx, y, larg, pasMax){ const pas = Math.min(pasMax || 75, larg/n), k = Math.min(1, pas/38);
  return Array.from({length:n}, (_, i) => { const a = ami(cx + (i - (n - 1)/2)*pas, y, COL[i % 4], k); S.svg.append(a.g); return a; }); }

function fsvg(x, y, a, b, z){ z = z || 24;           // une fraction écrite dans le dessin
  return s('g', {class:'fsvg'}, tx(x, y - 5, a, 'etiq fh', z), s('line', {x1:x - z*.55, y1:y + 1, x2:x + z*.55, y2:y + 1}), tx(x, y + z, b, 'etiq fb', z)); }

/* l'horloge : le cadran, des parts d'heure, les minutes écrites autour, la grande aiguille */
function horloge(cx, cy, r){
  const gS = s('g'), gC = s('g'), gT = s('g'), gM = s('g'), gA = s('g'), gZ = s('g');
  const g = s('g', {class:'horloge pubq'}, s('circle', {cx, cy, r, class:'cadran'}), gS, gC), Q = {a:0, b:1}; g.__q = () => ({a:Q.a, b:Q.b, tout:1});
  for(let i = 0; i < 12; i++){ const a = i*Math.PI/6; g.append(s('line', {x1:cx + (r - 9)*Math.sin(a), y1:cy - (r - 9)*Math.cos(a), x2:cx + (r - 2)*Math.sin(a), y2:cy - (r - 2)*Math.cos(a)})); }
  [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, q]) => { const a = q*Math.PI/2; g.append(tx(cx + (r - 24)*Math.sin(a), cy - (r - 24)*Math.cos(a) + 6, n, 'etiq', 18)); });
  g.append(gT, gM, gA, gZ);
  const pt = (f, d) => [cx + d*Math.sin(f*2*Math.PI), cy - d*Math.cos(f*2*Math.PI)], ang = (q, n) => -Math.PI/2 + q*2*Math.PI/n;
  const H = {g,
    part(q0, q1, n, mot){ if(Q.b !== n){ Q.b = n; Q.a = 0; } Q.a = Math.min(n, Q.a + q1 - q0); const am = (ang(q0, n) + ang(q1, n))/2; gS.append(s('path', {d:arc(cx, cy, r - 3, ang(q0, n), ang(q1, n)), class:'hpart'}));
      if(mot) gT.append(tx(cx + r*.5*Math.cos(am), cy + r*.5*Math.sin(am) + 7, mot, 'etiq', 20)); return H; },
    coupe(n){ Q.a = 0; Q.b = n; gC.textContent = ''; for(let i = 0; i < n; i++){ const [x, y] = pt(i/n, r - 3); gC.append(s('line', {x1:cx, y1:cy, x2:x, y2:y, class:'hcoupe'})); } return H; },
    minute(m, fin){ const [x, y] = pt(m/60, r + 13); gM.append(tx(x, y + 5, m + (fin ? ' min' : ''), 'etiq hmin', 14)); return H; },
    minutes(n){ gM.textContent = ''; for(let i = 1; i <= n; i++) H.minute(i*60/n, i === n); return H; },
    aiguille(f){ Q.b = 12; Q.a = Math.max(0, Math.min(12, Math.round(f*12))); gA.textContent = ''; const [x, y] = pt(f, r - 18); gA.append(s('line', {x1:cx, y1:cy, x2:x, y2:y, class:'aig'}), s('circle', {cx, cy, r:6, class:'aigc'})); return H; },
    balaye(f){ gS.textContent = ''; if(f > 0) gS.append(s('path', {d:arc(cx, cy, r - 3, -Math.PI/2, -Math.PI/2 + Math.min(f, 1)*2*Math.PI), class:'hpart doux'})); return H; },
    secteurs(n, fn){ gZ.textContent = ''; for(let i = 0; i < n; i++){ const z = s('path', {d:arc(cx, cy, r - 3, ang(i, n), ang(i + 1, n)), class:'hzone part'}); z.addEventListener('click', () => { gZ.textContent = ''; fn(i); }); gZ.append(z); } return H; }};
  return H; }

/* ───────── le moteur : une scène = une petite histoire écrite de haut en bas ───────── */
/* ═════════ LA MISE EN LIGNES : le texte se coupe là où on respire ═════════
   Règles (lecture facile) : 1. une phrase par ligne ; 2. une phrase trop longue se coupe après une virgule ou deux-points, pas au milieu d'un groupe de mots ;
   3. les petits mots (le, la, de, un, à…) et les nombres restent collés au mot qui suit.
   Tout passe par des balises de mise en forme : le texte lui-même ne change pas d'une lettre (la voix et les robots lisent la même chose). */
const TYPO_PETITS = 'il|elle|ils|elles|le|la|les|un|une|des|du|de|à|au|aux|en|et|ou|où|ta|ton|tes|ma|mon|mes|sa|son|ses|ce|cet|cette|ces|ne|par|sur|sous|pour|dans|sans|chez|vers|entre|avec|très|plus|pas|d’un|d’une|qu’en|qu’un|qu’une|qu’à|chaque|quel|quelle';
const TYPO_COLLE = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)[ \\u00a0]){1,4})([^\\s\\u00a0<]+)', 'giu');
const typoEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* les petits mots collés au mot suivant (dans un morceau de texte sans balise) */
const TYPO_UNION = /[\p{L}\p{N}]+(?:[-‑][\p{L}\p{N}]+)+/gu;
function typoColle(t){ let r = t.replace(TYPO_COLLE, (m, av, petits, mot) => av + '<span class="nc">' + petits + mot + '</span>');
  /* hors des groupes déjà collés : un mot à trait d'union reste entier */
  return r.split(/(<span class="nc">[^<]*<\/span>)/).map(x => x.startsWith('<span class="nc">') ? x : x.replace(TYPO_UNION, m => '<span class="nc">' + m + '</span>')).join(''); }
/* un petit mot juste avant un mot en gras (« donne le <b>nom</b> »), ou un nombre en gras juste avant son nom (« <b>5</b> centimes ») : ils restent ensemble */
const TYPO_AV = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)[ \\u00a0]){1,3})(<(b|i|em|strong)\\b[^>]*>[^<]{1,24}</\\4>[.,;:!?…]?)', 'giu');
const TYPO_AP = new RegExp('(<(b|i|em|strong)\\b[^>]*>(?:' + TYPO_PETITS + '|[−-]?\\d[\\d,]*)</\\2>)([ \\u00a0])([^\\s\\u00a0<]+)', 'giu');
/* un petit mot juste avant une fraction reste avec elle (« entre 1/2 », « par 1/4 ») */
const TYPO_AVF = new RegExp('(^|[^\\p{L}\\p{N}’\'‑-])((?:(?:' + TYPO_PETITS + ')[ \\u00a0]){1,2})(<span class="fr"[^>]*><span class="n">[^<]*</span><span class="d">[^<]*</span></span>)', 'giu');
function typoGras(html){ return html.replace(TYPO_AVF, (m, av, petits, f) => av + '<span class="nc">' + petits + f + '</span>').replace(TYPO_AV, (m, av, petits, gras) => av + '<span class="nc">' + petits + gras + '</span>').replace(TYPO_AP, (m, gras, b, esp, mot) => '<span class="nc">' + gras + esp + mot + '</span>'); }
/* un texte avec ses balises → des phrases (.ph, une par ligne) faites de groupes (.gr, qui restent entiers tant qu'ils tiennent sur la ligne) */
function typo(html){
  const T = typoGras(String(html)).split(/(<[^>]+>)/); let out = '', ph = [], gr = '', prof = 0, bloc = 0, bord = '', prec = '', sep = false;
  const nu = x => x.replace(/<[^>]+>/g, '').trim();
  const mets = (txt, brut) => { gr += brut ? txt : typoColle(txt); const m = txt.match(/[^\s\u00a0][\s\u00a0]*$/); if(m) prec = m[0][0]; };
  const finGr = () => { const g = gr.trim(); if(g) ph.push(g); gr = ''; };
  const finPh = () => { finGr(); if(!ph.length) return; out += (sep ? ' ' : '') + '<span class="ph">' + (ph.length === 1 ? ph[0] : ph.map(g => '<span class="gr">' + g + '</span>').join(' ')) + '</span>'; sep = true; ph = []; };
  /* fin de phrase : un seul mot (« Oui. », « Regarde. ») reste sur la ligne de la phrase suivante */
  const phrase = () => { if(!ph.length && /^[^\s\u00a0]+$/.test(nu(gr))) finGr(); else finPh(); };
  const debutPhrase = c => /[\p{Lu}\p{N}«−(]/u.test(c);
  const suivant = i => { for(let k = i; k < T.length; k++){ const y = T[k]; if(!y || (y[0] === '<' && y[y.length - 1] === '>')) continue; const c = y.trimStart()[0]; if(c) return c; } return ''; };
  /* une coupe était en attente à la fin du morceau d'avant : on la fait (ou on rend l'espace) */
  const regle = c => { if(bord === 'gr') finGr(); else if(debutPhrase(c)) phrase(); else gr += ' '; bord = ''; };
  const BLOC = /^<(div|p|ul|ol|table|svg)\b/i;
  for(let i = 0; i < T.length; i++){ const x = T[i]; if(!x) continue;
    if(bloc){ out += x[0] === '<' ? x : typoColle(x); if(/^<\/(div|p|ul|ol|table|svg)\b/i.test(x)) bloc--; else if(BLOC.test(x) && !/\/>$/.test(x)) bloc++; continue; }
    if(x[0] === '<' && x[x.length - 1] === '>'){
      if(!prof && /^<(p|li)\b/i.test(x) && !/\/>$/.test(x)){ /* un paragraphe : ses phrases à lui */ const nomB = x.match(/^<(\w+)/)[1].toLowerCase(); let k = i + 1, pr = 1; for(; k < T.length; k++){ const y = T[k]; if(new RegExp('^<' + nomB + '\\b', 'i').test(y) && !/\/>$/.test(y)) pr++; else if(new RegExp('^</' + nomB + '\\b', 'i').test(y) && !--pr) break; }
        finPh(); out += x + typo(T.slice(i + 1, k).join('')) + (T[k] || ''); i = k; bord = ''; prec = ''; sep = false; continue; }
      if(!prof && BLOC.test(x)){ finPh(); out += x; bloc = 1; bord = ''; prec = ''; sep = false; continue; }
      if(!prof && /^<br\b/i.test(x)){ finPh(); bord = ''; prec = ''; continue; }
      if(/^<\//.test(x)){ prof = Math.max(0, prof - 1); gr += x; continue; }
      if(!prof && bord) regle(suivant(i + 1));
      gr += x; if(!/\/>$/.test(x) && !/^<(img|input|hr|wbr)\b/i.test(x)) prof++; continue; }
    if(prof){ mets(x); continue; }
    /* du texte au premier niveau : on y cherche les fins de phrase et les fins de groupe */
    let t = x;
    if(bord || (/^[ \u00a0\n]/.test(t) && /[.?!]/.test(prec))){ const c = t.trimStart()[0] || ''; if(!bord) bord = 'ph'; if(!c) continue; regle(c); t = t.trimStart(); }
    const re = /([.?!…]+[»)”]?)([ \u00a0\n]+)|([,;:])([ \n]+)/g; let der = 0, m;
    while((m = re.exec(t))){ const fin = m.index + m[0].length, suite = t.slice(fin);
      if(m[1]){ const sur = /[.?!]/.test(m[1]);
        if(!suite){ if(!sur) break; mets(t.slice(der, m.index + m[1].length)); der = fin; bord = 'ph'; break; }
        if(!debutPhrase(suite[0]) || (!sur && !/\p{Lu}/u.test(suite[0]))) continue;                       // « en … 4 parts » : pas une fin de phrase
        mets(t.slice(der, m.index + m[1].length)); der = fin; phrase(); }
      else { mets(t.slice(der, m.index + 1)); der = fin; if(!suite){ bord = 'gr'; break; } finGr(); } }
    if(der < t.length) mets(t.slice(der)); }
  finPh(); return out.trim(); }
/* pour un texte simple, sans balise (bulles d'aide, messages) */
const typoT = t => typo(typoEsc(t));
/* une légende courte en plusieurs morceaux séparés par « · » : elle ne se coupe qu'entre les morceaux */
function typoLegende(el, t){ el.textContent = ''; String(t).split(' · ').forEach((m, i) => { if(i) el.append(' · '); const sp = document.createElement('span'); sp.className = 'gr'; sp.innerHTML = typoColle(typoEsc(m)); el.append(sp); }); }
/* les mêmes règles pour un élément déjà à l'écran. colle = vrai : on colle seulement les petits mots (titres, étiquettes). */
function typoEl(el, colle){ if(el.querySelector('.ph, .nc')) return; for(const c of el.querySelectorAll('*')) if(!/^(B|I|EM|STRONG|SPAN|SUP|SUB|U)$/.test(c.tagName)) return;
  const av = el.innerHTML, ap = colle ? av.split(/(<[^>]+>)/).map(x => x[0] === '<' ? x : typoColle(x)).join('') : typo(av); if(ap !== av) el.innerHTML = ap; }
function typoZone(racine){ if(!racine) return; racine.querySelectorAll('p, li, small, dd, figcaption').forEach(el => { if(!el.closest('svg, #ask, #note, .otxt, #lieMot')) typoEl(el); });
  /* partout ailleurs (titres, étiquettes, boutons) : les petits mots collés, sans toucher au reste */
  const tw = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), N = []; let n; while((n = tw.nextNode())){ const p = n.parentElement; if(!p || !/[^ \u00a0\n][ \u00a0][^ \u00a0\n]/.test(n.textContent) || p.closest('svg, script, style, .nc, .fr, #ask, #note, .otxt, #lieMot, #points, .vcap, input, textarea')) continue;
    /* dans une boîte « flex » ou « grille », chaque morceau deviendrait une case à part (« Chapitre / 1 · / Une part ») : on n'y touche pas */
    if(/flex|grid/.test(getComputedStyle(p).display)) continue; N.push(n); }
  N.forEach(n => { const av = typoEsc(n.textContent), ap = typoColle(av); if(ap === av) return; const m = document.createElement('template'); m.innerHTML = ap; n.replaceWith(m.content); }); }
if(typeof document !== 'undefined') addEventListener('DOMContentLoaded', () => { let t = 0; const Z = ['home', 'fin', 'tiroir', 'regl', 'aideUI', 'ans', 'outils'], passe = () => { t = 0; Z.forEach(id => typoZone(document.getElementById(id))); const c = document.getElementById('lieChoix'); if(c) typoZone(c); };
  const obs = new MutationObserver(() => { if(!t) t = setTimeout(passe, 30); }); [...Z.map(id => document.getElementById(id)), document.getElementById('play')].forEach(el => { if(el) obs.observe(el, el.id === 'play' ? {childList:true} : {childList:true, subtree:true, characterData:true}); }); passe(); });
/* la place de la leçon change sans que la page change (barre d'aide, clavier, fenêtre qu'on tire) : on refait tenir le texte et le dessin */
if(typeof document !== 'undefined' && typeof ResizeObserver !== 'undefined') addEventListener('DOMContentLoaded', () => { const M = document.getElementById('milieu'); if(!M) return; let h0 = 0, tr = 0;
  new ResizeObserver(() => { const h = M.clientHeight; if(Math.abs(h - h0) < 4) return; h0 = h; clearTimeout(tr); tr = setTimeout(() => { try { if(lie.serre) lie.serre(); } catch(e){} h0 = M.clientHeight; }, 80); }).observe(M); });
if(typeof module !== 'undefined') module.exports = {typo, typoT, typoColle};

let jeton = 0, cur = null;
const ici = {ecran:'home', ci:-1, i:0};                // où on est : l'écran, le chapitre, la page
function montre(id){ ['home', 'play', 'fin'].forEach(x => $(x).hidden = x !== id); ici.ecran = id; $('play').classList.remove('revision'); if(id !== 'play') fermeRegl(true); }
function contexte(my){
  const sv = $('scene');
  /* Si la page ne tient pas : d'abord on enlève les bandes vides au-dessus et en dessous du dessin (quand il ne bouge plus, ou qu'il garde sa place). Puis, s'il le faut, on le rétrécit. */
  /* le tableau ouvert sous le dessin montre déjà les mêmes chiffres : l'explication ne les redit pas, et le dessin garde sa place (sauf si le détail en dit plus : « 2 dixièmes : 20 centimes ») */
  const dbl = () => { const N = $('note'), d = N.querySelector('.lect .dec'); if(!d) return; const v = parseFloat(d.textContent.replace(/\s/g, '').replace(',', '.')), q = lie.D.length === 1 ? lie.D[0] : null, oui = !!(q && !N.querySelector('.lect').textContent.includes(':') && lie.cartes.tableau && !lieEl.hidden && !lieEl.classList.contains('cote') && !lie.voile() && Math.abs(q.a/q.b - v) < 1e-9); N.classList.toggle('double', oui); sv.classList.toggle('petit', !oui); }; lie.dbl = dbl;
  let trop = false, cede = false; const hTexte = () => $('ask').offsetHeight + $('note').offsetHeight;
  const suiteBas = () => { const M = $('milieu'); M.classList.toggle('suite', M.scrollHeight - M.clientHeight - M.scrollTop > 8); };
  const serreFin = M => { let d = M.scrollHeight - M.clientHeight; if(d > 6) trop = true;
    /* pendant la question : le dessin cède un peu de place au texte, jamais plus d'un quart */
    if(!$('note').textContent){ if(d > 6 && (cede || $('play').classList.contains('fil'))){ const hs = sv.getBoundingClientRect().height; if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.75, hs - d)) + 'px'; } return; }
    if(d > 6){ $('ans').classList.add('court'); d = M.scrollHeight - M.clientHeight; } if(d > 6){ const hs = sv.getBoundingClientRect().height; if(hs > 0) sv.style.maxHeight = Math.round(Math.max(hs*.55, hs - d)) + 'px'; } };
  const serre0 = () => { const M = $('milieu'); if(lie.tasse()){ serreFin(M); return; }
    sv.setAttribute('viewBox', sv.dataset.vb || '0 0 340 300'); if(M.scrollHeight <= M.clientHeight + 6) return;
    if(!sv.dataset.vb && ($('note').textContent || sv.classList.contains('drag') || sv.classList.contains('stable'))) try { const b = sv.getBBox(), y0 = Math.max(0, Math.floor(b.y - 14)), y1 = Math.min(300, Math.ceil(b.y + b.height + 14)); if(b.height > 0 && y1 - y0 < 284) sv.setAttribute('viewBox', `0 ${y0} 340 ${y1 - y0}`); } catch(e){}
    if(M.scrollHeight > M.clientHeight + 6){ trop = true; sv.classList.add('petit'); }
    /* encore trop haut une fois l'explication affichée : les réponses déjà données s'effacent (sauf s'il y a une erreur à voir), puis le dessin rétrécit juste ce qu'il faut */
    serreFin(M); };
  /* une phrase par ligne tant que tout tient ; si ça déborde, les phrases se suivent avant que le dessin ne cède quoi que ce soit */
  const serre = () => { const P = $('play'), p0 = sv.classList.contains('petit'); P.classList.remove('fil'); trop = false; cede = false; serre0();
    /* si se suivre ne gagne aucune ligne, on garde une phrase par ligne */
    if(trop){ const h1 = hTexte(); if(!p0) sv.classList.remove('petit'); P.classList.add('fil'); serre0(); if(hTexte() >= h1){ if(!p0) sv.classList.remove('petit'); P.classList.remove('fil'); cede = true; serre0(); } } suiteBas(); };
  $('milieu').onscroll = suiteBas; lie.serre = () => { if(ici.ecran === 'play') serre(); }; if(!$('plusBas')) $('milieu').append(h('div', {id:'plusBas', 'aria-hidden':'true'}, s('svg', {viewBox:'0 0 22 12', width:22, height:12}, s('path', {d:'M2 2l9 8 9-8'}))));
  lie.fin = () => { const P = $('play'); if(!P.classList.contains('fil') && $('cadre').classList.contains('serre')){ const h1 = hTexte(); P.classList.add('fil'); if(hTexte() >= h1) P.classList.remove('fil'); else lie.tasse(); } serreFin($('milieu')); suiteBas(); };
  const S = { svg:sv,
    x(e){ const q = sv.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; return q.matrixTransform(sv.getScreenCTM().inverse()).x; },      // où est le doigt, dans les mesures du dessin (même si le dessin est rétréci ou recadré) bon:undefined, at:null, juste:false,
    wait: ms => new Promise((ok, non) => setTimeout(() => my === jeton ? ok() : non('stop'), TEST && !location.search.includes('lent') ? 5 : ms)),
    vide(){ sv.textContent = ''; sv.className.baseVal = ''; delete sv.dataset.vb; sv.setAttribute('viewBox', '0 0 340 300'); $('ans').className = ''; $('outils').className = ''; sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null;
      ['vif', 'ask', 'note', 'outils', 'ans'].forEach(x => $(x).textContent = ''); $('note').className = ''; $('vif').className = ''; $('outils').hidden = false; $('next').hidden = true; S.bon = undefined; S.at = null; lie.page(); },
    ask(html, muet){ $('ask').innerHTML = typo(nb(html)); serre(); if(!muet) dire(html); },
    vif(html){ $('vif').innerHTML = nb(html); },
    note(html, info){ $('note').className = info ? 'info' : ''; $('note').innerHTML = typo(nb(html)); dire(html.replace(/<div class="(lect|fois)">[\s\S]*$/, ''), true); if(html.includes('class="lect"')){ sv.classList.add('petit'); dbl(); } $('outils').hidden = true; serre(); $('note').scrollIntoView({block:'nearest'}); },
    choix(list, bon){ S.bon = bon; $('ans').textContent = ''; $('ans').className = ''; if(bon !== undefined){ lie.pari = true; lie.sale(); }
      return new Promise(res => { list.forEach(o => { if(typeof o === 'string') o = {h:o, v:o};
        const b = h('button', {html:nb(o.h)}); b.dataset.v = o.v;
        b.onclick = () => { $('ans').classList.add('vu'); [...$('ans').children].forEach(x => { x.disabled = true; if(bon !== undefined && x.dataset.v === String(bon)) x.classList.add('bon'); });
          if(bon !== undefined && o.v !== bon) b.classList.add('pasbon'); S.juste = o.v === bon; lie.pari = false; lie.sale(); res(o.v); };
        $('ans').append(b); }); if([...$('ans').children].some(x => x.textContent.length >= 11)) $('ans').classList.add('long'); serre(); }); },
    bouton(label){ S.bon = undefined; $('ans').classList.remove('long'); return new Promise(res => { const b = h('button', {class:'agir'}, label); b.onclick = () => { b.remove(); res(); }; $('ans').append(b); serre(); }); },
    /* « Continuer » : le bouton reste éteint un court instant. Sinon, un clic de trop sur le bouton d'avant (qui était au même endroit) fait sauter la page. */
    suite(label){ const n = $('next'); n.textContent = label || 'Continuer'; n.hidden = false; n.disabled = true; setTimeout(() => { if(my === jeton) n.disabled = false; }, TEST ? 0 : 800);
      serre(); if($('note').textContent) $('note').scrollIntoView({block:'nearest'}); return new Promise(res => { n.onclick = () => { n.hidden = true; res(); }; }); },
    compteur(o){ let val = o.val, bloc = false; const id = o.id || '';
      const moins = h('button', {class:'rond', id:'moins' + id, 'aria-label':'Un de moins : ' + (o.mot || 'parts')}, '−'), plus = h('button', {class:'rond', id:'plus' + id, 'aria-label':'Un de plus : ' + (o.mot || 'parts')}, '+'), out = h('output', {id:'nparts' + id});
      $('outils').append(h('div', {class:'compteur'}, moins, h('div', {class:'cval'}, out, h('small', null, o.mot || 'parts')), plus));
      const maj = () => { out.textContent = val; moins.disabled = bloc || val <= o.min; plus.disabled = bloc || val >= o.max; };
      const set = x => { val = Math.max(o.min, Math.min(o.max, x)); maj(); o.on(val); };
      moins.onclick = () => set(val - 1); plus.onclick = () => set(val + 1); maj(); o.on(val);
      return {set, get val(){ return val; }, bloque(b){ bloc = b; maj(); }}; },
    glisse(fn){ sv.classList.add('drag'); let bas = false;
      const f = e => fn(S.x(e));
      sv.onpointerdown = e => { bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} f(e); };
      sv.onpointermove = e => { if(bas) f(e); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; },
    /* l'atelier : je choisis le nombre de parts, puis je touche celles que je prends.
       Avec o.multi, je choisis aussi le nombre de tablettes (pour fabriquer plus que 1). */
    atelier(o){ o = o || {}; const piz = ROND(o.forme), M = unites({forme:piz ? o.forme : 'barre'});
      sv.append(M.g); sv.classList.add('touche'); let libre = true;
      M.touche = p => { if(libre) prendre(p, !p.classList.contains('pris')); };
      M.g.__r = (a, b) => { if(!libre) return false; if(o.fixe){ const k = a*M.n/b; if(!Number.isInteger(k) || k < 0 || k > M.parts.length) return false; M.colorie(k); return true; }
        if(b < 1 || b > 12 || a < 0 || a > (o.multi ? 4 : 1)*b) return false; S.at.pose(b, a); return true; };
      if(o.multi) $('outils').classList.add('duo');
      const c = o.fixe ? null : S.compteur({min:1, max:12, val:o.n || 1, mot:o.multi ? 'parts par ' + OBJ(o.forme) : 'parts', on:n => M.coupe(n)}); if(o.fixe) M.coupe(o.n);
      const cu = o.multi ? S.compteur({min:1, max:4, val:1, id:'U', mot:OBJ(o.forme) + 's', on:u => M.set(u)}) : null;
      const A = {F:M, n:() => M.n, U:() => M.U, k:() => M.parts.filter(p => p.classList.contains('pris')).length,
        pose(n, k){ if(cu) cu.set(Math.max(1, Math.ceil(k/n))); if(c) c.set(n); M.colorie(k); }, fige(){ libre = false; if(c) c.bloque(true); if(cu) cu.bloque(true); },
        ok:() => A.n() === S.cible.n && A.k() === S.cible.k, gagne(){ A.pose(S.cible.n, S.cible.k); }, rate(){ o.fixe ? A.pose(S.cible.n, S.cible.k > 1 ? S.cible.k - 1 : 2) : A.pose(S.cible.n + 1, S.cible.k); },
        hasard(){ const n = o.fixe ? o.n : 1 + Math.floor(Math.random()*12); A.pose(n, Math.floor(Math.random()*(n + 1))); }};
      S.at = A; return A; }
  };
  return S;
}

/* ───────── les pages réglables ─────────
   Une page peut déclarer ses nombres : sc([p('b', 'Coupé en', 2, 12, 4), …], async (S, v) => { … }).
   Le bouton « Régler » les affiche ; la page se rejoue avec les nouvelles valeurs, dessin et phrases compris. */
const p = (k, t, min, max, d, x) => Object.assign({k, t, min, max, d}, x || {});       // un nombre : entre min et max, d au départ
const po = (k, t, opts, d, aff) => ({k, t, opts, d, aff});                              // un choix dans une liste
const sc = (P, run, fix, id) => ({P, run, fix, id});          // id : le nom fixe d'une page ajoutée après coup
const cle = (ci, i) => { const C = CH[ci], X = C.scenes[i]; return C.id + '.' + (X && X.id !== undefined ? X.id : i); };
const borne = (x, v) => typeof x === 'function' ? x(v) : x;
function ajuste(X, v){
  for(let t = 0; t < 3; t++) X.P.forEach(e => { if(typeof e === 'string') return;
    if(e.opts){ if(!e.opts.includes(v[e.k])) v[e.k] = e.d; return; }
    const mn = borne(e.min, v), mx = Math.max(mn, borne(e.max, v)), st = borne(e.pas, v) || 1; let x = Number(v[e.k]); if(!Number.isFinite(x)) x = e.d;
    x = Math.max(mn, Math.min(mx, Math.round(x))); if(st > 1){ x = mn + Math.round((x - mn)/st)*st; if(x > mx) x -= st; } v[e.k] = x; });
  if(X.fix) X.fix(v); return v; }
function valeurs(X, ci, i){ const v = {}; X.P.forEach(e => { if(typeof e !== 'string') v[e.k] = e.d; }); return ajuste(X, Object.assign(v, save.regl[cle(ci, i)] || {})); }
const sceneIci = () => { const C = CH[ici.ci]; return C && C.scenes[ici.i]; };
function dessineRegl(){ const X = sceneIci(), box = $('reglCorps'); box.textContent = ''; $('reglDefaut').hidden = !(X && X.P);
  if(!X || !X.P){ box.append(h('p', {class:'rvide'}, CH[ici.ci] && ici.i >= CH[ici.ci].scenes.length ? 'Le défi tire ses nombres au hasard : ils changent à chaque essai. « Recommencer » en tire d’autres.' : 'Rien à régler sur cette page.')); return; }
  const v = valeurs(X, ici.ci, ici.i);
  X.P.forEach(e => { if(typeof e === 'string'){ box.append(h('h4', null, e)); return; }
    const rb = h('div', {class:'rb'}), aff = x => e.aff ? e.aff(x) : String(x);
    if(e.opts) e.opts.forEach(o => { const b = h('button', {class:'opt', 'aria-pressed':String(v[e.k] === o)}, aff(o)); b.onclick = () => changeRegl(e.k, o); rb.append(b); });
    else { const mn = borne(e.min, v), mx = Math.max(mn, borne(e.max, v)), st = borne(e.pas, v) || 1;
      const bt = (txt, d, lab) => { const b = h('button', {'aria-label':lab + ' : ' + e.t}, txt); b.disabled = d < 0 ? v[e.k] + d < mn : v[e.k] + d > mx; b.onclick = () => changeRegl(e.k, v[e.k] + d); return b; };
      if(e.gros) rb.append(bt('«', -e.gros, 'Beaucoup moins')); rb.append(bt('−', -st, 'Moins'), h('output', null, aff(v[e.k])), bt('+', st, 'Plus')); if(e.gros) rb.append(bt('»', e.gros, 'Beaucoup plus')); }
    box.append(h('div', {class:'rligne' + (e.opts && e.opts.length > 4 ? ' large' : '')}, h('span', null, e.t), rb)); }); }
function changeRegl(k, x){ const X = sceneIci(); if(!X || !X.P) return; const v = valeurs(X, ici.ci, ici.i); v[k] = x; save.regl[cle(ici.ci, ici.i)] = ajuste(X, v); garde(); jouer(ici.ci, ici.i); }
function ouvreRegl(){ reglOuvert = true; if(window.speechSynthesis) speechSynthesis.cancel(); $('regl').hidden = false; $('regler').setAttribute('aria-pressed', 'true'); dessineRegl(); }
function fermeRegl(muet){ if(!reglOuvert) return; reglOuvert = false; $('regl').hidden = true; $('regler').setAttribute('aria-pressed', 'false'); if(!muet) dire($('ask').innerHTML); }

/* ───────── jouer un chapitre, à partir de n'importe quelle page ───────── */
function points(ci, i){ const total = CH[ci].scenes.length + 1, box = $('points'); box.textContent = '';
  for(let k = 0; k < total; k++){ const b = h('button', {class:k < i ? 'vu' : k === i ? 'la' : '', 'aria-label':(k === total - 1 ? 'Le défi' : 'Page ' + (k + 1)) + (k === i ? ' (tu es ici)' : '')});
    if(k === i) b.setAttribute('aria-current', 'step'); b.onclick = () => jouer(ci, k); box.append(b); }
  $('prec').disabled = i <= 0; $('suiv').disabled = i >= total - 1; if(reglOuvert) dessineRegl(); }
function lance(X, S, ci, i){ return typeof X === 'function' ? X(S, {}) : X.run(S, valeurs(X, ci, i)); }
async function jouer(ci, depart){
  const C = CH[ci], my = ++jeton, S = cur = contexte(my), n = C.scenes.length;
  ici.ci = ci; montre('play'); boutonVoix();
  try {
    for(let i = Math.max(0, Math.min(depart || 0, n)); i < n; i++){ ici.i = i; points(ci, i); S.vide(); S.etape = i; await lance(C.scenes[i], S, ci, i); }
    ici.i = n; points(ci, n); S.etape = 'defi';
    const ok = await defi(S, C.defi, C.seuil);
    if(ok){ save.fait[C.id] = true; if(C.id !== 'vie' && !save.rev[C.id]) save.rev[C.id] = {b:0, t:maintenant() + DELAIS[0]*JOUR}; garde(); fin(ci); } else accueil();
  } catch(e){ if(e !== 'stop') throw e; }
}

/* le défi : les mêmes idées, d'autres nombres, sans aide. C'est lui qui dit si le chapitre est acquis. */
async function defi(S, QQ, seuil){
  for(;;){ const Q = typeof QQ === 'function' ? QQ() : QQ;
    S.vide(); S.svg.append(tx(170, 140, 'Le défi', 'etiq', 44), tx(170, 185, Q.length + ' questions · sans aide', 'etiq doux', 19));
    S.ask('À toi de montrer ce que tu sais.'); await S.suite('C’est parti');
    let pts = 0;
    for(let i = 0; i < Q.length; i++){ S.vide(); S.vif(`Défi · question ${i + 1} sur ${Q.length}`); S.q = i;
      const ok = await Q[i](S); if(ok) pts++;
      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Pas cette fois. Regarde la bonne réponse.', !ok);
      await S.suite(); }
    S.vide(); S.q = 'fin'; S.pts = pts; S.svg.append(tx(170, 150, pts + ' sur ' + Q.length, 'etiq', 54));
    if(pts >= seuil){ S.ask('Chapitre réussi.'); await S.suite('Voir ce que tu sais'); return true; }
    S.ask(`Il en faut ${seuil}. Tu y es presque.`);
    const r = await S.choix(['Refaire le défi', 'Plus tard']); if(r !== 'Refaire le défi') return false;
  }
}

/* fabriquer une fraction dans l'atelier, avec une aide qui change à chaque essai.
   Si le haut dépasse le bas, il faut plusieurs tablettes : un deuxième compteur les ajoute. */
async function fabrique(S, a, b, forme){
  const multi = a > b, obj = OBJ(forme), A = S.atelier({forme, multi}); let e = 0; S.cible = {n:b, k:a};
  const but = `Fabrique ${fr(a, b)}.`; S.ask(but);
  for(;;){ await S.bouton('Valider'); const n = A.n(), k = A.k(); if(n === b && k === a) break; e++;
    if(k > 0 && k*b === a*n) S.ask(`Même quantité ! Mais coupe en ${b} parts.`);
    else if(e === 1) S.ask(n > 1 && k > 0 ? `Ça, c’est ${fr(k, n)}. Je veux ${fr(a, b)}.` : but);
    else if(n !== b) S.ask(`En bas, ${b} : ${forme === 'bouteille' ? 'partage' : 'coupe'} ${multi ? 'chaque ' + obj + ' ' : ''}en ${b} parts.`);
    else if(multi && A.U()*n < a) S.ask(`${a} parts : une ${obj} ne suffit pas. Ajoute une ${obj}.`);
    else S.ask(`En haut, ${a} : prends ${a} part${a > 1 ? 's' : ''}.`); }
  A.fige(); S.ask(`Tu as fabriqué ${fr(a, b)}.`, true);
}
/* la même chose en un seul essai (pour le défi) */
async function fabriqueUneFois(S, a, b, forme, texte){
  const A = S.atelier({forme}); S.cible = {n:b, k:a}; S.ask(texte || `Fabrique ${fr(a, b)}.`);
  await S.bouton('Valider'); const ok = A.n() === b && A.k() === a; if(!ok){ await S.wait(500); A.pose(b, a); } A.fige(); return ok;
}
const numerote = (S, F) => F.parts.forEach((p, i) => S.svg.append(tx(p.cx, p.cy + 7, i + 1, 'numero', Math.min(20, (p.w || 40)*.5))));
const compte = F => F.parts.filter(p => p.classList.contains('pris')).length;


/* ═════════ CHAPITRE 1 : UNE PART ═════════ */
const differents = (v, a, b, max) => { if(v[a] === v[b]) v[b] = v[b] < max ? v[b] + 1 : v[b] - 1; };
const HEURE = [2, 3, 4, 6, 12];                      // les façons simples de couper une heure
const C1 = [
  /* 1. Ce que tout le monde sait déjà : plus on est, moins on a. */
  sc([p('A', 'Amis à gauche', 2, 6, 2), p('B', 'Amis à droite', 2, 6, 4)], async (S, v) => {
    const A = pizza({cx:88, cy:92, r:70}), B = pizza({cx:252, cy:92, r:70}); S.svg.append(A.g, B.g);
    amisRang(S, v.A, 88, 205, 150, 44); amisRang(S, v.B, 252, 205, 150, 44);
    S.svg.append(tx(88, 262, 'à ' + v.A), tx(252, 262, 'à ' + v.B));
    S.ask('Même pizza. Où ta part est-elle la plus grosse ?');
    const bon = 'À ' + Math.min(v.A, v.B), r = await S.choix(['À ' + v.A, 'À ' + v.B, 'Pareil'], bon);
    A.coupe(v.A); B.coupe(v.B); await S.wait(450);
    [A, B].forEach(P => { prendre(P.parts[0]); P.sors(P.parts[0]); });
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + 'Plus on est nombreux, plus la part est petite.'); await S.suite();
  }, v => differents(v, 'A', 'B', 6)),
  /* 2. Partager à 2 : il coupe lui-même. Si ce n'est pas égal, quelqu'un se plaint. */
  sc([po('aide', 'Le repère du milieu apparaît', ['apres', 'debut', 'jamais'], 'apres', x => ({apres:'après 2 essais', debut:'tout de suite', jamais:'jamais'})[x])], async (S, v) => {
    const o = {x:20, y:60, w:300, h:70}, F = barre(o), a = [ami(95, 244, COL[0]), ami(245, 244, COL[1])];
    const k = s('g', {class:'couteau'}, s('line', {x1:0, y1:o.y - 12, x2:0, y2:o.y + o.h + 12}), s('circle', {cx:0, cy:o.y - 27, r:16}), s('path', {d:'M-7,-4 L7,-4 L0,7Z', transform:`translate(0,${o.y - 27})`}));
    const milieu = s('line', {x1:170, y1:o.y + o.h + 6, x2:170, y2:o.y + o.h + 20, class:'repere', opacity:v.aide === 'debut' ? 1 : 0});
    S.svg.append(F.g, milieu, k, a[0].g, a[1].g);
    let pos = .27, actif = true, essais = 0;
    const place = () => k.setAttribute('transform', `translate(${o.x + o.w*pos},0)`); place();
    S.glisse(x => { if(!actif) return; pos = Math.min(.94, Math.max(.06, (x - o.x)/o.w)); if(Math.abs(pos - .5) < .035) pos = .5; place(); });
    const but = 'Vous êtes 2. Glisse le couteau, puis coupe.'; S.ask(but);
    for(;;){ await S.bouton('Couper'); actif = false; essais++;
      F.draw([0, pos, 1]); k.style.opacity = 0; await S.wait(250);
      bouge(F.parts[0], -7, 95); bouge(F.parts[1], 7, 95); a[0].va(F.parts[0].cx - 7); a[1].va(F.parts[1].cx + 7); await S.wait(750);
      if(pos === .5){ a.forEach(x => x.hum('content')); break; }
      const petit = pos < .5 ? 0 : 1; a[petit].hum('triste').dit('J’ai moins !'); a[1 - petit].hum('content');
      S.ask('Pas juste.'); await S.suite('Recommencer');
      a[0].va(95); a[1].va(245); a.forEach(x => x.hum('neutre').dit('')); F.coupe(1); k.style.opacity = 1; actif = true; const aide = essais >= 2 && v.aide !== 'jamais'; if(aide) milieu.setAttribute('opacity', 1);
      S.ask(aide ? 'Coupe juste au milieu.' : but); }
    S.ask('Partage juste.', true); S.note('2 parts égales. Chacun a <b>un demi</b>.' + lecture(1, 2)); await S.suite();
  }),
  /* 3. Des amis arrivent : il recoupe chaque part. À 4, un quart, c'est la moitié d'une moitié. */
  sc([p('P', 'Personnes au départ', 1, 4, 2), p('m', 'Chaque part recoupée en', 2, 3, 2)], async (S, v) => {
    const T = v.P*v.m, arr = T - v.P, F = barre({x:20, y:50, w:300, h:70}); let cuts = Array.from({length:v.P + 1}, (_, i) => i/v.P);
    F.draw(cuts); S.svg.append(F.g); const a = amisRang(S, T, 170, 252, 300); S.svg.classList.add('touche');
    S.ask(`${arr} ami${arr > 1 ? 's arrivent' : ' arrive'}. Vous êtes ${T}. Touche une part pour la recouper.`);
    await new Promise(res => { F.touche = part => { const w = cuts[part.i + 1] - cuts[part.i]; if(w < 1/v.P - 1e-9){ S.ask('Recoupe une autre grande part.'); return; }
      const plus = []; for(let j = 1; j < v.m; j++) plus.push(cuts[part.i] + w*j/v.m); cuts.splice(part.i + 1, 0, ...plus); F.draw(cuts); if(cuts.length === T + 1) res(); }; });
    F.touche = null; await S.wait(450);
    F.parts.forEach((part, i) => bouge(part, a[i].x - part.cx, 105)); await S.wait(750); a.forEach(x => x.hum('content'));
    S.ask('Partage juste.', true); S.note(`${T} parts égales. Chacun a <b>${nom(1, T)}</b>.` + lecture(1, T)); await S.suite();
  }),
  /* 4. Il choisit le nombre de parts. Le nombre du bas, c'est ça. */
  sc([p('N', 'Nombre de personnes', 2, 6, 3)], async (S, v) => {
    const N = v.N, F = barre({x:20, y:50, w:300, h:70}); S.svg.append(F.g); const a = amisRang(S, N, 170, 252, 300, 100);
    const but = `Vous êtes ${N}. Choisis le nombre de parts.`; S.ask(but); S.cible = {n:N};
    const c = S.compteur({min:1, max:12, val:1, on:n => F.coupe(n)});
    for(;;){ await S.bouton('Partager'); c.bloque(true); const n = c.val, q = Math.floor(n/N);
      if(n >= N){ F.parts.forEach((part, i) => { if(i < N*q){ const j = Math.floor(i/q); bouge(part, a[j].x + (i % q - (q - 1)/2)*part.w - part.cx, 105); } }); await S.wait(750); }
      if(n === N){ a.forEach(x => x.hum('content')); break; }
      if(n < N){ a.forEach((x, i) => { if(i >= n - (n === 1 ? 1 : 0)) x.hum('triste'); }); a[N - 1].dit('Et moi ?'); S.ask('Pas assez de parts.'); }
      else if(n % N === 0){ a.forEach(x => x.hum('content')); S.ask(`Juste aussi : ${q} parts chacun. Essaie avec 1 part chacun.`); }
      else S.ask('Il reste des parts.');
      await S.suite('Recommencer'); a.forEach(x => x.hum('neutre').dit('')); F.coupe(n); c.bloque(false); S.ask(but); }
    S.ask('Partage juste.', true); S.note(`${N} parts égales. Chacun a <b>${nom(1, N)}</b>.` + lecture(1, N)); await S.suite();
  }),
  /* 5. Le piège, vécu avec les doigts : plus le nombre du bas monte, plus la part rapetisse. */
  sc([p('max', 'Nombre de parts au maximum', 4, 12, 12)], async (S, v) => {
    const F = barre({x:20, y:95, w:300, h:80}); S.svg.append(F.g); S.cible = {n:v.max};
    S.ask('Rends la part orange la plus petite possible.'); $('vif').className = 'gros';
    await new Promise(res => { S.compteur({min:2, max:v.max, val:2, on:n => { F.coupe(n); prendre(F.parts[0]);
      S.vif(`${fr(1, n)}${nom(1, n)}`); if(n === v.max) res(); }}); });
    S.ask(`La plus petite : ${nom(1, v.max)}.`, true); S.note('Plus le nombre du bas est grand, plus la part est petite.'); await S.suite();
  }),
  /* 6. Le même piège, maintenant avec les écritures seules. Deux objets différents. */
  sc(['Les deux pizzas', p('b1', 'Première pizza coupée en', 2, 12, 4), p('b2', 'Deuxième pizza coupée en', 2, 12, 8), 'Les deux tablettes', p('b3', 'Première tablette coupée en', 2, 12, 6), p('b4', 'Deuxième tablette coupée en', 2, 12, 3)], async (S, v) => {
    const P = pizza({cx:170, cy:110, r:86}); S.svg.append(P.g);
    S.ask('Tu as très faim. Tu prends…');
    let bon = Math.min(v.b1, v.b2), r = await S.choix([{h:fr(1, v.b1) + ' de pizza', v:v.b1}, {h:fr(1, v.b2) + ' de pizza', v:v.b2}], bon);
    P.g.remove(); const A = pizza({cx:88, cy:100, r:72, n:v.b1}), B = pizza({cx:252, cy:100, r:72, n:v.b2}); S.svg.append(A.g, B.g, fsvg(88, 222, 1, v.b1), fsvg(252, 222, 1, v.b2));
    await S.wait(300); [A, B].forEach(X => { prendre(X.parts[0]); X.sors(X.parts[0]); });
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `Coupée en ${Math.max(v.b1, v.b2)}, les parts sont plus petites.`, r !== bon); await S.suite();
    S.vide(); const T = barre({x:20, y:110, w:300, h:70}); S.svg.append(T.g);
    S.ask('Et là ? La plus grosse part :');
    bon = Math.min(v.b3, v.b4); r = await S.choix([{h:fr(1, v.b3) + ' de tablette', v:v.b3}, {h:fr(1, v.b4) + ' de tablette', v:v.b4}], bon);
    T.g.remove(); const U = barre({x:20, y:45, w:250, h:60, n:v.b3}), V = barre({x:20, y:165, w:250, h:60, n:v.b4}); S.svg.append(U.g, V.g, fsvg(305, 72, 1, v.b3), fsvg(305, 192, 1, v.b4));
    prendre(U.parts[0]); prendre(V.parts[0]);
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `En ${Math.max(v.b3, v.b4)} parts, chaque part est plus petite qu’en ${Math.min(v.b3, v.b4)}.`, r !== bon); await S.suite();
  }, v => { differents(v, 'b1', 'b2', 12); differents(v, 'b3', 'b4', 12); }),
  /* 7. « Égales » : 4 morceaux ne font pas des quarts s'ils ne sont pas pareils. */
  sc([p('n', 'Nombre de parts', 2, 6, 4)], async (S, v) => {
    const n = v.n, eq = Array.from({length:n + 1}, (_, i) => i/n), poids = Array.from({length:n}, (_, i) => .52 + .96*i/(n - 1)), ineg = [0]; poids.forEach(w => ineg.push(ineg[ineg.length - 1] + w/n)); ineg[n] = 1;
    const haut = Math.random() < .5, bon = haut ? 'A' : 'B';
    const A = barre({x:52, y:40, w:268, h:60}).draw(haut ? eq : ineg), B = barre({x:52, y:170, w:268, h:60}).draw(haut ? ineg : eq);
    S.svg.append(A.g, B.g, tx(26, 78, 'A', 'etiq', 24), tx(26, 208, 'B', 'etiq', 24)); prendre(A.parts[0]); prendre(B.parts[0]);
    S.ask(`Une seule montre ${fr(1, n)}. Laquelle ?`);
    const r = await S.choix(['A', 'B'], bon);
    [A, B].forEach(X => X.parts.slice(1).forEach(part => S.svg.append(s('rect', {x:part.x0 + 3, y:X.o.y + 3, width:Math.max(X.parts[0].w - 6, 2), height:X.o.h - 6, rx:4, class:'fantome'}))));
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `${Maj(nom(1, n))} : ${n} parts <b>égales</b>. Sinon ce n’est pas ${nom(1, n)}.`, r !== bon); await S.suite();
  }),
  /* 8. Avant la question : d'où viennent les minutes ? L'aiguille fait un tour (60 minutes), puis on coupe l'heure. */
  sc([po('n', 'L’heure est coupée en', HEURE, 4, x => x + ' parts')], async (S, v) => { const n = v.n;
    let H = horloge(170, 140, 116); S.svg.append(H.g); H.aiguille(0); $('vif').className = 'gros';
    S.ask('La grande aiguille compte les minutes. Fais-lui faire un tour.'); await S.bouton('Faire un tour');
    for(let m = 5; m <= 60; m += 5){ H.aiguille(m/60); H.balaye(m/60); H.minute(m, m === 60); S.vif(m + ' minutes'); await S.wait(190); }
    S.ask('Un tour complet.', true); S.note('Un tour complet de la grande aiguille : <b>60 minutes</b>. C’est <b>1 heure</b>.'); await S.suite();
    S.vide(); H = horloge(170, 140, 116); S.svg.append(H.g); H.minute(60, true);
    S.ask(`Voici 1 heure : 60 minutes. Coupe-la en ${n} parts égales.`); await S.bouton(`Couper en ${n}`); H.coupe(n); H.minutes(n);
    S.svg.classList.add('touche'); S.cible = {k:1}; S.ask('Touche une part.'); const i = await new Promise(res => H.secteurs(n, res)); H.part(i, i + 1, n, 60/n + ' min');
    S.ask(`1 part sur ${n}.`, true); S.note(`60 minutes coupées en ${n} parts égales : ${60/n} minutes par part. 1 part, c’est <b>${duree(1, n)}</b>.` + lecture(1, n, '1 part', `sur ${n} parts égales`)); await S.suite();
  }),
  /* 9. Dans sa vie : il le dit déjà tous les jours. */
  sc([po('n1', 'Première question : l’heure coupée en', HEURE, 4), po('n2', 'Deuxième question : l’heure coupée en', HEURE, 2)], async (S, v) => {
    const q = async (n, phrase) => { const H = horloge(170, 140, 116); S.svg.append(H.g); H.coupe(n); H.minute(60, true);
      S.ask(phrase); const bon = String(60/n); await S.choix(shuffle(trois(bon, String(60/n + 10), String(n), String(60/n + 5))), bon); H.part(0, 1, n, 60/n + ' min'); H.minutes(n); return S.juste; };
    let ok = await q(v.n1, `${Maj(duree(1, v.n1))}, c’est combien de minutes ?`);
    S.note((ok ? 'Oui. ' : 'Regarde. ') + `1 heure = 60 minutes. Coupée en ${v.n1} : ${60/v.n1} minutes.`, !ok); await S.suite();
    S.vide(); ok = await q(v.n2, `Et ${duree(1, v.n2)} ?`);
    S.note((ok ? 'Oui. ' : 'Regarde. ') + `60 minutes coupées en ${v.n2} : ${60/v.n2} minutes. Tu utilises déjà des fractions : ${fr(1, 4)} d’heure, ${fr(1, 2)} heure.`, !ok); await S.suite();
  })
];
const D1 = [
  async S => { const n = pick([3, 5, 6]), P = pizza({cx:170, cy:140, r:118, n}); S.svg.append(P.g); prendre(P.parts[0]);
    S.ask('Quelle part est orange ?'); await S.choix(shuffle([{h:fr(1, n), v:'b'}, {h:fr(1, n + 1), v:'x'}, {h:fr(n, 1), v:'y'}]), 'b'); return S.juste; },
  async S => { const [a, b] = pick([[2, 6], [3, 8], [4, 10], [5, 6], [2, 3]]);
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.ask('La plus grosse part de gâteau ?');
    await S.choix(shuffle([{h:fr(1, a), v:'b'}, {h:fr(1, b), v:'x'}]), 'b');
    S.svg.textContent = ''; const U = barre({x:20, y:45, w:250, h:60, n:a}), V = barre({x:20, y:165, w:250, h:60, n:b}); S.svg.append(U.g, V.g, fsvg(305, 72, 1, a), fsvg(305, 192, 1, b)); prendre(U.parts[0]); prendre(V.parts[0]);
    return S.juste; },
  async S => fabriqueUneFois(S, 1, pick([5, 6, 8]), 'barre'),
  async S => { const defs = shuffle([{c:[0, 1/3, 2/3, 1], v:'b'}, {c:[0, .2, .52, 1], v:'x'}, {c:[0, .25, .5, .75, 1], v:'y'}]), L = ['A', 'B', 'C'];
    defs.forEach((d, i) => { const X = barre({x:52, y:22 + i*92, w:268, h:60}).draw(d.c); prendre(X.parts[0]); S.svg.append(X.g, tx(26, 60 + i*92, L[i], 'etiq', 24)); });
    S.ask(`Laquelle montre ${fr(1, 3)} ?`); await S.choix(defs.map((d, i) => ({h:L[i], v:d.v})), 'b'); return S.juste; },
  async S => { const q = pick([{t:'Une demi-heure, c’est…', o:['30 min', '50 min', '2 min']}, {t:'Un quart d’heure, c’est…', o:['15 min', '25 min', '4 min']}, {t:'Vous êtes 6. Parts égales. Ta part de gâteau :', o:[fr(1, 6), fr(6, 1), fr(1, 5)]}]);
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.ask(q.t); await S.choix(shuffle(q.o.map((x, i) => ({h:x, v:i ? 'x' + i : 'b'}))), 'b'); return S.juste; }
];

/* ═════════ CHAPITRE 2 : PLUSIEURS PARTS ═════════ */
const OBJ = x => x === 'pizza' ? 'pizza' : x === 'bouteille' ? 'bouteille' : 'tablette';
const pForme = d => po('forme', 'Objet', ['barre', 'pizza', 'bouteille'], d, OBJ);
const une = (S, forme, n) => { const F = forme === 'pizza' ? pizza({cx:170, cy:140, r:118, n}) : forme === 'bouteille' ? bouteille({cx:170, cy:146, r:126, n}) : barre({x:20, y:105, w:300, h:80, n}); S.svg.append(F.g); return F; };
/* une page « Fabrique » : on règle le bas, le haut (jusqu'à 3 unités : 9/6, 5/3…) et l'objet */
const scFabrique = (a, b, forme) => sc([p('b', 'Bas : parts égales par unité', 2, 12, b), p('a', 'Haut : parts à prendre', 1, v => 3*v.b, a), pForme(forme)], async (S, v) => {
  await fabrique(S, v.a, v.b, v.forme); const o = OBJ(v.forme);
  S.note((v.a > v.b ? `Oui. Chaque ${o} ${COUPEE(v.forme)} en ${v.b}. Tu prends ${v.a} parts : plus qu’une ${o}.` : `Oui. Coupé en ${v.b}, tu en prends ${v.a}.`) + lecture(v.a, v.b, plu(v.a, 'part'), v.a > v.b ? `des ${PL(v.b)} (coupé en ${v.b})` : '')); await S.suite(); });
const C2 = [
  /* 1. Plusieurs parts : il les prend. Le nom arrive après le geste. */
  sc([p('b', 'Coupé en', 2, 12, 4), p('a', 'Parts prises', 1, v => v.b, 3), pForme('pizza')], async (S, v) => {
    const P = une(S, v.forme, v.b), a = v.a; S.svg.classList.add('touche'); S.cible = {k:a};
    S.ask(`Tu ${v.forme === 'bouteille' ? 'bois' : 'manges'} ${plu(a, 'part')}. Touche-les.`);
    await new Promise(res => { P.touche = part => { prendre(part, !part.classList.contains('pris')); if(compte(P) === a){ P.touche = null; res(); } }; });
    S.ask(`Tu as ${v.forme === 'bouteille' ? 'bu' : 'mangé'} ${plu(a, 'part')}.`, true); S.note(`${plu(a, 'part')}. Ce sont des ${PL(v.b)}. <b>${Maj(nom(a, v.b))}</b>.` + lecture(a, v.b, plu(a, 'part'), `des ${PL(v.b)} (coupé en ${v.b})`)); await S.suite();
  }),
  /* 2. Lire une image. Le piège connu : compter « orange contre marron » au lieu de « orange sur tout ». */
  sc([p('b', 'Coupé en', 3, 12, 5), p('a', 'Parts orange', 1, v => v.b - 1, 2)], async (S, v) => { const a = v.a, b = v.b;
    const F = barre({x:20, y:105, w:300, h:80, n:b}); S.svg.append(F.g); F.parts.forEach((part, i) => prendre(part, i < a));
    S.ask('Quelle fraction est orange ?');
    const r = await S.choix(shuffle([{h:fr(a, b), v:'b'}, {h:fr(a, b - a), v:'x'}, {h:fr(b, a), v:'y'}]), 'b'); numerote(S, F);
    S.note(r === 'b' ? `Oui. ${plu(a, 'part')} orange, sur ${b} parts en tout.` : r === 'x' ? `Regarde. En bas : <b>toutes</b> les parts. Il y en a ${b}.` : 'Regarde. En haut : les parts orange. En bas : toutes les parts.', r !== 'b'); await S.suite();
  }),
  /* 3 et 4. Fabriquer : c'est lui qui choisit le bas (couper) puis le haut (prendre). */
  scFabrique(2, 3, 'barre'),
  scFabrique(5, 8, 'pizza'),
  /* Les mots de l'école. Ils arrivent après le geste : le bas NOMme les parts (déNOMinateur), le haut les compte (NUMérateur, comme « numéro »). */
  sc(['La fraction du dessin', p('b', 'Bas', 2, 10, 4), p('a', 'Haut', 1, v => v.b - 1, 3), 'La fraction sans dessin', p('b2', 'Bas', 2, 12, 7), p('a2', 'Haut', 1, v => v.b2 - 1, 2)], async (S, v) => { const {a, b, a2, b2} = v, F = B1(S, a, b, 150), deux = [{h:String(a), v:'a'}, {h:String(b), v:'b'}]; S.svg.append(fsvg(170, 52, a, b, 40));
    S.ask(`Voici ${frp(a, b, '.')} Quel nombre donne le <b>nom</b> des parts ?`);
    let r = await S.choix(deux, 'b');
    S.note((r === 'b' ? 'Oui. ' : 'Regarde. ') + `Coupé en ${b} : des ${PL(b)}. Le nombre du bas donne le <b>nom</b> des parts. À l’école, on l’appelle le dé<b>nom</b>inateur.`, r !== 'b'); await S.suite();
    $('note').textContent = ''; $('note').className = ''; $('ans').textContent = ''; $('outils').hidden = false;
    S.ask('Et quel nombre <b>compte</b> les parts orange ?');
    r = await S.choix(deux, 'a'); F.parts.forEach((part, i) => { if(i < a) S.svg.append(tx(part.cx, part.cy + 7, i + 1, 'numero', Math.min(20, part.w*.5))); });
    S.note((r === 'a' ? 'Oui. ' : 'Regarde. ') + `${plu(a, 'part')} orange. Le nombre du haut les <b>compte</b>. À l’école : le <b>num</b>érateur. Comme « numéro ».`, r !== 'a'); await S.suite();
    S.vide(); await qcm(S, {q:`Sans dessin. Le dénominateur de ${frp(a2, b2, ',')} c’est…`, opts:[String(b2), String(a2), String(a2 + b2)], apres:() => { B1(S, a2, b2, 150); S.svg.append(fsvg(170, 52, a2, b2, 40)); },
      oui:`Dénominateur : en bas. Il nomme les parts : des ${PL(b2)}. Numérateur : en haut. Il les compte : ${a2}.`}); }, null, 'mots'),
  /* 5. Toutes les parts = l'objet entier. */
  sc([p('b1', 'Pizza coupée en', 2, 12, 4), p('b2', 'Tablette coupée en', 2, 12, 3)], async (S, v) => {
    const P = pizza({cx:170, cy:140, r:118, n:v.b1}); S.svg.append(P.g); S.svg.classList.add('touche'); S.cible = {k:v.b1};
    S.ask('Mange toute la pizza. Touche chaque part.');
    await new Promise(res => { P.touche = part => { prendre(part); if(compte(P) === v.b1){ P.touche = null; res(); } }; });
    S.ask('Tout mangé.', true); S.note(`${v.b1} ${PL(v.b1)}, c’est la pizza entière. ${fr(v.b1, v.b1)} = 1`); await S.suite();
    S.vide(); const F = barre({x:20, y:105, w:300, h:80, n:v.b2}); S.svg.append(F.g); F.parts.forEach(part => prendre(part));
    S.ask(`${fr(v.b2, v.b2)} de tablette, c’est…`);
    const r = await S.choix(shuffle([{h:'Toute la tablette', v:'b'}, {h:v.b2 + ' tablettes', v:'x'}, {h:Maj(nom(1, v.b2)), v:'y'}]), 'b');
    S.note((r === 'b' ? 'Oui. ' : 'Regarde. ') + 'Quand on prend toutes les parts, on a 1 entier.', r !== 'b'); await S.suite();
  }),
  /* 6. Plus que 1 : il faut une deuxième pizza. */
  sc([p('b', 'Chaque pizza coupée en', 2, 8, 4), p('a', 'Parts à prendre', v => v.b + 1, v => 3*v.b, 5)], async (S, v) => { const a = v.a, b = v.b, q = Math.floor(a/b), r = a % b;
    const M = unites({forme:'pizza', U:Math.ceil(a/b), n:b}); S.svg.append(M.g); S.svg.classList.add('touche'); S.cible = {k:a};
    S.ask(`Très grosse faim. Prends ${a} ${PL(b)}.`);
    await new Promise(res => { M.touche = part => { prendre(part, !part.classList.contains('pris')); const c = compte(M); S.vif(c + ' ' + (c > 1 ? PL(b) : PART[b])); if(c === a){ M.touche = null; res(); } }; });
    S.ask(`${a} ${PL(b)} pris.`, true); S.note(`${a} ${PL(b)} : ${fr(a, b)}. Plus qu’une pizza. C’est ${plu(q, 'pizza')}${r ? ' et ' + fr(r, b) : q > 1 ? ' entières' : ''}.`); await S.suite();
  }),
  /* 7. Comparer, deux cas simples : mêmes parts, puis même nombre de parts. */
  sc(['Mêmes parts (même bas)', p('b', 'Les deux pizzas coupées en', 3, 12, 8), p('a1', 'Parts de la première', 1, v => v.b, 3), p('a2', 'Parts de la deuxième', 1, v => v.b, 5),
      'Même nombre de parts (même haut)', p('b3', 'Première pizza coupée en', 2, 12, 8), p('b4', 'Deuxième pizza coupée en', 2, 12, 4), p('a', 'Parts prises dans chacune', 1, v => Math.min(v.b3, v.b4), 3)], async (S, v) => {
    const duo = (a1, b1, a2, b2) => { const A = pizza({cx:88, cy:100, r:72, n:b1}), B = pizza({cx:252, cy:100, r:72, n:b2}); S.svg.append(A.g, B.g, fsvg(88, 222, a1, b1), fsvg(252, 222, a2, b2));
      A.parts.forEach((part, i) => prendre(part, i < a1)); B.parts.forEach((part, i) => prendre(part, i < a2)); };
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.ask('Où y a-t-il le plus de pizza ?');
    let bon = v.a1 > v.a2 ? 'A' : 'B', r = await S.choix([{h:fr(v.a1, v.b), v:'A'}, {h:fr(v.a2, v.b), v:'B'}], bon); S.svg.textContent = ''; duo(v.a1, v.b, v.a2, v.b);
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `Mêmes parts. ${plu(Math.max(v.a1, v.a2), 'part')}, c’est plus que ${Math.min(v.a1, v.a2)}.`, r !== bon); await S.suite();
    S.vide(); S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.ask('Et là ? Le plus de pizza :');
    bon = v.b3 < v.b4 ? 'A' : 'B'; r = await S.choix([{h:fr(v.a, v.b3), v:'A'}, {h:fr(v.a, v.b4), v:'B'}], bon); S.svg.textContent = ''; duo(v.a, v.b3, v.a, v.b4);
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `Même nombre de parts. Mais les ${PL(Math.min(v.b3, v.b4))} sont plus gros.`, r !== bon); await S.suite();
  }, v => { differents(v, 'a1', 'a2', v.b); differents(v, 'b3', 'b4', 12); v.a = Math.min(v.a, v.b3, v.b4); }),
  /* 8. Dans sa vie. */
  sc([po('n', 'L’heure coupée en', HEURE, 4), p('k', 'Parts d’heure', 1, v => v.n - 1, 3)], async (S, v) => { const n = v.n, k = v.k, part = 60/n, bon = k*part + ' min';
    const H = horloge(170, 140, 116); S.svg.append(H.g); H.minute(60, true);
    S.ask(`${Maj(duree(k, n))}, c’est…`);
    const r = await S.choix(shuffle(trois(bon, (k*part + 10) + ' min', (k > 1 ? part : n) + ' min', (k*part + 5) + ' min')), bon); H.coupe(n); for(let i = 0; i < k; i++) H.part(i, i + 1, n, String(part)); H.minutes(n);
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + (k > 1 ? `${k} fois ${duree(1, n)} : ${k} fois ${part} minutes.` : `1 heure = 60 minutes. Coupée en ${n} : ${part} minutes.`), r !== bon); await S.suite();
  })
];
const D2 = [
  async S => { const b = pick([4, 5, 6, 8]), a = pick([1, 2, 3].filter(x => 2*x !== b && x < b - 1).concat(b - 1)), piz = Math.random() < .5;
    const F = piz ? pizza({cx:170, cy:140, r:118, n:b}) : barre({x:20, y:105, w:300, h:80, n:b}); S.svg.append(F.g); F.parts.forEach((part, i) => prendre(part, i < a));
    S.ask('Quelle fraction est orange ?'); await S.choix(shuffle([{h:fr(a, b), v:'b'}, {h:fr(a, b - a), v:'x'}, {h:fr(b, a), v:'y'}]), 'b'); return S.juste; },
  async S => { const [a, b] = pick([[3, 5], [2, 6], [4, 5], [3, 8], [5, 6]]); return fabriqueUneFois(S, a, b, pick(['barre', 'pizza'])); },
  async S => { const n = pick([2, 5, 6, 8]), F = barre({x:20, y:105, w:300, h:80, n}); S.svg.append(F.g); F.parts.forEach(part => prendre(part));
    S.ask(`${fr(n, n)} d’un gâteau, c’est…`); await S.choix(shuffle([{h:'Tout le gâteau', v:'b'}, {h:n + ' gâteaux', v:'x'}, {h:'Une seule part', v:'y'}]), 'b'); return S.juste; },
  async S => { const [a, g, pt] = pick([[2, 3, 6], [3, 4, 10], [2, 5, 8], [5, 6, 12]]);
    S.svg.append(tx(170, 150, '?', 'etiq doux', 90)); S.ask('La plus grande quantité ?'); await S.choix(shuffle([{h:fr(a, g), v:'b'}, {h:fr(a, pt), v:'x'}]), 'b');
    S.svg.textContent = ''; const U = barre({x:20, y:45, w:250, h:60, n:g}), V = barre({x:20, y:165, w:250, h:60, n:pt}); S.svg.append(U.g, V.g, fsvg(305, 72, a, g), fsvg(305, 192, a, pt));
    U.parts.forEach((x, i) => prendre(x, i < a)); V.parts.forEach((x, i) => prendre(x, i < a)); return S.juste; },
  /* les deux mots de l'école */
  S => { const [a, b] = pick([[2, 7], [3, 5], [5, 9], [4, 11], [3, 8]]), haut = Math.random() < .5;
    return qcm(S, {q:`Le ${haut ? 'numérateur' : 'dénominateur'} de ${frp(a, b, ',')} c’est…`, opts:[String(haut ? a : b), String(haut ? b : a), String(a + b)], apres:() => B1(S, a, b)}); },
  /* deux tablettes bien séparées : chacune sur son plateau, avec son nom */
  async S => { const b = pick([3, 4]), a = b + pick([1, 2]), M = unites({forme:'barre', U:2, n:b}); S.svg.append(M.g); M.colorie(a);
    S.ask('Deux tablettes. Quelle fraction d’une tablette est orange ?'); await S.choix(shuffle([{h:fr(a, b), v:'b'}, {h:fr(a, 2*b), v:'x'}, {h:fr(a - b, b), v:'y'}]), 'b'); return S.juste; }
];


/* ═════════ OUTILS DES CHAPITRES 3 À 9 ═════════ */
const dec = (i, n) => (i/(n || 10)).toFixed(n === 100 ? 2 : 1).replace('.', ',');
const EURO = c => (c/100).toFixed(2).replace('.', ',') + ' €';
const frq = b => `<span class="fr" data-dit="combien de ${PART[b] ? PART[b] + (b === 3 ? '' : 's') : 'parts sur ' + b}"><span class="n">?</span><span class="d">${b}</span></span>`;
const fois = (a, b, k) => `<div class="fois">${fr(a, b)}<span class="xk"><i class="lh">× ${k}</i><b>=</b><i class="lb">× ${k}</i></span>${fr(a*k, b*k)}</div>`;
const places = (html, lignes) => `<div class="lect"><span class="dec">${html}</span><div>${lignes.map(l => `<div class="${l[1] || ''}">${l[0]}</div>`).join('')}</div></div>`;
const dx = x => `<span class="lh">${x}</span>`, cx = x => `<span class="lc">${x}</span>`;      // chiffre des dixièmes (orange), des centièmes (violet)
/* deux réglages pour une fraction : son bas, puis son haut */
const frP = (ka, kb, a, b, o) => { o = o || {}; const t = o.t ? o.t + ' : ' : ''; return [p(kb, t ? t + 'bas' : 'Bas', o.bmin || 2, o.bmax || 12, b), p(ka, t ? t + 'haut' : 'Haut', o.amin || 1, o.amax || (v => v[kb] - 1), a)]; };
/* deux fractions réglables ne doivent pas valoir pareil : on décale la deuxième */
function inegales(v, a1, b1, a2, b2){ if(v[a1]*v[b2] !== v[a2]*v[b1]) return;
  if(v[a2] < v[b2] - 1) v[a2]++; else if(v[a2] > 1) v[a2]--; else if(v[a1] < v[b1] - 1) v[a1]++; else if(v[a1] > 1) v[a1]--; else v[b2]++; }
const cmpMot = (x, y) => x < y ? 'Moins' : x > y ? 'Plus' : 'Pareil';
function moitieTxt(a, b, pre){ const m = b/2, deb = `La moitié de ${b}, c’est ${Number.isInteger(m) ? m : Math.floor(m) + ' et demi'}. ${pre || ''}${plu(a, 'part')} : `;
  return deb + (a === m ? 'juste la moitié.' : a < m ? (m - a < 1 ? 'un peu moins.' : 'moins que la moitié.') : (a - m < 1 ? 'un peu plus.' : 'plus que la moitié.')); }

/* une question à choix : je parie, le dessin répond, une phrase reste */
async function qcm(S, o){
  if(o.avant) o.avant(); else S.svg.append(o.ico ? tx(170, 190, o.ico, 'ico', 120) : tx(170, 150, '?', 'etiq doux', 90));
  S.ask(o.q);
  const list = o.opts.map((x, i) => typeof x === 'string' ? {h:x, v:o.bon ? x : (i ? 'x' + i : 'b')} : x);
  const r = await S.choix(o.fixe || o.bon ? list : shuffle(list), o.bon || 'b'), ok = S.juste;
  if(o.apres){ if(!o.garde) S.svg.textContent = ''; o.apres(ok); }
  if(o.oui){ S.note((ok ? 'Oui. ' : 'Regarde. ') + (!ok && o.non && o.non(r) || o.oui), !ok); await S.suite(); }
  if(o.dit) S.note((ok ? 'Juste. ' : 'Regarde. ') + o.dit, !ok);
  return ok; }
const egal = (S, a, b, d) => S.svg.append(fsvg(100, 132, a, b, 50), tx(170, 158, '=', 'etiq', 44), fsvg(240, 132, '?', d, 50));
async function tours(S, list, f){ for(let i = 0; i < list.length; i++){ if(i) S.vide(); await f(list[i]); } }
/* un atelier avec essais : la 1re aide nomme ce qu'il a fait, la 2e montre où regarder */
async function essaie(S, A, o){ let e = 0; S.ask(o.but);
  for(;;){ await S.bouton('Valider'); if(A.ok()) break; e++; S.ask(e % 2 && o.nomme ? o.nomme() : (typeof o.indice === 'function' ? o.indice() : o.indice) || o.but); }
  A.fige(); }
async function uneFois(S, A, but){ S.ask(but); await S.bouton('Valider'); const ok = A.ok(); if(!ok){ await S.wait(500); A.gagne(); } A.fige(); return ok; }
const touchePour = (S, Fs, k) => new Promise(res => { S.svg.classList.add('touche'); S.cible = {k}; const fini = () => { if(Fs.reduce((t, X) => t + compte(X), 0) !== k) return; Fs.forEach(X => X.touche = null); S.svg.__r = null; res(); };
  Fs.forEach(F => { F.touche = part => { prendre(part, !part.classList.contains('pris')); fini(); }; });
  S.svg.__r = (a, b) => { const P = Fs.flatMap(F => F.parts), n = Fs[0].n || Fs[0].parts.length, q = a*n/b; if(!Number.isInteger(q) || q < 0 || q > P.length) return false; P.forEach((part, i) => prendre(part, i < q)); fini(); return true; }; });

/* dessins tout faits */
const B1 = (S, a, b, y) => { const F = barre({x:20, y:y || 105, w:300, h:80, n:b}); S.svg.append(F.g); F.parts.forEach((part, i) => prendre(part, i < a)); return F; };
const B2 = (S, f1, f2) => { const U = barre({x:20, y:45, w:250, h:60, n:f1[1]}), V = barre({x:20, y:165, w:250, h:60, n:f2[1]}); S.svg.append(U.g, V.g, fsvg(305, 72, f1[0], f1[1]), fsvg(305, 192, f2[0], f2[1]));
  U.parts.forEach((part, i) => prendre(part, i < f1[0])); V.parts.forEach((part, i) => prendre(part, i < f2[0])); return [U, V]; };
const B3 = (S, fs) => fs.map((f, i) => { const X = barre({x:20, y:22 + i*92, w:250, h:58, n:f[1]}); X.parts.forEach((part, j) => prendre(part, j < f[0])); S.svg.append(X.g, fsvg(305, 46 + i*92, f[0], f[1], 21)); return X; });
const moitie = (S, F, mot) => S.svg.append(s('line', {x1:F.o.x + F.o.w/2, y1:F.o.y - 14, x2:F.o.x + F.o.w/2, y2:F.o.y + F.o.h + 14, class:'mi'}), tx(F.o.x + F.o.w/2, F.o.y - 20, mot || 'la moitié', 'etiq', 16));
const grosTraits = (S, F, b) => { const g = s('g', {class:'gros'}); for(let j = 1; j < b; j++) g.append(s('line', {x1:F.o.x + F.o.w*j/b, y1:F.o.y - 8, x2:F.o.x + F.o.w*j/b, y2:F.o.y + F.o.h + 8})); S.svg.append(g); return g; };
function pizzasN(S, a, b){ const n = Math.max(1, Math.ceil(a/b)), P = [];
  for(let u = 0; u < n; u++){ const X = pizza({cx:n > 1 ? 88 + u*164 : 170, cy:n > 1 ? 120 : 140, r:n > 1 ? 72 : 112, n:b}); X.parts.forEach((part, i) => prendre(part, u*b + i < a)); X.g.dataset.q = 'p'; S.svg.append(X.g); P.push(X); } return P; }

/* la ligne des nombres : un nombre, c'est un endroit. On glisse la flèche. */
function ligne(S, o){
  const X0 = 30, W = 280, U = o.max, T = U*o.n, haut = o.barre || o.pile, y = haut ? 200 : 160, px = i => X0 + W*i/T;
  const g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'}));
  for(let i = 0; i <= T; i++){ const maj = i % o.n === 0; const mi = o.n === 10 && i % 10 === 5, d = maj ? 12 : mi ? 9 : 6; g.append(s('line', {x1:px(i), y1:y - d, x2:px(i), y2:y + d, class:maj ? 'tmaj' : 'tmin'}));
    const lab = o.etiq ? o.etiq(i) : maj ? String(i/o.n) : ''; if(lab) g.append(tx(px(i), y + 34, lab, 'etiq', o.etiq ? 14 : 17)); }
  const bars = []; if(o.barre) for(let u = 0; u < U; u++){ const B = barre({x:px(u*o.n) + 1, y:70, w:W/U - 2, h:56, n:o.n}); bars.push(B); g.append(B.g); }
  let jus = null; if(o.pile){ jus = s('rect', {x:X0 + 6, y:76, width:0, height:48, rx:6, class:'pilejus'}); g.append(s('rect', {x:X0, y:70, width:W, height:60, rx:12, class:'pilecorps'}), s('rect', {x:X0 + W + 2, y:88, width:9, height:24, rx:3, class:'pilebout'}), jus); }
  const fleche = s('g', {class:'curseur'}, s('path', {d:`M0,${y - 13} l-10,-17 l20,0Z`}), s('circle', {cx:0, cy:y - 40, r:12}));
  g.append(fleche); S.svg.append(g);
  let i = 0, libre = true;
  const maj = () => { fleche.setAttribute('transform', `translate(${px(i)},0)`); bars.forEach((B, u) => B.parts.forEach((part, j) => prendre(part, u*o.n + j < i))); if(jus) jus.setAttribute('width', Math.max(0, (W - 12)*i/T)); if(o.lire) S.vif(o.lire(i)); };
  S.glisse(x => { if(!libre) return; i = Math.max(0, Math.min(T, Math.round((x - X0)/W*T))); maj(); }); maj();
  if(!o.etiq || o.pile || o.q){ g.classList.add('pubq'); g.__q = () => Object.assign(o.q ? o.q(i) : {a:i, b:o.n}, {secret:!o.lire && libre}); g.__r = (a, b) => { const v = o.q ? o.de(a, b) : a*o.n/b; if(!libre || !Number.isInteger(v) || v < 0 || v > T) return false; i = v; maj(); return true; }; }
  const A = {i:() => i, pose(v){ i = v; maj(); }, ok:() => i === o.but, gagne(){ A.pose(o.but); }, rate(){ A.pose(o.but > 1 ? o.but - 1 : o.but + 1); }, hasard(){ A.pose(Math.floor(Math.random()*(T + 1))); }, fige(){ libre = false; lie.sale(); }};
  S.at = A; return A; }
/* la même ligne, déjà remplie : pour montrer où tombent des nombres */
function marques(S, o){ const X0 = 30, W = 280, T = o.max*o.n, y = o.y || 180, px = i => X0 + W*i/T, g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'}));
  for(let i = 0; i <= T; i++){ const maj = i % o.n === 0; const mi = o.n === 10 && i % 10 === 5, d = maj ? 12 : mi ? 9 : 6; g.append(s('line', {x1:px(i), y1:y - d, x2:px(i), y2:y + d, class:maj ? 'tmaj' : 'tmin'})); if(maj) g.append(tx(px(i), y + 34, o.etiq ? o.etiq(i) : i/o.n, 'etiq', 17)); }
  o.pts.forEach(([i, lab], q) => g.append(s('path', {d:`M${px(i)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(i), y - 40 - (q % 2 ? 28 : 0), lab, 'etiq', 20)));
  if(!o.etiq){ g.classList.add('pubq'); g.__q = () => o.pts.map(([i]) => ({a:i, b:o.n})); }
  S.svg.append(g); return g; }

/* recouper : chaque part coupée en k morceaux. Les anciens traits restent épais. */
function recoupe(S, a, b, o){ const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); S.svg.classList.add('stable'); cadre(S, 80, 210); const gros = grosTraits(S, F, b); let k = 1;
  const maj = () => { F.coupe(b*k); F.parts.forEach((part, i) => prendre(part, i < a*k)); if(o.lire) S.vif(o.lire(k)); };
  const c = S.compteur({min:1, max:o.max || 6, val:1, mot:'morceaux par part', on:v => { k = v; maj(); }});
  S.svg.__r = (x, y) => { const v = y/b; if(x*b !== a*y || !Number.isInteger(v) || v < 1 || v > (o.max || 6)) return false; c.set(v); return true; };
  const A = {k:() => k, pose(v){ c.set(v); }, ok:() => k === o.but, gagne(){ c.set(o.but); }, rate(){ c.set(o.but === 2 ? 3 : o.but - 1); }, hasard(){ c.set(1 + Math.floor(Math.random()*(o.max || 6))); }, fige(){ c.bloque(true); }, F, gros};
  S.at = A; return A; }

/* simplifier : recoller les parts k par k. Ça ne marche que si ça tombe juste en haut ET en bas. */
/* une page où un seul dessin se transforme : on fixe le cadre une fois pour toutes (de y0 à y1), le dessin ne change plus de taille d'une étape à l'autre */
const cadre = (S, y0, y1) => { S.svg.dataset.vb = `0 ${y0} 340 ${y1 - y0}`; S.svg.setAttribute('viewBox', S.svg.dataset.vb); };
const chaine = (a, b, pas) => { let t = fr(a, b); pas.forEach(k => { a /= k; b /= k; t += `<span class="xk"><i class="lh">÷ ${k}</i><b>=</b><i class="lb">÷ ${k}</i></span>${fr(a, b)}`; }); return `<div class="fois">${t}</div>`; };
/* les paquets qu'on essaie de faire : un cadre par paquet ; celui qui coince est en pointillés, avec une croix au-dessus */
const paquets = (S, F, a, b, k) => { const g = s('g', {class:'paq'}), o = F.o, w = o.w/b, r = b % k, n = Math.floor(b/k);
  const cadre = (i0, m, non) => { g.append(s('rect', {x:o.x + w*i0 + 1.5, y:o.y - 9, width:w*m - 3, height:o.h + 18, rx:9, class:non ? 'non' : ''}));
    if(non){ const cx = o.x + w*(i0 + m/2), cy = o.y - 30; g.append(s('path', {d:`M${cx - 10} ${cy - 10}L${cx + 10} ${cy + 10}M${cx + 10} ${cy - 10}L${cx - 10} ${cy + 10}`, class:'croix'})); } };
  for(let j = 0; j < n; j++){ const dans = Math.max(0, Math.min(k, a - j*k)); cadre(j*k, k, !r && dans > 0 && dans < k); }
  if(r) cadre(n*k, r, true); S.svg.append(g); return g; };
function simplifie(S, a0, b0){ let a = a0, b = b0, libre = true, gt = null; const pas = [], F = barre({x:20, y:105, w:300, h:80}); S.svg.classList.add('stable'); S.svg.append(s('rect', {x:20, y:58, width:300, height:140, class:'reserve'}), F.g); cadre(S, 58, 202);
  const prem = () => [2, 3, 5, 7, 11].find(k => a % k === 0 && b % k === 0);          // le plus petit « k par k » encore possible (rien : c'est fini)
  let att = null;                                   // un recollage en train de se montrer : les cadres d'abord, la soudure juste après
  const dessine = () => { att = null; if(gt){ gt.remove(); gt = null; } F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); };
  const maj = () => { dessine(); S.vif(`${fr(a, b)}${nom(a, b)}`); };
  const va = k => { a /= k; b /= k; pas.push(k); }, zero = () => { a = a0; b = b0; pas.length = 0; };
  const box = h('div', {class:'recol'}, h('small', null, 'Recoller les parts :'));
  [2, 3, 5].forEach(k => { const bt = h('button', {'aria-label':`Recoller les parts ${k} par ${k}`}, `${k} par ${k}`); box.append(bt);
    bt.onclick = () => { if(!libre) return; if(att) dessine(); if(gt){ gt.remove(); gt = null; }
      if(b % k || a % k){ const r = b % k, x = a % k; gt = paquets(S, F, a, b, k);
        return S.ask(r ? `Il reste ${plu(r, 'part')} : pas assez pour un paquet de ${k}.` : `Paquet mélangé : ${x} orange, ${k - x} marron. Impossible à recoller.`); }
      const g = gt = paquets(S, F, a, b, k); att = g; va(k); S.vif(chaine(a0, b0, pas)); S.ask(`Recollé : ${k} fois moins de parts. Encore possible ? Sinon, valide.`);
      S.wait(750).then(() => { if(att === g) dessine(); }, () => {}); }; });
  $('outils').append(box); maj();
  const A = {a:() => a, b:() => b, prem, k1:() => pas[0] || 2, chaine:() => chaine(a0, b0, pas), ok:() => !prem(),
    gagne(){ for(let k = prem(); k; k = prem()) va(k); maj(); }, rate(){ zero(); maj(); },
    hasard(){ zero(); shuffle([2, 3, 5, 2]).forEach(k => { if(Math.random() < .5 && a % k === 0 && b % k === 0) va(k); }); maj(); },
    fige(){ libre = false; box.querySelectorAll('button').forEach(x => { x.disabled = true; }); }};
  S.at = A; return A; }

/* les pièces : on paie en touchant des pièces */
function piece(x, y, c, k){ const r = (c >= 100 ? 19 : c >= 10 ? 16 : 13)*(k || 1); return s('g', {class:'piece ' + (c >= 100 ? 'p1' : c >= 10 ? 'p10' : 'p1c'), transform:`translate(${x},${y})`}, s('circle', {r}), tx(0, r*.36, c >= 100 ? (c/100) + '€' : String(c), 'ptx', r*.82)); }
function pieces(S, list, x, y, mot, larg){ const w = Math.min(58, (larg || 300)/list.length), k = Math.min(1.45, w/40), x0 = x - (list.length - 1)*w/2, G = s('g', {class:'pubq'}); G.__q = () => ({a:list.reduce((p, c) => p + c, 0), b:100, u:'€'}); S.svg.append(G);
  list.forEach((c, i) => G.append(piece(x0 + i*w, y, c, k))); if(mot) G.append(tx(x, y + 28*k + 22, mot, 'etiq', 18)); }
/* les pièces qu'il faut pour une somme (en centimes), les plus grosses d'abord */
const enPieces = (c, P) => { const l = []; (P || [200, 100, 50, 20, 10, 5, 2, 1]).forEach(v => { while(c >= v){ l.push(v); c -= v; } }); return l; };
const CC = c => String(c).padStart(2, '0');           // 5 centimes s'écrit 0,05
function monnaie(S, o){ const zone = s('g', {class:'pubq'}); S.svg.append(zone); let tasP = [], libre = true; const total = () => tasP.reduce((x, y) => x + y, 0);
  const maj = () => { zone.textContent = ''; const n = tasP.length; tasP.slice().sort((a, b) => b - a).forEach((c, i) => { const r = Math.floor(i/5), m = Math.min(5, n - r*5); zone.append(piece(170 - (m - 1)*29 + (i % 5)*58, (n > 10 ? 50 : n > 5 ? 90 : 130) + r*58, c, 1.4)); }); if(o.lire) S.vif(EURO(total())); };
  const box = h('div', {class:'bourse'});
  o.pieces.forEach(c => { const b = h('button', {class:'pb ' + (c >= 100 ? 'p1' : c >= 10 ? 'p10' : 'p1c'), 'aria-label':'Ajouter une pièce de ' + (c >= 100 ? c/100 + ' euro' : c + ' centimes')}, c >= 100 ? (c/100) + ' €' : c + ' c'); b.onclick = () => { if(libre && tasP.length < 20){ tasP.push(c); maj(); } }; box.append(b); });
  const vid = h('button', {class:'pb vider'}, 'Vider'); vid.onclick = () => { if(libre){ tasP = []; maj(); } }; box.append(vid); $('outils').append(box); maj();
  const A = {total, pose(c){ tasP = []; o.pieces.slice().sort((a, b) => b - a).forEach(pc => { while(c >= pc && tasP.length < 20){ tasP.push(pc); c -= pc; } }); maj(); }, ok:() => total() === o.but, gagne(){ A.pose(o.but); }, rate(){ A.pose(o.but + 10); }, hasard(){ A.pose(5*Math.floor(Math.random()*30)); }, fige(){ libre = false; lie.sale(); }};
  zone.__q = () => ({a:total(), b:100, u:'€', secret:!o.lire && libre}); zone.__r = (a, b) => { const c = a*100/b; if(!libre || !Number.isInteger(c) || c < 0) return false; const av = tasP.slice(); A.pose(c); if(total() !== c){ tasP = av; maj(); return false; } return true; };
  S.at = A; return A; }

/* les jetons : N objets, on fait des groupes égaux, on prend des groupes */
function dessineTas(zone, N, g, pris, clic){ zone.textContent = ''; const t = Math.floor(N/g), reste = N - t*g, cols = Math.max(1, Math.ceil(t/6)), rows = Math.max(1, Math.ceil(t/cols));
  const d = Math.min(32, (300 - (g - 1)*10)/(g*cols)), gw = cols*d, x0 = 170 - (g*gw + (g - 1)*10)/2, y0 = Math.max(34, 140 - rows*d/2);
  for(let j = 0; j < g; j++){ const gx = x0 + j*(gw + 10), G = s('g', {class:'groupe' + (pris.has(j) ? ' pris' : '')}, s('rect', {x:gx - 4, y:y0 - 4, width:gw + 8, height:rows*d + 8, rx:8, class:'boite'}));
    for(let q = 0; q < t; q++) G.append(s('circle', {cx:gx + (q % cols)*d + d/2, cy:y0 + Math.floor(q/cols)*d + d/2, r:d*.37, class:'jeton'}));
    if(clic) G.addEventListener('click', () => clic(j)); zone.append(G); }
  for(let q = 0; q < reste; q++) zone.append(s('circle', {cx:40 + q*24, cy:y0 + rows*d + 34, r:9, class:'jeton reste'}));
  if(reste) zone.append(tx(40 + reste*24 + 26, y0 + rows*d + 40, 'reste', 'etiq doux', 15)); }
const tas = (S, N, g, k) => { const z = s('g', {class:'jetons pubq'}); z.__q = () => ({a:k, b:g, tout:1, de:N}); S.svg.append(z); dessineTas(z, N, g, new Set(Array.from({length:k}, (_, i) => i))); return z; };
function jetons(S, o){ const zone = s('g', {class:'jetons'}); S.svg.append(zone); S.svg.classList.add('touche'); let g = 1, libre = true, c = null; const pris = new Set();
  const A = {nb:() => o.N % g === 0 ? pris.size*o.N/g : -1, g:() => g, k:() => pris.size, pose(G, K){ c.set(G); for(let j = 0; j < K; j++) pris.add(j); maj(); },
    ok:() => A.nb() === o.but[0]*o.N/o.but[1], gagne(){ A.pose(o.but[1], o.but[0]); }, rate(){ A.pose(o.but[1], o.but[0] > 1 ? o.but[0] - 1 : 2); }, hasard(){ const G = 1 + Math.floor(Math.random()*8); A.pose(G, Math.floor(Math.random()*(G + 1))); }, fige(){ libre = false; c.bloque(true); }};
  const maj = () => { dessineTas(zone, o.N, g, pris, j => { if(!libre) return; pris.has(j) ? pris.delete(j) : pris.add(j); maj(); }); if(o.lire) S.vif(o.lire(A.nb())); };
  c = S.compteur({min:1, max:Math.min(12, o.N), val:1, mot:'groupes', on:v => { g = v; pris.clear(); maj(); }});
  zone.classList.add('pubq'); zone.__q = () => ({a:pris.size, b:g, tout:1, de:o.N}); zone.__r = (a, b) => { if(!libre || o.N % b || b > Math.min(12, o.N) || a < 0 || a > b) return false; A.pose(b, a); return true; };
  S.at = A; return A; }

/* le carré de 100 : 1 unité, 10 colonnes (dixièmes), 100 cases (centièmes) */
function grille(o){ const g = s('g', {class:'grille pubq'}), G = {g, niv:o.niv || 0, n:o.n || 0}; g.__q = () => G.niv === 0 ? {a:0, b:1, tout:1} : o.cases ? {a:o.cases.length, b:100, tout:1} : G.niv === 1 && G.n % 10 === 0 ? {a:G.n/10, b:10, tout:1} : {a:G.n, b:100, tout:1};
  G.draw = () => { g.textContent = ''; const c = o.c, u = c/10;
    if(G.niv === 0) g.append(s('rect', {x:o.x, y:o.y, width:c, height:c, rx:6, class:'gcase'}));
    else if(G.niv === 1) for(let i = 0; i < 10; i++) g.append(s('rect', {x:o.x + i*u + 1, y:o.y, width:u - 2, height:c, rx:3, class:'gcase' + (i < G.n/10 ? ' pris' : '')}));
    else { for(let i = 0; i < 100; i++){ const col = Math.floor(i/10), row = i % 10, on = o.cases ? o.cases.includes(i) : o.quart ? (row < 5 && col < 5 ? G.n >= 25 : row < 5 ? G.n >= 50 : col < 5 ? G.n >= 75 : G.n >= 100) : i < G.n;
      g.append(s('rect', {x:o.x + col*u, y:o.y + row*u, width:u, height:u, class:'gcase' + (on ? ' pris' : '')})); }
      g.append(s('rect', {x:o.x, y:o.y, width:c, height:c, rx:2, class:'gcadre'})); }
    if(o.quart) g.append(s('line', {x1:o.x + c/2, y1:o.y - 5, x2:o.x + c/2, y2:o.y + c + 5, class:'mi'}), s('line', {x1:o.x - 5, y1:o.y + c/2, x2:o.x + c + 5, y2:o.y + c/2, class:'mi'}));
    return G; };
  G.set = (niv, n) => { G.niv = niv; if(n !== undefined) G.n = n; return G.draw(); };
  return G.draw(); }

/* une batterie */
function pile(S, pc, y, mot){ y = y || 95; const X = 50, W = 240, g = s('g', {class:'ligne'}, s('rect', {x:X, y, width:W, height:70, rx:14, class:'pilecorps'}), s('rect', {x:X + W + 2, y:y + 21, width:10, height:28, rx:3, class:'pilebout'}), s('rect', {x:X + 6, y:y + 6, width:Math.max(0, (W - 12)*pc/100), height:58, rx:8, class:'pilejus' + (pc <= 10 ? ' vide' : '')}));
  [1, 2, 3].forEach(q => g.append(s('line', {x1:X + W*q/4, y1:y + 6, x2:X + W*q/4, y2:y + 64, class:'pilequart'})));
  if(mot !== '') g.append(tx(X + W/2, y + 104, mot || pc + ' %', 'etiq', 26)); g.classList.add('pubq'); g.__q = () => ({a:pc, b:100}); S.svg.append(g); return g; }
/* une quantité (prix, minutes, grammes) coupée en parts égales, chaque part avec sa valeur */
function prix(S, N, b, a, u){ u = u || ' €'; const F = barre({x:20, y:112, w:300, h:76, n:b}); F.g.classList.add('pubq'); F.g.__q = () => ({a, b, tout:1, de:N, du:u.trim()}); S.svg.append(F.g, tx(170, 88, N + u + ', en ' + b + ' parts égales', 'etiq doux', 17));
  const lab = String(N/b).replace('.', ',') + (b > (u.length > 2 ? 4 : 6) ? '' : u); F.parts.forEach((part, i) => { prendre(part, i < a); S.svg.append(tx(part.cx, part.cy + 6, lab, 'numero', b > 6 ? 15 : 18)); }); return F; }
/* une règle graduée, avec un crayon posé dessus */
function regle(S, de, a, bout){ const X0 = 20, W = 300, n = (a - de)*10, px = v => X0 + W*(v - de)/(a - de), g = s('g', {class:'ligne'}, s('rect', {x:X0 - 8, y:150, width:W + 16, height:72, rx:6, class:'reglecorps'}));
  for(let i = 0; i <= n; i++){ const maj = i % 10 === 0, x = px(de + i/10); g.append(s('line', {x1:x, y1:150, x2:x, y2:150 + (maj ? 30 : i % 5 === 0 ? 22 : 15), class:maj ? 'tmaj' : 'tmin'})); if(maj) g.append(tx(x, 208, de + i/10, 'etiq', 18)); }
  g.append(tx(X0 + W - 6, 240, 'cm', 'etiq doux', 15), s('rect', {x:X0 - 8, y:106, width:Math.max(px(bout) - X0 - 10, 4), height:24, rx:4, class:'crayon'}), s('path', {d:`M${px(bout) - 18},106 L${px(bout)},118 L${px(bout) - 18},130Z`, class:'mine'}), s('line', {x1:px(bout), y1:118, x2:px(bout), y2:150, class:'mi'}));
  g.classList.add('pubq'); g.__q = () => ({a:Math.round(bout*10), b:10, u:'cm'}); S.svg.append(g); return {g, px}; }
/* ranger du plus petit au plus grand : on désigne le plus petit, puis le suivant */
async function ranger(S, fs){ let ok = true, reste = shuffle(fs.map((f, i) => ({h:fr(f[0], f[1]), v:'v' + i}))); S.svg.append(tx(170, 150, '?', 'etiq doux', 90));
  for(let i = 0; i < fs.length - 1 && ok; i++){ S.ask(i ? 'Et ensuite ?' : 'Du plus petit au plus grand. Le plus petit ?'); await S.choix(reste, 'v' + i); ok = S.juste; reste = reste.filter(o => o.v !== 'v' + i); }
  S.svg.textContent = ''; B3(S, fs); return ok; }

/* ═════════ CHAPITRE 3 : MÊME QUANTITÉ, AUTRE NOM ═════════ */
const SIMPL = ['8/12', '6/9', '6/8', '9/12', '10/15', '12/18'];      // des fractions à simplifier (par 2, 3 ou 5)
const pFois = (k, kb, d) => p(k, 'Multipliée par', 2, v => Math.max(2, Math.floor(12/v[kb])), d);
const manque = (S, a, b, k) => qcm(S, {q:'Quel nombre manque ?', opts:[String(a*k), String(a + b*(k - 1)), String(a)], avant:() => egal(S, a, b, b*k), apres:() => B2(S, [a, b], [a*k, b*k]),
  oui:`En bas, ${b} devient ${b*k} : ${k} fois plus. En haut aussi : ${a} devient ${a*k}.`,
  non:r => r === 'x1' ? `Tu as ajouté ${b*(k - 1)} en haut, comme en bas. Mais les parts sont ${k} fois plus petites : il en faut ${k} fois plus. ${a} devient ${a*k}.` : ''});
const C3 = [
  /* 1. Le pari de départ : la même quantité sous deux noms. */
  sc([...frP('a', 'b', 1, 2, {bmax:6, t:'Ton ami'}), pFois('k', 'b', 2)], (S, v) => { const {a, b, k} = v;
    return qcm(S, {q:`Ton ami a ${fr(a, b)} de tablette. Toi, ${fr(a*k, b*k)}. Qui a le plus ?`, opts:['Lui', 'Moi', 'Pareil'], bon:'Pareil', apres:() => B2(S, [a, b], [a*k, b*k]), oui:`${Maj(nom(a*k, b*k))}, c’est ${nom(a, b)}. La même quantité.`}); }),
  /* 2. Il recoupe lui-même. Un cadre garde la trace de sa part : elle ne bouge pas. */
  sc(frP('a', 'b', 1, 2, {bmax:3, t:'Ta part au départ'}), async (S, v) => { let a = v.a, b = v.b; const F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g, s('rect', {x:18, y:99, width:300*a/b + 3, height:92, rx:10, class:'fantome'})); cadre(S, 80, 210); $('vif').className = 'gros';
    const maj = () => { F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); S.vif(`${fr(a, b)}${nom(a, b)}`); }; maj();
    S.ask('Ta part est orange. Recoupe toutes les parts.'); await S.bouton('Recouper chaque part en 2'); a *= 2; b *= 2; maj();
    S.ask('As-tu plus de chocolat qu’avant ?'); const r = await S.choix(['Plus', 'Moins', 'Pareil'], 'Pareil');
    S.note((r === 'Pareil' ? 'Oui. ' : 'Regarde le cadre. ') + 'Plus de parts, mais plus petites. La même quantité.', r !== 'Pareil'); await S.suite();
    $('note').textContent = ''; $('ans').textContent = ''; S.ask('Encore une fois.'); await S.bouton('Recouper chaque part en 2'); a *= 2; b *= 2; maj();
    S.ask('Toujours la même quantité.', true); S.note(`${fr(v.a, v.b)} = ${fr(2*v.a, 2*v.b)} = ${fr(4*v.a, 4*v.b)} Trois noms, une seule quantité.`); await S.suite(); }),
  /* 3. Il choisit en combien de morceaux recouper : c'est le « fois combien ». */
  sc([...frP('a', 'b', 1, 2, {bmax:6}), p('k', 'Chaque part recoupée en', 2, v => Math.max(2, Math.floor(12/v.b)), 3)], async (S, v) => { const {a, b, k} = v; $('vif').className = 'gros';
    const A = recoupe(S, a, b, {but:k, max:Math.max(2, Math.floor(12/b)), lire:m => `${fr(a*m, b*m)}${nom(a*m, b*m)}`});
    await essaie(S, A, {but:`Transforme ${fr(a, b)} en ${PL(b*k)}.`, nomme:() => A.k() === 1 ? 'Recoupe chaque part avec le bouton +.' : `Ça fait des ${PL(b*A.k())}. Je veux des ${PL(b*k)}.`, indice:`${b*k} parts en tout : chaque part coupée en ${k}.`});
    S.vif(fois(a, b, k)); S.ask('La même quantité.', true); S.note(`Chaque part coupée en ${k}. Donc ${k} fois plus de parts, et ${k} fois plus de parts orange.`); await S.suite(); }),
  /* 4. Avec plusieurs parts prises : il parie avant de voir. */
  sc([...frP('a', 'b', 2, 3, {bmax:6}), p('k', 'Chaque part recoupée en', 2, v => Math.max(2, Math.floor(12/v.b)), 4)], async (S, v) => { const {a, b, k} = v, F = B1(S, a, b); cadre(S, 80, 210); $('vif').className = 'gros'; S.vif(fr(a, b));
    S.ask(`On recoupe chaque part en ${k}. Combien de parts orange ?`); const bon = String(a*k), r = await S.choix(trois(bon, String(a + k), String(a), String(b*k), String(a*k + 1)).sort((x, y) => x - y), bon);
    F.coupe(b*k); F.parts.forEach((part, i) => prendre(part, i < a*k)); grosTraits(S, F, b); S.vif(fois(a, b, k));
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `${plu(a, 'part')}, chacune coupée en ${k} : ${a*k} parts orange.`, r !== bon); await S.suite(); }),
  /* 5. Les écritures seules. Le piège connu : ajouter au lieu de multiplier (3/4 = 7/8). */
  sc(['Première égalité', ...frP('a1', 'b1', 3, 4, {bmax:6}), pFois('k1', 'b1', 2), 'Deuxième égalité', ...frP('a2', 'b2', 2, 5, {bmax:6}), pFois('k2', 'b2', 2)], async (S, v) => {
    await manque(S, v.a1, v.b1, v.k1); S.vide(); await manque(S, v.a2, v.b2, v.k2); }),
  /* 6. Dans l'autre sens : recoller, pour trouver le nom le plus simple. */
  sc(frP('a', 'b', 1, 2, {bmax:3, t:'Le nom le plus simple'}), async (S, v) => { let a = 4*v.a, b = 4*v.b, F;
    const pose = () => { F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g); cadre(S, 58, 202); $('vif').className = 'gros'; maj(); };
    const maj = () => { F.coupe(b); F.parts.forEach((part, i) => prendre(part, i < a)); S.vif(`${fr(a, b)}${nom(a, b)}`); };
    /* les paquets s'entourent, puis se soudent : on voit ce que « recoller » veut dire */
    const colle = async k => { const g = paquets(S, F, a, b, k); await S.wait(900); g.remove(); a /= k; b /= k; maj(); await S.wait(300); };
    pose(); S.ask('Dans l’autre sens. Recolle les parts 2 par 2.'); await S.bouton('Recoller 2 par 2'); await colle(2);
    S.ask('2 parts collées : 1 part plus grosse. Encore.'); await S.bouton('Recoller 2 par 2'); await colle(2);
    S.ask('Le nom le plus simple.', true); S.note(`${fr(4*v.a, 4*v.b)} = ${fr(2*v.a, 2*v.b)} = ${fr(v.a, v.b)} Moins de parts, plus grosses. La même quantité. À l’école, on dit : <b>simplifier</b>.`); await S.suite();
    /* 2 par 2 ne marche pas toujours : on le voit coincer, puis on essaie 3 par 3 */
    S.vide(); a = 6; b = 9; pose();
    S.ask(`Et ${frp(6, 9, ' ?')} Essaie 2 par 2.`); await S.bouton('Recoller 2 par 2'); const g = paquets(S, F, 6, 9, 2);
    S.ask('Ça coince : il reste 1 part toute seule. Essaie 3 par 3.'); await S.bouton('Recoller 3 par 3'); g.remove(); await colle(3);
    S.ask('3 par 3, ça tombe juste.', true); S.note(`${fr(6, 9)} = ${fr(2, 3)} 6 et 9 sont tous les deux dans la table de 3. Alors on peut recoller 3 par 3.`); await S.suite(); }),
  /* Simplifier soi-même : recoller tant que ça tombe juste. Le mot « irréductible » arrive à la fin, quand il n'y a plus rien à recoller. */
  sc([po('f1', 'Première fraction', SIMPL, '8/12'), po('f2', 'Deuxième fraction', SIMPL, '12/18')], async (S, v) => {
    for(const [i, f] of [v.f1, v.f2].entries()){ if(i) S.vide(); const [a, b] = f.split('/').map(Number), A = simplifie(S, a, b); $('vif').className = 'gros';
      await essaie(S, A, {but:i ? `Une autre. Simplifie ${frp(a, b, '.')}` : `Simplifie ${frp(a, b, '.')} Recolle tant que tu peux.`, nomme:() => `${fr(A.a(), A.b())} : on peut encore recoller.`,
        indice:() => `${A.a()} et ${A.b()} sont tous les deux dans la table de ${A.prem()}. Recolle ${A.prem()} par ${A.prem()}.`});
      S.vif(A.chaine()); S.ask('Plus rien à recoller.', true);
      S.note(i ? `Recoller ${A.k1()} par ${A.k1()}, c’est diviser par ${A.k1()} : en haut et en bas. La quantité ne change pas.` : `${fr(a, b)} = ${fr(A.a(), A.b())} Le nom le plus simple. À l’école : fraction <b>irréductible</b>.`); await S.suite(); } },
    v => { if(v.f2 === v.f1) v.f2 = SIMPL[(SIMPL.indexOf(v.f1) + 1) % SIMPL.length]; }, 'simplifier'),
  /* 7. Reconnaître une fraction cachée sous un autre nom. */
  sc([...frP('a', 'b', 1, 2, {bmax:4}), pFois('k', 'b', 3)], (S, v) => { const {a, b, k} = v, A = a*k, B = b*k;
    return qcm(S, {q:`Lequel vaut ${fr(a, b)} ?`, opts:[fr(A, B), fr(A, B - 1), fr(A - 1, B)], apres:() => { B3(S, [[A, B], [A, B - 1], [A - 1, B]]); S.svg.append(s('line', {x1:20 + 250*a/b, y1:10, x2:20 + 250*a/b, y2:290, class:'mi'})); },
      oui:(a === 1 && b === 2 ? `La moitié de ${B}, c’est ${A}. ` : `${k} fois ${a}, c’est ${A}. ${k} fois ${b}, c’est ${B}. `) + `Donc ${nom(A, B)}, c’est ${nom(a, b)}.`}); }),
  /* 8. Dans sa vie. */
  sc([po('k', 'Nombre de quarts d’heure', [2, 4], 2), p('n', 'Pizza coupée en', 4, 12, 8, {pas:2})], async (S, v) => { let H, P; const k = v.k, n = v.n;
    await qcm(S, {q:`${k} quarts d’heure, c’est…`, opts:['Une demi-heure', 'Une heure', 'Un quart d’heure'], bon:k === 2 ? 'Une demi-heure' : 'Une heure', avant:() => { H = horloge(170, 140, 116); S.svg.append(H.g); H.minute(60, true); }, garde:true,
      apres:() => { H.coupe(4); for(let i = 0; i < k; i++) H.part(i, i + 1, 4, '15'); H.minutes(4); }, oui:k === 2 ? `${fr(2, 4)} d’heure = ${fr(1, 2)} heure. 30 minutes.` : `${fr(4, 4)} d’heure = 1 heure. 60 minutes.`});
    S.vide(); await qcm(S, {q:`Pizza coupée en ${n}. Tu manges la moitié. Combien de parts ?`, opts:trois(String(n/2), '2', String(n), String(n/2 + 1)), avant:() => { P = pizza({cx:170, cy:140, r:112, n}); S.svg.append(P.g); }, garde:true, apres:() => P.parts.forEach((part, i) => prendre(part, i < n/2)), oui:`${fr(1, 2)} = ${fr(n/2, n)}. La moitié de ${n} parts : ${n/2} parts.`}); })
];
const D3 = [
  S => { const [b, k] = pick([[2, 3], [3, 2], [4, 2], [2, 5], [5, 2], [3, 3]]); return qcm(S, {q:'Quel nombre manque ?', opts:[String(k), String(1 + b*(k - 1)), '1'], avant:() => egal(S, 1, b, b*k), apres:() => B2(S, [1, b], [k, b*k])}); },
  S => { const [a, b, k] = pick([[2, 3, 2], [3, 4, 2], [2, 5, 2], [3, 5, 2], [2, 3, 3], [3, 4, 3]]); return qcm(S, {q:'Quel nombre manque ?', opts:[String(a*k), String(a + b*(k - 1)), String(a)], avant:() => egal(S, a, b, b*k), apres:() => B2(S, [a, b], [a*k, b*k])}); },
  S => { const q = pick([{t:[1, 2], o:[[4, 8], [4, 6], [2, 8]]}, {t:[1, 3], o:[[2, 6], [2, 5], [3, 6]]}, {t:[3, 4], o:[[6, 8], [6, 7], [4, 8]]}, {t:[2, 3], o:[[4, 6], [4, 5], [3, 6]]}]);
    return qcm(S, {q:`Lequel vaut ${fr(q.t[0], q.t[1])} ?`, opts:q.o.map(f => fr(f[0], f[1])), apres:() => B3(S, [q.t, q.o[0], q.o[1]])}); },
  S => { const [a, b, N] = pick([[1, 2, 6], [1, 3, 6], [1, 2, 8], [3, 4, 8], [1, 4, 8]]); return fabriqueUneFois(S, a*N/b, N, 'barre', `Coupe en ${N} parts. Prends autant que ${fr(a, b)}.`); },
  /* simplifier soi-même, en un essai : il faut aller jusqu'au bout */
  S => { const [a, b] = pick([[6, 8], [4, 12], [6, 9], [10, 15], [8, 12]]); const A = simplifie(S, a, b); $('vif').className = 'gros'; return uneFois(S, A, `Trouve le nom le plus simple de ${frp(a, b, '.')}`); }
];

/* ═════════ CHAPITRE 4 : QUI EST LE PLUS GRAND ? ═════════ */
const MPP = ['Moins', 'Pareil', 'Plus'];
const litre = (a, b) => a === 1 && b === 2 ? fr(1, 2) + ' litre' : fr(a, b) + ' de litre';
/* encadrer : trois réponses « Entre x et x + 1 ». La bonne n'est pas toujours à la même place. */
const entre = q => { const lo = Math.max(0, q - Math.floor(Math.random()*3)); return [lo, lo + 1, lo + 2].map(x => ({h:`Entre ${x} et ${x + 1}`, v:x === q ? 'b' : 'x' + x})); };
const surLigne = (S, a, b) => { const max = Math.floor(a/b) + 1; marques(S, {max, n:b, pts:[[a, '']]}); S.svg.append(fsvg(30 + 280*a/(max*b), 108, a, b, 22)); };
const C4 = [
  /* 1. Le repère de tout le monde : la moitié. */
  sc([p('b', 'Pizza coupée en', 4, 12, 8, {pas:2}), p('a', 'Parts prises', 1, v => v.b, 3)], (S, v) => { const {a, b} = v;
    return qcm(S, {q:`${fr(a, b)} de pizza : plus ou moins que la moitié ?`, opts:MPP, bon:cmpMot(2*a, b), avant:() => pizzasN(S, a, b), garde:true,
      apres:() => S.svg.append(s('line', {x1:170, y1:14, x2:170, y2:266, class:'mi'}), tx(170, 290, `la moitié : ${b/2} parts`, 'etiq', 16)), oui:moitieTxt(a, b, 'Tu as ')}); }),
  /* 2. Trois fois le même geste de pensée : « la moitié du bas, c'est combien ? » */
  sc(['Première fraction', ...frP('a1', 'b1', 5, 8, {amax:v => v.b1}), 'Deuxième fraction', ...frP('a2', 'b2', 5, 10, {amax:v => v.b2}), 'Troisième fraction', ...frP('a3', 'b3', 2, 5, {amax:v => v.b3})], (S, v) =>
    tours(S, [[v.a1, v.b1], [v.a2, v.b2], [v.a3, v.b3]], ([a, b]) => qcm(S, {q:`${fr(a, b)} : plus ou moins que la moitié ?`, opts:MPP, bon:cmpMot(2*a, b), apres:() => moitie(S, B1(S, a, b)), oui:moitieTxt(a, b)}))),
  /* 3. L'autre repère : 1 entier. */
  sc([p('b', 'Chaque pizza coupée en', 2, 8, 4), p('a1', 'Première question : parts', 1, v => 2*v.b, 3), p('a2', 'Deuxième question : parts', 1, v => 2*v.b, 4), p('a3', 'Troisième question : parts', 1, v => 2*v.b, 5)], (S, v) =>
    tours(S, [v.a1, v.a2, v.a3], a => { const b = v.b; return qcm(S, {q:`${fr(a, b)} de pizza : plus ou moins qu’une pizza entière ?`, opts:MPP, bon:cmpMot(a, b), apres:() => pizzasN(S, a, b),
      oui:a < b ? `${plu(a, 'part')} sur ${b} : il en manque ${b - a}. Moins que 1.` : a === b ? `${b} parts sur ${b} : tout. Juste 1.` : 'Le haut dépasse le bas : plus que 1.'}); })),
  /* 4. La ligne : une fraction est un endroit. D'abord avec la tablette, puis sans, puis au-delà de 1. */
  sc([p('n', 'Chaque unité de la ligne coupée en', 4, 12, 4, {pas:2}), p('a1', 'Première flèche : haut', 1, v => v.n - 1, 3), p('a3', 'Troisième flèche : haut (plus que 1)', v => v.n + 1, v => 2*v.n - 1, 5)], async (S, v) => { const n = v.n; $('vif').className = 'gros';
    let A = ligne(S, {max:1, n, barre:true, but:v.a1, lire:i => fr(i, n)});
    await essaie(S, A, {but:`Glisse la flèche jusqu’à ${fr(v.a1, n)}.`, indice:`Compte ${plu(v.a1, 'part')} depuis 0.`});
    S.note('Une fraction, c’est aussi un endroit sur la ligne.'); await S.suite();
    S.vide(); A = ligne(S, {max:1, n, but:n/2});
    await essaie(S, A, {but:`Sans la tablette. Place ${fr(1, 2)}.`, nomme:() => `Là, c’est ${fr(A.i(), n)}. Je veux ${fr(1, 2)}.`, indice:'Un demi : juste au milieu, entre 0 et 1.'});
    S.note(`Tu es sur ${frp(n/2, n, '.')} C’est aussi ${fr(1, 2)} : le milieu. Deux noms, un seul endroit sur la ligne.`); await S.suite();
    S.vide(); A = ligne(S, {max:2, n, but:v.a3});
    await essaie(S, A, {but:`Place ${fr(v.a3, n)}.`, nomme:() => `Là, c’est ${fr(A.i(), n)}. Je veux ${fr(v.a3, n)}.`, indice:`Compte ${v.a3} ${PL(n)} depuis 0. Ça dépasse 1.`});
    S.note('Plus on va à droite, plus le nombre est grand.'); await S.suite(); }),
  /* Encadrer : entre quels nombres entiers ? On cherche combien d'entiers on peut faire avec les parts. Le mot arrive à la fin. */
  sc(['Avec les pizzas', p('b', 'Chaque pizza coupée en', 2, 6, 4), p('a', 'Parts', v => v.b + 1, v => 4*v.b - 1, 11), 'Sans dessin', p('b2', 'Bas', 2, 6, 2), p('a2', 'Haut', v => v.b2 + 1, v => 6*v.b2 - 1, 9)], async (S, v) => { const {a, b, a2, b2} = v, q = Math.floor(a/b), q2 = Math.floor(a2/b2);
    await qcm(S, {q:`Tu as ${fr(a, b)} de pizza. Ça fait…`, opts:entre(q), fixe:true, apres:() => { const M = unites({forme:'pizza', U:Math.ceil(a/b), n:b}); S.svg.append(M.g); M.colorie(a); },
      oui:`${q*b} ${PL(b)} font ${plu(q, 'pizza')}. ${(q + 1)*b} en feraient ${q + 1}. ${a}, c’est entre les deux.`});
    S.vide(); await qcm(S, {q:`Sans dessin. ${frp(a2, b2, ',')} c’est…`, opts:entre(q2), fixe:true, apres:() => surLigne(S, a2, b2),
      oui:`${plu(q2, 'entier')}, c’est ${q2*b2} ${PL(b2)}. ${q2 + 1} entiers, c’est ${(q2 + 1)*b2}. ${a2} est entre les deux.`});
    $('ans').textContent = ''; S.note(`À l’école, on écrit : ${q2} &lt; ${fr(a2, b2)} &lt; ${q2 + 1}. On dit qu’on <b>encadre</b> ${fr(a2, b2)} entre deux nombres entiers.`); await S.suite(); },
    v => { if(v.a % v.b === 0) v.a += v.a + 1 < 4*v.b ? 1 : -1; if(v.a2 % v.b2 === 0) v.a2 += v.a2 + 1 < 6*v.b2 ? 1 : -1; }, 'encadrer'),
  /* 5. Quand c'est dur à voir : on met les mêmes parts partout (chapitre 3), puis on compare les hauts. */
  sc(['Première fraction', ...frP('a1', 'b1', 2, 3, {bmax:6}), 'Deuxième fraction', ...frP('a2', 'b2', 3, 4, {bmax:6})], async (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, f1 = fr(v.a1, v.b1), f2 = fr(v.a2, v.b2);
    B2(S, [v.a1, v.b1], [v.a2, v.b2]); S.ask(`${f1} ou ${f2} ? Dur à voir. Mets les mêmes parts partout.`); await S.bouton(`Tout recouper en ${PART[D] ? PL(D) : D + ' parts'}`);
    S.svg.textContent = ''; B2(S, [A1, D], [A2, D]); S.ask('Maintenant, le plus grand ?'); const bon = A1 > A2 ? 'A' : 'B', r = await S.choix([{h:fr(A1, D), v:'A'}, {h:fr(A2, D), v:'B'}], bon);
    S.note((r === bon ? 'Oui. ' : 'Regarde. ') + `Mêmes parts : ${Math.max(A1, A2)}, c’est plus que ${Math.min(A1, A2)}. Donc ${A1 > A2 ? f1 : f2} est plus grand que ${A1 > A2 ? f2 : f1}.`, r !== bon); await S.suite(); },
    v => inegales(v, 'a1', 'b1', 'a2', 'b2')),
  /* 6. Le piège : de gros nombres. */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 2), 'Deuxième fraction', ...frP('a2', 'b2', 4, 10)], (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, un = A1 > A2;
    return qcm(S, {q:'Le plus grand ?', opts:[{h:fr(v.a1, v.b1), v:un ? 'b' : 'x'}, {h:fr(v.a2, v.b2), v:un ? 'x' : 'b'}], apres:() => B2(S, [v.a1, v.b1], [v.a2, v.b2]),
      oui:`Avec les mêmes parts : ${fr(A1, D)} et ${fr(A2, D)}. ${un ? fr(v.a1, v.b1) : fr(v.a2, v.b2)} est plus grand. De gros nombres ne font pas une grosse fraction.`}); },
    v => inegales(v, 'a1', 'b1', 'a2', 'b2')),
  /* 7. Ranger (l'appli remet les trois fractions dans l'ordre toute seule). */
  sc(['Première fraction', ...frP('a1', 'b1', 1, 8), 'Deuxième fraction', ...frP('a2', 'b2', 1, 2), 'Troisième fraction', ...frP('a3', 'b3', 3, 4)], async (S, v) => {
    const fs = [[v.a1, v.b1], [v.a2, v.b2], [v.a3, v.b3]].sort((x, y) => x[0]/x[1] - y[0]/y[1]), ok = await ranger(S, fs);
    S.note((ok ? 'Oui. ' : 'Regarde. ') + `Du plus petit au plus grand : ${fs.map(f => fr(f[0], f[1])).join(', ')}.`, !ok); await S.suite(); },
    v => { const F = i => v['a' + i]/v['b' + i];                        // trois fractions différentes : on fait tourner le haut de celle qui fait doublon
      [2, 3].forEach(i => { for(let t = 0; t < 40 && [1, 2, 3].some(j => j < i && Math.abs(F(j) - F(i)) < 1e-9); t++){ const bb = v['b' + i]; v['a' + i] = v['a' + i] % (bb - 1) + 1; if(t % 11 === 10) v['b' + i] = bb < 12 ? bb + 1 : bb - 1; }
        v['a' + i] = Math.min(v['a' + i], v['b' + i] - 1); }); }),
  /* 8. Dans sa vie. */
  sc(['La recette demande', ...frP('a1', 'b1', 3, 4, {bmax:6}), 'Tu as', ...frP('a2', 'b2', 1, 2, {bmax:6})], (S, v) => { const D = ppcm(v.b1, v.b2), A1 = v.a1*D/v.b1, A2 = v.a2*D/v.b2, assez = A2 >= A1;
    return qcm(S, {q:`Recette : ${litre(v.a1, v.b1)} de lait. Tu as ${litre(v.a2, v.b2)}. Assez ?`, opts:['Oui', 'Non'], bon:assez ? 'Oui' : 'Non', apres:() => { S.svg.dataset.u = 'L'; B2(S, [v.a1, v.b1], [v.a2, v.b2]); },
      oui:`Avec les mêmes parts : il faut ${fr(A1, D)}, tu as ${fr(A2, D)}. ` + (assez ? 'C’est assez.' : `Il manque ${fr(A1 - A2, D)} de litre.`)}); })
];
const D4 = [
  S => { const [a, b, bon] = pick([[3, 8, 'Moins'], [5, 8, 'Plus'], [4, 8, 'Pareil'], [2, 6, 'Moins'], [4, 6, 'Plus'], [3, 10, 'Moins'], [7, 10, 'Plus'], [6, 12, 'Pareil']]);
    return qcm(S, {q:`${fr(a, b)} : plus ou moins que la moitié ?`, opts:MPP, bon, apres:() => moitie(S, B1(S, a, b))}); },
  S => { const [a, b, bon] = pick([[5, 6, 'Moins'], [6, 6, 'Pareil'], [7, 6, 'Plus'], [9, 8, 'Plus'], [7, 8, 'Moins'], [3, 3, 'Pareil']]);
    return qcm(S, {q:`${fr(a, b)} : plus ou moins que 1 ?`, opts:MPP, bon, apres:() => pizzasN(S, a, b)}); },
  S => { const [n, but, max, t] = pick([[4, 3, 1, fr(3, 4)], [8, 4, 1, fr(1, 2)], [6, 2, 1, fr(1, 3)], [4, 5, 2, fr(5, 4)], [10, 5, 1, fr(1, 2)]]); return uneFois(S, ligne(S, {max, n, but}), `Place ${t}.`); },
  S => { const [g, pt] = pick([[[2, 3], [5, 12]], [[1, 2], [3, 8]], [[3, 4], [5, 8]], [[1, 2], [4, 10]]]); return qcm(S, {q:'Le plus grand ?', opts:[{h:fr(g[0], g[1]), v:'b'}, {h:fr(pt[0], pt[1]), v:'x'}], apres:() => B2(S, g, pt)}); },
  S => { const [a, b] = pick([[7, 2], [5, 3], [9, 4], [11, 5], [7, 3], [5, 2]]); return qcm(S, {q:`${frp(a, b, ',')} c’est…`, opts:entre(Math.floor(a/b)), fixe:true, apres:() => surLigne(S, a, b)}); },
  S => ranger(S, pick([[[1, 8], [1, 2], [3, 4]], [[1, 6], [1, 3], [5, 6]], [[1, 4], [1, 2], [7, 8]], [[1, 10], [1, 2], [9, 10]]]))
];


/* ═════════ CHAPITRE 5 : LA VIRGULE ARRIVE ═════════ */
const pDix = (k, t, min, max, d) => p(k, t, min, max, d, {aff:x => dec(x), gros:10});        // un nombre à virgule, compté en dixièmes
const entieres = n => plu(n, 'unité') + ' entière' + (n > 1 ? 's' : '');
const C5 = [
  /* 1. Entre deux nombres entiers, il y a quelque chose. */
  sc([p('u', 'Centimètres entiers', 1, 12, 7), p('d', 'Dixièmes en plus', 1, 9, 4)], (S, v) => { const {u, d} = v, bout = u + d/10;
    return qcm(S, {q:'Le crayon mesure…', opts:[u + ' cm', (u + 1) + ' cm', 'Entre les deux'], bon:'Entre les deux', avant:() => { regle(S, u - 1, u + 2, bout); }, garde:true,
      apres:() => { S.svg.textContent = ''; const Z = regle(S, u, u + 1, bout); S.svg.append(tx(170, 60, `Zoom entre ${u} et ${u + 1}`, 'etiq doux', 17)); for(let i = 1; i < 10; i++) S.svg.append(tx(Z.px(u + i/10), 196, i, i <= d ? 'etiq fh' : 'etiq doux', 15)); },
      oui:`Entre ${u} et ${u + 1}, il y a 10 petites parts : des dixièmes. Le crayon fait ${u} cm et ${plu(d, 'dixième')}.`}); }),
  /* 2. Il coupe l'unité en 10, prend des dixièmes. L'écriture à virgule arrive après. */
  sc([p('k1', 'D’abord : parts à prendre', 1, 9, 3), p('k2', 'Ensuite : dixièmes à prendre', 1, 9, 7)], async (S, v) => { const {k1, k2} = v, F = barre({x:20, y:105, w:300, h:80}); S.svg.append(F.g);
    S.ask('Voici 1 unité. Coupe-la en 10 parts égales.'); await S.bouton('Couper en 10'); F.coupe(10);
    S.ask(`Prends ${plu(k1, 'part')}.`); await touchePour(S, [F], k1);
    S.ask(plu(k1, 'dixième') + '.', true); S.note(`${plu(k1, 'dixième')} : ${fr(k1, 10)}. On l’écrit aussi <b>0,${k1}</b>.` + places(`0,${dx(k1)}`, [['0 unité entière'], [plu(k1, 'dixième'), 'lh']])); await S.suite();
    S.vide(); const A = S.atelier({fixe:true, n:10}); S.cible = {n:10, k:k2};
    await essaie(S, A, {but:`Prends 0,${k2}.`, nomme:() => `Là, tu as ${plu(A.k(), 'dixième')} : ${dec(A.k())}. Je veux 0,${k2}.`, indice:`0,${k2} : ${plu(k2, 'dixième')}. Prends ${plu(k2, 'part')}.`});
    S.note(`0,${k2} = ${fr(k2, 10)}. Le chiffre après la virgule compte les dixièmes.`); await S.suite(); }),
  /* 3. Lire. Pièges : 4,0 (inversé) et 0,6 (les parts non prises). */
  sc([p('k', 'Parts orange (sur 10)', 1, 9, 4)], (S, v) => { const k = v.k; let F;
    return qcm(S, {q:'Quel nombre est orange ?', opts:trois(dec(k), k + ',0', dec(10 - k), dec(k < 9 ? k + 1 : k - 1)), avant:() => { F = B1(S, k, 10); }, garde:true, apres:() => numerote(S, F), oui:`${plu(k, 'part')} sur 10 : ${plu(k, 'dixième')}. 0,${k}`}); }),
  /* 4. Plus que 1 : sur la ligne, avec les tablettes, puis sans. */
  sc([pDix('x1', 'Première flèche', 11, 19, 13), pDix('x2', 'Deuxième flèche', 1, 29, 25)], async (S, v) => { const {x1, x2} = v, U = Math.floor(x2/10), D = x2 % 10; $('vif').className = 'gros';
    let A = ligne(S, {max:2, n:10, barre:true, but:x1, lire:i => dec(i)});
    await essaie(S, A, {but:`Glisse la flèche jusqu’à ${dec(x1)}.`, indice:`1 unité entière, puis ${plu(x1 - 10, 'dixième')} de plus.`});
    S.note(`1 unité entière et ${plu(x1 - 10, 'dixième')}.` + places(`1,${dx(x1 - 10)}`, [['1 unité entière'], [plu(x1 - 10, 'dixième'), 'lh']])); await S.suite();
    S.vide(); A = ligne(S, {max:3, n:10, but:x2});
    await essaie(S, A, {but:`Sans aide. Place ${dec(x2)}.`, nomme:() => `Là, c’est ${dec(A.i())}. Je veux ${dec(x2)}.`, indice:`${plu(U, 'unité')}, puis ${plu(D, 'dixième')}` + (D === 5 ? ` : au milieu entre ${U} et ${U + 1}.` : '.')});
    S.note('Avant la virgule : les unités entières. Après : les dixièmes.'); await S.suite(); }),
  /* 5. 0,5 = la moitié. Piège : « un cinquième ». */
  sc([po('d', 'Le nombre', [5, 2, 1], 5, x => '0,' + x)], (S, v) => { const d = v.d, bon = {5:'La moitié', 2:'Un cinquième', 1:'Un dixième'}[d];
    return qcm(S, {q:`0,${d} pizza, c’est…`, opts:trois(bon, d === 5 ? 'Un cinquième' : 'La moitié', plu(d, 'pizza')), apres:() => { const F = B1(S, d, 10); if(d === 5) moitie(S, F); if(d === 2) grosTraits(S, F, 5); },
      oui:d === 5 ? `0,5 = ${fr(5, 10)} = ${fr(1, 2)}. La moitié.` : d === 2 ? `0,2 = ${fr(2, 10)} = ${fr(1, 5)}. Un cinquième.` : `0,1 = ${fr(1, 10)}. Un dixième.`}); }),
  /* 6. Comparer : d'abord les unités. Piège : 0,9 et 1,2 (« 9 est plus grand que 2 »). */
  sc(['Première question', pDix('x1', 'Premier nombre', 1, 39, 9), pDix('x2', 'Deuxième nombre', 1, 39, 12), 'Deuxième question', pDix('x3', 'Premier nombre', 1, 39, 21), pDix('x4', 'Deuxième nombre', 1, 39, 18)], async (S, v) => {
    const q = (a, b, phrase) => { const g = Math.max(a, b), pt = Math.min(a, b), Ug = Math.floor(g/10), Up = Math.floor(pt/10);
      return qcm(S, {q:phrase, opts:[{h:dec(a), v:a > b ? 'b' : 'x'}, {h:dec(b), v:b > a ? 'b' : 'x'}], fixe:true, apres:() => marques(S, {max:Math.max(1, Math.ceil(g/10)), n:10, pts:[[pt, dec(pt)], [g, dec(g)]]}),
        oui:Ug > Up ? `${dec(g)} : ${entieres(Ug)}. ${dec(pt)} : ${entieres(Up)}. On regarde d’abord les unités entières` + (pt % 10 > g % 10 ? `, même si ${pt % 10} est plus grand que ${g % 10}.` : '.')
          : `Autant d’unités entières. Alors on regarde les dixièmes : ${g % 10}, c’est plus que ${pt % 10}.`}); };
    await q(v.x1, v.x2, 'Le plus grand ?'); S.vide(); await q(v.x3, v.x4, 'Et là ? Le plus grand :'); },
    v => { differents(v, 'x1', 'x2', 39); differents(v, 'x3', 'x4', 39); }),
  /* 7. Situer entre deux entiers. */
  sc([pDix('x', 'Le nombre', 1, 39, 25)], (S, v) => { const x = v.x, U = Math.floor(x/10), D = x % 10;
    return qcm(S, {q:`${dec(x)} est…`, opts:trois(`Entre ${U} et ${U + 1}`, `Entre ${D} et ${D + 1}`, `Après ${x}`, `Entre ${x} et ${x + 1}`), apres:() => marques(S, {max:U + 1, n:10, pts:[[x, dec(x)]]}), oui:`${entieres(U)} et ${plu(D, 'dixième')} : entre ${U} et ${U + 1}.`}); },
    v => { if(v.x % 10 === 0) v.x++; }),
  /* 8. Dans sa vie. */
  sc(['La bouteille', p('L', 'Litres entiers', 1, 2, 1), 'La règle', p('u', 'Centimètres entiers', 1, 12, 7), p('d', 'Millimètres en plus', 1, 9, 4)], async (S, v) => { const {L, u, d} = v, lit = plu(L, 'litre');
    await qcm(S, {q:`Une bouteille de ${L},5 L, c’est…`, opts:[lit + ' et demi', L + '5 litres', lit + ' et 5 verres'],
      apres:() => { const ys = L === 1 ? [45, 165] : [22, 114, 206]; ys.forEach((y, i) => { const X = barre({x:20, y, w:250, h:L === 1 ? 60 : 58, n:10}); X.g.dataset.q = 'L'; S.svg.dataset.u = 'L'; S.svg.append(X.g, tx(303, y + 37, i < L ? '1 L' : '0,5 L', 'etiq', 19)); X.parts.forEach((part, j) => prendre(part, i < L || j < 5)); }); },
      oui:`${lit} entier${L > 1 ? 's' : ''}, et 5 dixièmes de litre. 5 dixièmes : la moitié.`});
    S.vide(); await qcm(S, {q:`Sur ta règle, ${u},${d} cm, c’est…`, opts:trois(`${u} cm et ${d} mm`, `${u}${d} cm`, `${d} cm et ${u} mm`, `${u + 1} cm et ${d} mm`), avant:() => { regle(S, u - 1, u + 2, u + d/10); }, garde:true, oui:'1 millimètre, c’est 1 dixième de centimètre.'}); })
];
const D5 = [
  S => { const k = pick([2, 3, 4, 6, 7, 8]); return qcm(S, {q:'Quel nombre est orange ?', opts:[dec(k), k + ',0', dec(10 - k)], avant:() => B1(S, k, 10), garde:true}); },
  S => { const k = pick([2, 3, 4, 6, 7, 8, 9]); return qcm(S, {q:`${fr(k, 10)}, c’est aussi…`, opts:[dec(k), k + ',10', k + ',0'], apres:() => B1(S, k, 10)}); },
  S => { const but = pick([4, 7, 12, 15, 18]); return uneFois(S, ligne(S, {max:2, n:10, but}), `Place ${dec(but)}.`); },
  S => { const [g, pt] = pick([['1,2', '0,9'], ['2,1', '1,8'], ['1,1', '0,7'], ['3,2', '2,9']]), v = x => Math.round(parseFloat(x.replace(',', '.'))*10);
    return qcm(S, {q:'Le plus grand ?', opts:[{h:g, v:'b'}, {h:pt, v:'x'}], apres:() => marques(S, {max:4, n:10, pts:[[v(pt), pt], [v(g), g]]})}); },
  S => { const q = pick([{q:'0,5 gâteau, c’est…', o:['La moitié', 'Un cinquième', '5 gâteaux']}, {q:'1,5 L, c’est…', o:['1 litre et demi', '15 litres', '1 litre et 5 verres']}, {q:'2,5 est…', o:['Entre 2 et 3', 'Entre 5 et 6', 'Entre 25 et 26']}]); return qcm(S, {q:q.q, opts:q.o}); }
];

/* ═════════ CHAPITRE 6 : LES CENTIMES ═════════ */
const BOURSE = [50, 20, 10, 5, 1];
const pCent = (k, t, d) => p(k, t, 11, 99, d, {aff:x => '0,' + CC(x) + ' €', gros:10});       // un prix en centimes
const enMots = c => { const l = enPieces(c, BOURSE), n = {}; l.forEach(x => n[x] = (n[x] || 0) + 1); return Object.keys(n).sort((a, b) => b - a).map(x => plu(n[x], 'pièce') + ' de ' + x).join(', '); };
const pasPareil = (v, kd, kc) => { if(10*v[kd] === v[kc]) v[kc] += v[kc] < 95 ? 5 : -5; };      // 0,3 et 0,30 seraient égaux : on décale
const QUARTS = {25:{f:[1, 4], faux:[[1, 25], [2, 5]], oui:`4 fois 25 centimes, ça fait 1 euro. 0,25 = ${fr(1, 4)}`}, 50:{f:[1, 2], faux:[[1, 50], [5, 1]], oui:`2 fois 50 centimes, ça fait 1 euro. 0,50 = ${fr(1, 2)}`}, 75:{f:[3, 4], faux:[[7, 5], [1, 75]], oui:`3 fois 25 centimes : 3 quarts. 0,75 = ${fr(3, 4)}`}};
const C6 = [
  /* 1. Le pari : 0,5 € ou 0,25 € ? (le piège « 25 est plus grand que 5 ») */
  sc([p('d', 'Premier prix : dixièmes', 1, 9, 5, {aff:x => '0,' + x + ' €'}), pCent('c', 'Deuxième prix', 25)], (S, v) => { const {d, c} = v, un = 10*d > c;
    return qcm(S, {q:'Tu préfères…', opts:[{h:`0,${d} €`, v:un ? 'b' : 'x'}, {h:`0,${CC(c)} €`, v:un ? 'x' : 'b'}], fixe:true,
      apres:() => { pieces(S, enPieces(10*d), 170, 60, `0,${d} € : ${10*d} centimes`); pieces(S, enPieces(c), 170, 190, `0,${CC(c)} € : ${c} centimes`); }, oui:`0,${d} €, c’est ${10*d} centimes. 0,${CC(c)} €, c’est ${c} centimes.`}); },
    v => pasPareil(v, 'd', 'c')),
  /* 2. L'euro coupé en 10, puis en 100 : la case = le centime = le centième. */
  sc([p('k', 'Cases orange à la fin', 1, 99, 1, {gros:10})], async (S, v) => { const k = v.k, D = Math.floor(k/10), C = k % 10, G = grille({x:70, y:36, c:200}); S.svg.append(G.g, tx(170, 268, '1 euro', 'etiq', 19)); $('vif').className = 'gros';
    S.ask('Voici 1 euro. Coupe-le en 10.'); await S.bouton('Couper en 10'); G.set(1, 10); S.vif(`${fr(1, 10)} = 0,1 €`);
    S.ask('1 colonne : 10 centimes. Recoupe chaque colonne en 10.'); await S.bouton('Recouper en 10'); G.set(2, k); S.vif(`${fr(k, 100)} = 0,${CC(k)} €`);
    S.ask('100 petites cases.', true); S.note('1 case : 1 centième d’euro. C’est 1 centime.' + (k > 1 ? ` Ici, ${k} cases : ${k} centimes.` : '') + places(`0,${dx(D)}${cx(C)}`, [['0 euro'], [plu(D, 'dixième'), 'lh'], [plu(C, 'centième'), 'lc']])); await S.suite(); }),
  /* 3. Il paie avec des pièces : l'écriture à virgule suit ses pièces. */
  sc([p('b1', 'Premier prix (centimes)', 10, 90, 30, {pas:10, aff:x => EURO(x)}), p('b2', 'Deuxième prix (centimes)', 11, 99, 25, {gros:10, aff:x => EURO(x)})], async (S, v) => { const {b1, b2} = v, D = Math.floor(b2/10), C = b2 % 10; $('vif').className = 'gros';
    let A = monnaie(S, {pieces:BOURSE, but:b1, lire:true});
    await essaie(S, A, {but:`Paie ${EURO(b1)} avec les pièces.`, nomme:() => `Tu as mis ${EURO(A.total())}. Je veux ${EURO(b1)}.`, indice:`${EURO(b1)} : ${b1} centimes. Par exemple ${enMots(b1)}.`});
    S.note(`${b1} centimes : ${plu(b1/10, 'dixième')} d’euro. ${dec(b1, 100)} = ${dec(b1/10)}`); await S.suite();
    S.vide(); $('vif').className = 'gros'; A = monnaie(S, {pieces:BOURSE, but:b2, lire:true});
    await essaie(S, A, {but:`Paie ${EURO(b2)}.`, nomme:() => `Tu as mis ${EURO(A.total())}. Je veux ${EURO(b2)}.`, indice:`${b2} centimes : ${enMots(b2)}.`});
    S.note(`${plu(D, 'dixième')} et ${plu(C, 'centième')}.` + places(`0,${dx(D)}${cx(C)}`, [['0 euro'], [`${plu(D, 'dixième')} : ${10*D} centimes`, 'lh'], [`${plu(C, 'centième')} : ${plu(C, 'centime')}`, 'lc']])); await S.suite(); }),
  /* 4. LE piège des nombres à virgule : le plus long n'est pas le plus grand. */
  sc([p('d', 'Premier prix : dixièmes', 1, 9, 3, {aff:x => '0,' + x + ' €'}), pCent('c', 'Deuxième prix', 25)], (S, v) => { const {d, c} = v, un = 10*d > c;
    return qcm(S, {q:'Le plus d’argent ?', opts:[{h:`0,${d} €`, v:un ? 'b' : 'x'}, {h:`0,${CC(c)} €`, v:un ? 'x' : 'b'}], fixe:true,
      apres:() => S.svg.append(grille({x:22, y:46, c:140, niv:2, n:10*d}).g, grille({x:178, y:46, c:140, niv:2, n:c}).g, tx(92, 218, `0,${d} = 0,${d}0`, 'etiq', 19), tx(248, 218, `0,${CC(c)}`, 'etiq', 19), tx(92, 244, 10*d + ' centimes', 'etiq doux', 15), tx(248, 244, c + ' centimes', 'etiq doux', 15)),
      oui:`0,${d} €, c’est ${10*d} centimes. ` + (un ? 'Le nombre le plus long n’est pas le plus grand.' : `0,${CC(c)} €, c’est ${c} centimes : c’est plus.`)}); },
    v => pasPareil(v, 'd', 'c')),
  /* 5. La place du chiffre. Puis : un zéro à la fin ne change rien. */
  sc([p('k', 'Le chiffre', 1, 9, 5)], async (S, v) => { const k = v.k;
    await qcm(S, {q:`0,${k} € et 0,0${k} € :`, opts:['Pareil', `0,${k} est plus`, `0,0${k} est plus`], bon:`0,${k} est plus`, apres:() => { pieces(S, enPieces(10*k), 90, 120, `0,${k} €`, 140); pieces(S, enPieces(k), 250, 120, `0,0${k} €`, 140); },
      oui:`0,${k} : ${plu(k, 'dixième')}, ${10*k} centimes. 0,0${k} : ${plu(k, 'centième')}, ${plu(k, 'centime')}. La place du chiffre change tout.`});
    S.vide(); await qcm(S, {q:`0,${k} et 0,${k}0 :`, opts:['Pareil', `0,${k} est plus`, `0,${k}0 est plus`], bon:'Pareil', apres:() => S.svg.append(grille({x:22, y:46, c:140, niv:1, n:10*k}).g, grille({x:178, y:46, c:140, niv:2, n:10*k}).g, tx(92, 218, `0,${k}`, 'etiq', 19), tx(248, 218, `0,${k}0`, 'etiq', 19)),
      oui:`${plu(k, 'dixième')} = ${10*k} centièmes. Un zéro à la fin ne change rien.`}); }),
  /* 6. Lire un prix chiffre par chiffre. */
  sc([p('e', 'Euros', 1, 5, 2), p('d', 'Dixièmes', 1, 9, 4), p('c', 'Centièmes', 1, 9, 7)], (S, v) => { const {e, d, c} = v;
    return qcm(S, {q:`Dans ${e},${d}${c} €, le ${d} vaut…`, opts:[10*d + ' centimes', plu(d, 'centime'), plu(d, 'euro')],
      apres:() => { pieces(S, Array(e).fill(100), 170, 40, plu(e, 'euro')); pieces(S, Array(d).fill(10), 170, 138, `${plu(d, 'dixième')} : ${10*d} centimes`); pieces(S, Array(c).fill(1), 170, 232, `${plu(c, 'centième')} : ${plu(c, 'centime')}`); },
      oui:`${plu(e, 'euro')}, puis ${plu(d, 'dixième')}, puis ${plu(c, 'centième')}.`}); },
    v => { if(v.d === v.e) v.d = v.d % 9 + 1; while(v.c === v.d || v.c === v.e) v.c = v.c % 9 + 1; }),
  /* 7. Le pont avec les fractions du début. */
  sc([po('c1', 'Premier prix', [25, 50, 75], 25, x => '0,' + x + ' €'), po('c2', 'Deuxième prix', [25, 50, 75], 75, x => '0,' + x + ' €')], async (S, v) => {
    const q = (c, phrase) => { const Q = QUARTS[c]; return qcm(S, {q:phrase, opts:[Q.f, ...Q.faux].map(f => fr(f[0], f[1])), apres:() => S.svg.append(grille({x:70, y:32, c:200, niv:2, n:c, quart:true}).g, tx(170, 268, c + ' cases sur 100', 'etiq', 18)), oui:Q.oui}); };
    await q(v.c1, `0,${v.c1} €, c’est quelle part d’un euro ?`); S.vide(); await q(v.c2, `Et 0,${v.c2} € ?`); }),
  /* 8. Dans sa vie : comparer deux prix. */
  sc([p('e', 'Euros (les deux prix)', 1, 5, 1), p('d', 'Premier prix : dixièmes', 1, 9, 5), p('c', 'Deuxième prix : centimes', 11, 99, 45, {gros:10})], (S, v) => { const {e, d, c} = v, un = 10*d < c, p1 = `${e},${d} €`, p2 = `${e},${CC(c)} €`;
    return qcm(S, {q:'Le moins cher ?', opts:[{h:p1, v:un ? 'b' : 'x'}, {h:p2, v:un ? 'x' : 'b'}], fixe:true, apres:() => { pieces(S, enPieces(100*e + 10*d), 170, 60, `${p1} = ${e},${d}0 €`); pieces(S, enPieces(100*e + c), 170, 190, p2); },
      oui:`${p1}, c’est ${e},${d}0 €. ${un ? p1 : p2} est moins cher.`}); },
    v => pasPareil(v, 'd', 'c'))
];
const D6 = [
  S => { const [g, pt] = pick([['0,4', '0,35'], ['0,7', '0,65'], ['1,2', '1,15'], ['0,5', '0,45'], ['2,3', '2,25']]); return qcm(S, {q:'Le plus grand ?', opts:[{h:g, v:'b'}, {h:pt, v:'x'}], apres:() => S.svg.append(tx(170, 120, g + ' = ' + g + '0', 'etiq', 34), tx(170, 190, pt, 'etiq', 34))}); },
  S => { const l = pick([[50, 20, 5], [20, 10, 2], [100, 20, 5], [50, 10, 5]]), t = l.reduce((x, y) => x + y, 0), bon = EURO(t);
    return qcm(S, {q:'Combien ?', opts:[bon, (t/10).toFixed(1).replace('.', ',') + ' €', (t/1000).toFixed(3).replace('.', ',') + ' €'], avant:() => pieces(S, l, 170, 130), garde:true}); },
  S => { const k = pick([3, 4, 6, 7, 8]); return qcm(S, {q:`0,${k} est égal à…`, opts:[`0,${k}0`, `0,0${k}`, `${k},0`]}); },
  S => { const but = pick([45, 35, 60, 15, 75]); return uneFois(S, monnaie(S, {pieces:BOURSE, but}), `Paie ${EURO(but)}.`); },
  S => { const q = pick([{q:'0,75, c’est…', o:[fr(3, 4), fr(7, 5), fr(1, 75)]}, {q:'0,25, c’est…', o:[fr(1, 4), fr(2, 5), fr(1, 25)]}, {q:'0,5, c’est…', o:[fr(1, 2), fr(1, 5), fr(5, 1)]}, {q:'Dans 3,58 €, le 5 vaut…', o:['50 centimes', '5 centimes', '5 euros']}]); return qcm(S, {q:q.q, opts:q.o}); }
];


/* ═════════ CHAPITRE 7 : LES MILLIÈMES ═════════
   Le fil : la balance de cuisine. 1 kilo = 1000 grammes, donc 1 gramme = 1 millième de kilo.
   Les poids sont écrits en grammes, l'écran de la balance est en kilos : c'est lui qui fait le lien. */
const POIDS = [100, 50, 10, 5, 1];
const mx = x => `<span class="lm">${x}</span>`;                                        // chiffre des millièmes (vert)
const kgc = g => String(g/1000).replace('.', ',');                                     // 300 g → « 0,3 »
const kg3 = g => (g/1000).toFixed(3).replace('.', ',');                                // 300 g → « 0,300 »
const chif = g => { const t = String(g % 1000).padStart(3, '0'); return [Math.floor(g/1000), +t[0], +t[1], +t[2]]; };
const kgCoul = g => { const [u, d, c, m] = chif(g); return `${u},${dx(d)}${cx(c)}${mx(m)}`; };
const gram = x => String(x).replace('.', ',').replace(/^(\d+)(\d{3})$/, '$1 $2') + ' g';
const enPoidsMots = g => { const n = {}; enPieces(g, POIDS).forEach(x => { n[x] = (n[x] || 0) + 1; }); return Object.keys(n).sort((a, b) => b - a).map((x, i) => n[x] + (i ? ' de ' : ' poids de ') + x + ' g').join(', '); };
/* un poids : posé sur (x, y), plus gros s'il est plus lourd */
function poidsG(x, y, g, k){ k = k || 1; const w = (g >= 100 ? 56 : g >= 50 ? 50 : g >= 10 ? 44 : g >= 5 ? 38 : 32)*k, hh = (g >= 100 ? 40 : g >= 50 ? 36 : g >= 10 ? 32 : g >= 5 ? 28 : 24)*k, z = Math.max(11.5, w*.28);
  const G = s('g', {class:'poids ' + (g >= 100 ? 'q100' : g >= 10 ? 'q10' : 'q1'), transform:`translate(${x},${y})`}, s('rect', {x:-w*.17, y:-hh - 6*k, width:w*.34, height:9*k, rx:3}), s('rect', {x:-w/2, y:-hh, width:w, height:hh, rx:6}));
  if(k >= .75) G.append(tx(0, -hh/2 + z*.36, g + ' g', 'ptx', z)); return G; }
/* une rangée de poids, avec sa phrase dessous */
function rangP(S, list, x, y, mot){ const w = Math.min(60, 300/list.length), k = Math.min(1, w/58), x0 = x - (list.length - 1)*w/2; list.forEach((g, i) => S.svg.append(poidsG(x0 + i*w, y, g, k))); if(mot) S.svg.append(tx(x, y + 24, mot, 'etiq', 17)); }
/* 1 kilo en longueur, rempli jusqu'à g grammes : pour voir d'un coup d'œil lequel est le plus lourd */
function jauge(S, g, y, mot){ const X = 30, W = 280, G = s('g', {class:'ligne'}, s('rect', {x:X, y, width:W, height:44, rx:8, class:'pilecorps'}), s('rect', {x:X + 3, y:y + 3, width:Math.max(0, (W - 6)*Math.min(1, g/1000)), height:38, rx:6, class:'jus'}));
  for(let i = 1; i < 10; i++) G.append(s('line', {x1:X + W*i/10, y1:y + 4, x2:X + W*i/10, y2:y + 40, class:'pilequart'}));
  G.append(tx(X + 4, y + 62, '0', 'etiq doux', 14), tx(X + W - 14, y + 62, '1 kg', 'etiq doux', 14), tx(170, y - 10, mot, 'etiq', 19)); G.classList.add('pubq'); G.__q = () => ({a:g, b:1000, u:'kg'}); S.svg.append(G); return G; }
/* la balance : on pose des poids (en grammes), l'écran affiche en kilos. Sans o.lire, l'écran reste caché jusqu'à la fin. */
function balance(S, o){ const zone = s('g', {class:'pubq'}), ecran = tx(170, 276, '', 'ecranB', 26); let tasP = [], libre = true, vu = !!o.lire; const total = () => tasP.reduce((x, y) => x + y, 0); zone.__q = () => ({a:total(), b:1000, u:'kg', secret:!vu});
  S.svg.append(s('g', {class:'balance'}, s('rect', {x:22, y:226, width:296, height:9, rx:4, class:'plat'}), s('path', {d:'M58,235 L282,235 L298,293 L42,293Z', class:'socle'}), s('rect', {x:92, y:246, width:156, height:40, rx:8, class:'cadran'})), zone, ecran);
  const ts = (t, c) => { const e = s('tspan', {class:c}); e.textContent = t; return e; };
  const maj = () => { zone.textContent = ''; const n = tasP.length;
    tasP.slice().sort((a, b) => b - a).forEach((g, i) => { const r = Math.floor(i/5), m = Math.min(5, n - r*5); zone.append(poidsG(170 + (i % 5 - (m - 1)/2)*60, 224 - r*50, g)); });
    ecran.textContent = ''; if(vu){ const [u, d, c, m] = chif(total()); ecran.append(u + ',', ts(d, 'fh'), ts(c, 'fc'), ts(m, 'fm'), ' kg'); } else ecran.textContent = '? kg'; };
  const box = h('div', {class:'bourse'});
  o.poids.forEach(g => { const b = h('button', {class:'pb pds ' + (g >= 100 ? 'q100' : g >= 10 ? 'q10' : 'q1'), 'aria-label':'Ajouter un poids de ' + plu(g, 'gramme')}, g + ' g'); b.onclick = () => { if(libre && tasP.length < 20){ tasP.push(g); maj(); } }; box.append(b); });
  const vid = h('button', {class:'pb vider'}, 'Vider'); vid.onclick = () => { if(libre){ tasP = []; maj(); } }; box.append(vid); $('outils').append(box); maj();
  const A = {total, pose(g){ tasP = enPieces(Math.max(0, g), POIDS).slice(0, 20); maj(); }, ok:() => total() === o.but, gagne(){ A.pose(o.but); }, rate(){ A.pose(o.but < 100 ? o.but*10 : o.but + 10); }, hasard(){ A.pose(5*Math.floor(Math.random()*80)); }, fige(){ libre = false; vu = true; maj(); }};
  zone.__r = (a, b) => { const g = a*1000/b; if(!libre || !Number.isInteger(g) || g < 0 || g > 2000) return false; A.pose(g); return total() === g; };
  S.at = A; return A; }
const pGr = (k, t, d, x) => p(k, t, 101, 999, d, Object.assign({gros:100, aff:y => kg3(y) + ' kg'}, x || {}));      // un poids en grammes, affiché en kilos
const lignesKg = g => { const [, D, C, M] = chif(g); return [['0 kilo'], [`${plu(D, 'dixième')} : ${100*D} g`, 'lh'], [`${plu(C, 'centième')} : ${10*C} g`, 'lc'], [`${plu(M, 'millième')} : ${M} g`, 'lm']]; };
const CM = [
  /* 1. Le pari : 0,5 kg ou 0,125 kg ? (le piège « 125 est plus grand que 5 ») */
  sc([p('d', 'Premier paquet : dixièmes', 1, 9, 5, {aff:x => '0,' + x + ' kg'}), pGr('m', 'Deuxième paquet', 125)], (S, v) => { const {d, m} = v, un = 100*d > m;
    return qcm(S, {q:'Deux paquets de bonbons. Le plus lourd ?', opts:[{h:`0,${d} kg`, v:un ? 'b' : 'x'}, {h:`${kg3(m)} kg`, v:un ? 'x' : 'b'}], fixe:true,
      apres:() => { jauge(S, 100*d, 52, `0,${d} kg : ${100*d} grammes`); jauge(S, m, 178, `${kg3(m)} kg : ${m} grammes`); },
      oui:`1 kilo, c’est 1000 grammes. 0,${d} kg : ${100*d} grammes. ${kg3(m)} kg : ${m} grammes.`}); },
    v => { if(v.m % 10 === 0) v.m++; }),
  /* 2. Le geste : couper en 10, zoomer, recouper en 10, zoomer, recouper en 10. 10 fois 10 fois 10 : 1000. Le mot « millième » arrive à la fin. */
  async S => { const bar = (y, n) => { const F = barre({x:20, y, w:300, h:44, n}); S.svg.append(F.g); return F; };
    const zoom = (y0, y1, mot) => S.svg.append(s('path', {d:`M21,${y0} L50,${y0} L320,${y1} L20,${y1}Z`, class:'zoomc'}), tx(128, y1 - 8, mot, 'etiq', 14));
    let F = bar(26, 1); S.svg.append(tx(170, 18, '1 kilo', 'etiq', 15)); $('vif').className = 'gros';
    S.ask('Voici 1 kilo. Coupe-le en 10.'); await S.bouton('Couper en 10'); F.coupe(10); prendre(F.parts[0]); S.vif('1 part : 100 grammes');
    S.ask('Zoom sur une part. Recoupe-la en 10.'); await S.bouton('Zoomer et couper en 10'); zoom(70, 110, 'zoom sur 100 g'); F = bar(110, 10); prendre(F.parts[0]); S.vif('1 part : 10 grammes');
    S.ask('Encore un zoom. Recoupe en 10.'); await S.bouton('Zoomer et couper en 10'); zoom(154, 194, 'zoom sur 10 g'); F = bar(194, 10); prendre(F.parts[0]); S.vif('1 part : 1 gramme');
    S.svg.append(tx(170, 264, '10 fois 10 fois 10 : 1000 parts', 'etiq doux', 16));
    S.ask('1 kilo coupé en 1000.', true); S.note('1 part sur 1000 : 1 gramme. C’est un <b>millième</b> de kilo.' + places(`0,${dx(0)}${cx(0)}${mx(1)}`, [['0 kilo'], ['0 dixième', 'lh'], ['0 centième', 'lc'], ['1 millième : 1 gramme', 'lm']])); await S.suite(); },
  /* 3. Il pèse : les poids sont en grammes, l'écran en kilos. D'abord des dixièmes, puis des centièmes. */
  sc([p('b1', 'Premier poids', 100, 900, 300, {pas:100, aff:x => kgc(x) + ' kg'}), p('b2', 'Deuxième poids', 110, 990, 250, {pas:10, gros:100, aff:x => kgc(x) + ' kg'})], async (S, v) => { const {b1, b2} = v, [, D, C] = chif(b2);
    let A = balance(S, {poids:POIDS, but:b1, lire:true});
    await essaie(S, A, {but:`Pèse ${kgc(b1)} kg de farine. Pose des poids.`, nomme:() => `La balance affiche ${kg3(A.total())} kg. Je veux ${kgc(b1)} kg.`, indice:`${kgc(b1)} kg : ${plu(b1/100, 'dixième')} de kilo. 1 dixième de kilo : 100 grammes.`});
    S.note(`${b1} grammes. ${kgc(b1)} kg = ${kg3(b1)} kg. La balance écrit toujours 3 chiffres.`); await S.suite();
    S.vide(); A = balance(S, {poids:POIDS, but:b2, lire:true});
    await essaie(S, A, {but:`Pèse ${kgc(b2)} kg de sucre.`, nomme:() => `La balance affiche ${kg3(A.total())} kg. Je veux ${kgc(b2)} kg.`, indice:`${kgc(b2)} kg : ${b2} grammes. Par exemple ${enPoidsMots(b2)}.`});
    S.note(`${b2} grammes.` + places(kgCoul(b2), [['0 kilo'], [`${plu(D, 'dixième')} : ${100*D} g`, 'lh'], [`${plu(C, 'centième')} : ${10*C} g`, 'lc'], ['0 millième', 'lm']])); await S.suite(); },
    v => { if(v.b2 % 100 === 0) v.b2 += 50; }),
  /* 4. Le troisième chiffre : les grammes tout seuls. L'écriture suit ses poids. */
  sc([pGr('g', 'Le poids', 125)], async (S, v) => { const g = v.g, A = balance(S, {poids:POIDS, but:g, lire:true});
    await essaie(S, A, {but:`Pèse ${kg3(g)} kg de beurre.`, nomme:() => `La balance affiche ${kg3(A.total())} kg. Je veux ${kg3(g)} kg.`, indice:`${kg3(g)} kg : ${g} grammes. Par exemple ${enPoidsMots(g)}.`});
    S.note('Le troisième chiffre compte les grammes : les millièmes de kilo.' + places(kgCoul(g), lignesKg(g))); await S.suite(); },
    v => { if(v.g % 10 === 0) v.g++; }),
  /* 5. Lire chiffre par chiffre. Puis le prix de l'essence : le seul prix de tous les jours à 3 chiffres. */
  sc([p('d', 'Dixièmes', 1, 9, 1), p('c', 'Centièmes', 1, 9, 2), p('m', 'Millièmes', 1, 9, 5)], async (S, v) => { const {d, c, m} = v, g = 100*d + 10*c + m;
    await qcm(S, {q:`Dans ${kg3(g)} kg, le ${c} vaut…`, opts:[gram(10*c), gram(c), gram(100*c)],
      apres:() => { rangP(S, Array(d).fill(100), 170, 62, `${plu(d, 'dixième')} : ${100*d} g`); rangP(S, Array(c).fill(10), 170, 156, `${plu(c, 'centième')} : ${10*c} g`); rangP(S, Array(m).fill(1), 170, 250, `${plu(m, 'millième')} : ${m} g`); },
      oui:`${plu(d, 'dixième')}, puis ${plu(c, 'centième')}, puis ${plu(m, 'millième')}.`});
    S.vide(); await qcm(S, {ico:'⛽', q:'L’essence : 1,859 € le litre. Le 9, c’est…', opts:['9 millièmes d’euro', '9 centimes', '9 dixièmes d’euro'],
      oui:'Plus petit qu’un centime. Mais sur 40 litres, ça fait 36 centimes.' + places(`1,${dx(8)}${cx(5)}${mx(9)}`, [['1 euro'], ['8 dixièmes', 'lh'], ['5 centièmes', 'lc'], ['9 millièmes', 'lm']])}); },
    v => { if(v.d === v.c) v.c = v.c % 9 + 1; while(v.m === v.c || v.m === v.d) v.m = v.m % 9 + 1; }),
  /* 6. Les zéros : à la fin, ils ne changent rien. Juste après la virgule, ils changent tout. */
  sc([p('k', 'Le chiffre', 1, 9, 5)], async (S, v) => { const k = v.k;
    await qcm(S, {q:`0,${k} kg et 0,${k}00 kg :`, opts:['Pareil', `0,${k} est plus lourd`, `0,${k}00 est plus lourd`], bon:'Pareil', apres:() => { jauge(S, 100*k, 52, `0,${k} kg`); jauge(S, 100*k, 178, `0,${k}00 kg`); },
      oui:`${plu(k, 'dixième')}, c’est ${100*k} millièmes. ${100*k} grammes des deux côtés. Les zéros à la fin ne changent rien.`});
    S.vide(); await qcm(S, {q:`0,0${k}0 kg, c’est…`, opts:[gram(10*k), gram(100*k), gram(k)], apres:() => { jauge(S, 10*k, 52, `0,0${k}0 kg`); rangP(S, enPieces(10*k, POIDS), 170, 222, gram(10*k)); },
      oui:`0 dixième. ${plu(k, 'centième')} : ${k} fois 10 grammes. Un zéro juste après la virgule, lui, change tout.`}); }),
  /* 7. Comparer : on met 3 chiffres partout. Dans les deux sens, pour que « le plus court gagne » ne marche pas non plus. */
  sc(['Première question', p('c1', 'Premier poids : centièmes', 11, 99, 35, {aff:x => '0,' + x + ' kg'}), pGr('m2', 'Deuxième poids', 125), 'Deuxième question', p('d3', 'Premier poids : dixièmes', 1, 9, 4, {aff:x => '0,' + x + ' kg'}), pGr('m4', 'Deuxième poids', 405)], async (S, v) => {
    const q = (g1, t1, g2, phrase) => { const un = g1 > g2, t2 = kg3(g2);
      return qcm(S, {q:phrase, opts:[{h:t1 + ' kg', v:un ? 'b' : 'x'}, {h:t2 + ' kg', v:un ? 'x' : 'b'}], fixe:true, apres:() => { jauge(S, g1, 52, `${t1} = ${kg3(g1)}`); jauge(S, g2, 178, t2); },
        oui:`Mets 3 chiffres partout : ${kg3(g1)} et ${t2}. ${g1} grammes contre ${g2}.` + (un ? ' Le plus long n’est pas le plus lourd.' : '')}); };
    await q(10*v.c1, '0,' + v.c1, v.m2, 'Le plus lourd ?'); S.vide(); await q(100*v.d3, '0,' + v.d3, v.m4, 'Et là ? Le plus lourd :'); },
    v => { if(v.c1 % 10 === 0) v.c1++; ['m2', 'm4'].forEach(k => { if(v[k] % 10 === 0) v[k]++; }); }),
  /* 8. Intercaler : entre deux nombres à virgule, il y en a toujours un autre. Il suffit de zoomer. */
  sc([p('c', 'Premier poids : centièmes', 11, 98, 12, {aff:x => '0,' + x + ' kg'}), p('k', 'Millièmes en plus', 1, 9, 5)], async (S, v) => { const {c, k} = v, lo = '0,' + c, hi = '0,' + (c + 1);
    await qcm(S, {q:`Entre ${lo} kg et ${hi} kg, y a-t-il un autre poids ?`, opts:['Oui', 'Non'], bon:'Oui',
      apres:() => { S.svg.append(tx(170, 70, `Zoom entre ${lo} et ${hi}`, 'etiq doux', 17)); marques(S, {max:1, n:10, etiq:i => (i ? hi : lo) + '0', pts:[[5, lo + '5']]}); },
      oui:`${lo} kg : ${10*c} grammes. ${hi} kg : ${10*c + 10} grammes. Entre les deux : ${10*c + 5} grammes, par exemple.`});
    S.vide(); $('vif').className = 'gros'; const lit = i => i === 10 ? hi + '0' : lo + i, A = ligne(S, {max:1, n:10, but:k, etiq:i => i === 0 ? lo : i === 10 ? hi : '', lire:lit});
    await essaie(S, A, {but:`Zoom entre ${lo} et ${hi}. Place ${lo}${k}.`, nomme:() => `Là, c’est ${lit(A.i())}. Je veux ${lo}${k}.`, indice:`${lo}${k} : ${plu(k, 'millième')} après ${lo}0.`});
    S.note('Entre deux nombres à virgule, on peut toujours en glisser un autre. Il suffit de zoomer.'); await S.suite(); }),
  /* 9. Dans sa vie : la recette (le zéro après la virgule, à produire), la canette, le trajet. */
  sc([p('g', 'Beurre', 15, 95, 75, {pas:5, aff:x => kg3(x) + ' kg'})], async (S, v) => { const g = v.g, A = balance(S, {poids:POIDS, but:g, lire:true});
    await essaie(S, A, {but:`Recette : ${kg3(g)} kg de beurre. Pèse-le.`, nomme:() => `La balance affiche ${kg3(A.total())} kg. Je veux ${kg3(g)} kg.`, indice:`${kg3(g)} kg : 0 dixième. Donc moins de 100 grammes. C’est ${g} grammes.`});
    S.note(`${kg3(g)} kg : ${g} grammes. Pas ${10*g}.`); await S.suite();
    S.vide(); await qcm(S, {ico:'🥫', q:'Une canette : 0,33 L. C’est…', opts:['330 mL', '33 mL', '3 300 mL'], oui:'1 litre, c’est 1000 millilitres. 1 mL : 1 millième de litre. 0,33 = 0,330 : 330 mL.'});
    S.vide(); await qcm(S, {ico:'🚶', q:'Le collège est à 1,5 km. C’est…', opts:['1 500 m', '150 m', '15 000 m'], oui:'1 km, c’est 1000 mètres. 1 mètre : 1 millième de kilomètre. 1,5 = 1,500 : 1 500 m.'}); })
];
const pad3 = x => (x + '00').slice(0, 5);             // « 0,4 » → « 0,400 »
const DM = [
  S => { const [g, pt] = pick([['0,4', '0,125'], ['0,35', '0,275'], ['0,6', '0,512'], ['0,325', '0,3'], ['0,405', '0,4'], ['0,71', '0,7']]), aff = x => x === pad3(x) ? x : x + ' = ' + pad3(x);
    return qcm(S, {q:'Le plus lourd ?', opts:[{h:g + ' kg', v:'b'}, {h:pt + ' kg', v:'x'}], apres:() => S.svg.append(tx(170, 120, aff(g), 'etiq', 32), tx(170, 190, aff(pt), 'etiq', 32))}); },
  S => { const but = pick([125, 250, 75, 310, 45, 205]); return uneFois(S, balance(S, {poids:POIDS, but}), `Pèse ${kgc(but)} kg.`); },
  S => { const [g, t] = pick([[250, '0,25'], [500, '0,5'], [75, '0,075'], [1500, '1,5'], [20, '0,02']]); return qcm(S, {q:`${t} kg, c’est…`, opts:[gram(g), gram(g*10), gram(g/10)]}); },
  /* les zéros, dans les deux sens : la bonne réponse n'est jamais « le plus gros nombre » */
  S => { const k = pick([3, 4, 6, 7, 8]); return Math.random() < .5 ? qcm(S, {q:`0,${k}00 est égal à…`, opts:[`0,${k}`, `0,0${k}`, `0,00${k}`]}) : qcm(S, {q:`0,0${k}0 kg, c’est…`, opts:[gram(10*k), gram(100*k), gram(k)]}); },
  S => { const q = pick([{q:'Dans 1,859 €, le 9, c’est…', o:['9 millièmes d’euro', '9 centimes', '9 dixièmes d’euro']}, {q:'0,33 L, c’est…', o:['330 mL', '33 mL', '3 300 mL']}, {q:'Entre 0,12 et 0,13, il y a…', o:['0,125', '0,135', 'Rien du tout']}, {q:'2,5 km, c’est…', o:['2 500 m', '250 m', '25 000 m']}]); return qcm(S, {q:q.q, opts:q.o}); }
];


/* ═════════ LES POURCENTAGES (chapitre 8 depuis l'ajout des millièmes) ═════════ */
const PC = x => x + ' %';
const PRIX = [20, 40, 60, 80, 120, 200];
const PMOT = {50:'la moitié', 25:'un quart', 75:'trois quarts', 10:'un dixième', 20:'un cinquième'};
const FV = {'1/4':[1, 4, 25], '1/2':[1, 2, 50], '3/4':[3, 4, 75], '1/10':[1, 10, 10], '1/5':[1, 5, 20]};
const C7 = [
  /* 1. Ce qu'il lit tous les jours sur son téléphone. */
  sc([po('pc', 'Batterie', [50, 10, 90], 50, PC)], (S, v) => { const pc = v.pc;
    return qcm(S, {q:`Batterie à ${pc} %. Elle est…`, opts:['À moitié pleine', 'Presque vide', 'Presque pleine'], bon:{50:'À moitié pleine', 10:'Presque vide', 90:'Presque pleine'}[pc], avant:() => pile(S, pc), garde:true,
      oui:'« Pour cent » veut dire « sur 100 ». ' + {50:'50 sur 100 : la moitié.', 10:'10 sur 100 : presque rien.', 90:'90 sur 100 : presque tout.'}[pc]}); }),
  /* 2. Il charge la batterie lui-même. Quatre écritures pour la même quantité. */
  sc([po('t', 'Charge à atteindre', [25, 50, 75], 25, PC)], async (S, v) => { const t = v.t, f = QUARTS[t].f; $('vif').className = 'gros';
    const A = ligne(S, {max:1, n:20, pile:true, but:t/5, etiq:i => i % 5 === 0 ? i*5 + ' %' : '', lire:i => i*5 + ' %'});
    await essaie(S, A, {but:`Charge la batterie à ${t === 50 ? 'la moitié' : t === 25 ? 'un quart' : 'trois quarts'}.`, indice:{25:'Un quart : la moitié de la moitié.', 50:'La moitié : juste au milieu.', 75:'Trois quarts : la moitié, plus encore un quart.'}[t]});
    S.ask(`${Maj(PMOT[t])} : ${t} %.`, true); S.note(`${t} % = ${fr(t, 100)} = 0,${t} = ${fr(f[0], f[1])} Quatre écritures, une seule quantité.`); await S.suite(); }),
  sc([po('pc', 'Le pourcentage', [25, 50, 75], 75, PC)], (S, v) => { const pc = v.pc, Q = QUARTS[pc];
    return qcm(S, {q:`${pc} %, c’est…`, opts:[Q.f, ...Q.faux].map(f => fr(f[0], f[1])), apres:() => pile(S, pc),
      oui:{25:`Un quart de 100, c’est 25. 25 % = ${fr(1, 4)} = 0,25`, 50:`La moitié de 100, c’est 50. 50 % = ${fr(1, 2)} = 0,5`, 75:`3 fois 25 %. 75 % = ${fr(3, 4)} = 0,75`}[pc]}); }),
  sc([p('pc', 'Le pourcentage', 10, 90, 10, {pas:10, aff:PC})], (S, v) => { const pc = v.pc, k = pc/10;
    return qcm(S, {q:`${pc} %, c’est…`, opts:[fr(k, 10), fr(k, 100), pc + ' entiers'], apres:() => S.svg.append(grille({x:70, y:32, c:200, niv:2, n:pc}).g, tx(170, 268, pc + ' cases sur 100', 'etiq', 18)),
      oui:`${pc} cases sur 100 : ${plu(k, 'colonne')} sur 10. ${pc} % = ${fr(k, 10)} = 0,${k}`}); }),
  sc([po('o', 'Objet', ['pizza', 'tablette'], 'pizza')], (S, v) => { const o = v.o;
    return qcm(S, {q:`100 % d’une ${o}, c’est…`, opts:[`Toute la ${o}`, `100 ${o}s`, 'La moitié'], apres:() => o === 'pizza' ? pizzasN(S, 4, 4) : B1(S, 4, 4), oui:'100 sur 100 : tout. 100 % = 1'}); }),
  /* 6. Les soldes : un pourcentage d'un prix, c'est une part de ce prix. */
  sc([po('N', 'Prix du jean', PRIX, 40, x => x + ' €')], (S, v) => { const N = v.N, e = x => x + ' €';
    return tours(S, [[50, 2, N/4], [25, 4, N/4 + 5], [10, 10, 3*N/4]], ([pc, b, faux]) =>
      qcm(S, {q:`Soldes : −${pc} % sur un jean à ${N} €. Tu économises…`, opts:trois(e(N/b), e(pc), e(faux), e(N)), apres:() => prix(S, N, b, 1),
        oui:`${pc} % : ${PMOT[pc]}. ` + (b === 2 ? `La moitié de ${N} €, c’est ${N/2} €.` : `${N} € coupés en ${b} : ${N/b} €.`)})); }),
  /* 7. Comparer une fraction et un pourcentage. */
  sc([p('pc', 'Le pourcentage', 5, 95, 20, {pas:5, aff:PC}), po('f', 'La fraction', Object.keys(FV), '1/4')], (S, v) => { const pc = v.pc, [a, b, fv] = FV[v.f], un = pc > fv;
    return qcm(S, {q:'La plus grosse réduction ?', opts:[{h:pc + ' %', v:un ? 'b' : 'x'}, {h:fr(a, b), v:un ? 'x' : 'b'}], fixe:true, apres:() => { pile(S, pc, 18, pc + ' %'); pile(S, fv, 158, `${PMOT[fv]} : ${fv} %`); },
      oui:`${fr(a, b)}, c’est ${fv} %. C’est ${un ? 'moins' : 'plus'} que ${pc} %.`}); },
    v => { if(v.pc === FV[v.f][2]) v.pc += v.pc < 95 ? 5 : -5; }),
  /* 8. Le pont avec la virgule, puis sa vie. */
  sc([p('k', 'Le nombre à virgule', 1, 9, 5, {aff:x => '0,' + x}), p('bat', 'La batterie', 1, 9, 5, {aff:PC})], async (S, v) => { const {k, bat} = v;
    await qcm(S, {q:`0,${k}, c’est…`, opts:[`${k}0 %`, `${k} %`, `0,${k} %`], apres:() => S.svg.append(grille({x:70, y:32, c:200, niv:2, n:10*k}).g, tx(170, 268, 10*k + ' cases sur 100', 'etiq', 18)), oui:`0,${k} = 0,${k}0 : ${10*k} centièmes. C’est ${10*k} %.`});
    S.vide(); await qcm(S, {q:`Batterie à ${bat} %. Tu fais quoi ?`, opts:['Je la branche vite', 'Tout va bien', 'Elle est à moitié'], avant:() => pile(S, bat), garde:true, oui:`${bat} sur 100 : presque rien.`}); })
];
const D7 = [
  S => { const q = pick([[25, [fr(1, 4), fr(1, 25), fr(2, 5)]], [50, [fr(1, 2), fr(1, 50), fr(5, 1)]], [75, [fr(3, 4), fr(7, 5), fr(1, 75)]], [10, [fr(1, 10), fr(1, 100), fr(10, 1)]]]); return qcm(S, {q:`${q[0]} %, c’est…`, opts:q[1], apres:() => pile(S, q[0])}); },
  S => { const k = pick([3, 4, 6, 7]); return qcm(S, {q:`0,${k}, c’est…`, opts:[`${k}0 %`, `${k} %`, `0,${k} %`], apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, n:k*10}).g)}); },
  S => { const pc = pick([25, 50, 75]); return uneFois(S, ligne(S, {max:1, n:4, pile:true, but:pc/25, etiq:i => i === 0 ? '0 %' : i === 4 ? '100 %' : ''}), `Charge la batterie à ${pc} %.`); },
  S => { const [pc, N] = pick([[50, 60], [25, 80], [10, 50], [50, 30], [25, 20], [10, 70]]), bon = N*pc/100, e = x => String(x).replace('.', ',') + ' €';
    return qcm(S, {q:`Soldes : −${pc} % sur ${N} €. Tu économises…`, opts:[e(bon), e(pc), e(pc === 50 ? N/4 : N - bon)], apres:() => prix(S, N, 100/pc, 1)}); },
  S => { const [g, gv, pt, pv] = pick([[fr(1, 2), 50, '40 %', 40], ['30 %', 30, fr(1, 4), 25], ['0,7', 70, '65 %', 65], [fr(3, 4), 75, '70 %', 70]]); return qcm(S, {q:'Le plus grand ?', opts:[{h:g, v:'b'}, {h:pt, v:'x'}], apres:() => { pile(S, gv, 18, gv + ' %'); pile(S, pv, 158, pv + ' %'); }}); }
];

/* ═════════ CHAPITRE 8 : UNE PART DE QUELQUE CHOSE ═════════ */
const partMot = b => b === 2 ? 'la moitié' : nom(1, b);
const pTotal = (t, d, kb) => p('N', t, v => 2*v[kb || 'b'], v => Math.min(60, 12*v[kb || 'b']), d, {pas:v => v[kb || 'b']});      // un total qui se partage juste
const C8 = [
  /* 1. Le pari. */
  sc([p('b', 'Partagé en', 2, 6, 4), pTotal('Somme (en €)', 20)], (S, v) => { const {b, N} = v, e = x => x + ' €';
    return qcm(S, {q:`Tu as ${N} €. Tu en donnes ${partMot(b)}. Combien ?`, opts:trois(e(N/b), e(b), e(N - b), e(N), e(N/b + 1)), avant:() => tas(S, N, 1, 0), apres:() => tas(S, N, b, 1), oui:`${N} € partagés en ${b} parts égales : ${N/b} € par part.`}); }),
  /* 2. Il fait les groupes lui-même, puis il en prend. Le bas = combien de groupes. Le haut = combien on en prend. */
  sc([p('b', 'Bas : nombre de groupes', 2, 6, 3), pTotal('Nombre de bonbons', 12), p('a', 'Deuxième question : haut', 2, v => v.b, 2)], async (S, v) => { const {b, N, a} = v, mot = n => n < 0 ? 'pas égal' : plu(n, 'bonbon'); $('vif').className = 'gros';
    let A = jetons(S, {N, but:[1, b], lire:mot});
    const nomme = (x, y) => () => A.nb() < 0 ? 'Il y a un reste. Les groupes doivent être égaux.' : A.k() === 0 ? 'Touche un groupe pour le prendre.' : `Là, tu prends ${fr(A.k(), A.g())}. Je veux ${fr(x, y)}.`;
    await essaie(S, A, {but:`${N} bonbons. Prends-en ${fr(1, b)}.`, nomme:nomme(1, b), indice:`En bas, ${b} : fais ${b} groupes égaux. Prends 1 groupe.`});
    S.note(`${fr(1, b)} de ${N} : on partage ${N} en ${b}. Ça fait ${N/b}.`); await S.suite();
    S.vide(); $('vif').className = 'gros'; A = jetons(S, {N, but:[a, b], lire:mot});
    await essaie(S, A, {but:`Maintenant, prends ${fr(a, b)} des ${N} bonbons.`, nomme:nomme(a, b), indice:`${b} groupes égaux. Prends ${a} groupes.`});
    S.note(`${N} partagés en ${b} : ${N/b}. Tu prends ${a} groupes : ${a*N/b}. On partage par le bas, puis on prend le haut.`); await S.suite(); }),
  sc([...frP('a', 'b', 3, 4, {bmax:6}), pTotal('Somme (en €)', 20)], (S, v) => { const {a, b, N} = v, e = x => x + ' €';
    return qcm(S, {q:`${fr(a, b)} de ${N} € :`, opts:trois(e(a*N/b), e(N/b), e(a*b), e(N), e(N - a)), avant:() => tas(S, N, 1, 0), apres:() => tas(S, N, b, a), oui:`${N} partagés en ${b} : ${N/b}. Tu prends ${plu(a, 'part')} : ${a} fois ${N/b}, ça fait ${a*N/b}.`}); }),
  sc([po('N', 'Durée du film', [60, 120, 180, 240], 120, x => x + ' min'), ...frP('a', 'b', 1, 3, {bmax:6})], (S, v) => { const {N, a, b} = v, bon = a*N/b;
    return qcm(S, {q:`Un film dure ${N} minutes. Tu en as vu ${fr(a, b)}. Minutes vues :`, opts:trois(String(bon), String(N/2), String(N/4), String(N/b), String(N/3)), apres:() => prix(S, N, b, a, ' min'),
      oui:`${N} minutes partagées en ${b} : ${N/b} minutes.` + (a > 1 ? ` Tu prends ${a} parts : ${bon} minutes.` : '')}); }),
  sc([p('G', 'Farine de la recette (g)', 100, 600, 200, {pas:100}), po('P', 'Recette prévue pour', [4, 6, 8], 4, x => x + ' personnes')], (S, v) => { const {G, P} = v;
    return qcm(S, {q:`Recette pour ${P} : ${G} g de farine. Vous êtes ${P/2}. Il faut…`, opts:[G/2 + ' g', 2*G + ' g', (G - 2) + ' g'], apres:() => prix(S, G, 2, 1, ' g'), oui:`${P/2} personnes : la moitié de ${P}. La moitié de ${G} g : ${G/2} g.`}); }),
  /* 6. Le piège des soldes : confondre la réduction et le prix à payer. */
  sc([po('N', 'Prix des baskets', PRIX, 60, x => x + ' €'), po('pc', 'Réduction', [25, 50, 10], 25, x => '−' + x + ' %')], (S, v) => { const {N, pc} = v, b = 100/pc, r = N/b, e = x => x + ' €';
    return qcm(S, {q:`Baskets à ${N} €, −${pc} %. Tu paies…`, opts:trois(e(N - r), ...[r, N - pc, N, N + r].filter(x => x > 0).map(e)), apres:() => prix(S, N, b, b - 1),
      oui:`${pc} % : ${PMOT[pc]}. On enlève 1 part : ${r} €. Tu paies ${b > 2 ? 'les ' + (b - 1) + ' autres' : 'l’autre'} : ${N - r} €.`}); }),
  /* 7. Une fraction, c'est aussi un partage : 3 pour 4. */
  sc([p('n', 'Nombre de pizzas', 1, 3, 3), p('m', 'Nombre d’amis', 2, 6, 4)], (S, v) => { const {n, m} = v; let P;
    return qcm(S, {q:`${plu(n, 'pizza')} pour ${m} amis. Chacun reçoit…`, opts:[fr(n, m), fr(m, n), n > 1 ? fr(1, m) : fr(1, m + 1)].map(x => x + ' de pizza'),
      avant:() => { P = Array.from({length:n}, (_, u) => pizza({cx:170 + (u - (n - 1)/2)*108, cy:90, r:50})); P.forEach(X => S.svg.append(X.g)); amisRang(S, m, 170, 225, 300, 60); }, garde:true,
      apres:() => P.forEach(X => { X.coupe(m); prendre(X.parts[0]); X.sors(X.parts[0]); }), oui:`Chaque pizza coupée en ${m}. Chacun prend 1 ${PART[m]} par pizza : ${nom(n, m)}.`}); },
    v => differents(v, 'n', 'm', 6)),
  sc([p('N', 'L’addition (en €)', 10, 90, 30, {pas:10})], (S, v) => { const N = v.N;
    return qcm(S, {q:`Pourboire de 10 % sur ${N} €.`, opts:trois(N/10 + ' €', '10 €', `0,${N/10} €`, N + ' €'), apres:() => prix(S, N, 10, 1), oui:`10 % : un dixième. ${N} € partagés en 10 : ${N/10} €.`}); })
];
const D8 = [
  S => { const [b, N] = pick([[4, 12], [3, 15], [5, 20], [2, 18], [4, 40]]); return qcm(S, {q:`${fr(1, b)} de ${N} € :`, opts:[N/b + ' €', b + ' €', (N - b) + ' €'], apres:() => tas(S, N, b, 1)}); },
  S => { const [a, b, N] = pick([[3, 4, 12], [2, 3, 15], [3, 5, 20], [3, 4, 20], [2, 3, 12]]); return qcm(S, {q:`${fr(a, b)} de ${N} € :`, opts:[a*N/b + ' €', N/b + ' €', a*N + ' €'], apres:() => tas(S, N, b, a)}); },
  S => { const [N, a, b] = pick([[12, 3, 4], [15, 2, 3], [10, 2, 5], [16, 3, 4], [18, 2, 3]]); return uneFois(S, jetons(S, {N, but:[a, b]}), `${N} jetons. Prends-en ${fr(a, b)}.`); },
  S => { const [N, pc] = pick([[40, 25], [20, 10], [80, 25], [50, 10], [60, 25]]), r = N*pc/100; return qcm(S, {q:`${N} €, −${pc} %. Tu paies…`, opts:[(N - r) + ' €', r + ' €', (N - pc) + ' €'], apres:() => prix(S, N, 100/pc, 100/pc - 1)}); },
  S => { const [n, m] = pick([[3, 4], [2, 3], [2, 5], [1, 4], [3, 5]]); return qcm(S, {q:`${n} pizza${n > 1 ? 's' : ''} pour ${m} amis. Chacun reçoit…`, opts:[fr(n, m), fr(m, n), n > 1 ? fr(1, m) : fr(1, m - 1)].map(x => x + ' de pizza'), dit:`${n} partagé en ${m} : ${nom(n, m)}.`}); }
];

/* ═════════ LE BILAN : DANS LA VRAIE VIE (aucune aide, aucun dessin, tous les chapitres mélangés) ═════════ */
const VIE = [
  {ico:'🍕', q:'Pizza coupée en 8. Tu en manges la moitié. Combien de parts ?', opts:['4', '2', '8'], dit:'La moitié de 8 parts : 4 parts.'},
  {ico:'🛒', q:'Le moins cher ?', opts:['1,45 €', '1,5 €'], dit:'1,5 €, c’est 1,50 €. 1,45 € est moins cher.'},
  {ico:'🔋', q:'Batterie à 25 %. Il reste…', opts:['Un quart', 'La moitié', 'Presque tout'], dit:'25 sur 100 : un quart.'},
  {ico:'👕', q:'Un pull à 30 €, −50 %. Tu paies…', opts:['15 €', '20 €', '50 €'], dit:'50 % : la moitié. La moitié de 30 € : 15 €.'},
  {ico:'🍝', q:'Recette pour 4 : 300 g de pâtes. Pour 2 personnes :', opts:['150 g', '600 g', '298 g'], dit:'2 personnes : la moitié de 4. La moitié de 300 g : 150 g.'},
  {ico:'⏰', q:'Trois quarts d’heure, c’est…', opts:['45 min', '34 min', '75 min'], dit:'3 fois 15 minutes : 45 minutes.'},
  {ico:'🧃', q:'1,5 L de jus, c’est…', opts:['1 litre et demi', '15 litres', '1 litre et 5 verres'], dit:'1 litre, et 5 dixièmes de litre : la moitié.'},
  {ico:'📖', q:`Tu as lu ${fr(3, 4)} d’un livre de 200 pages. Pages lues :`, opts:['150', '50', '75'], dit:'200 partagés en 4 : 50. Tu prends 3 parts : 150.'},
  {ico:'⚖️', q:'Le plus lourd ?', opts:['0,3 kg', '0,25 kg'], dit:'0,3, c’est 0,30. C’est plus que 0,25.'},
  {ico:'🍫', q:`Ton ami a ${fr(2, 4)} de tablette. Toi, ${fr(1, 2)}.`, opts:['Pareil', 'Lui a plus', 'Moi j’ai plus'], dit:'2 quarts, c’est un demi.'},
  {ico:'🥪', q:'Un sandwich à 4 €, −25 %. Tu économises…', opts:['1 €', '25 centimes', '2 €'], dit:'25 % : un quart. Un quart de 4 € : 1 €.'},
  {ico:'🌡️', q:'Température : 37,5°. C’est…', opts:['Entre 37 et 38', 'Entre 375 et 376', 'Entre 3 et 4'], dit:'37 entiers et 5 dixièmes : entre 37 et 38.'},
  {ico:'🍕', q:'2 pizzas pour 4 amis. Chacun reçoit…', opts:[fr(1, 2) + ' pizza', '2 pizzas', fr(1, 4) + ' de pizza'], dit:'2 partagé en 4 : 2 quarts. C’est un demi.'},
  {ico:'🍽️', q:'Pourboire de 10 % sur 20 €.', opts:['2 €', '10 €', '0,2 €'], dit:'10 % : un dixième. 20 € partagés en 10 : 2 €.'},
  {ico:'🍶', q:'Une bouteille de 0,75 L, c’est…', opts:[fr(3, 4) + ' de litre', '7 litres et demi', fr(1, 75) + ' de litre'], dit:'75 centièmes : 3 quarts.'},
  {ico:'💶', q:'Tu as 10 €. Tu dépenses 2,50 €. Tu as dépensé…', opts:['Un quart', 'La moitié', 'Un dixième'], dit:'4 fois 2,50 €, ça fait 10 €. Donc un quart.'},
  {ico:'📲', q:'Téléchargement à 90 %. Il reste…', opts:['Un dixième', 'Neuf dixièmes', 'La moitié'], dit:'De 90 à 100, il manque 10 sur 100 : un dixième.'},
  {ico:'🏃', q:`Tu cours ${fr(5, 4)} de tour de piste. C’est…`, opts:['Plus d’un tour', 'Moins d’un tour', 'Juste un tour'], dit:'Le haut dépasse le bas : plus que 1.'},
  {ico:'⛽', q:'L’essence. Le moins cher ?', opts:['1,859 € le litre', '1,9 € le litre'], dit:'1,9 €, c’est 1,900 €. 1,859 € est moins cher.'},
  {ico:'🥫', q:'Une canette de 0,33 L, c’est…', opts:['330 mL', '33 mL', '3 300 mL'], dit:'1 litre : 1000 mL. 0,33, c’est 0,330 : 330 mL.'},
  {ico:'🧈', q:'Recette : 0,125 kg de beurre. Sur la balance :', opts:['125 g', '12,5 g', '1 250 g'], dit:'1 kilo : 1000 grammes. 0,125 kg : 125 grammes.'},
  {ico:'🚶', q:'Le collège est à 1,5 km. C’est…', opts:['1 500 m', '150 m', '15 000 m'], dit:'1 km : 1000 mètres. 1,5, c’est 1,500 : 1 500 m.'}
];

/* ═════════ LES CHAPITRES AJOUTÉS : chacun se range dans PLUS, le chemin les place ═════════ */
const PLUS = [];
/* ═════════ FOIS 10, DIVISÉ PAR 10 ═════════
   Le fil : le glisse-nombre. La virgule ne bouge pas ; ce sont les chiffres qui glissent d'une colonne.
   L'erreur visée : « × 10, on ajoute un zéro » (4,35 × 10 = 4,350). */
const dixK = (t, k) => String(+(parseFloat(String(t).replace(',', '.'))*10**k).toFixed(8)).replace('.', ',');      // « 4,35 », 1 → « 43,5 »
const milliers = t => { const [e, d] = String(t).split(','); return e.replace(/\B(?=(\d{3})+$)/g, ' ') + (d !== undefined ? ',' + d : ''); };      // 32000 → « 32 000 »
const sup = n => String(n).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''), p10 = n => n === 0 ? '1' : n === 1 ? '10' : '10' + sup(n);
/* o = {n:'4,35', but (nombre de glissades vers la gauche, ou 'sci'), g et dc (colonnes avant / après la virgule), puiss (étiquettes 10³…), muet, sci} */
function glisseN(S, o){ const G = o.g || 4, Dc = o.dc || 3, NC = G + Dc, W = Math.min(44, 308/NC), X0 = (340 - NC*W)/2, [ent, decs = ''] = o.n.split(','), c0 = Array(NC).fill('');
  ent.split('').forEach((c, i) => { c0[G - ent.length + i] = c; }); decs.split('').forEach((c, i) => { c0[G + i] = c; });
  const a = c0.findIndex(c => c && c !== '0'), b = NC - 1 - c0.slice().reverse().findIndex(c => c && c !== '0'), sig = c0.slice(a, b + 1).map(c => c || '0');      // les chiffres qui comptent, et la colonne du premier
  let k = 0, libre = true; const cx0 = i => X0 + i*W + W/2, g = s('g', {class:'glisse'}), zs = s('g'), kmin = b - (NC - 1), kmax = a, fz = Math.min(38, W*.9), but = o.but === 'sci' ? a - (G - 1) : o.but;
  for(let i = 0; i < NC; i++){ const e = G - 1 - i, lab = o.puiss ? p10(e) : e >= 0 ? String(10**e) : '0,' + '0'.repeat(-e - 1) + '1';
    g.append(s('rect', {x:X0 + i*W, y:74, width:W, height:112, class:'gcol' + (e < 0 ? ' dec' : '')}), tx(cx0(i), 64, lab, 'etiq ' + (e > 0 ? 'doux' : e === 0 ? '' : ['fh', 'fc', 'fm'][-e - 1] || 'doux'), W < 40 ? 12 : 13)); }
  const ch = sig.map(d => { const t = s('text', {x:0, y:130 + fz*.42, class:'gch', style:`font-size:${fz}px`}); t.textContent = d; return t; });
  g.append(zs, ...ch, s('line', {x1:X0 + G*W, y1:50, x2:X0 + G*W, y2:204, class:'gvirg'}), tx(X0 + G*W, 226, 'la virgule ne bouge pas', 'etiq doux', 14)); S.svg.append(g);
  const cases = () => { const c = Array(NC).fill(''), f = a - k, l = f + sig.length - 1; sig.forEach((d, j) => { c[f + j] = d; }); const z = []; for(let i = l + 1; i <= G - 1; i++){ c[i] = '0'; z.push(i); } for(let i = G - 1; i < f; i++){ c[i] = '0'; z.push(i); } return {c, z}; };
  const lit = () => { const {c} = cases(), e = c.slice(0, G).join('').replace(/^0+(?=\d)/, '') || '0', d = c.slice(G).join(''); return d ? e + ',' + d : e; };
  const op = () => k > 0 ? ` × ${o.puiss ? p10(k) : milliers(10**k)}` : k < 0 ? (o.puiss ? ` × ${p10(k)}` : ` ÷ ${milliers(10**-k)}`) : '';
  const maj = () => { ch.forEach((t, j) => { t.style.transform = `translateX(${cx0(a - k + j)}px)`; }); zs.textContent = ''; cases().z.forEach(i => { const t = tx(cx0(i), 130 + fz*.42, '0', 'gch gz'); t.style.fontSize = fz + 'px'; zs.append(t); });
    S.vif(o.muet ? milliers(lit()) : o.sci ? (k ? `${milliers(o.n)} = ${milliers(lit())} × ${p10(-k)}` : milliers(o.n)) : k ? `${milliers(o.n)}${op()} = ${milliers(lit())}` : milliers(o.n)); if(o.on) o.on(); mo.disabled = !libre || k <= kmin; pl.disabled = !libre || k >= kmax; };
  const pl = h('button', {'aria-label':'Multiplier par 10 : les chiffres glissent vers la gauche'}, ico('gauche'), ' × 10'), mo = h('button', {'aria-label':'Diviser par 10 : les chiffres glissent vers la droite'}, '÷ 10 ', ico('versDroite'));
  pl.onclick = () => { if(libre && k < kmax){ k++; maj(); } }; mo.onclick = () => { if(libre && k > kmin){ k--; maj(); } };
  if(o.ctl) o.ctl.append(pl, mo); else { $('outils').append(h('div', {class:'recol'}, pl, mo)); $('vif').className = 'gros'; } maj();      // o.ctl : le glisse-nombre sert aussi d'outil, ses boutons vont alors dans la fenêtre de l'outil
  /* on peut aussi tirer les chiffres avec le doigt : une colonne de large = une glissade */
  let x0 = null, k0 = 0; const xs = e => S.x(e); S.svg.classList.add('drag');
  S.svg.onpointerdown = e => { if(!libre) return; x0 = xs(e); k0 = k; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} };
  S.svg.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(kmin, Math.min(kmax, k0 + Math.round((x0 - xs(e))/W))); if(v !== k){ k = v; maj(); } };
  S.svg.onpointerup = S.svg.onpointercancel = () => { x0 = null; };
  const A = {k:() => k, lit, avant:() => cases().c.slice(0, G).join('').replace(/^0+/, '').length, pose(v){ k = Math.max(kmin, Math.min(kmax, v)); maj(); }, ok:() => k === but, gagne(){ A.pose(but); }, rate(){ A.pose(-but); if(k === but) A.pose(but + 1); if(k === but) A.pose(but - 1); }, hasard(){ A.pose(kmin + Math.floor(Math.random()*(kmax - kmin + 1))); }, fige(){ libre = false; maj(); }};
  S.at = A; return A; }
const pList = (k, t, l, d, aff) => po(k, t, l, d || l[0], aff);
const glisser = async (S, n, but, phrase, indice) => { const A = glisseN(S, {n, but}), fois = milliers(10**Math.abs(but));
  await essaie(S, A, {but:phrase, nomme:() => (but > 0) !== (A.k() > 0) && A.k() ? `Là, c’est ${milliers(A.lit())} : c’est ${A.k() > 0 ? 'plus grand' : 'plus petit'}. Glisse dans l’autre sens.` : `Là, c’est ${milliers(A.lit())}. Je veux ${fois} fois ${but > 0 ? 'plus' : 'moins'} que ${n}.`, indice}); return A; };
const C10 = [
  /* 1. Le pari : 10 paquets à 1,35 €. Le piège : écrire un zéro au bout. */
  sc([p('e', 'Euros', 1, 9, 1), p('c', 'Centimes', 11, 99, 35, {gros:10})], (S, v) => { const c = 100*v.e + v.c, t = EURO(c).replace(' €', ''), D = Math.floor(v.c/10), U = v.c % 10;
    return qcm(S, {ico:'🃏', q:`10 paquets de cartes à ${t} € le paquet. Tu paies…`, opts:[EURO(10*c), t + '0 €', EURO(1000 + v.c)],
      apres:() => S.svg.append(tx(170, 62, `10 fois ${plu(v.e, 'euro')} : ${10*v.e} €`, 'etiq', 19), tx(170, 112, `10 fois ${10*D} centimes : ${D} €`, 'etiq', 19), tx(170, 162, `10 fois ${plu(U, 'centime')} : ${10*U} centimes`, 'etiq', 19), tx(170, 236, EURO(10*c), 'etiq', 40)),
      oui:`10 fois plus de tout. Attention : ${t}0 €, c’est encore ${t} €. Écrire un zéro au bout ne multiplie pas.`}); },
    v => { if(v.c % 10 === 0) v.c += 5; }),
  /* 2. Le geste : il fait glisser les chiffres lui-même. */
  sc([pList('n', 'Le nombre', ['1,35', '4,2', '0,75', '12,5'])], async (S, v) => {
    await glisser(S, v.n, 1, `Multiplie ${v.n} par 10 : fais glisser les chiffres.`, 'Une glissade vers la gauche. Chaque chiffre vaut 10 fois plus.');
    S.note(`${v.n} × 10 = ${dixK(v.n, 1)}. Chaque chiffre a glissé d’une colonne : il vaut 10 fois plus. La virgule, elle, n’a pas bougé.`); await S.suite(); }),
  /* 3. Diviser : l'addition partagée entre 10. Pari, puis vérification par le geste. */
  sc([pList('n', 'L’addition', ['43,5', '27,5', '61,2', '18,4'], '43,5', x => x + '0 €')], async (S, v) => { const c = Math.round(parseFloat(v.n.replace(',', '.'))*100);
    await qcm(S, {ico:'🍽️', q:`Au restaurant : ${EURO(c)} pour 10 amis. Chacun paie…`, opts:[EURO(c/10), EURO(c - 45), EURO(c*10)], oui:'Partager entre 10 : chacun paie 10 fois moins. Vérifie avec les chiffres.'});
    S.vide(); await glisser(S, v.n, -1, `Divise ${v.n} par 10.`, 'Une glissade vers la droite. Chaque chiffre vaut 10 fois moins.');
    S.note(`${v.n} ÷ 10 = ${dixK(v.n, -1)}. Diviser par 10 : les chiffres glissent vers la droite.`); await S.suite(); }),
  /* 4. × 100, × 1000 : autant de glissades que de zéros. Une colonne vide devant la virgule : on écrit 0. */
  sc([pList('n1', 'Premier nombre', ['2,5', '0,36', '7,4']), pList('n2', 'Deuxième nombre', ['0,075', '0,125', '1,25'])], async (S, v) => {
    await glisser(S, v.n1, 2, `Multiplie ${v.n1} par 100.`, '× 100, c’est × 10, puis encore × 10 : 2 glissades.');
    S.note(`${v.n1} × 100 = ${dixK(v.n1, 2)}. Une colonne vide avant la virgule ? On y écrit un zéro.`); await S.suite();
    S.vide(); await glisser(S, v.n2, 3, `Multiplie ${v.n2} par 1000.`, '× 1000 : 3 glissades. Autant que de zéros dans 1000.');
    S.note('× 10 : 1 glissade. × 100 : 2 glissades. × 1000 : 3 glissades. Autant que de zéros.'); await S.suite(); }),
  /* 5. Les entiers : la virgule est cachée juste après les unités. */
  sc([pList('n1', 'Premier nombre', ['36', '48', '250', '7']), pList('n2', 'Deuxième nombre', ['7', '3', '45'])], async (S, v) => {
    await glisser(S, v.n1, -1, `Divise ${v.n1} par 10.`, 'Une glissade vers la droite : le dernier chiffre passe après la virgule.');
    S.note(`${v.n1} ÷ 10 = ${dixK(v.n1, -1)}. Un nombre entier a une virgule cachée, juste après les unités.`); await S.suite();
    S.vide(); await glisser(S, v.n2, -2, `Divise ${v.n2} par 100.`, '÷ 100 : 2 glissades vers la droite.');
    S.note(`${v.n2} ÷ 100 = ${dixK(v.n2, -2)}. Les colonnes vides se remplissent avec des zéros.`); await S.suite(); }),
  /* 6. Changer d'unité, c'est multiplier ou diviser par 10, 100, 1000. */
  async S => { await qcm(S, {ico:'📏', q:'1,5 m, c’est combien de centimètres ?', opts:['150 cm', '15 cm', '1 500 cm'], oui:'1 mètre : 100 centimètres. Donc × 100 : 1,5 × 100 = 150.'});
    S.vide(); await qcm(S, {ico:'⚖️', q:'250 g, c’est combien de kilos ?', opts:['0,25 kg', '2,5 kg', '2 500 kg'], oui:'Il faut 1000 grammes pour faire 1 kilo. Donc ÷ 1000 : 250 ÷ 1000 = 0,25.'}); },
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'⛽', q:'10 litres d’essence à 1,859 € le litre.', opts:['18,59 €', '1,8590 €', '185,90 €'], oui:'× 10 : une glissade. 1,859 devient 18,59.'});
    S.vide(); await qcm(S, {ico:'🪙', q:'100 pièces de 2 centimes (0,02 €), ça fait…', opts:['2 €', '0,0200 €', '20 €'], oui:'× 100 : deux glissades. 0,02 devient 2.'}); }
];
const D10 = [
  S => { const [n, k] = pick([['3,07', 2], ['0,45', 1], ['12,5', -1], ['64', -2], ['0,008', 3]]); return uneFois(S, glisseN(S, {n, but:k, muet:true}), `Calcule ${n} ${k > 0 ? '×' : '÷'} ${milliers(10**Math.abs(k))}. Fais glisser les chiffres.`); },
  S => { const n = pick(['4,35', '2,08', '7,5', '0,64']); return qcm(S, {q:`${n} × 10 =`, opts:[dixK(n, 1), n + '0', dixK(n, 2)]}); },
  S => { const n = pick(['52', '8', '306', '4,5']); return qcm(S, {q:`${n} ÷ 100 =`, opts:[dixK(n, -2), dixK(n, -1), dixK(n, -3)]}); },
  S => { const q = pick([{q:'2,4 km, c’est…', o:['2 400 m', '240 m', '24 000 m']}, {q:'35 cm, c’est…', o:['0,35 m', '3,5 m', '350 m']}, {q:'1,2 kg, c’est…', o:['1 200 g', '120 g', '12 000 g']}, {q:'75 cL, c’est…', o:['0,75 L', '7,5 L', '750 L']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'10 baguettes à 1,15 €, ça fait…', o:['11,50 €', '1,150 €', '115 €']}, {q:'100 timbres à 1,39 €, ça fait…', o:['139 €', '13,90 €', '1 390 €']}, {q:'27,50 € partagés entre 10, ça fait…', o:['2,75 €', '0,275 €', '27,05 €']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'fois10', t:'Fois 10, divisé par 10', d:'Les chiffres glissent', scenes:C10, defi:D10, seuil:4,
  sait:['× 10 : chaque chiffre glisse d’une colonne vers la gauche. Il vaut 10 fois plus.', '÷ 10 : les chiffres glissent vers la droite.', '× 100 : 2 glissades. × 1000 : 3 glissades.', '4,35 × 10 = 43,5. Pas 4,350 : un zéro au bout ne change rien.'],
  vie:'Dans ta vie : 10 articles au même prix, une addition à partager, passer des mètres aux centimètres.'});
VIE.push({ico:'🧾', q:'10 cahiers à 2,35 €, ça fait…', opts:['23,50 €', '2,350 €', '235 €'], dit:'× 10 : les chiffres glissent d’une colonne. 2,35 devient 23,5.'},
  {ico:'📏', q:'Une table de 1,2 m. En centimètres :', opts:['120 cm', '12 cm', '1 200 cm'], dit:'1 mètre : 100 cm. 1,2 × 100 = 120.'});


/* ═════════ À PEU PRÈS : ARRONDIR ═════════
   Le fil : le nombre « rond » le plus proche, vu sur la ligne. La règle (5 ou plus, on monte) arrive après. */
const repere = (S, x10, max) => { const X = 30 + 280*x10/(10*max), G = s('g', {class:'pubq'}, s('path', {d:`M${X},204 l-8,14 l16,0Z`, class:'marque'}), tx(X, 240, dec(x10), 'etiq fh', 19)); G.__q = () => ({a:x10, b:10}); S.svg.append(G); };       // un nombre posé sous la ligne
const zoomL = (S, lo, hi, i, lab) => { S.svg.append(tx(170, 70, `Zoom entre ${lo} et ${hi}`, 'etiq doux', 17)); marques(S, {max:1, n:10, etiq:j => j ? hi : lo, pts:[[i, lab]]}); };
const CA = [
  /* 1. Le pari : ai-je assez ? On n'a pas besoin du total exact. */
  sc([p('a', 'Argent en poche (€)', 5, 15, 10)], (S, v) => qcm(S, {ico:'🛒', q:`Trois articles : 1,95 €, 2,90 € et 4,05 €. Tu as ${v.a} €. Assez ?`, opts:['Oui', 'Non'], bon:v.a >= 9 ? 'Oui' : 'Non',
    apres:() => S.svg.append(tx(170, 62, '1,95 € : à peu près 2 €', 'etiq', 19), tx(170, 110, '2,90 € : à peu près 3 €', 'etiq', 19), tx(170, 158, '4,05 € : à peu près 4 €', 'etiq', 19), tx(170, 232, 'à peu près 9 €', 'etiq', 34)),
    oui:'Pas besoin de tout calculer. 2 + 3 + 4 : à peu près 9 €. Arrondir, ça sert à ça.'})),
  /* 2. Le plus proche, sur la ligne. Puis le cas du milieu : une décision, pas une évidence. */
  sc([pDix('x', 'Le nombre', 11, 89, 37)], async (S, v) => { const x = v.x, U = Math.floor(x/10), D = x % 10, bon = String(D >= 5 ? U + 1 : U);
    await qcm(S, {q:`${dec(x)} est plus près de…`, opts:[String(U), String(U + 1)], bon, apres:() => zoomL(S, U, U + 1, D, dec(x)),
      oui:`${dec(x)} est à ${plu(D, 'dixième')} de ${U}, et à ${plu(10 - D, 'dixième')} de ${U + 1}. Le plus proche : ${bon}. On dit : ${dec(x)} arrondi à l’unité, c’est ${bon}.`});
    S.vide(); await qcm(S, {q:`Et ${U},5 ? Juste au milieu. On l’arrondit à…`, opts:[String(U), String(U + 1)], bon:String(U + 1), apres:() => zoomL(S, U, U + 1, 5, U + ',5'), oui:'Au milieu, il fallait décider. La règle : 5 ou plus, on monte.'}); },
    v => { if(v.x % 10 === 0) v.x += 3; if(v.x % 10 === 5) v.x++; }),
  /* 3. Il arrondit lui-même : la flèche va sur l'entier le plus proche. */
  sc([pDix('x', 'Le nombre', 2, 98, 62)], async (S, v) => { const x = v.x, U = Math.floor(x/10), D = x % 10, A = ligne(S, {max:10, n:1, but:D >= 5 ? U + 1 : U}); repere(S, x, 10);
    await essaie(S, A, {but:`Arrondis ${dec(x)} à l’unité : glisse la flèche sur l’entier le plus proche.`, nomme:() => `Là, c’est ${A.i()}. ${dec(x)} est entre ${U} et ${U + 1}.`, indice:`Après la virgule : ${D}. ${D >= 5 ? '5 ou plus : on monte.' : 'Moins de 5 : on reste.'}`});
    S.note('Le chiffre juste après décide. 0, 1, 2, 3, 4 : on reste. 5, 6, 7, 8, 9 : on monte.'); await S.suite(); },
    v => { if(v.x % 10 === 0) v.x += 2; }),
  /* 4. Arrondir au dixième : même idée, un zoom plus loin. */
  sc([p('x', 'Le nombre (en centièmes)', 111, 989, 237, {gros:100, aff:x => dec(x, 100)})], (S, v) => { const x = v.x, T = Math.floor(x/10), C = x % 10, lo = dec(T), hi = dec(T + 1);
    return qcm(S, {q:`${dec(x, 100)} arrondi au dixième, c’est…`, opts:[lo, hi], bon:C >= 5 ? hi : lo, apres:() => zoomL(S, lo, hi, C, dec(x, 100)),
      oui:`Au dixième : on garde 1 chiffre après la virgule. Le chiffre suivant est ${C} : ${C >= 5 ? '5 ou plus, on monte.' : 'moins de 5, on reste.'}`}); },
    v => { if(v.x % 10 === 0) v.x += 7; }),
  /* 5. Le piège : quand « on monte » fait changer le chiffre d'avant. */
  async S => { await qcm(S, {q:'2,96 arrondi au dixième, c’est…', opts:['3,0', '2,9', '2,10'], apres:() => zoomL(S, '2,9', '3,0', 6, '2,96'), oui:'Le 6 fait monter. 9 dixièmes et 1 de plus : 10 dixièmes, donc 1 unité de plus. 3,0.'});
    S.vide(); await qcm(S, {q:'9,5 arrondi à l’unité, c’est…', opts:['10', '9', '9,6'], apres:() => zoomL(S, 9, 10, 5, '9,5'), oui:'5 ou plus : on monte. Après 9, c’est 10.'}); },
  /* 6. La calculatrice et le signe ≈. */
  S => qcm(S, {avant:() => S.svg.append(s('rect', {x:40, y:92, width:260, height:84, rx:14, class:'gcol dec'}), tx(170, 150, '0,666666…', 'ecranB', 40)), q:'La calculatrice affiche 0,666666… Arrondi au centième, c’est…', opts:['0,67', '0,66', '0,7'], oui:'On garde 2 chiffres. Le suivant est un 6 : on monte. On écrit 0,666… ≈ 0,67. Le signe ≈ veut dire « à peu près égal ».'}),
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'⛽', q:'L’essence : 1,859 € le litre. Pour 1 litre, tu paies…', opts:['1,86 €', '1,85 €', '1,859 €'], oui:'On ne peut pas payer des millièmes d’euro. On arrondit au centime : le 9 fait monter. 1,86 €.'});
    S.vide(); await qcm(S, {ico:'👕', q:'5 tee-shirts à 19,90 €. C’est à peu près…', opts:['100 €', '50 €', '200 €'], oui:'19,90 €, c’est presque 20 €. 5 fois 20 : 100 €.'}); }
];
const DA = [
  S => { const x = pick([62, 37, 84, 16, 48, 73]), U = Math.floor(x/10), bon = x % 10 >= 5 ? U + 1 : U; return qcm(S, {q:`${dec(x)} arrondi à l’unité, c’est…`, opts:[String(bon), String(2*U + 1 - bon), String(x)], apres:() => zoomL(S, U, U + 1, x % 10, dec(x))}); },
  S => { const x = pick([27, 43, 58, 71, 86, 34]), A = ligne(S, {max:10, n:1, but:Math.round(x/10)}); repere(S, x, 10); return uneFois(S, A, `Arrondis ${dec(x)} à l’unité : place la flèche.`); },
  S => { const [n, bon, faux, autre] = pick([['2,37', '2,4', '2,3', '3'], ['5,82', '5,8', '5,9', '6'], ['0,45', '0,5', '0,4', '1'], ['7,96', '8,0', '7,9', '7,10']]); return qcm(S, {q:`${n} arrondi au dixième, c’est…`, opts:[bon, faux, autre]}); },
  S => { const q = pick([{q:'1,95 € + 3,10 € + 4,90 €, c’est à peu près…', o:['10 €', '8 €', '12 €']}, {q:'4 cahiers à 2,95 €, c’est à peu près…', o:['12 €', '8 €', '30 €']}, {q:'9,80 € + 20,15 €, c’est à peu près…', o:['30 €', '20 €', '40 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'0,333… arrondi au centième, c’est…', o:['0,33', '0,34', '0,3']}, {q:'Essence à 1,744 € le litre. Pour 1 litre, tu paies…', o:['1,74 €', '1,75 €', '1,744 €']}, {q:'Le signe ≈ veut dire…', o:['À peu près égal', 'Égal', 'Plus grand que']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'arrondir', t:'À peu près', d:'Arrondir · 3,95 € ≈ 4 €', scenes:CA, defi:DA, seuil:4,
  sait:['Arrondir : prendre le nombre rond le plus proche.', 'Le chiffre juste après décide : 5 ou plus, on monte.', '2,96 arrondi au dixième : 3,0.', 'Le signe ≈ veut dire « à peu près égal ».'],
  vie:'Dans ta vie : estimer un total de courses, payer l’essence au centime près.'});
VIE.push({ico:'🛒', q:'2,95 € + 6,10 €, c’est à peu près…', opts:['9 €', '8 €', '10 €'], dit:'À peu près 3 € et 6 € : 9 €.'});


/* ═════════ PARTAGER : UNE FRACTION EST UNE DIVISION ═════════
   Le fil : 3 ÷ 4, 3/4 et 0,75 sont trois écritures du même nombre. Pour passer à la virgule : fabriquer un bas de 10 ou de 100. */
const enw = (a, b, t) => `<span class="nw">${fr(a, b)} = ${t}</span>`;        // une égalité qui ne se coupe pas en fin de ligne
const CDV = [
  /* 1. Le pari : 3 € pour 4. Moins d'euros que d'amis : chacun a moins de 1 €. */
  S => qcm(S, {ico:'🪙', q:'3 € partagés entre 4 amis. Chacun reçoit…', opts:['0,75 €', '1,33 €', '0,34 €'],
    apres:() => { S.svg.append(tx(170, 50, '3 € = 300 centimes', 'etiq doux', 17)); [[90, 100], [250, 100], [90, 200], [250, 200]].forEach(([x, y]) => pieces(S, [50, 20, 5], x, y, '0,75 €', 120)); },
    oui:'300 centimes en 4 : 75 centimes chacun. 3 ÷ 4 = 0,75. Moins de 1 € : il y a moins d’euros que d’amis.'}),
  /* 2. Le trait de fraction veut dire « divisé par ». */
  S => qcm(S, {avant:() => { [60, 170, 280].forEach(cx => { const P = pizza({cx, cy:120, r:50, n:4}); prendre(P.parts[0]); S.svg.append(P.g); }); S.svg.append(tx(170, 220, '3 pizzas pour 4 : un quart de chaque', 'etiq doux', 16)); }, garde:true,
    q:`3 pizzas pour 4 amis : chacun a ${fr(3, 4)} de pizza. Donc ${frp(3, 4, ',')} c’est aussi…`, opts:['3 ÷ 4', '4 ÷ 3', '3 × 4'],
    oui:`Le trait de fraction veut dire « divisé par ». ${fr(3, 4)} = 3 ÷ 4 = 0,75. Trois écritures, un seul nombre.`}),
  /* 3. Le geste : fabriquer des dixièmes pour écrire avec une virgule. */
  sc([pList('f', 'La fraction', ['3/5', '1/5', '2/5', '4/5', '1/2'])], async (S, v) => { const [a, b] = v.f.split('/').map(Number), k = 10/b; $('vif').className = 'gros';
    const A = recoupe(S, a, b, {but:k, max:5, lire:m => fr(a*m, b*m)});
    await essaie(S, A, {but:`${fr(a, b)} avec une virgule ? Fabrique des dixièmes.`, nomme:() => `Là, ce sont des ${PL(b*A.k())}. Il faut des dixièmes.`, indice:`${b} parts, et il en faut 10 : chaque part en ${k} morceaux.`});
    S.note(`<span class="nw">${fr(a, b)} = ${fr(a*k, 10)} = 0,${a*k}.</span> Pour écrire avec une virgule : on fabrique un bas de 10, de 100 ou de 1000.`); await S.suite(); }),
  /* 4. Quand 10 ne marche pas : on prend 100. */
  sc([p('a', 'Nombre de quarts', 1, 3, 3)], (S, v) => { const a = v.a, bon = dec(25*a, 100);
    return qcm(S, {q:`${fr(a, 4)} avec une virgule, c’est…`, opts:[bon, `0,${a}4`, `${a},4`],
      apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, quart:true, n:25*a}).g, tx(170, 272, `${plu(a, 'quart')} : ${25*a} cases sur 100`, 'etiq', 17)),
      oui:`10 ne se partage pas en 4. Mais 100, oui : 25 cases par quart. <span class="nw">${fr(a, 4)} = ${fr(25*a, 100)} = ${bon}.</span>`}); }),
  /* 5. Le piège : 1/5 n'est pas 0,5. */
  S => qcm(S, {q:`${fr(1, 5)} avec une virgule, c’est…`, opts:['0,2', '0,5', '1,5'], apres:() => { const F = B1(S, 2, 10); grosTraits(S, F, 5); S.svg.append(tx(170, 80, '1 cinquième = 2 dixièmes', 'etiq', 18)); },
    oui:`Un cinquième : 2 dixièmes. 0,2. Le piège : 0,5, c’est un demi. À connaître : ${enw(1, 2, '0,5')} · ${enw(1, 4, '0,25')} · ${enw(1, 5, '0,2')} · ${enw(1, 10, '0,1')}`}),
  /* 6. Quand ça ne s'arrête jamais : 1/3. */
  S => qcm(S, {ico:'🪙', q:'1 € partagé entre 3 amis. Chacun reçoit…', opts:['33 centimes, et il reste 1 centime', '30 centimes, pile', '35 centimes, pile'],
    apres:() => { [60, 170, 280].forEach(x => pieces(S, [20, 10, 2, 1], x, 90, '0,33 €', 100)); S.svg.append(piece(170, 210, 1, 1.5), tx(170, 258, 'il reste 1 centime', 'etiq doux', 16)); },
    oui:`1 ÷ 3 = 0,333… Les 3 ne s’arrêtent jamais. ${fr(1, 3)} est le nom exact. 0,33 est une valeur approchée.`}),
  /* 7. Dans l'autre sens : de la virgule à la fraction. */
  sc([pList('x', 'Le nombre', ['0,6', '0,4', '0,8', '0,5', '0,2'])], (S, v) => { const n = +v.x.slice(2), g = pgcd(n, 10), a = n/g, b = 10/g;
    return qcm(S, {q:`${v.x} en fraction, la plus simple possible :`, opts:[fr(a, b), fr(n, 100), fr(1, n)], apres:() => { const F = B1(S, n, 10); grosTraits(S, F, b); },
      oui:`${v.x}, c’est ${plu(n, 'dixième')} : ${frp(n, 10, '.')} On recolle les parts ${g} par ${g} : ${frp(a, b, '.')}`}); }),
  /* 8. Dans sa vie : une note est une fraction. */
  async S => { await qcm(S, {ico:'📝', q:'Tu as 15 sur 20 au contrôle. En pourcentage :', opts:['75 %', '15 %', '35 %'], oui:`Une note, c’est une fraction : ${frp(15, 20, '.')} 15 ÷ 20 = 0,75. Donc 75 %.`});
    S.vide(); await qcm(S, {ico:'🍕', q:'2 pizzas pour 3 amis. Quelle part de pizza pour chacun ?', opts:[fr(2, 3), fr(3, 2), '0,23'], oui:`2 ÷ 3 : ${frp(2, 3, '.')} Sur la calculatrice : 0,666…`}); }
];
const DDV = [
  S => { const [a, b] = pick([[2, 5], [3, 8], [5, 6], [4, 7], [3, 10]]); return qcm(S, {q:`${a} ÷ ${b}, c’est…`, opts:[fr(a, b), fr(b, a), `${a},${b}`]}); },
  S => { const [a, b, bon, f1, f2] = pick([[1, 2, '0,5', '1,2', '0,2'], [1, 4, '0,25', '1,4', '0,4'], [3, 4, '0,75', '3,4', '0,34'], [1, 5, '0,2', '0,5', '1,5'], [2, 5, '0,4', '2,5', '0,25'], [3, 5, '0,6', '3,5', '0,35'], [1, 10, '0,1', '1,10', '0,01']]); return qcm(S, {q:`${fr(a, b)} avec une virgule, c’est…`, opts:[bon, f1, f2]}); },
  S => { const [a, b] = pick([[1, 5], [2, 5], [4, 5], [1, 2], [3, 5]]); $('vif').className = 'gros'; return uneFois(S, recoupe(S, a, b, {but:10/b, max:5, lire:m => fr(a*m, b*m)}), `Fabrique des dixièmes pour écrire ${fr(a, b)} avec une virgule.`); },
  S => { const [x, a, b, f1, f2] = pick([['0,5', 1, 2, [5, 100], [1, 5]], ['0,25', 1, 4, [25, 10], [2, 5]], ['0,2', 1, 5, [1, 2], [2, 100]], ['0,75', 3, 4, [7, 5], [75, 10]], ['0,4', 2, 5, [1, 4], [4, 100]]]); return qcm(S, {q:`${x} en fraction, c’est…`, opts:[fr(a, b), fr(f1[0], f1[1]), fr(f2[0], f2[1])]}); },
  S => { const q = pick([{q:'2 ÷ 3 =', o:['0,666…', '6,666…', '0,23']}, {q:'1 ÷ 3 =', o:['0,333…', '3,333…', '0,13']}, {q:'6 € partagés entre 8. Chacun reçoit…', o:['0,75 €', '1,33 €', '0,68 €']}, {q:'Tu as 12 sur 20. En pourcentage :', o:['60 %', '12 %', '32 %']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'division', t:'Partager', d:'3 ÷ 4 = trois quarts = 0,75', scenes:CDV, defi:DDV, seuil:4,
  sait:[`Le trait de fraction veut dire « divisé par » : ${fr(3, 4)} = 3 ÷ 4.`, `Pour écrire avec une virgule : fabriquer un bas de 10 ou de 100. ${fr(3, 5)} = ${fr(6, 10)} = 0,6`, `${enw(1, 2, '0,5')} · ${enw(1, 4, '0,25')} · ${enw(1, 5, '0,2')} · ${enw(1, 10, '0,1')}`, `${fr(1, 3)} = 0,333… : ça ne s’arrête jamais. 0,33 est une valeur approchée.`],
  vie:'Dans ta vie : partager une addition, une note sur 20, la touche ÷ de la calculatrice.'});
VIE.push({ico:'📝', q:'16 sur 20 au contrôle. En pourcentage :', opts:['80 %', '16 %', '36 %'], dit:'16 ÷ 20 = 0,8. Donc 80 %.'},
  {ico:'🍫', q:'3 tablettes pour 4 amis. Quelle part de tablette pour chacun ?', opts:[fr(3, 4), fr(4, 3), fr(1, 4)], dit:'3 ÷ 4 : trois quarts de tablette.'});


/* ═════════ ADDITIONNER ET SOUSTRAIRE AVEC LA VIRGULE ═════════
   Le fil : on ajoute des dixièmes avec des dixièmes. 10 dixièmes font 1. Pour poser : les virgules l'une sous l'autre.
   L'erreur visée : 0,7 + 0,5 = 0,12 (on additionne comme deux entiers séparés par une virgule). */
const PW = 36;
/* écrire un nombre chiffre par chiffre, la virgule à xv. « ~0 » : un zéro qu'on ajoute (gris). */
function ecritCol(g, t, xv, y, cls){ const cs = []; let gris = false, virg = -1;
  for(const c of t){ if(c === '~'){ gris = true; continue; } if(c === ','){ virg = cs.length; continue; } cs.push([c, gris]); gris = false; }
  const vu = virg >= 0; if(!vu) virg = cs.length;
  cs.forEach(([c, gr], i) => g.append(tx(xv + (i - virg)*PW + PW/2, y, c, 'pch' + (gr ? ' gz' : '') + (cls ? ' ' + cls : ''), 38)));
  if(vu) g.append(tx(xv, y, ',', 'pch pv', 38)); }
const mil = t => Math.round(parseFloat(String(t).replace(',', '.'))*1000), nbDec = t => (String(t).split(',')[1] || '').length;
const ecrisMil = (n, d) => (n/1000).toFixed(d).replace('.', ',');
const zeros = (t, d) => { let r = String(t); if(nbDec(r) < d && !r.includes(',')) r += ','; for(let i = nbDec(t); i < d; i++) r += '~0'; return r; };
/* une opération posée : les virgules l'une sous l'autre, le résultat en dessous */
function posee(S, a, b, signe, o){ o = o || {}; const xv = o.xv || 196, y = o.y || 84, d = Math.max(nbDec(a), nbDec(b)), g = s('g'), r = signe === '+' ? mil(a) + mil(b) : mil(a) - mil(b);
  ecritCol(g, zeros(a, d), xv, y); ecritCol(g, zeros(b, d), xv, y + 58);
  g.append(tx(xv - 3.4*PW, y + 58, signe, 'pch', 38), s('line', {x1:xv - 3.9*PW, y1:y + 76, x2:xv + Math.max(1, d)*PW + 8, y2:y + 76, class:'ptrait'}));
  ecritCol(g, ecrisMil(r, d), xv, y + 130, 'res'); S.svg.append(g); return g; }
/* le geste : le nombre du bas glisse. Il faut sa virgule sous celle du haut. Au départ, il est rangé « comme des entiers » : les derniers chiffres alignés. */
function aligne(S, a, b, signe){ const xv = 196, y = 84, g1 = s('g'), g2 = s('g', {class:'pglisse'}), da = nbDec(a), db = nbDec(b); let k = da - db || 1, libre = true;
  ecritCol(g1, a, xv, y); ecritCol(g2, b, xv, y + 58); S.svg.append(g1, g2, s('line', {x1:xv - 3.9*PW, y1:y + 76, x2:xv + 3*PW + 8, y2:y + 76, class:'ptrait'}), tx(xv - 3.4*PW, y + 58, signe || '+', 'pch', 38));
  const g = h('button', {'aria-label':'Glisser le nombre du bas vers la gauche'}, ico('gauche'), ' Gauche'), d = h('button', {'aria-label':'Glisser le nombre du bas vers la droite'}, 'Droite ', ico('versDroite'));
  const maj = () => { g2.style.transform = `translateX(${k*PW}px)`; g.disabled = !libre || k <= -2; d.disabled = !libre || k >= 2; };
  g.onclick = () => { if(libre && k > -2){ k--; maj(); } }; d.onclick = () => { if(libre && k < 2){ k++; maj(); } };
  $('outils').append(h('div', {class:'recol'}, g, d)); maj();
  let x0 = null, k0 = 0; const xs = e => S.x(e); S.svg.classList.add('drag');
  S.svg.onpointerdown = e => { if(!libre) return; x0 = xs(e); k0 = k; try { S.svg.setPointerCapture(e.pointerId); } catch(_){} };
  S.svg.onpointermove = e => { if(x0 === null || !libre) return; const v = Math.max(-2, Math.min(2, k0 + Math.round((xs(e) - x0)/PW))); if(v !== k){ k = v; maj(); } };
  S.svg.onpointerup = S.svg.onpointercancel = () => { x0 = null; };
  const A = {k:() => k, pose(v){ k = v; maj(); }, ok:() => k === 0, gagne(){ A.pose(0); }, rate(){ A.pose(k === 0 ? 1 : k); }, hasard(){ A.pose(Math.floor(Math.random()*5) - 2); }, fige(){ libre = false; maj(); },
    resultat(){ g1.remove(); g2.remove(); [...S.svg.querySelectorAll('.ptrait, .pch')].forEach(x => x.remove()); posee(S, a, b, signe || '+'); }};
  S.at = A; return A; }
const dixBarres = (S, n) => { const U = barre({x:20, y:78, w:300, h:54, n:10}), V = barre({x:20, y:168, w:300, h:54, n:10}); U.g.dataset.q = V.g.dataset.q = 'd'; U.parts.forEach(q => prendre(q)); V.parts.forEach((q, i) => prendre(q, i < n - 10)); S.svg.append(U.g, V.g); };
const CAV = [
  /* 1. Le pari : le piège 0,12. */
  sc([p('a', 'Premier nombre (dixièmes)', 5, 9, 7, {aff:x => dec(x)}), p('b', 'Deuxième nombre (dixièmes)', 5, 9, 5, {aff:x => dec(x)})], (S, v) => { const {a, b} = v, bon = dec(a + b);
    return qcm(S, {q:`${dec(a)} + ${dec(b)} =`, opts:[bon, `0,${a + b}`, `0,${a}${b}`],
      apres:() => { dixBarres(S, a + b); S.svg.append(tx(170, 52, `${a} dixièmes + ${b} dixièmes = ${a + b} dixièmes`, 'etiq', 17), tx(170, 258, `1 unité et ${plu(a + b - 10, 'dixième')} : ${bon}`, 'etiq', 19)); },
      oui:`${a} dixièmes + ${b} dixièmes : ${a + b} dixièmes. 10 dixièmes font 1 unité. Donc ${bon}. Pas 0,${a + b}.`}); },
    v => { if(v.a + v.b < 11) v.b = 11 - v.a; }),
  /* 2. Le geste, avec des pièces : 70 centimes + 50 centimes font plus de 1 €. */
  sc([p('x', 'Le cahier', 110, 190, 170, {pas:10, aff:EURO}), p('y', 'Le stylo', 30, 90, 50, {pas:10, aff:EURO})], async (S, v) => { const {x, y} = v, cx = x % 100, A = monnaie(S, {pieces:[100, 50, 20, 10], but:x + y, lire:true});
    await essaie(S, A, {but:`Un cahier à ${EURO(x)} et un stylo à ${EURO(y)}. Pose le total avec les pièces.`, nomme:() => `Là, tu as ${EURO(A.total())}.`, indice:`${cx} centimes + ${y} centimes : ${cx + y} centimes. C’est ${cx + y === 100 ? '' : 'plus que '}1 €.`});
    S.note(`${EURO(x)} + ${EURO(y)} = ${EURO(x + y)}. ${cx} centimes + ${y} centimes : ${cx + y} centimes, donc 1 €${cx + y > 100 ? ' et ' + (cx + y - 100) + ' centimes' : ''}.`); await S.suite(); },
    v => { if(v.x % 100 + v.y < 100) v.y = 100 - v.x % 100; }),
  /* 3. Poser : les virgules l'une sous l'autre. */
  sc([pList('a', 'Premier nombre', ['2,5', '3,4', '12,5']), pList('b', 'Deuxième nombre', ['1,25', '0,75', '2,05'])], async (S, v) => { const {a, b} = v, A = aligne(S, a, b);
    await essaie(S, A, {but:`Pour poser ${a} + ${b} : mets les virgules l’une sous l’autre.`, nomme:() => 'Regarde les deux virgules : elles ne sont pas l’une sous l’autre.', indice:'Fais glisser le nombre du bas : sa virgule sous celle du haut.'});
    A.resultat(); S.note(`Les unités sous les unités, les dixièmes sous les dixièmes. ${a} = ${a}0 : on peut écrire le zéro. ${a} + ${b} = ${ecrisMil(mil(a) + mil(b), 2)}.`); await S.suite(); }),
  /* 4. Quand on dépasse l'unité suivante. */
  sc([pDix('x', 'Premier nombre', 16, 48, 48), p('y', 'On ajoute (dixièmes)', 3, 9, 5, {aff:x => dec(x)})], (S, v) => { const {x, y} = v, U = Math.floor(x/10), D = x % 10, bon = dec(x + y);
    return qcm(S, {q:`${dec(x)} + ${dec(y)} =`, opts:[bon, `${U},${D + y}`, `${dec(x)}${y}`],
      apres:() => { S.svg.append(tx(170, 56, `+ ${dec(y)}`, 'etiq fh', 22)); marques(S, {max:2, n:10, etiq:i => U + i/10, pts:[[x - 10*U, dec(x)], [x + y - 10*U, bon]]}); },
      oui:`${D} dixièmes + ${y} dixièmes : ${D + y} dixièmes. 10 dixièmes font 1 : on passe ${U + 1}. ${dec(x)} + ${dec(y)} = ${bon}.`}); },
    v => { if(v.x % 10 === 0) v.x += 8; if(v.x % 10 + v.y < 11) v.y = 11 - v.x % 10; }),
  /* 5. Soustraire : rendre la monnaie, en avançant. */
  sc([p('c', 'Le prix', 120, 480, 320, {pas:10, gros:100, aff:EURO})], (S, v) => { const c = v.c, U = Math.floor(c/100), cc = c % 100, bon = EURO(500 - c);
    return qcm(S, {ico:'💶', q:`Tu paies avec 5 €. Ça coûte ${EURO(c)}. On te rend…`, opts:[bon, EURO(600 - c), EURO((5 - U)*100 + cc)],
      apres:() => { S.svg.append(tx(170, 70, `De ${EURO(c)} à ${U + 1} € : ${100 - cc} centimes`, 'etiq', 18)); if(U < 4) S.svg.append(tx(170, 122, `De ${U + 1} € à 5 € : ${4 - U} €`, 'etiq', 18)); S.svg.append(tx(170, 216, bon, 'etiq', 42)); },
      oui:`Pour rendre la monnaie, on avance : jusqu’à l’euro suivant, puis jusqu’à 5 €. C’est une soustraction : 5 − ${EURO(c).replace(' €', '')} = ${bon.replace(' €', '')}.`}); },
    v => { if(v.c % 100 === 0) v.c += 20; }),
  /* 6. La soustraction posée : même règle, et on écrit le zéro. */
  sc([pList('q', 'Le calcul', ['2,5 − 1,25', '4,3 − 2,75', '6,1 − 0,45'])], (S, v) => { const [a, b] = v.q.split(' − '), F = {'2,5 − 1,25':['1,35', '1,3'], '4,3 − 2,75':['1,65', '2,45'], '6,1 − 0,45':['5,75', '6,55']}[v.q], bon = ecrisMil(mil(a) - mil(b), 2);
    return qcm(S, {q:`${a} − ${b} =`, opts:[bon, ...F], apres:() => posee(S, a, b, '−'), oui:`On met les virgules l’une sous l’autre. On écrit le zéro : ${a} = ${a}0. Puis on soustrait : ${bon}.`}); }),
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'🛒', q:'Courses : 2,95 € + 1,50 € + 0,80 €. Le total :', opts:['5,25 €', '4,125 €', '3,60 €'], oui:'À peu près 3 + 1,50 + 1 : dans les 5 €. Le total exact : 5,25 €.'});
    S.vide(); await qcm(S, {ico:'💶', q:'Tu as 10 €. Tu dépenses 6,45 €. Il te reste…', opts:['3,55 €', '4,55 €', '4,45 €'], oui:'De 6,45 à 7 : 0,55. De 7 à 10 : 3. Il te reste 3,55 €.'}); }
];
const DAV = [
  S => { const [a, b] = pick([[8, 6], [7, 9], [6, 5], [9, 4]]); return qcm(S, {q:`${dec(a)} + ${dec(b)} =`, opts:[dec(a + b), `0,${a + b}`, `0,${a}${b}`]}); },
  S => { const [a, b] = pick([['3,4', '1,25'], ['12,5', '0,75'], ['2,05', '1,5'], ['0,8', '2,45']]); return uneFois(S, aligne(S, a, b), `Pose ${a} + ${b} : place bien le nombre du bas.`); },
  S => { const [a, b, bon, f1, f2] = pick([['3,4', '1,25', '4,65', '1,59', '4,29'], ['2,5', '0,75', '3,25', '1,00', '2,80'], ['1,2', '0,35', '1,55', '0,47', '1,37']]); return qcm(S, {q:`${a} + ${b} =`, opts:[bon, f1, f2]}); },
  S => { const [B, c] = pick([[10, 630], [5, 270], [20, 1250], [10, 415]]); return qcm(S, {q:`Tu paies avec ${B} €. Ça coûte ${EURO(c)}. On te rend…`, opts:[EURO(100*B - c), EURO(100*B - c + 100), EURO((B - Math.floor(c/100))*100 + c % 100)]}); },
  S => { const [q, bon, f1, f2] = pick([['2,5 − 1,25', '1,25', '1,35', '1,3'], ['4,3 − 2,75', '1,55', '1,65', '2,45'], ['6,1 − 0,45', '5,65', '5,75', '6,55'], ['5 − 2,4', '2,6', '3,4', '3,6']]); return qcm(S, {q:q + ' =', opts:[bon, f1, f2]}); }
];
PLUS.push({id:'addvirgule', t:'Additionner avec la virgule', d:'0,7 + 0,5 = 1,2 · rendre la monnaie', scenes:CAV, defi:DAV, seuil:4,
  sait:['On ajoute les dixièmes avec les dixièmes, les centièmes avec les centièmes.', '10 dixièmes font 1 unité : 0,7 + 0,5 = 1,2. Pas 0,12.', 'Pour poser : les virgules l’une sous l’autre. On peut écrire un zéro : 2,5 = 2,50.', 'Rendre la monnaie : avancer jusqu’à l’euro suivant, puis jusqu’au billet.'],
  vie:'Dans ta vie : le total des courses, la monnaie qu’on te rend, ce qu’il reste sur ton compte.'});
VIE.push({ico:'🥖', q:'Une baguette à 1,20 € et un croissant à 1,10 €. Tu donnes 5 €. On te rend…', opts:['2,70 €', '3,70 €', '2,30 €'], dit:'1,20 + 1,10 = 2,30. De 2,30 à 5 : 2,70 €.'},
  {ico:'📏', q:'Tu mesures 1,48 m. Tu grandis de 0,07 m. Tu mesures…', opts:['1,55 m', '1,415 m', '2,18 m'], dit:'8 centièmes + 7 centièmes : 15 centièmes. 1,55 m.'});


/* ═════════ ADDITIONNER DES FRACTIONS ═════════
   Le fil : on ne peut compter ensemble que des parts de la même taille. D'abord la même coupe, ensuite on compte.
   L'erreur visée : 1/2 + 1/3 = 2/5 (on additionne les hauts et les bas). */
const lisF = t => t.split('/').map(Number);
/* la même coupe pour deux tablettes : un seul compteur. Une tablette ne se recoupe que si ça tombe juste. */
function memeCoupe(S, f1, f2){ const [a, b] = f1, [c, d] = f2, U = barre({x:20, y:44, w:250, h:58}), V = barre({x:20, y:150, w:250, h:58}), L = s('g'); let N = 1;
  S.svg.append(U.g, V.g, L); S.svg.classList.add('stable'); grosTraits(S, U, b); grosTraits(S, V, d);
  const une = (F, x, y, yy) => { const juste = N % y === 0, n = juste ? N : y, k = juste ? x*N/y : x; F.coupe(n); F.parts.forEach((q, i) => prendre(q, i < k)); L.append(fsvg(305, yy, k, n, 21)); if(!juste && N > 1) L.append(tx(145, yy + 52, `en ${N} : ça ne tombe pas juste`, 'etiq doux', 14)); };
  const maj = () => { L.textContent = ''; une(U, a, b, 68); une(V, c, d, 174); };
  const cp = S.compteur({min:1, max:12, val:1, mot:'parts dans chaque tablette', on:v => { N = v; maj(); }});
  const A = {N:() => N, pose(v){ cp.set(v); }, ok:() => N % b === 0 && N % d === 0, gagne(){ cp.set(ppcm(b, d)); }, rate(){ cp.set(b !== ppcm(b, d) ? b : d + 1); }, hasard(){ cp.set(1 + Math.floor(Math.random()*12)); }, fige(){ cp.bloque(true); }};
  S.at = A; return A; }
const CAF = [
  /* 1. Le pari : le piège 2/6. */
  S => qcm(S, {ico:'🍕', q:`Tu manges ${fr(1, 2)} pizza, puis encore ${fr(1, 4)} de pizza. En tout…`, opts:[fr(3, 4), fr(2, 6), fr(2, 4)],
    apres:() => { const P = pizza({cx:170, cy:145, r:112, n:4}); P.parts.forEach((q, i) => prendre(q, i < 3)); S.svg.append(P.g); },
    oui:`Un demi, c’est 2 quarts. 2 quarts + 1 quart : 3 quarts. ${fr(2, 6)} ? Impossible : c’est moins qu’un demi.`}),
  /* 2. Le geste : les mêmes parts, on les compte. */
  sc([p('b', 'Coupée en', 5, 10, 8), p('a', 'Déjà mangé', 1, v => v.b - 2, 2), p('c', 'On ajoute', 1, v => v.b - v.a, 3)], async (S, v) => { const {a, b, c} = v, F = B1(S, a, b);
    S.ask(`Tu as mangé ${frp(a, b, '.')} Mange encore ${fr(c, b)} : touche ${plu(c, 'part')}.`); await touchePour(S, [F], a + c); S.svg.classList.remove('touche'); S.cible = null;
    S.note(`${fr(a, b)} + ${fr(c, b)} = ${frp(a + c, b, '.')} Des ${PL(b)} plus des ${PL(b)} : on compte les parts. Le bas ne change pas.`); await S.suite(); }),
  /* 3. Des parts de tailles différentes : on recoupe d'abord. */
  sc([pList('q', 'Le calcul', ['1/2 + 1/4', '1/2 + 1/8', '1/3 + 1/6', '1/2 + 3/10'])], async (S, v) => { const [[a, b], [c, d]] = v.q.split(' + ').map(lisF), k = d/b; $('vif').className = 'gros';
    const A = recoupe(S, a, b, {but:k, max:6, lire:m => fr(a*m, b*m)});
    await essaie(S, A, {but:`Pour ajouter ${frp(c, d, ',')} recoupe ${fr(a, b)} en ${PL(d)}.`, nomme:() => `Là, ce sont des ${PL(b*A.k())}. Il faut des ${PL(d)}.`, indice:`${b} parts, et il en faut ${d} : chaque part en ${k} morceaux.`});
    S.note(`Les mêmes parts : on peut compter. <span class="nw">${fr(a, b)} + ${fr(c, d)} = ${fr(a*k, d)} + ${fr(c, d)} = ${frp(a*k + c, d, '.')}</span>`); await S.suite(); }),
  /* 4. Quand aucun bas ne va dans l'autre : une coupe qui marche pour les deux. */
  S => qcm(S, {q:`${fr(1, 2)} + ${fr(1, 3)} : des demis et des tiers. Quelle coupe marche pour les deux ?`, opts:['En 6 parts', 'En 5 parts', 'En 4 parts'],
    apres:() => { const [U, V] = B2(S, [3, 6], [2, 6]); grosTraits(S, U, 2); grosTraits(S, V, 3); },
    oui:`6 se partage en 2 et en 3. 3 sixièmes + 2 sixièmes : <span class="nw">${fr(1, 2)} + ${fr(1, 3)} = ${frp(5, 6, '.')}</span> Pas ${frp(2, 5, '.')}`}),
  /* 5. Le geste : il cherche lui-même la coupe commune. */
  sc([pList('q', 'Le calcul', ['1/3 + 1/4', '1/2 + 1/3', '1/2 + 2/5', '2/3 + 1/4', '1/4 + 1/6'])], async (S, v) => { const [[a, b], [c, d]] = v.q.split(' + ').map(lisF), A = memeCoupe(S, [a, b], [c, d]);
    await essaie(S, A, {but:`${fr(a, b)} + ${fr(c, d)} : trouve une coupe qui marche pour les deux.`, nomme:() => `En ${A.N()} parts : ça ne tombe pas juste pour ${A.N() % b ? fr(a, b) : fr(c, d)}.`, indice:`Cherche un nombre qui est dans la table de ${b} et dans la table de ${d}.`});
    const N = A.N(); S.note(`${N} est dans la table de ${b} et dans celle de ${d}. <span class="nw">${fr(a*N/b, N)} + ${fr(c*N/d, N)} = ${frp(a*N/b + c*N/d, N, '.')}</span> À l’école, on dit : mettre au même dénominateur.`); await S.suite(); }),
  /* 6. Soustraire : la même règle. */
  S => qcm(S, {ico:'🍕', q:`Il reste ${fr(3, 4)} de pizza. Tu en manges ${frp(1, 2, '.')} Il reste…`, opts:[fr(1, 4), fr(2, 2), fr(2, 4)],
    apres:() => { const P = pizza({cx:170, cy:145, r:104, n:4}); P.parts.forEach((q, i) => { prendre(q, i < 1); if(i === 1 || i === 2){ q.style.opacity = .35; P.sors(q); } }); S.svg.append(P.g); },
    oui:'Même règle : les mêmes parts d’abord. Un demi, c’est 2 quarts. 3 quarts − 2 quarts : 1 quart.'}),
  /* 7. La même coupe sert aussi à comparer. */
  S => qcm(S, {q:`Le plus grand : ${fr(2, 3)} ou ${fr(3, 4)} ?`, opts:[{h:fr(2, 3), v:'x'}, {h:fr(3, 4), v:'b'}], fixe:true,
    apres:() => { const [U, V] = B2(S, [8, 12], [9, 12]); grosTraits(S, U, 3); grosTraits(S, V, 4); },
    oui:'La même coupe pour les deux : en 12. 8 douzièmes contre 9 douzièmes. La même coupe sert aussi à comparer.'}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🚌', q:'Une demi-heure de bus, puis un quart d’heure à pied. En tout…', opts:['Trois quarts d’heure', 'Deux sixièmes d’heure', 'Une heure'], oui:'30 minutes + 15 minutes : 45 minutes. Un demi + un quart : trois quarts.'});
    S.vide(); await qcm(S, {ico:'🥛', q:`Recette : ${fr(1, 2)} L de lait et ${fr(1, 3)} L de crème. Ça tient dans un bol de 1 L ?`, opts:['Oui', 'Non'], bon:'Oui', oui:`${fr(1, 2)} + ${fr(1, 3)} = ${fr(5, 6)} : un peu moins de 1 L.`}); }
];
const DAF = [
  S => { const [a, c, b] = pick([[3, 2, 7], [2, 5, 9], [4, 3, 11], [3, 5, 13]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, b)} =`, opts:[fr(a + c, b), fr(a + c, 2*b), fr(a*c, b)]}); },
  S => { const [a, b, c, d, n] = pick([[1, 2, 1, 8, 5], [1, 2, 1, 4, 3], [1, 3, 1, 6, 3], [1, 2, 3, 10, 8]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(n, d), fr(a + c, b + d), fr(a + c, d)]}); },
  S => { const [a, b, c, d] = pick([[1, 2, 1, 3], [1, 3, 1, 4], [1, 2, 2, 5], [1, 4, 1, 6]]); return uneFois(S, memeCoupe(S, [a, b], [c, d]), `Trouve une coupe qui marche pour ${fr(a, b)} et ${frp(c, d, '.')}`); },
  S => { const [a, b, c, d, n, D] = pick([[1, 3, 1, 4, 7, 12], [1, 2, 1, 5, 7, 10], [2, 3, 1, 4, 11, 12], [1, 2, 1, 3, 5, 6]]); return qcm(S, {q:`${fr(a, b)} + ${fr(c, d)} =`, opts:[fr(n, D), fr(a + c, b + d), fr(a + c, b*d)]}); },
  S => { const [a, b, c, d, n, D] = pick([[5, 6, 1, 2, 1, 3], [3, 4, 1, 2, 1, 4], [7, 8, 1, 4, 5, 8], [9, 10, 1, 2, 2, 5]]); return qcm(S, {q:`${fr(a, b)} − ${fr(c, d)} =`, opts:[fr(n, D), fr(a - c, b - d), fr(a - c, b)]}); }
];
PLUS.push({id:'addfrac', t:'Additionner des fractions', d:'Un demi + un quart = trois quarts', scenes:CAF, defi:DAF, seuil:4,
  sait:['On ne compte ensemble que des parts de la même taille.', `Même bas : on additionne les hauts. ${fr(2, 8)} + ${fr(3, 8)} = ${fr(5, 8)}`, `Bas différents : d’abord la même coupe. ${fr(1, 2)} + ${fr(1, 3)} = ${fr(3, 6)} + ${fr(2, 6)} = ${fr(5, 6)}`, 'On n’additionne jamais les bas.', 'Soustraire et comparer : la même coupe d’abord, là aussi.'],
  vie:'Dans ta vie : une demi-heure plus un quart d’heure, les doses d’une recette, ce qu’il reste d’une pizza.'});
VIE.push({ico:'⏱️', q:'Un quart d’heure de vélo, puis une demi-heure de bus. En tout…', opts:['Trois quarts d’heure', 'Deux sixièmes d’heure', 'Une heure et quart'], dit:'15 minutes + 30 minutes : 45 minutes. Trois quarts d’heure.'},
  {ico:'🍕', q:'Tu manges un quart de pizza. Ton ami, la moitié. Il reste…', opts:[fr(1, 4), fr(2, 6), fr(3, 4)], dit:'Un quart + deux quarts : trois quarts. Il reste un quart.'});


/* ═════════ MULTIPLIER ═════════
   Le fil : « fois » veut dire « de ». Un tiers de un demi : on recoupe la moitié en 3. Le rectangle montre haut × haut et bas × bas.
   L'erreur visée : « multiplier, ça agrandit toujours ». */
/* le rectangle : b colonnes dont a en orange ; d rangées dont c prises. Les cases prises deux fois : c'est le produit.
   o.libre : il choisit le nombre de rangées (compteur) et touche les rangées. */
function rectFrac(S, o){ const {a, b} = o, X = 56, Y = 62, W = 234, H = 190, g = s('g', {class:'rectf'}); let d = o.d || 1, pris = new Set(Array.from({length:o.c || 0}, (_, i) => i)), libre = !!o.libre, cp = null; S.svg.append(g); g.classList.add('pubq'); g.__q = () => ({a:a*pris.size, b:b*d});
  const maj = () => { g.textContent = ''; const cw = W/b, rh = H/d;
    for(let r = 0; r < d; r++) for(let q = 0; q < b; q++){ const A1 = q < a, B1 = pris.has(r), c = s('rect', {x:X + q*cw, y:Y + r*rh, width:cw, height:rh, class:'rc' + (A1 && B1 ? ' deux' : A1 ? ' ca' : B1 ? ' cb' : '')}); if(libre) c.addEventListener('click', () => { if(!libre) return; pris.has(r) ? pris.delete(r) : pris.add(r); maj(); }); g.append(c); }
    g.append(s('rect', {x:X, y:Y, width:W, height:H, rx:3, class:'rcadre'}), fsvg(X + W*a/b/2, Y - 32, a, b, 17), s('path', {d:`M${X + 2},${Y - 6} h${W*a/b - 4}`, class:'racc h'}));
    if(d > 1 || pris.size) g.append(fsvg(X - 28, Y + H*pris.size/d/2 - 4, pris.size, d, 17), s('path', {d:`M${X - 6},${Y + 2} v${Math.max(0, H*pris.size/d - 4)}`, class:'racc b'}));
    if(o.lire) S.vif(o.lire(pris.size, d)); };
  if(libre){ S.svg.classList.add('touche', 'stable'); cp = S.compteur({min:1, max:6, val:1, mot:'rangées', on:v => { d = v; pris = new Set(); maj(); }}); } else maj();
  const A = {c:() => pris.size, d:() => d, pose(D, C){ cp.set(D); pris = new Set(Array.from({length:C}, (_, i) => i)); maj(); }, ok:() => d === o.but[1] && pris.size === o.but[0], gagne(){ A.pose(o.but[1], o.but[0]); }, rate(){ A.pose(o.but[1], o.but[0] > 1 ? o.but[0] - 1 : 2); }, hasard(){ const D = 1 + Math.floor(Math.random()*6); A.pose(D, Math.floor(Math.random()*(D + 1))); }, fige(){ libre = false; if(cp) cp.bloque(true); }};
  if(libre) S.at = A; return A; }
const CMU = [
  /* 1. Le pari : multiplier peut rendre plus petit. */
  S => qcm(S, {ico:'🍬', q:'Des bonbons à 20 € le kilo. Tu en prends 0,5 kg. Tu paies…', opts:['10 €', '100 €', '20,50 €'],
    apres:() => S.svg.append(tx(170, 80, '0,5 kg : un demi-kilo', 'etiq', 19), tx(170, 128, 'la moitié du prix', 'etiq', 19), tx(170, 216, '20 × 0,5 = 10', 'etiq', 36)),
    oui:'Un demi-kilo : la moitié du prix. Multiplier par un nombre plus petit que 1 : le résultat est plus petit.'}),
  /* 2. Un entier fois une fraction : on répète la même part. */
  sc([p('n', 'Nombre de jours', 2, 5, 3), p('b', 'Bas', 3, 6, 5), p('a', 'Haut', 1, v => v.b - 1, 2)], (S, v) => { const {n, a, b} = v;
    return qcm(S, {ico:'🥤', q:`Tu bois ${fr(a, b)} de litre par jour. En ${n} jours, combien de litres ?`, opts:[fr(n*a, b), fr(n*a, n*b), fr(a, n*b)],
      apres:() => { for(let i = 0; i < n; i++){ const F = barre({x:20, y:24 + i*50, w:240, h:36, n:b}); F.parts.forEach((q, j) => prendre(q, j < a)); S.svg.append(F.g, fsvg(300, 38 + i*50, a, b, 15)); } },
      oui:`${n} fois ${a} ${PL(b)} : ${n*a} ${PL(b)}. On multiplie le haut. Le bas ne change pas : ce sont toujours des ${PL(b)}.`}); }),
  /* 3. « De » veut dire « fois » : une part d'une part. */
  S => qcm(S, {ico:'🍫', q:`Il reste ${fr(1, 2)} tablette. Tu en manges ${frp(1, 3, '.')} C’est quelle part de la tablette entière ?`, opts:[fr(1, 6), fr(1, 5), fr(2, 5)],
    apres:() => rectFrac(S, {a:1, b:2, c:1, d:3}),
    oui:`La moitié, recoupée en 3 : chaque morceau est ${fr(1, 6)} de la tablette. « De » veut dire « fois » : <span class="nw">${fr(1, 3)} × ${fr(1, 2)} = ${frp(1, 6, '.')}</span>`}),
  /* 4. Le geste : il colorie une part d'une part. */
  sc([pList('q', 'Le calcul', ['2/3 de 3/4', '1/2 de 3/5', '3/4 de 1/2', '2/5 de 2/3'])], async (S, v) => { const [[c, d], [a, b]] = v.q.split(' de ').map(lisF);
    const A = rectFrac(S, {a, b, libre:true, but:[c, d]});
    await essaie(S, A, {but:`Colorie ${fr(c, d)} de ${frp(a, b, '.')}`, nomme:() => A.c() ? `Là, tu as pris ${fr(A.c(), A.d())} de la partie orange.` : 'Coupe en rangées avec + et −. Puis touche les rangées que tu prends.', indice:`${fr(c, d)} : coupe en ${plu(d, 'rangée')}, puis touche ${plu(c, 'rangée')}.`});
    S.note(`${c*a} cases foncées sur ${d*b} : <span class="nw">${fr(c, d)} × ${fr(a, b)} = ${frp(c*a, d*b, '.')}</span> Haut fois haut : ${c} × ${a}. Bas fois bas : ${d} × ${b}.`); await S.suite(); }),
  /* 5. La règle, sans geste. */
  S => qcm(S, {q:`${fr(2, 3)} × ${fr(4, 5)} =`, opts:[fr(8, 15), fr(6, 8), fr(8, 8)], apres:() => rectFrac(S, {a:4, b:5, c:2, d:3}),
    oui:'Haut fois haut : 2 × 4 = 8. Bas fois bas : 3 × 5 = 15. Pour multiplier, pas besoin de la même coupe.'}),
  /* 6. Avec des nombres à virgule. */
  async S => { await qcm(S, {q:'0,5 × 0,5 =', opts:['0,25', '2,5', '1'], apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, quart:true, n:25}).g), oui:'La moitié de la moitié : un quart. 0,25. Deux nombres plus petits que 1 : le résultat est encore plus petit.'});
    S.vide(); await qcm(S, {q:'0,1 × 0,1 =', opts:['0,01', '0,1', '1'], apres:() => S.svg.append(grille({x:70, y:40, c:200, niv:2, n:1}).g), oui:'Un dixième de un dixième : une seule case sur 100. 0,01.'}); },
  /* 7. Dans sa vie. */
  async S => { await qcm(S, {ico:'🏷️', q:'Soldes : −50 %. Puis encore −50 % sur le prix soldé. Tu paies…', opts:['Un quart du prix', 'Rien du tout', 'La moitié du prix'], oui:`La moitié de la moitié : <span class="nw">${fr(1, 2)} × ${fr(1, 2)} = ${frp(1, 4, '.')}</span> Ce n’est pas gratuit !`});
    S.vide(); await qcm(S, {ico:'🥛', q:`Recette pour 4 : ${fr(3, 4)} L de lait. Vous êtes 2. Il faut…`, opts:[fr(3, 8) + ' L', fr(3, 2) + ' L', fr(1, 4) + ' L'], oui:`La moitié de ${fr(3, 4)} : <span class="nw">${fr(1, 2)} × ${fr(3, 4)} = ${frp(3, 8, '.')}</span>`}); }
];
const DMU = [
  S => { const [n, a, b] = pick([[3, 2, 7], [4, 2, 9], [2, 3, 5], [5, 1, 6]]); return qcm(S, {q:`${n} × ${fr(a, b)} =`, opts:[fr(n*a, b), fr(n*a, n*b), fr(a, n*b)]}); },
  S => { const [d, b] = pick([[2, 4], [3, 2], [2, 5], [4, 3]]); return qcm(S, {q:`${fr(1, d)} de ${frp(1, b, ',')} c’est…`, opts:[fr(1, b*d), fr(1, b + d), fr(2, b + d)]}); },
  S => { const [c, d, a, b] = pick([[2, 3, 1, 2], [1, 2, 3, 4], [3, 4, 1, 3], [1, 3, 2, 5]]); return uneFois(S, rectFrac(S, {a, b, libre:true, but:[c, d]}), `Colorie ${fr(c, d)} de ${frp(a, b, '.')}`); },
  S => { const [a, b, c, d] = pick([[2, 3, 4, 5], [3, 4, 1, 2], [2, 5, 3, 7], [1, 3, 5, 6]]); return qcm(S, {q:`${fr(a, b)} × ${fr(c, d)} =`, opts:[fr(a*c, b*d), fr(a + c, b + d), fr(a*c, b + d)]}); },
  S => { const q = pick([{q:'0,2 × 0,3 =', o:['0,06', '0,6', '0,5']}, {q:'0,5 × 0,4 =', o:['0,2', '2', '0,9']}, {q:'8 × 0,5 =', o:['4', '40', '8,5']}, {q:'Soldes : −50 %, puis encore −50 %. Tu paies…', o:['Un quart du prix', 'Rien du tout', 'La moitié du prix']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'multiplier', t:'Multiplier', d:'La moitié d’un tiers · 20 × 0,5', scenes:CMU, defi:DMU, seuil:4,
  sait:[`3 × ${fr(2, 5)} = ${fr(6, 5)} : on multiplie le haut, le bas ne change pas.`, `« De » veut dire « fois » : ${fr(1, 3)} de ${fr(1, 2)} = ${fr(1, 3)} × ${fr(1, 2)} = ${fr(1, 6)}`, 'Deux fractions : haut fois haut, bas fois bas.', 'Multiplier par un nombre plus petit que 1 : le résultat est plus petit.'],
  vie:'Dans ta vie : un demi-kilo à 20 € le kilo, une recette pour deux fois moins de monde, deux réductions de suite.'});
VIE.push({ico:'🍬', q:'Des bonbons à 12 € le kilo. Tu en prends 0,5 kg. Tu paies…', opts:['6 €', '60 €', '12,50 €'], dit:'Un demi-kilo : la moitié de 12 €.'},
  {ico:'🍫', q:'Tu as une demi-tablette. Tu en donnes la moitié. Quelle part de la tablette entière ?', opts:[fr(1, 4), fr(2, 4), '1'], dit:'La moitié de la moitié : un quart.'});


/* ═════════ DIVISER ═════════
   Le fil : diviser, c'est demander « combien de fois ça rentre ? ». Combien de demis dans 3 ? 6.
   L'erreur visée : « diviser, ça rend toujours plus petit ». */
const CDI = [
  /* 1. Le pari. */
  S => qcm(S, {avant:() => [60, 170, 280].forEach(cx => S.svg.append(pizza({cx, cy:140, r:50, n:1}).g)), q:`3 pizzas. Chacun mange ${fr(1, 2)} pizza. Il y en a pour combien de personnes ?`, opts:['6', '1 et demi', '3'],
    apres:() => [60, 170, 280].forEach((cx, u) => { const P = pizza({cx, cy:140, r:50, n:2}); S.svg.append(P.g); P.parts.slice().sort((x, y) => x.cx - y.cx).forEach((q, i) => S.svg.append(tx(q.cx, q.cy + 7, 2*u + i + 1, 'numero', 20))); }),
    oui:`Combien de demis dans 3 ? 6. On écrit : 3 ÷ ${fr(1, 2)} = 6. Diviser, c’est demander : « combien de fois ça rentre ? »`}),
  /* 2. Le geste : il coupe et il compte. */
  sc([p('n', 'Tablettes', 1, 3, 2), p('b', 'Des morceaux de', 2, 6, 4, {aff:x => '1/' + x})], async (S, v) => { const {n, b} = v, Fs = Array.from({length:n}, (_, i) => barre({x:20, y:(n === 1 ? 110 : n === 2 ? 60 : 24) + i*88, w:300, h:60})); Fs.forEach(F => S.svg.append(F.g)); let k = 1; $('vif').className = 'gros';
    const cp = S.compteur({min:1, max:8, val:1, mot:'parts par tablette', on:x => { k = x; Fs.forEach(F => F.coupe(x)); S.vif(plu(n*x, 'morceau').replace(/morceaus$/, 'morceaux')); }});
    const A = {ok:() => k === b, gagne(){ cp.set(b); }, rate(){ cp.set(b === 2 ? 3 : b - 1); }, hasard(){ cp.set(1 + Math.floor(Math.random()*8)); }, fige(){ cp.bloque(true); }}; S.at = A;
    await essaie(S, A, {but:`Combien de ${PL(b)} dans ${plu(n, 'tablette')} ? Coupe pour voir.`, nomme:() => `Là, ce sont des ${k === 1 ? 'tablettes entières' : PL(k)}. Je veux des ${PL(b)}.`, indice:`Des ${PL(b)} : chaque tablette en ${b} parts.`});
    S.note(`${plu(n, 'tablette')}, ${b} ${PL(b)} dans chacune : ${n*b} ${PL(b)}. <span class="nw">${n} ÷ ${fr(1, b)} = ${n*b}.</span>`); await S.suite(); }),
  /* 3. Diviser par un quart, c'est multiplier par 4. */
  S => qcm(S, {q:`Diviser par ${frp(1, 4, ',')} c’est comme…`, opts:['Multiplier par 4', 'Diviser par 4', 'Enlever 4'],
    apres:() => { [50, 150].forEach(y => { const F = barre({x:20, y, w:300, h:60, n:4}); S.svg.append(F.g); }); S.svg.append(tx(170, 250, '2 tablettes : 2 × 4 quarts', 'etiq', 19)); },
    oui:`Dans 1 tablette : 4 quarts. Dans 2 tablettes : 2 × 4. Diviser par ${fr(1, 4)}, c’est multiplier par 4. On dit : 4 est l’inverse de ${frp(1, 4, '.')}`}),
  /* 4. L'inverse d'une fraction. */
  S => qcm(S, {q:`L’inverse de ${frp(2, 3, ',')} c’est…`, opts:[fr(3, 2), fr(1, 3), fr(2, 6)],
    oui:`L’inverse : on retourne la fraction. Un nombre fois son inverse, ça fait 1 : <span class="nw">${fr(2, 3)} × ${fr(3, 2)} = ${fr(6, 6)} = 1.</span>`}),
  /* 5. Une fraction divisée par une fraction : toujours « combien de fois ça rentre ». */
  S => qcm(S, {avant:() => B1(S, 3, 4), q:`${fr(3, 4)} de tablette. Tu fais des morceaux de ${frp(1, 8, '.')} Combien de morceaux ?`, opts:['6', '3', '24'],
    apres:() => { const F = B1(S, 6, 8); grosTraits(S, F, 4); F.parts.forEach((q, i) => { if(i < 6) S.svg.append(tx(q.cx, q.cy + 7, i + 1, 'numero', 20)); }); },
    oui:`Chaque quart : 2 huitièmes. 3 quarts : 6 huitièmes. <span class="nw">${fr(3, 4)} ÷ ${fr(1, 8)} = ${fr(3, 4)} × 8 = 6.</span>`}),
  /* 6. La règle. */
  S => qcm(S, {q:`Diviser par ${frp(2, 5, ',')} c’est multiplier par…`, opts:[fr(5, 2), fr(2, 5), '5'],
    oui:`Diviser par une fraction : multiplier par son inverse. <span class="nw">${fr(3, 4)} ÷ ${fr(2, 5)} = ${fr(3, 4)} × ${fr(5, 2)} = ${frp(15, 8, '.')}</span>`}),
  /* 7. Avec des nombres à virgule. */
  async S => { await qcm(S, {ico:'🎀', q:'Un ruban de 3 m. Tu coupes des morceaux de 0,5 m. Combien de morceaux ?', opts:['6', '1,5', '3,5'],
      apres:() => { marques(S, {max:3, n:2, pts:[]}); for(let i = 0; i < 6; i++) S.svg.append(s('rect', {x:32 + i*280/6, y:120, width:280/6 - 4, height:34, rx:6, class:'ruban'}), tx(30 + (i + .5)*280/6, 144, i + 1, 'numero', 18)); },
      oui:'3 ÷ 0,5 = 6. Diviser par 0,5, c’est multiplier par 2. Diviser par un nombre plus petit que 1 : le résultat est plus grand.'});
    S.vide(); await qcm(S, {q:'5 ÷ 0,1 =', opts:['50', '0,5', '5,1'], oui:'Combien de dixièmes dans 5 ? 10 dans chaque unité : 50.'}); },
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🥤', q:'Une bouteille de 1,5 L. Des verres de 0,25 L. Combien de verres ?', opts:['6', '4', '3'], oui:'Un quart de litre par verre : 4 verres par litre. 1,5 L : 6 verres.'});
    S.vide(); await qcm(S, {ico:'🍬', q:`${fr(1, 2)} kg de bonbons, en sachets de ${fr(1, 8)} kg. Combien de sachets ?`, opts:['4', '16', '2'], oui:`Un demi, c’est 4 huitièmes. <span class="nw">${fr(1, 2)} ÷ ${fr(1, 8)} = 4.</span>`}); }
];
const DDI = [
  S => { const [n, b] = pick([[3, 4], [2, 5], [4, 3], [5, 2]]); return qcm(S, {q:`${n} ÷ ${fr(1, b)} =`, opts:[String(n*b), fr(n, b), fr(1, n*b)]}); },
  S => { const [a, b, o] = pick([[2, 3, [fr(3, 2), fr(1, 3), fr(2, 6)]], [3, 5, [fr(5, 3), fr(1, 5), fr(3, 10)]], [1, 4, ['4', fr(1, 8), fr(4, 4)]], [5, 2, [fr(2, 5), fr(1, 2), fr(5, 4)]]]); return qcm(S, {q:`L’inverse de ${frp(a, b, ',')} c’est…`, opts:o}); },
  S => { const [a, b, d, r] = pick([[1, 2, 4, 2], [3, 4, 8, 6], [2, 3, 6, 4], [1, 2, 6, 3]]); return qcm(S, {q:`Combien de ${PL(d)} dans ${fr(a, b)} ?`, opts:[String(r), String(d), String(d*b)]}); },
  S => { const [a, b] = pick([[2, 5], [3, 4], [1, 3], [5, 6]]); return qcm(S, {q:`Diviser par ${frp(a, b, ',')} c’est multiplier par…`, opts:[a === 1 ? String(b) : fr(b, a), fr(a, b), a === 1 ? fr(1, 2*b) : String(b)]}); },
  S => { const q = pick([{q:'4 ÷ 0,5 =', o:['8', '2', '4,5']}, {q:'2 ÷ 0,1 =', o:['20', '0,2', '2,1']}, {q:'Une bouteille de 2 L. Des verres de 0,25 L. Combien de verres ?', o:['8', '4', '6']}, {q:'Un ruban de 6 m, en morceaux de 0,5 m. Combien de morceaux ?', o:['12', '3', '6,5']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'diviser', t:'Diviser', d:'Combien de demis dans 3 ?', scenes:CDI, defi:DDI, seuil:4,
  sait:['Diviser, c’est demander : « combien de fois ça rentre ? »', `3 ÷ ${fr(1, 2)} = 6 : il y a 6 demis dans 3.`, `L’inverse de ${fr(2, 3)}, c’est ${fr(3, 2)} : on retourne la fraction.`, 'Diviser par une fraction : multiplier par son inverse.', 'Diviser par un nombre plus petit que 1 : le résultat est plus grand.'],
  vie:'Dans ta vie : combien de verres dans une bouteille, combien de parts, combien de morceaux dans un ruban.'});
VIE.push({ico:'🥤', q:'Une bouteille de 1 L. Des verres de 0,25 L. Combien de verres ?', opts:['4', '25', '2'], dit:'Un quart de litre par verre : 4 verres dans 1 L.'},
  {ico:'🍕', q:'2 pizzas. Chacun en mange un quart. Pour combien de personnes ?', opts:['8', '2', '4'], dit:'4 quarts par pizza. 2 pizzas : 8 quarts.'});


/* ═════════ PROPORTIONS ═════════
   Le fil : « 2 fois plus de l'un, 2 fois plus de l'autre ». On passe par « pour 1 ».
   L'erreur visée : ajouter au lieu de multiplier (4 personnes → 200 g, donc 6 personnes → 202 g). */
/* un tableau à deux lignes : cols = [[haut, bas], …]. La dernière colonne est celle qu'on cherchait. */
function tabProp(S, noms, cols, o){ o = o || {}; const X = 112, W = 212, y = o.y || 96, cw = W/cols.length, g = s('g', {class:'tabp'}), f = x => String(x).replace('.', ',');
  noms.forEach((n, r) => g.append(s('rect', {x:14, y:y + r*56, width:X - 14, height:56, class:'tcn'}), tx(14 + (X - 14)/2, y + r*56 + 34, n, 'etiq', 14)));
  cols.forEach((c, i) => c.forEach((v, r) => g.append(s('rect', {x:X + i*cw, y:y + r*56, width:cw, height:56, class:'tcc' + (i === cols.length - 1 ? ' fin' : '')}), tx(X + (i + .5)*cw, y + r*56 + 36, f(v), 'etiq', 21))));
  if(o.titre) g.append(tx(170, y - 20, o.titre, 'etiq doux', 16)); S.svg.append(g); return g; }
const CPR = [
  /* 1. Le pari : ajouter ou multiplier ? */
  sc([p('n', 'Nombre de personnes', 6, 12, 6, {pas:2})], (S, v) => { const n = v.n;
    return qcm(S, {ico:'🥞', q:`Recette pour 4 personnes : 200 g de farine. Pour ${n} personnes ?`, opts:[`${50*n} g`, `${200 + n - 4} g`, `${n === 8 ? 600 : 400} g`],
      apres:() => tabProp(S, ['personnes', 'farine (g)'], [[4, 200], [1, 50], [n, 50*n]], {titre:'on passe par « pour 1 personne »'}),
      oui:`Pour 1 personne : 200 ÷ 4 = 50 g. Pour ${n} : ${n} × 50 = ${50*n} g. Ajouter ${n - 4} g ne marche pas : la pâte serait ratée.`}); }),
  /* 2. Le geste : le prix suit le poids. */
  sc([p('k', 'Prix du kilo (€)', 2, 4, 2), p('n', 'Nombre de kilos', 2, 6, 5)], async (S, v) => { const {k, n} = v; $('vif').className = 'gros';
    const A = ligne(S, {max:6, n:1, but:n, etiq:i => i + ' kg', lire:i => `${i} kg : ${k*i} €`});
    await essaie(S, A, {but:`Les pommes : ${k} € le kilo. Tu as ${k*n} €. Glisse : combien de kilos ?`, nomme:() => `${A.i()} kg, ça coûte ${k*A.i()} €. Tu as ${k*n} €.`, indice:`Chaque kilo en plus : ${k} € en plus.`});
    S.note(`${n} kg pour ${k*n} €. 2 fois plus de kilos : 2 fois plus cher. On dit : le prix est proportionnel au poids.`); await S.suite(); }),
  /* 3. Passer par l'unité. */
  sc([p('a', 'Kilos achetés', 2, 4, 3), p('u', 'Prix du kilo (€)', 2, 5, 2), p('b', 'Kilos voulus', 5, 9, 5)], (S, v) => { const {a, u, b} = v;
    return qcm(S, {ico:'🍊', q:`${a} kg d’oranges coûtent ${a*u} €. Combien coûtent ${b} kg ?`, opts:[`${b*u} €`, `${a*u + b - a} €`, `${b*a*u} €`],
      apres:() => tabProp(S, ['kilos', 'prix (€)'], [[a, a*u], [1, u], [b, b*u]], {titre:'d’abord le prix de 1 kg'}),
      oui:`D’abord 1 kg : ${a*u} ÷ ${a} = ${u} €. Puis ${b} kg : ${b} × ${u} = ${b*u} €.`}); }),
  /* 4. Tout n'est pas proportionnel. */
  S => qcm(S, {ico:'📏', q:'À 10 ans, Léa mesure 1,40 m. À 20 ans, elle mesurera…', opts:['On ne peut pas le calculer', '2,80 m', '1,50 m'],
    oui:'La taille ne double pas quand l’âge double. Tout n’est pas proportionnel. Il faut que « 2 fois plus » d’un côté donne « 2 fois plus » de l’autre.'}),
  /* 5. Un pourcentage : une proportion ramenée à 100. */
  S => qcm(S, {ico:'🚌', q:'18 élèves sur 30 viennent en bus. Ça fait…', opts:['60 %', '18 %', '48 %'],
    apres:() => tabProp(S, ['en bus', 'élèves'], [[18, 30], [6, 10], [60, 100]], {titre:'la même proportion, sur 100'}),
    oui:'18 sur 30, c’est comme 6 sur 10. Donc 60 sur 100 : 60 %. Un pourcentage, c’est une proportion ramenée à 100.'}),
  /* 6. L'échelle d'un plan. */
  S => qcm(S, {ico:'🗺️', q:'Sur un plan, 1 cm représente 2 m. La chambre mesure 2,5 cm sur le plan. En vrai…', opts:['5 m', '2,5 m', '4,5 m'],
    apres:() => tabProp(S, ['plan (cm)', 'en vrai (m)'], [[1, 2], [2, 4], [2.5, 5]], {titre:'tout est multiplié par 2'}),
    oui:'Toutes les longueurs sont multipliées par le même nombre. 2,5 × 2 = 5 m. C’est ça, une échelle.'}),
  /* 7. « 1 pour 4 » n'est pas « 1 sur 4 ». */
  S => qcm(S, {ico:'🧃', q:'Sirop : 1 dose de sirop pour 4 doses d’eau. Quelle part du verre est du sirop ?', opts:[fr(1, 5), fr(1, 4), fr(4, 5)],
    apres:() => { B1(S, 1, 5); S.svg.append(tx(170, 80, '1 dose de sirop + 4 doses d’eau', 'etiq', 17), tx(170, 226, '5 doses en tout', 'etiq', 19)); },
    oui:`1 + 4 = 5 doses en tout. Le sirop : ${fr(1, 5)} du verre. « 1 pour 4 » ne veut pas dire « 1 sur 4 ».`}),
  /* 8. La technique de l'école : le produit en croix. */
  S => qcm(S, {avant:() => tabProp(S, ['cahiers', 'prix (€)'], [[4, 10], [6, '?']]), garde:true, q:'4 cahiers coûtent 10 €. Et 6 cahiers ?', opts:['15 €', '12 €', '16 €'],
    oui:'Pour 1 cahier : 10 ÷ 4 = 2,50 €. Pour 6 : 6 × 2,50 = 15 €. À l’école, on dit « produit en croix » : 6 × 10 ÷ 4.'}),
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'🚗', q:'Une voiture fait 60 km en 1 heure. En 1 h 30, elle fait…', opts:['90 km', '61,30 km', '120 km'], oui:'Une heure et demie : 60 km + la moitié de 60 km. 90 km.'});
    S.vide(); await qcm(S, {ico:'🛒', q:'Le moins cher au kilo ?', opts:[{h:'500 g à 2 €', v:'x'}, {h:'1 kg à 3,50 €', v:'b'}], fixe:true, oui:'500 g à 2 € : ça fait 4 € le kilo. 1 kg à 3,50 € est moins cher.'}); }
];
const DPR = [
  S => { const [a, x, b, r, f1, f2] = pick([[4, 200, 6, 300, 202, 400], [2, 150, 6, 450, 154, 300], [4, 100, 10, 250, 106, 200], [3, 60, 5, 100, 62, 120]]); return qcm(S, {q:`Pour ${a} personnes : ${x} g de riz. Pour ${b} personnes ?`, opts:[`${r} g`, `${f1} g`, `${f2} g`]}); },
  S => { const [a, x, b, r, f1, f2] = pick([[3, 6, 5, 10, 8, 30], [2, 8, 5, 20, 11, 40], [4, 12, 3, 9, 11, 36], [5, 10, 8, 16, 13, 80]]); return qcm(S, {q:`${a} kg coûtent ${x} €. Combien coûtent ${b} kg ?`, opts:[`${r} €`, `${f1} €`, `${f2} €`]}); },
  S => { const q = pick([{q:'À 10 ans, Tom pèse 30 kg. À 30 ans, il pèsera…', o:['On ne peut pas le calculer', '90 kg', '50 kg']}, {q:'Une pizza cuit en 12 minutes. Dans un grand four, 3 pizzas ensemble cuisent en…', o:['12 minutes', '36 minutes', '4 minutes']}, {q:'À 2 ans, un enfant a 16 dents. À 4 ans, il en aura…', o:['On ne peut pas le calculer', '32 dents', '18 dents']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b, r] = pick([[18, 30, 60], [12, 20, 60], [15, 60, 25], [9, 45, 20], [40, 50, 80]]); return qcm(S, {q:`${a} élèves sur ${b} mangent à la cantine. Ça fait…`, opts:[`${r} %`, `${a} %`, `${b - a} %`]}); },
  S => { const q = pick([{q:'Sirop : 1 dose pour 3 doses d’eau. Quelle part du verre est du sirop ?', o:[fr(1, 4), fr(1, 3), fr(3, 4)]}, {q:'Plan : 1 cm représente 3 m. Un mur mesure 4 cm sur le plan. En vrai…', o:['12 m', '7 m', '4,3 m']}, {q:'Peinture : 2 pots de bleu pour 3 pots de blanc. Quelle part du mélange est bleue ?', o:[fr(2, 5), fr(2, 3), fr(3, 5)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'proportion', t:'Proportions', d:'Recette, prix au kilo, échelle', scenes:CPR, defi:DPR, seuil:4,
  sait:['Proportionnel : 2 fois plus de l’un, 2 fois plus de l’autre.', 'Pour calculer : passer par « pour 1 ».', 'On multiplie. On n’ajoute pas.', 'Un pourcentage : une proportion ramenée à 100.', '« 1 pour 4 » ne veut pas dire « 1 sur 4 ».'],
  vie:'Dans ta vie : adapter une recette, comparer des prix au kilo, lire un plan, doser un sirop.'});
VIE.push({ico:'🥞', q:'Crêpes pour 4 : 250 g de farine. Pour 8 personnes ?', opts:['500 g', '254 g', '1 000 g'], dit:'2 fois plus de monde : 2 fois plus de farine.'},
  {ico:'🛒', q:'Le moins cher au kilo ?', opts:[{h:'500 g à 1,50 €', v:'x'}, {h:'2 kg à 5 €', v:'b'}], fixe:true, dit:'2 kg à 5 € : 2,50 € le kilo. 500 g à 1,50 € : 3 € le kilo.'});


/* ═════════ EN DESSOUS DE ZÉRO : LES NOMBRES NÉGATIFS ═════════
   Le fil : la ligne continue à gauche de zéro. Additionner, c'est se déplacer. Plus à droite : plus grand.
   L'erreur visée : « −5 est plus grand que −2, parce que 5 est plus grand que 2 ». */
const rel = x => (x < 0 ? '−' : '') + String(Math.abs(x)).replace('.', ',');
/* la ligne avec des négatifs, déjà dessinée : des points, des sauts */
function axeR(S, min, max, o){ o = o || {}; const X0 = 30, W = 280, y = o.y || 180, px = v => X0 + W*(v - min)/(max - min), g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:y, x2:X0 + W + 8, y2:y, class:'axe'}));
  for(let v = min; v <= max; v++) g.append(s('line', {x1:px(v), y1:y - (v ? 9 : 15), x2:px(v), y2:y + (v ? 9 : 15), class:'tmaj'}), tx(px(v), y + 34, rel(v), 'etiq' + (v ? '' : ' fb'), max - min > 12 ? 12.5 : 14));
  S.svg.append(g);
  return {px, pt(v, lab, haut){ g.append(s('path', {d:`M${px(v)},${y - 14} l-9,-16 l18,0Z`, class:'marque'}), tx(px(v), y - 40 - (haut ? 26 : 0), lab === undefined ? rel(v) : lab, 'etiq', 19)); },
    saut(a, b, lab){ const x1 = px(a), x2 = px(b), hh = Math.min(64, 26 + Math.abs(x2 - x1)*.3), d = x2 > x1 ? 1 : -1; g.append(s('path', {d:`M${x1},${y - 62} Q${(x1 + x2)/2},${y - 62 - 2*hh} ${x2 - 3*d},${y - 64}`, class:'saut'}), s('path', {d:`M${x2},${y - 60} l${-11*d},-3 l${7*d},-9Z`, class:'marque'}), tx((x1 + x2)/2, y - 72 - hh, lab, 'etiq fh', 19)); }}; }
/* la même ligne, avec une flèche à glisser. o = {min, max, n (traits par unité), but, depart, lire} */
function ligneR(S, o){ const n = o.n || 1, T = (o.max - o.min)*n;
  const A = ligne(S, {max:o.max - o.min, n, but:Math.round((o.but - o.min)*n), etiq:i => i % n ? '' : rel(i/n + o.min), lire:o.lire ? i => o.lire(i/n + o.min) : null});
  S.svg.append(s('line', {x1:30 + 280*(-o.min)/(o.max - o.min), y1:143, x2:30 + 280*(-o.min)/(o.max - o.min), y2:177, class:'zero'}));
  A.pose(Math.round(((o.depart || 0) - o.min)*n)); A.val = () => A.i()/n + o.min; A.hasard = () => A.pose(Math.floor(Math.random()*(T + 1))); return A; }
const CRE = [
  /* 1. Le pari : la température passe sous zéro. */
  sc([p('t', 'Température de départ', 1, 4, 2), p('d', 'Elle baisse de', 5, 8, 5)], (S, v) => { const {t, d} = v;
    return qcm(S, {ico:'🌡️', q:`Il fait ${t} °C. La nuit, la température baisse de ${d} degrés. Il fait…`, opts:[`${rel(t - d)} °C`, `${d - t} °C`, '0 °C'],
      apres:() => { const L = axeR(S, -8, 5); L.pt(t); L.pt(t - d); L.saut(t, t - d, '− ' + d); },
      oui:`On passe zéro et on continue : −1, −2, −3… Il fait ${rel(t - d)} °C. Ce sont les nombres négatifs.`}); },
    v => { if(v.d <= v.t) v.d = v.t + 1; }),
  /* 2. Le geste : placer un nombre négatif. */
  sc([p('x', 'Le nombre', -6, -1, -4, {aff:rel})], async (S, v) => { const x = v.x; $('vif').className = 'gros'; const A = ligneR(S, {min:-6, max:6, but:x, lire:rel});
    await essaie(S, A, {but:`Place ${rel(x)} sur la ligne.`, nomme:() => `Là, c’est ${rel(A.val())}.`, indice:`Les nombres négatifs sont à gauche de zéro. ${rel(x)} : ${-x} pas vers la gauche.`});
    S.note(`${rel(x)} est à ${-x} pas de zéro, à gauche. ${-x} est à ${-x} pas de zéro, à droite. On dit : ${rel(x)} et ${-x} sont opposés.`); await S.suite(); }),
  /* 3. Comparer : le piège. */
  async S => { const dessin = () => { const L = axeR(S, -6, 6); L.pt(-5); L.pt(-2); };
    await qcm(S, {ico:'🥶', q:'Le plus froid : −5 °C ou −2 °C ?', opts:['−5 °C', '−2 °C'], bon:'−5 °C', apres:dessin, oui:'−5 °C : 5 degrés sous zéro. C’est plus froid que 2 degrés sous zéro.'});
    S.vide(); await qcm(S, {q:'Et le plus grand nombre : −5 ou −2 ?', opts:['−5', '−2'], bon:'−2', apres:dessin, oui:'Plus à droite sur la ligne : plus grand. −2 est plus grand que −5. Même si 5 est plus grand que 2.'}); },
  /* 4. L'opposé (et pas l'inverse). */
  S => qcm(S, {q:'L’opposé de 4, c’est…', opts:['−4', fr(1, 4), '0'], apres:() => { const L = axeR(S, -6, 6); L.pt(-4); L.pt(4); },
    oui:`L’opposé : à la même distance de zéro, de l’autre côté. À ne pas confondre avec l’inverse de 4, qui est ${frp(1, 4, '.')}`}),
  /* 5. Additionner, c'est avancer. */
  sc([p('a', 'Départ', -5, -1, -3, {aff:rel}), p('b', 'On avance de', 2, 8, 5)], async (S, v) => { const {a, b} = v; $('vif').className = 'gros'; const A = ligneR(S, {min:-6, max:6, but:a + b, depart:a, lire:rel});
    await essaie(S, A, {but:`Tu es à ${rel(a)}. Avance de ${b}. Où arrives-tu ?`, nomme:() => `Là, c’est ${rel(A.val())}. Pars de ${rel(a)}, et avance de ${b} pas vers la droite.`, indice:`De ${rel(a)} à 0 : ${-a} pas. Il en reste ${b + a >= 0 ? b + a : 0}.`});
    S.note(`${rel(a)} + ${b} = ${rel(a + b)}. Additionner un nombre positif : avancer vers la droite.`); await S.suite(); },
    v => { if(v.a + v.b > 6) v.b = 6 - v.a; }),
  /* 6. Ajouter un négatif, c'est reculer. */
  S => qcm(S, {ico:'💶', q:'Tu as 2 €. Tu dois 6 € à ton frère. Quand tu l’auras payé, il te restera…', opts:['−4 €', '4 €', '8 €'],
    apres:() => { const L = axeR(S, -6, 6); L.pt(2); L.pt(-4); L.saut(2, -4, '− 6'); },
    oui:'2 + (−6) = −4. Ajouter une dette, c’est reculer. Il te manque encore 4 €.'}),
  /* 7. Soustraire un négatif, c'est avancer. */
  S => qcm(S, {ico:'💳', q:'Ton compte est à −3 €. On t’efface une dette de 5 €. Ton compte passe à…', opts:['2 €', '−8 €', '−2 €'],
    apres:() => { const L = axeR(S, -6, 6); L.pt(-3); L.pt(2); L.saut(-3, 2, '+ 5'); },
    oui:'Enlever une dette, c’est gagner. −3 − (−5) = −3 + 5 = 2. Soustraire un nombre : ajouter son opposé.'}),
  /* 8. Les négatifs ont aussi des virgules et des fractions. */
  sc([pList('x', 'Le nombre', ['−1,5', '−2,5', '−0,5'])], async (S, v) => { const x = -parseFloat(v.x.slice(1).replace(',', '.')); $('vif').className = 'gros'; const A = ligneR(S, {min:-3, max:3, n:2, but:x, lire:rel});
    await essaie(S, A, {but:`Place ${v.x} sur la ligne.`, nomme:() => `Là, c’est ${rel(A.val())}.`, indice:`${v.x} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x))}, juste au milieu.`});
    S.note(`${v.x} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x))}. Les fractions aussi ont un opposé : l’opposé de ${fr(1, 2)}, c’est −${fr(1, 2)} = −0,5.`); await S.suite(); }),
  /* 8 bis. Multiplier par un négatif : plusieurs reculs. Puis « moins fois moins », par la suite qui continue. */
  async S => { await qcm(S, {ico:'💸', q:'Tu dois 2 € à 3 copains. Ton compte passe de 0 € à…', opts:['−6 €', '6 €', '−5 €'],
      apres:() => { const L = axeR(S, -8, 4); L.pt(0); L.pt(-6); L.saut(0, -2, '− 2'); L.saut(-2, -4, '− 2'); L.saut(-4, -6, '− 2'); },
      oui:'3 × (−2) = −6. Trois reculs de 2. Plus fois moins : moins.'});
    S.vide(); const suite = fin => () => [['3 × (−2) = −6', 0], ['2 × (−2) = −4', 0], ['1 × (−2) = −2', 0], ['0 × (−2) = 0', 0], ['(−1) × (−2) = ' + fin, 1]].forEach(([t, gras], i) => S.svg.append(tx(170, 62 + i*46, t, gras ? 'etiq fh' : 'etiq', gras ? 27 : 23)));
    await qcm(S, {q:'Regarde la suite. La dernière ligne donne…', opts:['2', '−2', '−3'], avant:suite('?'), apres:suite('2'),
      oui:'À chaque ligne, le résultat monte de 2 : −6, −4, −2, 0… puis 2. Moins fois moins : plus. Dans ta vie : on t’efface une dette de 2 €, tu gagnes 2 €.'});
    S.vide(); await qcm(S, {ico:'🤝', q:'Une dette de 6 €, partagée entre 3 amis. Chacun porte…', opts:['−2 €', '2 €', '−3 €'],
      apres:() => { const L = axeR(S, -8, 4); L.pt(-6); L.pt(-2); },
      oui:`−6 ÷ 3 = −2. Diviser suit la même règle des signes que multiplier. Et −${fr(6, 3)} est une fraction négative : elle vaut −2.`}); },
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'🛗', q:'Tu es au parking, étage −2. Tu montes de 5 étages. Tu arrives à l’étage…', opts:['3', '7', '−7'], oui:'−2 + 5 = 3. Deux étages pour revenir à zéro, puis encore 3.'});
    S.vide(); await qcm(S, {ico:'🌡️', q:'Le matin : −4 °C. L’après-midi : 6 °C. La température a monté de…', opts:['10 degrés', '2 degrés', '−10 degrés'], apres:() => { const L = axeR(S, -6, 6); L.pt(-4); L.pt(6); L.saut(-4, 6, '+ 10'); }, oui:'De −4 à 0 : 4 degrés. De 0 à 6 : 6 degrés. En tout : 10 degrés.'}); }
];
const DRE = [
  S => { const [t, d] = pick([[3, 7], [1, 4], [2, 8], [4, 5]]); return qcm(S, {q:`Il fait ${t} °C. La température baisse de ${d} degrés. Il fait…`, opts:[`${rel(t - d)} °C`, `${d - t} °C`, `${t + d} °C`]}); },
  S => { const x = pick([-5, -3, -2, -4]); return uneFois(S, ligneR(S, {min:-6, max:6, but:x}), `Place ${rel(x)} sur la ligne.`); },
  S => { const [a, b] = shuffle(pick([[-7, -3], [-1, -6], [-4, 2], [-8, -5]])); return qcm(S, {q:`Le plus grand nombre : ${rel(a)} ou ${rel(b)} ?`, opts:[rel(a), rel(b)], bon:rel(Math.max(a, b))}); },
  S => { const q = pick([{q:'−3 + 5 =', o:['2', '−8', '8']}, {q:'4 + (−7) =', o:['−3', '3', '11']}, {q:'−2 + (−4) =', o:['−6', '6', '2']}, {q:'−6 + 2 =', o:['−4', '4', '−8']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'3 − 8 =', o:['−5', '5', '11']}, {q:'−2 − (−6) =', o:['4', '−8', '−4']}, {q:'L’opposé de −7, c’est…', o:['7', fr(1, 7), '−7']}, {q:'Étage −3. Tu montes de 4 étages. Tu arrives à l’étage…', o:['1', '7', '−7']}]); return qcm(S, {q:q.q, opts:q.o}); }
  ,S => { const q = pick([{q:'3 × (−4) =', o:['−12', '12', '−1']}, {q:'(−2) × (−5) =', o:['10', '−10', '−7']}, {q:'−8 ÷ 2 =', o:['−4', '4', '−6']}, {q:'(−9) ÷ (−3) =', o:['3', '−3', '−12']}, {q:'5 × (−3) =', o:['−15', '15', '2']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'relatifs', t:'En dessous de zéro', d:'−3 °C · les nombres négatifs', scenes:CRE, defi:DRE, seuil:5,
  sait:['À gauche de zéro : les nombres négatifs. −1, −2, −3…', 'Plus à droite sur la ligne : plus grand. −2 est plus grand que −5.', '4 et −4 sont opposés : à la même distance de zéro.', 'Additionner, c’est se déplacer. Ajouter un négatif : reculer.', 'Multiplier, diviser : plus fois moins donne moins. Moins fois moins donne plus.', 'Soustraire un nombre, c’est ajouter son opposé.'],
  vie:'Dans ta vie : la température en hiver, un compte dans le rouge, les étages du parking.'});
VIE.push({ico:'🌡️', q:'Il fait 3 °C. La température baisse de 8 degrés. Il fait…', opts:['−5 °C', '5 °C', '11 °C'], dit:'3 − 8 : on passe sous zéro. −5 °C.'},
  {ico:'💳', q:'Ton compte est à 20 €. Tu paies 35 €. Ton compte passe à…', opts:['−15 €', '15 €', '55 €'], dit:'20 − 35 = −15. Tu dois 15 € à la banque.'});


/* ═════════ PUISSANCES DE 10 ═════════
   Le fil : l'exposant compte les glissades du glisse-nombre. Positif : vers la gauche. Négatif : vers la droite.
   L'erreur visée : 10³ = 30, et « 10⁻² est un nombre négatif ». */
const CPU = [
  /* 1. Le pari. */
  S => qcm(S, {q:'10³, c’est…', opts:['1 000', '30', '13'], apres:() => S.svg.append(tx(170, 90, '10 × 10 × 10', 'etiq', 30), tx(170, 160, '= 1 000', 'etiq', 40), tx(170, 220, '3 fois le nombre 10 · 3 zéros', 'etiq doux', 17)),
    oui:'10³ : on multiplie 10 par lui-même, 3 fois. Le petit 3 s’appelle l’exposant. Il compte les zéros.'}),
  /* 2. Le geste : l'exposant dit le nombre de glissades. */
  sc([pList('n', 'Le nombre', ['2,5', '0,48', '7', '1,25']), p('k', 'L’exposant', 2, 4, 3)], async (S, v) => { const {n, k} = v, A = glisseN(S, {n, but:k, puiss:true, g:6, dc:3});
    await essaie(S, A, {but:`Calcule ${n} × ${p10(k)}.`, nomme:() => `Là, c’est ${milliers(A.lit())}. L’exposant est ${k} : ${k} glissades vers la gauche.`, indice:`× ${p10(k)} : c’est × 10, ${k} fois de suite.`});
    S.note(`${n} × ${p10(k)} = ${milliers(dixK(n, k))}. L’exposant dit le nombre de glissades.`); await S.suite(); }),
  /* 3. L'exposant négatif : ce n'est pas un nombre négatif. */
  S => qcm(S, {q:'10⁻¹, c’est…', opts:['0,1', '−10', '−1'],
    oui:`Exposant négatif : on divise par 10. 10⁻¹ = ${fr(1, 10)} = 0,1 et 10⁻² = ${fr(1, 100)} = 0,01. Ce n’est pas un nombre négatif : c’est un petit nombre.`}),
  /* 4. Le geste, vers la droite. */
  sc([pList('n', 'Le nombre', ['45', '3', '128', '6,5']), p('k', 'L’exposant', -3, -1, -2, {aff:x => '−' + (-x)})], async (S, v) => { const {n, k} = v, A = glisseN(S, {n, but:k, puiss:true, g:4, dc:5});
    await essaie(S, A, {but:`Calcule ${n} × ${p10(k)}.`, nomme:() => `Là, c’est ${milliers(A.lit())}. Exposant ${rel(k)} : ${-k} glissade${k < -1 ? 's' : ''} vers la droite.`, indice:`× ${p10(k)} : c’est ÷ 10, ${-k} fois de suite.`});
    S.note(`${n} × ${p10(k)} = ${dixK(n, k)}. Exposant négatif : les chiffres glissent vers la droite.`); await S.suite(); }),
  /* 5. Kilo, méga, giga. */
  S => qcm(S, {ico:'📱', q:'Un téléphone de 128 Go. « Giga » veut dire…', opts:['Un milliard : 10⁹', 'Un million : 10⁶', 'Mille : 10³'],
    oui:'Kilo : 10³, mille. Méga : 10⁶, un million. Giga : 10⁹, un milliard. Dans l’autre sens, milli : 10⁻³, un millième.'}),
  /* 6. La notation scientifique : un seul chiffre avant la virgule. */
  sc([pList('n', 'Le nombre', ['32000', '4500', '150000', '0,0032'], '32000', milliers)], async (S, v) => { const n = v.n, A = glisseN(S, {n, but:'sci', sci:true, puiss:true, g:6, dc:4});
    await essaie(S, A, {but:`Écris ${milliers(n)} avec un seul chiffre avant la virgule.`, nomme:() => A.avant() ? `Là, il y a ${plu(A.avant(), 'chiffre')} avant la virgule. Il en faut un seul.` : 'Là, il y a zéro avant la virgule. Il faut un chiffre qui n’est pas zéro.', indice:'Fais glisser : le premier chiffre doit arriver dans la colonne des unités.'});
    S.note(`${milliers(n)} = ${A.lit()} × ${p10(-A.k())}. Un nombre entre 1 et 10, fois une puissance de 10 : c’est la notation scientifique.`); await S.suite(); }),
  /* 7. Les petits nombres. */
  S => qcm(S, {q:'La notation scientifique de 0,005, c’est…', opts:['5 × 10⁻³', '0,5 × 10⁻²', '5 × 10³'], oui:'5 millièmes : 5 × 10⁻³. Un petit nombre : un exposant négatif. Et un seul chiffre avant la virgule, pas zéro.'}),
  /* 8. Multiplier deux puissances. */
  S => qcm(S, {q:'10² × 10³ =', opts:['10⁵', '10⁶', '100⁵'], apres:() => S.svg.append(tx(170, 100, '100 × 1 000', 'etiq', 30), tx(170, 170, '= 100 000', 'etiq', 38), tx(170, 226, '2 zéros + 3 zéros : 5 zéros', 'etiq doux', 17)),
    oui:'2 glissades, puis 3 glissades : 5 glissades. On additionne les exposants. On ne les multiplie pas.'}),
  /* 9. Dans sa vie. */
  async S => { await qcm(S, {ico:'☀️', q:'La distance de la Terre au Soleil : 1,5 × 10⁸ km. C’est…', opts:['150 000 000 km', '15 000 000 km', '1 500 000 000 km'], oui:'8 glissades : 150 millions de kilomètres. La notation scientifique évite d’écrire tous les zéros.'});
    S.vide(); await qcm(S, {ico:'🦠', q:'Une bactérie mesure 2 × 10⁻⁶ m. C’est…', opts:['0,000002 m', '2 000 000 m', '0,0002 m'], oui:'6 glissades vers la droite : 2 millionièmes de mètre.'}); }
];
const DPU = [
  S => { const n = pick([2, 3, 4, 6]); return qcm(S, {q:`${p10(n)} =`, opts:[milliers(10**n), String(10*n), milliers(10**(n + 1))]}); },
  S => { const [n, k] = pick([['3,2', 2], ['0,47', 3], ['650', -2], ['8', -3], ['1,25', 4]]); return uneFois(S, glisseN(S, {n, but:k, muet:true, puiss:true, g:5, dc:4}), `Calcule ${n} × ${p10(k)}.`); },
  S => { const q = pick([{q:'10⁻² =', o:['0,01', '−100', '−20']}, {q:'10⁻³ =', o:['0,001', '−1 000', '−30']}, {q:'10⁻¹ =', o:['0,1', '−10', '−1']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'La notation scientifique de 7 300 :', o:['7,3 × 10³', '73 × 10²', '0,73 × 10⁴']}, {q:'La notation scientifique de 0,06 :', o:['6 × 10⁻²', '0,6 × 10⁻¹', '6 × 10²']}, {q:'La notation scientifique de 250 000 :', o:['2,5 × 10⁵', '25 × 10⁴', '2,5 × 10⁶']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'10³ × 10⁴ =', o:['10⁷', '10¹²', '100⁷']}, {q:'3 × 10⁶, c’est…', o:['3 millions', '3 milliards', '3 mille']}, {q:'« Kilo » veut dire…', o:['Mille : 10³', 'Un million : 10⁶', 'Cent : 10²']}, {q:'5 × 10⁻³ =', o:['0,005', '5 000', '0,0005']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'puissances', t:'Puissances de 10', d:'10³ = 1 000 · 10⁻² = 0,01', scenes:CPU, defi:DPU, seuil:4,
  sait:['10³ = 10 × 10 × 10 = 1 000. L’exposant compte les zéros.', 'Multiplier par 10³ : 3 glissades vers la gauche.', '10⁻² = 0,01. Exposant négatif : un petit nombre, pas un nombre négatif.', 'Notation scientifique : un seul chiffre avant la virgule. 32 000 = 3,2 × 10⁴', '10² × 10³ = 10⁵ : on additionne les exposants.'],
  vie:'Dans ta vie : les gigaoctets du téléphone, les distances dans l’espace, la taille d’un microbe.'});
VIE.push({ico:'💾', q:'Une clé USB de 64 Go. « Giga », c’est…', opts:['Un milliard', 'Un million', 'Mille'], dit:'Giga : 10⁹, un milliard.'},
  {ico:'🌍', q:'Sur Terre : environ 8 × 10⁹ habitants. C’est…', opts:['8 milliards', '8 millions', '80 milliards'], dit:'10⁹ : un milliard. 8 milliards.'});


/* ═════════ TOUT ENSEMBLE ═════════
   Le fil : plusieurs opérations dans le même calcul. L'ordre compte. Un problème long : une étape à la fois. */
const etapes = (S, L) => { const z = Math.min(21, ...L.map(t => 520/t.length)); L.forEach((t, i) => { const e = tx(170, 84 + i*46, t, 'etiq', z); if(i < L.length - 1) e.setAttribute('font-weight', 500); else e.setAttribute('fill', 'var(--accent)'); S.svg.append(e); }); };
const CBR = [
  /* 1. Le pari : la multiplication passe avant. */
  S => qcm(S, {ico:'🧾', q:'1 cahier à 2 € et 3 stylos à 4 €. Le total : 2 + 3 × 4 =', opts:['14', '20', '24'], apres:() => etapes(S, ['3 stylos à 4 € : 3 × 4 = 12', '1 cahier : 2', '2 + 12 = 14']),
    oui:'D’abord les stylos : 3 × 4 = 12. Puis 2 + 12 = 14. La multiplication passe avant l’addition.'}),
  /* 2. Les parenthèses passent en premier. */
  S => qcm(S, {q:'(2 + 3) × 4 =', opts:['20', '14', '24'], apres:() => etapes(S, ['la parenthèse : 2 + 3 = 5', '5 × 4 = 20']),
    oui:'Les parenthèses d’abord. L’ordre : 1. les parenthèses. 2. × et ÷. 3. + et −.'}),
  /* 3. Pareil avec des fractions. */
  S => qcm(S, {q:`${fr(1, 2)} + ${fr(1, 2)} × ${fr(1, 2)} =`, opts:[fr(3, 4), fr(1, 2), '1'],
    oui:`La multiplication d’abord : <span class="nw">${fr(1, 2)} × ${fr(1, 2)} = ${frp(1, 4, '.')}</span> Puis <span class="nw">${fr(1, 2)} + ${fr(1, 4)} = ${frp(3, 4, '.')}</span>`}),
  /* 4. Un problème à étapes. */
  S => qcm(S, {ico:'👖', q:'Un jean à 40 €, soldé à −25 %. Tu paies avec un billet de 50 €. On te rend…', opts:['20 €', '10 €', '15 €'],
    apres:() => etapes(S, ['25 % de 40 € : 10 €', 'prix soldé : 40 − 10 = 30 €', 'monnaie : 50 − 30 = 20 €']),
    oui:'Trois étapes : la réduction, le prix soldé, la monnaie. Écris chaque étape : c’est la moitié du travail.'}),
  /* 5. Les familles de nombres. */
  S => qcm(S, {q:'Lequel n’est pas un nombre décimal ?', opts:[fr(1, 3), fr(1, 4), fr(7, 10)],
    oui:`Un nombre décimal s’écrit avec une virgule, et il s’arrête : ${fr(1, 4)} = 0,25. Mais ${fr(1, 3)} = 0,333… ne s’arrête jamais. Lui ne s’écrit bien qu’en fraction.`}),
  /* 6. Deux fractions égales ? Les produits en croix. */
  S => qcm(S, {q:`${fr(6, 9)} et ${frp(10, 15, '.')} Le même nombre ?`, opts:['Oui', 'Non'], bon:'Oui', apres:() => etapes(S, ['6 × 15 = 90', '9 × 10 = 90', 'les mêmes : fractions égales']),
    oui:`Les deux se simplifient en ${frp(2, 3, '.')} Pour vérifier vite : les produits en croix. 6 × 15 et 9 × 10 donnent tous les deux 90.`}),
  /* 7. La racine carrée : le côté du carré. */
  sc([p('c', 'Côté du carré', 3, 9, 7)], (S, v) => { const c = v.c, u = 200/c, carre = () => { for(let i = 0; i < c*c; i++) S.svg.append(s('rect', {x:70 + (i % c)*u, y:44 + Math.floor(i/c)*u, width:u, height:u, class:'rc ca'})); };
    return qcm(S, {avant:carre, garde:true, q:`Un carré de ${c*c} carreaux. Combien de carreaux sur un côté ?`, opts:[String(c), String(c*c/2).replace('.', ','), String(c + 2)],
      oui:`${c} × ${c} = ${c*c}. On dit : la racine carrée de ${c*c}, c’est ${c}. On écrit √${c*c} = ${c}.`}); }),
  /* 8. Quand la racine ne tombe pas juste. */
  S => qcm(S, {q:'√20 est entre…', opts:['4 et 5', '9 et 11', '2 et 3'], apres:() => etapes(S, ['4 × 4 = 16', '5 × 5 = 25', '20 est entre 16 et 25']),
    oui:'√20 est entre 4 et 5. La calculatrice donne 4,47… et les chiffres ne s’arrêtent jamais.'}),
  /* 9. Un calcul comme au brevet. */
  S => qcm(S, {q:`${fr(2, 3)} + ${fr(1, 3)} × ${fr(5, 2)} =`, opts:[fr(3, 2), fr(5, 2), fr(7, 6)],
    oui:`La multiplication d’abord : <span class="nw">${fr(1, 3)} × ${fr(5, 2)} = ${frp(5, 6, '.')}</span> Puis <span class="nw">${fr(4, 6)} + ${fr(5, 6)} = ${fr(9, 6)} = ${frp(3, 2, '.')}</span> On simplifie à la fin.`})
];
const DBR = [
  S => { const q = pick([{q:'5 + 2 × 3 =', o:['11', '21', '10']}, {q:'10 − 2 × 4 =', o:['2', '32', '4']}, {q:'4 + 6 ÷ 2 =', o:['7', '5', '8']}, {q:'(4 + 6) ÷ 2 =', o:['5', '7', '8']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`${fr(1, 2)} + ${fr(1, 2)} × ${fr(1, 2)} =`, o:[fr(3, 4), fr(1, 2), '1']}, {q:`${fr(1, 4)} + ${fr(3, 4)} × 2 =`, o:[fr(7, 4), '2', fr(5, 4)]}, {q:`1 − ${fr(1, 2)} × ${fr(1, 2)} =`, o:[fr(3, 4), fr(1, 4), '0']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'Un pull à 60 €, soldé à −50 %. Tu paies avec 50 €. On te rend…', o:['20 €', '30 €', '10 €']}, {q:'3 cahiers à 2,50 € et 1 stylo à 1,50 €. Le total :', o:['9 €', '4 €', '12 €']}, {q:'Un jeu à 80 €, soldé à −25 %. Le prix soldé :', o:['60 €', '55 €', '20 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'Lequel n’est pas un nombre décimal ?', o:[fr(2, 3), fr(1, 2), fr(3, 10)]}, {q:'Lequel est un nombre décimal ?', o:[fr(3, 4), fr(1, 3), fr(2, 7)]}, {q:`${fr(3, 4)} et ${frp(4, 5, '.')} Le même nombre ?`, o:['Oui', 'Non'], bon:'Non'}, {q:`${fr(4, 6)} et ${frp(6, 9, '.')} Le même nombre ?`, o:['Oui', 'Non'], bon:'Oui'}]); return qcm(S, {q:q.q, opts:q.o, bon:q.bon}); },
  S => { const q = pick([{q:'√36 =', o:['6', '18', '9']}, {q:'√81 =', o:['9', '40,5', '8']}, {q:'√50 est entre…', o:['7 et 8', '24 et 26', '5 et 6']}, {q:'Un carré de 64 carreaux. Son côté :', o:['8', '32', '16']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'brevet', t:'Tout ensemble', d:'Priorités · problèmes à étapes · racine carrée', scenes:CBR, defi:DBR, seuil:4,
  sait:['L’ordre : 1. les parenthèses. 2. × et ÷. 3. + et −.', 'Un problème long : une étape à la fois, et on écrit chaque étape.', `${fr(1, 4)} = 0,25 est un nombre décimal. ${fr(1, 3)} = 0,333… n’en est pas un.`, '√49 = 7, parce que 7 × 7 = 49.'],
  vie:'Dans ta vie : un ticket de caisse, des soldes puis la monnaie, la surface d’une pièce.'});
VIE.push({ico:'🧾', q:'2 menus à 9 € et 1 dessert à 4 €. Le total :', opts:['22 €', '15 €', '26 €'], dit:'D’abord 2 × 9 = 18. Puis 18 + 4 = 22 €.'},
  {ico:'🏷️', q:'Des baskets à 80 €, soldées à −25 %. Tu paies…', opts:['60 €', '55 €', '20 €'], dit:'Un quart de 80 € : 20 €. 80 − 20 = 60 €.'});


/* ═════════ LE CHEMIN ═════════ */
const CH = [
  {id:'part', t:'Une part', d:'Un quart, c’est quoi ?', scenes:C1, defi:D1, seuil:4,
    sait:[`${fr(1, 4)} : <b>1 part</b>, quand on coupe en <b>4 parts égales</b>.`, 'Plus le nombre du bas est grand, plus la part est petite.', '4 morceaux pas égaux : ce ne sont pas des quarts.'],
    vie:'Dans ta vie : un quart d’heure, une demi-heure, la moitié d’une pizza.'},
  {id:'parts', t:'Plusieurs parts', d:'Trois quarts, cinq quarts', scenes:C2, defi:D2, seuil:5,
    sait:[`${fr(3, 4)} : le bas dit <b>quelles parts</b> (des quarts). Le haut dit <b>combien</b> (3).`, `${fr(4, 4)} = 1 : toutes les parts, c’est l’objet entier.`, `${fr(5, 4)} : plus que 1. Il faut un deuxième objet.`, 'Les mots de l’école : en bas, le dé<b>nom</b>inateur. En haut, le <b>num</b>érateur.'],
    vie:'Dans ta vie : trois quarts d’heure, un litre et demi, deux tiers du trajet.'},
  {id:'egal', t:'Même quantité, autre nom', d:'Un demi = deux quarts', scenes:C3, defi:D3, seuil:4,
    sait:[`${fr(1, 2)} = ${fr(2, 4)} = ${fr(4, 8)} : plusieurs noms, une seule quantité.`, 'On multiplie le haut et le bas par le même nombre : la quantité ne change pas.', `Simplifier, c’est recoller les parts : on divise le haut et le bas par le même nombre. ${fr(8, 12)} = ${fr(2, 3)}`, 'Quand on ne peut plus recoller : la fraction est irréductible.'],
    vie:'Dans ta vie : 2 quarts d’heure, c’est une demi-heure. 4 parts sur 8, c’est la moitié de la pizza.'},
  {id:'comparer', t:'Qui est le plus grand ?', d:'Comparer sans dessin', scenes:C4, defi:D4, seuil:5,
    sait:['Premier repère : la moitié. La moitié du bas, c’est combien ?', 'Deuxième repère : si le haut dépasse le bas, c’est plus que 1.', 'Une fraction est un endroit sur la ligne. Plus à droite : plus grand.', `Encadrer : ${fr(11, 4)} est entre 2 et 3, car 8 quarts font 2 et 12 quarts font 3.`, 'De gros nombres ne font pas une grosse fraction.'],
    vie:'Dans ta vie : ai-je assez de lait pour la recette ? Qui a mangé le plus ?'},
  {id:'virgule', t:'La virgule arrive', d:'Un dixième = 0,1', scenes:C5, defi:D5, seuil:4,
    sait:[`Un dixième : ${fr(1, 10)} = 0,1`, 'Avant la virgule : les unités entières. Après : les dixièmes.', `0,5 = ${fr(5, 10)} = ${fr(1, 2)} : la moitié.`, 'Pour comparer : d’abord les unités entières.'],
    vie:'Dans ta vie : 7,4 cm sur la règle, une bouteille de 1,5 L, 37,5° de fièvre.'},
  {id:'centimes', t:'Les centimes', d:'0,25 € · 0,5 = 0,50', scenes:C6, defi:D6, seuil:4,
    sait:['1 centime : 1 centième d’euro. 0,01 €', '0,5 = 0,50 : un zéro à la fin ne change rien.', '0,3 est plus grand que 0,25 : 30 centimes contre 25.', `0,25 = ${fr(1, 4)} · 0,50 = ${fr(1, 2)} · 0,75 = ${fr(3, 4)}`],
    vie:'Dans ta vie : tous les prix. 1,45 € est moins cher que 1,5 €.'},
  {id:'milliemes', t:'Les millièmes', d:'1 gramme = 0,001 kg', scenes:CM, defi:DM, seuil:4,
    sait:['1 gramme : 1 millième de kilo. 0,001 kg', '0,125 kg : 1 dixième, 2 centièmes, 5 millièmes. 125 grammes.', '0,5 = 0,50 = 0,500 : les zéros à la fin ne changent rien.', 'Pour comparer : le même nombre de chiffres après la virgule.', 'Entre deux nombres à virgule, il y en a toujours un autre.'],
    vie:'Dans ta vie : la balance de cuisine, une canette de 0,33 L, le prix de l’essence.'},
  {id:'pourcent', t:'Les pourcentages', d:'50 % = la moitié', scenes:C7, defi:D7, seuil:4,
    sait:['« Pour cent » veut dire « sur 100 ».', `50 % = ${fr(1, 2)} · 25 % = ${fr(1, 4)} · 75 % = ${fr(3, 4)} · 10 % = ${fr(1, 10)}`, '0,5 = 50 %. 0,25 = 25 %.', '−25 % : on enlève un quart du prix.'],
    vie:'Dans ta vie : la batterie, les soldes, un téléchargement.'},
  {id:'quantite', t:'Une part de quelque chose', d:'Trois quarts de 20 € · soldes', scenes:C8, defi:D8, seuil:4,
    sait:[`${fr(1, 4)} de 20 : on partage 20 en 4.`, `${fr(3, 4)} de 20 : on partage en 4, puis on prend 3 parts.`, `3 pizzas pour 4 : chacun a ${fr(3, 4)} de pizza.`, 'Prix soldé : le prix, moins la réduction.'],
    vie:'Dans ta vie : une recette, un pourboire, des soldes, un partage entre amis.'},
  {id:'vie', t:'Dans la vraie vie', d:'Le bilan : 8 situations au hasard, sans aide', scenes:[], defi:() => tireVie().map(q => S => qcm(S, q)), seuil:6, titre:'Bilan réussi. Tu sais te servir :',
    sait:['des fractions,', 'des nombres à virgule,', 'des pourcentages.'], vie:'Dans ta vie : les prix, les recettes, l’heure, la batterie, les partages.'}
];

/* ═════════ DES ENTIERS ET UN RESTE : 7/2 = 3 + 1/2 ═════════
   Le fil : une fraction plus grande que 1 cache des unités entières. On les sort, il reste un morceau.
   Puis : entre deux fractions, il y en a toujours une autre (on recoupe).
   Les erreurs visées : « 7/2, c'est 7,2 » ; « entre 1/2 et 3/4 il n'y a rien ». */
/* des tablettes empilées : a parts prises, chaque tablette coupée en b */
function pile(S, a, b, o){ o = o || {}; const n = Math.max(1, Math.ceil(a/b)), h = Math.min(50, (o.h || 196)/n - 12), g = s('g', {class:'pubq'}), Fs = [];
  for(let u = 0; u < n; u++){ const F = barre({x:40, y:(o.y || 34) + u*(h + 12), w:260, h, n:b}); F.parts.forEach((part, i) => prendre(part, u*b + i < a)); g.append(F.g); Fs.push(F); }
  g.__q = () => ({a, b}); S.svg.append(g); return Fs; }
const CMX = [
  /* 1. Le pari : 7 demis, ça fait combien de tablettes ? */
  S => qcm(S, {ico:'🍫', q:'7 demi-tablettes de chocolat. Ça fait…', opts:['3 tablettes et demie', '7 tablettes', '2 tablettes et 7 morceaux'],
    apres:() => pile(S, 7, 2),
    oui:`2 demis font 1 tablette entière. Dans 7 demis : 3 tablettes, et il reste 1 demi. ${fr(7, 2)} = 3 + ${frp(1, 2, '.')}`}),
  /* 2. Le geste : avancer de demi en demi. Les tablettes se remplissent au-dessus de la ligne. */
  sc([p('a', 'Combien de demis', 3, 7, 7)], async (S, v) => { const a = v.a, q = Math.floor(a/2); $('vif').className = 'gros';
    const A = ligne(S, {max:4, n:2, but:a, barre:true, lire:i => plu(i, 'demi')});
    await essaie(S, A, {but:`Avance jusqu’à ${fr(a, 2)}.`, nomme:() => `Là : ${plu(A.i(), 'demi')}. Il en faut ${a}.`, indice:`Compte les demis un par un, depuis 0. Il en faut ${a}.`});
    S.note(`${fr(a, 2)} = ${q} + ${frp(1, 2, ' :')} ${plu(q, 'tablette')} ${q > 1 ? 'entières' : 'entière'}, et un demi. Sur la ligne : entre ${q} et ${q + 1}.`); await S.suite(); },
    v => { if(v.a % 2 === 0) v.a++; }),
  /* 3. Dans l'autre sens : des entiers et un reste → une seule fraction. */
  S => qcm(S, {ico:'🍫', q:'2 tablettes entières et 3 quarts. En quarts, ça fait…', opts:[fr(11, 4), fr(5, 4), fr(23, 4)],
    apres:() => pile(S, 11, 4),
    oui:`1 tablette : 4 quarts. 2 tablettes : 8 quarts. Plus 3 quarts : 11 quarts. 2 + ${fr(3, 4)} = ${frp(11, 4, '.')}`}),
  /* 4. La méthode : combien de fois le bas dans le haut ? */
  S => qcm(S, {q:`${fr(17, 5)}, c’est…`, opts:[`3 + ${fr(2, 5)}`, '17,5', `5 + ${fr(2, 17)}`],
    apres:() => pile(S, 17, 5),
    oui:`Dans 17, combien de fois 5 ? 3 fois (ça fait 15). Il reste 2. Donc 3 entiers et 2 cinquièmes. Et pas 17,5 : le trait de fraction n’est pas une virgule.`}),
  /* 5. Encadrer : entre quels entiers ? */
  S => qcm(S, {q:`${fr(22, 7)} est entre…`, opts:['3 et 4', '2 et 3', '22 et 23'],
    apres:() => marques(S, {max:4, n:7, pts:[[22, '22/7']]}),
    oui:`3 × 7 = 21 et 4 × 7 = 28. 22 septièmes : juste après 3. ${fr(22, 7)} = 3 + ${frp(1, 7, '.')}`}),
  /* 6. Le pari : y a-t-il quelque chose entre deux fractions ? */
  S => qcm(S, {q:`Entre ${fr(1, 2)} et ${fr(3, 4)}, y a-t-il une autre fraction ?`, opts:['Oui, autant qu’on veut', 'Non, aucune', 'Une seule'],
    apres:() => marques(S, {max:1, n:8, pts:[[4, '4/8'], [5, '5/8'], [6, '6/8']]}),
    oui:`En huitièmes : ${fr(1, 2)} = ${fr(4, 8)} et ${fr(3, 4)} = ${frp(6, 8, '.')} Entre les deux : ${frp(5, 8, '.')} Recoupe encore : il y en a d’autres. Toujours.`}),
  /* 7. Le geste : en trouver une. */
  async S => { $('vif').className = 'gros'; const A = ligne(S, {max:1, n:8, but:5, lire:i => fr(i, 8)});
    await essaie(S, A, {but:`Place une fraction entre ${fr(1, 2)} et ${frp(3, 4, '.')}`, nomme:() => `Là, c’est ${frp(A.i(), 8, '.')} ${A.i() <= 4 ? 'Pas plus que un demi.' : 'Pas moins que trois quarts.'}`,
      indice:`${fr(1, 2)} = ${fr(4, 8)} et ${fr(3, 4)} = ${frp(6, 8, '.')} Entre 4 et 6 huitièmes…`});
    S.note(`${fr(5, 8)} est entre ${fr(4, 8)} et ${frp(6, 8, '.')} Pour trouver une fraction entre deux autres : la même coupe, plus fine.`); await S.suite(); },
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'⏰', q:'Tu attends 5 quarts d’heure. C’est…', opts:['1 heure et quart', '5 heures', '1 heure 5 minutes'], oui:`4 quarts d’heure font 1 heure. Il en reste 1 : un quart d’heure. ${fr(5, 4)} = 1 + ${frp(1, 4, '.')}`});
    S.vide(); await qcm(S, {ico:'🥛', q:'Une recette demande 3 demi-litres de lait. C’est…', opts:['1 litre et demi', '3 litres', '3,2 litres'], oui:`2 demi-litres font 1 litre. Il en reste 1. ${fr(3, 2)} L = 1 L + ${fr(1, 2)} L.`}); }
];
const DMX = [
  S => { const [a, b, q, r] = pick([[9, 2, 4, 1], [7, 3, 2, 1], [11, 4, 2, 3], [13, 5, 2, 3]]); return qcm(S, {q:`${fr(a, b)}, c’est…`, opts:[`${q} + ${fr(r, b)}`, `${a},${b}`, `${b} + ${fr(r, a)}`]}); },
  S => { const [q, r, b] = pick([[3, 1, 4], [2, 2, 3], [1, 3, 5], [2, 1, 2]]); return qcm(S, {q:`${q} + ${fr(r, b)}, en une seule fraction :`, opts:[fr(q*b + r, b), fr(q + r, b), fr(q*10 + r, b)]}); },
  S => { const a = pick([3, 5, 7]); return uneFois(S, ligne(S, {max:4, n:2, but:a}), `Place ${fr(a, 2)} sur la ligne.`); },
  S => { const [a, b, q] = pick([[17, 5, 3], [23, 4, 5], [10, 3, 3], [19, 6, 3]]); return qcm(S, {q:`${fr(a, b)} est entre…`, opts:[`${q} et ${q + 1}`, `${q - 1} et ${q}`, `${a} et ${a + 1}`]}); },
  S => { const q = pick([{q:`Une fraction entre ${fr(1, 4)} et ${fr(1, 2)} :`, o:[fr(3, 8), fr(5, 8), fr(1, 8)]}, {q:`Une fraction entre ${fr(1, 2)} et 1 :`, o:[fr(3, 4), fr(1, 4), fr(5, 4)]}, {q:`Une fraction entre ${fr(1, 3)} et ${fr(2, 3)} :`, o:[fr(1, 2), fr(1, 6), fr(5, 6)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'mixte', t:'Des entiers et un reste', d:'7 demis = 3 et demi · entre deux fractions', scenes:CMX, defi:DMX, seuil:4,
  sait:[`Plus grand que 1 : on sort les unités entières. ${fr(7, 2)} = 3 + ${fr(1, 2)}`, 'Combien de fois le bas dans le haut ? Le reste va en haut.', `Dans l’autre sens : 2 + ${fr(3, 4)} = ${fr(8, 4)} + ${fr(3, 4)} = ${fr(11, 4)}`, `${fr(7, 2)} n’est pas 7,2. Le trait de fraction n’est pas une virgule.`, 'Entre deux fractions, il y en a toujours une autre : on recoupe plus fin.'],
  vie:'Dans ta vie : cinq quarts d’heure, trois demi-litres, une pizza et demie.'});
VIE.push({ico:'⏰', q:'7 quarts d’heure de film. C’est…', opts:['1 h 45', '7 heures', '1 h 7 min'], dit:'4 quarts : 1 heure. Il reste 3 quarts d’heure : 45 minutes.'},
  {ico:'🍕', q:'9 parts de pizza. Chaque pizza a 4 parts. Il faut commander…', opts:['3 pizzas', '2 pizzas', '9 pizzas'], dit:'9 quarts : 2 pizzas entières et 1 part. Il en faut une 3e.'});

/* ═════════ ÇA MONTE, ÇA BAISSE : LES POURCENTAGES QUI CHANGENT UN PRIX ═════════
   Le fil : le prix de départ, c'est 100 %. Augmenter de 20 %, c'est en avoir 120 % : × 1,2. Baisser de 20 % : il en reste 80 %, × 0,8.
   Les erreurs visées : « + 10 % = + 10 € » ; « + 50 % puis − 50 %, on revient au départ » ; calculer sur le mauvais prix. */
/* le prix comme une tablette : 100 % en orange, la hausse en violet (ou la baisse en blanc). N = le prix de départ, en euros. */
function evo(S, pct, N){ const g = Math.abs(pct) % 10 ? 25 : 10, U = 100/g, k = Math.abs(pct)/g, haut = pct > 0, n = haut ? U + k : U, F = barre({x:20, y:112, w:300, h:64, n}); S.svg.append(F.g);
  F.parts.forEach((part, i) => { prendre(part, haut || i < U - k); if(haut && i >= U) part.classList.add('ajout'); });
  const xm = 20 + 300*(haut ? U : U - k)/n, eur = x => nbT(String(Math.round(x*100)/100).replace('.', ',')) + ' €', mot = (haut ? '+ ' : '− ') + Math.abs(pct) + ' %';
  S.svg.append(tx((20 + xm)/2, 98, haut ? '100 %' : (100 + pct) + ' %', 'etiq', 18), tx(Math.min(300, (xm + 320)/2), 98, mot, 'etiq ' + (haut ? 'fc' : 'doux'), 18));
  if(N) S.svg.append(tx((20 + xm)/2, 208, eur(haut ? N : N*(100 + pct)/100), 'etiq', 18), tx(Math.min(300, (xm + 320)/2), 208, (haut ? '+ ' : '− ') + eur(N*Math.abs(pct)/100), 'etiq ' + (haut ? 'fc' : 'doux'), 18));
  return F; }
const fleches = (S, L) => L.forEach((t, i) => S.svg.append(tx(170, 70 + i*52, t, i % 2 ? 'etiq doux' : 'etiq', i % 2 ? 19 : 28)));
/* Une chaîne : des nombres reliés par des flèches. ops = au-dessus des flèches, sous = en dessous. o = {y, inv (flèches vers la gauche), z} */
const maillons = (S, vals, ops, sous, o) => { o = o || {}; const y = o.y || 150, n = vals.length, pasX = n > 2 ? 116 : 150, z = o.z || 22, g = s('g', {class:'chaine'});
  vals.forEach((v, i) => { const x = 170 + (i - (n - 1)/2)*pasX; g.append(tx(x, y + z*.36, v, 'etiq', z));
    if(i < n - 1){ const xm = x + pasX/2, x1 = xm - 13, x2 = xm + 11, d = o.inv ? -1 : 1, xa = o.inv ? x1 : x2;
      g.append(s('line', {x1, y1:y, x2, y2:y, class:'axe'}), s('path', {d:`M${xa + 4*d},${y} l${-10*d},-6 l0,12Z`, class:'marque'}), tx(xm, y - 18, ops[i], 'etiq fc', 16));
      if(sous && sous[i]) g.append(tx(xm, y + 32, sous[i], 'etiq doux', 14)); } });
  S.svg.append(g); return g; };
const CEV = [
  /* 1. Le pari : + 10 %, ce n'est pas + 10 €. */
  S => qcm(S, {ico:'👖', q:'Un jean coûte 40 €. Son prix augmente de 10 %. Nouveau prix :', opts:['44 €', '50 €', '40,10 €'],
    apres:() => evo(S, 10, 40),
    oui:'10 % de 40 € : un dixième, 4 €. On les ajoute : 44 €. « + 10 % » ne veut pas dire « + 10 € ».'}),
  /* 2. D'un seul coup : 100 % + 10 % = 110 %. */
  S => qcm(S, {q:'Augmenter de 10 %, c’est multiplier par…', opts:['1,1', '0,1', '10'],
    apres:() => evo(S, 10),
    oui:'On garde tout le prix (100 %) et on ajoute 10 % : 110 %. Et 110 % = 1,10. Donc 40 × 1,1 = 44. Un seul calcul.'}),
  /* 3. La baisse : ce qui reste. */
  S => qcm(S, {ico:'🎧', q:'Un casque à 60 €. Soldes : − 20 %. Nouveau prix :', opts:['48 €', '40 €', '58 €'],
    apres:() => evo(S, -20, 60),
    oui:'20 % de 60 € : 12 €. 60 − 12 = 48 €. D’un seul coup : il reste 80 % du prix, donc 60 × 0,8 = 48.'}),
  /* 4. Le bon multiplicateur. */
  S => tours(S, [{q:'Baisser de 25 %, c’est multiplier par…', o:['0,75', '0,25', '1,25'], p:-25, oui:'On enlève 25 % : il reste 75 %. 75 % = 0,75.'},
    {q:'Augmenter de 50 %, c’est multiplier par…', o:['1,5', '0,5', '50'], p:50, oui:'100 % + 50 % = 150 % = 1,5. Le prix et encore sa moitié.'}],
    t => qcm(S, {q:t.q, opts:t.o, apres:() => evo(S, t.p), oui:t.oui})),
  /* 5. Le piège : monter puis descendre du même pourcentage. */
  S => qcm(S, {q:'Un prix de 100 € monte de 50 %. Puis il baisse de 50 %. Il vaut…', opts:['75 €', '100 €', '50 €'],
    apres:() => maillons(S, ['100 €', '150 €', '75 €'], ['+ 50 %', '− 50 %'], ['+ 50 €', '− 75 €']),
    oui:'+ 50 % : 150 €. Puis − 50 % de 150 € : on enlève 75 €, pas 50 €. La baisse se calcule sur le nouveau prix, qui est plus gros.'}),
  /* 6. Retrouver le pourcentage. */
  S => qcm(S, {ico:'📱', q:'Un forfait passe de 50 € à 60 €. Il a augmenté de…', opts:['20 %', '10 %', '60 %'],
    apres:() => evo(S, 20, 50),
    oui:'La hausse : 10 €. On la compare au prix de départ : 10 ÷ 50 = 0,2. Donc 20 %. Toujours le prix de départ en bas.'}),
  /* 7. Retrouver le prix d'avant. */
  S => qcm(S, {ico:'🧥', q:'Après − 25 %, un pull coûte 60 €. Avant, il coûtait…', opts:['80 €', '75 €', '85 €'],
    apres:() => evo(S, -25, 80),
    oui:'60 €, c’est 75 % du prix. Trois quarts font 60 € : un quart, 20 €. Le prix entier : 80 €. (75 €, ce serait + 25 % de 60 € : mauvais départ.)'}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🏠', q:'Un loyer de 500 €. Il augmente de 2 %. Nouveau loyer :', opts:['510 €', '502 €', '600 €'], oui:'1 % de 500 € : 5 €. 2 % : 10 €. Nouveau loyer : 510 €.'});
    S.vide(); await qcm(S, {ico:'🏷️', q:'« − 30 %, puis − 10 % en plus à la caisse. » Sur 100 €, tu paies…', opts:['63 €', '60 €', '70 €'],
      apres:() => maillons(S, ['100 €', '70 €', '63 €'], ['− 30 %', '− 10 %'], ['− 30 €', '− 7 €']), oui:'− 30 % : 70 €. Puis − 10 % de 70 € : 7 €. Tu paies 63 €. Deux baisses ne s’additionnent pas : ce n’est pas − 40 %.'}); }
];
const DEV = [
  S => { const [N, p] = pick([[40, 10], [50, 20], [80, 25], [200, 5]]); return qcm(S, {q:`${N} €, + ${p} %. Nouveau prix :`, opts:[`${N + N*p/100} €`, `${N + p} €`, `${N*p/100} €`]}); },
  S => { const [N, p] = pick([[60, 20], [80, 25], [30, 10], [150, 20]]); return qcm(S, {q:`${N} €, − ${p} %. Nouveau prix :`, opts:[`${N - N*p/100} €`, `${N - p} €`, `${N*p/100} €`]}); },
  S => { const q = pick([{q:'Augmenter de 30 %, c’est multiplier par', o:['1,3', '0,3', '30']}, {q:'Baisser de 30 %, c’est multiplier par', o:['0,7', '0,3', '1,3']}, {q:'Multiplier par 1,05, c’est', o:['augmenter de 5 %', 'augmenter de 105 %', 'baisser de 5 %']}, {q:'Multiplier par 0,9, c’est', o:['baisser de 10 %', 'baisser de 90 %', 'augmenter de 9 %']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'De 20 € à 25 €. La hausse :', o:['25 %', '5 %', '20 %']}, {q:'De 80 € à 60 €. La baisse :', o:['25 %', '20 %', '75 %']}, {q:'De 10 € à 15 €. La hausse :', o:['50 %', '5 %', '15 %']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'100 €, + 10 %, puis − 10 %. Le prix final :', o:['99 €', '100 €', '90 €']}, {q:'Après − 50 %, un jeu coûte 30 €. Avant :', o:['60 €', '45 €', '80 €']}, {q:'Après + 100 %, un prix vaut 40 €. Avant :', o:['20 €', '0 €', '80 €']}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'evolution', t:'Ça monte, ça baisse', d:'+ 20 % · − 30 % · le prix d’avant', scenes:CEV, defi:DEV, seuil:4,
  sait:['+ 10 % : on ajoute un dixième du prix. Pas 10 €.', 'D’un seul coup : + 20 %, c’est × 1,2. − 20 %, c’est × 0,8.', 'Le pourcentage se calcule toujours sur le prix de départ.', '+ 50 % puis − 50 % : on ne revient pas au départ.', 'Retrouver le prix d’avant : repartir de ce qui reste (75 %, 80 %…).'],
  vie:'Dans ta vie : les soldes, un loyer qui monte, un forfait, les prix qui grimpent.'});
VIE.push({ico:'🛍️', q:'Des baskets à 80 €. Soldes : − 25 %. Tu paies…', opts:['60 €', '55 €', '20 €'], dit:'Un quart de 80 € : 20 €. 80 − 20 = 60 €.'},
  {ico:'📈', q:'Ton argent de poche passe de 20 € à 22 €. Il a augmenté de…', opts:['10 %', '2 %', '22 %'], dit:'+ 2 € sur 20 € : un dixième. 10 %.'},
  {ico:'🏷️', q:'Un prix monte de 10 %, puis baisse de 10 %. À la fin, il est…', opts:['un peu plus bas qu’au départ', 'pareil qu’au départ', 'un peu plus haut'], dit:'100 € → 110 € → 99 €. La baisse porte sur un prix plus gros.'});

/* ═════════ DES FRACTIONS SOUS ZÉRO ═════════
   Le fil : tout ce qu'on sait des fractions marche aussi à gauche de zéro. Mais l'ordre s'inverse.
   Les erreurs visées : « −3/4 est plus grand que −1/2, car 3/4 est plus grand » ; confondre opposé et inverse ; perdre le signe. */
const relF = (v, n) => v === 0 ? '0' : (v < 0 ? '−' : '') + (Number.isInteger(v) ? String(Math.abs(v)) : fr(Math.round(Math.abs(v)*n), n));
const CFN = [
  /* 1. Le pari : un nombre à virgule négatif est aussi une fraction. */
  S => qcm(S, {ico:'🥶', q:'Il fait −1,5 °C. En fraction, c’est…', opts:[`−${fr(3, 2)}`, fr(3, 2), `−${fr(1, 5)}`],
    apres:() => { const L = axeR(S, -3, 3); L.pt(-1.5, '−3/2'); L.pt(1.5, '3/2'); },
    oui:`1,5 = ${frp(3, 2, '.')} De l’autre côté de zéro : −${frp(3, 2, '.')} Chaque fraction a son opposé, à la même distance de zéro.`}),
  /* 2. Le geste : placer une fraction négative. */
  sc([pList('x', 'Le nombre', ['−3/4', '−1/2', '−5/4', '−3/2'])], async (S, v) => { const [a, b] = v.x.slice(1).split('/').map(Number), x = -a/b; $('vif').className = 'gros';
    const A = ligneR(S, {min:-2, max:2, n:4, but:x, lire:w => relF(w, 4)});
    await essaie(S, A, {but:`Place −${fr(a, b)} sur la ligne.`, nomme:() => `Là, c’est ${relF(A.val(), 4)}.`, indice:`À gauche de zéro. Chaque petit pas vaut un quart. −${fr(a, b)} : ${a*4/b} pas vers la gauche.`});
    S.note(`−${fr(a, b)} est entre ${rel(Math.floor(x))} et ${rel(Math.ceil(x) === 0 ? 0 : Math.ceil(x))}. Avec une virgule : ${rel(x)}.`); await S.suite(); }),
  /* 3. Comparer : le piège. */
  S => qcm(S, {q:`Le plus grand : −${fr(3, 4)} ou −${fr(1, 2)} ?`, opts:[`−${fr(1, 2)}`, `−${fr(3, 4)}`],
    apres:() => { const L = axeR(S, -2, 1); L.pt(-.75, '−3/4'); L.pt(-.5, '−1/2', true); },
    oui:`−${fr(1, 2)} est plus à droite : plus grand. Sous zéro, l’ordre s’inverse : devoir 75 centimes, c’est pire que devoir 50.`}),
  /* 4. Où va le signe ? */
  async S => { await qcm(S, {q:'(−3) ÷ 4 et 3 ÷ (−4), ça donne…', opts:['le même nombre', 'deux nombres opposés', 'deux nombres positifs'],
      apres:() => { const L = axeR(S, -2, 2); L.pt(-.75, '−3/4'); },
      oui:`Moins divisé par plus : moins. Plus divisé par moins : moins. Les deux font −${frp(3, 4, '.')} On écrit le signe devant la fraction.`});
    S.vide(); await qcm(S, {q:'(−3) ÷ (−4) =', opts:[fr(3, 4), `−${fr(3, 4)}`, `−${fr(4, 3)}`],
      apres:() => { const L = axeR(S, -2, 2); L.pt(.75, '3/4'); },
      oui:`Moins divisé par moins : plus. Les deux signes s’annulent : ${frp(3, 4, '.')}`}); },
  /* 5. Additionner : on se déplace, comme avec les entiers. */
  async S => { $('vif').className = 'gros'; const A = ligneR(S, {min:-2, max:2, n:4, but:.25, depart:-.5, lire:w => relF(w, 4)});
    await essaie(S, A, {but:`Tu es à −${frp(1, 2, '.')} Avance de ${frp(3, 4, '.')} Où arrives-tu ?`, nomme:() => `Là, c’est ${relF(A.val(), 4)}. Pars de −${fr(1, 2)} et avance de 3 petits pas.`, indice:`Un petit pas vaut un quart. De −${fr(1, 2)} à 0 : 2 pas. Il en reste 1.`});
    S.note(`−${fr(1, 2)} + ${fr(3, 4)} = −${fr(2, 4)} + ${fr(3, 4)} = ${frp(1, 4, '.')} La même coupe d’abord, comme toujours. Puis on compte : −2 + 3 = 1.`); await S.suite(); },
  /* 6. Opposé ou inverse : deux gestes différents. */
  S => qcm(S, {q:`L’opposé de ${fr(2, 3)}, c’est…`, opts:[`−${fr(2, 3)}`, fr(3, 2), `−${fr(3, 2)}`],
    apres:() => { const L = axeR(S, -2, 2); L.pt(-2/3, '−2/3'); L.pt(2/3, '2/3'); L.pt(1.5, '3/2', true); },
    oui:`L’opposé change le signe : −${frp(2, 3, '.')} L’inverse, c’est autre chose : il retourne la fraction, ${frp(3, 2, '.')}`}),
  /* 7. Multiplier : le signe d'abord, le calcul ensuite. */
  S => qcm(S, {q:`−${fr(1, 2)} × ${fr(3, 4)} =`, opts:[`−${fr(3, 8)}`, fr(3, 8), `−${fr(4, 6)}`],
    apres:() => { S.svg.append(tx(170, 92, 'Le signe :  −  ×  +  =  −', 'etiq', 21), tx(52, 178, '−', 'etiq', 30), fsvg(92, 160, '1 × 3', '2 × 4', 22), tx(154, 178, '=', 'etiq', 26), tx(196, 178, '−', 'etiq', 30), fsvg(226, 160, 3, 8, 26)); },
    oui:`Le signe d’abord : moins fois plus, moins. Puis le calcul : haut fois haut, bas fois bas. Résultat : −${frp(3, 8, '.')}`}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🌡️', q:'Il fait −2,5 °C. La température monte de 1,5 degré. Il fait…', opts:['−1 °C', '−4 °C', '1 °C'], apres:() => { const L = axeR(S, -4, 2); L.pt(-2.5, '−2,5'); L.pt(-1); L.saut(-2.5, -1, '+ 1,5'); }, oui:'On avance de 1,5 vers la droite : −2,5 + 1,5 = −1. Toujours sous zéro.'});
    S.vide(); await qcm(S, {ico:'💳', q:'Ton compte est à −7,50 €. Tu déposes 10 €. Il passe à…', opts:['2,50 €', '−17,50 €', '−2,50 €'], oui:'7,50 € pour revenir à zéro. Il reste 2,50 € : le compte est à 2,50 €.'}); }
];
const DFN = [
  S => { const q = pick([{q:`Le plus grand : −${fr(3, 4)} ou −${fr(1, 4)} ?`, o:[`−${fr(1, 4)}`, `−${fr(3, 4)}`]}, {q:`Le plus grand : −${fr(2, 3)} ou −${fr(1, 3)} ?`, o:[`−${fr(1, 3)}`, `−${fr(2, 3)}`]}, {q:`Le plus grand : −${fr(1, 2)} ou −${fr(3, 2)} ?`, o:[`−${fr(1, 2)}`, `−${fr(3, 2)}`]}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b] = pick([[3, 2], [1, 2], [5, 4], [1, 4]]); return uneFois(S, ligneR(S, {min:-2, max:2, n:4, but:-a/b}), `Place −${fr(a, b)} sur la ligne.`); },
  S => { const q = pick([{q:`−${fr(1, 4)} + ${fr(3, 4)} =`, o:[fr(2, 4), `−${fr(4, 4)}`, `−${fr(2, 4)}`]}, {q:`${fr(1, 2)} − ${fr(3, 2)} =`, o:['−1', '1', '−2']}, {q:`−${fr(1, 3)} − ${fr(1, 3)} =`, o:[`−${fr(2, 3)}`, '0', fr(2, 3)]}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'(−6) ÷ 8 =', o:[`−${fr(3, 4)}`, fr(3, 4), `−${fr(4, 3)}`]}, {q:`−${fr(2, 3)} × ${fr(1, 2)} =`, o:[`−${fr(1, 3)}`, fr(1, 3), `−${fr(3, 5)}`]}, {q:`(−${fr(1, 2)}) × (−${fr(1, 2)}) =`, o:[fr(1, 4), `−${fr(1, 4)}`, '−1']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`L’opposé de −${fr(3, 5)} :`, o:[fr(3, 5), `−${fr(5, 3)}`, fr(5, 3)]}, {q:`L’inverse de ${fr(2, 7)} :`, o:[fr(7, 2), `−${fr(2, 7)}`, `−${fr(7, 2)}`]}, {q:`L’opposé de ${fr(5, 2)} :`, o:[`−${fr(5, 2)}`, fr(2, 5), `−${fr(2, 5)}`]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'fracneg', t:'Des fractions sous zéro', d:`−3/4 · comparer · opposé ou inverse`, scenes:CFN, defi:DFN, seuil:4,
  sait:[`Chaque fraction a son opposé : ${fr(3, 4)} et −${fr(3, 4)}, à la même distance de zéro.`, `Sous zéro, l’ordre s’inverse : −${fr(1, 2)} est plus grand que −${fr(3, 4)}.`, 'Un seul signe moins, en haut ou en bas : la fraction est négative. Deux : elle est positive.', 'Additionner : la même coupe d’abord, puis on se déplace sur la ligne.', 'L’opposé change le signe. L’inverse retourne la fraction.'],
  vie:'Dans ta vie : −2,5 °C, un compte à −7,50 €, une plongée à −1,5 m.'});
VIE.push({ico:'🤿', q:'Tu plonges à −1,5 m. Puis tu descends encore d’un demi-mètre. Tu es à…', opts:['−2 m', '−1 m', '2 m'], dit:'Descendre : reculer. −1,5 − 0,5 = −2.'},
  {ico:'🥶', q:'Le plus froid : −0,5 °C ou −0,75 °C ?', opts:['−0,75 °C', '−0,5 °C'], dit:'−0,75 est plus loin sous zéro : plus froid.'});

/* ═════════ LE NOMBRE CACHÉ ═════════
   Le fil : trouver un nombre caché, c'est défaire l'opération. Défaire « × », c'est « ÷ ». Et une fraction, c'est la réponse à « 4 fois combien font 3 ? ».
   Les erreurs visées : refaire l'opération au lieu de la défaire ; défaire dans le mauvais ordre ; prendre « les 3/4 font 6 » pour « 3/4 de 6 ». */
/* une tablette en n parts ; k parts prises, chacune porte la même étiquette */
function sacs(S, n, k, mot, tout){ const F = barre({x:20, y:112, w:300, h:72, n}); S.svg.append(F.g);
  F.parts.forEach((part, i) => { prendre(part, i < k); S.svg.append(tx(part.cx, part.cy + 7, i < k ? mot : '?', 'etiq pnum' + (i < k ? ' on' : ''), n > 4 ? 15 : 19)); });
  if(tout) S.svg.append(tx(170, 96, tout, 'etiq', 20)); return F; }
const CCA = [
  /* 1. Le pari : défaire une division. */
  S => qcm(S, {ico:'🤔', q:'Je pense à un nombre. Je le divise par 4. Je trouve 3. Mon nombre :', opts:['12', '0,75', '7'],
    apres:() => sacs(S, 4, 4, '3', 'Le nombre : 4 parts de 3'),
    oui:'Coupé en 4, chaque part vaut 3. Le nombre entier : 4 × 3 = 12. Pour défaire « diviser par 4 », on multiplie par 4.'}),
  /* 2. Les 3/4 font 6 : le tout ? */
  S => qcm(S, {ico:'🏷️', q:'Les trois quarts d’un prix font 6 €. Le prix entier :', opts:['8 €', '4,50 €', '18 €'],
    apres:() => sacs(S, 4, 3, '2 €', '3 parts font 6 €'),
    oui:`3 parts font 6 € : une part fait 2 €. Le prix a 4 parts : 8 €. (4,50 €, ce serait ${fr(3, 4)} de 6 € : la question à l’envers.)`}),
  /* 3. Chaque opération a son contraire. */
  S => tours(S, [{q:'? + 2,5 = 6. Le nombre caché :', o:['3,5', '8,5', '4,5'], oui:'Défaire « + 2,5 » : enlever 2,5. 6 − 2,5 = 3,5.', L:['? + 2,5 = 6', 'on enlève 2,5', '? = 6 − 2,5 = 3,5']},
    {q:'? × 0,5 = 4. Le nombre caché :', o:['8', '2', '4,5'], oui:'Défaire « × 0,5 » : diviser par 0,5. Et diviser par un demi, c’est multiplier par 2 : 8. Vérifie : la moitié de 8, c’est 4.', L:['? × 0,5 = 4', 'on divise par 0,5', '? = 4 ÷ 0,5 = 8']}],
    t => qcm(S, {q:t.q, opts:t.o, apres:() => fleches(S, t.L), oui:t.oui})),
  /* 4. Le geste : le chercher sur la ligne. */
  async S => { $('vif').className = 'gros'; const A = ligne(S, {max:3, n:2, but:3, lire:i => i % 2 ? fr(i, 2) : String(i/2)});
    await essaie(S, A, {but:`? + ${fr(1, 2)} = 2. Place le nombre caché.`, nomme:() => `Là : ${plu(A.i(), 'demi')}. Plus un demi : ${plu(A.i() + 1, 'demi')}. Il en faut 4.`, indice:`Pars de 2, et recule d’un demi.`});
    S.note(`2 − ${fr(1, 2)} = ${frp(3, 2, '.')} On vérifie : ${fr(3, 2)} + ${fr(1, 2)} = ${fr(4, 2)} = 2. Ça marche.`); await S.suite(); },
  /* 5. Une fraction à trou. */
  S => qcm(S, {q:'Trouve le haut qui manque.', opts:['6', '8', '3'], avant:() => egal(S, 3, 5, 10),
    apres:() => B2(S, [3, 5], [6, 10]),
    oui:`Le bas est multiplié par 2 : le haut aussi. 3 × 2 = 6. Autre façon, en croix : 3 × 10 = 30, et 30 ÷ 5 = 6.`}),
  /* 6. Deux opérations : on défait la dernière d'abord. */
  S => qcm(S, {ico:'🎩', q:'Je double un nombre. J’ajoute 1. Je trouve 7. Mon nombre :', opts:['3', '4', '15'],
    apres:() => { maillons(S, ['?', '?', '7'], ['× 2', '+ 1'], null, {y:104, z:26}); S.svg.append(tx(170, 152, 'On revient en arrière', 'etiq doux', 15)); maillons(S, ['3', '6', '7'], ['÷ 2', '− 1'], null, {y:204, z:26, inv:true}); },
    oui:'Comme des chaussettes et des chaussures : on enlève d’abord ce qu’on a mis en dernier. 7 − 1 = 6. Puis 6 ÷ 2 = 3.'}),
  /* 7. Le mot de l'école : x. Et la fraction comme réponse. */
  S => qcm(S, {q:'Le nombre caché s’appelle souvent x. Si 4 × x = 3, alors x =', opts:[fr(3, 4), fr(4, 3), '12'],
    apres:() => { pile(S, 12, 4, {y:66, h:126}); S.svg.append(tx(170, 44, '4 fois trois quarts : 12 quarts = 3', 'etiq doux', 18)); },
    oui:`Défaire « × 4 » : diviser par 4. x = 3 ÷ 4 = ${frp(3, 4, '.')} Vérifie : 4 fois trois quarts font 3.`}),
  /* 8. Dans sa vie. */
  async S => { await qcm(S, {ico:'🎟️', q:'3 places de cinéma coûtent 27 €. Une place :', opts:['9 €', '24 €', '81 €'], oui:'3 × ? = 27. On défait : 27 ÷ 3 = 9 €.'});
    S.vide(); await qcm(S, {ico:'⛽', q:'Un plein coûte 60 €. Le litre est à 2 €. Combien de litres ?', opts:['30 L', '120 L', '58 L'], oui:'? × 2 = 60. On défait : 60 ÷ 2 = 30 litres.'}); }
];
const DCA = [
  S => { const q = pick([{q:'? ÷ 5 = 4. Le nombre caché :', o:['20', '0,8', '9']}, {q:'? × 3 = 12. Le nombre caché :', o:['4', '36', '9']}, {q:'? − 1,5 = 4. Le nombre caché :', o:['5,5', '2,5', '6']}, {q:'? + 0,75 = 2. Le nombre caché :', o:['1,25', '2,75', '1,75']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:`Les ${fr(2, 3)} d’un nombre font 10. Le nombre :`, o:['15', '20', '5']}, {q:'La moitié d’un nombre fait 3,5. Le nombre :', o:['7', '1,75', '5,5']}, {q:'Le quart d’un prix fait 5 €. Le prix :', o:['20 €', '1,25 €', '9 €']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const [a, b, d, bon, f1, f2] = pick([[2, 3, 12, '8', '11', '6'], [1, 4, 20, '5', '17', '4'], [3, 4, 8, '6', '7', '4']]); return qcm(S, {q:'Trouve le haut qui manque.', opts:[bon, f1, f2], avant:() => egal(S, a, b, d)}); },
  S => { const q = pick([{q:'Je triple un nombre. J’enlève 2. Je trouve 10. Mon nombre :', o:['4', '24', '36']}, {q:'Je divise un nombre par 2. J’ajoute 3. Je trouve 8. Mon nombre :', o:['10', '22', '2,5']}, {q:'Je double un nombre. J’ajoute 5. Je trouve 11. Mon nombre :', o:['3', '8', '32']}]); return qcm(S, {q:q.q, opts:q.o}); },
  S => { const q = pick([{q:'5 × x = 2. Alors x =', o:[fr(2, 5), fr(5, 2), '10']}, {q:'x ÷ 2 = 1,5. Alors x =', o:['3', '0,75', '3,5']}, {q:`x + ${fr(1, 4)} = 1. Alors x =`, o:[fr(3, 4), fr(5, 4), fr(1, 4)]}]); return qcm(S, {q:q.q, opts:q.o}); }
];
PLUS.push({id:'cache', t:'Le nombre caché', d:'4 × ? = 3 · défaire une opération', scenes:CCA, defi:DCA, seuil:4,
  sait:['Trouver un nombre caché : défaire l’opération.', 'Défaire +, c’est −. Défaire ×, c’est ÷. Et dans l’autre sens aussi.', 'Deux opérations : on défait la dernière d’abord.', `4 × x = 3 : x = ${fr(3, 4)}. Une fraction répond à « 4 fois combien font 3 ? ».`, 'On vérifie toujours : on remet le nombre trouvé dans le calcul.'],
  vie:'Dans ta vie : le prix d’une place, les litres d’un plein, le prix avant les soldes.'});
VIE.push({ico:'🍰', q:'Les deux tiers d’un gâteau pèsent 300 g. Le gâteau entier :', opts:['450 g', '200 g', '900 g'], dit:'2 parts font 300 g : une part fait 150 g. Trois parts : 450 g.'},
  {ico:'🚲', q:'Tu roules à 15 km/h. Tu as fait 5 km. Tu roules depuis…', opts:['20 minutes', '3 heures', '75 minutes'], dit:'15 × ? = 5. ? = 5 ÷ 15 : un tiers d’heure, 20 minutes.'});

/* ═════════ DANS LA VRAIE VIE : 50 situations de plus ═════════
   Aucun dessin, aucun indice de chapitre : il faut reconnaître soi-même de quoi il s'agit (fraction, virgule, pourcentage, proportion, négatif).
   th = le thème (argent, cuisine, temps, mesures, gens, tech) : le tirage en mélange plusieurs. La première réponse est la bonne ; les autres sont les erreurs connues. */
VIE.push(
  {th:'argent', ico:'🧾', q:'L’addition : 36 €. Vous êtes 4. Chacun paie…', opts:['9 €', '32 €', '4 €'], dit:'Un quart de 36 € : 36 ÷ 4 = 9 €.'},
  {th:'argent', ico:'🛍️', q:'Un article à 40 €. Le mieux : −30 % ou −15 € ?', opts:['−15 €', '−30 %', 'Pareil'], dit:'30 % de 40 € : 12 €. C’est moins que 15 €.'},
  {th:'argent', ico:'🏷️', q:'« 2 achetés, le 3e offert ». La réduction, c’est…', opts:['Un tiers', 'La moitié', 'Un quart'], dit:'Tu paies 2 articles sur 3. Un sur 3 est offert : un tiers.'},
  {th:'argent', ico:'🧴', q:'250 mL à 2 €, ou 500 mL à 3,50 €. Le moins cher au litre :', opts:['Le 500 mL', 'Le 250 mL', 'Pareil'], dit:'Deux petits : 500 mL pour 4 €. Le grand : 3,50 €.'},
  {th:'argent', ico:'💼', q:'Commission de 10 % sur une vente de 2 000 €.', opts:['200 €', '20 €', '1 990 €'], dit:'10 % : un dixième. 2 000 ÷ 10 = 200 €.'},
  {th:'argent', ico:'🏠', q:'Salaire : 1 500 €. Le loyer en prend un tiers.', opts:['500 €', '300 €', '1 497 €'], dit:'1 500 partagés en 3 : 500 €.'},
  {th:'argent', ico:'🪙', q:'Tu paies 3,60 € avec un billet de 5 €. On te rend…', opts:['1,40 €', '2,40 €', '1,60 €'], dit:'De 3,60 à 4 : 0,40. De 4 à 5 : 1. En tout 1,40 €.'},
  {th:'argent', ico:'🧮', q:'Prix hors taxe : 100 €. TVA de 20 %. Prix à payer :', opts:['120 €', '102 €', '80 €'], dit:'20 % de 100 € : 20 €. 100 + 20 = 120 €.'},
  {th:'argent', ico:'📈', q:'Un abonnement passe de 20 € à 25 €. Il a augmenté de…', opts:['25 %', '5 %', '20 %'], dit:'Hausse : 5 €. 5 sur 20 : un quart. 25 %.'},
  {th:'argent', ico:'🎟️', q:'Tarif réduit : moitié prix. Le billet vaut 9 €. Tu paies…', opts:['4,50 €', '4,05 €', '18 €'], dit:'La moitié de 9 € : 4,50 €.'},
  {th:'argent', ico:'🐖', q:'Tu mets 2,50 € de côté par semaine. En 4 semaines :', opts:['10 €', '8,50 €', '6,50 €'], dit:'4 fois 2,50 € : 10 €.'},
  {th:'argent', ico:'💳', q:'Un téléphone à 300 €, payé en 4 fois. Chaque fois :', opts:['75 €', '296 €', '1 200 €'], dit:'300 partagés en 4 : 75 €.'},
  {th:'argent', ico:'⛽', q:'Tu mets 20 L d’essence à 1,80 € le litre.', opts:['36 €', '21,80 €', '3,60 €'], dit:'20 fois 1,80 € : 2 fois 18 €. 36 €.'},
  {th:'argent', ico:'🎮', q:'Jeu à 60 €, −20 %. Puis encore −10 € en caisse.', opts:['38 €', '30 €', '42 €'], dit:'20 % de 60 € : 12 €. 60 − 12 = 48. Puis 48 − 10 = 38 €.'},
  {th:'argent', ico:'🏦', q:'Ton compte est à −12,50 €. Tu reçois 50 €.', opts:['37,50 €', '62,50 €', '−37,50 €'], dit:'12,50 € pour revenir à zéro. Il reste 37,50 €.'},
  {th:'argent', ico:'📒', q:'3 cahiers coûtent 4,50 €. 5 cahiers :', opts:['7,50 €', '6,50 €', '22,50 €'], dit:'Un cahier : 1,50 €. 5 cahiers : 7,50 €.'},
  {th:'cuisine', ico:'🥛', q:`Recette : ${fr(3, 4)} de litre de lait. Tu doubles la recette.`, opts:['1,5 L', fr(6, 8) + ' de litre', fr(3, 8) + ' de litre'], dit:'2 fois 3 quarts : 6 quarts. Un litre et demi.'},
  {th:'cuisine', ico:'🍰', q:'Gâteau pour 8. Vous êtes 4. Les 250 g de farine deviennent…', opts:['125 g', '246 g', '500 g'], dit:'Moitié de monde : moitié de farine. 125 g.'},
  {th:'cuisine', ico:'🥄', q:'Une demi-cuillère de sel, 3 fois. En tout :', opts:['Une cuillère et demie', '3 cuillères et demie', 'Un sixième de cuillère'], dit:'3 demis : 1 entier et 1 demi.'},
  {th:'cuisine', ico:'🧃', q:'Brique de 1 L. Tu sers 4 verres de 0,2 L. Il reste…', opts:['0,2 L', '0,8 L', '0,6 L'], dit:'4 fois 0,2 : 0,8 L servis. 1 − 0,8 = 0,2 L.'},
  {th:'cuisine', ico:'🍫', q:'Tablette de 200 g, à 70 % de cacao. Cacao :', opts:['140 g', '70 g', '130 g'], dit:'10 % de 200 g : 20 g. 7 fois : 140 g.'},
  {th:'cuisine', ico:'🍗', q:'Poulet : 12 € le kilo. Tu en prends 0,5 kg.', opts:['6 €', '60 €', '12,50 €'], dit:'0,5 kg : un demi-kilo. La moitié de 12 € : 6 €.'},
  {th:'cuisine', ico:'🥤', q:'Une bouteille de 1,5 L remplit combien de verres de 0,25 L ?', opts:['6', '4', '15'], dit:'4 verres dans 1 litre. 2 dans un demi-litre. 6 verres.'},
  {th:'cuisine', ico:'🍕', q:'Il reste 3 huitièmes de pizza. Tu en manges 1 huitième. Il reste…', opts:['Un quart', 'Un huitième', 'La moitié'], dit:'3 huitièmes moins 1 huitième : 2 huitièmes. C’est un quart.'},
  {th:'temps', ico:'⏱️', q:'1,5 heure, c’est…', opts:['1 h 30', '1 h 50', '1 h 05'], dit:'0,5 heure : une demi-heure. 30 minutes.'},
  {th:'temps', ico:'🚗', q:'Le GPS annonce 2,25 heures de route. C’est…', opts:['2 h 15', '2 h 25', '2 h 45'], dit:'0,25 heure : un quart d’heure. 15 minutes.'},
  {th:'temps', ico:'📺', q:'4 épisodes de trois quarts d’heure. En tout :', opts:['3 heures', '4 h 45', '1 heure'], dit:'4 fois 3 quarts : 12 quarts. 3 heures.'},
  {th:'temps', ico:'🕐', q:'20 minutes, c’est quelle part d’une heure ?', opts:['Un tiers', 'Un cinquième', '0,20 heure'], dit:'3 fois 20 minutes : 60 minutes. Donc un tiers.'},
  {th:'temps', ico:'😴', q:'Tu dors 8 heures par jour. Quelle part de la journée ?', opts:['Un tiers', 'Un huitième', 'La moitié'], dit:'24 heures partagées en 3 : 8 heures.'},
  {th:'temps', ico:'⏳', q:'Un quart d’heure, puis une demi-heure. En tout :', opts:['45 minutes', '40 minutes', '1 heure'], dit:'15 minutes + 30 minutes : 45 minutes. Trois quarts d’heure.'},
  {th:'temps', ico:'🚶', q:'Tu marches 4 km en 1 heure. En 1 h 30 :', opts:['6 km', '5,30 km', '4,5 km'], dit:'Une demi-heure : 2 km de plus. 6 km.'},
  {th:'mesures', ico:'📏', q:'Tu mesures 1,6 m. Ton frère 1,58 m. Le plus grand :', opts:['Toi', 'Ton frère', 'Pareil'], dit:'1,6, c’est 1,60. Plus que 1,58.'},
  {th:'mesures', ico:'🏊', q:'Record : 25,3 s. Ton temps : 25,28 s. Record battu ?', opts:['Oui', 'Non'], dit:'25,3, c’est 25,30. 25,28 est plus petit : tu es plus rapide.'},
  {th:'mesures', ico:'🚴', q:'3 tours de 2,5 km. En tout :', opts:['7,5 km', '6,5 km', '5,5 km'], dit:'3 fois 2 : 6. 3 fois 0,5 : 1,5. En tout 7,5 km.'},
  {th:'mesures', ico:'🗺️', q:'Sur une carte, 1 cm vaut 2 km. 3,5 cm valent…', opts:['7 km', '5,5 km', '1,75 km'], dit:'3,5 fois 2 : 7 km.'},
  {th:'mesures', ico:'💊', q:'Un demi-comprimé matin et soir, pendant 4 jours.', opts:['4 comprimés', '8 comprimés', '2 comprimés'], dit:'2 demis par jour : 1 comprimé. En 4 jours : 4.'},
  {th:'mesures', ico:'🌡️', q:'Ce matin : −2,5 °C. Cet après-midi : 4 °C. L’écart :', opts:['6,5 degrés', '1,5 degré', '2,5 degrés'], dit:'De −2,5 à 0 : 2,5. De 0 à 4 : 4. En tout 6,5.'},
  {th:'mesures', ico:'🚙', q:'Voiture : 6 L pour 100 km. Pour 250 km :', opts:['15 L', '12 L', '8,5 L'], dit:'100 km : 6 L. 50 km : 3 L. 250 km : 6 + 6 + 3 = 15 L.'},
  {th:'mesures', ico:'🎨', q:'Peinture : 1 pot pour 10 m². Pour un mur de 25 m², tu achètes…', opts:['3 pots', '2 pots', '25 pots'], dit:'25 ÷ 10 = 2,5. On n’achète pas un demi-pot : 3 pots.'},
  {th:'mesures', ico:'📄', q:'Un cheveu : 0,07 mm. Une feuille : 0,1 mm. Le plus épais :', opts:['La feuille', 'Le cheveu', 'Pareil'], dit:'0,1, c’est 0,10. Plus que 0,07.'},
  {th:'gens', ico:'🚌', q:'1 élève sur 5 vient en bus. Sur 30 élèves :', opts:['6', '5', '25'], dit:'30 partagés en 5 : 6.'},
  {th:'gens', ico:'⚽', q:'12 élèves sur 24 veulent du foot. C’est…', opts:['50 %', '12 %', '24 %'], dit:'12 sur 24 : la moitié. 50 %.'},
  {th:'gens', ico:'📝', q:'Ta note : 15 sur 20. En pourcentage :', opts:['75 %', '15 %', '35 %'], dit:'15 sur 20 : 3 quarts. 75 %.'},
  {th:'gens', ico:'🌧️', q:'« Risque de pluie : 20 % ». Ça veut dire…', opts:['1 chance sur 5', '1 chance sur 20', '20 jours de pluie'], dit:'20 sur 100 : un cinquième. 1 fois sur 5.'},
  {th:'gens', ico:'📊', q:'3 personnes sur 4 ont un téléphone. Sur 100 personnes :', opts:['75', '34', '25'], dit:'3 quarts de 100 : 75.'},
  {th:'gens', ico:'🎯', q:'Tu marques 4 tirs sur 10. Ton ami, 2 sur 4. Le plus adroit :', opts:['Ton ami', 'Toi', 'Pareil'], dit:'4 sur 10 : 40 %. 2 sur 4 : 50 %.'},
  {th:'gens', ico:'🌍', q:'8 milliards d’humains. Un sur 4 a moins de 15 ans :', opts:['2 milliards', '4 milliards', '32 milliards'], dit:'Un quart de 8 : 2.'},
  {th:'tech', ico:'📶', q:'Forfait de 20 Go. Tu en as utilisé les trois quarts. Il reste…', opts:['5 Go', '15 Go', '17 Go'], dit:'Un quart de 20 Go : 5 Go. C’est ce qui reste.'},
  {th:'tech', ico:'🔋', q:'Batterie : 40 %. En fraction :', opts:[fr(2, 5), fr(1, 40), fr(4, 100)], dit:'40 sur 100 : 4 sur 10. Donc 2 sur 5.'},
  {th:'tech', ico:'💾', q:'Clé de 64 Go, à moitié pleine. Tu ajoutes 16 Go. Elle est pleine…', opts:['aux trois quarts', 'à la moitié', 'en entier'], dit:'32 + 16 = 48 Go. 48 sur 64 : 3 quarts.'}
);
/* Le tirage du bilan : 8 situations, pas plus de 2 du même thème, et pas celles de la fois d'avant. */
let vieVu = [];
const tireVie = () => { if(TEST && window.__vie) return window.__vie(VIE); const T = {}, out = [], pioche = shuffle(VIE.filter(q => !vieVu.includes(q))).concat(shuffle(vieVu));
  for(const q of pioche){ if(out.length === 8) break; if(q.th){ if((T[q.th] || 0) >= 2) continue; T[q.th] = (T[q.th] || 0) + 1; } out.push(q); }
  for(const q of pioche){ if(out.length === 8) break; if(!out.includes(q)) out.push(q); }
  vieVu = out; return shuffle(out); };

/* Le chemin complet, rangé en parties. Un chapitre garde son nom : on peut en ajouter ou les déplacer sans rien perdre. */
const PARTIES = [
  ['Comprendre les fractions', ['part', 'parts', 'egal', 'comparer']],
  ['Les nombres à virgule', ['virgule', 'centimes', 'milliemes', 'fois10', 'arrondir']],
  ['Un nombre, plusieurs écritures', ['division', 'mixte', 'pourcent', 'quantite']],
  ['Calculer', ['addvirgule', 'addfrac', 'multiplier', 'diviser']],
  ['Plus loin', ['proportion', 'evolution', 'relatifs', 'fracneg', 'puissances', 'cache', 'brevet']],
  ['Le bilan', ['vie']]
];
CH.push(...PLUS);
{ const rang = {}; PARTIES.forEach(([, ids], g) => ids.forEach((id, k) => { rang[id] = [g, k]; }));
  CH.forEach(C => { C.g = rang[C.id] ? rang[C.id][0] : PARTIES.length - 1; C.k = rang[C.id] ? rang[C.id][1] : 99; });
  CH.sort((a, b) => a.g - b.g || a.k - b.k); }

/* ───────── la révision : les mêmes idées, quelques jours après, mélangées ─────────
   Chaque chapitre réussi a une boîte (0 à 4). Juste : il monte d'une boîte et revient plus tard (1, 3, 7, 21, 60 jours).
   Faux : il retombe dans la première boîte et revient demain. Tout reste sur l'appareil. */
const JOUR = 864e5, DELAIS = [1, 3, 7, 21, 60];
const maintenant = () => (TEST && window.__maintenant) || Date.now();
const revDe = C => save.rev[C.id] || {b:0, t:0};                    // un chapitre réussi avant l'arrivée de la révision : à revoir tout de suite
const suivis = () => CH.filter(C => C.id !== 'vie' && save.fait[C.id]);
const dus = () => suivis().filter(C => revDe(C).t <= maintenant()).sort((a, b) => revDe(a).t - revDe(b).t);
const quand = t => { const j = Math.max(0, Math.ceil((t - maintenant())/JOUR)); return j <= 0 ? 'aujourd’hui' : j === 1 ? 'demain' : 'dans ' + j + ' jours'; };

/* les pages d'origine portent leur numéro d'origine ; celles ajoutées après coup ont un nom (voir sc) */
CH.forEach(C => { let k = 0; C.scenes.forEach(X => { if(X.id === undefined) X.id = k++; }); });

function accueil(){
  jeton++; cur = null; ici.ci = -1; ici.i = 0; if(window.speechSynthesis) speechSynthesis.cancel(); montre('home');
  const vite = $('vite'); vite.textContent = '';
  const carte = (cls, num, t, d, fn) => { const b = h('button', {class:'chap ' + cls}, h('div', {class:'num'}, num), h('div', null, h('b', null, nbT(t)), h('span', null, nbT(d)))); b.onclick = fn; return b; };
  const prochain = CH.findIndex(C => !save.fait[C.id]), commence = CH.some(C => save.fait[C.id]), D = dus();
  if(prochain >= 0) vite.append(carte('go', ico('joue'), commence ? 'Continuer' : 'Commencer', `Chapitre ${prochain + 1} · ${CH[prochain].t}`, () => jouer(prochain)));
  if(D.length) vite.append(carte('rev', '↻', 'Révision', `${plu(D.length, 'chapitre')} à revoir · questions mélangées`, revision));
  const att = suivis().filter(C => !D.includes(C)).map(C => revDe(C).t).sort((a, b) => a - b)[0];
  $('proch').hidden = !att || D.length > 0; if(att) $('proch').textContent = 'Prochaine révision : ' + quand(att) + '.';
  const box = $('chaps'); box.textContent = ''; let g = -1;
  CH.forEach((C, i) => { if(C.g !== g){ g = C.g; const ids = CH.filter(X => X.g === g), faits = ids.filter(X => save.fait[X.id]).length;
      box.append(h('h2', {class:'partie'}, PARTIES[g][0], h('small', null, faits ? `${faits} sur ${ids.length}` : ''))); }
    const b = h('button', {class:'chap' + (save.fait[C.id] ? ' fait' : '')}, h('div', {class:'num'}, save.fait[C.id] ? '✓' : String(i + 1)), h('div', null, h('b', null, nbT(C.t)), h('span', null, nbT(C.d))));
    b.onclick = () => jouer(i); box.append(b); });
}
/* Une séance de révision : 6 questions au plus, tirées des défis des chapitres à revoir, sans dire de quel chapitre elles viennent. */
async function revision(){
  const D = dus(); if(!D.length){ accueil(); return; }
  const C6 = D.slice(0, 6), par = C6.length === 1 ? 3 : C6.length === 2 ? 3 : C6.length === 3 ? 2 : 1, Q = [];
  C6.forEach(C => { const L = shuffle((typeof C.defi === 'function' ? C.defi() : C.defi).slice()); for(let k = 0; k < Math.min(par, L.length); k++) Q.push({C, f:L[k]}); });
  for(let k = 0; Q.length < 6 && C6.length > 3 && k < C6.length; k++){ const C = C6[k], L = shuffle(C.defi.slice()).filter(f => !Q.some(q => q.f === f)); if(L[0]) Q.push({C, f:L[0]}); }
  const ordre = shuffle(Q), my = ++jeton, S = cur = contexte(my); ici.ci = -1; ici.i = 0; montre('play'); $('play').classList.add('revision'); boutonVoix(); $('points').textContent = '';
  try {
    S.vide(); S.svg.append(tx(170, 140, 'Révision', 'etiq', 44), tx(170, 185, plu(ordre.length, 'question') + ' · mélangées · sans aide', 'etiq doux', 18));
    S.ask('Des questions de plusieurs chapitres. À toi de retrouver la bonne idée.'); await S.suite('C’est parti');
    const faux = new Set(); let pts = 0;
    for(let i = 0; i < ordre.length; i++){ S.vide(); S.vif(`Révision · question ${i + 1} sur ${ordre.length}`); S.q = i;
      const ok = await ordre[i].f(S); if(ok) pts++; else faux.add(ordre[i].C.id);
      if(!$('note').textContent) S.note(ok ? 'Juste.' : 'Pas cette fois. Regarde la bonne réponse.', !ok);
      await S.suite(); }
    const now = maintenant();
    C6.forEach(C => { const b = faux.has(C.id) ? 0 : Math.min(DELAIS.length - 1, revDe(C).b + 1); save.rev[C.id] = {b, t:now + DELAIS[b]*JOUR}; }); garde();
    S.q = 'fin'; S.pts = pts; jeton++; montre('fin'); $('finTitre').textContent = `Révision faite : ${pts} sur ${ordre.length}.`;
    const L = $('finListe'), B = $('finBtns'); L.textContent = ''; B.textContent = '';
    C6.forEach(C => { const non = faux.has(C.id), li = h('li', {class:'revl' + (non ? ' non' : '')}, h('span', {class:'m'}, non ? '↻' : '✓'), h('b', null, nbT(C.t)), h('small', null, non ? 'À rejouer. Je te le redemande demain.' : 'Ça tient. Je te le redemande ' + quand(save.rev[C.id].t) + '.')); L.append(li); });
    const aRejouer = C6.find(C => faux.has(C.id));
    if(aRejouer){ const r = h('button', {class:'agir'}, 'Rejouer : ' + aRejouer.t); r.onclick = () => jouer(CH.indexOf(aRejouer), 0); B.append(r); }
    if(dus().length){ const e = h('button', aRejouer ? null : {class:'agir'}, 'Encore une révision'); e.onclick = revision; B.append(e); }
    const m = h('button', aRejouer || dus().length ? null : {class:'agir'}, 'Accueil'); m.onclick = accueil; B.append(m);
  } catch(e){ if(e !== 'stop') throw e; }
}

function fin(ci){
  const C = CH[ci]; jeton++; ici.ci = ci; montre('fin'); $('finTitre').textContent = C.titre || 'Chapitre ' + (ci + 1) + ' réussi. Tu sais maintenant :';
  $('finListe').textContent = ''; C.sait.forEach(x => $('finListe').append(h('li', {html:nb(x)}))); $('finListe').append(h('li', {class:'vie', html:nb(C.vie)}));
  if(save.rev[C.id]) $('finListe').append(h('li', {class:'rappel'}, 'Pour que ça reste : je te reposerai des questions ' + quand(save.rev[C.id].t) + '.'));
  const B = $('finBtns'); B.textContent = '';
  if(CH[ci + 1]){ const n = h('button', {class:'agir'}, 'Chapitre ' + (ci + 2) + ' : ' + CH[ci + 1].t); n.onclick = () => jouer(ci + 1); B.append(n); }
  const r = h('button', null, '↻ Refaire ce chapitre'); r.onclick = () => jouer(ci, 0); B.append(r);
  const m = h('button', null, 'Accueil'); m.onclick = accueil; B.append(m);
}

/* ───────── les boutons de la page : quitter, la voix, avant / après, recommencer, régler ───────── */
$('quitter').onclick = accueil;
$('voix').onclick = () => { save.voix = !save.voix; garde(); boutonVoix(); if(!save.voix && window.speechSynthesis) speechSynthesis.cancel(); else dire($('ask').innerHTML); };
$('prec').onclick = () => { if(CH[ici.ci] && ici.i > 0) jouer(ici.ci, ici.i - 1); };
$('suiv').onclick = () => { if(CH[ici.ci] && ici.i < CH[ici.ci].scenes.length) jouer(ici.ci, ici.i + 1); };
$('refaire').onclick = () => CH[ici.ci] ? jouer(ici.ci, ici.i) : revision();
$('regler').onclick = () => reglOuvert ? fermeRegl() : ouvreRegl();
$('reglFermer').onclick = () => fermeRegl();
$('reglDefaut').onclick = () => { delete save.regl[cle(ici.ci, ici.i)]; garde(); jouer(ici.ci, ici.i); };

if(TEST) window.__P = {S:() => cur, jouer, CH, ici, save, valeurs, changeRegl, revision, dus, accueil, garde,
  scene(ci, i){ const my = ++jeton, S = cur = contexte(my); ici.ci = ci; ici.i = i; montre('play'); boutonVoix(); points(ci, i); S.vide(); return lance(CH[ci].scenes[i], S, ci, i).catch(e => { if(e !== 'stop') console.error('scène ' + (ci + 1) + '.' + (i + 1), e); return null; }); },
  defiSeul(ci){ const my = ++jeton, S = cur = contexte(my); ici.ci = ci; ici.i = CH[ci].scenes.length; montre('play'); boutonVoix(); return defi(S, CH[ci].defi, CH[ci].seuil).catch(() => null); }};


/* ═════════ LES OUTILS (les 11 premiers ; la suite est plus bas) ═════════
   Chaque outil tient sur son tableau blanc : le dessin, l'écriture, deux ou trois phrases, les boutons.
   monte(ob, e) le construit dans ob ; e garde ses réglages (pour les retrouver si la page se recharge). */
const EG = '<span class="eg">=</span>';
const mixte = (a, d) => { const q = Math.floor(a/d), r = a % d; return a < d ? '' : r ? `${EG}<span>${q} +</span>${fr(r, d)}` : `${EG}<span>${q}</span>`; };
function plan(ob, w, hh){ const svg = s('svg', {viewBox:`0 0 ${w} ${hh}`, role:'img', 'aria-label':'Dessin de l’outil'}), txt = h('div', {class:'otxt', 'aria-live':'polite'}), ctl = h('div', {class:'octl'}); ob.append(h('div', {class:'ovisu'}, svg), txt, ctl); return {svg, txt, ctl}; }
/* un bouton − / + relié à e[k] */
function pas(ctl, e, k, lab, cls, min, max, maj, o){ o = o || {}; const f = x => typeof x === 'function' ? x() : x;
  const moins = h('button', {'aria-label':'Moins : ' + lab}, '−'), plus = h('button', {'aria-label':'Plus : ' + lab}, '+'), out = h('output');
  ctl.append(h('div', {class:'st'}, h('small', {class:cls || ''}, lab), moins, out, plus));
  moins.onclick = () => { e[k] -= f(o.pas) || 1; maj(); }; plus.onclick = () => { e[k] += f(o.pas) || 1; maj(); }; tient(moins); tient(plus);
  return {sync(){ const mn = f(min), mx = Math.max(mn, f(max)), st = f(o.pas) || 1; e[k] = Math.max(mn, Math.min(mx, Math.round(Number(e[k]) || 0)));
    out.textContent = o.aff ? o.aff(e[k]) : e[k]; moins.disabled = e[k] - st < mn; plus.disabled = e[k] + st > mx; }}; }
function seg(ctl, e, k, opts, maj){ const el = h('div', {class:'seg'}), bs = opts.map(([v, l]) => { const b = h('button', null, l); b.onclick = () => { e[k] = v; maj(); }; el.append(b); return [v, b]; }); ctl.append(el);
  return {sync(){ if(!opts.some(([v]) => v === e[k])) e[k] = opts[0][0]; bs.forEach(([v, b]) => b.setAttribute('aria-pressed', String(e[k] === v))); }}; }
function bascule(ctl, e, k, lab, maj){ const b = h('button', {class:'pt'}, lab); b.onclick = () => { e[k] = !e[k]; maj(); }; ctl.append(b); return {b, sync(){ b.setAttribute('aria-pressed', String(!!e[k])); }}; }
const traits = (F, b) => { const g = s('g', {class:'gros'}); for(let j = 1; j < b; j++) g.append(s('line', {x1:F.o.x + F.o.w*j/b, y1:F.o.y - 7, x2:F.o.x + F.o.w*j/b, y2:F.o.y + F.o.h + 7})); return g; };
const ecris = (txt, html) => { txt.innerHTML = typo(nb(html)); };
/* toucher un carré de 100 : dit quelle case est sous le doigt, à l'appui (debut = true) puis en glissant. G = {x, y, c} : où est le carré. */
function surGrille(svg, G, fn){ svg.classList.add('peint'); let bas = false;
  const ou = ev => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()), u = G.c/10, col = Math.floor((q.x - G.x)/u), row = Math.floor((q.y - G.y)/u);
    return col >= 0 && col < 10 && row >= 0 && row < 10 ? col*10 + row : -1; };
  svg.onpointerdown = ev => { const i = ou(ev); if(i < 0) return; bas = true; try { svg.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); fn(i, true); };
  svg.onpointermove = ev => { if(!bas) return; const i = ou(ev); if(i >= 0) fn(i, false); };
  svg.onpointerup = svg.onpointercancel = () => { bas = false; }; }
const BAS100 = [2, 4, 5, 10, 20, 25, 50];

const OUTILS = [
  {id:'parts', t:'Couper et prendre', d:'Coupe en parts égales, touche celles que tu prends.', e:{forme:'barre', n:4, pris:[0]}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 200); svg.classList.add('touche');
    const maj = () => { C.forEach(c => c.sync()); if(!Array.isArray(e.pris)) e.pris = []; e.pris = e.pris.filter(i => i < e.n); svg.textContent = '';
      const F = e.forme === 'pizza' ? pizza({cx:170, cy:100, r:94, n:e.n}) : e.forme === 'bouteille' ? bouteille({cx:170, cy:102, r:96, n:e.n}) : barre({x:14, y:50, w:312, h:100, n:e.n}); svg.append(F.g);
      F.parts.forEach((part, i) => prendre(part, e.pris.includes(i))); F.touche = part => { e.pris = e.pris.includes(part.i) ? e.pris.filter(x => x !== part.i) : e.pris.concat(part.i); maj(); };
      const k = e.pris.length, n = e.n;
      ecris(txt, `<div class="og">${fr(k, n)}<span>${nom(k, n)}</span></div><p><b class="lb">${n} en bas</b> (le dénominateur) : on coupe en ${n} parts égales.</p><p><b class="lh">${k} en haut</b> (le numérateur) : on prend ${plu(k, 'part')}.</p><p class="doux">${k === n ? 'Toutes les parts : c’est 1 entier.' : 'Il reste ' + fr(n - k, n)}</p>`); };
    const C = [seg(ctl, e, 'forme', FORMES, () => maj()), pas(ctl, e, 'n', 'Parts', 'b', 2, 12, () => maj())];
    const r = h('button', {class:'pt'}, 'Tout effacer'); r.onclick = () => { e.pris = []; maj(); }; ctl.append(r); maj(); }},

  {id:'entiers', t:'Plus grand que 1', d:'Quand le haut dépasse le bas : il faut plusieurs tablettes, pizzas ou bouteilles.', e:{forme:'barre', d:2, a:5}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 260); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {a, d} = e, q = Math.floor(a/d), r = a % d, o = OBJ(e.forme);
      const M = unites({forme:e.forme, U:Math.max(1, Math.ceil(a/d)), n:d, box:{x:22, y:8, w:296, h:244}}); M.colorie(a); svg.append(M.g); M.touche = part => { e.a = M.parts.indexOf(part) + 1; maj(); };
      ecris(txt, `<div class="og">${fr(a, d)}${mixte(a, d)}</div><p>Chaque ${o} est ${COUPEE(e.forme)} en <b class="lb">${d}</b>. On prend <b class="lh">${plu(a, 'part')}</b>.</p><p>` +
        (a < d ? 'Le haut est plus petit que le bas : moins que 1.' : `${d} parts, c’est 1 ${o} entière. Ici : ${plu(q, o)} entière${q > 1 ? 's' : ''}${r ? ' et ' + plu(r, 'part') : ''}.`) + '</p>'); };
    const C = [seg(ctl, e, 'forme', FORMES, () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => 4*e.d, () => maj()), pas(ctl, e, 'd', 'Bas', 'b', 2, 8, () => maj())]; maj(); }},

  {id:'egales', t:'Fractions égales', d:'Recouper les parts sans changer la quantité.', e:{a:1, b:2, k:2}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 206); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {a, b, k} = e;
      const U = barre({x:14, y:12, w:262, h:64, n:b}), V = barre({x:14, y:124, w:262, h:64, n:b*k}); U.parts.forEach((part, i) => prendre(part, i < a)); V.parts.forEach((part, i) => prendre(part, i < a*k));
      U.touche = part => { e.a = part.i + 1; maj(); }; V.touche = part => { e.a = Math.floor(part.i/k) + 1; maj(); };
      svg.append(U.g, V.g, traits(V, b), fsvg(308, 42, a, b, 22), fsvg(308, 154, a*k, b*k, 22), tx(145, 106, k > 1 ? `chaque part recoupée en ${k}` : 'pas encore recoupé', 'etiq doux', 14));
      ecris(txt, fois(a, b, k) + `<p><b>× ${k}</b> en haut ET en bas : la même quantité.</p><p class="doux">${k} fois plus de parts, mais ${k} fois plus petites.${k > 1 ? ` Dans l’autre sens, ÷ ${k} en haut et en bas : c’est simplifier.` : ''}</p>`); };
    const C = [pas(ctl, e, 'a', 'Haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'Bas', 'b', 2, 6, () => maj()), pas(ctl, e, 'k', 'Fois', '', 1, () => Math.max(1, Math.floor(12/e.b)), () => maj())]; maj(); }},

  {id:'tableau', t:'Des tablettes au tableau', d:'Unités, dixièmes, centièmes : le nombre à virgule.', e:{u:1, d:3, c:0}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 122), G = {x:0, y:6, c:76};
    surGrille(svg, G, i => { const n = Math.min(99, i + 1); e.d = Math.floor(n/10); e.c = n % 10; maj(); });
    const maj = () => { C.forEach(c => c.sync()); svg.textContent = ''; const {u, d, c} = e, n = u + 1, cote = 76, gap = 10, x0 = 170 - (n*cote + (n - 1)*gap)/2, g = s('g', {class:'grille'}); G.x = x0 + u*(cote + gap);
      for(let i = 0; i < u; i++){ g.append(s('rect', {x:x0 + i*(cote + gap), y:6, width:cote, height:cote, rx:5, class:'gcase pris'})); svg.append(tx(x0 + i*(cote + gap) + cote/2, 106, '1', 'etiq', 17)); }
      svg.append(g, grille({x:x0 + u*(cote + gap), y:6, c:cote, niv:2, n:10*d + c}).g, tx(x0 + u*(cote + gap) + cote/2, 106, `0,${d}${c}`, 'etiq', 17));
      ecris(txt, `<table class="ttab"><tr><th>unités</th><th></th><th>dixièmes</th><th>centièmes</th></tr><tr><td class="u">${u}</td><td class="vg">,</td><td class="di">${d}</td><td class="ce">${c}</td></tr></table>` +
        `<div class="og">${fr(100*u + 10*d + c, 100)}${EG}<span>${u},${d}${c}</span></div><p>${plu(u, 'unité')}, ${plu(d, 'dixième')}, ${plu(c, 'centième')}.</p><p class="doux">Carrés pleins : les unités. Colonnes : les dixièmes. Petits carreaux : les centièmes. Touche le dernier carré pour le remplir.</p>`); };
    const C = [pas(ctl, e, 'u', 'Unités', '', 0, 3, () => maj()), pas(ctl, e, 'd', 'Dixièmes', 'h', 0, 9, () => maj()), pas(ctl, e, 'c', 'Centièmes', 'c', 0, 9, () => maj())]; maj(); }},

  {id:'carre', t:'Carré de 100', d:'Colorie avec le doigt : centièmes, virgule et pourcentage.', e:{n:25, cases:null, u:0}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 216), G = {x:70, y:8, c:200}; let peint = true;
    /* e.cases : les cases coloriées une par une (null quand elles sont rangées en colonnes : les e.n premières) */
    const jeu = () => { if(!Array.isArray(e.cases) || e.cases.length !== e.n) e.cases = null; return new Set(e.cases || Array.from({length:e.n}, (_, i) => i)); };
    const pose = S => { const a = [...S].sort((x, y) => x - y); e.n = a.length; e.cases = a.every((v, i) => v === i) ? null : a; maj(); };
    const bloc = k => { const S = new Set(); for(let i = 0; i < 100; i++){ const col = Math.floor(i/10), row = i % 10; if((row < 5 ? 0 : 2) + (col < 5 ? 0 : 1) < k) S.add(i); } return S; };       // k quarts du carré
    surGrille(svg, G, (i, debut) => { const S = jeu(); if(debut) peint = !S.has(i); if(S.has(i) === peint) return; peint ? S.add(i) : S.delete(i); pose(S); });
    const maj = () => { C.forEach(c => c.sync()); jeu(); const n = e.n, u = e.u || 0, N = u*100 + n, D = Math.floor(n/10), U = n % 10, range = !e.cases; svg.textContent = ''; G.x = u ? 124 : 70; svg.append(grille({x:G.x, y:G.y, c:G.c, niv:2, n, cases:e.cases}).g);
      /* des carrés entiers en plus : ils sont repliés devant (« 7 × » un carré plein), le carré qu'on colorie reste en grand */
      if(u) svg.append(tx(26, 116, u + ' ×', 'etiq', 22), s('rect', {x:50, y:86, width:44, height:44, rx:3, class:'vc pris'}), s('rect', {x:50, y:86, width:44, height:44, rx:3, class:'vcadre'}), tx(109, 116, '+', 'etiq doux', 22));
      R.disabled = range; R.classList.toggle('agir', !range); V.disabled = !n && !u;
      ecris(txt, `<div class="og">${fr(N, 100)}${EG}<span>${dec(N, 100)}</span>${EG}<span>${N} %</span></div><p>` + (u ? `${plu(u, 'carré')} ${u > 1 ? 'entiers' : 'entier'}, puis ` : '') + (range ? `${plu(D, 'colonne')} pleine${D > 1 ? 's' : ''} et ${U} ${U > 1 ? 'carreaux' : 'carreau'}.` : `${n} ${n > 1 ? 'carreaux coloriés' : 'carreau colorié'}. Range-les en colonnes pour lire le nombre.`) +
        `</p><p class="doux">Colorie avec le doigt. 1 colonne = 0,1 (un dixième). 1 carreau = 0,01 (un centième).</p>`); };
    const C = [pas(ctl, e, 'n', 'Colonnes', 'h', 0, 100, () => maj(), {pas:10, aff:x => Math.floor(x/10)}), pas(ctl, e, 'n', 'Carreaux', 'c', 0, 100, () => maj(), {aff:x => x % 10}), pas(ctl, e, 'u', 'Carrés entiers', '', 0, 9, () => maj())];
    [[1, 4], [1, 2], [3, 4]].forEach(([a, b]) => { const q = h('button', {class:'pt', 'aria-label':'Colorier ' + nom(a, b) + ' du carré', html:fr(a, b)}); q.onclick = () => pose(bloc(4*a/b)); ctl.append(q); });
    const R = h('button', {class:'pt'}, 'Ranger en colonnes'), V = h('button', {class:'pt'}, 'Effacer'); R.onclick = () => { e.cases = null; maj(); }; V.onclick = () => { e.n = 0; e.u = 0; e.cases = null; maj(); }; ctl.append(R, V); maj(); }},

  {id:'convert', t:'Fraction ⇄ décimal', d:'Passer d’une fraction à un nombre à virgule.', e:{bi:1, a:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 216);
    surGrille(svg, {x:70, y:8, c:200}, i => { const b = BAS100[e.bi]; e.a = Math.min(b, Math.ceil((i + 1)*b/100)); maj(); });
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const b = BAS100[e.bi], a = e.a, k = 100/b; svg.append(grille({x:70, y:8, c:200, niv:2, n:a*k}).g);
      ecris(txt, `<div class="og">${fr(a, b)}${EG}${fr(a*k, 100)}${EG}<span>${dec(a*k, 100)}</span></div><p>Pour avoir 100 en bas : <b>× ${k}</b> en haut et en bas.</p><p>${a*k} centièmes : ${dec(a*k, 100)}. C’est aussi ${a*k} %.</p>`); };
    const C = [pas(ctl, e, 'a', 'Haut', 'h', 0, () => BAS100[e.bi], () => maj()), pas(ctl, e, 'bi', 'Bas', 'b', 0, BAS100.length - 1, () => maj(), {aff:x => BAS100[x]})]; maj(); }},

  {id:'droite', t:'Droite et zoom', d:'Placer une fraction sur la ligne des nombres.', e:{d:2, a:5, zoom:false, de:0}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 230); const X0 = 24, W = 292, UMAX = 20; let T = 4, lo = 0, yL = 120;
    /* la ligne va jusqu'à 20. Au-delà de 4 unités, on en voit 4 à la fois : la fenêtre avance avec le nombre. */
    let gel = null; tireOutil(svg, (q, debut) => { if(debut) gel = [lo, T/e.d]; const v = lo*e.d + Math.max(0, Math.min(T, Math.round((q.x - X0)/W*T))); if(v !== e.a){ e.a = v; maj(); } }, () => { gel = null; maj(); });
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {d, a} = e, need = Math.max(2, Math.ceil(a/d)), max = gel ? gel[1] : Math.min(4, need);
      lo = gel ? gel[0] : need <= 4 ? 0 : Math.max(0, Math.ceil(a/d) - max, Math.min(Math.floor(a/d), Math.round(Number(e.de) || 0))); if(!gel) e.de = lo;
      const px = i => X0 + W*(i - lo*d)/T, g = s('g', {class:'ligne'}); T = max*d; yL = e.zoom ? 86 : 120;
      const q = Math.min(Math.floor(a/d), lo + max - 1), r = a - q*d;
      if(e.zoom) g.append(s('rect', {x:px(q*d), y:yL - 15, width:W/max, height:30, rx:6, class:'tsel'}));
      g.append(s('line', {x1:X0 - 8, y1:yL, x2:X0 + W + 8, y2:yL, class:'axe'}));
      for(let i = lo*d; i <= lo*d + T; i++){ const M = i % d === 0, l = M ? 11 : 6; g.append(s('line', {x1:px(i), y1:yL - l, x2:px(i), y2:yL + l, class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(i), yL + 31, i/d, 'etiq', 16)); }
      if(lo > 0){ g.append(tx(X0 - 15, yL + 5, '…', 'etiq doux', 15));
        if(!e.zoom){ const N = lo + max, ox = v => X0 + 40 + (W - 80)*v/N; g.append(s('rect', {x:ox(lo), y:5, width:ox(N) - ox(lo), height:16, rx:5, class:'tsel'}), s('line', {x1:ox(0), y1:13, x2:ox(N), y2:13, class:'tmin'}));
          for(let u = 0; u <= N; u++) g.append(s('line', {x1:ox(u), y1:10, x2:ox(u), y2:16, class:'tmin'})); g.append(s('circle', {cx:ox(a/d), cy:13, r:3.6, class:'marque'}), tx(ox(0) - 10, 18, '0', 'etiq doux', 12), tx(ox(N) + 12, 18, N, 'etiq doux', 12)); } }
      const hs = Math.min(24, W/T*.9); for(let i = lo*d; i < a; i++) g.append(s('path', {d:`M${px(i)},${yL - 5} Q${(px(i) + px(i + 1))/2},${yL - 5 - 2*hs} ${px(i + 1)},${yL - 5}`, class:'saut'}));
      g.append(s('path', {d:`M${px(a)},${yL - 13} l-8,-14 l16,0Z`, class:'marque'}), fsvg(Math.max(22, Math.min(318, px(a))), yL - 54, a, d, 16));
      if(e.zoom){ const y2 = 196, zx = i => X0 + W*i/d; g.append(s('line', {x1:px(q*d), y1:yL + 15, x2:X0, y2:y2 - 14, class:'tmin'}), s('line', {x1:px(q*d) + W/max, y1:yL + 15, x2:X0 + W, y2:y2 - 14, class:'tmin'}), s('line', {x1:X0 - 8, y1:y2, x2:X0 + W + 8, y2:y2, class:'axe'}));
        for(let i = 0; i <= d; i++){ const M = i === 0 || i === d; g.append(s('line', {x1:zx(i), y1:y2 - (M ? 11 : 7), x2:zx(i), y2:y2 + (M ? 11 : 7), class:M ? 'tmaj' : 'tmin'}), tx(zx(i), y2 + 28, M ? q + i/d : (q*d + i) + '/' + d, M ? 'etiq' : 'etiq doux', M ? 16 : d > 6 ? 10.5 : 13)); }
        g.append(s('path', {d:`M${zx(r)},${y2 - 13} l-8,-14 l16,0Z`, class:'marque'})); }
      svg.append(g); const v = [2, 4, 5, 10].includes(d) ? ' En nombre à virgule : ' + String(a/d).replace('.', ',') + '.' : '';
      ecris(txt, `<div class="og">${fr(a, d)}${mixte(a, d)}</div><p>Chaque unité est coupée en <b class="lb">${d}</b>. On fait <b class="lh">${plu(a, 'saut')}</b> depuis 0.</p><p class="doux">${a % d ? `Entre ${Math.floor(a/d)} et ${Math.floor(a/d) + 1}.` : `Pile sur ${a/d}.`}${v}${lo > 0 ? ` La ligne part de 0 : tu en vois le bout de ${lo} à ${lo + max}.` : ''}</p>`); };
    const C = [pas(ctl, e, 'a', 'Haut', 'h', 0, () => UMAX*e.d, () => maj()), pas(ctl, e, 'd', 'Bas', 'b', 2, 10, () => maj()), bascule(ctl, e, 'zoom', [ico('loupe'), ' Zoom'], () => maj())]; maj(); }},

  {id:'comparer', t:'Comparer', d:'Laquelle des deux fractions est la plus grande ?', e:{a1:2, b1:3, a2:3, b2:4, rec:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 200); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {a1, b1, a2, b2} = e, D = ppcm(b1, b2), A1 = a1*D/b1, A2 = a2*D/b2, rec = e.rec && b1 !== b2; R.b.disabled = b1 === b2;
      [[a1, b1, A1, 18, 'A'], [a2, b2, A2, 118, 'B']].forEach(([a, b, A, y, L]) => { const F = barre({x:36, y, w:232, h:62, n:rec ? D : b}); F.parts.forEach((part, i) => prendre(part, i < (rec ? A : a)));
        F.touche = part => { e[L === 'A' ? 'a1' : 'a2'] = rec ? Math.floor(part.i*b/D) + 1 : part.i + 1; maj(); };
        svg.append(F.g, tx(16, y + 39, L, 'etiq', 22), fsvg(306, y + 28, rec ? A : a, rec ? D : b, 21)); if(rec) svg.append(traits(F, b)); });
      const sig = A1 < A2 ? '&lt;' : A1 > A2 ? '&gt;' : '=';
      ecris(txt, `<div class="og">${fr(a1, b1)}<span class="sig">${sig}</span>${fr(a2, b2)}</div><p>` + (b1 === b2 ? 'Même bas : les parts ont la même taille. On compare les hauts.' : a1 === a2 ? 'Même haut : autant de parts. Les plus grosses gagnent : celles du plus petit bas.' : `Bas différents : on recoupe tout en ${D} parts. ${fr(A1, D)} et ${fr(A2, D)}`) +
        `</p><p class="doux">${A1 === A2 ? 'La même quantité.' : `${A1 > A2 ? 'A' : 'B'} est plus grand.`}</p>`); };
    const C = [pas(ctl, e, 'a1', 'A haut', 'h', 1, () => e.b1, () => maj()), pas(ctl, e, 'b1', 'A bas', 'b', 2, 6, () => maj()), pas(ctl, e, 'a2', 'B haut', 'h', 1, () => e.b2, () => maj()), pas(ctl, e, 'b2', 'B bas', 'b', 2, 6, () => maj())];
    const R = bascule(ctl, e, 'rec', 'Recouper en mêmes parts', () => maj()); C.push(R); maj(); }},

  {id:'quantite', t:'Fraction d’une quantité', d:'Trois quarts de 20 : on partage, puis on prend.', e:{N:20, b:4, a:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 240); svg.setAttribute('viewBox', '0 20 340 240'); svg.classList.add('touche'); const zone = s('g', {class:'jetons'}); svg.append(zone);
    const maj = () => { C[2].sync(); e.N = Math.max(e.b, Math.min(Math.floor(60/e.b)*e.b, Math.round(e.N/e.b)*e.b)); C.forEach(c => c.sync()); const {N, b, a} = e, u = N/b;
      dessineTas(zone, N, b, new Set(Array.from({length:a}, (_, i) => i)), j => { e.a = e.a === j + 1 ? j : j + 1; maj(); });
      ecris(txt, `<div class="og">${fr(a, b)}<span>de ${N}</span>${EG}<span>${a*u}</span></div><p>Partager en <b class="lb">${b}</b> : ${N} ÷ ${b} = <b>${u}</b></p><p>Prendre <b class="lh">${plu(a, 'part')}</b> : ${a} × ${u} = <b>${a*u}</b></p>`); };
    const C = [pas(ctl, e, 'N', 'Quantité', '', () => e.b, () => Math.floor(60/e.b)*e.b, () => maj(), {pas:() => e.b}), pas(ctl, e, 'a', 'Haut', 'h', 0, () => e.b, () => maj()), pas(ctl, e, 'b', 'Bas', 'b', 2, 6, () => maj())]; C.forEach(c => c.sync()); maj(); }},

  {id:'ajouter', t:'Additionner', d:'Ajouter deux fractions qui ont le même bas.', e:{d:5, a:2, c:1}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 200); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {d, a, c} = e, t = a + c;
      const M = unites({forme:'barre', U:Math.max(1, Math.ceil(t/d)), n:d, box:{x:22, y:8, w:296, h:184}}); M.parts.forEach((part, i) => { prendre(part, i < a); part.classList.toggle('deux', i >= a && i < t); }); svg.append(M.g);
      M.touche = part => { const i = M.parts.indexOf(part); if(i < e.a) e.a = i + 1; else e.c = Math.min(e.d, i + 1 - e.a); maj(); };
      ecris(txt, `<div class="og">${fr(a, d)}<span class="eg">+</span>${fr(c, d)}${EG}${fr(t, d)}${mixte(t, d)}</div><p>Même bas : on ajoute les hauts. <span class="c1">${a}</span> + <span class="c2">${c}</span> = <b>${t}</b></p><p class="doux">Le bas ne change pas : ce sont toujours des ${PL(d)}.</p>`); };
    const C = [pas(ctl, e, 'a', '1er haut', 'h', 0, () => e.d, () => maj()), pas(ctl, e, 'c', '2e haut', 'c', 0, () => e.d, () => maj()), pas(ctl, e, 'd', 'Bas', 'b', 2, 10, () => maj())]; maj(); }},

  {id:'fois', t:'Multiplier', d:'Un nombre entier fois une fraction.', e:{n:3, a:2, b:5}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 300);
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(c => c.sync()); svg.textContent = ''; const {n, a, b} = e, t = n*a;
      const M = unites({forme:'barre', U:Math.max(1, Math.ceil(t/b)), n:b, box:{x:22, y:8, w:296, h:284}}); M.parts.forEach((part, i) => { const gr = Math.floor(i/a); prendre(part, i < t && gr % 2 === 0); part.classList.toggle('deux', i < t && gr % 2 === 1); }); svg.append(M.g);
      ecris(txt, `<div class="og"><span>${n} ×</span>${fr(a, b)}${EG}${fr(t, b)}${mixte(t, b)}</div><p>${n} fois ${plu(a, 'part')} : <b class="lh">${n} × ${a} = ${t}</b></p><p class="doux">On multiplie le haut. Le bas ne change pas : ce sont toujours des ${PL(b)}.</p>`); };
    const C = [pas(ctl, e, 'n', 'Fois', '', 1, () => Math.min(6, Math.floor(4*e.b/e.a)), () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'Bas', 'b', 2, 8, () => maj())]; maj(); }}
];

/* ═════════ LES OUTILS, SUITE : deux outils refaits, sept nouveaux ═════════
   La règle de ces outils : on agit SUR le dessin (toucher, tirer), le calcul suit tout de suite. Les boutons − / + restent pour régler finement. */
const ptSvg = (svg, ev) => { const q = svg.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; return q.matrixTransform(svg.getScreenCTM().inverse()); };
/* tirer dans le dessin d'un outil : fn(point, debut) à l'appui puis en glissant ; fin() quand on lâche */
function tireOutil(svg, fn, fin){ svg.classList.add('drag'); let bas = false;
  svg.onpointerdown = ev => { bas = true; try { svg.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); fn(ptSvg(svg, ev), true); };
  svg.onpointermove = ev => { if(bas) fn(ptSvg(svg, ev), false); };
  svg.onpointerup = svg.onpointercancel = () => { if(bas){ bas = false; if(fin) fin(); } }; }
/* une case où l'on écrit son nombre : e[k] garde « 12,5 » (jamais vide, jamais de zéros inutiles) */
const netNombre = (t, ent, de) => { t = String(t).replace(/\./g, ',').replace(/[^\d,]/g, ''); const i = t.indexOf(',');
  const en = (i < 0 ? t : t.slice(0, i)).replace(/^0+(?=\d)/, '').slice(0, ent), d = i < 0 || !de ? '' : t.slice(i + 1).replace(/,/g, '').slice(0, de);
  return {brut:(en || (i >= 0 ? '0' : '')) + (i >= 0 && de ? ',' + d : ''), val:(en || '0') + (d.replace(/0+$/, '') ? ',' + d.replace(/0+$/, '') : '')}; };
function champ(ctl, e, k, lab, maj, o){ o = o || {}; const ent = o.ent || 3, de = o.dec === undefined ? 3 : o.dec;
  const inp = h('input', {type:'text', inputmode:de ? 'decimal' : 'numeric', autocomplete:'off', enterkeyhint:'done', 'aria-label':lab, maxlength:ent + de + 1});
  inp.oninput = () => { const r = netNombre(inp.value, ent, de); if(r.brut !== inp.value) inp.value = r.brut; if(o.pasZero && !mil(r.val)) return; if(r.val !== e[k]){ e[k] = r.val; maj(); } };
  inp.onblur = () => { inp.value = e[k]; }; inp.onkeydown = ev => { if(ev.key === 'Enter') inp.blur(); }; inp.onfocus = () => { try { inp.select(); } catch(_){} };
  ctl.append(h('label', {class:'champ'}, h('small', null, lab), inp, o.unite ? h('small', null, o.unite) : ''));
  return {sync(){ const r = netNombre(e[k], ent, de); if(o.pasZero && !mil(r.val)) r.val = o.pasZero; e[k] = r.val; if(document.activeElement !== inp) inp.value = e[k]; }}; }
const fmtM = N => (N < 0 ? '−' : '') + String(Math.abs(N)/1000).replace('.', ',');          // des millièmes (un entier) vers « 3,47 »
const simple = (t, D) => { const g = pgcd(Math.abs(t), D); return g > 1 && t ? `${EG}${fr(t/g, D/g)}` : ''; };
const parts2 = D => PART[D] ? PL(D) : 'parts';
const par = v => v < 0 ? `(${rel(v)})` : String(v);
/* la notation scientifique d'un nombre écrit « 0,045 » : [« 4,5 », −2] */
const sciDe = t => { const [en, d = ''] = String(t).split(','), tout = (en + d), i = tout.search(/[1-9]/); if(i < 0) return ['0', 0]; const ch = tout.slice(i).replace(/0+$/, ''); return [ch[0] + (ch.length > 1 ? ',' + ch.slice(1) : ''), en.length - 1 - i]; };

const O2 = [
  /* ───── Additionner, soustraire : deux tablettes, on recoupe si les parts n'ont pas la même taille ───── */
  {id:'ajouter', t:'Additionner, soustraire', d:'Deux fractions, même quand les bas sont différents.', e:{a:1, b:2, c:1, d:4, op:'+', rec:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 240); svg.classList.add('touche');
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {a, b, c, d} = e, meme = b === d, D = ppcm(b, d), A = a*D/b, B = c*D/d, rec = e.rec || meme, coupe = rec && !meme, moins = e.op === '−', t = moins ? A - B : A + B;
      R.b.hidden = meme; R.b.classList.toggle('agir', !rec);
      [['a', a, b, A, 10, 'A'], ['c', c, d, B, 84, 'B']].forEach(([k, haut, bas, H, y, L]) => { const F = barre({x:36, y, w:232, h:50, n:coupe ? D : bas});
        F.parts.forEach((part, i) => { const on = i < (coupe ? H : haut); if(k === 'a') prendre(part, on); else part.classList.toggle('deux', on); });
        F.touche = part => { e[k] = coupe ? Math.floor(part.i*bas/D) + 1 : part.i + 1; maj(); };
        svg.append(F.g, tx(16, y + 33, L, 'etiq', 20), fsvg(306, y + 22, coupe ? H : haut, coupe ? D : bas, 19)); if(coupe) svg.append(traits(F, bas)); });
      svg.append(tx(152, 79, e.op, 'etiq', 21), tx(16, 209, '=', 'etiq', 22));
      if(!rec || t < 0) svg.append(s('rect', {x:36, y:176, width:232, height:50, rx:8, fill:'none', stroke:'var(--trait2)', 'stroke-width':2, 'stroke-dasharray':'6 6'}), tx(152, 207, rec ? 'B est plus grand que A' : 'pas la même taille de parts', 'etiq doux', 14));
      else { const U = Math.max(1, Math.ceil(t/D)), w = (232 - 8*(U - 1))/U;
        for(let u = 0; u < U; u++){ const F = barre({x:36 + u*(w + 8), y:176, w, h:50, n:D}); F.parts.forEach((part, i) => { const g = u*D + i; if(moins){ prendre(part, g < t); part.classList.toggle('ote', g >= t && g < A); } else { prendre(part, g < A); part.classList.toggle('deux', g >= A && g < t); } }); svg.append(F.g); }
        svg.append(fsvg(306, 198, t, D, 19)); }
      const op = `<span class="eg">${e.op}</span>`, verbe = moins ? 'enlève' : 'ajoute';
      ecris(txt, `<div class="og">${fr(a, b)}${op}${fr(c, d)}${EG}` + (!rec ? '<span>?</span>' : t < 0 ? `<span>−</span>${fr(-t, D)}` : fr(t, D) + simple(t, D) + (t >= D ? mixte(t, D) : '')) + '</div><p>' +
        (!rec ? 'Bas différents : les parts n’ont pas la même taille. On ne peut pas les compter ensemble. Touche « Recouper ».' : meme ? `Même bas : on ${verbe} les hauts. ${A} ${e.op} ${B} = <b>${rel(t)}</b>` : `On recoupe tout en <b class="lb">${D}</b> parts : ${fr(a, b)} = ${fr(A, D)} et ${fr(c, d)} = ${frp(B, D, '.')} Puis ${A} ${e.op} ${B} = <b>${rel(t)}</b>`) + '</p><p class="doux">' +
        (rec && t < 0 ? 'On enlève plus que ce qu’on a : le résultat est un nombre négatif.' : rec ? `Le bas ne change pas : ce sont toujours des ${parts2(D)}.` : 'Recouper ne change pas la quantité. Ça change seulement la taille des parts.') + '</p>'); };
    const C = [seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => maj()), pas(ctl, e, 'a', 'A haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'A bas', 'b', 2, 6, () => maj()), pas(ctl, e, 'c', 'B haut', 'c', 1, () => e.d, () => maj()), pas(ctl, e, 'd', 'B bas', 'b', 2, 6, () => maj())];
    const R = bascule(ctl, e, 'rec', 'Recouper en mêmes parts', () => maj()); C.push(R); maj(); }},

  /* ───── Multiplier : un entier fois une fraction (des paquets), ou une fraction d'une fraction (le rectangle) ───── */
  {id:'fois', t:'Multiplier', d:'Un entier fois une fraction. Ou une fraction d’une fraction.', e:{mode:'ent', n:3, a:2, b:5, c:1, d:2}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 300); const X = 62, Y = 56, W = 226, H = 196;
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const rectangle = e.mode === 'frac', {n, a, b, c, d} = e; EL.n.hidden = rectangle; EL.c.hidden = EL.d.hidden = !rectangle; svg.classList.toggle('touche', rectangle);
      if(!rectangle){ const t = n*a, M = unites({forme:'barre', U:Math.max(1, Math.ceil(t/b)), n:b, box:{x:22, y:8, w:296, h:284}}); M.parts.forEach((part, i) => { const gr = Math.floor(i/a); prendre(part, i < t && gr % 2 === 0); part.classList.toggle('deux', i < t && gr % 2 === 1); }); svg.append(M.g);
        ecris(txt, `<div class="og"><span>${n} ×</span>${fr(a, b)}${EG}${fr(t, b)}${mixte(t, b)}</div><p>${n} fois ${plu(a, 'part')} : <b class="lh">${n} × ${a} = ${t}</b></p><p class="doux">On multiplie le haut. Le bas ne change pas : ce sont toujours des ${PL(b)}.</p>`); return; }
      const g = s('g'), cw = W/b, rh = H/d;
      for(let r = 0; r < d; r++) for(let q = 0; q < b; q++){ const k = s('rect', {x:X + q*cw, y:Y + r*rh, width:cw, height:rh, class:'rc' + (q < a && r < c ? ' deux' : q < a ? ' ca' : r < c ? ' cb' : '')}); k.addEventListener('click', () => { e.a = q + 1; e.c = r + 1; maj(); }); g.append(k); }
      g.append(s('rect', {x:X, y:Y, width:W, height:H, rx:3, class:'rcadre'}), fsvg(X + W*a/b/2, Y - 34, a, b, 17), s('path', {d:`M${X + 2},${Y - 7} h${W*a/b - 4}`, class:'racc h'}), fsvg(X - 30, Y + H*c/d/2 - 4, c, d, 17), s('path', {d:`M${X - 7},${Y + 2} v${H*c/d - 4}`, class:'racc b'})); svg.append(g);
      ecris(txt, `<div class="og">${fr(c, d)}<span class="eg">×</span>${fr(a, b)}${EG}${fr(a*c, b*d)}${simple(a*c, b*d)}</div><p>${b} colonnes × ${d} rangées : <b class="lb">${b*d} cases</b>. Les cases foncées : ${c} × ${a} = <b class="lh">${a*c}</b></p><p>On multiplie les hauts entre eux, et les bas entre eux.</p><p class="doux">${c < d ? `C’est « ${nom(c, d)} de ${nom(a, b)} » : plus petit que ${nom(a, b)}.` : 'Prendre tout : ça ne change rien.'} Touche une case pour changer.</p>`); };
    const C = [seg(ctl, e, 'mode', [['ent', 'Entier × fraction'], ['frac', 'Fraction × fraction']], () => maj())], EL = {};
    [['n', 'Fois', '', 1, () => Math.min(6, Math.floor(4*e.b/e.a))], ['a', 'Haut', 'h', 1, () => e.b], ['b', 'Bas', 'b', 2, 8], ['c', '2e haut', 'h', 1, () => e.d], ['d', '2e bas', 'b', 2, 6]].forEach(([k, lab, cls, mn, mx]) => { C.push(pas(ctl, e, k, lab, cls, mn, mx, () => maj())); EL[k] = ctl.lastElementChild; }); maj(); }},

  /* ───── Diviser par une fraction : combien de paquets ? ───── */
  {id:'diviser', t:'Diviser par une fraction', d:'Combien de fois ça rentre ? Et pourquoi on retourne la fraction.', e:{N:2, a:1, b:4}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 280);
    const maj = () => { for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {N, a, b} = e, T = N*b, q = Math.floor(T/a), r = T % a;
      const M = unites({forme:'barre', U:N, n:b, box:{x:22, y:8, w:296, h:264}}); M.parts.forEach((part, i) => { const gr = Math.floor(i/a), plein = gr < q; prendre(part, plein && gr % 2 === 0); part.classList.toggle('deux', plein && gr % 2 === 1); }); svg.append(M.g);
      ecris(txt, `<div class="og"><span>${N} ÷</span>${fr(a, b)}${EG}` + (a === 1 ? `<span>${N} × ${b}</span>${EG}<span>${T}</span>` : `<span>${N} ×</span>${fr(b, a)}${EG}${fr(T, a)}${mixte(T, a)}`) + `</div><p>Dans ${plu(N, 'tablette')} : ${N} × ${b} = <b class="lb">${T} ${PL(b)}</b>.</p><p>` +
        (a === 1 ? `Un paquet = 1 part. Ça rentre <b class="lh">${T} fois</b>.` : `Des paquets de ${a} parts : <b class="lh">${plu(q, 'paquet')}</b>${r ? ` et il reste ${plu(r, 'part')} : ${fr(r, a)} de paquet` : ''}.`) +
        `</p><p class="doux">Diviser par ${fr(a, b)} : multiplier par son inverse${a === 1 ? `, ${b}.` : ` ${frp(b, a, '.')}`} Un paquet sur deux change de couleur.</p>`); };
    const C = [pas(ctl, e, 'N', 'Tablettes', '', 1, 4, () => maj()), pas(ctl, e, 'a', 'Haut', 'h', 1, () => e.b, () => maj()), pas(ctl, e, 'b', 'Bas', 'b', 2, 8, () => maj())]; maj(); }},

  /* ───── Le glisse-nombre : × 10, ÷ 10, puissances de 10 ───── */
  {id:'glisse', t:'Glisse-nombre', d:'× 10, ÷ 10, puissances de 10 : les chiffres glissent, la virgule reste.', e:{n:'2,5', k:0, puiss:false}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 196); svg.setAttribute('viewBox', '0 44 340 196'); const rang = h('div', {class:'recol mini'}); let A = null, vu = '';
    const S2 = {svg, x:ev => ptSvg(svg, ev).x, vif(){}};
    const texte = () => { if(!A) return; const k = A.k(), n = milliers(e.n), v = milliers(A.lit()), K = Math.abs(k), f = milliers(10**K), [m, x] = sciDe(A.lit()); e.k = k;
      ecris(txt, `<div class="og"><span>${n}${k > 0 ? ` × ${e.puiss ? p10(k) : f}` : k < 0 ? (e.puiss ? ` × ${p10(k)}` : ` ÷ ${f}`) : ''}${k ? ' = ' + v : ''}</span></div><p>` +
        (k > 0 ? `Les chiffres glissent de ${plu(K, 'colonne')} vers la gauche : chaque chiffre vaut ${f} fois plus.` : k < 0 ? `Les chiffres glissent de ${plu(K, 'colonne')} vers la droite : chaque chiffre vaut ${f} fois moins.` : 'Tire les chiffres avec le doigt. Ou touche « × 10 » et « ÷ 10 ».') + '</p>' +
        (e.puiss ? `<p>Notation scientifique : <b>${v} = ${m} × ${p10(x)}</b></p><p class="doux">L’exposant dit combien de colonnes on glisse. Négatif : vers la droite.</p>` : '<p class="doux">La virgule ne bouge pas. Les zéros gris remplissent les colonnes vides.</p>')); };
    const maj = () => { C.forEach(x => x.sync()); const cle = e.n + '|' + e.puiss; if(cle !== vu){ if(vu && vu.split('|')[0] !== e.n) e.k = 0; vu = cle; svg.textContent = ''; rang.textContent = ''; A = null; const G = glisseN(S2, {n:e.n, but:99, puiss:e.puiss, ctl:rang, on:texte}); A = G; G.pose(e.k | 0); } texte(); };
    const C = [champ(ctl, e, 'n', 'Ton nombre', () => maj(), {ent:3, dec:3, pasZero:'2,5'})]; ctl.append(rang); C.push(bascule(ctl, e, 'puiss', 'Puissances de 10', () => maj()));
    const z = h('button', {class:'pt'}, 'Remettre'); z.onclick = () => { if(A) A.pose(0); }; ctl.append(z); maj(); }},

  /* ───── Arrondir : entre deux voisins, lequel est le plus proche ? ───── */
  {id:'arrondir', t:'Arrondir', d:'Entre deux nombres ronds : le plus proche gagne.', e:{n:'3,47', r:1}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 20 340 170'); const X0 = 34, W = 272, yL = 112; let base = null;
    const pasDe = () => 10**(3 - e.r);
    tireOutil(svg, (q, debut) => { const st = pasDe(), N = mil(e.n); if(debut) base = Math.min(Math.floor(N/st)*st, 999000 - st); const i = Math.max(0, Math.min(10, Math.round((q.x - X0)/W*10))); e.n = fmtM(base + i*st/10); maj(); }, () => { base = null; maj(); });
    const maj = () => { C.forEach(x => x.sync()); svg.textContent = ''; const st = pasDe(), N = mil(e.n), lo = base !== null ? base : Math.floor(N/st)*st, hi = lo + st, pos = (N - lo)/st, haut = (N - lo)*2 >= st, R = haut ? hi : lo, px = f => X0 + W*f, g = s('g', {class:'ligne'}), f = v => ecrisMil(v, e.r), rond = N === lo || N === hi;
      const mot = ['à l’unité', 'au dixième', 'au centième'][e.r];
      g.append(s('rect', {x:haut ? px(.5) : px(0), y:yL - 16, width:W/2, height:32, rx:6, class:'tsel'}), s('line', {x1:X0 - 10, y1:yL, x2:X0 + W + 10, y2:yL, class:'axe'}));
      for(let i = 0; i <= 10; i++){ const M = i % 10 === 0, mi = i === 5; g.append(s('line', {x1:px(i/10), y1:yL - (M ? 13 : mi ? 10 : 6), x2:px(i/10), y2:yL + (M ? 13 : mi ? 10 : 6), class:M || mi ? 'tmaj' : 'tmin'})); }
      g.append(tx(px(0), yL + 38, f(lo), 'etiq', 18), tx(px(1), yL + 38, f(hi), 'etiq', 18), tx(px(.5), yL + 34, 'milieu : ' + fmtM(lo + st/2), 'etiq doux', 12.5));
      if(!rond) g.append(s('path', {d:`M${px(pos)},${yL - 22} Q${(px(pos) + px(haut ? 1 : 0))/2},${yL - 62} ${px(haut ? 1 : 0)},${yL - 20}`, class:'saut'}));
      g.append(s('path', {d:`M${px(pos)},${yL - 9} l-9,-15 l18,0Z`, class:'marque'}), tx(Math.max(30, Math.min(310, px(pos))), yL - 36 - (rond ? 0 : 26), fmtM(N), 'etiq', 19)); svg.append(g);
      ecris(txt, `<div class="og"><span>${fmtM(N)} ≈ ${f(R)}</span><span class="doux" style="font-size:.75em;font-weight:400">${mot} près</span></div><p>` +
        (rond ? `${fmtM(N)} est déjà rond ${mot}.` : `${fmtM(N)} est entre <b>${f(lo)}</b> et <b>${f(hi)}</b>. ` + ((N - lo)*2 === st ? 'Pile au milieu : la règle dit qu’on monte.' : `Le plus proche : <b class="lh">${f(R)}</b>.`)) +
        `</p><p class="doux">Le chiffre d’après décide : 0, 1, 2, 3, 4 on reste. 5, 6, 7, 8, 9 on monte. Tire le triangle pour essayer.</p>`); };
    const C = [champ(ctl, e, 'n', 'Ton nombre', () => { base = null; maj(); }, {ent:3, dec:3}), seg(ctl, e, 'r', [[0, 'À l’unité'], [1, 'Au dixième'], [2, 'Au centième']], () => { base = null; maj(); })]; maj(); }},

  /* ───── Poser l'opération : les virgules l'une sous l'autre ───── */
  {id:'posee', t:'Poser l’opération', d:'Additionner ou soustraire deux nombres à virgule : aligner les virgules.', e:{a:'12,5', b:'3,75', op:'+', k:1}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 190); svg.setAttribute('viewBox', '0 44 340 190'); const xv = 196, y = 84; let k0 = 0, x0 = 0, vu = '';
    tireOutil(svg, (q, debut) => { if(debut){ x0 = q.x; k0 = e.k; return; } const v = Math.max(-2, Math.min(2, k0 + Math.round((q.x - x0)/PW))); if(v !== e.k){ e.k = v; maj(); } });
    const maj = () => { C.forEach(x => x.sync()); const cle = e.a + '|' + e.b; if(cle !== vu){ if(vu) e.k = Math.max(-2, Math.min(2, nbDec(e.a) - nbDec(e.b))); vu = cle; } e.k = Math.max(-2, Math.min(2, e.k | 0));
      svg.textContent = ''; const {a, b, k} = e, d = Math.max(nbDec(a), nbDec(b)), ok = k === 0, r = e.op === '+' ? mil(a) + mil(b) : mil(a) - mil(b), g1 = s('g'), g2 = s('g', {class:'pglisse'});
      ecritCol(g1, ok ? zeros(a, d) : a, xv, y); ecritCol(g2, ok ? zeros(b, d) : b, xv, y + 58); g2.style.transform = `translateX(${k*PW}px)`;
      svg.append(g1, g2, tx(xv - 4.2*PW, y + 58, e.op, 'pch', 38), s('line', {x1:xv - 4.6*PW, y1:y + 76, x2:xv + 3*PW + 8, y2:y + 76, class:'ptrait'}));
      if(ok){ const gr = s('g'); ecritCol(gr, ecrisMil(Math.abs(r), d), xv, y + 130, 'res'); if(r < 0) gr.append(tx(xv - 4.2*PW, y + 130, '−', 'pch res', 38)); svg.append(gr); } else svg.append(tx(xv, y + 126, 'les virgules ne sont pas alignées', 'etiq doux', 14));
      G.disabled = k <= -2; D.disabled = k >= 2; AL.hidden = ok;
      ecris(txt, `<div class="og"><span>${a} ${e.op} ${b} = ${ok ? (r < 0 ? '−' : '') + ecrisMil(Math.abs(r), d) : '?'}</span></div><p>` +
        (ok ? 'Les virgules sont l’une sous l’autre. On calcule colonne par colonne : les dixièmes avec les dixièmes, les centièmes avec les centièmes.' : 'Glisse le nombre du bas : sa virgule doit venir sous celle du haut.') + '</p><p class="doux">' +
        (ok ? (nbDec(a) !== nbDec(b) ? `Les zéros gris ne changent pas le nombre : ${nbDec(a) < nbDec(b) ? a : b} = ${(nbDec(a) < nbDec(b) ? zeros(a, d) : zeros(b, d)).replace(/~/g, '')}.` : 'Même nombre de chiffres après la virgule : rien à ajouter.') + (r < 0 ? ' Le haut est plus petit que le bas : résultat négatif.' : '') : 'Sinon, on ajoute des dixièmes avec des centièmes : ce n’est pas la même taille.') + '</p>'); };
    const C = [champ(ctl, e, 'a', 'Haut', () => maj(), {ent:3, dec:2}), seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => maj()), champ(ctl, e, 'b', 'Bas', () => maj(), {ent:3, dec:2})];
    const G = h('button', {'aria-label':'Glisser le nombre du bas vers la gauche'}, ico('gauche')), D = h('button', {'aria-label':'Glisser le nombre du bas vers la droite'}, ico('versDroite')), AL = h('button', {class:'pt agir'}, 'Aligner les virgules');
    G.onclick = () => { e.k--; maj(); }; D.onclick = () => { e.k++; maj(); }; AL.onclick = () => { e.k = 0; maj(); }; ctl.append(h('div', {class:'recol mini'}, G, D), AL); maj(); }},

  /* ───── Pourcentage d'un prix : réduction, augmentation ───── */
  {id:'solde', t:'Pourcentage d’un prix', d:'Soldes, pourboire, hausse : combien ça fait en euros ?', e:{N:'40', p:25, sens:'−'}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 10 340 170'); const X0 = 20, W = 300, yB = 70, HB = 52;
    const euro = c => (Math.round(c)/100).toFixed(2).replace('.', ',').replace(/,00$/, '') + ' €', large = () => e.sens === '+' ? W/1.5 : W;
    tireOutil(svg, q => { const v = Math.round((e.sens === '+' ? (q.x - X0 - large())/large() : (q.x - X0)/large())*20)*5; e.p = Math.max(0, Math.min(e.sens === '+' ? 50 : 100, v)); maj(); });
    const maj = () => { C.forEach(x => x.sync()); svg.textContent = ''; const N = Math.round(mil(e.N)/10), p = e.p, plus = e.sens === '+', L = large(), part = N*p/100, fin = plus ? N + part : N - part, g = s('g', {class:'ligne'}), x1 = X0 + L*p/100;
      g.append(s('rect', {x:X0, y:yB, width:L, height:HB, rx:8, fill:'var(--carte)', stroke:'var(--encre)', 'stroke-width':2.5}));
      if(plus){ if(p) g.append(s('rect', {x:X0 + L, y:yB, width:L*p/100, height:HB, rx:4, fill:'var(--pris)', stroke:'var(--haut)', 'stroke-width':2.5})); }
      else if(p) g.append(s('rect', {x:X0, y:yB, width:L*p/100, height:HB, rx:8, fill:'var(--pris)', stroke:'var(--haut)', 'stroke-width':2.5}));
      for(let i = 0; i <= (plus ? 15 : 10); i++){ const M = i % 5 === 0; g.append(s('line', {x1:X0 + L*i/10, y1:yB + HB + 4, x2:X0 + L*i/10, y2:yB + HB + (M ? 14 : 9), class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(X0 + L*i/10, yB + HB + 32, i*10 + ' %', 'etiq doux', 12.5)); }
      const xm = plus ? X0 + L + L*p/200 : X0 + L*p/200; if(p) g.append(tx(Math.max(40, Math.min(300, xm)), yB - 12, `${p} % : ${euro(part)}`, 'etiq', 15));
      if(!plus && p < 100) g.append(tx(Math.max(x1 + 34, Math.min(300, (x1 + X0 + L)/2)), yB + HB/2 + 6, euro(fin), 'etiq', 15)); if(plus) g.append(tx(X0 + L/2, yB + HB/2 + 6, euro(N), 'etiq', 15));
      g.append(tx(X0 + (plus ? L*(1 + p/100) : L)/2, yB + HB + 58, plus ? `nouveau prix : ${euro(fin)}` : `il reste à payer : ${euro(fin)}`, 'etiq', 16)); svg.append(g);
      const coef = String(plus ? (100 + p)/100 : (100 - p)/100).replace('.', ',');
      ecris(txt, `<div class="og"><span>${p} % de ${euro(N)} = ${euro(part)}</span></div><p>1 % du prix : ${euro(N)} ÷ 100 = ${(N/10000).toFixed(4).replace(/0{1,2}$/, '').replace('.', ',')} €. Puis ${p} fois : <b class="lh">${euro(part)}</b>.</p><p>${plus ? `Hausse : ${euro(N)} + ${euro(part)}` : `Réduction : ${euro(N)} − ${euro(part)}`} = <b>${euro(fin)}</b>.</p><p class="doux">Plus rapide : ${euro(N)} × ${coef} = ${euro(fin)}. Tire sur la barre pour changer le pourcentage.</p>`); };
    const C = [champ(ctl, e, 'N', 'Prix', () => maj(), {ent:4, dec:2, unite:'€', pasZero:'40'}), seg(ctl, e, 'sens', [['−', 'Réduction'], ['+', 'Hausse']], () => maj()), pas(ctl, e, 'p', '%', 'h', 0, () => e.sens === '+' ? 50 : 100, () => maj())]; maj(); }},

  /* ───── Le tableau de proportion : on passe par 1 ───── */
  {id:'proportion', t:'Proportion', d:'Recette, prix au kilo, vitesse : on passe par « pour 1 ».', e:{cas:'recette', a:4, b:200, c:6}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 200); svg.setAttribute('viewBox', '0 6 340 200');
    const CAS = {recette:['personnes', 'farine', 'g', 10, 10, 600, 'personne'], prix:['kilos', 'prix', '€', 1, 1, 60, 'kilo'], vitesse:['heures', 'distance', 'km', 10, 10, 600, 'heure']};
    const f2 = v => { const r = Math.round(v*100)/100; return (Math.abs(r - v) > 1e-9 ? '≈ ' : '') + String(r).replace('.', ','); };
    const maj = () => { for(let z = 0; z < 2; z++) C.forEach(x => x.sync()); const K = CAS[e.cas]; e.b = Math.max(K[4], Math.min(K[5], Math.round(e.b/K[3])*K[3])); C.forEach(x => x.sync()); svg.textContent = '';
      const {a, b, c} = e, u = b/a, res = u*c, X = 96, cw = 74, y1 = 62, rh = 46, g = s('g');
      g.append(s('rect', {x:8, y:y1, width:X - 8, height:rh, class:'tcn'}), s('rect', {x:8, y:y1 + rh, width:X - 8, height:rh, class:'tcn'}), tx(52, y1 + 29, K[0], 'etiq', 13), tx(52, y1 + rh + 29, `${K[1]} (${K[2]})`, 'etiq', 13));
      [[a, f2(b)], [1, f2(u)], [c, f2(res)]].forEach(([h1, h2], i) => { g.append(s('rect', {x:X + i*cw, y:y1, width:cw, height:rh, class:'tcc' + (i === 2 ? ' fin' : '')}), s('rect', {x:X + i*cw, y:y1 + rh, width:cw, height:rh, class:'tcc' + (i === 2 ? ' fin' : '')}), tx(X + i*cw + cw/2, y1 + 31, h1, 'etiq', 19), tx(X + i*cw + cw/2, y1 + rh + 31, h2, 'etiq', String(h2).length > 6 ? 14 : 19)); });
      [[0, '÷ ' + a], [1, '× ' + c]].forEach(([i, t]) => { const xa = X + i*cw + cw/2, xb = xa + cw; g.append(s('path', {d:`M${xa},${y1 - 6} Q${(xa + xb)/2},${y1 - 34} ${xb},${y1 - 6}`, class:'saut'}), tx((xa + xb)/2, y1 - 30, t, 'etiq', 14), s('path', {d:`M${xa},${y1 + 2*rh + 6} Q${(xa + xb)/2},${y1 + 2*rh + 34} ${xb},${y1 + 2*rh + 6}`, class:'saut'}), tx((xa + xb)/2, y1 + 2*rh + 40, t, 'etiq', 14)); });
      svg.append(g);
      ecris(txt, `<div class="og"><span>Pour ${c} : ${f2(res)} ${K[2]}</span></div><p>Pour 1 ${K[6]} : ${b} ÷ ${a} = <b>${f2(u)} ${K[2]}</b>.</p><p>Pour ${c} : ${c} × ${f2(u).replace('≈ ', '')} = <b class="lh">${f2(res)} ${K[2]}</b>.</p><p class="doux">Ce qu’on fait en haut, on le fait en bas : ÷ ${a}, puis × ${c}. C’est ça, « proportionnel ».</p>`); };
    const C = [seg(ctl, e, 'cas', [['recette', 'Recette'], ['prix', 'Prix'], ['vitesse', 'Vitesse']], () => maj()), pas(ctl, e, 'a', 'Pour', '', 1, 12, () => maj()), pas(ctl, e, 'b', 'il faut', 'h', () => CAS[e.cas][4], () => CAS[e.cas][5], () => maj(), {pas:() => CAS[e.cas][3]}), pas(ctl, e, 'c', 'Et pour', 'b', 1, 12, () => maj())]; maj(); }},

  /* ───── Les nombres négatifs : avancer, reculer sur la ligne ───── */
  {id:'relatifs', t:'Nombres négatifs', d:'Ajouter, soustraire sous zéro : on avance ou on recule sur la ligne.', e:{a:2, b:-5, op:'+'}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 170); svg.setAttribute('viewBox', '0 20 340 170'); const X0 = 20, W = 300, yL = 118, px = v => X0 + W*(v + 10)/20, res = () => e.op === '+' ? e.a + e.b : e.a - e.b; let qui = 'r';
    tireOutil(svg, (q, debut) => { const v = Math.max(-10, Math.min(10, Math.round((q.x - X0)/W*20 - 10))); if(debut) qui = Math.abs(q.x - px(e.a)) < Math.abs(q.x - px(res())) ? 'a' : 'r';
      if(qui === 'a'){ const r = res(); e.a = v; e.b = e.op === '+' ? r - v : v - r; } else e.b = e.op === '+' ? v - e.a : e.a - v; maj(); });
    const maj = () => { e.b = Math.max(-20, Math.min(20, e.b)); for(let z = 0; z < 3; z++) C.forEach(x => x.sync()); svg.textContent = ''; const {a, b} = e, r = res(), g = s('g', {class:'ligne'}), plus = e.op === '+', bouge = plus ? b : -b;
      g.append(s('line', {x1:X0 - 8, y1:yL, x2:X0 + W + 8, y2:yL, class:'axe'}));
      for(let i = -10; i <= 10; i++){ const M = i % 5 === 0; g.append(s('line', {x1:px(i), y1:yL - (M ? 11 : 6), x2:px(i), y2:yL + (M ? 11 : 6), class:M ? 'tmaj' : 'tmin'})); if(i % 2 === 0) g.append(tx(px(i), yL + 30, rel(i), 'etiq' + (i ? '' : ' fb'), i ? 12.5 : 15)); }
      g.append(s('line', {x1:px(0), y1:yL - 16, x2:px(0), y2:yL + 16, class:'zero'}));
      if(bouge) g.append(s('path', {d:`M${px(a)},${yL - 24} Q${(px(a) + px(r))/2},${yL - 24 - Math.min(52, 14 + Math.abs(bouge)*6)} ${px(r)},${yL - 24}`, class:'saut'}), tx((px(a) + px(r))/2, yL - 34 - Math.min(52, 14 + Math.abs(bouge)*6)/2, (bouge > 0 ? 'avance de ' : 'recule de ') + Math.abs(bouge), 'etiq', 13.5));
      g.append(s('circle', {cx:px(a), cy:yL - 16, r:7, fill:'var(--carte)', stroke:'var(--encre)', 'stroke-width':2.5}), s('path', {d:`M${px(r)},${yL - 9} l-9,-15 l18,0Z`, class:'marque'}), tx(px(a), yL + 52, 'départ', 'etiq doux', 12)); svg.append(g);
      ecris(txt, `<div class="og"><span>${rel(a)} ${e.op} ${par(b)} = ${rel(r)}</span></div><p>` +
        (!b ? 'On ne bouge pas.' : plus ? (b > 0 ? `Ajouter ${b} : on avance de ${b}.` : `Ajouter un nombre négatif : on recule de ${-b}. Comme une dette qui s’ajoute.`) : (b > 0 ? `Soustraire ${b} : on recule de ${b}.` : `Soustraire ${rel(b)}, c’est ajouter son opposé : ${rel(a)} + ${-b}. On avance de ${-b}.`)) +
        `</p><p class="doux">${r ? `L’opposé de ${rel(r)}, c’est ${rel(-r)} : même distance de zéro, de l’autre côté.` : 'Zéro : ni positif, ni négatif.'} Tire le rond (le départ) ou le triangle (l’arrivée).</p>`); };
    const C = [pas(ctl, e, 'a', 'Départ', '', () => Math.max(-10, e.op === '+' ? -10 - e.b : -10 + e.b), () => Math.min(10, e.op === '+' ? 10 - e.b : 10 + e.b), () => maj(), {aff:rel}), seg(ctl, e, 'op', [['+', '+'], ['−', '−']], () => { const r = res(); if(r > 10 || r < -10) e.b = -e.b; maj(); }),
      pas(ctl, e, 'b', 'Nombre', 'h', () => e.op === '+' ? -10 - e.a : e.a - 10, () => e.op === '+' ? 10 - e.a : e.a + 10, () => maj(), {aff:rel})]; maj(); }}
];
/* on remplace les deux outils refaits, on ajoute les nouveaux, puis on range par rayons (l'ordre du tiroir) */
O2.forEach(O => { const i = OUTILS.findIndex(x => x.id === O.id); if(i >= 0) OUTILS[i] = O; else OUTILS.push(O); });
/* ═════════ LES OUTILS, TROISIÈME LOT : le tableau jusqu'aux millièmes, la bouteille, les unités ═════════ */
/* une bouteille : o = {cx, cy, r, n}. Elle tient dans la place d'une pizza. Les parts sont des tranches, de bas en haut. */
function bouteille(o){ const g = s('g', {class:'forme bouteille'}), F = {g, parts:[], o, touche:null};
  const H = 2*o.r, W = Math.min(o.r*.95, 130), xg = o.cx - W/2, yt = o.cy - o.r, col = H*.2, yb = o.cy + o.r, cw = W*.34;
  F.coupe = n => { g.textContent = ''; F.parts = []; F.n = n; const ph = (H - col - 4)/n;
    for(let i = 0; i < n; i++){ const y = yb - 2 - (i + 1)*ph, p = s('g', {class:'part'}, s('rect', {x:xg + 3, y:y + 1, width:W - 6, height:Math.max(ph - 2, 1), rx:Math.min(5, ph/3), class:'corps'}));
      p.i = i; p.cx = o.cx; p.cy = y + ph/2; p.addEventListener('click', () => F.touche && F.touche(p)); g.append(p); F.parts.push(p); }
    g.append(s('path', {class:'verre', d:`M${o.cx - cw/2},${yt + 2} h${cw} v${col*.5} Q${xg + W},${yt + col*.6} ${xg + W},${yt + col} V${yb - 9} q0,9 -9,9 H${xg + 9} q-9,0 -9,-9 V${yt + col} Q${xg},${yt + col*.6} ${o.cx - cw/2},${yt + 2 + col*.5}Z`}),
      s('rect', {class:'bouchon', x:o.cx - cw/2 - 2, y:yt - 2, width:cw + 4, height:Math.max(6, col*.24), rx:2.5}));
    return F; };
  return F.coupe(o.n || 1); }
const ROND = f => f === 'pizza' || f === 'bouteille';                    // ces objets se rangent côte à côte (les tablettes s'empilent)
const FORMES = [['barre', 'Tablette'], ['pizza', 'Pizza'], ['bouteille', 'Bouteille']];
const COUPEE = f => f === 'bouteille' ? 'partagée' : 'coupée';

const GRANDEURS = {long:['Longueur', ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']], masse:['Masse', ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg']], cont:['Contenance', ['hL', 'daL', 'L', 'dL', 'cL', 'mL']]};
const O3 = [
  /* ───── Le tableau : unités, dixièmes, centièmes, millièmes. On touche un chiffre, il monte de 1. ───── */
  {id:'tableau', t:'Des tablettes au tableau', d:'Unités, dixièmes, centièmes, millièmes : le nombre à virgule.', e:{u:1, d:3, c:0, m:0, niv:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 128), G = {x:0, y:6, c:76};
    surGrille(svg, G, i => { if(e.niv === 1){ e.d = Math.min(9, Math.floor(i/10) + 1); e.c = 0; } else { const n = Math.min(99, i + 1); e.d = Math.floor(n/10); e.c = n % 10; } maj(); });
    const maj = () => { C.forEach(c => c.sync()); if(e.niv < 3) e.m = 0; if(e.niv < 2) e.c = 0; C.forEach(c => c.sync()); stC.hidden = e.niv < 2; stM.hidden = e.niv < 3; svg.textContent = '';
      const {u, d, c, m} = e, niv = e.niv, zoom = niv === 3, pli = u > 3, nu = pli ? 1 : u, n = nu + 1, gap = 10, cote = Math.min(76, (336 - (zoom ? 86 : 0) - (n - 1)*gap)/n), W = n*cote + (n - 1)*gap + (zoom ? 86 : 0), x0 = 170 - W/2, g = s('g', {class:'grille'}), yT = 6 + cote + 24;
      G.x = x0 + nu*(cote + gap); G.c = cote;
      /* plus de 3 unités : un seul carré plein, et « 7 × » devant (sinon les carrés deviennent minuscules) */
      for(let i = 0; i < nu; i++){ g.append(s('rect', {x:x0 + i*(cote + gap), y:6, width:cote, height:cote, rx:5, class:'gcase pris'})); svg.append(tx(x0 + i*(cote + gap) + cote/2, yT, '1', 'etiq', 17)); }
      if(pli) svg.append(tx(x0 - 24, 6 + cote/2 + 8, u + ' ×', 'etiq', 21));
      svg.append(g, grille({x:G.x, y:6, c:cote, niv:niv === 1 ? 1 : 2, n:10*d + c}).g, tx(G.x + cote/2, yT, niv === 1 ? `0,${d}` : `0,${d}${c}`, 'etiq', 17));
      if(zoom){ const k = cote/10, cx = G.x + d*k, cy = 6 + c*k, zx = G.x + cote + 24, zc = 58, zy = 6 + (cote - zc)/2, z = s('g', {class:'zoomM'});       // le carreau suivant, en grand : coupé en 10 millièmes
        z.append(s('rect', {x:cx, y:cy, width:k, height:k, class:'zsrc'}), s('line', {x1:cx + k, y1:cy, x2:zx, y2:zy, class:'tmin'}), s('line', {x1:cx + k, y1:cy + k, x2:zx, y2:zy + zc, class:'tmin'}));
        for(let i = 0; i < 10; i++) z.append(s('rect', {x:zx + i*zc/10, y:zy, width:zc/10, height:zc, class:'zm' + (i < m ? ' pris' : '')}));
        z.append(s('rect', {x:zx, y:zy, width:zc, height:zc, class:'zcadre'}), tx(zx + zc/2, yT, `0,00${m}`, 'etiq fm', 15)); svg.append(z); }
      const den = 10**niv, num = (1000*u + 100*d + 10*c + m)/(1000/den), ecr = u + ',' + d + (niv > 1 ? c : '') + (niv > 2 ? m : '');
      ecris(txt, `<table class="ttab"><tr><th>unités</th><th></th><th>dixièmes</th>${niv > 1 ? '<th>centièmes</th>' : ''}${niv > 2 ? '<th>millièmes</th>' : ''}</tr><tr><td class="u" data-k="u">${u}</td><td class="vg">,</td><td class="di" data-k="d">${d}</td>${niv > 1 ? `<td class="ce" data-k="c">${c}</td>` : ''}${niv > 2 ? `<td class="mi" data-k="m">${m}</td>` : ''}</tr></table>` +
        `<div class="og">${fr(num, den)}${EG}<span>${ecr}</span></div><p>${plu(u, 'unité')}, ${plu(d, 'dixième')}${niv > 1 ? ', ' + plu(c, 'centième') : ''}${niv > 2 ? ', ' + plu(m, 'millième') : ''}.</p>` +
        `<p class="doux">Touche un chiffre du tableau : il monte de 1. Carrés pleins : les unités. Colonnes : les dixièmes.${niv > 1 ? ' Petits carreaux : les centièmes.' : ''}${zoom ? ' Un carreau vu en grand, coupé en 10 : les millièmes.' : ''}</p>`);
      txt.querySelectorAll('td[data-k]').forEach(td => { td.onclick = () => { const k = td.dataset.k; e[k] = (Number(e[k]) + 1) % 10; maj(); }; }); };
    const C = [seg(ctl, e, 'niv', [[1, 'Dixièmes'], [2, 'Centièmes'], [3, 'Millièmes']], () => maj()), pas(ctl, e, 'u', 'Unités', '', 0, 9, () => maj()), pas(ctl, e, 'd', 'Dixièmes', 'h', 0, 9, () => maj())];
    C.push(pas(ctl, e, 'c', 'Centièmes', 'c', 0, 9, () => maj())); const stC = ctl.lastChild; C.push(pas(ctl, e, 'm', 'Millièmes', 'lm', 0, 9, () => maj())); const stM = ctl.lastChild; maj(); }},

  /* ───── Changer d'unité : le chiffre des unités se pose dans la colonne de départ, on lit dans la colonne d'arrivée ───── */
  {id:'unites', t:'Changer d’unité', d:'km, m, cm · kg, g · L, cL : le tableau où la virgule change de colonne.', e:{g:'long', n:'2,5', de:0, vers:3}, monte(ob, e){
    const {svg, txt, ctl} = plan(ob, 340, 176); svg.classList.add('touche'); let geo = null;
    svg.onclick = ev => { if(!geo) return; const q = ptSvg(svg, ev), c = geo.c0 + Math.floor((q.x - geo.X0)/geo.w); if(c >= 0 && c < geo.n && c !== e.vers){ e.vers = c; maj(); } };
    const maj = () => { if(!GRANDEURS[e.g]) e.g = 'long'; const U = GRANDEURS[e.g][1]; for(let z = 0; z < 2; z++) C.forEach(c => c.sync()); svg.textContent = '';
      const [en, dc = ''] = String(e.n).split(','), ch = {}; [...en].reverse().forEach((c, i) => { ch[e.de - i] = Number(c); }); [...dc].forEach((c, i) => { ch[e.de + 1 + i] = Number(c); });
      const nz = Object.keys(ch).map(Number).filter(k => ch[k]), lo = nz.length ? Math.min(...nz) : e.de, hi = nz.length ? Math.max(...nz) : e.de;
      const c0 = Math.min(0, lo), c1 = Math.max(U.length - 1, hi), nc = c1 - c0 + 1, w = Math.min(44, 332/nc), X0 = 170 - nc*w/2, px = c => X0 + (c - c0)*w, fs = Math.min(21, w*.62); geo = {c0, X0, w, n:U.length};
      const rang = (y, a, b, virg, gris) => { for(let c = c0; c <= c1; c++){ const dans = c >= 0 && c < U.length; svg.append(s('rect', {x:px(c) + 1, y, width:w - 2, height:34, rx:5, class:'ucase' + (dans ? '' : ' hors')}));
          if(c >= a && c <= b) svg.append(tx(px(c) + w/2, y + 24, ch[c] || 0, ch[c] === undefined && gris ? 'etiq doux' : 'etiq', fs)); }
        if(b > virg) svg.append(tx(px(virg) + w, y + 30, ',', 'etiq uvirg', 26)); };
      U.forEach((nom, c) => svg.append(s('rect', {x:px(c) + 1, y:6, width:w - 2, height:26, rx:6, class:'ucol' + (c === e.vers ? ' vers' : c === e.de ? ' de' : '')}), tx(px(c) + w/2, 24, nom, 'etiq' + (c === e.vers ? ' uv' : ''), Math.min(15, w*.4))));
      const a2 = Math.min(lo, e.vers), b2 = Math.max(hi, e.vers), ent = [], dec = []; for(let c = a2; c <= b2; c++) (c <= e.vers ? ent : dec).push(ch[c] || 0);
      const res = milliers(ent.join('').replace(/^0+(?=\d)/, '')) + (dec.length ? ',' + dec.join('') : ''), k = e.vers - e.de, f = milliers(10**Math.abs(k));
      svg.append(tx(170, 50, `Départ : ${milliers(e.n)} ${U[e.de]}`, 'etiq doux', 13)); rang(56, Math.min(lo, e.de), Math.max(hi, e.de), e.de, false);
      svg.append(tx(170, 112, `Arrivée : en ${U[e.vers]}`, 'etiq doux', 13)); rang(118, a2, b2, e.vers, true);
      ecris(txt, `<div class="og"><span>${milliers(e.n)} ${U[e.de]} = ${res} ${U[e.vers]}</span></div><p>` +
        (k > 0 ? `Le ${U[e.vers]} est ${f} fois plus petit que le ${U[e.de]}. Il en faut ${f} fois plus : <b>× ${f}</b>.` : k < 0 ? `Le ${U[e.vers]} est ${f} fois plus grand que le ${U[e.de]}. Il en faut ${f} fois moins : <b>÷ ${f}</b>.` : 'Même unité : rien ne change.') +
        `</p><p>Les chiffres ne bougent pas. La virgule se lit à droite de la colonne <b>${U[e.vers]}</b>.${k > 0 && b2 > hi ? ' Les zéros gris remplissent les colonnes vides.' : ''}</p><p class="doux">Touche une colonne pour lire dans cette unité. Chaque colonne vaut 10 fois celle de droite.</p>`); };
    const nU = () => GRANDEURS[e.g] ? GRANDEURS[e.g][1].length - 1 : 6, nomU = x => (GRANDEURS[e.g] || GRANDEURS.long)[1][x];
    const C = [seg(ctl, e, 'g', Object.keys(GRANDEURS).map(k => [k, GRANDEURS[k][0]]), () => maj()), champ(ctl, e, 'n', 'Ton nombre', () => maj(), {ent:4, dec:3, pasZero:'2,5'}),
      pas(ctl, e, 'de', 'De', '', 0, nU, () => maj(), {aff:nomU}), pas(ctl, e, 'vers', 'Vers', 'b', 0, nU, () => maj(), {aff:nomU})]; maj(); }}
];
O3.forEach(O => { const i = OUTILS.findIndex(x => x.id === O.id); if(i >= 0) OUTILS[i] = O; else OUTILS.push(O); });
const RAYONS = [['Les fractions', ['parts', 'entiers', 'egales', 'comparer', 'droite', 'quantite']], ['Les nombres à virgule', ['tableau', 'carre', 'convert', 'glisse', 'unites', 'arrondir']], ['Calculer', ['posee', 'ajouter', 'fois', 'diviser', 'solde']], ['Plus loin', ['proportion', 'relatifs']]];
OUTILS.sort((x, y) => RAYONS.flatMap(r => r[1]).indexOf(x.id) - RAYONS.flatMap(r => r[1]).indexOf(y.id));
const rayonDe = id => (RAYONS.find(r => r[1][0] === id) || [])[0];           // le titre à écrire au-dessus de cet outil, s'il ouvre un rayon
/* rester appuyé sur − ou + : ça continue tout seul */
function tient(b){ let t = null, r = null; const stop = () => { clearTimeout(t); clearInterval(r); t = r = null; };
  b.addEventListener('pointerdown', () => { stop(); t = setTimeout(() => { r = setInterval(() => { if(b.disabled || !b.isConnected) stop(); else b.onclick(); }, 120); }, 450); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => b.addEventListener(k, stop)); b.addEventListener('contextmenu', ev => ev.preventDefault()); }

/* ═════════ LES VUES LIÉES : la même quantité, vue autrement, à côté du dessin de la leçon ═════════
   Le dessin de la leçon « publie » sa quantité (a sur b). Chaque vue la montre à sa façon, et toutes bougent ensemble.
   Toucher une vue change la quantité : la leçon suit si elle le peut. Sinon les vues continuent entre elles (« à toi »).
   Pendant un pari, les vues sont voilées : elles répondent après. Pas de vues dans le défi ni dans la révision (sans aide).
   Une quantité : {a, b, u (unité), de (« de 20 »), du (unité de « de »), tout (combien d'unités entières sont posées), secret}. */
const VW = 200, VH = 104;
const vSvg = box => { const sv = s('svg', {viewBox:`0 0 ${VW} ${VH}`, role:'img'}); box.append(h('div', {class:'vroul'}, sv)); return sv; };
const vQ = q => q.tout && !q.a ? {a:q.tout*q.b, b:q.b, ent:true} : q;                 // rien de pris : on montre ce qui est posé (l'entier)
const reduit = (a, b) => { const g = pgcd(Math.abs(a), b) || 1; return [a/g, b/g]; };
const decT = (a, b) => { const m = a*1000/b, ng = m < 0 ? '−' : '', M = Math.abs(m); return Math.abs(M - Math.round(M)) < 1e-9 ? ng + String(Math.round(M)/1000).replace('.', ',') : ng + (Math.floor(M + 1e-9)/1000).toFixed(3).replace('.', ',') + '…'; };
const pcT = (a, b) => { const m = a*1000/b; return Math.abs(m - Math.round(m)) < 1e-9 ? String(Math.round(m)/10).replace('.', ',') + ' %' : '≈ ' + (Math.round(m)/10).toFixed(1).replace('.', ',') + ' %'; };
const vRien = (sv, api, t) => { api.rien = true; api.rienT = String(t || 'Ce nombre ne se|dessine pas ici.').replace('|', ' '); sv.textContent = ''; String(t || 'Ce nombre ne se|dessine pas ici.').split('|').forEach((l, i, L) => sv.append(tx(VW/2, VH/2 - (L.length - 1)*9 + i*18 + 4, l, 'vmot doux', 13))); api.mot(''); };
/* ── Une vue qui déborde devient une bande : on la fait glisser (au doigt, à la souris, aux flèches) pour voir le reste. ──
   Le dessin dit sa taille et le morceau à garder sous les yeux : vLong(sv, largeur, hauteur, de, à, de haut en bas ?). */
const vLong = (sv, W, H, de, a, v) => { sv.__long = {W, H, v:!!v, vers:[de, a]}; };
const vBords = box => { const R = box.firstChild, F = box.__fl; if(!F || !R) return; const on = R.classList.contains('glisse') && !R.classList.contains('tient'), v = R.classList.contains('v'), p = v ? R.scrollTop : R.scrollLeft, max = v ? R.scrollHeight - R.clientHeight : R.scrollWidth - R.clientWidth;
  F[0].hidden = !on || p <= 2; F[1].hidden = !on || p >= max - 2; R.classList.toggle('pg', on && p > 2); R.classList.toggle('pd', on && p < max - 2); };
const vCale = (box, force) => { const sv = box.querySelector('svg'), L = sv && sv.__long; if(!L) return; const R = sv.parentNode, r = sv.getBoundingClientRect(); if(!r.width || !R.classList.contains('glisse')) return;
  const k = L.v ? r.height/L.H : r.width/L.W, c = L.v ? R.clientHeight : R.clientWidth, max = Math.max(0, (L.v ? R.scrollHeight : R.scrollWidth) - c), p = L.v ? R.scrollTop : R.scrollLeft, a = L.vers[0]*k, b = L.vers[1]*k;
  if(force || a < p + 4 || b > p + c - 4){ let but = Math.round(Math.max(0, Math.min(max, b - a > c - 16 ? b - c + 8 : (a + b)/2 - c/2))); if(but > max - 30) but = max; else if(but < 30) but = 0; if(L.v) R.scrollTop = but; else R.scrollLeft = but; }
  vBords(box); };
const vMonteGlisse = (box, R) => { const fl = sens => { const b = h('button', {class:'vfl ' + (sens < 0 ? 'g' : 'd'), type:'button', 'aria-label':sens < 0 ? 'Voir le début' : 'Voir la suite'}, ico(sens < 0 ? 'gauche' : 'versDroite')); b.hidden = true;
      b.onclick = () => { const v = R.classList.contains('v'), d = sens*Math.max(60, (v ? R.clientHeight : R.clientWidth)*.7); R.scrollBy({left:v ? 0 : d, top:v ? d : 0, behavior:TEST ? 'auto' : 'smooth'}); }; return b; };
  box.__fl = [fl(-1), fl(1)]; box.append(box.__fl[0], box.__fl[1]); R.addEventListener('scroll', () => vBords(box), {passive:true});
  /* à la souris : on attrape la bande et on la tire */
  R.addEventListener('pointerdown', e => { if(e.pointerType !== 'mouse' || e.button || !R.classList.contains('glisse')) return; let x = e.clientX, y = e.clientY, d = 0;
    const mv = ev => { d += Math.abs(ev.clientX - x) + Math.abs(ev.clientY - y); if(d > 6){ R.classList.add('tire'); R.scrollLeft -= ev.clientX - x; R.scrollTop -= ev.clientY - y; } x = ev.clientX; y = ev.clientY; };
    const fin = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); R.classList.remove('tire');
      if(d > 6){ const non = c => { c.stopPropagation(); c.preventDefault(); }; R.addEventListener('click', non, true); setTimeout(() => R.removeEventListener('click', non, true), 60); } };
    addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin); }); };
const vApres = box => { const sv = box.querySelector('svg'); if(!sv) return; const R = sv.parentNode, L = sv.__long, etait = R.classList.contains('glisse');
  if(!L){ if(etait){ R.classList.remove('glisse', 'v', 'pg', 'pd', 'tient'); sv.classList.remove('long'); sv.setAttribute('viewBox', `0 0 ${VW} ${VH}`); R.scrollLeft = R.scrollTop = 0; box.classList.remove('roule', 'rv'); R.__cle = ''; vBords(box); } return; }
  if(!box.__fl) vMonteGlisse(box, R);
  sv.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`); R.classList.add('glisse'); R.classList.toggle('v', L.v); sv.classList.add('long'); box.classList.add('roule'); box.classList.toggle('rv', L.v);
  /* en grand, si la bande tient presque dans la largeur : elle se montre en entier, sans glisser */
  R.classList.remove('tient'); if(!L.v && box.classList.contains('gcorps')){ const hh = sv.getBoundingClientRect().height; if(hh && hh*L.W/L.H <= R.clientWidth*1.45) R.classList.add('tient'); }
  const cle = L.W + '|' + L.H + '|' + L.v; vCale(box, !etait || R.__cle !== cle); R.__cle = cle; };
/* dans une bande qui glisse, on ne tire plus (le glissé fait défiler) : un toucher court règle le nombre */
const vTape = (sv, tape) => { const dn = sv.onpointerdown, mv = sv.onpointermove, up = sv.onpointerup; let t = null; const long = () => !!sv.__long;
  sv.onpointerdown = ev => { if(long()){ t = [ev.clientX, ev.clientY]; return; } t = null; if(dn) dn(ev); };
  sv.onpointermove = ev => { if(!long() && mv) mv(ev); };
  sv.onpointerup = ev => { if(t){ const d = Math.hypot(ev.clientX - t[0], ev.clientY - t[1]); t = null; if(d < 8 && long()) tape(ev); return; } if(up) up(ev); };
  sv.onpointercancel = ev => { t = null; if(up) up(ev); }; };
const BANDE = 12;                                     // jusqu'à 12 unités : on les dessine toutes, en bande. Au-delà : on replie (« 37 × »).
const frS = (a, b) => b === 1 ? String(a).replace('-', '−') : `${String(a).replace('-', '−')}/${b}`;        // une fraction en petit, sur une ligne (dans un dessin)

const VUES = [
  {id:'carre', t:'Carré de 100', c:'Carré', monte(box, api){ const sv = vSvg(box); let G = null, bas = false;
    const ou = ev => { if(!G) return -1; const q = ptSvg(sv, ev); for(let k = 0; k < G.U; k++){ const x = G.x0 + k*(G.c + G.gap), u = G.c/10, col = Math.floor((q.x - x)/u), row = Math.floor((q.y - G.y)/u); if(col >= 0 && col < 10 && row >= 0 && row < 10) return k*100 + col*10 + row; } return -1; };
    const pose = (i, debut) => { if(i < 0 || !G) return; const B = G.base || 0, n = G.col ? (Math.floor(i/10) + 1)*10 : i + 1; if(debut && n === G.n) api.set(B + (G.col ? n - 10 : n - 1), 100); else if(n !== G.n) api.set(B + n, 100); };
    sv.classList.add('peint'); sv.onpointerdown = ev => { const i = ou(ev); if(i < 0) return; bas = true; try { sv.setPointerCapture(ev.pointerId); } catch(_){} ev.preventDefault(); pose(i, true); };
    sv.onpointermove = ev => { if(bas) pose(ou(ev), false); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; vTape(sv, ev => pose(ou(ev), true));
    const un = (q, x, y, c, k, col) => { const w = vQ(q), n = w.a*100/q.b - k*100, g = s('g', {class:'vgr'}), u = c/10, plein = Math.floor(n + 1e-9), reste = n - plein;
      if(col) for(let i = 0; i < 10; i++) g.append(s('rect', {x:x + i*u + .8, y, width:u - 1.6, height:c, rx:2, class:'vc' + (w.ent ? ' ent' : i*10 < n ? ' pris' : q.tout ? ' la' : '')}));
      else for(let i = 0; i < 100; i++){ const cl = Math.floor(i/10), rw = i % 10; g.append(s('rect', {x:x + cl*u, y:y + rw*u, width:u, height:u, class:'vc' + (w.ent ? ' ent' : i < plein ? ' pris' : q.tout ? ' la' : '')}));
        if(i === plein && reste > 1e-9 && !w.ent) g.append(s('rect', {x:x + cl*u, y:y + rw*u, width:u, height:u*reste, class:'vc pris'})); }
      g.append(s('rect', {x, y, width:c, height:c, rx:2, class:'vcadre'})); return g; };
    return D => { sv.textContent = ''; G = null;
      if(D.length === 1){ const q = D[0], w = vQ(q), n = w.a*100/q.b; if(n < 0) return vRien(sv, api, 'Pas de carré|en dessous de zéro.');
        const U = Math.max(1, q.tout || 0, Math.ceil(n/100 - 1e-9)), col = 10 % q.b === 0 && api.niv() < 2;
        if(U > 3 && U <= BANDE){ /* de 4 à 12 carrés : ils sont tous là, en bande. On fait glisser pour voir le reste. */
          const c = 84, gap = 8, x0 = 10, y = (VH - c)/2, k1 = Math.min(U - 1, Math.max(0, Math.ceil(n/100 - 1e-9) - 1)), E = Math.floor(n/100 + 1e-9), r = n - E*100;
          for(let k = 0; k < U; k++) sv.append(un(q, x0 + k*(c + gap), y, c, k, col)); G = {U, c, gap, x0, y, col, n:w.ent ? -1 : Math.round(n)};
          vLong(sv, 2*x0 + U*c + (U - 1)*gap, VH, x0 + Math.max(0, k1 - 1)*(c + gap) + (k1 ? c*.45 : 0), x0 + k1*(c + gap) + c);
          api.mot(w.ent ? U + ' carrés entiers' : r < 1e-9 ? `${E} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }
        if(U > 3){ /* plus de 12 carrés : les carrés pleins sont repliés (« 37 × »), le morceau est dessiné en grand, et il se règle */
          let E = Math.floor(n/100 + 1e-9), r = n - E*100; if(r < 1e-9 && E > 0){ E--; r = 100; } const cc = 88, xx = VW - cc - 8, yy = (VH - cc)/2;
          sv.append(tx(27, VH/2 + 8, E + ' ×', 'vmot', 21), un({a:1, b:1, tout:0}, 50, VH/2 - 17, 34, 0, false), tx(94, VH/2 + 7, '+', 'vmot doux', 20), un({a:Math.round(r*1000), b:100000, tout:0}, xx, yy, cc, 0, col));
          G = {U:1, c:cc, gap:0, x0:xx, y:yy, col, n:Math.round(r), base:E*100};
          api.mot(Math.abs(r - 100) < 1e-9 ? `${E + 1} carrés entiers` : `${plu(E, 'carré')} + ` + (col ? plu(Math.round(r/10), 'colonne') : String(Math.round(r*10)/10).replace('.', ',') + ' sur 100')); return; }
        const c = U === 1 ? 98 : U === 2 ? 90 : 60, gap = 8, x0 = (VW - U*c - (U - 1)*gap)/2, y = (VH - c)/2;
        for(let k = 0; k < U; k++) sv.append(un(q, x0 + k*(c + gap), y, c, k, col)); G = {U, c, gap, x0, y, col, n:w.ent ? -1 : Math.round(n)};
        const nn = Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : String(Math.floor(n*10)/10).replace('.', ',') + '…';
        api.mot(w.ent ? (U > 1 ? U + ' carrés entiers' : 'tout le carré : 1') : col ? `${plu(Math.round(n/10), 'colonne')} sur 10` : `${nn} sur 100`);
      } else { const m = D.length, c = Math.min(80, (VW - 8*(m + 1))/m), x0 = (VW - m*c - (m - 1)*8)/2;
        D.forEach((q, i) => { if(q.a < 0 || q.a > q.b) return; sv.append(un(Object.assign({}, q, {tout:0}), x0 + i*(c + 8), (VH - c)/2, c, 0, false)); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d, box, api) => { const n = Math.round(q.a*100/q.b), col = 10 % q.b === 0 && api.niv() < 2; return [col ? (Math.round(n/10) + d)*10 : n + d, 100]; }},

  {id:'tableau', t:'Tableau', c:'Tableau', bande:true, monte(box, api){ const T = h('div', {class:'vtab'}); box.append(T); let sel = 'di';
    const COLS = [['u', 'unités', 1000], ['di', 'dixièmes', 100], ['ce', 'centièmes', 10], ['mi', 'millièmes', 1]];
    return D => { T.textContent = ''; const niv = Math.max(api.niv(), ...D.map(q => { const [, b] = reduit(q.a, q.b); return 10 % b === 0 ? 1 : 100 % b === 0 ? 2 : 3; })), cols = COLS.slice(0, niv + 1);
      if(!cols.some(c => c[0] === sel)) sel = cols[cols.length - 1][0];
      const tete = h('div', {class:'vtr vth'}); cols.forEach((c, i) => { tete.append(h('span', {class:c[0]}, c[1])); if(!i) tete.append(h('span', {class:'vg'})); }); T.append(tete);
      D.forEach(q => { const w = vQ(q), M = Math.abs(w.a)*1000/q.b, m = Math.floor(M + 1e-9), exact = Math.abs(M - Math.round(M)) < 1e-9, ch = [Math.floor(m/1000), Math.floor(m/100) % 10, Math.floor(m/10) % 10, m % 10], dernier = ch[3] ? 3 : ch[2] ? 2 : ch[1] ? 1 : 0;
        const r = h('div', {class:'vtr'}); cols.forEach((c, i) => { const cel = h(D.length === 1 ? 'button' : 'span', {class:'vcel ' + c[0] + (i > dernier && i ? ' zero' : '') + (D.length === 1 && sel === c[0] ? ' sel' : '')}, (w.a < 0 && !i ? '−' : '') + ch[i]);
            if(D.length === 1){ cel.setAttribute('aria-label', c[1] + ' : ' + ch[i]); cel.setAttribute('aria-pressed', String(sel === c[0])); cel.onclick = () => { sel = c[0]; api.redessine(); }; }
            r.append(cel); if(!i) r.append(h('span', {class:'vg'}, ',')); });
        if(!exact) r.append(h('span', {class:'vsuite'}, '…')); if(q.u) r.append(h('span', {class:'vunite'}, q.u)); T.append(r); }); }; },
    pas(q, d, box){ const b = box.querySelector('.vcel.sel'), k = b ? (b.classList.contains('u') ? 1000 : b.classList.contains('di') ? 100 : b.classList.contains('ce') ? 10 : 1) : 100, w = vQ(q); return [Math.round(w.a*1000/q.b) + d*k, 1000]; }},

  {id:'droite', t:'Droite graduée', c:'Droite', monte(box, api){ const sv = vSvg(box), X0 = 16, Y = 62; let W = 168, R = null;
    const regle = q => { if(!R) return; const v = Math.max(R.lo*R.b, Math.min(R.hi*R.b, Math.round((q.x - X0)/W*(R.hi - R.lo)*R.b) + R.lo*R.b)); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));
    return D => { sv.textContent = ''; R = null; W = 168; const W_ = D.map(vQ), vals = W_.map(q => q.a/q.b); let lo = Math.min(0, Math.floor(Math.min(...vals))), hi = Math.max(lo + 1, Math.ceil(Math.max(...vals) - 1e-9), ...D.map(q => q.tout || 0));
      const bt = D.reduce((x, q) => ppcm(x, q.b), 1), b = bt <= 24 ? bt : D.length === 1 && 1000 % D[0].b === 0 ? 10 : 1;
      /* trop de traits pour les toucher : on regarde de près, entre les deux entiers qui entourent le nombre */
      /* la ligne est trop longue pour la carte : elle s'allonge quand même (jusqu'à 20 unités), et on la fait glisser */
      const large = D.length === 1 && hi - lo >= 2 && hi - lo <= 20 && (hi - lo > 10 || (hi - lo)*b > 40); if(large) W = (hi - lo)*(b > 12 ? 150 : 110);
      const zoom = !large && D.length === 1 && vals[0] > 1 && (hi - lo > 10 || (hi - lo)*b > 40); if(zoom){ lo = Math.floor(vals[0] - 1e-9); hi = lo + 1; } else if(!large && hi - lo > 10) return vRien(sv, api, 'Ces nombres sont trop|loin l’un de l’autre.');
      const px = v => X0 + W*(v - lo)/(hi - lo), g = s('g', {class:'ligne'}, s('line', {x1:X0 - 8, y1:Y, x2:X0 + W + 8, y2:Y, class:'axe'}));
      const fin = large || (hi - lo)*b <= 60; for(let i = lo*b; i <= hi*b; i++){ const M = i % b === 0; if(!M && !fin) continue; const mi = b % 2 === 0 && i % (b/2) === 0, l = M ? 10 : mi ? 7 : 5; g.append(s('line', {x1:px(i/b), y1:Y - l, x2:px(i/b), y2:Y + l, class:M ? 'tmaj' : 'tmin'})); if(M) g.append(tx(px(i/b), Y + 28, rel(i/b), 'etiq', 14)); }
      W_.forEach((q, i) => { const x = px(q.a/q.b), haut = D.length > 1 && i % 2; g.append(s('path', {d:`M${x},${Y - 11} l-7,-12 l14,0Z`, class:'marque'})); if(haut) g.append(s('line', {x1:x, y1:Y - 23, x2:x, y2:Y - 38, class:'vfil'}));
        g.append(tx(Math.max(18, Math.min(W + 2*X0 - 18, x)), Y - (haut ? 42 : 28), q.ent ? String(q.a/q.b) : q.b > 24 && 1000 % q.b === 0 ? decT(q.a, q.b) : frS(q.a, q.b), 'etiq fh', 13.5)); });
      sv.append(g); if(D.length === 1){ const q = W_[0], v = q.a/q.b, f = Math.floor(v + 1e-9); R = {lo, hi, b:D[0].b <= 24 ? D[0].b : b, a:D[0].b <= 24 ? D[0].a : Math.round(v*b)}; if(zoom) g.append(tx(X0 - 9, Y + 5, '…', 'vmot doux', 13), tx(X0 + W + 10, Y + 5, '…', 'vmot doux', 13)); if(large) vLong(sv, W + 2*X0, VH, px(v) - 74, px(v) + 74); api.mot((Math.abs(v - Math.round(v)) < 1e-9 ? 'pile sur ' + rel(Math.round(v)) : `entre ${rel(f)} et ${rel(f + 1)}`) + (zoom ? ' · vu de près' : '')); }
      else api.mot('le plus à droite : le plus grand'); }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'ecrit', t:'Écritures', c:'Écritures', bande:true, monte(box){ const T = h('div', {class:'vecr'}); box.append(T);
    return D => { const un = q => { const w = vQ(q), [ra, rb] = reduit(w.a, q.b), u = q.u ? ' ' + q.u : '', L = q.b === 1 ? [] : [fr(w.a, q.b)];
        if(rb === 1) L.push(`<b>${ra}${u}</b>`); else { if(rb !== q.b) L.push(fr(ra, rb)); L.push(`<b>${q.u === '€' ? decT(w.a, q.b).replace(/^(\d+,\d)$/, '$10') : decT(w.a, q.b)}${u}</b>`); }
        if(!q.u && w.a >= 0 && w.a <= 2*q.b) L.push(`<b class="lc">${pcT(w.a, q.b)}</b>`);
        let t = L.join('<i>=</i>'); if(q.de && !w.ent){ const r = q.a*q.de/q.b; t = `${fr(q.a, q.b)}<span>de ${q.de}${q.du ? ' ' + q.du : ''}</span><i>=</i><b>${String(Math.round(r*100)/100).replace('.', ',')}${q.du ? ' ' + q.du : ''}</b>`; } return t; };
      if(D.length === 1) T.innerHTML = nb(un(D[0]));
      else if(D.length === 2){ const [p, q] = D, c = p.a*q.b - q.a*p.b; T.innerHTML = nb(`${fr(p.a, p.b)}<i class="sig">${c < 0 ? '&lt;' : c > 0 ? '&gt;' : '='}</i>${fr(q.a, q.b)}<span class="vsep"></span><small>${decT(p.a, p.b)} et ${decT(q.a, q.b)}</small>`); }
      else T.innerHTML = nb(D.map(q => `${fr(q.a, q.b)}<i>=</i><b>${decT(q.a, q.b)}</b>`).join('<span class="vsep"></span>')); }; }},

  {id:'barre', t:'Tablette', c:'Tablette', monte(box, api){ const sv = vSvg(box); sv.classList.add('touche');
    return D => { sv.textContent = '';
      if(D.length === 1){ let q = D[0]; if(q.b > 20){ const [a, b] = reduit(q.a, q.b); q = Object.assign({}, q, {a, b}); } const U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.b > 20 || q.a < 0) return vRien(sv, api, q.b > 20 ? 'Trop de parts|pour une tablette.' : 'Pas de tablette|en dessous de zéro.');
        if(U > 4 && U <= BANDE){ /* de 5 à 12 tablettes : la pile est entière, on la fait glisser de haut en bas */
          const hh = 30, gp = 6, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = barre({x:6, y:8 + u*(hh + gp), w:188, h:hh, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, VW, 16 + U*hh + (U - 1)*gp, 8 + Math.max(0, ku - 1)*(hh + gp), 8 + ku*(hh + gp) + hh, true);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'tablette')}` : !r ? `${E} tablettes entières` : `${plu(E, 'tablette')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        if(U > 4){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = barre({x:64, y:7, w:66, h:26, n:1}), F = barre({x:6, y:44, w:188, h:50, n:q.b}); prendre(m.parts[0], true); F.parts.forEach((part, i) => prendre(part, i < r));
          F.touche = part => { const k = part.i + 1; api.set(E*q.b + (k === r ? k - 1 : k), q.b); }; sv.append(tx(36, 27, E + ' ×', 'vmot', 20), m.g, tx(148, 26, '+', 'vmot doux', 18), F.g);
          api.mot(r === q.b ? `${E + 1} tablettes entières` : `${plu(E, 'tablette')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        const hh = Math.min(48, (VH - 8 - (U - 1)*6)/U), y0 = (VH - U*hh - (U - 1)*6)/2;
        for(let u = 0; u < U; u++){ const F = barre({x:6, y:y0 + u*(hh + 6), w:188, h:hh, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
        api.mot(q.a ? `${plu(q.a, 'part')} sur ${q.b}` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière, pas coupée');
      } else { const m = D.length, hh = Math.min(30, (VH - 4)/m - 6); D.forEach((q, i) => { if(q.b > 24 || q.a < 0 || q.a > q.b) return; const F = barre({x:6, y:4 + i*(VH - 4)/m, w:188, h:hh, n:q.b}); F.parts.forEach((part, j) => prendre(part, j < q.a)); sv.append(F.g); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'pizza', t:'Pizza', c:'Pizza', monte(box, api){ const sv = vSvg(box); sv.classList.add('touche');
    return D => { sv.textContent = '';
      if(D.length === 1){ let q = D[0]; if(q.b > 16){ const [a, b] = reduit(q.a, q.b); q = Object.assign({}, q, {a, b}); } const U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.b > 16 || q.a < 0) return vRien(sv, api, q.b > 16 ? 'Trop de parts|pour une pizza.' : 'Pas de pizza|en dessous de zéro.');
        if(U > 3 && U <= BANDE){ /* de 4 à 12 pizzas : elles sont toutes là, on fait glisser */
          const r = 44, pas = 2*r + 10, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), rr = q.a - E*q.b;
          for(let u = 0; u < U; u++){ const F = pizza({cx:10 + r + u*pas, cy:VH/2, r, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
          vLong(sv, 20 + U*pas - 10, VH, 10 + Math.max(0, ku - 1)*pas + (ku ? r : 0), 10 + ku*pas + 2*r);
          api.mot(!q.a ? `rien de pris · ${plu(U, 'pizza')}` : !rr ? `${E} pizzas entières` : `${plu(E, 'pizza')} + ${plu(rr, 'part')} sur ${q.b}`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; } const m = pizza({cx:66, cy:VH/2, r:19, n:1}), F = pizza({cx:146, cy:VH/2, r:47, n:q.b}); prendre(m.parts[0], true); F.parts.forEach((part, i) => prendre(part, i < r));
          F.touche = part => { const k = part.i + 1; api.set(E*q.b + (k === r ? k - 1 : k), q.b); }; sv.append(tx(24, VH/2 + 7, E + ' ×', 'vmot', 20), m.g, tx(93, VH/2 + 6, '+', 'vmot doux', 18), F.g);
          api.mot(r === q.b ? `${E + 1} pizzas entières` : `${plu(E, 'pizza')} + ${plu(r, 'part')} sur ${q.b}`); return; }
        const r = Math.min(48, VW/U/2 - 8);
        for(let u = 0; u < U; u++){ const F = pizza({cx:VW/2 + (u - (U - 1)/2)*(2*r + 10), cy:VH/2, r, n:q.b}); F.parts.forEach((part, i) => prendre(part, u*q.b + i < q.a)); F.touche = part => { const k = u*q.b + part.i + 1; api.set(k === q.a ? k - 1 : k, q.b); }; sv.append(F.g); }
        api.mot(q.a ? `${plu(q.a, 'part')} sur ${q.b}` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière, pas coupée');
      } else { const m = D.length, r = Math.min(46, VW/m/2 - 8); D.forEach((q, i) => { if(q.b > 16 || q.a < 0 || q.a > q.b) return; const F = pizza({cx:VW/2 + (i - (m - 1)/2)*(2*r + 12), cy:VH/2, r, n:q.b}); F.parts.forEach((part, j) => prendre(part, j < q.a)); sv.append(F.g); }); api.mot(D.map(q => frS(q.a, q.b)).join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'bouteille', t:'Bouteille de 1 litre', c:'Bouteille', monte(box, api){ const sv = vSvg(box), YB = 92, HB = 58; let R = null, n = 0;
    const litres = (a, b) => { const t = decT(a, b); return t.includes('…') ? frS(a, b) : t; };          // 1/3 de litre : on garde la fraction, pas « 0,333… »
    const corps = x => `M${x - 8},4 h16 v13 l13,10 v${YB - 27} a6,6 0 0 1 -6,6 h-30 a6,6 0 0 1 -6,-6 v-${YB - 27} l13,-10 Z`;
    const regle = q => { if(!R) return; let k = Math.round((q.x - R.x0)/R.pas); k = Math.max(0, Math.min(R.U - 1, k)); const f = Math.max(0, Math.min(1, (YB - q.y)/HB)), v = (R.base || 0) + k*R.b + Math.round(f*R.b); if(v !== R.a) api.set(v, R.b); };
    tireOutil(sv, regle); vTape(sv, ev => regle(ptSvg(sv, ev)));
    const une = (q, x, k, lab) => { const id = 'vb' + (++n), f = Math.max(0, Math.min(1, q.a/q.b - k)), g = s('g', {class:'vbout'});
      g.append(s('clipPath', {id}, s('path', {d:corps(x)}))); if(q.tout && k < q.tout) g.append(s('rect', {x:x - 22, y:YB - HB, width:44, height:HB + 8, class:'veau la', 'clip-path':`url(#${id})`}));
      g.append(s('rect', {x:x - 22, y:YB - HB*f, width:44, height:HB*f + 8, class:'veau', 'clip-path':`url(#${id})`}), s('path', {d:corps(x), class:'vverre'}));
      const pasG = q.b <= 12 ? q.b : 10; for(let i = 1; i <= pasG; i++){ const y = YB - HB*i/pasG, M = i === pasG || (pasG % 2 === 0 && i === pasG/2); g.append(s('line', {x1:x + 21, y1:y, x2:x + 21 - (M ? 11 : 6), y2:y, class:'vgrad'})); }
      if(lab) g.append(tx(x + 26, YB - HB + 4, '1 L', 'vmot g', 10.5)); return g; };
    return D => { sv.textContent = ''; R = null;
      if(D.length === 1){ const q = D[0], U = Math.max(1, q.tout || 0, Math.ceil(q.a/q.b)); if(q.a < 0) return vRien(sv, api, 'Pas de bouteille|en dessous de zéro.');
        if(U > 3 && U <= BANDE){ /* de 4 à 12 bouteilles : elles sont toutes là, on fait glisser */
          const pas = 60, x0 = 32, ku = Math.max(0, Math.ceil(q.a/q.b) - 1), E = Math.floor(q.a/q.b), r = q.a - E*q.b;
          for(let k = 0; k < U; k++) sv.append(une(q, x0 + k*pas, k, k === U - 1)); R = {x0, pas, U, b:q.b, a:q.a};
          vLong(sv, x0 + (U - 1)*pas + 50, VH, x0 + Math.max(0, ku - 1)*pas - 26, x0 + ku*pas + 46);
          api.mot(!q.a ? (q.tout ? `rien de pris · ${plu(U, 'bouteille')}` : 'vide') : !r ? `${E} bouteilles pleines` : `${plu(E, 'bouteille')} + ${litres(r, q.b)} L`); return; }
        if(U > 3){ let E = Math.floor(q.a/q.b), r = q.a - E*q.b; if(!r && E > 0){ E--; r = q.b; }
          sv.append(tx(30, VH/2 + 8, E + ' ×', 'vmot', 20), une({a:1, b:1}, 76, 0, false), tx(112, VH/2 + 7, '+', 'vmot doux', 18), une({a:r, b:q.b}, 148, 0, true)); R = {x0:148, pas:60, U:1, b:q.b, a:q.a, base:E*q.b};
          api.mot(r === q.b ? `${E + 1} bouteilles pleines` : `${plu(E, 'bouteille')} + ${decT(r, q.b)} L`); return; }
        const pas = 60, x0 = VW/2 - (U - 1)*pas/2 - (U === 1 ? 6 : 0); for(let k = 0; k < U; k++) sv.append(une(q, x0 + k*pas, k, k === U - 1)); R = {x0, pas, U, b:q.b, a:q.a};
        const cl = q.a*100/q.b; api.mot(q.a ? `${litres(q.a, q.b)} L` + (Number.isInteger(cl) && cl < 100 ? ` · ${cl} cL` : '') : !q.tout ? 'vide' : q.tout > 1 ? `rien de pris · ${q.tout} bouteilles` : q.b > 1 ? `rien de pris · ${q.b} parts` : 'entière : 1 L');
      } else { const m = D.length, pas = Math.min(66, VW/m); D.forEach((q, i) => { if(q.a < 0 || q.a > q.b) return; sv.append(une(q, VW/2 + (i - (m - 1)/2)*pas - 4, 0, false)); }); api.mot(D.map(q => frS(q.a, q.b) + ' L').join('   ·   ')); } }; },
    pas:(q, d) => [q.a + d, q.b]},

  {id:'pieces', t:'Pièces', c:'Pièces', monte(box, api){ const sv = vSvg(box);
    const tas = (c, cx, larg, y0, hh) => { const L = enPieces(c), m = L.length; if(!m) return; const rangs = m > 5 ? 2 : 1, parR = Math.ceil(m/rangs), k = Math.min(1.25, larg/(parR*40), hh/(rangs*46));
      L.forEach((p, i) => { const r = Math.floor(i/parR), nR = r ? m - parR : parR; sv.append(piece(cx + (i % parR - (nR - 1)/2)*40*k, y0 + hh/2 + (r - (rangs - 1)/2)*44*k, p, k)); }); };
    return D => { sv.textContent = ''; const C = D.map(q => { const w = vQ(q); return w.a*100/q.b; }); if(C.some(c => !Number.isInteger(c) || c < 0 || c > 1000)) return vRien(sv, api, 'Pas de pièces|pour ce nombre.');
      const m = C.length; C.forEach((c, i) => tas(c, VW*(i + .5)/m, VW/m - 12, 0, VH)); for(let i = 1; i < m; i++) sv.append(s('line', {x1:VW*i/m, y1:8, x2:VW*i/m, y2:VH - 8, class:'vfil doux'}));
      api.mot(m === 1 ? (C[0] ? EURO(C[0]) + (C[0] < 100 ? ` · ${plu(C[0], 'centime')}` : '') : 'rien : 0 €') : C.map(c => EURO(c)).join('   ·   ')); }; },
    pas:(q, d) => [Math.round(q.a*100/q.b) + d, 100]}
];
const vueDe = id => VUES.find(v => v.id === id);

/* ce que chaque chapitre met dans sa barre (dock), ce qui s'ouvre tout seul la première fois (ouv), et jusqu'où va son tableau (niv : 1 dixièmes, 2 centièmes, 3 millièmes) */
const LIE_CH = {
  part:{dock:['pizza', 'barre', 'bouteille']}, parts:{dock:['pizza', 'barre', 'bouteille', 'droite']}, egal:{dock:['droite', 'pizza', 'bouteille']}, comparer:{dock:['droite', 'carre', 'bouteille']},
  virgule:{dock:['carre', 'tableau', 'droite', 'ecrit'], ouv:['carre', 'tableau'], niv:1}, centimes:{dock:['carre', 'tableau', 'pieces', 'ecrit'], ouv:['carre', 'tableau'], niv:2},
  milliemes:{dock:['tableau', 'droite', 'ecrit'], ouv:['tableau'], niv:3}, fois10:{dock:['tableau'], niv:3}, arrondir:{dock:['droite', 'tableau'], niv:3},
  division:{dock:['barre', 'droite', 'tableau', 'ecrit'], niv:3}, pourcent:{dock:['carre', 'ecrit', 'tableau', 'droite'], ouv:['carre'], niv:2}, quantite:{dock:['ecrit', 'barre', 'carre'], niv:2},
  addvirgule:{dock:['tableau', 'carre', 'droite'], niv:3}, addfrac:{dock:['droite', 'barre', 'ecrit'], niv:3}, multiplier:{dock:['droite', 'barre', 'ecrit'], niv:3}, diviser:{dock:['droite', 'barre'], niv:3},
  proportion:{dock:['ecrit'], niv:3}, relatifs:{dock:['droite'], niv:3}, puissances:{dock:['tableau'], niv:3}, brevet:{dock:['ecrit', 'droite', 'carre', 'tableau'], niv:3}, vie:{dock:['ecrit', 'carre', 'droite', 'bouteille', 'pieces'], niv:3}
};
if(!save.lie || typeof save.lie !== 'object') save.lie = {}; if(!save.lie.c || typeof save.lie.c !== 'object') save.lie.c = {};

const sceneEl = $('scene'), lieEl = $('lie'), cadreEl = $('cadre');
/* quand les vues n'ont plus la place (les outils sont ouverts sur un téléphone) : une pastille le dit, et les ramène */
const lieCache = h('button', {id:'lieCache', type:'button'}); lieCache.hidden = true; cadreEl.append(lieCache);
lieCache.onclick = () => { if(lie.plie || !(lie.rouvre && lie.rouvre())){ lie.force = true; lie.maj(); } };
const lie = {D:[], L:[], recoit:null, libre:null, pari:false, moi:false, reduit:false, sig:'', crop:null, cartes:{}, t:0, chap:null, sait:{}, grand:null,
  /* cette vue sait-elle dessiner ces nombres ? On l'essaie à blanc, une fois par nombre. */
  peut(id, D){ const k = id + '|' + JSON.stringify(D.map(q => [q.a, q.b, q.tout || 0])) + '|' + ((lie.conf() || {}).niv || 3); if(k in lie.sait) return lie.sait[k];
    const a = {set(){}, redessine(){}, niv:() => (lie.conf() || {niv:3}).niv, mot(){}, rien:false}; try { vueDe(id).monte(h('div'), a)(D); } catch(e){ a.rien = true; } if(Object.keys(lie.sait).length > 300) lie.sait = {}; return lie.sait[k] = !a.rien; },
  aide(){ const C = CH[ici.ci]; return ici.ecran === 'play' && !!C && ici.i < C.scenes.length ? C : null; },
  conf(){ const C = lie.aide(); if(!C || lie.moi) return null; const d = LIE_CH[C.id] || {dock:[]}, m = save.lie.c[C.id] || {}, ok = L => Array.isArray(L) ? L.filter((x, i) => vueDe(x) && L.indexOf(x) === i) : null;
    const dock = ok(m.dock) || d.dock.slice(); return {id:C.id, dock, ouv:(ok(m.ouv) || (d.ouv || []).slice()).filter(x => dock.includes(x)), niv:d.niv || 3, perso:!!(m.dock || m.ouv)}; },
  ecris(c){ save.lie.c[c.id] = {dock:c.dock, ouv:c.ouv}; garde(); },
  max(){ const H = $('fenLecon').clientHeight; return lieEl.classList.contains('cote') ? Math.max(1, Math.min(3, Math.floor((H - 190)/160))) : H < 600 ? 1 : cadreEl.clientWidth >= 560 ? 3 : 2; },
  /* la leçon n'a plus qu'un petit bout d'écran (les outils sont ouverts sur un téléphone) : les vues attendent, les outils suivent quand même */
  etroit(){ const e = $('fenLecon').clientHeight < 440 && getComputedStyle(cadreEl).flexDirection !== 'row'; if(!e && !lie.plie) lie.force = false; return (e || lie.plie) && !lie.force; },
  /* lire le dessin de la leçon : les éléments qui publient (classe pubq), puis les tablettes et pizzas posées seules */
  lis(){ const L = []; let recoit = sceneEl.__r || null, nr = recoit ? 1 : 0; const gr = {};
    sceneEl.querySelectorAll('.pubq').forEach(g => { if(typeof g.__q !== 'function') return; const q = g.__q(); if(!q) return; (Array.isArray(q) ? q : [q]).forEach(x => L.push(Object.assign({}, x))); if(g.__r){ recoit = g.__r; nr++; } });
    sceneEl.querySelectorAll('.forme').forEach(g => { if(g.closest('.pubq')) return; const P = g.querySelectorAll('.part'), b = P.length; if(!b) return; let a = 0; P.forEach(x => { if(x.classList.contains('pris')) a++; });
      const k = g.dataset.q; if(k){ const G = gr[k] || (gr[k] = {a:0, b, tout:0}); if(G.b === b){ G.a += a; G.tout++; if(!L.includes(G)) L.push(G); } } else L.push({a, b, tout:1}); });
    const u = sceneEl.dataset.u; if(u) L.forEach(q => { if(!q.u) q.u = u; });
    const bon = L.length && L.length <= 3 && L.every(q => Number.isInteger(q.a) && Number.isInteger(q.b) && q.b > 0); return {L:bon ? L : [], recoit:bon && L.length === 1 && nr === 1 ? recoit : null}; },
  page(){ lie.fermeGrand(true); lie.plie = false; lie.pari = false; lie.moi = false; lie.reduit = false; lie.crop = null; lie.sig = ''; if(!save.lie.off) lie.libre = null; sceneEl.__r = null; delete sceneEl.dataset.u; lie.sale(); },
  sale(){ if(lie.t) return; lie.t = setTimeout(() => { lie.t = 0; lie.maj(); }, 20); },
  /* une vue (ou un outil) propose une nouvelle quantité */
  regle(a, b){ if(lie.voile()) return; const src = lie.D.length === 1 ? lie.D[0] : null; if(!Number.isFinite(a) || !Number.isFinite(b) || b <= 0) return;
    a = Math.round(a); if(src && b !== src.b && (a*src.b) % b === 0){ a = a*src.b/b; b = src.b; } else if(b === 1000 || b === 100){ while(b > 10 && a % 10 === 0){ a /= 10; b /= 10; } }
    const tout = src && src.tout ? src.tout : 0, haut = Math.max(4, tout, ...lie.D.map(q => Math.floor(Math.abs(q.a)/q.b) + 2)); if(a < (lie.negatif() ? -10*b : 0) || a > haut*b) return;
    if(!save.lie.off && !lie.libre && lie.recoit && lie.recoit(a, b)){ lie.sale(); return; }
    if(src && !lie.libre && a === src.a && b === src.b) return;
    lie.libre = {a, b, u:src ? src.u : undefined, tout:tout ? Math.max(tout, Math.ceil(a/b)) : 0}; lie.maj(); },
  negatif(){ const C = lie.aide(); return !!C && C.id === 'relatifs'; },
  voile(){ return lie.pari || lie.moi || (!lie.libre && !save.lie.off && lie.L.some(q => q.secret)); },
  /* quand des vues sont ouvertes sous le dessin : on enlève les bandes vides du dessin pour leur faire de la place (le cadre ne fait que grandir pendant une page) */
  recadre(){ const dessous = !lieCache.hidden || (!lieEl.hidden && !lieEl.classList.contains('cote') && lieEl.classList.contains('ouvert'));
    if(!dessous){ if(lie.crop){ lie.crop = null; sceneEl.setAttribute('viewBox', '0 0 340 300'); } return false; }
    try { const b = sceneEl.getBBox(); if(b.height > 0){ let y0 = Math.max(0, Math.floor(b.y - 12)), y1 = Math.min(300, Math.ceil(b.y + b.height + 12));
        if(lie.crop){ y0 = Math.min(y0, lie.crop[0]); y1 = Math.max(y1, lie.crop[1]); } if(y1 - y0 < 110){ const m = (110 - (y1 - y0))/2; y0 = Math.max(0, Math.floor(y0 - m)); y1 = Math.min(300, y0 + 110); }
        lie.crop = [y0, y1]; sceneEl.setAttribute('viewBox', `0 ${y0} 340 ${y1 - y0}`); } } catch(e){}
    return true; },
  /* si la page déborde : les vues se tassent (plus petites, sans leur nom) */
  tasse(){ cadreEl.classList.remove('serre', 'juste', 'grand'); $('ans').classList.remove('court'); sceneEl.style.maxHeight = ''; if(!lie.recadre()) return false; const M = $('milieu'); if(M.scrollHeight > M.clientHeight + 6) cadreEl.classList.add('serre'); return true; },
  maj(){ if(lie.plie && !lie.force && !$('note').textContent) lie.plie = false;          // l'explication est partie : les vues repliées reviennent
    const c = lie.conf(), et = !!c && lie.etroit(); lieEl.hidden = !c || et; lieCache.hidden = !et; if(!c || et) lie.fermeGrand(true); if(!c){ lie.tasse(); lie.fin && lie.fin(); lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); return; }
    if(et){ const n = c.ouv.length, t = n > 1 ? n + ' vues cachées' : n ? '1 vue cachée' : 'Vues'; if(lieCache.dataset.t !== t){ lieCache.dataset.t = t; lieCache.textContent = ''; lieCache.append(ico(c.dock[0] || 'carre'), t, h('b', null, n ? 'Voir' : 'Ouvrir')); }
      lieCache.setAttribute('aria-label', (lie.plie ? 'Les vues sont repliées : le dessin et l’explication passent avant. ' : n ? 'Les vues sont cachées : les outils prennent la place. ' : '') + 'Toucher pour voir les vues.'); }
    lieEl.classList.toggle('cote', getComputedStyle(cadreEl).flexDirection === 'row');
    const X = lie.lis(), sg = JSON.stringify(X.L.map(q => [q.a, q.b, q.u, q.de, q.tout]));
    if(sg !== lie.sig){ lie.sig = sg; if(!save.lie.off) lie.libre = null; }
    lie.L = X.L; lie.recoit = X.recoit;
    if(save.lie.off && !lie.libre) lie.libre = X.L.length === 1 ? Object.assign({}, X.L[0], {secret:false}) : {a:0, b:1, tout:1};
    lie.D = lie.libre ? [lie.libre] : X.L.length ? X.L : [{a:0, b:1, tout:1}];
    if(et){ lie.tasse(); lie.fin && lie.fin(); lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); return; }
    /* une vue de plus selon l'unité de la page : la bouteille pour les litres, les pièces pour les euros */
    const u = lie.D[0].u, extra = u === 'L' ? 'bouteille' : u === '€' ? 'pieces' : null, dock = c.dock.slice(); if(extra && !dock.includes(extra)) dock.push(extra);
    let ouv = c.ouv.filter(x => dock.includes(x)); const mx = lie.max(); if(ouv.length > mx) ouv = ouv.slice(ouv.length - mx);
    const cote = lieEl.classList.contains('cote'), tous = ouv; if(lie.reduit && !cote && ouv.length > 1) ouv = ouv.slice(-1);
    lieEl.classList.toggle('ouvert', ouv.length > 0); lieEl.classList.toggle('voile', lie.voile());
    lie.dock(c, dock, ouv, tous); lie.vues(c, ouv); lie.mot(c, X, ouv); if(lie.dbl) lie.dbl(); lie.tasse();
    /* la page déborde encore, même serrée : une seule vue à la fois (les autres attendent dans la barre). Le dessin de la leçon et la question passent avant. */
    const M = $('milieu'), trop = () => M.scrollHeight - M.clientHeight;
    if(!lie.reduit && !cote && ouv.length > 1 && !lie.voile() && trop() > 6){ lie.reduit = true; lie.maj(); return; }
    /* une seule vue et ça déborde toujours (petit écran + feuille d'outils) : la réponse déjà donnée s'efface, le dessin rétrécit un peu, et l'explication reste lisible */
    if(!cote && !lie.voile() && ouv.length === 1 && trop() > 6){ cadreEl.classList.add('juste'); $('ans').classList.add('court'); const d = trop(); if(d > 6){ const hs = sceneEl.getBoundingClientRect().height; sceneEl.style.maxHeight = Math.round(Math.max(hs*.7, hs - d)) + 'px'; } }
    lie.grandit(ouv, cote);
    Object.keys(lie.cartes).forEach(id => vCale(lie.cartes[id].corps)); lie.majGrand();
    /* en tout dernier : si ça dépasse encore, la réponse déjà donnée s'efface, puis le dessin de la leçon rétrécit juste ce qu'il faut */
    if(lie.fin) lie.fin();
    /* le dessin de la leçon passe avant les vues : si l'explication l'a trop rétréci (moins de 150 px, et moins de 60 % de sa taille), les vues se replient dans la pastille. Un toucher les rouvre. */
    if(!cote && ouv.length && !lie.voile() && !lie.plie && !lie.force && $('note').textContent){ const r = sceneEl.getBoundingClientRect(), vb = sceneEl.viewBox.baseVal, nat = vb.width ? r.width*vb.height/vb.width : 0;
      if(r.height > 0 && r.height < Math.min(150, nat*.6)){ lie.plie = true; lie.maj(); return; } }
    if(!lie.voile() && $('note').textContent && trop() > 0) $('note').scrollIntoView({block:'nearest'});
    lie.suiveurs.forEach(f => { try { f(); } catch(e){} }); },
  /* il reste de la place : les vues grandissent. Elles reprennent leur taille dès que la page déborde. */
  grandit(ouv, cote){ if(!ouv.length || lie.voile() || cadreEl.classList.contains('serre')) return; const P = $('play'), M = $('milieu'), C = cadreEl.classList;
    if(cote){ if(ouv.length > 2 || cadreEl.clientWidth < 760) return; const av = P.scrollHeight - P.clientHeight; C.add('grand'); if(P.scrollHeight - P.clientHeight > Math.max(2, av)) C.remove('grand'); return; }
    const libre = () => { const K = [...M.children].filter(x => x.offsetHeight); return K.length ? M.clientHeight - (K[K.length - 1].getBoundingClientRect().bottom - K[0].getBoundingClientRect().top) : 0; };
    if(libre() < 64) return; C.add('grand'); if(M.scrollHeight - M.clientHeight > 2 || libre() < 10) C.remove('grand'); },
  /* une vue en grand : la même vue, la même quantité, plus de place pour le doigt */
  ouvreGrand(id){ lie.fermeGrand(true); const V = vueDe(id); if(!V || !lie.conf() || lie.voile()) return;
    const corps = h('div', {class:'vcorps gcorps'}), cap = h('span', {class:'vcap', 'aria-live':'polite'}), x = h('button', {class:'gx', type:'button', 'aria-label':'Fermer la vue en grand'}, ico('croix'), 'Fermer');
    const api = {set:(a, b) => lie.regle(a, b), redessine:() => G.maj(lie.D), niv:() => (lie.conf() || {niv:3}).niv, mot:t => { typoLegende(cap, nbT(t)); }};
    const brut = V.monte(corps, api), G = lie.grand = {id, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; api.rien = false; brut(D); vApres(corps); }};
    if(V.pas){ const bt = (d, k) => { const b = h('button', {class:'vpas ' + (d < 0 ? 'm' : 'p'), 'aria-label':(d < 0 ? 'Un de moins' : 'Un de plus') + ' : ' + V.t}, ico(k)); b.onclick = () => { if(lie.D.length !== 1) return; const r = V.pas(lie.D[0], d, corps, api); if(r) lie.regle(r[0], r[1]); }; tient(b); return b; }; G.moins = bt(-1, 'moins'); G.plus = bt(1, 'plus'); }
    const el = G.el = h('div', {id:'vGrand', role:'dialog', 'aria-modal':'true', 'aria-label':V.t + ', en grand'}, h('div', {class:'gcarte'}, h('div', {class:'gtete'}, ico(id), h('b', null, V.t), aideBouton(), x), corps, h('div', {class:'vpied'}, G.moins || '', cap, G.plus || '')));
    el.addEventListener('pointerdown', e => { if(e.target === el) lie.fermeGrand(); }); x.onclick = () => lie.fermeGrand();
    $('play').append(el); lie.majGrand(); if(lie.grand) x.focus(); },
  fermeGrand(muet){ const G = lie.grand; if(!G) return; lie.grand = null; G.el.remove(); if(muet) return; const b = document.querySelector(`.vue[data-vue="${G.id}"] .vzoom`); if(b) b.focus(); },
  majGrand(){ const G = lie.grand; if(!G) return; if(!lie.conf() || lie.voile()){ lie.fermeGrand(true); return; } G.maj(lie.D); if(G.api.rien){ lie.fermeGrand(true); return; }
    if(G.moins) G.moins.disabled = G.plus.disabled = lie.D.length !== 1; },
  suiveurs:[],
  mot(c, X, ouv){ const M = $('lieMot'); M.textContent = ''; M.classList.remove('calme'); if(!ouv.length){ M.hidden = true; return; } M.hidden = false; let t;
    if(lie.pari) t = 'Parie d’abord. Les vues répondent après.';
    else if(lie.voile()) t = 'Valide d’abord. Les vues répondent après.';
    else if(save.lie.off) t = 'Lien coupé : les vues bougent sans la leçon.';
    else if(lie.libre && !X.L.length) t = 'Ici, les vues sont libres. Tu explores.';
    else if(lie.libre){ const r = h('button', {class:'vretour'}, ico('retour'), 'Leçon'); r.setAttribute('aria-label', 'Revenir au nombre de la leçon'); r.onclick = () => { lie.libre = null; lie.maj(); }; M.append(h('span', null, 'À toi : tu explores.'), r); return; }
    else if(!X.L.length) t = 'Ici, les vues sont libres. Touche-les pour essayer.';
    else if(X.L.length === 1 && X.L[0].tout && !X.L[0].a) t = X.L[0].tout > 1 ? `Rien n’est pris : tu vois les ${X.L[0].tout} unités.` : 'Rien n’est pris : tu vois l’unité entière.';
    else { t = X.L.length > 1 ? 'Les mêmes nombres, vus autrement.' : lie.recoit ? 'La même quantité. Touche : tout bouge ensemble.' : 'La même quantité, vue autrement.'; M.classList.add('calme'); }
    M.append(h('span', {html:typoT(t)})); },
  dock(c, dock, ouv, tous){ tous = tous || ouv; const K = $('lieDock'), non = lie.voile() ? [] : dock.filter(id => !lie.peut(id, lie.D)), seules = !save.lie.off && !lie.voile() && !lie.L.length, cle = dock.join() + '|' + ouv.join() + '|' + tous.join() + '|' + non.join() + '|' + !!save.lie.off + '|' + seules; if(K.dataset.cle === cle) return; K.dataset.cle = cle; K.textContent = '';
    dock.forEach(id => { const V = vueDe(id), on = ouv.includes(id), att = !on && tous.includes(id), b = h('button', {class:'dv' + (att ? ' att' : '') + (non.includes(id) ? ' nepeut' : ''), 'aria-pressed':String(on), 'aria-label':(on ? 'Réduire la vue ' : att ? 'Montrer la vue ' : 'Ouvrir la vue ') + V.t + (non.includes(id) ? ' (ne peut pas montrer ce nombre)' : ''), title:V.t}, ico(id), h('span', null, V.c)); b.dataset.vue = id;
      b.onclick = () => { const k = lie.conf(); if(!k) return; let o = k.ouv.filter(x => x !== id); if(!on){ o.push(id); const mx = lie.max(); if(o.length > mx) o = o.slice(o.length - mx); } k.ouv = o; if(!k.dock.includes(id)) k.dock.push(id); lie.ecris(k); lie.maj(); }; K.append(b); });
    const pl = h('button', {class:'dv outil', id:'liePlus', 'aria-label':'Choisir les vues de ce chapitre', title:'Choisir les vues'}, ico('plus'), h('span', null, 'Vues')); pl.onclick = () => lie.choix(); K.append(h('span', {class:'dsep'}), pl);
    const li = h('button', {class:'dv outil' + (seules ? ' seules' : ''), id:'lieLien', 'aria-pressed':String(!save.lie.off && !seules), 'aria-label':seules ? 'Sur cette page, la leçon ne donne pas de nombre à suivre : les vues sont libres' : save.lie.off ? 'Relier les vues à la leçon' : 'Couper le lien avec la leçon', title:seules ? 'Rien à suivre sur cette page' : save.lie.off ? 'Lien coupé' : 'Lié à la leçon'}, ico(save.lie.off || seules ? 'delie' : 'lien'), h('span', null, seules ? 'Libre' : save.lie.off ? 'Coupé' : 'Lié'));
    li.onclick = () => { save.lie.off = !save.lie.off; lie.libre = null; garde(); lie.maj(); }; K.append(li); },
  vues(c, ouv){ const B = $('lieVues'); Object.keys(lie.cartes).forEach(id => { if(!ouv.includes(id)){ lie.cartes[id].el.remove(); delete lie.cartes[id]; } });
    ouv.forEach(id => { let K = lie.cartes[id]; const V = vueDe(id);
      if(!K){ const corps = h('div', {class:'vcorps'}), cap = h('span', {class:'vcap', 'aria-live':'polite'}), el = h('div', {class:'vue' + (V.bande ? ' bande' : ''), 'data-vue':id}), api = {set:(a, b) => lie.regle(a, b), redessine:() => K.maj(lie.D), niv:() => (lie.conf() || {niv:3}).niv, mot:t => { typoLegende(cap, nbT(t)); }};
        const brut = V.monte(corps, api); K = lie.cartes[id] = {el, corps, api, maj:D => { const sv = corps.querySelector('svg'); if(sv) sv.__long = null; brut(D); vApres(corps); }};
        if(!V.bande){ K.zoom = h('button', {class:'vzoom', type:'button', 'aria-label':'Voir en grand : ' + V.t, title:'En grand'}, ico('grand')); K.zoom.onclick = () => lie.ouvreGrand(id); }
        if(V.pas){ const bt = (d, k) => { const b = h('button', {class:'vpas ' + (d < 0 ? 'm' : 'p'), 'aria-label':(d < 0 ? 'Un de moins' : 'Un de plus') + ' : ' + V.t}, ico(k)); b.onclick = () => { if(lie.D.length !== 1) return; const r = V.pas(lie.D[0], d, corps, api); if(r) lie.regle(r[0], r[1]); }; tient(b); return b; }; K.moins = bt(-1, 'moins'); K.plus = bt(1, 'plus'); }
        if(V.bande) el.append(K.moins ? h('div', {class:'vrang'}, K.moins, corps, K.plus) : corps); else el.append(h('small', {class:'vnom'}, h('span', {html:typoColle(typoEsc(V.t))})), corps, h('div', {class:'vpied'}, K.moins || '', cap, K.plus || ''));
        el.append(h('div', {class:'vvoile', 'aria-hidden':'true'}, '?')); if(K.zoom) el.append(K.zoom); }
      K.el.classList.toggle('seule', !V.bande && !lieEl.classList.contains('cote') && ouv.filter(x => !vueDe(x).bande).length === 1);
      B.append(K.el); K.api.rien = false; K.maj(lie.D); const seul = lie.D.length === 1 && !lie.voile(); if(K.moins){ K.moins.disabled = K.plus.disabled = !seul || K.api.rien; } if(K.zoom) K.zoom.hidden = lie.voile() || !!K.api.rien;
      /* la vue ne sait pas dessiner ce nombre : elle le dit, et propose une vue qui sait */
      K.el.querySelectorAll('.vautre,.vrien').forEach(x => x.remove()); K.el.classList.toggle('rien', !!K.api.rien); if(K.api.rien) K.el.append(h('p', {class:'vrien'}, K.api.rienT || 'Ce nombre ne se dessine pas ici.'));
      if(K.api.rien && !lie.voile()){ const autre = ['droite', 'tableau', 'ecrit', 'carre', 'barre', 'pizza'].find(x => x !== id && !ouv.includes(x) && lie.peut(x, lie.D));
        if(autre){ const b = h('button', {class:'vautre'}, ico(autre), 'Voir avec : ' + vueDe(autre).c); b.onclick = () => { const k = lie.conf(); if(!k) return; k.ouv = k.ouv.map(x => x === id ? autre : x); if(!k.dock.includes(autre)) k.dock.push(autre); lie.ecris(k); lie.maj(); }; K.el.append(b); } } }); },
  /* choisir les vues de ce chapitre */
  choix(){ const vieux = $('lieChoix'); if(vieux){ vieux.remove(); return; } const c = lie.conf(); if(!c) return;
    const P = h('div', {id:'lieChoix', role:'dialog', 'aria-label':'Les vues de ce chapitre'}), ferme = () => { P.remove(); removeEventListener('pointerdown', dehors, true); const b = $('liePlus'); if(b) b.focus(); }, dehors = e => { if(!P.contains(e.target) && !e.target.closest('#liePlus')) ferme(); };
    P.append(h('b', null, 'Les vues de ce chapitre'));
    VUES.forEach(V => { const on = c.dock.includes(V.id), b = h('button', {class:'tout', 'aria-pressed':String(on)}, h('span', {class:'coche', 'aria-hidden':'true'}, on ? '✓' : ''), ico(V.id), h('span', {class:'tnom'}, h('b', null, V.t)));
      b.onclick = () => { const k = lie.conf(); if(k.dock.includes(V.id)){ k.dock = k.dock.filter(x => x !== V.id); k.ouv = k.ouv.filter(x => x !== V.id); } else { k.dock.push(V.id); k.ouv.push(V.id); const mx = lie.max(); if(k.ouv.length > mx) k.ouv = k.ouv.slice(k.ouv.length - mx); } lie.ecris(k); lie.maj(); P.remove(); removeEventListener('pointerdown', dehors, true); lie.choix(); }; P.append(b); });
    const pied = h('div', {class:'cpied'}), def = h('button', {class:'calme'}, 'Choix d’origine'), ok = h('button', {class:'agir'}, 'Fermer'); def.disabled = !c.perso;
    def.onclick = () => { delete save.lie.c[c.id]; garde(); lie.maj(); P.remove(); removeEventListener('pointerdown', dehors, true); lie.choix(); }; ok.onclick = ferme; pied.append(def, ok); P.append(pied);
    $('play').append(P); addEventListener('pointerdown', dehors, true); ok.focus(); }
};
new MutationObserver(() => lie.sale()).observe(sceneEl, {childList:true, subtree:true, attributes:true, attributeFilter:['class', 'transform', 'width', 'height', 'data-q', 'data-u']});
addEventListener('resize', () => lie.sale());
new MutationObserver(() => lie.sale()).observe($('note'), {childList:true, characterData:true, subtree:true});
addEventListener('keydown', e => { if(e.key !== 'Escape') return; if(lie.grand){ lie.fermeGrand(); e.stopPropagation(); } else if($('lieChoix')) $('lieChoix').remove(); });
if(TEST) window.__P.lie = lie;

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


/* ═════════ LES PONTS ENTRE LES DESSINS ═════════
   Deux pages de plus à la fin de 8 chapitres, juste avant le défi.
   « Refais-le ici » : un exemple reste en haut. L'élève refait la même quantité dans un autre dessin, lui-même.
     Les vues liées se taisent sur cette page : c'est lui qui fait le lien, pas la machine. Puis il finit deux phrases.
   « Coup d'œil » : dix paires de dessins. Pareil, ou pas pareil ? Juste oui ou non. Pas de chrono.
   Source : Rau, Aleven & Rummel 2017, J. Educ. Psychol. 109(3) — comprendre le lien d'abord, le voir vite ensuite ;
   faire le lien soi-même a mieux marché que le voir se faire tout seul. 🟡 une seule étude, élèves de 9 à 13 ans. */

/* une écriture dans un dessin : des mots et des fractions posées (jetons : 'texte' ou [haut, bas]). Elle rétrécit pour tenir dans la largeur. */
function pExpr(J, cx, cy, z, larg){ if(!Array.isArray(J)) J = [J]; const g = s('g', {class:'pexpr'}), /* largeur d'un texte, en « hauteurs de lettre » : mesurée sur la police (un 0 est large, une virgule étroite) */
  lw = t => [...String(t)].reduce((a, c) => a + (/\d/.test(c) ? .67 : /[ ,.:·’']/.test(c) ? .31 : /[()⁰¹²³⁴⁵⁶⁷⁸⁹⁻rt]/.test(c) ? .43 : /[%m]/.test(c) ? .97 : .62), 0) + .1;
  const W = J.map(j => Array.isArray(j) ? Math.max(lw(j[0]), lw(j[1]))*.82 + .3 : lw(j)), tot = W.reduce((a, b) => a + b, 0) + (J.length - 1)*.3; z = Math.min(z, larg/tot);
  let x = cx - tot*z/2; J.forEach((j, i) => { const w = W[i]*z, m = x + w/2;
    if(Array.isArray(j)){ const zz = z*.82; g.append(tx(m, cy - zz*.14, j[0], 'etiq fh', zz), s('line', {x1:x + 2, y1:cy + zz*.07, x2:x + w - 2, y2:cy + zz*.07, class:'pbarre'}), tx(m, cy + zz*.98, j[1], 'etiq fb', zz)); }
    else g.append(tx(m, cy + z*.36, j, 'etiq pecrit', z)); x += w + .3*z; }); return g; }
const pTxt = t => Array.isArray(t) ? t.map(j => Array.isArray(j) ? frS(j[0], j[1]) : j).join(' ') : String(t);
/* un dessin qui ne bouge pas : sp = {type, a, b, n (traits de coupe ; 0 = sans traits), txt} dans la boîte B = {x, y, w, h} */
function pDessin(sp, B){
  const g = s('g', {class:'pdes'}), f = sp.a/sp.b, U = Math.max(1, Math.ceil(f - 1e-9)), n = sp.n === undefined ? sp.b : sp.n, R = {g, sp, num(){}};
  const net = n > 0 && n <= 12 && Number.isInteger(sp.a*n/sp.b), k = net ? sp.a*n/sp.b : 0;
  if(sp.type === 'barre'){ const gap = 12, w = (B.w - (U - 1)*gap)/U, hh = Math.min(B.h, 58, w*.42), y = B.y + (B.h - hh)/2, P = [];
    for(let u = 0; u < U; u++){ const x = B.x + u*(w + gap);
      if(net){ const F = barre({x, y, w, h:hh, n}); F.parts.forEach((p, i) => { prendre(p, u*n + i < k); if(u*n + i < k) P.push(p); }); g.append(F.g); }
      else { const F = barre({x, y, w, h:hh, n:1}), ff = Math.max(0, Math.min(1, f - u)); g.append(F.g); if(ff > 0) g.append(s('rect', {x:x + 1.5, y, width:Math.max(1, w*ff - 3), height:hh, rx:7, class:'plisse'})); } }
    R.num = () => P.forEach((p, i) => g.append(tx(p.cx, p.cy + 6, i + 1, 'etiq pnum on', Math.min(17, p.w*.6)))); }
  else if(sp.type === 'pizza'){ const r = Math.min(B.h/2, B.w/2) - 2, cx = B.x + B.w/2, cy = B.y + B.h/2;
    if(net){ const F = pizza({cx, cy, r, n}); F.parts.forEach((p, i) => prendre(p, i < k)); g.append(F.g); R.num = () => F.parts.slice(0, k).forEach((p, i) => g.append(tx(p.cx, p.cy + 6, i + 1, 'etiq pnum on', 16))); }
    else { const F = pizza({cx, cy, r, n:1}); g.append(F.g, s('path', {d:arc(cx, cy, r*.84, -Math.PI/2, -Math.PI/2 + 2*Math.PI*Math.min(1, f)), class:'plisse'})); } }
  else if(sp.type === 'droite'){ const L = pLigne(B, {n:n || 1, k:net ? k : 0, U, f:net ? null : f, petit:B.h < 90}); g.append(L.g); R.num = () => { L.nums = true; L.draw(); }; }
  else if(sp.type === 'carre'){ const c = Math.min(B.h, B.w) - 2, u = c/10, x = B.x + (B.w - c)/2, y = B.y + (B.h - c)/2, N = Math.round(f*100);
    for(let i = 0; i < 100; i++) g.append(s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'pc' + (i < N ? ' pris' : '')}));
    g.append(s('rect', {x, y, width:c, height:c, rx:2, class:'pcadre'})); }
  else if(sp.vu){ const cx = B.x + B.w/2;      // un calcul écrit, et en dessous le dessin de ce qu'il veut dire
    if(sp.lignes) sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, B.y + 6 + i*23, 17, B.w - 8))); else g.append(pExpr(sp.txt, cx, B.y + 14, 27, B.w - 8));
    g.append(pVu(sp.vu, {x:B.x + 14, y:B.y + (sp.lignes ? 44 : 42), w:B.w - 28, h:B.h - (sp.lignes ? 42 : 40)})); }
  else { const cx = B.x + B.w/2, cy = B.y + B.h/2, z = Math.min(46, B.h*.42);
    if(sp.lignes){ const m = sp.lignes.length, zl = Math.min(z, B.h/(m*1.45)); sp.lignes.forEach((l, i) => g.append(pExpr(l, cx, cy + (i - (m - 1)/2)*zl*1.4, zl, B.w - 8))); }
    else if(sp.txt) g.append(pExpr(sp.txt, cx, cy, z, B.w - 8));
    else g.append(tx(cx, cy - 7, sp.a, 'etiq fh', z*.8), s('line', {x1:cx - z*.55, y1:cy + 2, x2:cx + z*.55, y2:cy + 2, class:'pbarre'}), tx(cx, cy + z*.8 + 2, sp.b, 'etiq fb', z*.8)); }
  return R; }
/* les petits dessins sous un calcul écrit. V = une liste de {type:'barre', a, b, n, ajout (violet : ce qu'on ajoute), tot (étiquette au-dessus du tout), totK (au-dessus de l'orange), dans (écrit dans chaque part prise), sous}
   ou {type:'evo', pct, tot} : un prix (100 %) et sa hausse ou sa baisse. */
function pVu(V, B){ const g = s('g', {class:'pvu'}), m = V.length, gap = 12, haut = V.some(v => v.tot || v.totK) ? 17 : 0, bas = V.some(v => v.sous) ? 15 : 0,
    wi = Math.min(m === 1 ? 196 : 124, (B.w - gap*(m - 1))/m), x0 = B.x + (B.w - (wi*m + gap*(m - 1)))/2, y = B.y + haut, hh = Math.min(B.h - haut - bas, 44, wi*.42);
  const acc = (x1, x2, lab, cls) => g.append(s('path', {d:`M${x1},${y - 2} v-4 H${x2} v4`, class:'pacc'}), tx((x1 + x2)/2, y - 9, lab, 'etiq ' + (cls || ''), 13));
  V.forEach((v, i) => { const x = x0 + i*(wi + gap);
    if(v.type === 'evo'){ const n = Math.abs(v.pct) % 10 ? 4 : 10, k = Math.abs(v.pct)*n/100, N = v.pct > 0 ? n + k : n, F = barre({x, y, w:wi, h:hh, n:N});
      F.parts.forEach((p, j) => { prendre(p, v.pct > 0 || j < n - k); if(j >= n) p.classList.add("ajout"); }); g.append(F.g); acc(x + 2, x + wi*n/N - 2, v.tot);
      if(v.pct > 0) g.append(tx(x + wi*(n + k/2)/N, y - 9, '+ ' + v.pct + ' %', 'etiq fc', 12)); else g.append(tx(x + wi*(n - k/2)/n, y + hh + 13, '− ' + (-v.pct) + ' %', 'etiq doux', 12));
      return; }
    const n = v.n || v.b, k = v.a*n/v.b, F = barre({x, y, w:wi, h:hh, n}); F.parts.forEach((p, j) => { prendre(p, j < k); if(v.ajout && j < k) p.classList.add("ajout"); if(v.dans && j < k) F.g.append(tx(x + wi*(j + .5)/n, y + hh/2 + 5, v.dans, 'etiq pdans', Math.min(15, wi/n*.5))); }); g.append(F.g);
    if(v.tot) acc(x + 2, x + wi - 2, v.tot); if(v.totK) acc(x + 2, x + wi*k/n - 2, v.totK, 'fh');
    if(v.sous) g.append(tx(x + wi/2, y + hh + 13, v.sous, 'etiq doux', 12)); });
  return g; }
/* le nom d'un dessin, comme il est dessiné : coupé en 8 avec 4 parts orange, c'est 4/8 (pas 1/2) */
const pNom = sp => { if(sp.lignes) return sp.lignes.map(pTxt).join(' · '); if(sp.txt) return pTxt(sp.txt); const n = sp.n; return n && n !== sp.b && n <= 12 && sp.type !== 'ecrit' && sp.type !== 'carre' && Number.isInteger(sp.a*n/sp.b) ? frS(sp.a*n/sp.b, n) : frS(sp.a, sp.b); };

/* une droite graduée de 0 à U : n pas par unité, le curseur au pas k. Sert d'exemple (figée) ou de cible (on la règle). */
function pLigne(B, o){ const g = s('g', {class:'pligne'}), U = o.U || 1, mg = B.w < 200 ? 12 : 22, x0 = B.x + mg, x1 = B.x + B.w - mg, y = B.y + (o.petit ? B.h/2 - 4 : B.h/2), L = {g, n:o.n || 1, k:o.k || 0, U, x0, x1, y, nums:false, nom:''};
  L.x = k => x0 + (x1 - x0)*k/(L.n*U); const pl = o.pasLab || 1, zr = (o.zero || 0), lab = u => o.labs ? o.labs[u] : String((o.v0 || 0) + u*(o.uv || 1)).replace('-', '−');
  L.val = () => lab(L.k/L.n);
  L.draw = () => { g.textContent = ''; const N = L.n*U, fin = o.f != null ? x0 + (x1 - x0)*o.f/U : L.x(L.k), xz = L.x(zr*L.n); g.append(s('line', {x1:x0 - mg*.45, y1:y, x2:x1 + mg*.45, y2:y, class:'pl-axe'}));
    if(Math.abs(fin - xz) > .5) g.append(s('line', {x1:xz, y1:y, x2:fin, y2:y, class:'pl-pris'}));
    for(let i = 0; i <= N; i++){ const un = i % L.n === 0, gros = un && (i/L.n) % pl === 0, mi = !gros && (un || (L.n === 10 && i % 5 === 0)), hh = gros ? 13 : mi ? 10 : 7; g.append(s('line', {x1:L.x(i), y1:y - hh, x2:L.x(i), y2:y + hh, class:'pl-trait' + (gros ? ' gros' : '')})); }
    for(let u = 0; u <= U; u++) if(u % pl === 0) g.append(tx(L.x(u*L.n), y + (o.petit ? 30 : 34), lab(u), 'etiq' + (zr && u === zr ? ' fb' : ''), o.petit || U/pl > 8 ? 15 : 18));
    /* les pas numérotés partent du zéro : vers la droite, et vers la gauche quand la droite a des nombres négatifs */
    if(L.nums && N <= 20){ const z = zr*L.n; for(let i = 1; i <= N; i++) g.append(tx((L.x(i - 1) + L.x(i))/2, y - 15, i > z ? i - z : z - i + 1, 'etiq pnum' + ((i > z ? i <= L.k : i > L.k) ? ' on' : ''), N > 12 ? 10 : 13)); }
    if(o.actif || Math.abs(fin - xz) > .5 || o.f != null) g.append(s('circle', {cx:fin, cy:y, r:o.actif ? 12 : 7, class:'pl-curseur' + (o.actif ? ' actif' : '')}));
    if(L.nom) g.append(tx(Math.max(x0 + 6, Math.min(x1 - 6, fin)), y - (L.nums ? 32 : 22), L.nom, 'etiq fh', 17)); return L; };
  return L.draw(); }

/* le tableau-cible : ses rangs (3 : milliers … −3 : millièmes), et par combien on multiplie pour lire un entier */
const pRangs = c => c.rangs || [0, -1, -2].slice(0, c.cols || 2), pTabD = c => { const R = pRangs(c); return 10**Math.max(0, -R[R.length - 1]); };
/* la cible : le dessin que l'élève règle lui-même. Rend {g, n(), k(), pose(n, k), fige(), num(), nomme(t)} — k parts prises sur n. */
function pCible(S, c, B, deux){ const sv = S.svg; let libre = true;
  if(c.type === 'droite'){ const L = pLigne(B, {n:c.n || 1, k:(c.zero || 0)*(c.n || 1), U:c.U || 1, actif:true, petit:deux, labs:c.labs, v0:c.v0, uv:c.uv, pasLab:c.pasLab, zero:c.zero});
    /* une longue droite (0 à 20, 0 à 30) : le nombre sous le doigt s'écrit, et + et − finissent au pas près */
    const fin = !c.libre && (c.U || 1) >= 15 && (c.n || 1) === 1 && !c.v0 && !c.uv ? S.compteur({min:0, max:c.U, val:0, mot:c.unite || 'sur la droite', on:v => { L.k = v; L.draw(); }}) : null, lit = () => { if(c.lit || (c.U || 1) >= 8) L.nom = L.val() + (c.unite ? ' ' + c.unite : ''); };
    const C = {g:L.g, n:() => L.n, k:() => L.k, pose(n, k){ if(cpt) cpt.set(n); else L.n = n; if(fin) fin.set(k); L.k = k; lit(); L.draw(); }, fige(){ libre = false; if(cpt) cpt.bloque(true); if(fin) fin.bloque(true); L.g.classList.add('fige'); }, num(){ if(L.n*L.U <= 12){ L.nums = true; L.draw(); } }, nomme(t){ L.nom = t; L.draw(); }};
    const cpt = c.libre ? S.compteur({min:1, max:12, val:1, mot:'pas entre 0 et 1', on:n => { L.n = n; L.k = Math.min(L.k, n*L.U); L.draw(); }}) : null;
    /* on ne règle la droite qu'en touchant près d'elle (pas en touchant l'exemple) */
    C.prends = () => { sv.classList.add('drag'); let bas = false; const va = e => { const q = ptSvg(sv, e), k = Math.max(0, Math.min(L.n*L.U, Math.round((q.x - L.x0)/(L.x1 - L.x0)*L.n*L.U))); if(k !== L.k){ if(fin) fin.set(k); L.k = k; lit(); L.draw(); } };
      sv.onpointerdown = e => { if(!libre || Math.abs(ptSvg(sv, e).y - L.y) > (deux ? 30 : 48)) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} va(e); };
      sv.onpointermove = e => { if(bas && libre) va(e); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; }; return C; }
  if(c.type === 'barre' || c.type === 'pizza'){ const piz = c.type === 'pizza', hh = Math.min(B.h - 10, 64);
    const F = piz ? pizza({cx:B.x + B.w/2, cy:B.y + B.h/2, r:Math.min(B.h/2 - 3, 62), n:c.n || 1}) : barre({x:B.x + 10, y:B.y + (B.h - hh)/2, w:B.w - 20, h:hh, n:c.n || 1}), g = s('g', {class:'pcib'}, F.g); let N = [];
    F.touche = p => { if(libre) prendre(p, !p.classList.contains('pris')); };
    const k = () => F.parts.filter(p => p.classList.contains('pris')).length, colorie = q => F.parts.forEach((p, i) => prendre(p, i < q));
    const cpt = c.libre ? S.compteur({min:1, max:12, val:1, mot:'parts', on:n => { const q = Math.min(k(), n); F.coupe(n); colorie(q); }}) : null;
    return {g, n:() => F.n, k, pose(n, q){ if(cpt) cpt.set(n); else F.coupe(n); colorie(q); }, fige(){ libre = false; if(cpt) cpt.bloque(true); }, prends(){ sv.classList.add('touche'); },
      num(){ N.forEach(t => t.remove()); N = F.parts.map((p, i) => tx(p.cx, p.cy + 6, i + 1, 'etiq pnum' + (p.classList.contains('pris') ? ' on' : ''), Math.min(16, (p.w || 30)*.6))); N.forEach(t => { t.style.pointerEvents = 'none'; g.append(t); }); }, nomme(){}}; }
  if(c.type === 'tableau'){ const RG = pRangs(c), cols = RG.length, V = Array(cols).fill(0), W = cols > 3 ? 60 : 68, gap = cols > 3 ? 8 : 10, iv = RG.indexOf(0), vir = iv >= 0 && iv < cols - 1 ? 14 : 0, tot = cols*W + (cols - 1)*gap + vir, x0 = B.x + (B.w - tot)/2, g = s('g', {class:'ptab'});
    const NOMS = {3:'milliers', 2:'centaines', 1:'dizaines', 0:'unités', '-1':'dixièmes', '-2':'centièmes', '-3':'millièmes'}, CL = {'-1':' fh', '-2':' fc', '-3':' fm'}, noms = RG.map(r => NOMS[r]), cl = RG.map(r => CL[r] || ''), X = i => x0 + i*(W + gap) + (vir && i > iv ? vir : 0), y0 = B.y + 14, T = [];
    const bout = (x, y, t, f, nom) => { const b = s('g', {class:'pbt', role:'button', 'aria-label':nom}, s('rect', {x, y, width:W, height:32, rx:9}), tx(x + W/2, y + 23, t, 'etiq', 23)); b.addEventListener('click', () => { if(libre) f(); }); return b; };
    const maj = () => T.forEach((t, i) => { t.textContent = V[i]; });
    for(let i = 0; i < cols; i++){ const cel = s('g', {class:'pcel'}, s('rect', {x:X(i), y:y0 + 35, width:W, height:44, rx:8}));
      const t = tx(X(i) + W/2, y0 + 68, 0, 'etiq' + cl[i], 31); T.push(t); cel.append(t); cel.addEventListener('click', () => { if(libre){ V[i] = (V[i] + 1) % 10; maj(); } });
      g.append(tx(X(i) + W/2, y0 - 4, noms[i], 'etiq ptete' + cl[i], 12.5), bout(X(i), y0, '+', () => { V[i] = (V[i] + 1) % 10; maj(); }, 'Un de plus : ' + noms[i]), cel, bout(X(i), y0 + 82, '−', () => { V[i] = (V[i] + 9) % 10; maj(); }, 'Un de moins : ' + noms[i])); }
    if(vir) g.append(tx(X(iv) + W + (gap + vir)/2, y0 + 74, ',', 'etiq', 36));
    const D = pTabD(c); return {g, n:() => D, k:() => V.reduce((a, v) => a*10 + v, 0), pose(n, k){ const t = String(Math.round(k*D/n)).padStart(cols, '0').slice(-cols); for(let i = 0; i < cols; i++) V[i] = +t[i]; maj(); },
      fige(){ libre = false; g.classList.add('fige'); }, prends(){ sv.classList.add('touche'); }, num(){}, nomme(){}}; }
  /* le carré de 100 : on glisse le doigt (les carreaux se remplissent colonne par colonne), ou + et − pour finir au carreau près */
  const c0 = Math.min(B.h - 2, 128), u = c0/10, x = B.x + (B.w - c0)/2, y = B.y + (B.h - c0)/2, g = s('g', {class:'pcar'}), R = []; let N = 0;
  for(let i = 0; i < 100; i++){ const r = s('rect', {x:x + Math.floor(i/10)*u, y:y + (i % 10)*u, width:u, height:u, class:'pc'}); R.push(r); g.append(r); }
  g.append(s('rect', {x, y, width:c0, height:c0, rx:2, class:'pcadre'}));
  const maj = () => R.forEach((r, i) => r.classList.toggle('pris', i < N));
  const cpt = S.compteur({min:0, max:100, val:0, mot:'carreaux', on:v => { N = v; maj(); }});
  const ou = e => { const q = ptSvg(sv, e), col = Math.floor((q.x - x)/u), row = Math.floor((q.y - y)/u); return col < 0 || col > 9 || row < -1 || row > 10 ? -1 : col*10 + Math.max(0, Math.min(9, row)); };
  return {g, n:() => 100, k:() => N, pose(n, k){ cpt.set(Math.round(k*100/n)); }, fige(){ libre = false; cpt.bloque(true); }, num(){}, nomme(){},
    prends(){ sv.classList.add('drag'); let bas = false; sv.onpointerdown = e => { if(!libre) return; const i = ou(e); if(i < 0) return; bas = true; try { sv.setPointerCapture(e.pointerId); } catch(_){} cpt.set(i + 1 === N ? i : i + 1); };
      sv.onpointermove = e => { if(!bas || !libre) return; const i = ou(e); if(i >= 0) cpt.set(i + 1); }; sv.onpointerup = sv.onpointercancel = () => { bas = false; }; }}; }

/* les aides : la 1re ne donne pas la réponse ; la 2e numérote et dit quoi faire */
function pAide(p, C, sol, niv){ const a = p.ex.a, b = p.ex.b, t = p.cible.type, n = C.n(), k = C.k();
  if(niv === 1){
    if(t !== 'tableau' && t !== 'carre' && k === 0 && p.ex.type !== 'ecrit') return 'Rien n’est pris. Regarde l’orange de l’exemple.';
    if(t === 'droite' && n === sol.n && Math.abs(k - sol.k) === 1 && sol.k > 1 && !p.cible.labs && !p.cible.zero && (p.cible.U || 1) < 8) return 'Presque. Compte les pas, pas les traits : de 0 au premier trait, ça fait 1 pas.';
    if(p.cible.libre && n === a && k === b && a !== b && !p.ex.txt && !p.ex.lignes) return 'Tu as inversé. Le bas dit en combien on coupe. Le haut dit combien on prend.';
    if(t === 'tableau' && (k === sol.k*10 || k*10 === sol.k)) return 'Presque. Regarde dans quelle colonne tu as mis le chiffre.';
    return p.aide1 || (p.cible.libre ? 'Pas encore. Dans l’exemple, compte : combien de parts en tout ? Combien en orange ?' : 'Pas encore. Regarde l’exemple : quelle place prend l’orange ?'); }
  return p.aide2 || (t === 'droite' ? (p.cible.libre ? `Coupe le chemin de 0 à 1 en ${sol.n}. Puis avance de ${sol.k} pas depuis 0.` : `Avance de ${sol.k} pas depuis 0.`)
    : t === 'barre' || t === 'pizza' ? (p.cible.libre ? `Coupe en ${sol.n}. Prends ${plu(sol.k, 'part')}.` : `Prends ${plu(sol.k, 'part')}.`) : 'Compte dans l’exemple, puis règle ton dessin.'); }

/* un tour de « Refais-le ici ». Rend le nombre d'erreurs (essais faux + phrases fausses). */
async function pontTour(S, T, t){ S.vide(); lie.moi = true; lie.sale(); S.vif(t ? 'Refais-le ici · encore un, pour être sûr' : 'Refais-le ici'); const sv = S.svg; sv.classList.add('stable'); let fautes = 0;
  const P = T.paires || [T], deux = P.length > 1;
  sv.append(tx(12, 15, T.tag || (deux ? 'Les exemples' : 'L’exemple'), 'ptag', 13), s('line', {x1:8, y1:139, x2:332, y2:139, class:'psep'}), tx(12, 158, 'À toi', 'ptag toi', 13));
  const bEx = p => p.ex.type === 'pizza' ? {x:110, y:14, w:120, h:118} : p.ex.type === 'carre' ? {x:114, y:20, w:112, h:112} : p.ex.type === 'ecrit' ? {x:24, y:24, w:292, h:104} : {x:36, y:24, w:268, h:104};
  const EX = P.map((p, i) => pDessin(p.ex, deux ? {x:66, y:22 + i*56, w:208, h:50} : bEx(p))); EX.forEach((E, i) => { sv.append(E.g); if(deux) sv.append(tx(36, 54 + i*56, i + 1, 'etiq prang', 19)); });
  if(!deux && P[0].ex.lab) sv.append(tx(286, 82, P[0].ex.lab, 'etiq fh', 22));
  const CI = [];
  for(let i = 0; i < P.length; i++){ const p = P[i], B = deux ? {x:36, y:162 + i*68, w:284, h:64} : {x:20, y:164, w:300, h:128};
    if(deux) sv.append(tx(22, 162 + i*68 + 34, i + 1, 'etiq prang', 19));
    EX.forEach((E, j) => E.g.classList.toggle('pattend', deux && j !== i));
    $('outils').textContent = ''; $('outils').hidden = false; const C = pCible(S, p.cible, B, deux); CI.push(C); sv.append(C.g); sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; sv.classList.remove('touche', 'drag'); C.prends();
    const a = p.ex.a, b = p.ex.b, sn = p.sol ? p.sol.n : p.cible.type === 'tableau' ? pTabD(p.cible) : p.cible.type === 'carre' ? 100 : p.cible.n || b, sol = {n:sn, k:p.sol && p.sol.k != null ? p.sol.k : a*sn/b};
    const ok = () => C.k()*sol.n === sol.k*C.n() && (C.k() > 0 || sol.k === 0);
    S.cible = sol; S.at = {pont:true, n:C.n, k:C.k, ok, gagne(){ C.pose(sol.n, sol.k); }, rate(){ C.pose(sol.n, sol.k > 1 ? sol.k - 1 : sol.k + 1); }, fige:C.fige};
    S.ask(p.dis || 'Refais la même quantité ici.'); let e = 0;
    for(;;){ await S.bouton('Valider'); if(ok() && !(p.exact && C.n() !== sol.n)) break;
      if(ok()){ S.ask(p.exactMot || `Même quantité ! Mais coupe comme l’exemple : en ${sol.n}.`); continue; }
      e++; fautes++;
      if(e === 1) S.ask(pAide(p, C, sol, 1)); else if(e === 2){ EX[i].num(); S.ask(pAide(p, C, sol, 2)); C.num(); }
      else { C.pose(sol.n, sol.k); C.num(); S.ask('Regarde : c’est là. Compare avec l’exemple.'); await S.bouton('J’ai vu'); break; } }
    C.fige(); C.nomme(p.nom || (typeof p.ex.txt === 'string' && C.n() === sol.n ? p.ex.txt : pNom({a:C.k(), b:C.n()}))); S.at = null; S.cible = null;
    if(C.n() !== sol.n && !p.nom && p.cible.type !== 'tableau' && p.cible.type !== 'carre'){ S.ask(`${fr(C.k(), C.n())} : la même quantité que ${fr(a, b)}. Ça marche aussi.`); await S.suite(); } }
  $('outils').textContent = ''; sv.onpointerdown = sv.onpointermove = sv.onpointerup = sv.onpointercancel = null; sv.classList.remove('touche', 'drag'); EX.forEach(E => E.g.classList.remove('pattend'));
  /* tablette au-dessus, droite en dessous : un trait descend du bord de l'orange jusqu'au point. « Le même endroit » se voit. */
  if(T.trait && !deux) try { const pr = [...EX[0].g.querySelectorAll('.pris')], pt = CI[0].g.querySelector('circle');
    if(pr.length && pt){ const bb = pr[pr.length - 1].getBBox(), cx = +pt.getAttribute('cx'), cy = +pt.getAttribute('cy');
      if(Math.abs(bb.x + bb.width - cx) < 9) sv.insertBefore(s('g', {class:'pmeme'}, s('line', {x1:cx, y1:bb.y - 6, x2:cx, y2:cy - 36}), tx(cx + 7, 127, T.trait, 'ptag', 13)), sv.firstChild); } } catch(e){}
  /* deux phrases à finir : dire le lien avec ses mots à soi (ici : choisir la bonne fin) */
  for(const ph of T.phrases || []){ const O = ph.opts.map((o, i) => ({h:o, v:'o' + i})); S.ask(ph.q + ' …');
    const r = await S.choix(shuffle(O), 'o0'), plein = `${ph.q} <b class="pfin">${ph.opts[0]}</b>.`;
    /* jamais de texte qui part tout seul : la phrase finie reste jusqu'au toucher */
    if(S.juste){ S.ask(plein); await S.suite(); }
    else { fautes++; S.ask(plein); const pq = typeof ph.non === 'string' ? ph.non : (ph.non && ph.non[+r.slice(1)]) || ''; if(pq){ S.note(pq, true); await S.suite(); $('note').textContent = ''; $('note').className = ''; } else await S.suite(); }
    $('ans').textContent = ''; $('ans').className = ''; }
  S.ask(pColle(T.fin || 'Même quantité, deux dessins.')); await S.suite(); return fautes; }
/* une fraction ne quitte jamais sa virgule ou son point : pas de retour à la ligne entre les deux */
/* la fraction reste collée à SA ponctuation. Avant, avec deux fractions dans la phrase, toute la phrase devenait insécable et sortait de l'écran. */
function pColle(t){ return String(t).replace(/(<span class="fr"[^>]*><span class="n">[^<]*<\/span><span class="d">[^<]*<\/span><\/span>)([,.;:!?])/g, '<span class="colle">$1$2</span>'); }

/* la page « Refais-le ici » : un exemple. S'il y a eu une erreur, un deuxième avec d'autres nombres. */
function pont(tours){ const f = async S => { for(let t = 0; t < tours.length; t++){ const e = await pontTour(S, tours[t], t); if(!e) break; } }; f.id = 'pont'; f.pont = tours; return f; }

/* ───────── Coup d'œil ───────── */
/* Les 10 paires : 5 pareilles, 5 pas pareilles, mélangées. Deux dessins de types différents.
   Les pièges sont voulus : même nombre de parts orange mais pas la même quantité ; pas le même nombre de parts mais la même quantité. */
function oeilPaires(o){ const hasard = L => L[Math.floor(Math.random()*L.length)], val = v => v[0]/v[1], P = [];
  if(o.paires){ /* un calcul ne revient pas dans une série (sinon : « je l'ai déjà vu juste, donc là c'est faux »). S'il n'y a pas assez de calculs, 2 fois au plus. */
    let vu = {}; const tire = (L, cap) => { const R = []; for(const q of shuffle(L)){ const c = JSON.stringify(q.g); if((vu[c] || 0) >= cap) continue; vu[c] = (vu[c] || 0) + 1; R.push(q); if(R.length === 5) break; } return R; };
    const LO = o.paires.filter(q => q.pareil), LN = o.paires.filter(q => !q.pareil); let oui = tire(LO, 1), non = tire(LN, 1);
    if(oui.length < 5 || non.length < 5){ vu = {}; oui = tire(LO, 2); non = tire(LN, 2); }
    return shuffle(oui.concat(non)).map(q => ({g:q.g, d:q.d, pareil:!!q.pareil, nom:q.nom})); }
  const dessin = (v, sauf, eq, net) => { let ty = o.types.filter(t => t !== sauf && (t !== 'carre' || 100 % v[1] === 0) && (t !== 'pizza' || v[1] <= 12)); if(!ty.length) ty = ['barre'];
    const type = hasard(ty), sp = {type, a:v[0], b:v[1]};
    if(type === 'ecrit'){ const m = hasard(o.ecrit || ['f']); if(m === 'd' && 1000 % v[1] === 0) sp.txt = decT(v[0], v[1]); else if(m === 'p' && 100 % v[1] === 0) sp.txt = (v[0]*100/v[1]) + ' %'; return sp; }
    if(type === 'carre') return sp;
    const r = Math.random(); if(eq && o.equiv && v[1]*2 <= 12 && r < .5) sp.n = v[1]*2; else if(o.lisse && !net && r > .75) sp.n = 0; else sp.n = v[1] <= 12 ? v[1] : type === 'droite' && v[1] === 100 ? 10 : 0;
    if(sp.n && !Number.isInteger(v[0]*sp.n/v[1]) && type !== 'droite') sp.n = 0; return sp; };
  const paire = (v1, v2, pareil, net) => { const g = dessin(v1, null, false, net), d = dessin(v2, g.type === 'ecrit' ? 'ecrit' : g.type, pareil, net); return Math.random() < .5 ? {g, d, pareil} : {g:d, d:g, pareil}; };
  const pg = shuffle(o.pieges || []), vus = new Set(); let np = 0, nd = 0;
  pg.slice(0, 3).forEach(q => { if(q.pareil ? np < 2 : nd < 2){ P.push({g:q.g, d:q.d, pareil:!!q.pareil}); q.pareil ? np++ : nd++; } });
  for(let garde = 0; np < 5 && garde < 200; garde++){ const v = hasard(o.pool), c = v.join(); if(vus.has(c)) continue; vus.add(c); P.push(paire(v, v, true)); np++; }
  /* les « pas pareil » : d'abord 2 paires avec le même haut (autant de parts orange, mais pas la même quantité), puis 2 avec le même bas (même découpe). Sinon on gagne en comptant un seul des deux nombres. */
  const pas = (test, combien, net) => { for(let garde = 0, k = 0; k < combien && nd < 5 && garde < 300; garde++){ const v1 = hasard(o.pool), v2 = hasard(o.pool), d = Math.abs(val(v1) - val(v2)), c = [v1.join(), v2.join()].sort().join('|');
      if(d < (o.min || .1) || d > (o.max || .35) || vus.has(c) || !test(v1, v2)) continue; vus.add(c); P.push(paire(v1, v2, false, net)); nd++; k++; } };
  pas((a, b) => a[0] === b[0], 2, true); pas((a, b) => a[1] === b[1], 2, true); pas(() => true, 5);
  return shuffle(P); }

function oeil(o){ const f = async S => { const C = CH[ici.ci], neuf = () => { S.vide(); lie.moi = true; lie.sale(); };
    neuf(); S.vif('Coup d’œil'); S.svg.append(tx(170, 120, 'Coup d’œil', 'etiq', 40), tx(170, 160, o.paires ? '10 paires' : '10 paires de dessins', 'etiq doux', 19), tx(170, 186, 'pas de chrono', 'etiq doux', 16));
    S.ask(o.intro || 'Deux dessins. La même quantité, ou pas ? Réponds d’un coup d’œil.'); await S.suite('C’est parti');
    const P = oeilPaires(o), rate = []; let pts = 0; const G = {x:14, y:64, w:148, h:150}, D = {x:178, y:64, w:148, h:150};
    const boite = (sp, B) => sp.type === 'barre' || sp.type === 'droite' ? {x:B.x + 4, y:B.y + 40, w:B.w - 8, h:70} : sp.type === 'ecrit' ? {x:B.x, y:B.y + 20, w:B.w, h:110} : {x:B.x + 14, y:B.y + 15, w:B.w - 28, h:120};
    for(let i = 0; i < P.length; i++){ const p = P[i]; neuf(); S.q = i; S.vif(`Coup d’œil · ${i + 1} sur ${P.length}`); const sv = S.svg; sv.classList.add('stable');
      [[p.g, G], [p.d, D]].forEach(([sp, B]) => sv.append(s('rect', {x:B.x, y:B.y, width:B.w, height:B.h, rx:14, class:'ocarte'}), pDessin(sp, boite(sp, B)).g));
      S.ask(o.q || 'La même quantité ?', i > 0); const bon = p.pareil ? 'p' : 'n', r = await S.choix([{h:o.oui || 'Pareil', v:'p'}, {h:o.non || 'Pas pareil', v:'n'}], bon);
      if(r === bon) pts++; else rate.push(p);
      sv.append(tx(170, 44, r === bon ? (o.oui ? 'Juste' : 'Oui') : (o.oui ? 'Raté' : 'Non'), 'etiq overd ' + (r === bon ? 'ok' : 'ko'), 30)); await S.wait(r === bon ? 650 : 1000); }
    neuf(); S.q = 'fin'; S.pts = pts; S.vif('Coup d’œil'); const sv = S.svg; sv.classList.add('stable'); sv.append(tx(170, 54, pts + ' sur ' + P.length, 'etiq', 44));
    /* les paires ratées reviennent, avec leur nom : là, on prend le temps de regarder */
    const M = rate.slice(0, 3); M.forEach((p, i) => { const y = 78 + i*72, mini = (sp, x) => { const g = s('g', {transform:`translate(${x} ${y}) scale(.5)`}); g.append(pDessin(sp, sp.type === 'barre' || sp.type === 'droite' ? {x:0, y:30, w:180, h:70} : {x:30, y:5, w:120, h:120}).g); return g; };
      const nom = p.nom || pNom(p.g) + (p.pareil ? ' = ' : ' ≠ ') + pNom(p.d), mots = p.g.type === 'ecrit' && p.d.type === 'ecrit', place = mots ? 316 : 110;
      if(!mots) sv.append(mini(p.g, 22), mini(p.d, 228)); sv.append(tx(170, y + 30, nom, 'etiq', Math.min(mots ? 23 : 19, place/(nom.length*.56))), tx(170, y + 50, (p.pareil ? o.oui || 'pareil' : o.non || 'pas pareil').toLowerCase(), 'etiq doux', 14)); });
    if(!M.length) sv.append(tx(170, 130, 'Aucune paire ratée.', 'etiq doux', 19));
    if(!save.oeil || typeof save.oeil !== 'object') save.oeil = {}; const avant = save.oeil[C.id] || 0; if(pts > avant){ save.oeil[C.id] = pts; garde(); }
    S.ask(pts >= 9 ? 'Coup d’œil réussi.' : rate.length > 3 ? 'Regarde 3 des paires ratées.' : rate.length > 1 ? 'Regarde les paires ratées.' : 'Regarde la paire ratée.');
    if(pts < 9) S.note(`Réussi à partir de 9. « Recommencer » tire 10 autres paires. Rien n’est bloqué.${avant ? ' Ton meilleur score : ' + Math.max(avant, pts) + '.' : ''}`, true);
    await S.suite(); }; f.id = 'oeil'; f.oeil = o; return f; }

/* ───────── ce que chaque chapitre reçoit ───────── */
{ const F = fr, PONTS = {
  part:[pont([
    {ex:{type:'pizza', a:1, b:4}, cible:{type:'barre', libre:true}, exact:true, dis:'Refais la même part dans la tablette.',
      phrases:[{q:'La pizza est coupée en 4. Alors la tablette aussi, en', opts:['4 parts égales', '1 part', '4 tablettes'], non:'Même nombre de parts égales : 4. Sinon, ce n’est plus un quart.'},
        {q:'1 part sur 4, ça s’écrit', opts:[F(1, 4), F(4, 1), '1,4'], non:'En bas : en combien on coupe (4). En haut : combien on prend (1).'}], fin:`Pizza ou tablette : c’est ${F(1, 4)}.`},
    {ex:{type:'barre', a:1, b:6}, cible:{type:'pizza', libre:true}, exact:true, dis:'Refais la même part dans la pizza.',
      phrases:[{q:'La tablette est coupée en 6. Alors la pizza aussi, en', opts:['6 parts égales', '1 part', '6 pizzas'], non:'Même nombre de parts égales : 6. Sinon, ce n’est plus un sixième.'},
        {q:'1 part sur 6, ça s’écrit', opts:[F(1, 6), F(6, 1), '1,6'], non:'En bas : en combien on coupe (6). En haut : combien on prend (1).'}], fin:`Tablette ou pizza : c’est ${F(1, 6)}.`}]),
    oeil({pool:[[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 8], [1, 10]], types:['barre', 'pizza'], lisse:true, min:.09})],
  parts:[pont([
    {ex:{type:'barre', a:3, b:5}, cible:{type:'droite', libre:true}, exact:true, dis:'Place la même quantité sur la droite.',
      phrases:[{q:'Les 3 parts orange, sur la droite, ce sont', opts:['3 pas depuis 0', '5 pas depuis 0', '3 pas depuis 1'], non:{1:'5, ce sont toutes les parts : ça mène à 1. L’orange, c’est 3 parts : 3 pas.', 2:'On part toujours de 0. 3 parts : 3 pas depuis 0.'}},
        {q:'La tablette entière, sur la droite, c’est', opts:['de 0 à 1', 'de 0 à 5', 'de 0 à 3'], non:'La tablette entière, c’est 1. Elle va de 0 à 1. Les 5 parts sont dedans.'}], fin:`Tablette ou droite : c’est ${F(3, 5)}.`},
    {ex:{type:'barre', a:5, b:4}, cible:{type:'droite', libre:true, U:2}, exact:true, dis:'Plus qu’une tablette ! Place la quantité sur la droite.', aide1:'Pas encore. Une tablette entière : combien de parts ? Et il y a combien de parts orange en tout ?',
      phrases:[{q:'5 parts, quand la tablette en a 4, ça mène', opts:['après 1', 'avant 1', 'pile sur 1'], non:'4 parts font 1 tablette entière. La 5e part dépasse : on est après 1.'},
        {q:'Sur la droite, de 0 à 1, il y a', opts:['4 pas', '5 pas', '1 pas'], non:'La tablette est coupée en 4. Donc de 0 à 1 : 4 pas.'}], fin:`${F(5, 4)} : 1 tablette entière, et encore ${F(1, 4)}.`}]),
    oeil({pool:[[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10], [1, 4]], types:['barre', 'pizza', 'droite'], lisse:true})],
  egal:[pont([
    {ex:{type:'barre', a:1, b:2}, cible:{type:'droite', n:10}, dis:'La droite est coupée en 10. Place la même quantité.', aide1:'Pas encore. La moitié de la tablette est orange. Où est la moitié du chemin de 0 à 1 ?',
      trait:'la moitié',
      phrases:[{q:`${F(5, 10)} sur la droite, c’est`, opts:['pile la moitié du chemin', 'plus que la moitié', 'moins que la moitié'], non:'De 0 à 1, il y a 10 pas. Tu en as fait 5 : la moitié du chemin. Regarde le trait : la tablette s’arrête au même endroit.'},
        {q:'Dans 1 demi, il y a', opts:['5 dixièmes', '2 dixièmes', '10 dixièmes'], non:'Coupe chaque demi en 5 : ça fait 10 bouts en tout. Un demi en contient 5.'}], fin:`${F(1, 2)} = ${F(5, 10)}. Deux noms, un seul endroit.`},
    {ex:{type:'pizza', a:3, b:4}, cible:{type:'barre', n:8}, dis:'La tablette est coupée en 8. Prends la même quantité.', aide1:'Pas encore. Dans la pizza : 3 parts sur 4. Dans la tablette, les parts sont 2 fois plus petites.',
      phrases:[{q:'Dans 1 quart, il y a', opts:['2 huitièmes', '4 huitièmes', '1 huitième'], non:'Coupe un quart en 2 : tu obtiens 2 huitièmes.'},
        {q:`${F(3, 4)}, en huitièmes, ça fait`, opts:[F(6, 8), F(3, 8), F(4, 8)], non:'3 quarts, avec 2 huitièmes dans chacun : 3 × 2 = 6 huitièmes.'}], fin:`${F(3, 4)} = ${F(6, 8)}. Des parts 2 fois plus petites : il en faut 2 fois plus.`}]),
    oeil({pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true,
      pieges:[{g:{type:'barre', a:1, b:2, n:2}, d:{type:'pizza', a:1, b:2, n:8}, pareil:true}, {g:{type:'barre', a:2, b:3, n:3}, d:{type:'barre', a:2, b:6, n:6}}, {g:{type:'pizza', a:3, b:4, n:4}, d:{type:'pizza', a:3, b:8, n:8}}]})],
  comparer:[pont([
    {paires:[{ex:{type:'barre', a:2, b:3}, cible:{type:'droite', n:3}, dis:'Place la tablette 1 sur la droite 1.'}, {ex:{type:'barre', a:3, b:4}, cible:{type:'droite', n:4}, dis:'Place la tablette 2 sur la droite 2.'}],
      phrases:[{q:'Sur une droite, le plus grand est', opts:['le plus à droite', 'le plus à gauche', 'celui du haut'], non:'On avance depuis 0. Celui qui va le plus loin est le plus grand : le plus à droite.'},
        {q:'Le plus grand des deux, c’est', opts:[F(3, 4), F(2, 3), 'pareil'], non:`Regarde les deux points : ${F(3, 4)} est plus à droite que ${F(2, 3)}.`}], fin:`${F(3, 4)} est plus grand que ${F(2, 3)} : il va plus loin.`},
    {paires:[{ex:{type:'barre', a:1, b:2}, cible:{type:'droite', n:2}, dis:'Place la tablette 1 sur la droite 1.'}, {ex:{type:'barre', a:3, b:8}, cible:{type:'droite', n:8}, dis:'Place la tablette 2 sur la droite 2.'}],
      phrases:[{q:`${F(3, 8)}, par rapport à la moitié, c’est`, opts:['un peu moins', 'un peu plus', 'pareil'], non:'La moitié de 8, c’est 4. 3 huitièmes : un de moins que la moitié.'},
        {q:'Le plus grand des deux, c’est', opts:[F(1, 2), F(3, 8), 'pareil'], non:`Regarde les deux points : ${F(1, 2)} est plus à droite que ${F(3, 8)}.`}], fin:`${F(1, 2)} est plus grand que ${F(3, 8)}. Repère : la moitié.`}]),
    oeil({pool:[[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [5, 6]], types:['barre', 'pizza', 'droite'], lisse:true, equiv:true, min:.08, max:.3,
      pieges:[{g:{type:'barre', a:3, b:4, n:4}, d:{type:'barre', a:3, b:5, n:5}}, {g:{type:'pizza', a:2, b:4, n:4}, d:{type:'droite', a:1, b:2, n:2}, pareil:true}]})],
  virgule:[pont([
    {ex:{type:'barre', a:3, b:10}, cible:{type:'tableau', cols:2}, dis:'Écris cette quantité dans le tableau.', aide1:'Pas encore. La tablette est coupée en 10 : ce sont des dixièmes. Combien sont orange ?', aide2:'3 dixièmes : mets 3 dans la colonne des dixièmes. Et 0 unité.',
      phrases:[{q:'Le chiffre juste après la virgule compte', opts:['les dixièmes', 'les unités', 'les dizaines'], non:'Avant la virgule : les unités entières. Juste après : les dixièmes.'},
        {q:'0,3, c’est', opts:['3 parts sur 10', '3 parts sur 3', '3 unités'], non:'0 unité, 3 dixièmes : 3 parts quand on coupe en 10.'}], fin:`${F(3, 10)} = 0,3. Zéro unité, trois dixièmes.`},
    {ex:{type:'ecrit', txt:'1,7', a:17, b:10}, cible:{type:'droite', n:10, U:2}, dis:'Place 1,7 sur la droite.', aide1:'Pas encore. 1,7 : 1 unité, puis 7 dixièmes. Va d’abord à 1.', aide2:'Va à 1. Puis avance encore de 7 petits pas.',
      phrases:[{q:'1,7 se trouve', opts:['entre 1 et 2', 'entre 0 et 1', 'entre 7 et 8'], non:'Avant la virgule : 1. Donc on a dépassé 1, mais pas atteint 2.'},
        {q:'Le 7 de 1,7, ce sont', opts:['7 dixièmes', '7 unités', '7 centièmes'], non:'Juste après la virgule : les dixièmes. 7 petits pas après 1.'}], fin:'1,7 : 1 unité et 7 dixièmes.'}]),
    oeil({pool:[[1, 10], [2, 10], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10]], types:['barre', 'droite', 'carre', 'ecrit'], ecrit:['d', 'f'], min:.2, max:.5,
      pieges:[{g:{type:'ecrit', a:5, b:10, txt:'0,5'}, d:{type:'pizza', a:1, b:2, n:2}, pareil:true}, {g:{type:'ecrit', a:1, b:10, txt:'0,1'}, d:{type:'barre', a:1, b:2, n:2}}]})],
  centimes:[pont([
    {ex:{type:'carre', a:35, b:100}, cible:{type:'tableau', cols:3}, dis:'Écris cette quantité dans le tableau.', aide1:'Pas encore. Compte les colonnes pleines. Puis les petits carreaux en plus.', aide2:'3 colonnes pleines : 3 dixièmes. 5 carreaux en plus : 5 centièmes.',
      phrases:[{q:'3 colonnes pleines, ce sont', opts:['3 dixièmes', '3 centièmes', '3 unités'], non:'Le carré a 10 colonnes. Une colonne : un dixième.'},
        {q:'Les 5 petits carreaux en plus, ce sont', opts:['5 centièmes', '5 dixièmes', '5 unités'], non:'Le carré a 100 petits carreaux. Un carreau : un centième.'}], fin:`${F(35, 100)} = 0,35. Comme 35 centimes.`},
    {ex:{type:'ecrit', txt:'0,08', a:8, b:100}, cible:{type:'carre'}, dis:'Colorie 0,08 dans le carré. Glisse ton doigt, ou touche + et −.', aide1:'Pas encore. Où est le 8 : juste après la virgule, ou un cran plus loin ?', aide2:'0 dixième, 8 centièmes : colorie 8 petits carreaux.',
      phrases:[{q:'0,08, c’est', opts:['8 petits carreaux', '8 colonnes', '80 petits carreaux'], non:'Le 8 est à la 2e place après la virgule : des centièmes. 8 petits carreaux.'},
        {q:'Le plus grand des deux, c’est', opts:['0,8', '0,08', 'pareil'], non:'0,8 : 8 colonnes. 0,08 : 8 petits carreaux. 0,8 est 10 fois plus grand.'}], fin:'0,08 : 8 centièmes. Comme 8 centimes.'}]),
    oeil({pool:[[5, 100], [20, 100], [25, 100], [30, 100], [35, 100], [45, 100], [50, 100], [60, 100], [75, 100], [80, 100], [95, 100]], types:['carre', 'droite', 'barre', 'ecrit'], ecrit:['d'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:5, b:10, txt:'0,5'}, d:{type:'carre', a:5, b:100}}, {g:{type:'ecrit', a:50, b:100, txt:'0,50'}, d:{type:'ecrit', a:5, b:10, txt:'0,5'}, pareil:true}, {g:{type:'ecrit', a:3, b:10, txt:'0,3'}, d:{type:'carre', a:30, b:100}, pareil:true}]})],
  division:[pont([
    {ex:{type:'barre', a:3, b:4}, cible:{type:'carre'}, dis:'Colorie la même quantité dans le carré de 100. Glisse ton doigt, ou touche + et −.', aide1:'Pas encore. Coupe le carré en 4 dans ta tête. Un quart de 100 : combien de carreaux ?', aide2:'Un quart de 100 : 25 carreaux. Il en faut 3 : colorie 75 carreaux.',
      phrases:[{q:`${F(3, 4)}, en centièmes, ça fait`, opts:[F(75, 100), F(34, 100), F(3, 100)], non:'Un quart : 25 centièmes. Trois quarts : 3 × 25 = 75 centièmes.'},
        {q:'Avec une virgule, ça s’écrit', opts:['0,75', '3,4', '0,34'], non:'75 centièmes : 0,75. La virgule ne sépare pas le haut et le bas.'}], fin:`${F(3, 4)} = 3 ÷ 4 = 0,75.`},
    {ex:{type:'pizza', a:2, b:5}, cible:{type:'tableau', cols:2}, dis:'Écris cette quantité avec une virgule.', aide1:'Pas encore. Des cinquièmes : coupe chacun en 2. Ça fait des dixièmes.', aide2:'2 cinquièmes = 4 dixièmes. Mets 4 dans les dixièmes.',
      phrases:[{q:`${F(2, 5)}, en dixièmes, ça fait`, opts:[F(4, 10), F(2, 10), F(5, 10)], non:'Chaque cinquième vaut 2 dixièmes. 2 cinquièmes : 4 dixièmes.'},
        {q:`${F(2, 5)}, avec une virgule, c’est`, opts:['0,4', '2,5', '0,25'], non:'4 dixièmes : 0,4. Pas 2,5 : la virgule ne remplace pas le trait.'}], fin:`${F(2, 5)} = 2 ÷ 5 = 0,4.`}]),
    oeil({pool:[[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10]], types:['barre', 'pizza', 'carre', 'ecrit'], ecrit:['d', 'f'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:1, b:4}, d:{type:'ecrit', a:4, b:10, txt:'0,4'}}, {g:{type:'ecrit', a:1, b:5}, d:{type:'ecrit', a:5, b:10, txt:'0,5'}}, {g:{type:'ecrit', a:3, b:4}, d:{type:'ecrit', a:75, b:100, txt:'0,75'}, pareil:true}]})],
  pourcent:[pont([
    {ex:{type:'carre', a:25, b:100, lab:'25 %'}, cible:{type:'barre', libre:true}, sol:{n:4}, dis:'25 % du carré est orange. Prends la même part de la tablette.', aide1:'Pas encore. 25 carreaux sur 100. Combien de fois 25 dans 100 ?', aide2:'25 rentre 4 fois dans 100. Coupe en 4, prends 1 part.',
      phrases:[{q:'« 25 % » veut dire 25 sur', opts:['100', '25', '4'], non:'« Pour cent » : sur 100. 25 % : 25 carreaux sur 100.'},
        {q:'25 % de la tablette, c’est', opts:['le quart', 'la moitié', '25 tablettes'], non:'25 rentre 4 fois dans 100. 25 %, c’est 1 part sur 4 : le quart.'}], fin:`25 % = ${F(25, 100)} = ${F(1, 4)}.`},
    {ex:{type:'ecrit', txt:'50 %', a:50, b:100}, cible:{type:'droite', libre:true}, sol:{n:2}, dis:'Place 50 % sur la droite.', aide1:'Pas encore. 50 sur 100. 50, c’est quelle part de 100 ?', aide2:'50, c’est la moitié de 100. Coupe en 2, avance de 1 pas.',
      phrases:[{q:'50 %, c’est', opts:['la moitié', 'le double', '50 fois'], non:'50 sur 100 : la moitié. 50 % d’un prix : le prix divisé par 2.'},
        {q:'50 %, avec une virgule, c’est', opts:['0,5', '50,0', '0,05'], non:'50 centièmes : 0,50. Et 0,50 = 0,5.'}], fin:`50 % = ${F(1, 2)} = 0,5.`}]),
    oeil({pool:[[1, 4], [1, 2], [3, 4], [1, 10], [1, 5], [3, 10], [2, 5], [3, 5], [9, 10]], types:['carre', 'barre', 'pizza', 'ecrit'], ecrit:['p', 'p', 'f'], lisse:true, min:.1, max:.4,
      pieges:[{g:{type:'ecrit', a:1, b:4}, d:{type:'ecrit', a:4, b:100, txt:'4 %'}}, {g:{type:'ecrit', a:1, b:5}, d:{type:'ecrit', a:5, b:100, txt:'5 %'}}, {g:{type:'ecrit', a:1, b:2}, d:{type:'ecrit', a:50, b:100, txt:'50 %'}, pareil:true}]})]
  };
  CH.forEach(C => { if(PONTS[C.id]) C.scenes.push(...PONTS[C.id]); });
  if(TEST) Object.assign(window.__P, {oeilPaires, PONTS}); }


/* ═════════ LES PONTS, SUITE : les 12 chapitres de calcul ═════════
   Les mêmes deux pages, juste avant le défi. Ici l'exemple est un calcul écrit ; l'élève pose le résultat lui-même
   sur une droite, dans un tableau ou dans une tablette. Puis « Coup d'œil » : un calcul et un résultat — pareil, ou pas ?
   ⚪ Choix de conception : l'étude de Rau, Aleven & Rummel (2017) porte sur des dessins de fractions, pas sur ces chapitres.
   Les pièges du « Coup d'œil » sont les erreurs connues de chaque chapitre (ajouter les bas, ajouter au lieu de multiplier, « moins » = négatif…). */
{ const F = fr, E = (txt, a, b) => ({type:'ecrit', txt, a:a || 0, b:b || 1}), L2 = (lignes, a, b) => ({type:'ecrit', lignes, a:a || 0, b:b || 1}),
    sp = x => typeof x === 'string' || Array.isArray(x) ? E(x) : x, V = (sp, ...vu) => Object.assign(sp, {vu}), Bv = (a, b, o) => Object.assign({type:'barre', a, b}, o), P = (g, d, pareil, nom) => ({g:sp(g), d:sp(d), pareil:!!pareil, nom}),
    /* une liste « calcul, bon résultat, mauvais résultats » → une paire juste, et une par mauvais résultat */
    duo = L => L.flatMap(([c, bon, ...faux]) => [P(c, bon, true, pTxt(c) + ' = ' + pTxt(bon))].concat(faux.filter(Boolean).map(f => P(c, f, false, pTxt(c) + ' ≠ ' + pTxt(f))))),
    NB = {q:'Le même nombre ?', intro:'Un calcul, un résultat. Le même nombre, ou pas ? Réponds d’un coup d’œil.'},
    T4 = {type:'tableau', rangs:[0, -1, -2, -3]}, TD = {type:'tableau', rangs:[1, 0, -1, -2]}, E20 = {type:'droite', n:1, U:20, pasLab:5, unite:'€'}, REL = {type:'droite', n:1, U:10, v0:-5, zero:5};
  const PONTS2 = {
  milliemes:[pont([
    {tag:'L’écriture', ex:E([[125, 1000]], 125, 1000), cible:T4, dis:'Écris cette fraction dans le tableau.', aide1:'Pas encore. 125 millièmes : 100 + 20 + 5. Et 100 millièmes font 1 dixième.', aide2:'1 dixième, 2 centièmes, 5 millièmes : 0,125.',
      phrases:[{q:'Le 3e chiffre après la virgule compte', opts:['les millièmes', 'les centièmes', 'les milliers'], non:'Après la virgule : dixièmes, centièmes, puis millièmes.'},
        {q:'100 millièmes, c’est', opts:['1 dixième', '1 centième', '1 unité'], non:'10 millièmes font 1 centième. 100 millièmes font 1 dixième.'}], fin:`${F(125, 1000)} = 0,125.`},
    {tag:'L’écriture', ex:E('7 millièmes', 7, 1000), cible:T4, dis:'Écris 7 millièmes dans le tableau.', aide1:'Pas encore. Dans quelle colonne vont les millièmes ?', aide2:'0 unité, 0 dixième, 0 centième, 7 millièmes : 0,007.',
      phrases:[{q:'7 millièmes s’écrit', opts:['0,007', '0,7', '0,07'], non:'Les millièmes : 3e place après la virgule. Il faut deux zéros avant le 7.'},
        {q:'Le plus grand des deux, c’est', opts:['0,1', '0,007', 'pareil'], non:'0,1 : 100 millièmes. 0,007 : 7 millièmes.'}], fin:'0,007 : 7 millièmes. Les deux zéros gardent la place.'}]),
    oeil(Object.assign({paires:[P('0,5', '0,500', 1), P('0,125', [[125, 1000]], 1), P('0,25', '0,250', 1), P('0,007', [[7, 1000]], 1), P('0,030', '0,03', 1), P('1,250', '1,25', 1), P([[45, 1000]], '0,045', 1),
      P('0,7', '0,007'), P('0,5', '0,005'), P('0,35', '0,305'), P([[125, 1000]], '1,25'), P('0,09', '0,9'), P('0,045', '0,45'), P([[7, 1000]], '0,07'), P('0,50', '0,05'), P('0,250', '0,025'), P('1,20', '1,02')]}, NB, {intro:'Deux écritures. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  fois10:[pont([
    {tag:'Le calcul', ex:E('4,35 × 10', 435, 10), cible:TD, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. × 10 : chaque chiffre vaut 10 fois plus. Il glisse d’une colonne vers la gauche.', aide2:'Le 4 passe aux dizaines, le 3 aux unités, le 5 aux dixièmes : 43,5.',
      phrases:[{q:'Quand on multiplie par 10, chaque chiffre glisse', opts:['d’une colonne vers la gauche', 'd’une colonne vers la droite', 'nulle part'], non:'× 10 : chaque chiffre vaut 10 fois plus. Il monte d’une colonne, vers la gauche.'},
        {q:'4,35 × 10 =', opts:['43,5', '4,350', '40,35'], non:{1:'Ajouter un zéro ne change rien : 4,350 = 4,35.', 2:'Tous les chiffres glissent, pas seulement le 4.'}}], fin:'4,35 × 10 = 43,5. Les chiffres glissent d’une colonne.'},
    {tag:'Le calcul', ex:E('27 ÷ 100', 27, 100), cible:TD, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. ÷ 100 : chaque chiffre vaut 100 fois moins. Il glisse de 2 colonnes vers la droite.', aide2:'Le 2 passe aux dixièmes, le 7 aux centièmes : 0,27.',
      phrases:[{q:'Quand on divise par 100, chaque chiffre glisse', opts:['de 2 colonnes vers la droite', 'de 2 colonnes vers la gauche', 'd’1 colonne vers la droite'], non:'÷ 100 : 100 fois moins. Deux colonnes vers la droite (100 a deux zéros).'},
        {q:'27 ÷ 100 =', opts:['0,27', '2 700', '2,7'], non:{1:'Ça, c’est 27 × 100.', 2:'Ça, c’est 27 ÷ 10.'}}], fin:'27 ÷ 100 = 0,27.'}]),
    oeil(Object.assign({paires:duo([['4,35 × 10', '43,5', '4,350'], ['27 ÷ 100', '0,27', '2,7', '2 700'], ['0,6 × 100', '60', '0,600', '6'], ['350 ÷ 10', '35', '3 500'], ['1,2 × 1 000', '1 200', '1,2000', '120'], ['8 ÷ 10', '0,8', '80'], ['0,05 × 10', '0,5', '0,050', '0,005'], ['63 ÷ 10', '6,3', '630'], ['0,4 × 10', '4', '0,40'], ['150 ÷ 100', '1,5', '15']])}, NB))],
  arrondir:[pont([
    {tag:'Le nombre', ex:E('3,7', 37, 10), cible:{type:'droite', n:10, labs:['3', '4']}, sol:{n:10, k:7}, nom:'3,7', dis:'Place 3,7 sur la droite.', aide1:'Pas encore. 3,7 : on part de 3, puis 7 dixièmes.', aide2:'Pars de 3. Avance de 7 petits pas.',
      phrases:[{q:'3,7 est plus près de', opts:['4', '3', 'pile au milieu'], non:'Le milieu, c’est 3,5. 3,7 l’a dépassé : il est plus près de 4.'},
        {q:'Arrondi à l’unité, 3,7 devient', opts:['4', '3', '3,5'], non:'Arrondir à l’unité : prendre l’entier le plus proche. Ici, 4.'}], fin:'3,7 ≈ 4. On prend le voisin le plus proche.'},
    {tag:'Le nombre', ex:E('2,96', 296, 100), cible:{type:'droite', n:10, labs:['2,9', '3']}, sol:{n:10, k:6}, nom:'2,96', dis:'Place 2,96 sur la droite.', aide1:'Pas encore. On part de 2,9 = 2,90. Chaque petit pas : 1 centième.', aide2:'Pars de 2,90. Avance de 6 petits pas : 2,96.',
      phrases:[{q:'2,96 est plus près de', opts:['3', '2,9', 'pile au milieu'], non:'Le milieu, c’est 2,95. 2,96 l’a dépassé.'},
        {q:'Arrondi au dixième, 2,96 devient', opts:['3,0', '2,9', '2,10'], non:{1:'2,96 a dépassé le milieu (2,95) : on monte.', 2:'Après 2,9 vient 3,0 : dix dixièmes font une unité.'}}], fin:'2,96 ≈ 3,0 au dixième.'}]),
    oeil({q:'Bien arrondi à l’unité ?', intro:'Un nombre, et un arrondi à l’unité. Bien arrondi, ou pas ? Réponds d’un coup d’œil.', oui:'Bien arrondi', non:'Mal arrondi',
      paires:[['3,7', 4, 3], ['6,2', 6, 7], ['12,5', 13, 12], ['0,8', 1, 0], ['9,49', 9, 10], ['7,51', 8, 7], ['19,6', 20, 19], ['4,3', 4, 5], ['15,1', 15, 16], ['2,49', 2, 3]].flatMap(([x, bon, faux]) => [P(x, '≈ ' + bon, true, x + ' ≈ ' + bon), P(x, '≈ ' + faux, false, x + ' ≈ ' + bon + ', pas ' + faux)])})],
  quantite:[pont([
    {tag:'Le calcul', ex:V(E([[3, 4], 'de 20 €'], 15, 1), Bv(3, 4, {tot:'20 €'})), cible:E20, sol:{n:1, k:15}, nom:'15 €', dis:'Place le résultat sur la droite des euros.', aide1:'Pas encore. Coupe 20 € en 4 parts égales. Une part : combien ?', aide2:'20 ÷ 4 = 5 € la part. Trois parts : 3 × 5 = 15 €.',
      phrases:[{q:'Le 4 du bas dit de', opts:['couper 20 en 4', 'multiplier 20 par 4', 'enlever 4'], non:'Le bas dit en combien on coupe : 20 ÷ 4 = 5.'},
        {q:`${F(3, 4)} de 20 €, c’est`, opts:['15 €', '5 €', '60 €'], non:{1:'5 €, c’est un seul quart. Il en faut 3.', 2:'On coupe d’abord en 4. Puis on prend 3 parts.'}}], fin:`${F(3, 4)} de 20 € : 20 ÷ 4 × 3 = 15 €.`},
    {tag:'Le calcul', ex:V(E([[2, 5], 'de 30'], 12, 1), Bv(2, 5, {tot:'30'})), cible:{type:'droite', n:1, U:30, pasLab:5}, sol:{n:1, k:12}, nom:'12', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Coupe 30 en 5 parts égales. Une part : combien ?', aide2:'30 ÷ 5 = 6. Deux parts : 2 × 6 = 12.',
      phrases:[{q:'Un cinquième de 30, c’est', opts:['6', '5', '15'], non:'30 ÷ 5 = 6.'},
        {q:`${F(2, 5)} de 30, c’est`, opts:['12', '6', '75'], non:{1:'6, c’est un seul cinquième. Il en faut 2.', 2:'On divise par le bas (5). On multiplie par le haut (2).'}}], fin:`${F(2, 5)} de 30 : 30 ÷ 5 × 2 = 12.`}]),
    oeil(Object.assign({paires:duo([[[[1, 2], 'de 10'], '5', '2'], [[[3, 4], 'de 20'], '15', '5'], [[[1, 4], 'de 12'], '3', '4'], [[[2, 3], 'de 9'], '6', '3'], [[[2, 5], 'de 30'], '12', '6'], [[[1, 10], 'de 50'], '5', '10'], [[[3, 4], 'de 8'], '6', '12'], [[[1, 3], 'de 12'], '4', '36'], [[[1, 5], 'de 20'], '4', '15'], [[[3, 10], 'de 100'], '30', '10']])}, NB))],
  addvirgule:[pont([
    {tag:'Le calcul', ex:V(E('0,7 + 0,5', 12, 10), Bv(7, 10), Bv(5, 10, {ajout:true})), cible:{type:'droite', n:10, U:2}, nom:'1,2', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Va à 0,7. Puis avance encore de 5 dixièmes.', aide2:'7 dixièmes + 5 dixièmes = 12 dixièmes. Avance de 12 petits pas.',
      phrases:[{q:'7 dixièmes + 5 dixièmes, ça fait', opts:['12 dixièmes', '12 unités', '12 centièmes'], non:'On ajoute des dixièmes à des dixièmes : on obtient des dixièmes.'},
        {q:'12 dixièmes, c’est', opts:['1,2', '0,12', '12,0'], non:{1:'10 dixièmes font 1 unité. Il reste 2 dixièmes : 1,2.', 2:'12 dixièmes, pas 12 unités.'}}], fin:'0,7 + 0,5 = 1,2. Dix dixièmes font une unité.'},
    {tag:'Le calcul', ex:E('2,5 + 0,75', 325, 100), cible:{type:'tableau', cols:3}, dis:'Écris le résultat dans le tableau.', aide1:'Pas encore. 2,5, c’est 2,50. Aligne : dixièmes sous dixièmes.', aide2:'50 centièmes + 75 centièmes = 125 centièmes = 1,25. Avec les 2 unités : 3,25.',
      phrases:[{q:'Pour additionner, 2,5 s’écrit aussi', opts:['2,50', '2,05', '25'], non:'Un zéro à droite ne change rien : 2,5 = 2,50.'},
        {q:'2,5 + 0,75 =', opts:['3,25', '2,80', '0,100'], non:{1:'On n’ajoute pas 5 et 75. 5 dixièmes, c’est 50 centièmes.', 2:'On aligne les virgules d’abord.'}}], fin:'2,5 + 0,75 = 3,25.'}]),
    oeil(Object.assign({paires:duo([['0,7 + 0,5', '1,2', '0,12'], ['2,5 + 0,75', '3,25', '2,80'], ['0,4 + 0,6', '1', '0,10'], ['1,6 + 0,7', '2,3', '1,13'], ['0,25 + 0,5', '0,75', '0,30'], ['3 − 0,5', '2,5', '3,5'], ['0,9 + 0,2', '1,1', '0,11'], ['1,5 + 1,5', '3,0', '2,10'], ['0,8 + 0,2', '1,0', '0,10'], ['0,35 + 0,25', '0,60', '0,510']])}, NB))],
  addfrac:[pont([
    {tag:'Le calcul', ex:V(E([[1, 2], '+', [1, 4]], 3, 4), Bv(1, 2), Bv(1, 4, {ajout:true})), cible:{type:'barre', n:4}, dis:'La tablette est coupée en 4. Prends le résultat.', aide1:'Pas encore. Un demi, en quarts, ça fait combien ?', aide2:'Un demi = 2 quarts. Plus 1 quart : prends 3 parts.',
      phrases:[{q:`${F(1, 2)}, en quarts, ça fait`, opts:[F(2, 4), F(1, 4), F(4, 2)], non:'Coupe le demi en 2 : tu obtiens 2 quarts.'},
        {q:`${F(1, 2)} + ${F(1, 4)} =`, opts:[F(3, 4), F(2, 6), F(2, 4)], non:{1:'On n’ajoute pas les bas. Il faut d’abord des parts de même taille.', 2:'2 quarts + 1 quart = 3 quarts.'}}], fin:`${F(1, 2)} + ${F(1, 4)} = ${F(2, 4)} + ${F(1, 4)} = ${F(3, 4)}.`},
    {tag:'Le calcul', ex:V(E([[2, 3], '+', [1, 6]], 5, 6), Bv(2, 3), Bv(1, 6, {ajout:true})), cible:{type:'droite', n:6}, nom:'5/6', dis:'La droite est coupée en 6. Place le résultat.', aide1:'Pas encore. Un tiers, en sixièmes, ça fait combien ?', aide2:'2 tiers = 4 sixièmes. Plus 1 sixième : avance de 5 pas.',
      phrases:[{q:`${F(2, 3)}, en sixièmes, ça fait`, opts:[F(4, 6), F(2, 6), F(3, 6)], non:'Chaque tiers vaut 2 sixièmes. 2 tiers : 4 sixièmes.'},
        {q:`${F(2, 3)} + ${F(1, 6)} =`, opts:[F(5, 6), F(3, 9), F(3, 6)], non:{1:'On n’ajoute pas les bas.', 2:'4 sixièmes + 1 sixième = 5 sixièmes.'}}], fin:`${F(2, 3)} + ${F(1, 6)} = ${F(4, 6)} + ${F(1, 6)} = ${F(5, 6)}.`}]),
    oeil(Object.assign({paires:[P([[1, 2], '+', [1, 4]], {type:'barre', a:3, b:4, n:4}, 1, '1/2 + 1/4 = 3/4'), P([[1, 2], '+', [1, 4]], [[2, 6]], 0, '1/2 + 1/4 ≠ 2/6'), P([[1, 3], '+', [1, 3]], {type:'pizza', a:2, b:3, n:3}, 1, '1/3 + 1/3 = 2/3'), P([[1, 3], '+', [1, 3]], [[2, 6]], 0, '1/3 + 1/3 ≠ 2/6'),
      P([[1, 4], '+', [1, 4]], {type:'barre', a:1, b:2, n:2}, 1, '1/4 + 1/4 = 1/2'), P([[1, 4], '+', [1, 4]], [[2, 8]], 0, '1/4 + 1/4 ≠ 2/8'), P([[2, 5], '+', [1, 5]], [[3, 5]], 1), P([[2, 5], '+', [1, 5]], [[3, 10]], 0),
      P([[1, 2], '+', [1, 2]], '1', 1), P([[1, 2], '+', [1, 2]], [[2, 4]], 0), P([[2, 3], '+', [1, 6]], {type:'droite', a:5, b:6, n:6}, 1, '2/3 + 1/6 = 5/6'), P([[2, 3], '+', [1, 6]], [[3, 9]], 0), P([[1, 2], '+', [1, 3]], [[5, 6]], 1), P([[1, 2], '+', [1, 3]], [[2, 5]], 0),
      /* des « pas pareil » dessinés, et d'autres erreurs que « ajouter les bas » : sinon « un dessin → pareil » suffit pour gagner */
      P([[1, 2], '+', [1, 4]], {type:'barre', a:2, b:6, n:6}, 0, '1/2 + 1/4 ≠ 2/6'), P([[1, 3], '+', [1, 3]], {type:'pizza', a:2, b:6, n:6}, 0, '1/3 + 1/3 ≠ 2/6'), P([[2, 3], '+', [1, 6]], {type:'droite', a:3, b:6, n:6}, 0, '2/3 + 1/6 ≠ 3/6'),
      P([[1, 4], '+', [1, 4]], [[2, 4]], 1), P([[1, 6], '+', [1, 6]], [[1, 3]], 1), P([[1, 2], '+', [1, 3]], [[2, 6]], 0),
      P([[3, 8], '+', [1, 8]], [[4, 8]], 1), P([[3, 8], '+', [1, 8]], [[4, 16]], 0), P([[1, 5], '+', [3, 5]], [[4, 5]], 1), P([[1, 5], '+', [3, 5]], [[4, 10]], 0),
      /* des résultats faux mais « assez grands » : « une somme dépasse ses morceaux » ne suffit plus, il faut compter */
      P([[1, 2], '+', [1, 3]], [[2, 3]], 0), P([[2, 5], '+', [1, 5]], [[4, 5]], 0), P([[1, 2], '+', [1, 4]], '1', 0), P([[1, 4], '+', [1, 4]], [[3, 4]], 0), P([[3, 8], '+', [1, 8]], [[5, 8]], 0), P([[1, 6], '+', [1, 6]], [[2, 3]], 0)]}, NB))],
  multiplier:[pont([
    {tag:'Le calcul', ex:V(E(['3 ×', [2, 5]], 6, 5), Bv(2, 5), Bv(2, 5), Bv(2, 5)), cible:{type:'droite', n:5, U:2}, nom:'6/5', dis:'Place le résultat sur la droite.', aide1:'Pas encore. 3 fois 2 cinquièmes : 3 sauts de 2 pas.', aide2:'3 × 2 = 6 cinquièmes. Avance de 6 pas : tu dépasses 1.',
      phrases:[{q:`3 × ${F(2, 5)}, c’est`, opts:['3 sauts de 2 cinquièmes', '2 sauts de 3', '3 cinquièmes'], non:'On répète 3 fois la même longueur : 2 cinquièmes.'},
        {q:`3 × ${F(2, 5)} =`, opts:[F(6, 5), F(6, 15), F(5, 5)], non:{1:'On ne multiplie pas le bas : les parts gardent leur taille (des cinquièmes).', 2:'3 × 2 = 6 parts.'}}], fin:`3 × ${F(2, 5)} = ${F(6, 5)}. Le haut est multiplié. Le bas ne change pas.`},
    {tag:'Le calcul', ex:V(E([[1, 2], 'de', [1, 3]], 1, 6), Bv(1, 3, {sous:'la moitié de l’orange'})), cible:{type:'barre', libre:true}, sol:{n:6}, dis:'Prends la moitié d’un tiers de la tablette.', aide1:'Pas encore. Coupe d’abord en 3. Puis coupe un tiers en 2.', aide2:'Chaque tiers coupé en 2 : 6 parts en tout. Prends-en 1.',
      phrases:[{q:'La moitié d’un tiers, c’est', opts:['un sixième', 'un cinquième', 'deux tiers'], non:'3 tiers, chacun coupé en 2 : 6 parts égales. Une part : un sixième.'},
        {q:`${F(1, 2)} × ${F(1, 3)} =`, opts:[F(1, 6), F(2, 5), F(1, 5)], non:'« De » veut dire « fois ». Haut × haut, bas × bas : 1 sur 6.'}], fin:`${F(1, 2)} de ${F(1, 3)} = ${F(1, 6)}. Plus petit qu’au départ !`}]),
    oeil(Object.assign({paires:[P(['3 ×', [2, 5]], {type:'droite', a:6, b:5, n:5}, 1, '3 × 2/5 = 6/5'), P(['3 ×', [2, 5]], [[6, 15]], 0), P(['2 ×', [1, 4]], {type:'barre', a:1, b:2, n:4}, 1, '2 × 1/4 = 2/4'), P(['2 ×', [1, 4]], [[2, 8]], 0),
      P([[1, 2], '×', [1, 3]], [[1, 6]], 1), P([[1, 2], '×', [1, 3]], [[2, 5]], 0), P(['4 ×', [1, 2]], '2', 1), P(['4 ×', [1, 2]], [[4, 8]], 0), P([[1, 2], '×', [1, 2]], [[1, 4]], 1), P([[1, 2], '×', [1, 2]], '1', 0),
      P(['3 ×', [1, 3]], '1', 1), P(['3 ×', [1, 3]], [[3, 9]], 0), P(['5 ×', [1, 10]], '0,5', 1), P(['5 ×', [1, 10]], [[5, 50]], 0), P(['2 ×', [3, 4]], [[6, 8]], 0),
      P(['2 ×', [1, 4]], {type:'barre', a:2, b:8, n:8}, 0, '2 × 1/4 ≠ 2/8'), P(['4 ×', [1, 2]], {type:'barre', a:4, b:8, n:8}, 0, '4 × 1/2 ≠ 4/8'), P(['3 ×', [1, 3]], {type:'pizza', a:3, b:9, n:9}, 0, '3 × 1/3 ≠ 3/9'),
      P(['2 ×', [3, 4]], [[6, 4]], 1), P(['6 ×', [1, 2]], '3', 1), P(['6 ×', [1, 2]], '12', 0), P([[1, 3], '×', [1, 3]], [[1, 9]], 1), P([[1, 3], '×', [1, 3]], [[2, 6]], 0)]}, NB))],
  diviser:[pont([
    {tag:'Le calcul', ex:V(E(['3 ÷', [1, 2]], 6, 2), Bv(0, 2), Bv(0, 2), Bv(0, 2)), cible:{type:'droite', libre:true, U:3}, sol:{n:2}, exact:true, exactMot:'Tu es bien à 3. Mais coupe en demis : 2 pas entre 0 et 1.', nom:'6 demis', dis:'Combien de demis dans 3 ? Coupe la droite en demis. Puis va jusqu’à 3.', aide1:'Pas encore. Règle « 2 pas entre 0 et 1 ». Puis avance jusqu’à 3.', aide2:'Coupe en 2. Avance jusqu’à 3, et compte tes pas.',
      phrases:[{q:'De 0 à 3, tu as fait', opts:['6 pas d’un demi', '3 pas d’un demi', '2 pas'], non:'2 demis par unité. 3 unités : 3 × 2 = 6 demis.'},
        {q:`3 ÷ ${F(1, 2)} =`, opts:['6', '1,5', F(3, 2)], non:'Diviser par un demi : compter les demis. Il y en a 6. C’est comme multiplier par 2.'}], fin:`3 ÷ ${F(1, 2)} = 6. Diviser par ${F(1, 2)}, c’est multiplier par 2.`},
    {tag:'Le calcul', ex:V(E(['2 ÷', [1, 4]], 8, 4), Bv(0, 4), Bv(0, 4)), cible:{type:'droite', libre:true, U:2}, sol:{n:4}, exact:true, exactMot:'Tu es bien à 2. Mais coupe en quarts : 4 pas entre 0 et 1.', nom:'8 quarts', dis:'Combien de quarts dans 2 ? Coupe la droite en quarts. Puis va jusqu’à 2.', aide1:'Pas encore. Règle « 4 pas entre 0 et 1 ». Puis avance jusqu’à 2.', aide2:'Coupe en 4. Avance jusqu’à 2, et compte tes pas.',
      phrases:[{q:'Dans 1 unité, il y a', opts:['4 quarts', '1 quart', '2 quarts'], non:'Une unité coupée en 4 : 4 quarts.'},
        {q:`2 ÷ ${F(1, 4)} =`, opts:['8', F(1, 2), F(2, 4)], non:'On compte les quarts dans 2 : 2 × 4 = 8.'}], fin:`2 ÷ ${F(1, 4)} = 8. Diviser par ${F(1, 4)}, c’est multiplier par 4.`}]),
    /* des résultats faux qui grandissent aussi (5, 4, 24…) : « ça grandit → pareil » ne suffit pas, il faut compter les morceaux */
    oeil(Object.assign({paires:duo([[['3 ÷', [1, 2]], '6', '5'], [['2 ÷', [1, 4]], '8', [[1, 2]], '4'], [['1 ÷', [1, 3]], '3', '4'], [['4 ÷', [1, 2]], '8', '2', '6'], [['6 ÷', [3, 4]], '8', '4,5', '24'], [['5 ÷', [1, 10]], '50', '0,5', '15'], [['2 ÷', [1, 3]], '6', '3'],
      [['3 ÷', [1, 3]], '9', '1'], [['1 ÷', [1, 4]], '4', '5'], [['10 ÷', [1, 2]], '20', '5']])}, NB))],
  proportion:[pont([
    {tag:'Le problème', ex:L2(['2 kg coûtent 6 €', '5 kg coûtent ?'], 15, 1), cible:E20, sol:{n:1, k:15}, nom:'15 €', dis:'Place le prix de 5 kg sur la droite des euros.', aide1:'Pas encore. Cherche d’abord le prix de 1 kg.', aide2:'6 ÷ 2 = 3 € le kilo. 5 kg : 5 × 3 = 15 €.',
      phrases:[{q:'1 kg coûte', opts:['3 €', '6 €', '2 €'], non:'2 kg coûtent 6 €. 1 kg : la moitié, 3 €.'},
        {q:'5 kg coûtent', opts:['15 €', '9 €', '30 €'], non:{1:'On n’ajoute pas 3 €. Chaque kilo coûte 3 € : 5 × 3 = 15.', 2:'5 × 3 = 15 €.'}}], fin:'On passe par 1 kg : 3 €. Puis 5 × 3 = 15 €.'},
    {tag:'Le problème', ex:L2(['4 parts : 200 g de farine', '6 parts : ?'], 300, 1), cible:{type:'droite', n:1, U:8, uv:50, pasLab:2, unite:'g'}, sol:{n:1, k:6}, nom:'300 g', dis:'Place la farine pour 6 parts.', aide1:'Pas encore. Pour 1 part, combien de farine ?', aide2:'200 ÷ 4 = 50 g la part. 6 parts : 6 × 50 = 300 g.',
      phrases:[{q:'Pour 1 part, il faut', opts:['50 g', '200 g', '4 g'], non:'200 g pour 4 parts : 200 ÷ 4 = 50 g.'},
        {q:'Pour 6 parts, il faut', opts:['300 g', '202 g', '250 g'], non:{1:'On n’ajoute pas 2. Chaque part demande 50 g.', 2:'6 × 50 = 300 g.'}}], fin:'On passe par 1 part : 50 g. Puis 6 × 50 = 300 g.'}]),
    oeil({q:'La même proportion ?', intro:'Deux situations. La même proportion, ou pas ? Réponds d’un coup d’œil.',
      paires:[['2 kg : 6 €', '5 kg : 15 €', '5 kg : 9 €'], ['3 pour 12', '1 pour 4', '4 pour 13', '6 pour 18'], ['1 L : 2 €', '3 L : 6 €', '3 L : 4 €', '2 L : 6 €'], ['4 parts : 200 g', '6 parts : 300 g', '6 parts : 202 g', '8 parts : 300 g'], ['10 pour 100', '1 pour 10', '11 pour 101'], ['2 pour 3', '4 pour 6', '3 pour 4'], ['5 km en 1 h', '10 km en 2 h', '10 km en 6 h'], ['2 pour 10', '1 pour 5', '3 pour 11'], ['3 kg : 12 €', '1 kg : 4 €', '1 kg : 10 €'], ['100 g : 2 €', '300 g : 6 €', '300 g : 4 €']]
        .flatMap(([a, bon, ...faux]) => [P(a, bon, true, a + ' · ' + bon)].concat(faux.map(f => P(a, f, false, a + ' · ' + f))))})],
  relatifs:[pont([
    {tag:'Le nombre', ex:E('−3', -3, 1), cible:REL, sol:{n:1, k:2}, nom:'−3', dis:'Place −3 sur la droite.', aide1:'Pas encore. Les négatifs sont à gauche de 0. Pars de 0 et recule.', aide2:'Pars de 0. Recule de 3 pas vers la gauche.',
      phrases:[{q:'−3 se trouve', opts:['à gauche de 0', 'à droite de 0', 'sur 3'], non:'Les nombres négatifs sont avant 0 : à gauche.'},
        {q:'Le plus grand des deux, c’est', opts:['−1', '−3', 'pareil'], non:'Le plus à droite est le plus grand. −1 est plus près de 0. (−3 °C, c’est plus froid que −1 °C.)'}], fin:'−3 : 3 pas à gauche de 0.'},
    {tag:'Le calcul', ex:E('3 − 7', -4, 1), cible:REL, sol:{n:1, k:1}, nom:'−4', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Pars de 3. Recule de 7 pas.', aide2:'De 3, recule de 3 : tu es à 0. Il reste 4 pas à reculer : −4.',
      phrases:[{q:'Soustraire 7, sur la droite, c’est', opts:['reculer de 7', 'avancer de 7', 'rester là'], non:'Soustraire : reculer, vers la gauche.'},
        {q:'3 − 7 =', opts:['−4', '4', '−10'], non:{1:'7 est plus grand que 3 : on passe sous 0.', 2:'On part de 3, pas de −3.'}}], fin:'3 − 7 = −4. On passe sous zéro.'}]),
    oeil(Object.assign({paires:duo([['3 − 7', '−4', '4'], ['−2 + 5', '3', '−7'], ['−3 − 2', '−5', '−1'], ['0 − 6', '−6', '6'], ['−1 − 1', '−2', '0'], ['5 − 8', '−3', '3'], ['−4 + 4', '0', '−8'], ['2 − 5', '−3', '3'], ['−6 + 2', '−4', '−8'], ['−4 − 1', '−5', '−3']])}, NB))],
  puissances:[pont([
    {tag:'L’écriture', ex:E('10³', 1000, 1), cible:{type:'tableau', rangs:[3, 2, 1, 0]}, dis:'Écris 10³ dans le tableau.', aide1:'Pas encore. 10³ : 10 × 10 × 10. Trois fois le nombre 10.', aide2:'10 × 10 = 100. 100 × 10 = 1 000 : un 1 dans les milliers.',
      phrases:[{q:'10³ veut dire', opts:['10 × 10 × 10', '10 × 3', '10 + 10 + 10'], non:'Le petit 3 dit combien de fois on écrit 10 dans la multiplication.'},
        {q:'10³ s’écrit avec', opts:['3 zéros', '2 zéros', '30 zéros'], non:'10³ = 1 000 : un 1 suivi de 3 zéros. Le petit nombre compte les zéros.'}], fin:'10³ = 1 000.'},
    {tag:'L’écriture', ex:E('10⁻²', 1, 100), cible:{type:'tableau', cols:3}, dis:'Écris 10⁻² dans le tableau.', aide1:'Pas encore. Le signe moins dit : on divise. 10⁻² : 1 divisé par 100.', aide2:'1 ÷ 100 : un centième. Mets 1 dans les centièmes.',
      phrases:[{q:'10⁻², c’est', opts:['1 divisé par 100', 'moins 100', '10 × (−2)'], non:'Un exposant négatif ne rend pas le nombre négatif. Il divise : 1 ÷ 10 ÷ 10.'},
        {q:'10⁻² =', opts:['0,01', '−100', '0,02'], non:'1 ÷ 100 = 0,01 : un centième.'}], fin:'10⁻² = 0,01. Tout petit, mais pas négatif.'}]),
    oeil(Object.assign({paires:duo([['10³', '1 000', '30', '100'], ['10²', '100', '20', '1 000'], ['10⁻¹', '0,1', '−10', '0,01'], ['10⁻²', '0,01', '−100', '0,1'], ['10⁴', '10 000', '40', '100 000'], ['10⁻³', '0,001', '−1 000', '0,0001'], ['10⁶', '1 000 000', '60', '100 000'], ['10⁵', '100 000', '50', '10 000'], ['10⁻⁴', '0,0001', '−10 000', '0,001'], ['10⁷', '10 000 000', '70', '1 000 000']])}, NB, {intro:'Une puissance, un nombre. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  brevet:[pont([
    {tag:'Le calcul', ex:E('2 + 3 × 4', 14, 1), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:14}, nom:'14', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Lequel passe en premier : le + ou le × ?', aide2:'D’abord 3 × 4 = 12. Puis 2 + 12 = 14.',
      phrases:[{q:'On calcule d’abord', opts:['3 × 4', '2 + 3', 'de gauche à droite'], non:'La multiplication passe avant l’addition, même écrite après.'},
        {q:'2 + 3 × 4 =', opts:['14', '20', '24'], non:{1:'20, c’est (2 + 3) × 4 : avec des parenthèses.', 2:'3 × 4 = 12. Puis 2 + 12.'}}], fin:'2 + 3 × 4 = 2 + 12 = 14. Le × d’abord.'},
    {tag:'Le calcul', ex:E('(2 + 3) × 4', 20, 1), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:20}, nom:'20', dis:'Place le résultat sur la droite.', aide1:'Pas encore. Les parenthèses passent avant tout.', aide2:'D’abord 2 + 3 = 5. Puis 5 × 4 = 20.',
      phrases:[{q:'Les parenthèses disent', opts:['calcule-moi d’abord', 'calcule-moi à la fin', 'ne me calcule pas'], non:'Ce qui est entre parenthèses se calcule en premier.'},
        {q:'(2 + 3) × 4 =', opts:['20', '14', '9'], non:{1:'14, c’est sans les parenthèses.', 2:'5 × 4, pas 5 + 4.'}}], fin:'(2 + 3) × 4 = 5 × 4 = 20. Les parenthèses d’abord.'}]),
    oeil(Object.assign({paires:duo([['2 + 3 × 4', '14', '20'], ['(2 + 3) × 4', '20', '14'], ['10 − 2 × 4', '2', '32'], ['4 + 6 ÷ 2', '7', '5'], ['5 + 2 × 3', '11', '21'], ['√36', '6', '18'], ['25 % de 80 €', '20 €', '25 €'], ['3 × (4 + 1)', '15', '13'], ['20 − 8 ÷ 4', '18', '3'], ['6 + 4 × 2', '14', '20']])}, NB))],
  /* ───────── les 4 chapitres ajoutés ───────── */
  mixte:[pont([
    {ex:{type:'barre', a:7, b:2}, cible:{type:'droite', n:2, U:4}, sol:{n:2, k:7}, nom:'7/2', dis:'Place la même quantité sur la droite.', aide1:'Pas encore. Compte les demis orange dans l’exemple.', aide2:'7 demis orange. Sur la droite : 7 petits pas depuis 0.',
      phrases:[{q:'Dans 7 demis, il y a', opts:['3 entiers et 1 demi', '7 entiers', '2 entiers et 7 demis'], non:'2 demis font 1 entier. 6 demis : 3 entiers. Il reste 1 demi.'},
        {q:`${F(7, 2)} est entre`, opts:['3 et 4', '7 et 8', '2 et 3'], non:'3 entiers et un morceau : après 3, avant 4.'}], fin:`${F(7, 2)} = 3 + ${F(1, 2)}.`},
    {tag:'L’écriture', ex:V(E(['2 +', [3, 4]], 11, 4), Bv(1, 1), Bv(1, 1), Bv(3, 4)), cible:{type:'droite', n:4, U:3}, sol:{n:4, k:11}, nom:'11/4', dis:'Place ce nombre sur la droite.', aide1:'Pas encore. 2 entiers, puis 3 quarts de plus.', aide2:'2 entiers : 8 quarts. Plus 3 : 11 petits pas depuis 0.',
      phrases:[{q:'2 entiers, en quarts, ça fait', opts:['8 quarts', '2 quarts', '6 quarts'], non:'1 entier : 4 quarts. 2 entiers : 8 quarts.'},
        {q:`2 + ${F(3, 4)}, en une seule fraction :`, opts:[F(11, 4), F(5, 4), F(23, 4)], non:{1:'On n’ajoute pas 2 et 3. Les 2 entiers valent 8 quarts.', 2:'2 et 3 ne se collent pas. 8 quarts + 3 quarts = 11 quarts.'}}], fin:`2 + ${F(3, 4)} = ${F(8, 4)} + ${F(3, 4)} = ${F(11, 4)}.`}]),
    oeil(Object.assign({paires:duo([[[[7, 2]], ['3 +', [1, 2]], '7,2', ['2 +', [1, 7]]], [[[5, 4]], ['1 +', [1, 4]], ['5 +', [1, 4]]], [[[11, 4]], ['2 +', [3, 4]], ['3 +', [2, 4]]], [[[9, 2]], ['4 +', [1, 2]], '9,2'], [[[7, 3]], ['2 +', [1, 3]], ['3 +', [1, 3]]],
      [[[13, 5]], ['2 +', [3, 5]], ['3 +', [1, 5]]], [[[8, 3]], ['2 +', [2, 3]], ['2 +', [1, 3]]], [[[3, 2]], '1,5', '3,2'], [[[10, 4]], ['2 +', [1, 2]], ['2 +', [1, 4]]], [[[17, 5]], ['3 +', [2, 5]], '17,5']])}, NB, {intro:'Deux écritures. Le même nombre, ou pas ? Réponds d’un coup d’œil.'}))],
  evolution:[pont([
    {tag:'Le calcul', ex:V(E('40 € + 10 %', 44, 1), {type:'evo', pct:10, tot:'40 €'}), cible:{type:'droite', n:1, U:25, uv:2, pasLab:5, unite:'€'}, sol:{n:1, k:22}, nom:'44 €', dis:'Place le nouveau prix sur la droite des euros.', aide1:'Pas encore. 10 % de 40 € : combien d’euros en plus ?', aide2:'10 % de 40 € : 4 €. 40 + 4 = 44 €.',
      phrases:[{q:'10 % de 40 €, c’est', opts:['4 €', '10 €', '0,40 €'], non:'10 % : un dixième. 40 ÷ 10 = 4 €.'},
        {q:'40 € + 10 %, c’est 40 ×', opts:['1,1', '0,1', '10'], non:{1:'× 0,1 donne seulement la hausse : 4 €.', 2:'× 10 donnerait 400 €.'}}], fin:'40 € + 10 % = 40 × 1,1 = 44 €.'},
    {tag:'Le calcul', ex:V(E('60 € − 20 %', 48, 1), {type:'evo', pct:-20, tot:'60 €'}), cible:{type:'droite', n:1, U:30, uv:2, pasLab:5, unite:'€'}, sol:{n:1, k:24}, nom:'48 €', dis:'Place le nouveau prix sur la droite des euros.', aide1:'Pas encore. 20 % de 60 € : combien d’euros en moins ?', aide2:'20 % de 60 € : 12 €. 60 − 12 = 48 €.',
      phrases:[{q:'Après − 20 %, il reste', opts:['80 % du prix', '20 % du prix', '120 % du prix'], non:'On enlève 20 % : il reste 100 − 20 = 80 %.'},
        {q:'60 € − 20 %, c’est 60 ×', opts:['0,8', '0,2', '1,2'], non:{1:'× 0,2 donne la réduction : 12 €.', 2:'× 1,2, c’est une hausse de 20 %.'}}], fin:'60 € − 20 % = 60 × 0,8 = 48 €.'}]),
    oeil({q:'Le même prix ?', intro:'Un calcul, un prix. Le même, ou pas ? Réponds d’un coup d’œil.',
      paires:duo([['40 € + 10 %', '44 €', '50 €'], ['60 € − 20 %', '48 €', '40 €'], ['80 € − 25 %', '60 €', '55 €'], ['50 € + 20 %', '60 €', '70 €'], ['100 € + 50 % − 50 %', '75 €', '100 €'], ['20 € + 100 %', '40 €', '120 €'],
        ['200 € − 10 %', '180 €', '190 €'], ['30 € + 10 %', '33 €', '40 €'], ['10 € − 50 %', '5 €', '−40 €'], ['100 € + 10 % − 10 %', '99 €', '100 €'], ['500 € + 2 %', '510 €', '502 €'], ['20 € − 5 %', '19 €', '15 €']])})],
  fracneg:[pont([
    {tag:'Le nombre', ex:E(['−', [3, 4]], -3, 4), cible:{type:'droite', n:4, U:4, v0:-2, zero:2}, sol:{n:4, k:5}, nom:'−3/4', dis:`Place −${F(3, 4)} sur la droite.`, aide1:'Pas encore. Les négatifs sont à gauche de 0. Chaque petit pas vaut un quart.', aide2:'Pars de 0. Recule de 3 petits pas.',
      phrases:[{q:`−${F(3, 4)} est entre`, opts:['−1 et 0', '0 et 1', '−4 et −3'], non:'3 quarts, c’est moins que 1. De l’autre côté de zéro : entre −1 et 0.'},
        {q:`De −${F(3, 4)} et −${F(1, 4)}, le plus grand est`, opts:[`−${F(1, 4)}`, `−${F(3, 4)}`, 'aucun : pareil'], non:'Le plus à droite est le plus grand. −1/4 est plus près de 0.'}], fin:`−${F(3, 4)} : 3 quarts à gauche de 0.`},
    {tag:'Le calcul', ex:E(['−', [1, 2], '+', [3, 4]], 1, 4), cible:{type:'droite', n:4, U:4, v0:-2, zero:2}, sol:{n:4, k:9}, nom:'1/4', dis:'Place le résultat sur la droite.', aide1:`Pas encore. Pars de −${F(1, 2)} : 2 petits pas à gauche de 0.`, aide2:'De −2 quarts, avance de 3 quarts : tu passes 0, tu arrives à 1 quart.',
      phrases:[{q:`−${F(1, 2)}, en quarts, c’est`, opts:[`−${F(2, 4)}`, `−${F(1, 4)}`, F(2, 4)], non:'Un demi : 2 quarts. Le signe ne change pas.'},
        {q:`−${F(1, 2)} + ${F(3, 4)} =`, opts:[F(1, 4), `−${F(5, 4)}`, `−${F(1, 4)}`], non:{1:'On avance de 3 quarts : on ne recule pas.', 2:'−2 + 3 = 1 : on passe du bon côté de zéro.'}}], fin:`−${F(1, 2)} + ${F(3, 4)} = −${F(2, 4)} + ${F(3, 4)} = ${F(1, 4)}.`}]),
    oeil(Object.assign({paires:duo([[['−', [1, 2], '+', [3, 4]], [[1, 4]], ['−', [1, 4]]], [['−', [1, 4], '−', [1, 4]], ['−', [1, 2]], '0'], ['(−3) ÷ 4', ['−', [3, 4]], [[3, 4]]], ['(−3) ÷ (−4)', [[3, 4]], ['−', [3, 4]]],
      [['−', [1, 2], '×', [1, 2]], ['−', [1, 4]], [[1, 4]]], ['−1,5', ['−', [3, 2]], [[3, 2]], ['−', [1, 5]]],
      [[[1, 2], '−', [3, 2]], '−1', '1'], [['−', [2, 3], '+', [2, 3]], '0', ['−', [4, 3]]]]).concat([
      P(L2(['L’opposé', ['de', [2, 3]]]), ['−', [2, 3]], true, 'L’opposé de 2/3 = −2/3'), P(L2(['L’opposé', ['de', [2, 3]]]), [[3, 2]], false, 'L’opposé de 2/3 ≠ 3/2'),
      P(L2(['L’inverse', ['de', [2, 5]]]), [[5, 2]], true, 'L’inverse de 2/5 = 5/2'), P(L2(['L’inverse', ['de', [2, 5]]]), ['−', [2, 5]], false, 'L’inverse de 2/5 ≠ −2/5')])}, NB))],
  cache:[pont([
    {tag:'Le problème', ex:V(E('? ÷ 4 = 3', 12, 1), Bv(4, 4, {dans:'3', tot:'?'})), cible:{type:'droite', n:1, U:20, pasLab:5}, sol:{n:1, k:12}, nom:'12', dis:'Place le nombre caché sur la droite.', aide1:'Pas encore. Coupé en 4, chaque part vaut 3. Le tout ?', aide2:'4 parts de 3 : 4 × 3 = 12.',
      phrases:[{q:'Pour défaire « ÷ 4 », on', opts:['multiplie par 4', 'divise par 4', 'enlève 4'], non:'Le contraire de diviser : multiplier.'},
        {q:'? ÷ 4 = 3. Le nombre caché, c’est', opts:['12', '0,75', '7'], non:{1:'0,75, c’est 3 ÷ 4 : la division refaite, pas défaite.', 2:'On n’ajoute pas : on multiplie. 3 × 4.'}}], fin:'? ÷ 4 = 3, donc ? = 3 × 4 = 12.'},
    {tag:'Le problème', ex:V(L2([['Les', [3, 4], 'd’un prix'], 'font 6 €'], 8, 1), Bv(3, 4, {totK:'6 €'})), cible:E20, sol:{n:1, k:8}, nom:'8 €', dis:'Place le prix entier sur la droite des euros.', aide1:'Pas encore. 3 parts font 6 €. Une part : combien ?', aide2:'Une part : 2 €. Le prix a 4 parts : 8 €.',
      phrases:[{q:'Un quart du prix, c’est', opts:['2 €', '6 €', '1,50 €'], non:'3 quarts font 6 € : un quart fait 6 ÷ 3 = 2 €.'},
        {q:'Le prix entier, c’est', opts:['8 €', '4,50 €', '18 €'], non:{1:'4,50 €, ce sont les trois quarts de 6 €. Ici, 6 € est déjà la partie.', 2:'On ne multiplie pas 6 par 3. Le prix : 4 parts de 2 €.'}}], fin:'3 quarts font 6 € : un quart fait 2 €, le tout fait 8 €.'}]),
    oeil({q:'Le bon nombre caché ?', intro:'Un calcul à trou, un nombre. C’est le bon, ou pas ? Réponds d’un coup d’œil.', oui:'Le bon', non:'Pas le bon',
      paires:[['? × 3 = 12', '4', '36'], ['? ÷ 4 = 3', '12', '0,75'], ['? + 2,5 = 6', '3,5', '8,5'], ['? − 1,5 = 4', '5,5', '2,5'], ['? × 0,5 = 4', '8', '2'], ['? ÷ 2 = 1,5', '3', '0,75'], ['2 × ? + 1 = 7', '3', '4'],
        ['4 × ? = 3', [[3, 4]], [[4, 3]]], ['5 × ? = 2', [[2, 5]], [[5, 2]]], ['? ÷ 10 = 0,3', '3', '0,03'], ['? − 2 = −5', '−3', '−7'], ['3 × ? − 2 = 10', '4', '24']]
        .flatMap(([c, bon, ...faux]) => [P(c, bon, true, c.replace('?', pTxt(bon)))].concat(faux.map(f => P(c, f, false, c + ' : pas ' + pTxt(f)))))})]
  };
  CH.forEach(C => { if(PONTS2[C.id]) C.scenes.push(...PONTS2[C.id]); });
  if(TEST) Object.assign(window.__P.PONTS, PONTS2); }

/* ═════════ L'AIDE : on touche « ? », puis ce qu'on veut comprendre ═════════
   Une bulle se pose à côté de la chose touchée et dit, en 2 phrases : ce que c'est, ce que ça fait.
   Règles : en mode aide, rien ne se déclenche (on peut toucher sans risque) ; la bulle ne donne jamais la réponse d'une question ;
   « Le tour » promène la bulle sur tout l'écran ; la voix lit la bulle si elle est allumée.
   REG = la liste [sélecteur, nom, texte]. On remonte depuis la chose touchée : le premier ancêtre qui a une ligne gagne. */
const AIDE = {on:false, tour:null, el:null, intro:false};
function aideBouton(cls){ const b = h('button', {class:'aideB' + (cls ? ' ' + cls : ''), type:'button', 'aria-label':'Aide : toucher ce bouton, puis ce qu’on veut comprendre', 'aria-pressed':'false', title:'Aide'}, '?'); b.onclick = e => { e.stopPropagation(); aideBascule(); }; return b; }
{ const lab = el => (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' '), mot = el => (el.textContent || '').trim().replace(/\s+/g, ' ');
  const souris = !!window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches, QUOI = souris ? 'Clique sur ce que tu veux comprendre.' : 'Touche ce que tu veux comprendre.';
  const outilDe = el => { const f = el.closest('.fen[data-id]'); return f && OUTILS.find(o => o.id === f.dataset.id); };
  const ST = {'Haut':'le haut de la fraction : combien de parts on prend', 'Bas':'le bas de la fraction : en combien de parts égales on coupe', 'Parts':'le nombre de parts égales',
    'egales:Fois':'par combien on recoupe : le haut et le bas sont multipliés ensemble', 'Fois':'combien de fois on prend la fraction',
    'A haut':'le haut de la première fraction', 'A bas':'le bas de la première fraction', 'B haut':'le haut de la deuxième fraction', 'B bas':'le bas de la deuxième fraction', '2e haut':'le haut de la deuxième fraction', '2e bas':'le bas de la deuxième fraction',
    'Quantité':'la quantité à partager : des euros, des billes…', 'Unités':'le chiffre des unités', 'Dixièmes':'le chiffre des dixièmes : le premier après la virgule', 'Centièmes':'le chiffre des centièmes : le deuxième après la virgule', 'Millièmes':'le chiffre des millièmes : le troisième après la virgule',
    'Colonnes':'les colonnes coloriées : une colonne, c’est un dixième', 'Carreaux':'les carreaux en plus : un carreau, c’est un centième', 'Carrés entiers':'les carrés entiers : pour un nombre plus grand que 1',
    'De':'l’unité de départ', 'Vers':'l’unité d’arrivée', 'Tablettes':'le nombre de tablettes à partager', '%':'le pourcentage', 'Pour':'la quantité connue', 'il faut':'ce qu’il faut pour cette quantité', 'Et pour':'la nouvelle quantité : celle qu’on cherche',
    'Départ':'le nombre de départ sur la ligne', 'Nombre':'le nombre qu’on ajoute ou qu’on enlève'};
  const SEG = {'Tablette':'Change la forme du dessin. La fraction reste la même.', 'Pizza':'Change la forme du dessin. La fraction reste la même.', 'Bouteille':'Change la forme du dessin. La fraction reste la même.',
    'Dixièmes':'Le tableau s’arrête aux dixièmes : un chiffre après la virgule.', 'Centièmes':'Le tableau va jusqu’aux centièmes : deux chiffres après la virgule.', 'Millièmes':'Le tableau va jusqu’aux millièmes : trois chiffres après la virgule.',
    '+':'Choisit l’addition.', '−':'Choisit la soustraction.', 'Longueur':'Les unités de longueur : kilomètre, mètre, centimètre.', 'Masse':'Les unités de masse : kilo, gramme.', 'Contenance':'Les unités de contenance : litre, centilitre.',
    'À l’unité':'Arrondit au nombre entier le plus proche.', 'Au dixième':'Arrondit à un chiffre après la virgule.', 'Au centième':'Arrondit à deux chiffres après la virgule.',
    'Entier × fraction':'Un nombre entier fois une fraction. Par exemple : 3 fois deux cinquièmes.', 'Fraction × fraction':'Une fraction d’une fraction. Par exemple : la moitié d’un tiers.',
    'Réduction':'Le prix baisse, comme pendant les soldes.', 'Hausse':'Le prix monte.', 'Recette':'L’histoire d’une recette. Le calcul passe par « pour 1 ».', 'Prix':'L’histoire d’un prix au kilo. Le calcul passe par « pour 1 ».', 'Vitesse':'L’histoire d’une vitesse. Le calcul passe par « pour 1 ».'};
  const PT = [[/^Glisser le nombre du bas/, 'Décale le nombre du bas d’une colonne. Pour mettre les virgules l’une sous l’autre.'], [/^(Tout effacer|Effacer)$/, 'Vide le dessin. Tu repars de zéro.'], [/^Recouper en mêmes parts$/, 'Recoupe les deux fractions en parts de même taille. Après, on peut les comparer ou les compter ensemble.'], [/^Zoom$/, 'Grossit la ligne autour du point. On voit des parts plus fines.'],
    [/^Colorier/, 'Colorie d’un coup cette part du carré.'], [/^Ranger en colonnes$/, 'Range les carreaux coloriés en colonnes de 10. On lit mieux les dixièmes.'], [/^Puissances de 10$/, 'Écrit le nom des colonnes avec des puissances de 10.'],
    [/^Remettre$/, 'Remet le nombre à sa place de départ.'], [/^Aligner les virgules$/, 'Place les virgules l’une sous l’autre. C’est la règle pour additionner des nombres à virgule.'],
    [/^Multiplier par 10/, 'Multiplie par 10. Chaque chiffre glisse d’une colonne vers la gauche.'], [/^Diviser par 10/, 'Divise par 10. Chaque chiffre glisse d’une colonne vers la droite.'], [/^Retenue|retenue/, 'La retenue : ce qui passe dans la colonne d’à côté.']];
  const DES = {parts:'Touche une part pour la prendre. Retouche-la pour la rendre.', entiers:'Plusieurs tablettes : c’est une fraction plus grande que 1. Touche les parts.', egales:'En haut, la fraction. En bas, la même, recoupée. L’orange garde la même taille.',
    comparer:'Deux fractions, l’une sous l’autre. Celle qui va le plus loin est la plus grande.', droite:'La ligne des nombres. Fais glisser le point pour placer la fraction.', quantite:'La quantité est partagée en parts égales. Touche les parts que tu prends.',
    tableau:'Le nombre en tablettes : unités, dixièmes, centièmes. Tu peux colorier avec le doigt.', carre:'Un carré de 100 carreaux. Colorie avec le doigt : un carreau, c’est un centième.', convert:'Le carré montre la fraction. Colorie, et lis son écriture à virgule.',
    glisse:'Le glisse-nombre. Fais glisser les chiffres : ils changent de colonne, la virgule ne bouge pas.', unites:'Le tableau des unités. Touche une colonne : la virgule s’y place.', arrondir:'Le nombre est entre deux nombres ronds. Fais-le glisser : le plus proche gagne.',
    posee:'L’opération posée en colonnes. Fais glisser le nombre du bas pour aligner les virgules.', ajouter:'Deux fractions. Quand les parts ont la même taille, on les compte ensemble.', fois:'Chaque tablette montre la fraction. On compte toutes les parts orange.',
    diviser:'Les tablettes sont coupées en morceaux. On compte combien de morceaux rentrent.', solde:'La barre du prix. Fais glisser pour changer le pourcentage.', proportion:'Deux lignes : ce qu’on sait, et ce qu’on cherche. On passe par « pour 1 ».', relatifs:'La ligne des nombres, avec zéro au milieu. Fais glisser le départ ou l’arrivée.'};
  const VUE = {pizza:'une pizza', barre:'une tablette', bouteille:'une bouteille de 1 litre', droite:'la droite graduée', carre:'le carré de 100', tableau:'le tableau des chiffres', ecrit:'ses écritures : fraction, virgule, pourcentage', pieces:'des pièces et des billets'};
  const scene = () => { const sv = $('scene'); if(sv.querySelector('.ocarte')) return 'Deux cartes. Tu dis si elles montrent le même nombre. Va vite : c’est un coup d’œil.';
    if(sv.querySelector('.pdes, .pcib')) return 'En haut : l’exemple. En bas : ton dessin. Règle le tien pour montrer la même quantité.';
    if(sv.classList.contains('touche')) return 'Le dessin de la leçon. Touche une part pour la prendre. Retouche-la pour la rendre.';
    if(sv.classList.contains('drag')) return 'Le dessin de la leçon. Ici, tu fais glisser ton doigt dessus pour le régler.';
    return 'Le dessin de la leçon. Il montre ce que dit la question.'; };
  /* [sélecteur, nom, texte, options] — o.t = false : pas dans le tour ; o.g : ligne générale (le robot de couverture la signale) */
  const REG = [
    ['.aideB', 'L’aide', 'Touche ce bouton. Puis touche ce que tu veux comprendre : un bouton, un dessin, un outil. Retouche-le pour sortir.'],
    ['#lectB', 'Lecture facile', 'Écarte les lettres et les lignes. Le texte se lit mieux. Retouche pour revenir.'],
    /* ── l'accueil ── */
    ['#home h1', 'Parts et virgules', 'Le nom de l’appli. Les parts : les fractions. Les virgules : les nombres à virgule.', {t:false}],
    ['.chap.go', 'Commencer', 'Ouvre le chapitre où tu t’es arrêté. La première fois : le chapitre 1.'],
    ['#proch', 'Les révisions', 'Dit quand des questions reviendront. Les revoir quelques jours après aide à retenir.'],
    ['#vite .chap, #vite button', 'À revoir', 'Des questions déjà vues, mélangées. Deux minutes, pour ne pas oublier.'],
    ['#home .ouvreBoite', 'La boîte à outils', 'Ouvre les outils : des dessins que tu règles toi-même, pour essayer librement.'],
    ['#chaps h2, #chaps h3, #chaps .partie', 'Une partie', 'Les chapitres sont rangés par parties, du plus simple au plus avancé.', {t:false}],
    ['#chaps .chap', 'Un chapitre', 'Touche pour l’ouvrir. Environ 4 minutes. Rien n’est bloqué : tu peux les faire dans l’ordre que tu veux.'],
    ['#home .pied', 'Tes données', 'Ton avancée reste sur cet appareil. Rien n’est envoyé.', {t:false}],
    /* ── la leçon : le haut ── */
    ['#quitter', 'Quitter', 'Revient à l’accueil. Ta place est gardée.'],
    ['#scene [aria-label^="Un de plus"], #scene [aria-label^="Un de moins"]', el => /plus/.test(lab(el)) ? 'Un de plus' : 'Un de moins', el => (/plus/.test(lab(el)) ? 'Ajoute 1 dans la colonne des ' : 'Enlève 1 dans la colonne des ') + lab(el).split(':').pop().trim() + '.'],
    ['#points button.la', 'Tu es ici', 'Le trait orange : la page où tu es.'],
    ['#points button:last-child', 'Le défi', 'Le dernier trait : le défi de fin. Sans aide. Touche-le pour y aller.'],
    ['#points button', el => lab(el), 'Un trait, une page. Touche-le pour aller à cette page.'],
    ['#points', 'Les pages du chapitre', 'Chaque trait est une page. L’orange : tu es ici. Touche un trait pour y aller. Le dernier : le défi.'],
    ['#voix', 'La voix', 'Allume ou coupe la voix qui lit les questions.'],
    ['#prec', 'Page précédente', 'Revient à la page d’avant.'],
    ['#suiv', 'Page suivante', 'Passe à la page d’après, même sans avoir répondu.'],
    ['#refaire', 'Recommencer', 'Rejoue cette page, avec d’autres nombres quand c’est possible.'],
    ['#regler', 'Régler', 'Change les nombres de cette page. Pour refaire l’exercice avec tes propres nombres.'],
    ['#play .ouvreBoite', 'Les outils', 'Ouvre la boîte à outils. Un outil s’ouvre à côté de la leçon, sans la fermer.'],
    /* ── la leçon : les vues liées ── */
    ['#lieLien', el => el.classList.contains('seules') ? 'Libre' : 'Lié', el => el.classList.contains('seules') ? 'Libre : sur cette page, la leçon ne donne pas de nombre à suivre. Les vues bougent seules. Touche-les pour essayer.' : 'Lié : les vues suivent le dessin de la leçon. Touche pour couper le lien, et régler les vues toi-même.'],
    ['#liePlus', 'Vues', 'Choisis les vues proposées dans ce chapitre : pizza, tablette, droite, tableau…'],
    ['#lieCache', 'Ranger les vues', 'Referme les vues, pour revoir le dessin de la leçon en grand.'],
    ['#lieDock .dv', el => 'La vue « ' + mot(el) + ' »', 'Ouvre ou referme cette vue. Une vue montre le même nombre que la leçon, d’une autre façon.'],
    ['#lieChoix .tout', el => 'La vue « ' + (mot(el.querySelector('.tnom') || el)) + ' »', 'Coche-la pour la proposer dans ce chapitre. Décoche-la pour l’enlever.'],
    ['#lieChoix button', el => lab(el), 'Ferme cette liste. Tes choix sont gardés.'],
    ['#lieChoix', 'Les vues de ce chapitre', 'La liste des vues possibles. Coche celles que tu veux voir sous le dessin.', {t:false}],
    ['.vpas', 'Un de moins, un de plus', 'Change le nombre de cette vue, un pas à la fois.'],
    ['.vzoom', 'Voir en grand', 'Ouvre cette vue sur tout l’écran.'],
    ['.vfl', 'Voir la suite', 'Le dessin est plus long que la fenêtre. Touche pour le faire défiler. Tu peux aussi le faire glisser.'],
    ['.vcel', 'Une colonne du tableau', 'Chaque colonne a son chiffre : unités, dixièmes, centièmes. Touche une colonne pour la choisir.'],
    ['.gx', 'Fermer', 'Referme la vue en grand.'],
    ['.vretour', 'Revenir', 'Remet cette vue sur le nombre de la leçon.'],
    ['.vautre', 'Une autre vue', 'Propose une vue qui sait dessiner ce nombre.'],
    ['.vcap', 'Ce que montre la vue', 'Le nombre dessiné par cette vue, écrit en mots.', {t:false}],
    ['#vGrand .gcarte', el => 'En grand', 'La même vue, sur tout l’écran. Elle suit toujours la leçon.', {t:false}],
    ['.vue[data-vue]', el => 'Une vue', el => 'Le même nombre que le dessin, montré avec ' + (VUE[el.dataset.vue] || 'un autre dessin') + '. Elle suit la leçon toute seule.'],
    ['#lieMot', 'Le lien', 'Dit ce que montrent les vues en ce moment.', {t:false}],
    /* ── la leçon : le milieu et le bas ── */
    ['#scene, #cadre', 'Le dessin', scene],
    ['#vif', 'Où tu en es', 'Le nom de l’exercice, ou ce que tu es en train de régler.', {t:false}],
    ['#ask', 'La question', 'Lis-la, ou écoute-la avec le haut-parleur. Une phrase à la fois.'],
    ['#note', 'L’explication', 'Elle arrive après ta réponse. Elle dit pourquoi, en quelques mots.'],
    ['#outils', 'Le compteur', 'Touche − ou + pour changer le nombre. Le dessin suit.'],
    ['#ans .agir', el => mot(el), 'Quand ton dessin est prêt, touche ici pour le faire vérifier. Si ce n’est pas ça, tu réessaies.'],
    ['#ans button', 'Une réponse', 'Touche la réponse que tu penses juste. Une erreur ne bloque rien : l’explication arrive.'],
    ['#next', el => mot(el), 'Passe à la suite.'],
    /* ── régler la page ── */
    ['#reglFermer', 'Terminé', 'Referme les réglages. La page repart avec tes nombres.'],
    ['#reglDefaut', 'Valeurs de départ', 'Remet les nombres prévus au début.'],
    ['#reglCorps .rb button', el => /^Moins/.test(lab(el)) ? 'Moins' : 'Plus', el => (/^Moins/.test(lab(el)) ? 'Enlève 1 à ce nombre : « ' : 'Ajoute 1 à ce nombre : « ') + mot(el.closest('.rligne').querySelector('span') || el).slice(0, 40) + ' ».'],
    ['#reglCorps output', 'Le nombre choisi', 'Le nombre que tu as réglé. Change-le avec − et +.'],
    ['#reglCorps .rligne', el => 'Régler « ' + mot(el.querySelector('label, small, b, .rnom') || el).slice(0, 30) + ' »', 'Change ce nombre avec − et +. La page se redessine avec lui.'],
    ['#regl', 'Régler cette page', 'Ici, tu changes les nombres de l’exercice.', {t:false}],
    /* ── la fin d'un chapitre ── */
    ['#finTitre', 'Chapitre fini', 'Le chapitre est terminé. En dessous : ce que tu sais faire maintenant.', {t:false}],
    ['#finListe', 'Ce que tu sais', 'La liste de ce que tu sais faire maintenant. La dernière ligne : où ça sert dans ta vie.'],
    ['#finBtns button', el => mot(el), el => /suivant|Chapitre \d/i.test(mot(el)) ? 'Ouvre le chapitre d’après.' : /accueil/i.test(mot(el)) ? 'Revient à la liste des chapitres.' : /refai|rejou|encore|recommenc/i.test(mot(el)) ? 'Rejoue ce chapitre, avec d’autres nombres.' : 'Touche pour continuer.'],
    /* ── la boîte à outils ── */
    ['#tiroirFermer', 'Fermer', 'Referme la boîte à outils.'],
    ['#tliste .tout', el => { const o = OUTILS.find(o => o.id === el.dataset.outil); return o ? o.t : 'Un outil'; }, el => { const o = OUTILS.find(o => o.id === el.dataset.outil); return (o ? o.d + ' ' : '') + 'Touche pour l’ouvrir.'; }],
    ['#tliste > h3, #tliste > .rayon, #tliste > small', 'Un rayon', 'Les outils sont rangés par rayons. En haut : ceux qui vont avec ta page.', {t:false}],
    ['#lienOutils', 'Les outils suivent la leçon', 'Allumé : un outil prend tout seul les nombres de ta page. Éteint : tu le règles toi-même.'],
    ['#allerTable', 'Les outils seuls', 'Cache la leçon. Il ne reste que tes outils, côte à côte.'],
    ['#toutFermer', 'Tout fermer', 'Ferme tous les outils ouverts.'],
    ['#tableOutils', 'Outils', 'Ouvre la boîte à outils.'], ['#tableRetour', 'Revenir à la leçon', 'Remontre la leçon. Tes outils restent ouverts.'],
    ['#tablevide', 'La table des outils', 'Aucun outil ouvert. Ouvre la boîte à outils pour en poser un.', {t:false}],
    ['#tiroir', 'La boîte à outils', 'Tous les outils. Touche un outil : il s’ouvre.', {t:false}],
    /* ── une fenêtre d'outil ── */
    ['.fpoig', 'La poignée', 'Tire vers le haut pour agrandir les outils. Vers le bas pour les réduire.'],
    ['.fnom', el => 'L’onglet « ' + lab(el) + ' »', 'Un outil ouvert. Touche son onglet pour le voir.'],
    ['.fplus', 'Un autre outil', 'Ouvre la boîte pour ajouter un outil.'], ['.fhaut', 'Agrandir', 'Donne plus de place aux outils.'], ['.fbas', 'Réduire', 'Donne plus de place à la leçon.'],
    ['.fx, .ferme', 'Fermer l’outil', 'Ferme cet outil. Tu le retrouves dans la boîte à outils.'],
    ['.fbar button[data-mv]', 'Déplacer', 'Déplace cette fenêtre d’un cran, à gauche ou à droite.'],
    ['.fbar', el => { const o = outilDe(el); return o ? o.t : 'La leçon'; }, 'La barre de la fenêtre. Attrape-la pour déplacer la fenêtre.'],
    ['.fsuit', 'L’outil et la leçon', 'Dit si l’outil suit ta page. « Parie d’abord » : il attend ta réponse, pour ne pas la souffler.'],
    ['.octl .st', el => { const s2 = el.querySelector('small'); return 'Le compteur « ' + (s2 ? mot(s2) : '') + ' »'; }, el => { const s2 = el.querySelector('small'), k = s2 ? mot(s2) : '', o = outilDe(el); return 'Règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || 'ce nombre') + '. Touche − ou +. Le dessin suit.'; }],
    ['[aria-label^="Glisser le nombre du bas"]', el => lab(el).includes('gauche') ? 'Vers la gauche' : 'Vers la droite', 'Décale le nombre du bas d’une colonne. Pour mettre les virgules l’une sous l’autre.'],
    ['.octl .st button', el => /^Moins/.test(lab(el)) ? 'Moins' : 'Plus', el => { const k = lab(el).split(' : ').slice(1).join(' : '), o = outilDe(el); return (/^Moins/.test(lab(el)) ? 'Enlève 1. ' : 'Ajoute 1. ') + 'Ce compteur règle ' + (ST[(o ? o.id : '') + ':' + k] || ST[k] || 'ce nombre') + '.'; }],
    ['.octl input, .fen input, #feuille input', el => 'Écrire « ' + (lab(el) || 'un nombre') + ' »', 'Écris ton nombre ici, avec le clavier. Le dessin suit.'],
    ['.octl .seg button', el => '« ' + mot(el) + ' »', el => SEG[mot(el)] || 'Un choix. Touche-le : le dessin change.'],
    ['.octl .champ', el => 'Écrire « ' + mot(el).replace(/€$/, '').trim() + ' »', 'Écris ton nombre ici, avec le clavier. Le dessin suit.'],
    ['.octl button, .otxt button, .ob > button, .recol button', el => lab(el).split(' : ')[0], el => { const l = lab(el), m = PT.find(([r]) => r.test(l)); return m ? m[1] : null; }],
    ['.ovisu', el => { const o = outilDe(el); return o ? 'Le dessin de l’outil' : 'Le dessin'; }, el => { const o = outilDe(el); return (o && DES[o.id]) || 'Le dessin de l’outil. Il change quand tu changes les nombres.'; }],
    ['.otxt', 'Ce que dit l’outil', 'L’outil écrit ici, en chiffres, ce que montre son dessin.'],
    ['.fen[data-id]:not(#fenLecon)', el => { const o = outilDe(el); return o ? o.t : 'Un outil'; }, el => { const o = outilDe(el); return (o ? o.d + ' ' : '') + 'Change ses nombres : le dessin suit.'; }, {t:false}],
    ['#feuille', 'Les outils', 'Tes outils ouverts. La leçon reste au-dessus.', {t:false}],
    /* ── les grandes zones, en dernier recours ── */
    ['#home', 'L’accueil', 'Tous les chapitres, du plus simple au plus avancé. Touche un chapitre pour l’ouvrir.', {t:false, z:true}],
    ['#play', 'La leçon', 'En haut : le dessin. Au milieu : la question. En bas : les réponses.', {t:false, z:true}],
    ['#fin', 'La fin du chapitre', 'Ce que tu sais faire maintenant, et la suite.', {t:false, z:true}]
  ];
  const GEN = ['button, [role=button], a, input, select, summary', el => lab(el).slice(0, 40) || 'Un bouton', el => 'Ce bouton : ' + (lab(el) || 'une action') + '.', {g:true}];
  const txt = (v, el) => typeof v === 'function' ? v(el) : v;
  /* à qui appartient ce qu'on a touché ? */
  const resous = cible => { for(let el = cible; el && el.nodeType === 1 && el !== document.documentElement; el = el.parentElement){ if(el.closest && el.id === 'aideUI') return null;
      for(const L of REG){ if(el.matches(L[0])){ const t = txt(L[2], el); if(t) return {el, L, nom:txt(L[1], el), txt:t}; } }
      if(el.matches(GEN[0])) return {el, L:GEN, nom:txt(GEN[1], el), txt:txt(GEN[2], el)}; }
    return null; };

  /* ───────── l'interface : zones, anneau, bulle, barre ───────── */
  const zones = h('div', {id:'aideZones', 'aria-hidden':'true'}), anneau = h('div', {id:'aideAnneau', 'aria-hidden':'true'}), fleche = h('i', {id:'aideFleche', 'aria-hidden':'true'}),
    bNom = h('b', {id:'aideNom'}), bTxt = h('p', {id:'aideTxt'}), bNum = h('span', {id:'aideNum'}), bPrec = h('button', {id:'aidePrec', type:'button', 'aria-label':'Bulle précédente'}, '‹'), bSuiv = h('button', {id:'aideSuiv', type:'button'}, 'Suivant ›'),
    bOk = h('button', {id:'aideOk', type:'button'}, 'J’ai compris'), bEssai = h('button', {id:'aideEssai', type:'button'}, 'Montre-moi'),
    pTour = h('div', {id:'aidePas'}, bPrec, bNum, bSuiv), pIntro = h('div', {id:'aideIntro'}, bOk, bEssai),
    bulle = h('div', {id:'aideBulle', role:'status', 'aria-live':'polite'}, fleche, bNom, bTxt, pTour, pIntro),
    barTxt = h('span', {id:'aideDis'}, QUOI), barTour = h('button', {id:'aideTourB', type:'button'}, 'Le tour'), barFin = h('button', {id:'aideFin', type:'button', 'aria-label':'Fermer l’aide'}, 'Fermer'),
    barre2 = h('div', {id:'aideBarre'}, h('b', {class:'aidePt', 'aria-hidden':'true'}, '?'), barTxt, barTour, barFin), UI = h('div', {id:'aideUI', hidden:''}, zones, anneau, bulle, barre2);
  document.body.append(UI);
  const vp = () => ({w:document.documentElement.clientWidth, hh:window.innerHeight});
  const boite = el => { const r = el.getBoundingClientRect(), V = vp(), x = Math.max(4, r.left), y = Math.max(4, r.top); return {x, y, w:Math.max(8, Math.min(V.w - 4, r.right) - x), hh:Math.max(8, Math.min(V.hh - 4, r.bottom) - y), vide:r.width < 2 || r.height < 2 || r.bottom < 2 || r.top > V.hh - 2 || r.right < 2 || r.left > V.w - 2}; };
  /* visible, et pas caché sous une autre couche (un tiroir, une fenêtre) */
  const dessus = el => { const b = boite(el); if(b.vide) return false; const c = getComputedStyle(el); if(c.visibility === 'hidden' || c.display === 'none') return false;
    return [[.5, .5], [.2, .3], [.8, .7]].some(([fx, fy]) => { /* la bulle de l'aide ne compte pas : elle peut passer devant */ const t = document.elementsFromPoint(b.x + b.w*fx, b.y + b.hh*fy).find(x => !x.closest('#aideUI')); return t && (t === el || el.contains(t) || t.contains(el) && (el.disabled || resous(t) && resous(t).el === el)); }); };
  const dit = t => { if(!save.voix || !window.speechSynthesis || TEST && !location.search.includes('voix')) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(voixMots(t)); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); } catch(e){} };
  const pose = (el, nom, t, mode) => { AIDE.el = el; bNom.textContent = nom; bTxt.innerHTML = typoT(t); pTour.hidden = mode !== 'tour'; pIntro.hidden = mode !== 'intro'; bulle.hidden = anneau.hidden = false; place(); dit(nom + '. ' + t); };
  const place = () => { const el = AIDE.el; if(!el || !el.isConnected){ bulle.hidden = anneau.hidden = true; return; } const b = boite(el), V = vp();
    anneau.style.transform = `translate(${b.x - 4}px, ${b.y - 4}px)`; anneau.style.width = b.w + 8 + 'px'; anneau.style.height = b.hh + 8 + 'px';
    bulle.style.maxWidth = Math.min(340, V.w - 16) + 'px'; const bw = bulle.offsetWidth, bh = bulle.offsetHeight, bas = barre2.classList.contains('haut') ? 0 : barre2.offsetHeight + 10, haut = barre2.classList.contains('haut') ? barre2.offsetHeight + 10 : 0;
    const sous = b.y + b.hh + 14 + bh <= V.hh - 8 - bas, sur = b.y - 14 - bh >= 8 + haut, y = sous ? b.y + b.hh + 14 : sur ? b.y - 14 - bh : Math.max(8 + haut, Math.min(V.hh - bh - 8 - bas, b.y + b.hh/2 - bh/2)),
      x = Math.max(8, Math.min(V.w - bw - 8, b.x + b.w/2 - bw/2));
    bulle.style.transform = `translate(${x}px, ${y}px)`; bulle.classList.toggle('sur', !sous && sur); bulle.classList.toggle('dans', !sous && !sur); fleche.style.left = Math.max(16, Math.min(bw - 30, b.x + b.w/2 - x - 7)) + 'px'; };
  /* la barre se met en haut quand la chose expliquée est tout en bas */
  const barreOu = () => {};
  /* toutes les choses expliquées, visibles en ce moment */
  const visibles = tour => { const R = [], vu = new Set(); for(const L of REG){ if(tour && L[3] && L[3].t === false) continue; let n = 0; /* dans le tour : une chose de chaque sorte. Mais le contenu d'un outil (son dessin, ses compteurs) est montré dans chaque outil ouvert. */ const parOutil = tour && /^\.(octl|ovisu|otxt)/.test(L[0]), faits = new Set();
      for(const el of document.querySelectorAll(L[0])){ if(vu.has(el) || el.closest('#aideUI') || !dessus(el)) continue; const r = resous(el); if(!r || r.el !== el) continue; if(parOutil){ const f = el.closest('.fen, #feuille'); if(faits.has(f)) continue; faits.add(f); } vu.add(el); R.push(r); if(!parOutil && ++n >= (tour ? 1 : 40)) break; } }
    return R; };
  /* Avec une souris : pas de traits partout. Un seul, sous le pointeur : il suit la souris. Au doigt : tout ce qui s'explique est entouré. */
  let survol = null;
  const dessine = () => { if(!AIDE.on) return; zones.textContent = '';
    if(souris){ if(survol && survol.isConnected && survol !== AIDE.el){ const b = boite(survol); if(!b.vide) zones.append(h('i', {class:'survol', style:`transform:translate(${b.x - 2}px, ${b.y - 2}px);width:${b.w + 4}px;height:${b.hh + 4}px`})); } if(AIDE.el) place(); return; }
    const V = visibles(false).filter(r => !(r.L[3] && r.L[3].z)); /* une boîte qui contient déjà des choses entourées n'est pas entourée : moins de traits, même aide */ for(const r of V){ if(V.some(x => x.el !== r.el && r.el.contains(x.el))) continue; const b = boite(r.el); zones.append(h('i', {style:`transform:translate(${b.x - 2}px, ${b.y - 2}px);width:${b.w + 4}px;height:${b.hh + 4}px`})); } if(AIDE.el) place(); };
  let rafD = 0; const redessine = () => { cancelAnimationFrame(rafD); rafD = requestAnimationFrame(dessine); };
  const explique = cible => { const r = resous(cible); if(!r) return; AIDE.tour = null; barreOu(r.el); pose(r.el, r.nom, r.txt, 'un'); };
  /* ───────── le tour : la bulle va d'une chose à l'autre, de haut en bas ───────── */
  const pas = k => { const T = AIDE.tour; if(!T) return; T.k = Math.max(0, Math.min(T.L.length - 1, k)); const r = T.L[T.k]; if(!r.el.isConnected || !dessus(r.el)){ if(T.k < T.L.length - 1) return pas(T.k + 1); return finTour(); }
    bNum.textContent = (T.k + 1) + ' sur ' + T.L.length; bPrec.disabled = T.k === 0; bSuiv.textContent = T.k === T.L.length - 1 ? 'Fini' : 'Suivant ›'; barreOu(r.el); pose(r.el, r.nom, r.txt, 'tour'); };
  const finTour = () => { AIDE.tour = null; AIDE.el = null; bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI; };
  const tour = () => { /* fenêtre par fenêtre (de gauche à droite, ou de haut en bas), et dans chaque fenêtre de haut en bas. Jusqu'au bout : pas de limite. */ const ou = el => { const c = el.closest('.fen, #feuille, #tiroir, #regl, #vGrand, #lieChoix'); return c ? boite(c) : {x:0, y:0}; }, ordre = (a, c) => Math.abs(a.y - c.y) > 18 ? a.y - c.y : a.x - c.x;
    const L = visibles(true).map(r => ({r, b:boite(r.el), g:ou(r.el)})).sort((a, c) => Math.abs(a.g.x - c.g.x) > 40 ? a.g.x - c.g.x : Math.abs(a.g.y - c.g.y) > 40 ? a.g.y - c.g.y : ordre(a.b, c.b)).map(x => x.r); if(!L.length) return; AIDE.tour = {L, k:0}; barTxt.textContent = 'Le tour de cet écran.'; pas(0); };
  bulle.onclick = e => { if(e.target.closest('button') || AIDE.intro) return; if(AIDE.tour) return; AIDE.el = null; bulle.hidden = anneau.hidden = true; };
  bSuiv.onclick = () => { const T = AIDE.tour; if(!T) return; T.k >= T.L.length - 1 ? finTour() : pas(T.k + 1); }; bPrec.onclick = () => AIDE.tour && pas(AIDE.tour.k - 1); barTour.onclick = tour; barFin.onclick = () => aideBascule(false);
  /* ───────── entrer, sortir ───────── */
  let horloge = 0;
  window.aideBascule = force => { const on = force === undefined ? !AIDE.on : !!force; if(AIDE.intro) finIntro(); if(on === AIDE.on) return; AIDE.on = on; UI.hidden = !on; document.documentElement.classList.toggle('aide', on); barre2.hidden = false;
    document.querySelectorAll('.aideB').forEach(b => b.setAttribute('aria-pressed', String(on))); AIDE.el = AIDE.tour = null; bulle.hidden = anneau.hidden = true; barre2.classList.remove('haut'); barTxt.textContent = QUOI;
    clearInterval(horloge); if(on){ if(window.speechSynthesis) speechSynthesis.cancel(); dessine(); horloge = setInterval(dessine, 700); dit(QUOI); } else { zones.textContent = ''; if(window.speechSynthesis) speechSynthesis.cancel(); } };
  /* En mode aide, rien ne se déclenche : on arrête le toucher avant qu'il arrive au bouton, et on explique à la place. (Faire défiler la page reste possible.) */
  const aMoi = e => e.target.closest && e.target.closest('#aideBulle, #aideBarre, .aideB');
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'dblclick', 'contextmenu'].forEach(ev => window.addEventListener(ev, e => { if(AIDE.intro && !aMoi(e) && ev === 'pointerdown') finIntro(); if(aMoi(e)){ /* toucher l'aide ne ferme pas un panneau ouvert dessous */ e.stopImmediatePropagation(); return; } if(!AIDE.on) return; e.stopImmediatePropagation(); if((ev === 'pointerdown' || ev === 'mousedown') && e.target.closest('input, select, textarea, label')) e.preventDefault(); }, true));
  window.addEventListener('pointermove', e => { if(!AIDE.on || !souris || e.pointerType === 'touch') return; const r = aMoi(e) ? null : resous(eteint(e) || e.target), el = r && !(r.L[3] && r.L[3].z) ? r.el : null; if(el !== survol){ survol = el; redessine(); } }, true);
  /* Un bouton éteint ne reçoit pas le toucher : on le retrouve sous le doigt. */
  const eteint = e => [...document.querySelectorAll('button:disabled, input:disabled')].find(b => { if(b.closest('#aideUI') || !e.target.contains(b)) return false; const r = b.getBoundingClientRect(); return r.width > 2 && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
  window.addEventListener('click', e => { if(!AIDE.on || aMoi(e)) return; e.preventDefault(); e.stopImmediatePropagation(); explique(eteint(e) || e.target); }, true);
  window.addEventListener('keydown', e => { if(e.key === 'Escape' && (AIDE.on || AIDE.intro)){ e.stopImmediatePropagation(); AIDE.intro ? finIntro() : aideBascule(false); return; } if(!AIDE.on) return;
    if(AIDE.tour && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')){ e.preventDefault(); e.stopPropagation(); e.key === 'ArrowRight' ? bSuiv.click() : bPrec.click(); return; }
    if((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement !== document.body && !aMoi({target:document.activeElement})){ e.preventDefault(); e.stopPropagation(); explique(document.activeElement); } }, true);
  window.addEventListener('resize', redessine); document.addEventListener('scroll', redessine, true);
  /* ───────── la première fois : une seule bulle, sur le bouton « ? » ───────── */
  const finIntro = () => { if(!AIDE.intro) return; AIDE.intro = false; document.documentElement.classList.remove('aideIntro'); if(!AIDE.on){ UI.hidden = true; AIDE.el = null; } barre2.hidden = false; };
  const intro = () => { const b = [...document.querySelectorAll('.aideB')].find(dessus); if(!b || AIDE.on) return false; AIDE.intro = true; UI.hidden = false; barre2.hidden = true; zones.textContent = ''; document.documentElement.classList.add('aideIntro');
    pose(b, 'Besoin d’aide ?', 'Touche ce bouton « ? ». Puis touche ce que tu veux comprendre : un bouton, un dessin, un outil.', 'intro'); return true; };
  bOk.onclick = finIntro; bEssai.onclick = () => { finIntro(); aideBascule(true); tour(); };
  /* ───────── poser les boutons « ? » et « Lecture facile » ───────── */
  $('home').prepend(aideBouton('coin')); $('tete').insertBefore(aideBouton(), $('voix')); $('fin').prepend(aideBouton('coin')); document.querySelector('#tiroir .ttete').insertBefore(aideBouton(), $('tiroirFermer')); $('tablebar').append(aideBouton());
  const lectB = h('button', {id:'lectB', class:'pilule', type:'button', 'aria-pressed':'false'}, h('b', {'aria-hidden':'true'}, 'Aa'), ' Lecture facile'), lect = () => { document.documentElement.classList.toggle('lectFacile', !!save.lect); lectB.setAttribute('aria-pressed', String(!!save.lect)); };
  lectB.onclick = () => { save.lect = !save.lect; garde(); lect(); }; document.querySelector('#home .ouvreBoite').after(lectB); lect();
  /* L'appareil garde-t-il quelque chose ? Sinon la bulle d'accueil reviendrait à chaque ouverture : à la place, le bouton de l'accueil porte son nom, « ? Aide ». */
  const memoire = (() => { try { const k = 'parts-virgules-essai'; localStorage.setItem(k, '1'); const ok = localStorage.getItem(k) === '1'; localStorage.removeItem(k); return ok; } catch(e){ return false; } })();
  if(!memoire){ const b = document.querySelector('#home .aideB'); b.classList.add('mot'); b.append(h('span', null, 'Aide')); document.documentElement.classList.add('sansMemoire'); }
  AIDE.depart = () => { if(!memoire) return; if(save.aideVue || TEST && !location.search.includes('intro')) return; setTimeout(() => { if(intro()){ save.aideVue = 1; garde(); } }, 700); };
  if(TEST) setTimeout(() => window.__P && Object.assign(window.__P, {AIDE, aide:{REG, resous, visibles, tour, intro, explique, gen:r => r.L === GEN, zone:r => !!(r.L[3] && r.L[3].z)}}), 0);
}

/* ═════════ DÉMARRER (et retrouver sa place si la page se recharge après une mise à jour) ═════════ */
function demarre(d){ d = d || {}; accueil(); AIDE.depart();
  try { if(d.etats && typeof d.etats === 'object') Object.assign(etats, d.etats); (d.outils || []).forEach(o => fenOutil(o.id, o.lieu === 'table' ? 'table' : 'ici')); vueTable = !!d.table; if(d.feuille){ if(ORD.includes(d.feuille.etat)) FE.etat = d.feuille.etat; FE.h = Number(d.feuille.h) || 0; if(ouverts.some(o => o.id === d.feuille.actif)) FE.actif = d.feuille.actif; }
    const nomCh = d.cid || ANCIENS[d.ci], ci = CH.findIndex(C => C.id === nomCh), C = CH[ci];
    if(C && d.ecran === 'play'){ const k = C.scenes.findIndex(X => X.id === (d.pid !== undefined ? d.pid : d.i | 0)); jouer(ci, k < 0 ? C.scenes.length : k); } else if(C && d.ecran === 'fin') fin(ci); } catch(e){}
  range(); }
if(TEST) Object.assign(window.__P, {OUTILS, fenOutil, fermeOutil, ouverts, range, etats, FE, suis, modeF, POUR, vue:t => { vueTable = !!t; range(); }});
try { window.claude?.hot?.snapshot?.(() => ({ecran:ici.ecran, ci:ici.ci, i:ici.i, cid:CH[ici.ci] && CH[ici.ci].id, pid:CH[ici.ci] && CH[ici.ci].scenes[ici.i] ? CH[ici.ci].scenes[ici.i].id : 'defi', table:vueTable, outils:ouverts.map(o => ({id:o.id, lieu:o.lieu})), etats, feuille:{etat:FE.etat, h:FE.h, actif:FE.actif}})); } catch(e){}
window.claude?.hot?.ready ? window.claude.hot.ready(demarre) : demarre(window.claude?.hot?.data ?? {});

