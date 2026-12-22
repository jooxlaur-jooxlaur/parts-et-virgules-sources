const { chromium } = require('playwright'); const OUT = 'v16/lex'; require('fs').mkdirSync(OUT, {recursive:true});
(async () => { const b = await chromium.launch(), p = await (await b.newContext({viewport:{width:414, height:720}})).newPage(), errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + __dirname + '/travail.html?test'); await p.waitForTimeout(300);
  await p.locator('#motsB').click(); await p.waitForTimeout(200); await p.screenshot({path:OUT + '/1-liste.png'}); const n = await p.locator('#qui .lesMots button').count();
  let pb = 0; for(let i = 0; i < n; i++){ await p.locator('#qui .lesMots button').nth(i).click(); await p.waitForTimeout(60); const t = await p.locator('#motCarte').innerText(); if(!t || t.length < 20) pb++; if([0, 6, 13, 21].includes(i)) await p.screenshot({path:`${OUT}/2-mot${i}.png`}); await p.locator('#motCarte .qx').click(); }
  await p.locator('#qui .qx').click(); await p.evaluate(() => void __P.jouer(3, 0)); await p.waitForTimeout(400); const m = await p.locator('#ask .lexm').count(); await p.screenshot({path:OUT + '/3-page.png'});
  if(m){ await p.locator('#ask .lexm').first().click(); await p.waitForTimeout(200); await p.screenshot({path:OUT + '/4-carte.png'}); }
  console.log(`mots : ${n} · cartes vides : ${pb} · mots soulignés page 0 du chapitre 4 : ${m} · erreurs : ${errs.length ? errs : 'aucune'}`); await b.close(); })();
