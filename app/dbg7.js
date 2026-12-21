const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({viewport:{width:414,height:720}})).newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  await p.evaluate(() => { __P.scene(20, 2); }); await p.waitForTimeout(500);
  const bon = await p.evaluate(() => String(__P.S().bon)); await p.locator(`#ans button[data-v="${bon}"]`).click(); await p.waitForTimeout(900);
  console.log(await p.evaluate(() => { const sv = document.getElementById('scene'); return sv.getAttribute('viewBox') + ' | ' + [...sv.querySelectorAll('text')].map(t => t.textContent + '@' + t.getAttribute('y') + ':' + getComputedStyle(t).display + ':' + getComputedStyle(t).opacity).join(' ; ') + ' | bbox ' + JSON.stringify(sv.getBBox()); }));
  await p.screenshot({path:'pl11/dbg7.png'}); await p.waitForTimeout(1500); console.log(await p.evaluate(() => document.getElementById('scene').getAttribute('viewBox') + ' ' + document.getElementById('scene').className.baseVal)); await p.screenshot({path:'pl11/dbg7b.png'}); await b.close(); })();
