const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERROR', e.stack || String(e))); p.on('console', m => { if(m.type()==='error') console.log('CONSOLE', m.text()); });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(800); console.log('chapitres', await p.locator('.chap').count()); await b.close(); })();
