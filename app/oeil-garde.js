const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({viewport:{width:414, height:896}}), p = await c.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const n = await p.evaluate(() => __P.CH[2].scenes.length); await p.evaluate(n => { __P.jouer(2, n - 1); }, n); await p.waitForTimeout(300); await p.locator('#next').click();
  for(let i = 0; i < 10; i++){ await p.waitForFunction(i => __P.S().q === i && document.querySelectorAll('#ans button:not([disabled])').length === 2, i); const bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${bon}"]`).click(); }
  await p.waitForFunction(() => __P.S().q === 'fin'); const a = await p.evaluate(() => [document.getElementById('ask').textContent, JSON.stringify(__P.save.oeil), localStorage.getItem('parts-virgules').includes('"oeil":{"egal":10}')]);
  await p.reload(); await p.waitForTimeout(400); const r = await p.evaluate(() => JSON.stringify(__P.save.oeil)); console.log(JSON.stringify(a), '· après rechargement :', r, r === '{"egal":10}' ? 'OK' : 'RATÉ'); await b.close(); })();
