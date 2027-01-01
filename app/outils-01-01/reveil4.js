// État exact du défaut : #ans « long vu faux » (réponses l'une sous l'autre, rappel raté). Mesure faite dans le même geste que la pose de l'état.
const L = require('../r2-lib.js');
(async () => { const [, , F] = process.argv; const b = await L.chromium.launch(); let rate = 0;
  for(const [w, h] of [[414, 740], [375, 667], [320, 568], [768, 1024], [1280, 800]]){ const c = await b.newContext({viewport:{width:w, height:h}, hasTouch:w < 800}); const p = await c.newPage(); let ok = false;
    for(let essai = 0; essai < 6 && !ok; essai++){ await p.goto('file://' + F + '?test&reveil'); await p.waitForTimeout(300); await p.evaluate(() => { localStorage.clear(); }); await p.goto('file://' + F + '?test&reveil'); await p.waitForTimeout(300);
      await p.evaluate(() => { window.__maintenant = Date.now() + 40*36e5; __P.jouer(8); }); await p.waitForTimeout(300); await p.locator('#next').click();
      for(let k = 0; k < 12 && !ok; k++){ await p.waitForTimeout(250); ok = await p.evaluate(() => !!document.getElementById('vaRevoir')); if(ok) break;
        const B = await p.evaluate(() => [...document.querySelectorAll('#ans button')].filter(x => x.offsetParent && !x.disabled).length); if(B) await p.locator('#ans button:visible').nth(B - 1).click().catch(() => {}); else await p.locator('#next:visible').click({timeout:500}).catch(() => {}); } }
    if(!ok){ console.log(`${w}×${h} : pas de rappel raté obtenu`); rate++; await c.close(); continue; }
    const r = await p.evaluate(() => { const a = document.getElementById('ans'); a.className = 'long vu faux'; const v = document.getElementById('vaRevoir'), q = v.getBoundingClientRect(); return {h:Math.round(q.height), w:Math.round(q.width), disp:getComputedStyle(v).display, cls:a.className}; });
    const mal = !r.h || r.disp === 'none'; if(mal) rate++; console.log(`${w}×${h}`, mal ? 'RATÉ' : 'ok', JSON.stringify(r)); await c.close(); }
  console.log(`bouton « Revoir » caché : ${rate}`); await b.close(); })();
