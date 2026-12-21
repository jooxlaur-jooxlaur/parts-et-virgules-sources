const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const f of ['/home/user/jeu-fractions/sauvegardes/parts-et-virgules-textes-en-lignes-recoller.html', '/home/user/jeu-fractions/parts-et-virgules.html'])
   for(const [W, H] of [[320, 568], [414, 640], [375, 667], [414, 720]]){ const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('file://' + f + '?test&lent'); await p.waitForFunction(() => window.__P && window.__P.CH); await p.evaluate(() => { __P.scene(2, 6); }); await p.waitForTimeout(1200);
    const m = () => p.evaluate(() => { const M = document.getElementById('milieu'), sv = document.getElementById('scene'); return `déborde ${M.scrollHeight - M.clientHeight} dessin ${Math.round(sv.getBoundingClientRect().height)}px vb ${sv.getAttribute('viewBox')} ${sv.className.baseVal} ${document.getElementById('play').classList.contains('fil') ? 'fil' : ''}`; });
    const a = await m(); await p.locator('.recol button', { hasText: '2 par 2' }).click(); await p.waitForTimeout(1300); const c = await m();
    console.log(f.includes('sauvegardes') ? 'EN LIGNE' : 'NOUVEAU ', W + 'x' + H, '| début', a, '| après 2 par 2', c); if(!f.includes('sauvegardes')) await p.screenshot({ path: `ch3e/p7-${W}.png` }); await p.close(); }
  await b.close(); })();
