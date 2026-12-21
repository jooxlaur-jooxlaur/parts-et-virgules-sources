const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => __P.CH.map((C, i) => i + ' ' + C.id + ' | ' + C.t + ' | ' + C.d + ' | ' + C.scenes.length + ' | sait: ' + JSON.stringify(C.sait)).join('\n'))); await b.close(); })();
