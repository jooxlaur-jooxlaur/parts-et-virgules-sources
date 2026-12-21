const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for (const [W, H] of [[414, 720], [320, 568]]) { const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('file://' + (process.env.FICHIER || '/home/user/jeu-fractions/parts-et-virgules.html')); await p.waitForTimeout(1200);
    console.log(W, await p.evaluate(() => { const h = document.querySelector('#home h1'), r = h.getBoundingClientRect(), a = document.querySelector('#home .aideB, #aideB, #home header button'); return JSON.stringify({h1: h.innerHTML, hh: Math.round(r.height), w: Math.round(r.width), lh: getComputedStyle(h).lineHeight, parent: getComputedStyle(h.parentElement).display, bouton: a ? a.outerHTML.slice(0, 200) : null}); }));
    await p.screenshot({ path: `ecr5/intro-${W}${process.env.FICHIER ? '-old' : ''}.png`, clip: { x: 0, y: 0, width: W, height: 220 } }); await p.close(); }
  await b.close(); })();
