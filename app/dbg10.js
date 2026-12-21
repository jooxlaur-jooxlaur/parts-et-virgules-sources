const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}});
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  await p.evaluate(() => { __P.scene(1, 1); }); await p.waitForTimeout(400); await p.click('#play .ouvreBoite'); await p.waitForTimeout(400);
  console.log(await p.evaluate(() => document.getElementById('tliste').innerHTML.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').slice(0, 700)));
  console.log(await p.evaluate(() => [...document.querySelectorAll('#tliste *')].map(e => { const r = __P.aide.resous(e); return e.tagName + '.' + e.className + ' → ' + (r ? r.nom : '—'); }).slice(0, 12).join('\n')));
  await b.close(); })();
