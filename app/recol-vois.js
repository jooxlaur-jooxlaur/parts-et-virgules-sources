// L'exercice « recoller » (simplifier 8/12) : ce que voit l'élève quand il touche 3 par 3, puis 5 par 5
const { chromium } = require('playwright');
const F = process.env.FICHIER || '/home/user/jeu-fractions/parts-et-virgules.html', D = process.env.DOSSIER || 'recol1';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 720 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file://' + F + '?test&lent');
  await p.waitForFunction(() => window.__P && window.__P.CH);
  const i = await p.evaluate(() => { const c = window.__P.CH[2]; const L = c.sc || c.pages || c.s || []; return [c.id, Object.keys(c).join(','), L.length]; });
  console.log(JSON.stringify(i));
  const n = +(process.env.PAGE || 6);
  await p.evaluate(n => { window.__P.scene(2, n); }, n); await p.waitForTimeout(900);
  const dit = async t => console.log(t, '|', await p.evaluate(() => document.getElementById('ask').textContent), '|', await p.evaluate(() => document.getElementById('vif').textContent));
  await dit('début'); await p.screenshot({ path: D + '/0.png' });
  const clic = async (k, f) => { await p.locator('.recol button', { hasText: k + ' par ' + k }).click(); await p.waitForTimeout(1600); await dit(k + ' par ' + k); await p.screenshot({ path: D + '/' + f + '.png' }); };
  await clic(3, '1-3par3'); await clic(5, '2-5par5'); await clic(2, '3-2par2'); await clic(3, '4-3par3'); await clic(2, '5-2par2'); await clic(2, '6-2par2');
  await b.close();
})();
