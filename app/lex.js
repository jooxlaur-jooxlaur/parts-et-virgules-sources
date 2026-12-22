
/* ═════════ SECTION 17 : LES MOTS ═════════
   Un mot du métier (fraction, tiers, encadrer…) est souligné en pointillé dans la consigne et dans la boîte. On le touche : sa définition s'ouvre,
   en phrases courtes, avec un petit dessin quand il aide. Tous les mots sont aussi rangés dans « 📖 Les mots » sur l'accueil. */
const LEXD = { /* petits dessins : f(svg) dans un repère 200 × 70 */
  b: (n, k) => g => { const F = barre({x:20, y:12, w:160, h:44, n}); F.parts.forEach((p, i) => prendre(p, i < k)); g.append(F.g); },
  pz: (n, k) => g => { const F = pizza({cx:100, cy:35, r:31, n}); F.parts.forEach((p, i) => prendre(p, i < k)); g.append(F.g); },
  deux: (n1, k1, n2, k2) => g => { const A = barre({x:8, y:14, w:80, h:40, n:n1}), B = barre({x:112, y:14, w:80, h:40, n:n2}); A.parts.forEach((p, i) => prendre(p, i < k1)); B.parts.forEach((p, i) => prendre(p, i < k2)); g.append(A.g, B.g, tx(100, 42, '=', 'etiq', 22)); },
  ligne: (a, b, pts) => g => { g.append(s('line', {x1:14, y1:38, x2:186, y2:38, stroke:'var(--encre)', 'stroke-width':2})); for(let v = a; v <= b; v++){ const x = 14 + 172*(v - a)/(b - a); g.append(s('line', {x1:x, y1:31, x2:x, y2:45, stroke:'var(--encre)', 'stroke-width':2}), tx(x, 62, String(v).replace('-', '−'), 'etiq', 13)); }
    (pts || []).forEach(v => g.append(s('circle', {cx:14 + 172*(v - a)/(b - a), cy:38, r:6, fill:'var(--haut)'}))); } };
