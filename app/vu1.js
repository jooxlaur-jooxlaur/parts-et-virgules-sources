const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const ids = process.argv.slice(2), shots = [];
  for(const id of ids){ const p = await (await b.newContext({viewport:{width:414,height:720}})).newPage(); p.on('pageerror', e => console.log('ERR', String(e))); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400);
    await p.evaluate(id => { const ci = __P.CH.findIndex(c => c.id === id); __P.jouer(ci, __P.CH[ci].scenes.length - 2); }, id); await p.waitForTimeout(700); await p.screenshot({path:`pl11/vu-${id}-1.png`}); shots.push(`pl11/vu-${id}-1.png`);
    // tour 2 : on gagne le tour 1 par le robot
    for(let t = 0; t < 30; t++){ const e = await p.evaluate(() => { const S = __P.S(); return {bon:S.bon === undefined ? null : String(S.bon), libres:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => [x.textContent, x.dataset.v]), next:!document.getElementById('next').hidden, ask:document.getElementById('ask').textContent, at:!!S.at}; });
      if(/Refais|Place|Règle|Colorie|Mets|Écris/.test(e.ask) && t > 3 && e.at && e.libres.some(x => x[0] === 'Valider')) break;
      if(e.next){ await p.locator('#next').click(); await p.waitForTimeout(250); continue; }
      if(e.bon !== null && e.libres.length){ await p.locator(`#ans button[data-v="${e.bon}"]`).click(); await p.waitForTimeout(350); continue; }
      if(e.at && e.libres.some(x => x[0] === 'Valider')){ await p.evaluate(() => __P.S().at.gagne()); await p.locator('#ans button.agir').click(); await p.waitForTimeout(400); continue; }
      if(e.libres.length === 1){ await p.locator('#ans button.agir').click(); await p.waitForTimeout(300); continue; }
      await p.waitForTimeout(200); }
    await p.waitForTimeout(400); await p.screenshot({path:`pl11/vu-${id}-2.png`}); shots.push(`pl11/vu-${id}-2.png`); }
  console.log(shots.join(' ')); await b.close(); })();
