const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:800}});
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(600);
  await p.evaluate(() => { __P.scene(4, 1); __P.fenOutil('parts', 'ici'); __P.fenOutil('droite', 'ici'); __P.range(); }); await p.waitForTimeout(700);
  await p.evaluate(() => { aideBascule(true); __P.aide.tour(); }); await p.waitForTimeout(300);
  const L = await p.evaluate(() => __P.AIDE.tour.L.map(r => { const c = r.el.closest('.fen, #feuille'); const q = r.el.getBoundingClientRect(); return (c ? Math.round(c.getBoundingClientRect().left) : '—') + ' · y' + Math.round(q.top) + ' · ' + r.nom; }));
  console.log(L.length + ' bulles'); console.log(L.join('\n'));
  await b.close(); })();