const LEX = [
  ['fraction', 'fractions?', 'Une fraction', 'Deux nombres, l’un sur l’autre. Celui du bas dit en combien de parts égales on coupe. Celui du haut dit combien de parts on prend.', LEXD.b(4, 3)],
  ['numerateur', 'numérateurs?', 'Le numérateur', 'Le nombre du haut d’une fraction. Il dit combien de parts on prend.', LEXD.b(4, 3)],
  ['denominateur', 'dénominateurs?', 'Le dénominateur', 'Le nombre du bas d’une fraction. Il dit en combien de parts égales on coupe.', LEXD.b(4, 3)],
  ['moitie', 'moitiés?', 'La moitié', 'Tu coupes en 2 parts égales. Une des deux, c’est la moitié. On dit aussi : un demi.', LEXD.b(2, 1)],
  ['demi', 'demi(?:e|s|es)?', 'Un demi', 'Tu coupes en 2 parts égales. Une part, c’est un demi. C’est la moitié.', LEXD.b(2, 1)],
  ['tiers', 'tiers', 'Un tiers', 'Tu coupes en 3 parts égales. Une part, c’est un tiers.', LEXD.b(3, 1)],
  ['quart', 'quarts?', 'Un quart', 'Tu coupes en 4 parts égales. Une part, c’est un quart.', LEXD.pz(4, 1)],
  ['dixieme', 'dixièmes?', 'Un dixième', 'Tu coupes en 10 parts égales. Une part, c’est un dixième. Avec une virgule, il s’écrit 0,1.', LEXD.b(10, 1)],
  ['centieme', 'centièmes?', 'Un centième', 'Tu coupes en 100 parts égales. Une part, c’est un centième : 0,01. Un centime, c’est un centième d’euro.'],
  ['millieme', 'millièmes?', 'Un millième', 'Tu coupes en 1 000 parts égales. Une part, c’est un millième : 0,001. Un gramme, c’est un millième de kilo.'],
  ['entier', 'enti(?:er|ers|ère|ères)', 'Entier', 'Un nombre entier n’a pas de morceau : 0, 1, 2, 3, et la suite. Une chose entière : toute la pizza, pas une part.', LEXD.pz(1, 1)],
  ['unite', 'unités?', 'L’unité', 'Le 1 entier : 1 pizza, 1 litre, 1 euro. Tout le reste se compte par rapport à lui.', LEXD.pz(1, 1)],
  ['encadrer', 'encadr(?:er|e|es|ent|é|ement)', 'Encadrer', 'Trouver le nombre entier juste avant, et celui juste après. Exemple : 9/2 est entre 4 et 5.', LEXD.ligne(3, 6, [4.5])],
  ['recouper', 'recoup(?:er|e|es|é|ée|ées|és|ent)', 'Recouper', 'Couper chaque part en parts plus petites, toutes égales. La quantité prise ne change pas. Son nom change : 1/2 devient 2/4.', LEXD.deux(2, 1, 4, 2)],
  ['recoller', 'recoll(?:er|e|es|é|ée|ées|és|ent)', 'Recoller', 'Remettre des parts ensemble, par paquets égaux. La quantité ne change pas : 2/4 redevient 1/2.', LEXD.deux(4, 2, 2, 1)],
  ['simplifier', 'simplifi(?:er|e|es|é|ée|ées|és|ent)', 'Simplifier', 'Écrire la même quantité avec des nombres plus petits. 6/8 devient 3/4.', LEXD.deux(8, 6, 4, 3)],
  ['repere', 'repères?', 'Un repère', 'Un nombre facile qui sert à comparer les autres : la moitié, ou 1 entier.'],
  ['virgule', 'virgules?', 'La virgule', 'Elle sépare deux zones. À gauche : les unités entières. À droite : les morceaux plus petits que 1.'],
  ['decimal', 'décima(?:l|le|les|ux)', 'Un nombre décimal', 'Un nombre qui peut s’écrire avec une virgule, comme 2,5.'],
  ['chiffre', 'chiffres?', 'Un chiffre', 'Un des dix signes : 0 1 2 3 4 5 6 7 8 9. Le nombre 25 s’écrit avec deux chiffres.'],
  ['arrondir', 'arrondi(?:r|s|e|es|t|ssent)?', 'Arrondir', 'Remplacer un nombre par un nombre proche et plus simple. 3,8 est tout près de 4.', LEXD.ligne(3, 4, [3.8])],
  ['pourcentage', 'pourcentages?', 'Un pourcentage', 'Une fraction sur 100. 25 %, c’est 25 parts sur 100.'],
  ['proportion', 'proportion(?:s|nel|nels|nelle|nelles|nalité)?', 'La proportion', 'Deux quantités qui grandissent ensemble, du même nombre de fois. 2 fois plus de farine : 2 fois plus de gâteaux.'],
  ['reduction', 'réductions?', 'Une réduction', 'Le prix baisse. Une réduction de 20 % : on enlève 20 parts sur 100 du prix.'],
  ['inverse', 'inverses?', 'L’inverse', 'On retourne la fraction : l’inverse de 2/3, c’est 3/2. Un nombre fois son inverse, ça fait 1.'],
  ['oppose', 'opposés?', 'L’opposé', 'Le même nombre, de l’autre côté de zéro. L’opposé de 3, c’est −3.', LEXD.ligne(-3, 3, [-3, 3])],
  ['negatif', 'négati(?:f|fs|ve|ves)', 'Négatif', 'Plus petit que zéro. Il s’écrit avec un signe moins : −3. Comme −3 degrés en hiver.', LEXD.ligne(-3, 3, [-2])],
  ['relatif', 'relati(?:f|fs)', 'Un nombre relatif', 'Un nombre avec son signe : plus (au-dessus de zéro) ou moins (en dessous).', LEXD.ligne(-3, 3, [-2, 2])],
  ['exposant', 'exposants?', 'L’exposant', 'Le petit nombre écrit en haut à droite. Il dit combien de fois on multiplie : 10³ = 10 × 10 × 10.'],
  ['puissance', 'puissances?', 'Une puissance', 'Un nombre multiplié plusieurs fois par lui-même. 10³ est une puissance de 10.'],
  ['litre', 'litres?', 'Un litre', 'Une mesure pour les liquides. Une grande brique de lait contient 1 litre.'],
  ['kilo', 'kilos?|kilogrammes?', 'Un kilo', '1 kilo, c’est 1 000 grammes. Un paquet de sucre pèse 1 kilo.']
].map(([k, re, t, d, f]) => ({k, re:new RegExp('(^|[^\\p{L}])(' + re + ')(?![\\p{L}])', 'iu'), t, d, f}));
/* un chapitre ajoute ses mots, où qu'il soit dans le fichier : lexAjoute('centieme', 'centièmes?', 'Un centième', 'Une part quand on coupe en 100.', ['b', 10, 1]) — le dessin est facultatif : ['b', n, k] tablette, ['pz', n, k] pizza, ['ligne', a, b, [points]] */
function lexAjoute(k, re, t, d, f){ (window.__lexPlus = window.__lexPlus || []).push([k, re, t, d, f]); lexVide(); }
function lexVide(){ let L, D; try { L = LEX; D = LEXD; } catch(e){ return; }
  (window.__lexPlus || []).splice(0).forEach(([k, re, t, d, f]) => { if(L.some(x => x.k === k)) return; L.push({k, re:new RegExp('(^|[^\\p{L}])(' + re + ')(?![\\p{L}])', 'iu'), t, d, f:Array.isArray(f) && D[f[0]] ? D[f[0]](...f.slice(1)) : typeof f === 'function' ? f : undefined}); }); }
