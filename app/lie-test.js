// Les vues liées : la leçon → les vues, les vues → la leçon, le voile, le lien coupé, le défi sans vues, la sauvegarde.
const { chromium } = require('playwright');
let bon = 0, rate = 0; const ok = (c, m) => { if(c) bon++; else { rate++; console.log('RATÉ :', m); } };
(async () => { const b = await chromium.launch();
  for(const [nom, w, hh, touch] of [['tel', 414, 720, true], ['pc', 1280, 800, false]]){
    const c = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e.stack || e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
    const D = () => p.evaluate(() => JSON.stringify(__P.lie.D.map(q => [q.a, q.b]))), att = () => p.waitForTimeout(120);
    const tape = async sel => { const e = typeof sel === 'string' ? p.locator(sel).first() : sel; if(touch) await e.tap(); else await e.click(); await att(); };
    // 1. la page « Coupe en 10 / Prends 3 parts » (chapitre 5, page 2)
    await p.evaluate(() => { __P.scene(4, 1); }); await att();
    ok(await p.locator('#lie').isVisible(), nom + ' : les vues sont là');
    ok(await D() === '[[0,1]]', nom + ' : au départ 1 unité entière → ' + await D());
    ok((await p.locator('.vue[data-vue=tableau] .vcel.u').textContent()) === '1', nom + ' : le tableau montre 1 unité');
    ok(await p.locator('.vue[data-vue=carre] .vc.ent').count() === 10, nom + ' : le carré est tout colorié');
    await tape('#ans button'); ok(await D() === '[[0,10]]', nom + ' : coupé en 10 → ' + await D());
    ok((await p.locator('.vue[data-vue=tableau] .vcel.u').textContent()) === '1', nom + ' : toujours 1 unité');
    const parts = p.locator('#scene .part'); await tape(parts.nth(0)); await tape(parts.nth(1));
    ok(await D() === '[[2,10]]', nom + ' : 2 parts prises → ' + await D());
    ok((await p.locator('.vue[data-vue=tableau] .vcel.di').textContent()) === '2' && (await p.locator('.vue[data-vue=tableau] .vcel.u').textContent()) === '0', nom + ' : le tableau montre 0,2');
    ok(await p.locator('.vue[data-vue=carre] .vc.pris').count() === 2, nom + ' : 2 colonnes orange');
    // 2. une vue → la leçon : le « + » du tableau prend la 3e part, et la page avance
    await tape('.vue[data-vue=tableau] .vpas.p'); await p.waitForTimeout(200);
    ok(await p.locator('#scene .part.pris').count() === 3, nom + ' : le + du tableau prend une part dans la leçon');
    ok((await p.locator('#note').textContent()).includes('3 dixièmes'), nom + ' : la page avance (3 dixièmes)');
    await tape('#next');
    // 3. l'atelier « Prends 0,7 » : toucher le carré colorie la tablette de la leçon
    const sv = await p.evaluate(() => { const r = document.querySelector('.vue[data-vue=carre] .vcadre').getBoundingClientRect(); return {x:r.left, y:r.top, w:r.width, h:r.height}; });
    const pt = [sv.x + sv.w*0.65, sv.y + sv.h*0.5]; if(touch) await p.touchscreen.tap(pt[0], pt[1]); else await p.mouse.click(pt[0], pt[1]); await att();
    ok(await D() === '[[7,10]]', nom + ' : toucher la 7e colonne du carré → ' + await D());
    ok(await p.locator('#scene .part.pris').count() === 7, nom + ' : la leçon suit (7 parts)');
    await tape('.vue[data-vue=carre] .vpas.m'); ok(await p.locator('#scene .part.pris').count() === 6, nom + ' : le − du carré enlève une part');
    // 4. ouvrir la droite, fermer le carré
    await tape('.dv[data-vue=droite]'); ok(await p.locator('.vue[data-vue=droite]').count() === 1, nom + ' : la droite s’ouvre');
    ok(await p.evaluate(() => Object.keys(__P.lie.cartes).length <= __P.lie.max()), nom + ' : pas plus de vues que la place');
    await tape('.dv[data-vue=droite]'); ok(await p.locator('.vue[data-vue=droite]').count() === 0, nom + ' : la droite se réduit');
    ok(await p.evaluate(() => JSON.stringify(__P.save.lie.c.virgule.ouv)) !== undefined, nom + ' : le choix est gardé');
    // 5. couper le lien : les vues ne suivent plus, la leçon ne bouge plus
    await tape('#lieLien'); ok(await p.evaluate(() => __P.save.lie.off === true), nom + ' : lien coupé');
    if(!(await p.locator('.vue[data-vue=tableau]').count())) await tape('.dv[data-vue=tableau]');
    await tape('.vue[data-vue=tableau] .vpas.p'); ok(await p.locator('#scene .part.pris').count() === 6, nom + ' : lien coupé → la leçon ne bouge pas');
    ok(await D() === '[[7,10]]', nom + ' : mais les vues bougent → ' + await D());
    await tape('#lieLien'); ok(await D() === '[[6,10]]', nom + ' : lien remis → les vues reviennent à la leçon ' + await D());
    // 6. un pari : les vues sont voilées, puis répondent
    await p.evaluate(() => { __P.scene(4, 2); }); await att();
    ok(await p.locator('#lie.voile').count() === 1, nom + ' : pari → vues voilées');
    ok((await p.locator('#lieMot').textContent()).includes('Parie'), nom + ' : le mot le dit');
    ok(await p.locator('.vue[data-vue=tableau] .vpas.p').isDisabled(), nom + ' : pas de réglage pendant un pari');
    await tape('#ans button'); ok(await p.locator('#lie.voile').count() === 0, nom + ' : après le pari, le voile part');
    ok(await D() === '[[4,10]]', nom + ' : et les vues montrent 0,4 → ' + await D());
    // 7. une page sans prise : toucher une vue = « à toi », puis retour à la leçon
    await tape('.vue[data-vue=tableau] .vpas.p'); ok(await p.evaluate(() => !!__P.lie.libre) && await D() === '[[5,10]]', nom + ' : à toi → ' + await D());
    ok(await p.locator('#scene .part.pris').count() === 4, nom + ' : le dessin de la leçon ne change pas');
    await tape('.vretour'); ok(await D() === '[[4,10]]', nom + ' : retour à la leçon');
    // 8. deux quantités (comparer 0,9 et 1,2)
    await p.evaluate(() => { __P.scene(4, 5); }); await att(); await tape('#ans button');
    ok(await D() === '[[9,10],[12,10]]', nom + ' : deux nombres → ' + await D());
    ok(await p.locator('.vue[data-vue=tableau] .vtr').count() === 3, nom + ' : le tableau a deux lignes');
    // 9. le défi : pas de vues
    await p.evaluate(() => { __P.defiSeul(4); }); await att(); ok(!(await p.locator('#lie').isVisible()), nom + ' : défi → pas de vues');
    // 10. la ligne sans lecture : voilée jusqu'à la validation
    await p.evaluate(() => { __P.scene(3, 3); }); await att(); await p.evaluate(() => { const k = __P.lie.conf(); k.dock = ['droite', 'ecrit']; k.ouv = ['ecrit']; __P.lie.ecris(k); __P.lie.maj(); }); await att();
    ok(await p.locator('#lie.voile').count() === 0, nom + ' : ligne avec lecture → pas de voile');
    // 11. le choix des vues
    await tape('#liePlus'); ok(await p.locator('#lieChoix').isVisible(), nom + ' : le choix des vues s’ouvre');
    await tape('#lieChoix .tout >> nth=6'); ok(await p.evaluate(() => __P.lie.conf().dock.includes('bouteille')), nom + ' : la bouteille est ajoutée');
    ok(await p.locator('.vue[data-vue=bouteille]').count() === 1, nom + ' : et ouverte');
    await tape('#lieChoix .cpied .calme'); ok(await p.evaluate(() => !__P.lie.conf().perso), nom + ' : choix d’origine');
    await tape('#lieChoix .cpied .agir'); ok(await p.locator('#lieChoix').count() === 0, nom + ' : le choix se ferme');
    ok(!errs.length, nom + ' : erreurs → ' + errs.join(' | ')); await p.screenshot({path:`shots/lie-${nom}.png`}); await c.close(); }
  await b.close(); console.log(rate ? `${bon} bons, ${rate} ratés` : `Tout est bon (${bon} vérifications).`); })();
