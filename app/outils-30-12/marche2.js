// Le bonhomme, pour un nombre de parts n : photos serrées du cadre pendant les 2 premiers pas, puis la fin. node marche2.js <fichier> <dossier> <W> <H> <n>
const L = require('../r2-lib.js'), fs = require('fs');
(async () => { const [, , F, out, W, H, n] = process.argv; const b = await L.chromium.launch(); const errs = []; const { p } = await L.ouvre(b, +W || 414, +H || 740, true, {suite:'&lent', errs});
  await L.va(p, 'parts', 'droite'); await p.waitForTimeout(600); await p.evaluate(n => { changeRegl('n', n); __P.jouer(__P.ici.ci, __P.ici.i); }, +n); await p.waitForTimeout(900);
  const attends = async () => { for(let j = 0; j < 60; j++){ if(await p.evaluate(() => !document.getElementById('next').hidden && !document.getElementById('next').disabled)) return; await p.waitForTimeout(250); } };
  for(let k = 0; k < 3; k++){ await attends(); await p.locator('#next').tap(); await p.waitForTimeout(400); } fs.mkdirSync(out, {recursive:true});
  for(let j = 0; j < 400; j++){ if(await p.evaluate(() => !!document.querySelector('.c02bon'))) break; await p.waitForTimeout(40); }
  const K = await p.evaluate(() => { const r = document.getElementById('cadre').getBoundingClientRect(); return {x:r.left, y:r.top, width:r.width, height:r.height}; });
  await p.waitForTimeout(520); for(let j = 0; j < 12; j++){ await p.screenshot({path:`${out}/n${n}-m${String(j).padStart(2, '0')}.png`, clip:K}); await p.waitForTimeout(45); }
  await attends(); await p.waitForTimeout(1300); await p.screenshot({path:`${out}/n${n}-fin.png`});
  const G = await p.evaluate(() => { const q = document.querySelector('.c02bon').getBoundingClientRect(), t = document.querySelector('#scene .part, #scene rect').getBoundingClientRect(), sc = document.getElementById('scene').getBoundingClientRect(), B = [...document.querySelectorAll('#scene rect')].map(r => r.getBoundingClientRect()).filter(r => r.height > 20 && r.width < sc.width*.9); return {bon:[q.top, q.bottom, q.height].map(Math.round), basTablette:Math.round(Math.max(...B.map(r => r.bottom))), scene:[Math.round(sc.height)], debord:document.getElementById('milieu').scrollHeight - document.getElementById('milieu').clientHeight}; });
  console.log('n =', n, JSON.stringify(G), 'erreurs :', errs.join(' | ') || 'aucune'); await b.close(); })();
