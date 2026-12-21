const { chromium } = require('playwright');
const F = process.env.FICHIER || '/home/user/jeu-fractions/parts-et-virgules.html';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.env.LARG || 414), height: +(process.env.HAUT || 720) }, deviceScaleFactor: 1 });
  await p.goto('file://' + F + '?test&lent'); await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { window.__P.scene(2, 6); }); await p.waitForTimeout(900);
  await p.locator('.recol button', { hasText: '3 par 3' }).click(); await p.waitForTimeout(1200);
  console.log(await p.evaluate(() => { const out = []; const M = document.getElementById('milieu'); out.push('milieu ' + M.clientHeight + ' / ' + M.scrollHeight + ' ' + getComputedStyle(M).display);
    const vu = el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el); out.push((el.id || el.className || el.tagName) + ' y=' + Math.round(r.top) + ' h=' + Math.round(r.height) + ' ' + c.display + ' flex=' + c.flex + ' minh=' + c.minHeight + ' pos=' + c.position); };
    [...document.getElementById('play').children].forEach(vu); [...M.children].forEach(vu); const sc = document.getElementById('scene'); vu(sc); vu(sc.parentElement); return out.join('\n'); }));
  await b.close();
})();
