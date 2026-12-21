// regarde les pages « Refais-le ici » et « Coup d'œil » : captures à chaque moment
const { chromium } = require('playwright');
const CHS = process.argv[5] ? process.argv[5].split(',').map(Number) : [0, 1, 2, 3, 4, 5, 9, 10];
(async () => { const b = await chromium.launch(); const errs = []; const W = +(process.argv[2] || 414), H = +(process.argv[3] || 896), dos = process.argv[4] || 'ponts1';
  for(const ci of CHS){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:true, isMobile:W < 700, deviceScaleFactor:1}), p = await c.newPage(); p.on('pageerror', e => errs.push(ci + ' ' + e)); p.on('console', m => { if(m.type() === 'error') errs.push(ci + ' console ' + m.text()); });
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
    const n = await p.evaluate(ci => __P.CH[ci].scenes.length, ci); let k = 0; const sh = async nom => { await p.waitForTimeout(120); await p.screenshot({path:`${dos}/c${ci}-${String(k++).padStart(2, '0')}-${nom}.png`}); };
    await p.evaluate(([ci, i]) => { __P.jouer(ci, i); }, [ci, n - 2]); await p.waitForTimeout(400); await sh('depart');
    // tour 1 : deux essais faux (les aides), puis juste ; phrase 1 fausse. Donc un tour 2, joué sans faute.
    let fauxV = 2, fauxP = 1, garde = 0, t = 'A';
    for(;;){ if(garde++ > 80) throw new Error('boucle ' + ci + ' ' + JSON.stringify(await p.evaluate(() => [document.getElementById('vif').textContent, document.getElementById('ask').textContent, document.getElementById('ans').innerHTML.slice(0, 200), !!__P.S().at, String(__P.S().bon)]))); const e = await p.evaluate(() => { const S = __P.S(); return {at:!!S.at, bon:S.bon === undefined ? null : S.bon, next:!document.getElementById('next').hidden, ans:[...document.querySelectorAll('#ans button')].filter(x => !x.disabled).map(x => x.textContent), ask:document.getElementById('ask').textContent, vif:document.getElementById('vif').textContent}; });
      if(e.vif === 'Coup d’œil') break; if(e.vif.includes('encore')) t = 'B';
      if(e.next){ await sh(t + '-suite'); await p.locator('#next').click(); await p.waitForTimeout(150); continue; }
      if(e.at && e.ans.includes('Valider')){ if(fauxV > 0){ fauxV--; await p.evaluate(() => __P.S().at.rate()); await p.locator('#ans button.agir').click(); await sh(t + '-aide'); } else { await p.evaluate(() => __P.S().at.gagne()); await sh(t + '-pose'); await p.locator('#ans button.agir').click(); await p.waitForTimeout(200); } continue; }
      if(e.bon !== null && e.ans.length > 1){ await sh(t + '-phrase'); const v = fauxP > 0 ? 'o1' : 'o0'; fauxP--; await p.locator(`#ans button[data-v="${v}"]`).click(); await sh(t + '-phrase-rep'); continue; }
      if(e.ans.length === 1 && !e.at){ await p.locator('#ans button.agir').click(); continue; }
      await p.waitForTimeout(60); }
    // Coup d'œil : 3 réponses fausses, le reste juste
    await sh('oeil-titre'); await p.locator('#next').click(); await p.waitForTimeout(200);
    for(let i = 0; i < 10; i++){ await p.waitForFunction(i => __P.S().q === i && __P.S().bon !== undefined && document.querySelectorAll('#ans button:not([disabled])').length === 2, i, {timeout:5000}); if(i < 4) await sh('oeil-q' + i);
      const bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${i === 1 || i === 4 || i === 6 ? (bon === 'p' ? 'n' : 'p') : bon}"]`).click(); if(i < 2) await sh('oeil-r' + i); }
    await p.waitForFunction(() => __P.S().q === 'fin', null, {timeout:5000}); await sh('oeil-fin');
    console.log(ci, 'ok', await p.evaluate(() => JSON.stringify(__P.save.oeil)), await p.evaluate(() => document.getElementById('ask').textContent)); await c.close(); }
  console.log('erreurs', errs.length, errs.slice(0, 5)); await b.close(); })().catch(e => { console.log('ÉCHEC', e.message); process.exit(1); });
