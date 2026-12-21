const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:414,height:720}}); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
  await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(500);
  console.log('POINTS', await p.evaluate(() => { const e = document.getElementById('points'); return e ? e.outerHTML.slice(0, 500) : [...document.querySelectorAll('button.la')].map(x => x.parentElement.outerHTML.slice(0, 400)); }));
  await p.click('#regler'); await p.waitForTimeout(300);
  console.log('REGL', await p.evaluate(() => document.getElementById('reglCorps').innerHTML.slice(0, 900)));
  const ci = await p.evaluate(() => __P.CH.findIndex(c => c.id === 'vie'));
  await p.evaluate(() => document.getElementById('reglFermer').click());
  await p.evaluate(ci => { window.__vie = V => V.slice(0, 1); __P.jouer(ci, 0); }, ci); await p.waitForTimeout(600);
  for(let k = 0; k < 6; k++){ console.log('VIE', k, await p.evaluate(() => JSON.stringify({ecran:__P.ici.ecran, i:__P.ici.i, fin:!document.getElementById('fin').hidden, bon:__P.S() && __P.S().bon, next:!document.getElementById('next').hidden, nt:document.getElementById('next').textContent, ans:[...document.querySelectorAll('#ans button')].map(x => x.dataset.v + (x.disabled ? 'D' : '')), ask:document.getElementById('ask').textContent.slice(0, 60)})));
    const e = await p.evaluate(() => ({next:!document.getElementById('next').hidden, bon:__P.S() && __P.S().bon !== undefined ? String(__P.S().bon) : null}));
    if(e.next) await p.click('#next'); else if(e.bon !== null) await p.click(`#ans button[data-v="${e.bon}"]`).catch(x => console.log('clic raté')); await p.waitForTimeout(700); }
  await b.close(); })();
