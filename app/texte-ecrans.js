// Robot « relecture » des écrans hors leçon : accueil, boîte à outils, les 19 outils, régler, choisir les vues, l'aide, l'écran de fin. À plusieurs largeurs.
const { chromium } = require('playwright');
const F = process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html', DIR = process.argv[3] || '';
(async () => { const b = await chromium.launch(); let pb = 0, ecrans = 0, blocs = 0; const errs = [], par = {};
  for(const [W, H] of (process.env.TAILLES ? JSON.parse(process.env.TAILLES) : [[414, 720], [320, 568], [768, 1024], [1280, 800]])){ const p = await b.newPage({viewport:{width:W, height:H}}); p.on('pageerror', e => errs.push(String(e))); await p.addInitScript(require('./texte-lib.js'));
    await p.goto('file://' + F + '?test'); await p.waitForFunction(() => window.__P && window.__P.CH); await p.waitForTimeout(200);
    const vois = async (etat, racine) => { await p.waitForTimeout(160); const r = await p.evaluate(rc => window.__texteTout(rc), racine || 'body'); ecrans++; blocs += r.blocs; const vus = new Set();
      r.out.forEach(x => { if(vus.has(x)) return; vus.add(x); pb++; console.log(`${W}×${H} · ${etat} · ${x}`); const k = x.split(' · ')[1].split(' : ')[0]; par[k] = (par[k] || 0) + 1; });
      if(DIR && r.out.length) await p.screenshot({path:`${DIR}/x-${W}x${H}-${etat.replace(/[^a-z0-9]+/gi, '-')}.png`}); };
    const clic = async sel => { const l = p.locator(sel).first(); if(!(await l.count()) || !(await l.isVisible())) return false; try { await l.click({timeout:1500}); } catch(e){ return false; } await p.waitForTimeout(180); return true; };
    await vois('accueil');
    if(await clic('#home .ouvreBoite')){ await vois('boîte à outils', '#tiroir'); await clic('#tiroirFermer'); }
    await p.evaluate(() => { aideBascule(true); }); await vois('accueil + aide'); await p.evaluate(() => { aideBascule(false); });
    // la fin d'un chapitre
    const nF = await p.evaluate(() => typeof __P.finChap === 'function');
    // la leçon : régler, choisir les vues, une bulle d'aide
    await p.evaluate(() => { __P.scene(4, 1); }); await p.waitForTimeout(350); await vois('leçon 5.2', '#play');
    if(await clic('#regler')){ await vois('régler', '#regl'); await clic('#reglFermer'); }
    if(await clic('#liePlus')){ await vois('choisir les vues', '#lieChoix'); await p.keyboard.press('Escape'); }
    await p.evaluate(() => { aideBascule(true); }); for(const s of ['#refaire', '#regler', '#lieLien', '#liePlus', '#voix', '#quitter']){ if(await clic(s)) await vois('bulle d’aide ' + s, '#aideUI'); } await p.evaluate(() => { aideBascule(false); });
    // chaque outil, seul
    const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id));
    for(const id of ids){ await p.evaluate(id => { __P.ouverts.slice().forEach(o => __P.fermeOutil(o.id)); __P.fenOutil(id, 'ici'); __P.range(); if(__P.modeF()){ __P.FE.etat = 'haut'; __P.range(); } }, id); await p.waitForTimeout(300); await vois('outil ' + id, '#feuille:not([hidden]), .fen[data-id="' + id + '"], #bureau'); }
    await p.close(); }
  console.log(`\nRELECTURE DES ÉCRANS : ${ecrans} écrans · ${blocs} blocs de texte · ${pb} ligne(s) mal coupée(s) · erreurs : ${errs.length ? errs.slice(0, 3) : 'aucune'}`); Object.entries(par).sort((a, c) => c[1] - a[1]).forEach(([k, v]) => console.log(`  ${v} × ${k}`));
  await b.close(); })();
