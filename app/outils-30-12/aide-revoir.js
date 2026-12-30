// À vitesse réelle : la puce « Revoir » apparaît, le mode aide l'explique, puis elle rejoue.
const L = require('../r2-lib.js');
(async () => { const [, , F, W, H] = process.argv; const b = await L.chromium.launch(); const errs = []; const { p } = await L.ouvre(b, +W || 414, +H || 740, true, {suite:'&lent', errs});
  await L.va(p, 'parts', 'droite'); const attends = async q => { for(let j = 0; j < 80; j++){ if(await p.evaluate(q)) return true; await p.waitForTimeout(250); } return false; };
  for(let k = 0; k < 3; k++){ await attends(() => !document.getElementById('next').hidden && !document.getElementById('next').disabled); await p.locator('#next').tap(); await p.waitForTimeout(400); }
  const vue = await attends(() => { const r = document.getElementById('revoir'); return !!r && !r.hidden && r.offsetParent !== null; }); console.log(vue ? 'ok   la puce « Revoir » est là' : 'RATÉ la puce « Revoir » n’apparaît pas');
  await p.evaluate(() => aideBascule(true)); await p.waitForTimeout(400); const mode = await p.evaluate(() => __P.AIDE.on); console.log(mode ? 'ok   mode aide ouvert' : 'RATÉ mode aide pas ouvert');
  const c = await p.evaluate(() => { const q = document.getElementById('revoir').getBoundingClientRect(); return {x:q.left + q.width/2, y:q.top + q.height/2, vu:!document.getElementById('revoir').hidden}; }); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(600);
  const B = await p.evaluate(() => ({vu:!document.getElementById('aideBulle').hidden, nom:document.getElementById('aideNom').textContent, txt:document.getElementById('aideTxt').textContent, on:__P.AIDE.on, rejoue:document.getElementById('cadre').classList.contains('rejoue')}));
  console.log(B.vu && B.nom === 'Revoir' && /Rejoue/.test(B.txt) && !B.rejoue ? `ok   la bulle dit : « ${B.nom} » — ${B.txt}` : 'RATÉ bulle : ' + JSON.stringify(B) + ' puce ' + JSON.stringify(c)); await p.screenshot({path:'v62/aide-revoir.png'});
  await p.evaluate(() => aideBascule(false)); await p.waitForTimeout(300); await p.locator('#revoir').tap(); await p.waitForTimeout(900); const r = await p.evaluate(() => document.getElementById('cadre').classList.contains('rejoue')); console.log(r ? 'ok   aide fermée : toucher « Revoir » rejoue l’animation' : 'RATÉ la redite ne démarre pas');
  await attends(() => !document.getElementById('cadre').classList.contains('rejoue')); console.log('ok   la redite se termine seule');
  console.log('erreurs :', errs.join(' | ') || 'aucune'); await b.close(); })();
