const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const out = process.argv[2] || 'vues6/repro';
  for(const [W, H, outil] of [[414, 715, true], [414, 715, false]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:true, isMobile:true, deviceScaleFactor:1}), p = await c.newPage();
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(600);
    if(outil){ await p.evaluate(() => { __P.fenOutil('solde', 'ici'); __P.FE.etat = 'bas'; __P.range(); }); await p.waitForTimeout(300); }
    await p.screenshot({path:`${out}-${outil ? 'o' : 'n'}-1.png`});
    const bt = p.locator('#ans button', {hasText:'Entre les deux'}); if(await bt.count()){ await bt.tap(); await p.waitForTimeout(900); }
    await p.screenshot({path:`${out}-${outil ? 'o' : 'n'}-2.png`});
    console.log(await p.evaluate(() => { const M = document.getElementById('milieu'), S = document.getElementById('scene').getBoundingClientRect(), C = document.getElementById('cadre'); return JSON.stringify({mScroll:M.scrollTop, mH:M.clientHeight, mSH:M.scrollHeight, sceneTop:Math.round(S.top), sceneH:Math.round(S.height), serre:C.classList.contains('serre'), fen:document.getElementById('fenLecon').clientHeight, D:__P.lie.D, L:__P.lie.L}); }));
    await c.close(); } await b.close(); })();
