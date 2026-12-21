const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const errs = [];
  // 1. le cas de la capture : 414×715, feuille d'outils réduite ou non
  for(const [W, H, outil] of [[414, 715, true], [414, 715, false], [375, 667, true]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:true, isMobile:true, deviceScaleFactor:1}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(600);
    if(outil){ await p.evaluate(() => { __P.fenOutil('solde', 'ici'); __P.FE.etat = 'bas'; __P.range(); }); await p.waitForTimeout(300); }
    const nom = `vues7/cas-${W}-${outil ? 'o' : 'n'}`; await p.screenshot({path:nom + '-1.png'});
    const bt = p.locator('#ans button', {hasText:'Entre les deux'}); await bt.tap(); await p.waitForTimeout(900); await p.screenshot({path:nom + '-2.png'});
    console.log(nom, await p.evaluate(() => { const M = document.getElementById('milieu'), r = x => { const e = document.querySelector(x); if(!e) return null; const R = e.getBoundingClientRect(), m = M.getBoundingClientRect(); return [Math.round(R.top - m.top), Math.round(R.bottom - m.top)]; }; const C = document.getElementById('cadre');
      return JSON.stringify({mH:M.clientHeight, mSH:M.scrollHeight, scroll:M.scrollTop, scene:r('#scene'), note:r('#note'), cl:C.className, vues:[...document.querySelectorAll('#lieVues .vue')].map(v => v.dataset.vue || v.className), dock:[...document.querySelectorAll('#lieDock .dv')].map(d => d.dataset.vue + (d.classList.contains('att') ? '*' : '') + (d.classList.contains('nepeut') ? '!' : ''))}); }));
    await c.close(); }
  // 2. chaque vue avec 7,4 — puis d'autres nombres durs
  const c = await b.newContext({viewport:{width:414, height:896}, hasTouch:true, isMobile:true, deviceScaleFactor:2}), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300); await p.evaluate(() => { __P.scene(4, 0); }); await p.waitForTimeout(500); await p.locator('#ans button', {hasText:'Entre les deux'}).tap(); await p.waitForTimeout(600);
  const cas = [[74, 10], [23, 4], [125, 100], [7, 2], [1234, 1000], [12, 1], [305, 100], [-3, 4], [50, 3]];
  for(const [a, q] of cas){ for(const id of ['carre', 'barre', 'pizza', 'bouteille', 'droite', 'tableau', 'ecrit', 'pieces']){
      const r = await p.evaluate(([a, q, id]) => { const L = __P.lie; const k = L.conf(); k.dock = [id]; k.ouv = [id]; L.ecris(k); L.libre = {a, b:q}; L.maj(); const K = L.cartes[id]; return {rien:!!(K && K.api.rien), txt:K ? K.el.textContent.replace(/\s+/g, ' ').slice(0, 90) : 'pas de carte'}; }, [a, q, id]);
      await p.waitForTimeout(60); const el = p.locator('#lieVues .vue').first(); if(await el.count()) await el.screenshot({path:`vues7/v-${a}_${q}-${id}.png`}); console.log(`${a}/${q} ${id}: ${r.rien ? 'NE PEUT PAS' : 'ok'} — ${r.txt}`); } }
  await c.close(); console.log('erreurs', errs.length, errs.slice(0, 3)); await b.close(); })();
