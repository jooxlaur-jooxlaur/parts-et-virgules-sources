// la garde anti double-tape, hors mode test : un appui dans les 450 ms après l'apparition des réponses ne compte pas
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await (await b.newContext({viewport:{width:414, height:800}})).newPage(); const E = []; p.on('pageerror', e => E.push(String(e)));
  await p.goto('file://' + (process.argv[2] || __dirname + '/travail.html')); await p.waitForTimeout(1200);
  for(const sel of ['#aideBulle button', '#aideUI button']) { const l = p.locator(sel).first(); if(await l.count() && await l.isVisible()) { await l.click().catch(() => {}); await p.waitForTimeout(200); } }
  await p.screenshot({path:'w/ch91-tape-0.png'});
  const c = p.locator('#home .chap').first(); await c.click(); await p.waitForTimeout(600);
  let vu = false;
  for(let t = 0; t < 60 && !vu; t++){ const rep = p.locator('#ans button:not(.agir):not(.second)'); const n = await rep.count();
    if(n >= 2 && await rep.first().isVisible()){ /* il faut une page où « Refaire » existe (pas la toute première) : sinon on répond et on avance */ const rf = await p.locator('#refaire').isVisible().catch(() => false) || await p.locator('#plusNav').isVisible().catch(() => false); if(rf){ vu = true; break; } await p.waitForTimeout(700); await rep.first().click().catch(() => {}); await p.waitForTimeout(500); continue; }
    const nx = p.locator('#next'); if(await nx.isVisible().catch(() => false)){ await nx.click(); await p.waitForTimeout(150); continue; }
    const ag = p.locator('#ans button.agir'); if(await ag.count() && await ag.first().isVisible()){ await ag.first().click(); await p.waitForTimeout(150); continue; }
    await p.waitForTimeout(150); }
  if(!vu){ console.log('pas de question à choix trouvée'); await p.screenshot({path:'w/ch91-tape-1.png'}); await b.close(); return; }
  // on revient au début de la page pour retrouver l'instant d'apparition : on clique dès que les boutons existent
  if(await p.locator('#plusNav').isVisible().catch(() => false)) await p.locator('#plusNav').click(); await p.locator('#refaire').click(); 
  await p.waitForFunction(() => document.querySelectorAll('#ans button:not(.agir):not(.second)').length >= 2 && !document.getElementById('ans').classList.contains('vu'), null, {timeout:8000, polling:20});
  await p.evaluate(() => document.querySelector('#ans button:not(.agir)').click());
  const tot = await p.evaluate(() => document.getElementById('ans').classList.contains('vu'));
  await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('#ans button:not(.agir)').click());
  const tard = await p.evaluate(() => document.getElementById('ans').classList.contains('vu'));
  console.log((!tot ? 'ok  ' : 'RATÉ ') + 'appui immédiat ignoré · ' + (tard ? 'ok  ' : 'RATÉ ') + 'appui 600 ms plus tard accepté · erreurs : ' + (E.length ? E.join(' | ') : 'aucune'));
  await b.close(); })();
