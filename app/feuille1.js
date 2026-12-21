// Captures : le tiroir, la feuille d'outils (réduite, moitié, grande), téléphone couché, tablette, PC.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const [nom, w, hh, touch] of [['tel', 414, 720, true], ['pay', 896, 414, true], ['tab', 768, 1024, true], ['pc', 1280, 800, false]]){
    const ctx = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
    await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(900);
    await p.locator('#nav .ouvreBoite').click(); await p.waitForTimeout(250); await p.screenshot({path:`shots/f-${nom}-1tiroir.png`});
    await p.locator('#tliste .tout.reco[data-outil=tableau]').click(); await p.waitForTimeout(400); await p.screenshot({path:`shots/f-${nom}-2un.png`});
    await p.locator(nom === 'pc' || nom === 'tab' ? '#nav .ouvreBoite' : '.fplus').click(); await p.waitForTimeout(250); await p.locator('#tliste .tout:not(.reco)[data-outil=convert]').click(); await p.waitForTimeout(400); await p.screenshot({path:`shots/f-${nom}-3deux.png`});
    const etat = await p.evaluate(() => ({mode:__P.FE.mode, etat:__P.FE.etat, actif:__P.FE.actif, e:JSON.stringify(__P.etats), D:JSON.stringify(__P.lie.D)})); console.log(nom, JSON.stringify(etat));
    if(nom === 'tel' || nom === 'pay'){ await p.locator('.fbas').click(); await p.waitForTimeout(300); await p.screenshot({path:`shots/f-${nom}-4bas.png`});
      await p.locator('.fhaut').click(); await p.locator('.fhaut').click(); await p.waitForTimeout(300); await p.screenshot({path:`shots/f-${nom}-5haut.png`}); }
    console.log(nom, errs.length ? errs : 'aucune erreur'); await ctx.close(); }
  await b.close(); })();
