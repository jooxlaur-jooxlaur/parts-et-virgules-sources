const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}}); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(600);
  await p.evaluate(() => { aideBascule(true); __P.aide.tour(); }); await p.waitForTimeout(300);
  const t = () => p.evaluate(() => document.getElementById('aidePas').textContent + ' | tour=' + !!__P.AIDE.tour + ' k=' + (__P.AIDE.tour && __P.AIDE.tour.k));
  console.log(await t()); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); console.log(await t());
  await p.click('#aideSuiv'); await p.waitForTimeout(300); console.log(await t());
  await b.close(); })();
