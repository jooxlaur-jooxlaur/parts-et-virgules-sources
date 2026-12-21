const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}});
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  const ci = await p.evaluate(() => __P.CH.findIndex(c => c.id === 'addfrac'));
  await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, 3]); await p.waitForTimeout(500);
  const bon = await p.evaluate(() => String(__P.S().bon)); const faux = await p.evaluate(bon => [...document.querySelectorAll('#ans button')].map(x => x.dataset.v).find(v => v !== bon), bon);
  await p.click(`#ans button[data-v="${faux}"]`); await p.waitForTimeout(600);
  console.log(await p.evaluate(() => { const M = document.getElementById('milieu'); return JSON.stringify({M:M.clientHeight, sh:M.scrollHeight, sc:Math.round(document.getElementById('scene').getBoundingClientRect().height), top:Math.round(document.getElementById('scene').getBoundingClientRect().top), st:M.scrollTop}); }));
  await p.screenshot({path:'dbg13-faux.png'}); await b.close(); })();
