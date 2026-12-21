const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 720 } });
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { window.__P.scene(1, 9); }); await p.waitForTimeout(800);
  for (let k = 0; k < 60; k++) { const a = await p.evaluate(() => document.getElementById('ask').textContent); if (a.includes('et encore')) break;
    const bt = p.locator('#ans button:not([disabled]):visible, #bas button:visible'); const n = await bt.count(); if (!n) { await p.waitForTimeout(300); continue; }
    await bt.nth(Math.min(n - 1, k % 2 ? 0 : n - 1)).click({ timeout: 1000 }).catch(() => {}); await p.waitForTimeout(450); }
  console.log(await p.evaluate(() => { const A = document.getElementById('ask'), o = [A.outerHTML.slice(0, 700), document.getElementById('play').className]; const vu = x => { const s = getComputedStyle(x), r = x.getBoundingClientRect(); o.push(`${x.tagName}.${x.className} disp=${s.display} ws=${s.whiteSpace} w=${Math.round(r.width)} x=${Math.round(r.left)}..${Math.round(r.right)} fs=${s.fontSize}`); };
    vu(A); A.querySelectorAll('.ph,.gr,.nc,.fr').forEach(vu); vu(A.parentElement); return o.join('\n'); }));
  await b.close(); })();
