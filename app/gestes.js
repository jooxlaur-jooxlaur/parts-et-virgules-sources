// Les gestes des nouveaux dessins, à la vraie souris puis au doigt (toucher simulé), sur 4 tailles d'écran.
const { chromium } = require('playwright');
const VUES = [['tel 414x720', 414, 720, true], ['tel 414x896', 414, 896, true], ['tablette 768x1024', 768, 1024, true], ['tablette 1024x768', 1024, 768, true], ['PC 1440x900', 1440, 900, false]];
(async () => { const b = await chromium.launch(); let ko = 0; const dit = (ok, t) => { if(!ok) ko++; console.log((ok ? '  ok  ' : '  RATÉ ') + t); };
  for(const [nom, w, hh, touch] of VUES){ console.log('== ' + nom);
    const ctx = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); const cdp = await ctx.newCDPSession(p);
    const ou = (x, y) => p.evaluate(([x, y]) => { const sv = document.getElementById('scene'), q = sv.createSVGPoint(); q.x = x; q.y = y; const r = q.matrixTransform(sv.getScreenCTM()); return [r.x, r.y]; }, [x, y]);
    const trouve = async (ci, test) => { const n = await p.evaluate(ci => __P.CH[ci].scenes.length, ci); for(let i = 0; i < n; i++){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(250); if(await p.evaluate(test)) return i; } return -1; };
    const tire = async (x1, y1, x2, y2, doigt) => { const [a, b1] = await ou(x1, y1), [c, d] = await ou(x2, y2);
      if(!doigt){ await p.mouse.move(a, b1); await p.mouse.down(); await p.mouse.move((a + c)/2, (b1 + d)/2, {steps:4}); await p.mouse.move(c, d, {steps:4}); await p.mouse.up(); }
      else { await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:a, y:b1}]}); for(let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:a + (c - a)*i/6, y:b1 + (d - b1)*i/6}]}); await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); }
      await p.waitForTimeout(120); };
    const CI = await p.evaluate(() => Object.fromEntries(__P.CH.map((c, i) => [c.id, i])));
    for(const doigt of (touch ? [false, true] : [false])){ const m = doigt ? 'doigt' : 'souris';
      /* 1. glisse-nombre : une colonne de large = une glissade */
      let i = await trouve(CI.fois10, () => !!(__P.S().at && __P.S().at.lit && !document.querySelector('#ans button[disabled]')));
      if(i < 0) dit(false, 'glisse-nombre introuvable'); else { const W = await p.evaluate(() => +document.querySelector('#scene .gcol').getAttribute('width'));
        await p.evaluate(() => __P.S().at.pose(0)); await tire(170, 130, 170 - W, 130, doigt); const k1 = await p.evaluate(() => __P.S().at.k()); await tire(170, 130, 170 + 2*W, 130, doigt); const k2 = await p.evaluate(() => __P.S().at.k());
        dit(k1 === 1 && k2 === -1, `${m} · glisse-nombre (page ${i + 1}) : 1 colonne à gauche → ${k1} (attendu 1), puis 2 à droite → ${k2} (attendu −1) · lu : ${await p.evaluate(() => __P.S().at.lit())}`);
        const sy = await p.evaluate(() => document.getElementById('milieu').scrollTop + window.scrollY); dit(sy === 0, `${m} · la page n'a pas défilé pendant le geste (${sy})`); }
      /* 2. aligner les virgules */
      i = await trouve(CI.addvirgule, () => [...document.querySelectorAll('#outils button')].some(x => x.textContent.includes('Gauche')));
      if(i < 0) dit(false, 'aligne introuvable'); else { await p.evaluate(() => __P.S().at.pose(2)); await tire(200, 142, 200 - 36*2, 142, doigt); const k = await p.evaluate(() => __P.S().at.k()); dit(k === 0, `${m} · aligner (page ${i + 1}) : 2 colonnes à gauche → ${k} (attendu 0), ok() = ${await p.evaluate(() => __P.S().at.ok())}`); }
      /* 3. la ligne des relatifs */
      i = await trouve(CI.relatifs, () => !!(__P.S().at && __P.S().at.val));
      if(i < 0) dit(false, 'ligne relatifs introuvable'); else { const [min, max] = await p.evaluate(() => { const t = [...document.querySelectorAll('#scene text')].map(x => x.textContent.replace('−', '-')).filter(x => /^-?\d+$/.test(x)).map(Number); return [Math.min(...t), Math.max(...t)]; });
        const px = v => 30 + 280*(v - min)/(max - min); await tire(px(await p.evaluate(() => __P.S().at.val())), 160, px(-2), 160, doigt); const v = await p.evaluate(() => __P.S().at.val()); dit(v === -2, `${m} · ligne des relatifs (page ${i + 1}, de ${min} à ${max}) : tirer jusqu'à −2 → ${v}`); }
      /* 4. le rectangle : toucher une rangée */
      i = await trouve(CI.multiplier, () => !!(__P.S().at && __P.S().at.d));
      if(i < 0) dit(false, 'rectangle introuvable'); else { await p.evaluate(() => __P.S().at.pose(4, 0)); const [x, y] = await ou(170, 62 + 190/8), [x2, y2] = await ou(170, 62 + 190*5/8);
        if(doigt){ await p.touchscreen.tap(x, y); await p.touchscreen.tap(x2, y2); } else { await p.mouse.click(x, y); await p.mouse.click(x2, y2); } await p.waitForTimeout(100);
        const c = await p.evaluate(() => __P.S().at.c()); dit(c === 2, `${m} · rectangle (page ${i + 1}) : toucher 2 rangées sur 4 → ${c} prises`); }
      /* 5. même coupe : le compteur recoupe les deux tablettes */
      i = await trouve(CI.addfrac, () => !!(__P.S().at && document.getElementById('plus') && !document.getElementById('plus').disabled && document.querySelectorAll('#scene .barre, #scene .part').length));
      if(i < 0) dit(false, 'même coupe introuvable'); else { const n0 = await p.locator('#nparts').textContent(); const pl = p.locator('#plus'); doigt ? await pl.tap() : await pl.click(); await p.waitForTimeout(150); const n1 = await p.locator('#nparts').textContent(); dit(+n1 === +n0 + 1, `${m} · même coupe (page ${i + 1}) : + → ${n0} puis ${n1}`); }
    }
    /* tout tient-il dans l'écran, sur chaque page des nouveaux chapitres ? */
    let deb = [];
    for(const id of ['fois10', 'arrondir', 'division', 'addvirgule', 'addfrac', 'multiplier', 'diviser', 'proportion', 'relatifs', 'puissances', 'brevet']){ const n = await p.evaluate(ci => __P.CH[ci].scenes.length, CI[id]);
      for(let i = 0; i < n; i++){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [CI[id], i]); await p.waitForTimeout(160);
        const r = await p.evaluate(() => { const M = document.getElementById('milieu'), sv = document.getElementById('scene').getBoundingClientRect(), W = innerWidth, H = innerHeight; const hors = [...document.querySelectorAll('#ans button, #next, #ask, #outils button')].filter(x => x.offsetParent && (x.getBoundingClientRect().right > W + 1 || x.getBoundingClientRect().bottom > H + 1 || x.getBoundingClientRect().left < -1)).length; return {deb:M.scrollHeight - M.clientHeight, svh:Math.round(sv.height), svw:Math.round(sv.width), hors, larg:document.documentElement.scrollWidth - W}; });
        if(r.deb > 6 || r.hors || r.larg > 0 || r.svh < 130) deb.push(`${id} p${i + 1} ${JSON.stringify(r)}`); } }
    dit(!deb.length, `chaque page des 11 nouveaux chapitres tient dans l'écran${deb.length ? ' — sauf : ' + deb.join(' ; ') : ''}`);
    dit(!errs.length, 'aucune erreur de page' + (errs.length ? ' : ' + errs.slice(0, 3) : '')); await ctx.close(); }
  console.log(ko ? `\n${ko} RATÉ(S)` : '\nTout est bon.'); await b.close(); })();
