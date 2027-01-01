// Rappel raté avec réponses longues (l'une sous l'autre) : le bouton « Revoir » reste visible. On rejoue jusqu'à tomber sur ce cas ; sinon on met la page dans cet état.
const L = require('../r2-lib.js');
(async () => { const [, , F, W, H] = process.argv; const b = await L.chromium.launch(); const errs = []; let vrais = 0, caches = 0, forces = 0;
  for(const [w, h] of [[+W || 414, +H || 740], [320, 568], [375, 667]]){ const c = await b.newContext({viewport:{width:w, height:h}, hasTouch:true}); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    for(let essai = 0; essai < (+process.env.N || 8); essai++){ await p.goto('file://' + F + '?test&reveil'); await p.waitForTimeout(300); await p.evaluate(() => { localStorage.clear(); }); await p.goto('file://' + F + '?test&reveil'); await p.waitForTimeout(300);
      await p.evaluate(() => { window.__maintenant = Date.now() + 40*36e5; __P.jouer(8); }); await p.waitForTimeout(300); await p.locator('#next').click(); let ok = false;
      for(let k = 0; k < 12 && !ok; k++){ await p.waitForTimeout(250); ok = await p.evaluate(() => !!document.getElementById('vaRevoir')); if(ok) break;
        const B = await p.evaluate(() => [...document.querySelectorAll('#ans button')].filter(x => x.offsetParent && !x.disabled).length); if(B) await p.locator('#ans button:visible').nth(B - 1).click().catch(() => {}); else await p.locator('#next:visible').click({timeout:500}).catch(() => {}); }
      if(!ok) continue;
      const mes = () => p.evaluate(() => { const v = document.getElementById('vaRevoir'), q = v.getBoundingClientRect(), n = document.getElementById('next').getBoundingClientRect(); return {h:Math.round(q.height), bas:Math.round(q.bottom), hautNext:Math.round(n.top), basNext:Math.round(n.bottom), cls:document.getElementById('ans').className, txt:v.textContent}; });
      let r = await mes(); const vraiLong = /long/.test(r.cls) && !/court/.test(r.cls);
      if(!vraiLong){ if(essai < (+process.env.N || 8) - 1) continue; await p.evaluate(() => { const a = document.getElementById('ans'); a.classList.add('long'); a.classList.remove('court'); }); await p.waitForTimeout(200); r = await mes(); forces++; } else vrais++;
      const mal = !r.h || r.bas > h || r.basNext > h; if(mal) caches++; await p.screenshot({path:`v73/reveil3-${w}-${vraiLong ? 'vrai' : 'force'}.png`}); console.log(`${w}×${h}`, vraiLong ? 'cas réel' : 'état forcé', mal ? 'RATÉ' : 'ok', JSON.stringify(r)); break; }
    await c.close(); }
  console.log(`réponses longues : ${vrais} cas réel(s), ${forces} état(s) forcé(s) · bouton « Revoir » caché ou hors écran : ${caches} · erreurs : ${errs.join(' | ') || 'aucune'}`); await b.close(); })();
