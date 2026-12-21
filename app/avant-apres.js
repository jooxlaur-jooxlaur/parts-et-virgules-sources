const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const [nom, F] of [['avant', '/home/user/jeu-fractions/sauvegardes/parts-et-virgules-voix-pastille-carre100.html'], ['apres', '/home/user/jeu-fractions/parts-et-virgules.html']])
    for(const [W, H, ids] of [[414, 720, ['carre']], [1280, 800, ['carre', 'droite', 'tableau', 'convert']]]){ const c = await b.newContext({viewport:{width:W, height:H}, deviceScaleFactor:2}), p = await c.newPage();
      await p.goto('file://' + F + '?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(400);
      for(const id of ids){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); __P.range(); }, id); await p.waitForTimeout(250); }
      await p.waitForTimeout(400); await p.screenshot({path:`aa-${nom}-${W}.png`}); await c.close(); }
  await b.close(); })();
