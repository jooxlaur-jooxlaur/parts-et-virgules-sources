// Chapitre 1 : jouer les pages 2 et 8 pour de vrai, et regarder les vues suivre
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 896 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test&lent');
  await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { const s = window.__P.save; s.lie = s.lie || {}; s.lie.c = { part: { dock: ['pizza', 'barre', 'bouteille'], ouv: ['pizza', 'bouteille'] } }; });
  const etat = () => p.evaluate(() => { const L = window.__P.lie; return { mot: document.getElementById('lieMot').textContent, lien: document.getElementById('lieLien').textContent, D: L.D.map(q => `${q.a}/${q.b}`).join(';'), caps: [...document.querySelectorAll('#lieVues .vue')].map(v => v.dataset.vue + ' : ' + (v.querySelector('.vcap') || {}).textContent).join(' | ') }; });
  // page 8 : l'horloge
  await p.evaluate(() => { window.__P.scene(0, 7); }); await p.waitForTimeout(700);
  console.log('8 début   ', JSON.stringify(await etat())); await p.screenshot({ path: 'lien3/h0.png' });
  await p.locator('#bas button:visible').first().click(); const vus = new Set();
  for (let k = 0; k < 30; k++) { await p.waitForTimeout(110); vus.add((await etat()).D); if (k === 9) await p.screenshot({ path: 'lien3/h1.png' }); }
  console.log('8 pendant le tour : ', [...vus].join(' → '));
  await p.waitForTimeout(600); console.log('8 tour fini', JSON.stringify(await etat())); await p.screenshot({ path: 'lien3/h2.png' });
  await p.locator('#bas button:visible').first().click(); await p.waitForTimeout(700); console.log('8 1 heure  ', JSON.stringify(await etat()));
  await p.locator('#bas button:visible').first().click(); await p.waitForTimeout(900); console.log('8 coupée   ', JSON.stringify(await etat())); await p.screenshot({ path: 'lien3/h3.png' });
  await p.locator('#scene .hzone').first().click(); await p.waitForTimeout(900); console.log('8 1 part   ', JSON.stringify(await etat())); await p.screenshot({ path: 'lien3/h4.png' });
  await b.close();
})();
