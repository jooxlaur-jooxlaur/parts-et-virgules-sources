// Photos rapprochées du bonhomme qui marche (vitesse réelle).
const L = require('../r2-lib.js'), fs = require('fs');
(async () => { const [, , F, out, W, H] = process.argv; const b = await L.chromium.launch(); const errs = []; const { p } = await L.ouvre(b, +W || 414, +H || 740, true, {suite:'&lent', errs});
  await L.va(p, 'parts', 'droite'); await p.waitForTimeout(1200); const attends = async () => { for(let j = 0; j < 40; j++){ if(await p.evaluate(() => !document.getElementById('next').hidden)) return; await p.waitForTimeout(300); } };
  for(let k = 0; k < 2; k++){ await attends(); await p.locator('#next').tap(); await p.waitForTimeout(500); } await attends(); await p.locator('#next').tap(); fs.mkdirSync(out, {recursive:true});
  for(let j = 0; j < 400; j++){ if(await p.evaluate(() => !!document.querySelector('.c02bon'))) break; await p.waitForTimeout(50); }
  const K = await p.evaluate(() => { const r = document.getElementById('cadre').getBoundingClientRect(); return {x:r.left, y:r.top, width:r.width, height:r.height}; });
  for(let j = 0; j < 26; j++){ await p.screenshot({path:`${out}/m${String(j).padStart(2, '0')}.png`, clip:K}); await p.waitForTimeout(75); }
  await attends(); await p.waitForTimeout(1200); await p.screenshot({path:`${out}/z-fin.png`}); console.log('erreurs :', errs.join(' | ') || 'aucune'); await b.close(); })();
