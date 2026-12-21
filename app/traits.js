const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const f of ['sauvegardes/parts-et-virgules-aide-25-chapitres.html', 'parts-et-virgules.html']){ const p = await b.newPage({viewport:{width:1280,height:800}});
    await p.goto('file:///home/user/jeu-fractions/' + f + '?test'); await p.waitForTimeout(600);
    await p.evaluate(() => { __P.scene(4, 1); __P.fenOutil('parts', 'ici'); __P.fenOutil('droite', 'ici'); __P.range(); }); await p.waitForTimeout(700);
    await p.evaluate(() => aideBascule(true)); await p.waitForTimeout(900); const n = await p.evaluate(() => document.querySelectorAll('#aideZones i').length);
    await p.evaluate(() => __P.aide.tour()); await p.waitForTimeout(300); console.log(f.split('/').pop(), ': traits', n, '· tour', await p.evaluate(() => __P.AIDE.tour.L.length)); await p.close(); }
  await b.close(); })();