lexVide();
/* souligne les mots connus dans un bloc : un mot une seule fois par bloc, 2 mots au plus, jamais dans une fraction ni un bouton */
function lexique(el){ if(!el || !el.firstChild) return; const pris = new Set(); let reste = 2;
  const W = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode:n => n.parentNode.closest('.fr, .lexm, button, .verd, .sg, .trou') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT}), T = []; while(W.nextNode()) T.push(W.currentNode);
  for(const n of T){ if(reste <= 0) break; let node = n;
    for(const L of LEX){ if(reste <= 0) break; if(pris.has(L.k)) continue; const m = L.re.exec(node.nodeValue); if(!m) continue;
      const deb = m.index + m[1].length, mot = node.splitText(deb); mot.splitText(m[2].length);
      const sp = h('span', {class:'lexm', role:'button', tabindex:'0', 'data-mot':L.k}); mot.parentNode.replaceChild(sp, mot); sp.append(mot); pris.add(L.k); reste--; break; } } }
function ouvreMot(k){ const L = LEX.find(x => x.k === k); if(!L) return; fermeMot();
  const x = h('button', {class:'qx', 'aria-label':'Fermer'}, '✕'), carte = h('div', {id:'motCarte', role:'dialog', 'aria-label':L.t}, h('div', {class:'qtete'}, h('h2', null, L.t), x));
  if(L.f){ const sv = s('svg', {viewBox:'0 0 200 70', class:'motDessin', 'aria-hidden':'true'}); try { L.f(sv); carte.append(sv); } catch(e){} }
  (L.d.match(/[^.!?…]+[.!?…]+/g) || [L.d]).forEach(ph => carte.append(h('p', {html:nb(ph.trim()).replace(/(\d+)\/(\d+)/g, (_, a, b) => fr(+a, +b))})));
  x.onclick = fermeMot; const fond = h('div', {id:'motFond'}); fond.onclick = fermeMot; document.body.append(fond, carte); x.focus();
  if(save.voix && window.speechSynthesis && (!TEST || location.search.includes('voix'))) try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(L.t + '. ' + L.d); u.lang = 'fr-FR'; u.rate = .92; speechSynthesis.speak(u); } catch(e){} }
function fermeMot(){ ['motCarte', 'motFond'].forEach(i => { const e = $(i); if(e) e.remove(); }); }
document.addEventListener('click', e => { const m = e.target.closest && e.target.closest('.lexm'); if(m){ e.preventDefault(); e.stopPropagation(); ouvreMot(m.dataset.mot); } }, true);
document.addEventListener('keydown', e => { if(e.key === 'Escape') fermeMot(); else if((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('lexm')){ e.preventDefault(); ouvreMot(e.target.dataset.mot); } });
/* « 📖 Les mots » : toute la liste, sur l'accueil */
function ouvreMots(){ const anc = $('qui'); if(anc) anc.remove(); const fond = h('div', {id:'qui', role:'dialog', 'aria-modal':'true', 'aria-label':'Les mots'}), carte = h('div', {class:'qcarte'}), x = h('button', {class:'qx', 'aria-label':'Fermer'}, '✕'); fond.append(carte); document.body.append(fond);
  x.onclick = () => fond.remove(); fond.onclick = e => { if(e.target === fond) fond.remove(); };
  carte.append(h('div', {class:'qtete'}, h('h2', null, 'Les mots'), x), h('p', {class:'qsous'}, 'Touche un mot : il s’explique. Dans les leçons, ces mots sont soulignés en pointillé.'));
  const L = h('div', {class:'lesMots'}); LEX.slice().sort((a, b) => a.t.replace(/^(Une?|L[ae’]|La|Le|Les)\s*/i, '').localeCompare(b.t.replace(/^(Une?|L[ae’]|La|Le|Les)\s*/i, ''), 'fr')).forEach(M => { const b = h('button', null, M.t); b.onclick = () => ouvreMot(M.k); L.append(b); }); carte.append(L); }
(() => { const b = h('button', {id:'motsB', class:'pilule', type:'button'}, h('span', {'aria-hidden':'true'}, '📖'), ' Les mots'); b.onclick = ouvreMots; const o = document.querySelector('#home .ouvreBoite'); if(o){ const bande = h('div', {id:'pilules'}); o.before(bande); bande.append(o, b); const l = $('lectB'); if(l) bande.append(l); } })();
if(TEST) Object.assign(window.__P, {LEX, lexique, ouvreMot});
