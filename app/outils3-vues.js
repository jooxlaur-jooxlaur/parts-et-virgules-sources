const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  const ctx = await b.newContext({viewport:{width:1280, height:800}}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e))); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  await p.evaluate(() => { __P.etats.tableau = {u:2, d:3, c:4, m:7, niv:3}; __P.etats.unites = {g:'long', n:'2,5', de:0, vers:3}; __P.etats.parts = {forme:'bouteille', n:5, pris:[0, 1, 2]}; ['tableau', 'unites', 'parts'].forEach(id => __P.fenOutil(id, 'ici')); __P.vue(true); });
  await p.waitForTimeout(400); await p.screenshot({path:'shots/o3-a.png'});
  await p.evaluate(() => { ['tableau', 'unites', 'parts'].forEach(id => __P.fermeOutil(id)); __P.etats.unites = {g:'cont', n:'33', de:4, vers:2}; __P.etats.entiers = {forme:'bouteille', d:4, a:9}; __P.etats.tableau = {u:0, d:7, c:0, m:0, niv:1}; ['unites', 'entiers', 'tableau'].forEach(id => __P.fenOutil(id, 'ici')); __P.vue(true); });
  await p.waitForTimeout(400); await p.screenshot({path:'shots/o3-b.png'});
  // la leçon avec une bouteille
  await p.evaluate(() => { ['tableau', 'unites', 'entiers'].forEach(id => __P.fermeOutil(id)); __P.vue(false); __P.scene(1, 0); }); await p.waitForTimeout(500);
  await p.locator('#regler').click(); await p.waitForTimeout(200); await p.screenshot({path:'shots/o3-c.png'});
  const bt = p.locator('#regl button', {hasText:'bouteille'}); console.log('bouton bouteille', await bt.count()); if(await bt.count()){ await bt.first().click(); await p.waitForTimeout(700); }
  await p.screenshot({path:'shots/o3-d.png'});
  console.log(errs.length ? errs : 'aucune erreur'); await b.close(); })();
