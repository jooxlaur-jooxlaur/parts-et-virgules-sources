const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:375, height:667}}); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); const ci = +process.argv[2];
  const n = await p.evaluate(ci => __P.CH[ci].scenes.length, ci);
  await p.evaluate(([ci, i]) => { __P.jouer(ci, i); }, [ci, n - 1]); await p.waitForTimeout(400); await p.locator('#next').click(); await p.waitForTimeout(300);
  for(let i = 0; i < 10; i++){ await p.waitForTimeout(250); const e = await p.evaluate(() => ({q:__P.S().q, bon:__P.S().bon, ans:[...document.querySelectorAll('#ans button')].map(x => x.textContent + (x.disabled ? '(off)' : '')), ask:document.getElementById('ask').textContent})); console.log(i, JSON.stringify(e)); if(e.bon) await p.locator(`#ans button[data-v="${e.bon}"]`).click(); }
  await b.close(); })();
