const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}}); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  const m = () => p.evaluate(() => JSON.stringify({cls:document.documentElement.className, body:document.body.className, w:document.body.getBoundingClientRect().width, home:document.getElementById('home').getBoundingClientRect().width, app:[...document.body.children].filter(e => !e.hidden).map(e => e.id + ':' + Math.round(e.getBoundingClientRect().width))}));
  console.log(await m()); await p.click('#lectB'); await p.waitForTimeout(300); console.log(await m());
  await b.close(); })();
