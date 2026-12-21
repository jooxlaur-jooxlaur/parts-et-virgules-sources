// le dernier écran du Coup d'œil, avec 3 paires ratées, sur petit téléphone
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const ids = process.argv.slice(2), shots = [];
  for(const id of ids){ const p = await (await b.newContext({viewport:{width:375,height:667}, deviceScaleFactor:2})).newPage(); p.on('pageerror', e => console.log('ERR', id, String(e))); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(350);
    await p.evaluate(id => { const ci = __P.CH.findIndex(c => c.id === id); __P.jouer(ci, __P.CH[ci].scenes.length - 1); }, id); await p.waitForTimeout(500);
    for(let k = 0, q = 0; k < 40; k++){ const e = await p.evaluate(() => { const S = __P.S(); return {q:S.q, bon:S.bon === undefined ? null : String(S.bon), libres:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => [x.textContent, x.dataset.v]), next:!document.getElementById('next').hidden}; });
      if(e.q === 'fin') break;
      if(e.bon !== null && e.libres.length > 1){ const faux = q < 3; q++; const c = e.libres.find(x => (x[1] === e.bon) !== faux); await p.locator(`#ans button[data-v="${c[1]}"]`).click(); await p.waitForTimeout(faux ? 1500 : 450); continue; }
      if(e.next){ await p.locator('#next').click(); await p.waitForTimeout(250); continue; }
      if(e.libres.length === 1){ await p.locator('#ans button').first().click(); await p.waitForTimeout(300); continue; }
      await p.waitForTimeout(250); }
    await p.waitForTimeout(600); await p.screenshot({path:`pl11/of-${id}.png`}); shots.push(`pl11/of-${id}.png`); await p.close(); }
  console.log(shots.join(' ')); await b.close(); })();
