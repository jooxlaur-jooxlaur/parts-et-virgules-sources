const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const errs = [];
  for(const [w, hh, ids, ch] of [[1440, 900, ['ajouter', 'fois'], 'addfrac'], [1024, 768, ['relatifs'], 'relatifs'], [768, 1024, ['posee', 'solde'], 'addvirgule'], [414, 896, ['glisse'], 'fois10']]){
    const p = await (await b.newContext({viewport:{width:w, height:hh}, deviceScaleFactor:1})).newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(200);
    await p.evaluate(([ids, ch]) => { const ci = __P.CH.findIndex(c => c.id === ch); __P.scene(ci, 2); ids.forEach(id => __P.fenOutil(id, 'ici')); __P.range(); }, [ids, ch]); await p.waitForTimeout(500);
    await p.screenshot({path:`shots/cote-${w}.png`}); await p.close(); }
  const p = await (await b.newContext({viewport:{width:414, height:896}})).newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.evaluate(() => { __P.jouer(0, 0); }); await p.waitForTimeout(200); await p.locator('.ouvreBoite:visible').first().click(); await p.waitForTimeout(300); await p.screenshot({path:'shots/tiroir.png'});
  console.log('ERREURS :', errs.length ? errs : 'aucune'); await b.close(); })();
