// photographie les 2 tours de « Refais-le ici » d'un chapitre (début de chaque tour)
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const ids = process.argv.slice(2), shots = [];
  for(const id of ids) for(const t of [0, 1]){ const p = await (await b.newContext({viewport:{width:414,height:720}})).newPage(); p.on('pageerror', e => console.log('ERR', id, String(e))); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(350);
    const ok = await p.evaluate(([id, t]) => { const ci = __P.CH.findIndex(c => c.id === id), T = __P.PONTS && 0; __P.jouer(ci, __P.CH[ci].scenes.length - 2); return true; }, [id, t]); await p.waitForTimeout(600);
    if(t){ await p.evaluate(() => __P.S().at.rate()); await p.locator('#ans button.agir').click(); await p.waitForTimeout(500); for(let k = 0; k < 16; k++){ const e = await p.evaluate(() => { const S = __P.S(); return {bon:S.bon === undefined ? null : String(S.bon), libres:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => x.textContent), next:!document.getElementById('next').hidden, vif:document.getElementById('vif').textContent, at:!!S.at}; });
        if(/encore un/.test(e.vif) && e.at) break;
        if(e.next){ await p.locator('#next').click(); await p.waitForTimeout(300); continue; }
        if(e.bon !== null && e.libres.length){ await p.locator(`#ans button[data-v="${e.bon}"]`).click(); await p.waitForTimeout(400); continue; }
        if(e.at && e.libres.includes('Valider')){ await p.evaluate(() => __P.S().at.gagne()); await p.locator('#ans button.agir').click(); await p.waitForTimeout(450); continue; }
        if(e.libres.length === 1){ await p.locator('#ans button.agir').click(); await p.waitForTimeout(300); continue; }
        await p.waitForTimeout(200); } await p.waitForTimeout(400); }
    await p.screenshot({path:`pl11/vu-${id}-${t}.png`}); shots.push(`pl11/vu-${id}-${t}.png`); await p.close(); }
  console.log(shots.join(' ')); await b.close(); })();
