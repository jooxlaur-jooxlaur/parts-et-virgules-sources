const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(600);
  console.log(JSON.stringify(await p.evaluate(() => __P.CH.map((c, i) => i + ':' + c.id + ':' + c.scenes.length)))); await b.close(); })();
