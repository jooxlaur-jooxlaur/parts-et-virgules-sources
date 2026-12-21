const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}});
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  const ci = await p.evaluate(() => __P.CH.findIndex(c => c.id === 'addfrac'));
  for(const i of [0, 3, 5, 7]){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(500);
    const bon = await p.evaluate(() => String(__P.S().bon)); await p.click(`#ans button[data-v="${bon}"]`); await p.waitForTimeout(600);
    console.log(i, await p.evaluate(() => { const M = document.getElementById('milieu'), sv = document.getElementById('scene'); const H = e => e ? Math.round(e.getBoundingClientRect().height) : null; return JSON.stringify({M:M.clientHeight, sh:M.scrollHeight, kids:[...M.children].map(e => (e.id || e.className) + ':' + H(e)), cadre:[...document.getElementById('cadre').children].map(e => (e.id || e.tagName) + ':' + H(e)), cls:sv.getAttribute('class'), vb:sv.getAttribute('viewBox'), svH:H(sv), bas:[...document.querySelectorAll('#bas, #ans, #next')].map(e => e.id + ':' + H(e) + ':' + getComputedStyle(e).position)}); }));
    await p.screenshot({path:`dbg12-${i}.png`}); }
  await b.close(); })();
