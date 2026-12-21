const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 720 } });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { __P.scene(2, 9); }); await p.waitForTimeout(500);
  await p.evaluate(() => { __P.S().at.gagne(); }); await p.locator('#ans button.agir').click(); await p.waitForTimeout(400);
  console.log(await p.evaluate(() => { const t = document.querySelector('.ptrait text'); if(!t) return 'pas de trait'; const c = getComputedStyle(t); return [c.stroke, c.strokeWidth, c.fill, c.fontSize, c.fontWeight, c.strokeDasharray, t.getAttribute('class'), t.outerHTML].join(' | '); }));
  await b.close(); })();
