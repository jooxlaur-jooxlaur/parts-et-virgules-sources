/* La première ouverture : la bulle « Besoin d'aide ? » se montre une fois, sans le mode test. Puis le clavier. */
const { chromium } = require('playwright');
const U = 'file:///home/user/jeu-fractions/parts-et-virgules.html';
(async () => { const b = await chromium.launch(); let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? '  ok   ' : '  RATÉ ') + t); }; const errs = [];
  const c = await b.newContext({viewport:{width:414, height:720}, hasTouch:true}); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  const vu = () => p.evaluate(() => { const bu = document.getElementById('aideBulle'), u = document.getElementById('aideUI'); return !!bu && !bu.hidden && !u.hidden && bu.getBoundingClientRect().width > 50; });
  await p.goto(U); await p.waitForTimeout(1500);
  dit(await vu(), '1re ouverture : la bulle se montre'); dit(/Besoin d’aide/.test(await p.locator('#aideNom').textContent()), 'elle dit « Besoin d’aide ? »');
  dit(await p.evaluate(() => !document.documentElement.classList.contains('aide')), 'le mode aide n’est pas allumé tout seul');
  await p.locator('#aideIntro button').first().tap(); await p.waitForTimeout(300); dit(!(await vu()), '« J’ai compris » la referme');
  await p.locator('#chaps .chap').first().tap(); await p.waitForTimeout(600); dit(await p.locator('#play').isVisible(), 'après, l’app marche : un chapitre s’ouvre');
  await p.reload(); await p.waitForTimeout(1500); dit(!(await vu()), '2e ouverture : pas de bulle');
  dit(await p.evaluate(() => JSON.parse(localStorage.getItem('parts-virgules')).aideVue === 1), 'c’est noté dans la sauvegarde');
  /* une ancienne sauvegarde (sans la marque) : la bulle se montre une fois, la progression reste */
  await p.evaluate(() => localStorage.setItem('parts-virgules', JSON.stringify({v:2, fait:{part:1}, voix:false, regl:{}, rev:{}}))); await p.reload(); await p.waitForTimeout(1500);
  dit(await vu(), 'ancienne sauvegarde : la bulle se montre'); dit(await p.evaluate(() => JSON.parse(localStorage.getItem('parts-virgules')).fait.part === 1), 'la progression est gardée');
  /* « Montre-moi » : allume l'aide et lance le tour */
  await p.locator('#aideIntro button').last().tap(); await p.waitForTimeout(400); dit(await p.evaluate(() => document.documentElement.classList.contains('aide') && !document.getElementById('aidePas').hidden), '« Montre-moi » lance le tour');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); dit(/2 sur/.test(await p.locator('#aidePas').textContent()), 'flèche droite : bulle suivante');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); dit(await p.evaluate(() => !document.documentElement.classList.contains('aide')), 'Échap ferme l’aide');
  await c.close();
  /* sans mémoire du tout (localStorage refusé) */
  const c2 = await b.newContext({viewport:{width:414, height:720}}); await c2.addInitScript(() => { Object.defineProperty(window, 'localStorage', {get(){ throw new Error('refusé'); }}); }); const q = await c2.newPage(); q.on('pageerror', e => errs.push('sans mémoire : ' + e.message));
  await q.goto(U); await q.waitForTimeout(1500); dit(await q.evaluate(() => { const bu = document.getElementById('aideBulle'); return !bu || bu.hidden || document.getElementById('aideUI').hidden; }), 'sans mémoire : pas de bulle à l’ouverture, pas de plantage');
  dit(await q.evaluate(() => { const b = document.querySelector('#home .aideB'), r = b.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(document.querySelector('#home h1')); const L = [...g.getClientRects()]; return /Aide/.test(b.textContent) && r.width > 60 && r.right <= innerWidth && L.length >= 1 && L.every(x => Math.abs(x.top - L[0].top) < 3) && Math.max(...L.map(x => x.right)) <= r.left; }), 'sans mémoire : le bouton porte son nom « ? Aide », le titre tient sur une ligne à côté');
  await q.reload(); await q.waitForTimeout(1500); dit(await q.evaluate(() => document.getElementById('aideUI').hidden), 'sans mémoire : 2e ouverture, toujours pas de bulle');
  await q.locator('#home .aideB').click(); await q.waitForTimeout(300); dit(await q.evaluate(() => document.documentElement.classList.contains('aide') && /ce que tu veux comprendre/.test(document.getElementById('aideBarre').textContent)), 'sans mémoire : le bouton ouvre l’aide, la bande dit quoi faire');
  await q.mouse.click(200, 190); await q.waitForTimeout(300);
  dit(await q.evaluate(() => !document.getElementById('aideBulle').hidden && document.getElementById('home').offsetParent !== null), 'sans mémoire : l’aide explique, rien ne s’ouvre');
  await q.evaluate(() => aideBascule(false)); await q.setViewportSize({width:375, height:667}); await q.waitForTimeout(300); await q.screenshot({path:'sans-memoire-375.png'});
  dit(await q.evaluate(() => { const r = document.querySelector('#home .aideB').getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(document.querySelector('#home h1')); const L = [...g.getClientRects()]; return L.length >= 1 && L.every(x => Math.abs(x.top - L[0].top) < 3) && Math.max(...L.map(x => x.right)) <= r.left; }), 'sans mémoire, petit téléphone : le titre tient encore sur une ligne');
  await c2.close();
  console.log(`\n${ok} ok, ${ko} ratés · erreurs : ${errs.length ? errs.slice(0, 4).join(' | ') : 'aucune'}`); await b.close(); })();
