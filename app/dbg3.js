const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({viewport:{width:414, height:720}, hasTouch:true, isMobile:true}); const p = await c.newPage();
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const CI = await p.evaluate(() => Object.fromEntries(__P.CH.map((C, i) => [C.id, i])));
  await p.evaluate(ci => { __P.scene(ci, 2); }, CI.division); await p.waitForTimeout(500); await p.screenshot({path:'shots/d3-a.png'});
  await p.evaluate(ci => { __P.scene(ci, 2); }, CI.addfrac); await p.waitForTimeout(500); await p.screenshot({path:'shots/d3-b.png'}); await b.close(); })();
