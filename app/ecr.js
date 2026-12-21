// Quelques écrans hors leçon, pour les regarder moi-même
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for (const [W, H] of [[414, 720], [1280, 800]]) { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERREUR', e.message));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(900); const sh = n => p.screenshot({ path: `ecr5/${W}-${n}.png` });
    await sh('1-accueil'); await p.evaluate(() => window.scrollTo(0, 99999)); await p.evaluate(() => { const h = document.getElementById('home'); h.scrollTop = 99999; }); await p.waitForTimeout(200); await sh('2-accueil-bas');
    await p.evaluate(() => { window.__P.scene(2, 6); }); await p.waitForTimeout(700); await p.evaluate(() => window.__P.fenOutil('couper', 'ici')); await p.waitForTimeout(900); await sh('3-outil');
    await p.evaluate(() => window.__P.fermeOutil && [...window.__P.ouverts].forEach(o => window.__P.fermeOutil(o.id || o))); await p.waitForTimeout(400);
    await p.evaluate(() => window.aideBascule(true)); await p.waitForTimeout(500); await p.locator('#nav button').nth(2).click({ force: true }).catch(() => {}); await p.waitForTimeout(600); await sh('4-aide'); await p.evaluate(() => window.aideBascule(false));
    await p.evaluate(() => { window.__P.scene(4, 2); }); await p.waitForTimeout(900); await sh('5-virgule'); await p.close(); }
  await b.close(); })();
