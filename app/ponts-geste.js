// les vrais gestes : toucher la droite, toucher les parts, les touches du tableau, glisser sur le carré. Et le retour Oui / Non du Coup d'œil (au vrai rythme).
const { chromium } = require('playwright');
let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? 'ok   ' : 'RATÉ ') + t); };
(async () => { const b = await chromium.launch(); const errs = [];
  for(const [W, H, tac] of [[414, 896, true], [1280, 800, false]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:tac, isMobile:tac, deviceScaleFactor:1}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
    const va = async ci => { const n = await p.evaluate(ci => __P.CH[ci].scenes.length, ci); await p.evaluate(([ci, i]) => { __P.jouer(ci, i); }, [ci, n - 2]); await p.waitForTimeout(350); };
    const at = () => p.evaluate(() => { const A = __P.S().at; return A ? [A.n(), A.k(), A.ok()] : null; });
    const pt = async (sel, fx, fy) => { const r = await p.locator(sel).boundingBox(); return [r.x + r.width*fx, r.y + r.height*fy]; };
    const touche = async (x, y) => { if(tac) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await p.waitForTimeout(60); };
    const T = `${W}px `;
    // 1. droite libre (chapitre 2 : 3/5) : + jusqu'à 5, puis toucher le 3e trait
    await va(1); for(let i = 0; i < 4; i++) await p.locator('#plus').click(); let r = await p.locator('.pligne .pl-axe').boundingBox(), x0 = r.x + r.width*0, y = r.y + r.height/2;
    const tr = await p.evaluate(() => [...document.querySelectorAll('.pligne .pl-trait')].map(t => { const R = t.getBoundingClientRect(); return [R.x + R.width/2, R.y + R.height/2]; }));
    dit(tr.length === 6, T + 'droite : 5 pas → 6 traits (' + tr.length + ')'); await touche(tr[3][0], tr[3][1]); let a = await at(); dit(a && a[0] === 5 && a[1] === 3 && a[2], T + 'droite : toucher le 3e trait → 3/5, juste ' + JSON.stringify(a));
    // toucher l'exemple ne bouge pas le curseur
    const ex = await pt('.pdes', .9, .5); await touche(ex[0], ex[1]); a = await at(); dit(a && a[1] === 3, T + 'droite : toucher l’exemple ne change rien ' + JSON.stringify(a));
    // glisser le curseur jusqu'à 1
    await p.mouse.move(tr[3][0], tr[3][1]); await p.mouse.down(); await p.mouse.move(tr[5][0], tr[5][1], {steps:6}); await p.mouse.up(); a = await at(); dit(a && a[1] === 5, T + 'droite : glisser jusqu’à 1 → 5/5 ' + JSON.stringify(a));
    await touche(tr[3][0], tr[3][1]); await p.locator('#ans button.agir').click(); await p.waitForTimeout(200); dit(await p.evaluate(() => __P.S().bon === 'o0'), T + 'droite : validé → la 1re phrase arrive');
    dit(await p.evaluate(() => document.getElementById('lie').hidden && __P.lie.moi), T + 'les vues liées se taisent sur cette page');
    // 2. tablette libre (chapitre 1 : 1/4)
    await va(0); for(let i = 0; i < 3; i++) await p.locator('#plus').click(); await p.locator('.pcib .part').nth(2).click({force:true}); a = await at(); dit(a && a[0] === 4 && a[1] === 1 && a[2], T + 'tablette : couper en 4, toucher une part → 1/4 ' + JSON.stringify(a));
    await p.locator('.pcib .part').nth(0).click({force:true}); a = await at(); dit(a && a[1] === 2 && !a[2], T + 'tablette : 2 parts → pas juste ' + JSON.stringify(a));
    await p.locator('#ans button.agir').click(); await p.waitForTimeout(150); const h1 = await p.evaluate(() => document.getElementById('ask').textContent); dit(/Pas encore|compte/i.test(h1), T + 'tablette : 1re aide sans la réponse → « ' + h1.slice(0, 60) + ' »');
    // même quantité mais autre découpe : pas une faute, on demande la découpe de l'exemple
    for(let i = 0; i < 4; i++) await p.locator('#plus').click(); await p.evaluate(() => { const A = __P.S().at; }); const np = await p.locator('.pcib .part').count();
    for(let i = 0; i < np; i++){ const pr = await p.locator('.pcib .part').nth(i).evaluate(x => x.classList.contains('pris')); if(pr !== (i < 2)) await p.locator('.pcib .part').nth(i).click({force:true}); }
    a = await at(); await p.locator('#ans button.agir').click(); await p.waitForTimeout(150); const h2 = await p.evaluate(() => document.getElementById('ask').textContent); dit(np === 8 && /Même quantité/.test(h2), T + 'tablette : 2/8 pour 1/4 → « ' + h2.slice(0, 60) + ' » ' + JSON.stringify(a));
    // 3. tableau (chapitre 5 : 0,3) : les touches + et −, et toucher la case
    await va(4); const bt = p.locator('.ptab .pbt'); dit(await bt.count() === 4, T + 'tableau : 4 touches'); await bt.nth(2).click(); await bt.nth(2).click(); await p.locator('.ptab .pcel').nth(1).click(); a = await at(); dit(a && a[0] === 10 && a[1] === 3 && a[2], T + 'tableau : + + puis toucher la case → 0,3 ' + JSON.stringify(a));
    await bt.nth(3).click(); a = await at(); dit(a && a[1] === 2, T + 'tableau : − → 0,2 ' + JSON.stringify(a)); await bt.nth(0).click(); a = await at(); dit(a && a[1] === 12, T + 'tableau : + sur les unités → 1,2 ' + JSON.stringify(a));
    const tb = await bt.nth(0).boundingBox(); dit(tb.height >= 30 && tb.width >= 60, T + `tableau : touche de ${Math.round(tb.width)}×${Math.round(tb.height)} px`);
    // 4. carré de 100 (chapitre 10 : 3/4) : glisser, puis + et −
    await va(9); const cr = await p.locator('.pcar .pcadre').boundingBox(); await p.mouse.move(cr.x + cr.width*.05, cr.y + cr.height*.95); await p.mouse.down(); await p.mouse.move(cr.x + cr.width*.75, cr.y + cr.height*.95, {steps:10}); await p.mouse.up(); a = await at(); dit(a && a[1] === 80, T + 'carré : glisser en bas jusqu’à la 8e colonne → 80 ' + JSON.stringify(a));
    await touche(cr.x + cr.width*.75, cr.y + cr.height*.45); a = await at(); dit(a && a[1] === 75 && a[2], T + 'carré : toucher le 5e carreau de la 8e colonne → 75, juste ' + JSON.stringify(a));
    await p.locator('#plus').click(); a = await at(); dit(a && a[1] === 76, T + 'carré : + → 76 ' + JSON.stringify(a)); await p.locator('#moins').click(); await p.locator('#ans button.agir').click(); await p.waitForTimeout(200); dit(await p.evaluate(() => __P.S().bon === 'o0'), T + 'carré : validé → phrase');
    // 5. les outils attendent pendant « Refais-le ici »
    await va(1); await p.evaluate(() => { __P.fenOutil('droite', 'ici'); }); await p.waitForTimeout(300); const st = await p.evaluate(() => { const e = document.querySelector('.fsuit'); return e ? e.textContent : ''; }); dit(/À toi d’abord/.test(st), T + 'outil ouvert : « ' + st + ' »'); await p.evaluate(() => { __P.fermeOutil('droite'); });
    await c.close(); }
  // 6. Coup d'œil au vrai rythme : le Oui / Non s'affiche, puis la paire suivante arrive toute seule
  const c = await b.newContext({viewport:{width:414, height:896}, hasTouch:true, isMobile:true}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent'); await p.waitForTimeout(300); const n = await p.evaluate(() => __P.CH[2].scenes.length); await p.evaluate(n => { __P.jouer(2, n - 1); }, n); await p.waitForTimeout(400);
  await p.waitForFunction(() => !document.getElementById('next').disabled); await p.locator('#next').click(); await p.waitForFunction(() => __P.S().q === 0 && document.querySelectorAll('#ans button:not([disabled])').length === 2);
  let bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${bon}"]`).click(); await p.waitForTimeout(250); let v = await p.evaluate(() => { const t = document.querySelector('#scene .overd'); return t ? t.textContent : ''; }); dit(v === 'Oui', 'Coup d’œil : bonne réponse → « ' + v + ' »'); await p.screenshot({path:'ponts1/oeil-oui.png'});
  await p.waitForFunction(() => __P.S().q === 1 && document.querySelectorAll('#ans button:not([disabled])').length === 2, null, {timeout:4000}); dit(true, 'Coup d’œil : la paire suivante arrive toute seule');
  bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${bon === 'p' ? 'n' : 'p'}"]`).click(); await p.waitForTimeout(250); v = await p.evaluate(() => { const t = document.querySelector('#scene .overd'); return t ? t.textContent : ''; }); dit(v === 'Non', 'Coup d’œil : mauvaise réponse → « ' + v + ' », sans explication'); await p.screenshot({path:'ponts1/oeil-non.png'});
  dit(!(await p.evaluate(() => document.getElementById('note').textContent)), 'Coup d’œil : pas de texte d’explication pendant la série');
  await c.close(); console.log(`\n${ok} ok, ${ko} ratés · erreurs de page : ${errs.length}`, errs.slice(0, 3)); await b.close(); })().catch(e => { console.log('ÉCHEC', e.message); process.exit(1); });
