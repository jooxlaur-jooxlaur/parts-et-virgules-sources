const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const errs = [];
  const p = await (await b.newContext({viewport:{width:414, height:896}, deviceScaleFactor:1})).newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id)); console.log(ids.join(' '));
  for(const id of ids){ await p.evaluate(id => { __P.ouverts.slice().forEach(o => o.el.remove()); __P.ouverts.length = 0; __P.fenOutil(id, 'table'); __P.vue(true); }, id); await p.waitForTimeout(250); await p.screenshot({path:`shots/o-${String(ids.indexOf(id)).padStart(2, '0')}-${id}.png`}); }
  console.log('ERREURS :', errs.length ? errs : 'aucune'); await b.close(); })();
