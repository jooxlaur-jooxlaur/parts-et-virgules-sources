// captures : la page « 10 parts / Prends 3 parts » avec les vues liées, téléphone et PC
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const [nom, w, hh, touch] of [['tel', 414, 720, true], ['pc', 1280, 800, false], ['tab', 768, 1024, true], ['pay', 896, 414, true]]){
    const c = await b.newContext({viewport:{width:w, height:hh}, deviceScaleFactor:1, hasTouch:touch, isMobile:touch}); const p = await c.newPage();
    p.on('pageerror', e => console.log('PAGEERROR', nom, e.stack || String(e))); p.on('console', m => { if(m.type() === 'error') console.log('CONSOLE', nom, m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400);
    await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(300);
    await p.screenshot({path:`shots/v-${nom}-1.png`});
    await p.click('#ans button'); await p.waitForTimeout(300); await p.screenshot({path:`shots/v-${nom}-2.png`});
    // prendre 3 parts dans la leçon
    const parts = await p.$$('#scene .part'); for(let i = 0; i < 2; i++){ await parts[i].click(); } await p.waitForTimeout(200); await p.screenshot({path:`shots/v-${nom}-3.png`});
    console.log(nom, await p.evaluate(() => JSON.stringify({D:__P.lie.D, mot:document.getElementById('lieMot').textContent, r:!!__P.lie.recoit})));
    await b.newContext; await c.close(); }
  await b.close(); })();
