const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}});
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => ({outils:Object.keys(__P.OUTILS).length ? (Array.isArray(__P.OUTILS) ? __P.OUTILS.map(o => o.id) : Object.keys(__P.OUTILS)) : 0, FE:JSON.stringify(__P.FE), P:Object.keys(__P), modeF:String(__P.modeF).slice(0, 300), ch:__P.CH.map(c => c.id + ':' + (c.pages ? c.pages.length : c.etapes ? c.etapes.length : '?')).join(' ')})));
  await b.close(); })();
