const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const neuf = async (H) => { const c = await b.newContext({viewport:{width:414, height:H}, hasTouch:true, isMobile:true, deviceScaleFactor:2}), p = await c.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); return [c, p]; };
  // 1-2. ton écran : pendant le pari, après la réponse (feuille d'outils réduite)
  let [c, p] = await neuf(715); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(500); await p.evaluate(() => { __P.fenOutil('solde', 'ici'); __P.FE.etat = 'bas'; __P.range(); }); await p.waitForTimeout(400); await p.screenshot({path:'apercu/1.png'});
  await p.locator('#ans button', {hasText:'Entre les deux'}).tap(); await p.waitForTimeout(900); await p.screenshot({path:'apercu/2.png'});
  // 3. le carré passe devant : 7 × + 4 colonnes
  await p.locator('#lieDock .dv[data-vue="carre"]').tap(); await p.waitForTimeout(500); await p.screenshot({path:'apercu/3.png'}); await c.close();
  // 4-5. Refais-le ici : chapitre 2 (droite), après 2 erreurs (numéros)
  [c, p] = await neuf(800); let n = await p.evaluate(() => __P.CH[1].scenes.length); await p.evaluate(n => { __P.jouer(1, n - 2); }, n); await p.waitForTimeout(500);
  for(let i = 0; i < 4; i++) await p.locator('#plus').tap(); const tr = await p.evaluate(() => [...document.querySelectorAll('.pligne .pl-trait')].map(t => { const R = t.getBoundingClientRect(); return [R.x + R.width/2, R.y + R.height/2]; })); await p.touchscreen.tap(tr[2][0], tr[2][1]); await p.waitForTimeout(200);
  await p.locator('#ans button.agir').tap(); await p.waitForTimeout(300); await p.locator('#ans button.agir').tap(); await p.waitForTimeout(400); await p.screenshot({path:'apercu/4.png'});
  await p.touchscreen.tap(tr[3][0], tr[3][1]); await p.waitForTimeout(200); await p.locator('#ans button.agir').tap(); await p.waitForTimeout(500); await p.screenshot({path:'apercu/5.png'}); await c.close();
  // 6. Refais-le ici : tableau (centimes)
  [c, p] = await neuf(800); n = await p.evaluate(() => __P.CH[5].scenes.length); await p.evaluate(n => { __P.jouer(5, n - 2); }, n); await p.waitForTimeout(500); const bt = p.locator('.ptab .pbt'); for(let i = 0; i < 3; i++) await bt.nth(2).tap(); for(let i = 0; i < 5; i++) await bt.nth(4).tap(); await p.waitForTimeout(200); await p.screenshot({path:'apercu/6.png'}); await c.close();
  // 7-8. Coup d'œil : une paire, puis la fin avec 2 ratées
  [c, p] = await neuf(800); n = await p.evaluate(() => __P.CH[5].scenes.length); await p.evaluate(n => { __P.jouer(5, n - 1); }, n); await p.waitForTimeout(500); await p.locator('#next').tap();
  for(let i = 0; i < 10; i++){ await p.waitForFunction(i => __P.S().q === i && document.querySelectorAll('#ans button:not([disabled])').length === 2, i, {timeout:5000}); if(i === 2) await p.screenshot({path:'apercu/7.png'}); const bon = await p.evaluate(() => __P.S().bon); await p.locator(`#ans button[data-v="${i === 3 || i === 7 ? (bon === 'p' ? 'n' : 'p') : bon}"]`).tap(); }
  await p.waitForFunction(() => __P.S().q === 'fin'); await p.waitForTimeout(300); await p.screenshot({path:'apercu/8.png'}); await c.close(); await b.close(); console.log('ok'); })().catch(e => { console.log('ÉCHEC', e.message); process.exit(1); });
