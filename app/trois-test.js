// Les 3 corrections : la pastille « vues cachées », les noms sous les icônes, la ligne d'état des outils.
const { chromium } = require('playwright');
let bon = 0, rate = 0; const ok = (c, m) => { if(c) bon++; else { rate++; console.log('RATÉ :', m); } };
(async () => { const b = await chromium.launch();
  const ouvrePage = async (w, hh, touch) => { const c = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1}); const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e.stack || e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); return {c, p, errs}; };
  const st = (p, id) => p.evaluate(id => { const e = document.querySelector(`.fen[data-id=${id}] .fsuit`); return !e || e.hidden || !e.offsetParent ? null : {e:e.dataset.e, t:e.querySelector('span').textContent, b:e.querySelector('button') ? e.querySelector('button').textContent : ''}; }, id);
  for(const [W, H] of [[414, 720], [375, 667]]){ const nom = W + '×' + H, {c, p, errs} = await ouvrePage(W, H, true), att = t => p.waitForTimeout(t || 150), tape = async sel => { await (typeof sel === 'string' ? p.locator(sel).first() : sel).tap(); await att(); };
    // 2. les noms sous les icônes
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500);
    const D = await p.evaluate(() => { const K = document.getElementById('lieDock'), B = [...K.querySelectorAll('.dv')]; return {n:B.length, f:parseFloat(getComputedStyle(B[0].querySelector('span')).fontSize), rangs:new Set(B.map(x => Math.round(x.getBoundingClientRect().top))).size,
      coupe:B.filter(x => x.querySelector('span').scrollWidth > x.clientWidth + 1).length, deb:K.scrollWidth > K.clientWidth + 1}; });
    ok(D.f >= (W < 400 ? 11 : 12), nom + ' : noms des vues plus gros (12 px ; 11 px sur petit téléphone) → ' + D.f); ok(D.rangs === 1 && !D.deb && !D.coupe, nom + ' : la barre des vues tient sur un rang, rien de coupé → ' + JSON.stringify(D));
    if(W === 414) await p.screenshot({path:'vues5/dock-' + W + '.png'});
    // la barre la plus chargée (chapitre « vie » : 5 vues + 2 boutons)
    await p.evaluate(() => { __P.scene(23, 0); }); await att(500);
    const D2 = await p.evaluate(() => { const K = document.getElementById('lieDock'), B = [...K.querySelectorAll('.dv')]; return {vis:!!K.offsetParent, n:B.length, rangs:new Set(B.map(x => Math.round(x.getBoundingClientRect().top))).size, deb:K.scrollWidth > K.clientWidth + 1, m:(() => { const M = document.getElementById('milieu'); return M.scrollHeight - M.clientHeight; })()}; });
    ok(!D2.vis || (!D2.deb && D2.rangs <= 2), nom + ' : barre du brevet → ' + JSON.stringify(D2));
    if(W === 414) await p.screenshot({path:'vues5/dock-brevet-' + W + '.png'});
    // 1. la pastille
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500);
    ok(!(await p.locator('#lieCache').isVisible()), nom + ' : pas de pastille quand les vues ont la place');
    await p.evaluate(() => { __P.fenOutil('tableau', 'ici'); __P.range(); }); await att(300);
    ok(!(await p.locator('#lie').isVisible()) && await p.locator('#lieCache').isVisible(), nom + ' : feuille à moitié → vues cachées, la pastille le dit');
    const T = await p.locator('#lieCache').textContent(); ok(/2 vues cachées/.test(T), nom + ' : la pastille compte les vues → ' + T);
    const R = await p.evaluate(() => { const a = document.getElementById('lieCache').getBoundingClientRect(), C = document.getElementById('cadre').getBoundingClientRect(); let touche = 0;
      document.querySelectorAll('#scene *').forEach(x => { if(x.children.length || !x.getBBox) return; const r = x.getBoundingClientRect(); if(r.width && r.height && r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top) touche++; }); return {touche, dans:a.right <= C.right && a.top >= C.top, h:a.height}; });
    const R2 = await p.evaluate(() => { const a = document.getElementById('lieCache').getBoundingClientRect(), s = document.getElementById('scene').getBoundingClientRect(), q = document.getElementById('ask').getBoundingClientRect(), n = document.querySelector('#ans button, #next').getBoundingClientRect(); return {sous:a.top >= s.bottom - 1, sc:Math.round(s.height), ask:q.height > 0 && q.bottom <= n.top + 1}; });
    ok(R.touche === 0 && R.dans && R2.sous && R2.ask, nom + ' : la pastille est sous le dessin, la question reste visible → ' + JSON.stringify(R) + JSON.stringify(R2));
    await p.screenshot({path:'vues5/pastille-' + W + '.png'});
    let s = await st(p, 'tableau'); ok(s && s.e === 'oui' && /Suit la leçon\s: 1$/.test(s.t), nom + ' : l’outil dit « Suit la leçon : 1 » → ' + JSON.stringify(s));
    await tape('#lieCache'); let f = await p.evaluate(() => __P.FE.etat); ok(f === 'bas' && await p.locator('#lie').isVisible() && !(await p.locator('#lieCache').isVisible()), nom + ' : toucher la pastille → feuille réduite, les vues reviennent → ' + f);
    await p.screenshot({path:'vues5/pastille-apres-' + W + '.png'});
    // 3. la ligne d'état
    await tape('.fnom'); await att(200);
    await tape('#ans button'); const parts = p.locator('#scene .part'); await tape(parts.nth(0)); await tape(parts.nth(1)); await tape(parts.nth(2)); await att(250);
    s = await st(p, 'tableau'); ok(s && s.e === 'oui' && /Suit la leçon\s: 3\/10/.test(s.t), nom + ' : 3 parts prises → « Suit la leçon : 3/10 » → ' + JSON.stringify(s));
    await p.screenshot({path:'vues5/etat-suit-' + W + '.png'});
    await tape('.fen[data-id=tableau] .ttab td[data-k]'); await att(250); s = await st(p, 'tableau');
    ok(s && s.e === 'moi' && /Tu as changé/.test(s.t) && /Reprendre 3\/10/.test(s.b), nom + ' : on touche l’outil → « Tu as changé l’outil » + Reprendre → ' + JSON.stringify(s));
    await p.screenshot({path:'vues5/etat-change-' + W + '.png'});
    await tape('.fen[data-id=tableau] .fsuit button'); await att(250); s = await st(p, 'tableau'); const e = await p.evaluate(() => __P.etats.tableau);
    ok(s && s.e === 'oui' && e.u === 0 && e.d === 3, nom + ' : Reprendre → l’outil reprend 3/10 → ' + JSON.stringify(s) + JSON.stringify(e));
    // un outil qui ne peut pas montrer ce nombre (« Plus que 1 » va jusqu'aux huitièmes)
    await p.evaluate(() => { __P.fenOutil('entiers', 'ici'); __P.range(); }); await att(300); s = await st(p, 'entiers');
    ok(s && s.e === 'non' && /Ne peut pas montrer 3\/10/.test(s.t), nom + ' : outil qui ne peut pas → il le dit → ' + JSON.stringify(s));
    await p.screenshot({path:'vues5/etat-nepeut-' + W + '.png'});
    const dbd = await p.evaluate(() => { const e = document.querySelector('.fen[data-id=entiers] .fsuit'); return e.scrollWidth > e.clientWidth + 1; }); ok(!dbd, nom + ' : la ligne d’état ne déborde pas');
    // un outil sans suivi
    await p.evaluate(() => { __P.fenOutil('glisse', 'ici'); __P.range(); }); await att(300); s = await st(p, 'glisse'); ok(s && s.e === 'non' && /Ne suit pas la leçon/.test(s.t), nom + ' : outil sans suivi → il le dit → ' + JSON.stringify(s));
    // lien coupé
    await p.evaluate(() => { __P.FE.actif = 'tableau'; __P.range(); document.getElementById('lienOutils').click(); }); await att(300); s = await st(p, 'tableau');
    ok(s && /Lien coupé/.test(s.t) && s.b === 'Relier', nom + ' : lien coupé → il le dit, avec « Relier » → ' + JSON.stringify(s));
    await tape('.fen[data-id=tableau] .fsuit button'); await att(300); s = await st(p, 'tableau'); ok(s && s.e === 'oui' && await p.evaluate(() => !__P.save.lie.off), nom + ' : Relier → l’outil suit de nouveau → ' + JSON.stringify(s));
    // un pari : l'outil attend, et le dit
    await p.evaluate(() => { __P.scene(4, 0); }); await att(500); const pari = await p.evaluate(() => __P.lie.pari); s = await st(p, 'tableau');
    if(pari) ok(s && /Parie d’abord/.test(s.t), nom + ' : pendant un pari → « Parie d’abord » → ' + JSON.stringify(s)); else console.log('   (page 0 du chapitre 4 : pas de pari, état =', JSON.stringify(s), ')');
    // en grand : la leçon est cachée, pas de ligne
    await p.evaluate(() => { __P.scene(4, 1); }); await att(400); await p.evaluate(() => { __P.FE.etat = 'haut'; __P.range(); }); await att(250); s = await st(p, 'tableau'); ok(s === null, nom + ' : outil en grand → pas de ligne d’état → ' + JSON.stringify(s));
    // le défi : rien
    await p.evaluate(() => { __P.FE.etat = 'mi'; __P.range(); __P.defiSeul(4); }); await att(500); s = await st(p, 'tableau'); ok(s === null && !(await p.locator('#lieCache').isVisible()), nom + ' : défi → ni ligne d’état ni pastille → ' + JSON.stringify(s));
    ok(!errs.length, nom + ' : aucune erreur → ' + errs.join(' | ')); await c.close(); }
  /* PC : fenêtres côte à côte */
  { const {c, p, errs} = await ouvrePage(1280, 800, false), att = t => p.waitForTimeout(t || 150);
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500); await p.evaluate(() => { __P.fenOutil('carre', 'ici'); __P.fenOutil('arrondir', 'ici'); __P.range(); }); await att(400);
    let s = await st(p, 'carre'); ok(s && s.e === 'oui', 'PC : le carré suit → ' + JSON.stringify(s)); s = await st(p, 'arrondir'); ok(s && s.e === 'non', 'PC : « Arrondir » dit qu’il ne suit pas → ' + JSON.stringify(s));
    ok(!(await p.locator('#lieCache').isVisible()) && await p.locator('#lie').isVisible(), 'PC : les vues restent, pas de pastille');
    await p.locator('.fen[data-id=carre] .st button').first().click(); await att(300); s = await st(p, 'carre'); const ec = await p.evaluate(() => __P.etats.carre.n);
    ok(s && s.e === 'moi' && ec !== 100, 'PC : on règle le carré → « Tu as changé l’outil » → ' + JSON.stringify(s) + ' n=' + ec);
    await p.locator('.fen[data-id=carre] .fsuit button').click(); await att(300); s = await st(p, 'carre'); ok(s && s.e === 'oui' && await p.evaluate(() => __P.etats.carre.n) === 100, 'PC : Reprendre → le carré reprend le nombre → ' + JSON.stringify(s));
    // une vue qu'on touche : l'outil suit l'essai, et le dit
    await p.evaluate(() => { __P.scene(4, 3); }); await att(500); const av = await st(p, 'carre'); await p.locator('#lieVues .vue[data-vue=carre] .vpas.p').click(); await att(300); s = await st(p, 'carre'); const lb = await p.evaluate(() => !!__P.lie.libre);
    ok(s && av && s.t !== av.t && (lb ? /Suit ton essai/.test(s.t) : /Suit la leçon/.test(s.t)), 'PC : on touche « + » dans une vue → l’outil suit, et dit quoi (essai : ' + lb + ') → ' + JSON.stringify(av) + ' → ' + JSON.stringify(s));
    await p.screenshot({path:'vues5/pc.png'}); ok(!errs.length, 'PC : aucune erreur → ' + errs.join(' | ')); await c.close(); }
  /* téléphone couché */
  { const {c, p, errs} = await ouvrePage(736, 414, true), att = t => p.waitForTimeout(t || 150);
    await p.evaluate(() => { __P.scene(4, 1); }); await att(500); await p.evaluate(() => { __P.fenOutil('tableau', 'ici'); __P.range(); }); await att(400);
    const s = await st(p, 'tableau'), v = {lie:await p.locator('#lie').isVisible(), cache:await p.locator('#lieCache').isVisible()}; ok(s && s.e === 'oui', 'couché : l’outil dit qu’il suit → ' + JSON.stringify(s)); ok(v.lie !== v.cache, 'couché : les vues sont là, ou la pastille le dit → ' + JSON.stringify(v));
    await p.screenshot({path:'vues5/couche.png'});
    if(v.cache){ await p.locator('#lieCache').tap(); await att(350); ok(await p.locator('#lie').isVisible() && !(await p.locator('#lieCache').isVisible()), 'couché : toucher la pastille → les vues reviennent'); await p.screenshot({path:'vues5/couche-apres.png'}); }
    ok(!errs.length, 'couché : aucune erreur → ' + errs.join(' | ')); await c.close(); }
  console.log(bon + ' bons, ' + rate + ' ratés'); await b.close(); })();
