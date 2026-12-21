const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
  const L = await p.evaluate(() => __P.CH.map((c, i) => `${i + 1} | ${c.id} | ${c.t || c.titre || ''} | ${c.s || c.sous || ''} | pages ${(c.sc || c.scenes || c.pages || []).length}`)); console.log(L.join('\n'));
  console.log(await p.evaluate(() => Object.keys(__P.CH[0]).join(',')));
  console.log(await p.evaluate(() => [...document.querySelectorAll('#chaps .chap')].map(x => x.innerText.replace(/\n/g, ' · ')).join('\n'))); await b.close(); })();
