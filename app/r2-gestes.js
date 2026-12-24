// Les gestes des dessins, à la souris puis au doigt (vrais événements tactiles), sur 5 tailles d'écran.
// Promesses : 1. tirer les chiffres d'une colonne = un rang ; 2. la page ne défile pas pendant un geste ; 3. aligner les virgules en tirant ;
// 4. tirer le pion sur la ligne des relatifs ; 5. toucher les rangées du rectangle ; 6. + recoupe la tablette ; 7. chaque page tient dans l'écran, dessin pas écrasé.
// node r2-gestes.js [page.html]
const { chromium } = require('playwright'); const path = require('path');
const PAGE = 'file://' + path.resolve(process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html') + '?test';
const VUES = [['tel 414x720', 414, 720, true], ['tel 414x896', 414, 896, true], ['tablette 768x1024', 768, 1024, true], ['tablette 1024x768', 1024, 768, true], ['PC 1440x900', 1440, 900, false]];
let ok = 0, ko = 0; const dit = (c, t) => { c ? ok++ : ko++; console.log((c ? 'ok   ' : 'RATÉ ') + t); };
(async () => { const b = await chromium.launch(), errs = [];
  for(const [nom, w, hh, touch] of VUES){ console.log('== ' + nom);
    let ctx, p, cdp;
    // une page neuve pour la souris, puis pour le doigt ; et les touchers se testent AVANT les glissés : après 3 glissés simulés, le navigateur de test perd le premier toucher, même sur une page vide sans l'application (vérifié)
    const neuve = async () => { if(ctx) await ctx.close(); ctx = await b.newContext({viewport:{width:w, height:hh}, hasTouch:touch, isMobile:touch}); p = await ctx.newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e => errs.push(nom + ' : ' + String(e)));
      await p.goto(PAGE); await p.waitForFunction(() => window.__P && __P.CH); await p.waitForTimeout(500); cdp = await ctx.newCDPSession(p); };
    const ou = (x, y) => p.evaluate(([x, y]) => { const sv = document.getElementById('scene'), q = sv.createSVGPoint(); q.x = x; q.y = y; const r = q.matrixTransform(sv.getScreenCTM()); return [r.x, r.y]; }, [x, y]);
    const at = q => p.evaluate(q => { const A = __P.S().at; return A && typeof A[q] === 'function' ? A[q]() : undefined; }, q);
    // aller à une page par son identifiant (pas par son numéro : il change) ; attendre que le geste soit prêt
    const va = async (cid, id) => { const i = await p.evaluate(([cid, id]) => { const ci = __P.CH.findIndex(c => c.id === cid), i = __P.CH[ci].scenes.findIndex(s => String(s.id || s.k || '') === id); if(i >= 0) __P.scene(ci, i); return i; }, [cid, id]); if(i < 0) return 0;
      try { await p.waitForFunction(() => __P.S().at && [...document.querySelectorAll('#ans button')].some(x => /Valider/.test(x.textContent)), null, {timeout:20000}); } catch(e){ return 0; } await p.waitForTimeout(300); return i + 1; };
    // tirer d'un point du dessin à un autre (unités du dessin), un peu de biais ; rend le défilement maximal vu pendant le geste
    const defile = () => p.evaluate(() => Math.max(Math.abs(scrollY), Math.abs(visualViewport.pageTop), ...['milieu', 'play', 'fenLecon', 'bureau'].map(i => (document.getElementById(i) || {}).scrollTop || 0)));
    const tire = async (x1, y1, x2, y2, doigt) => { const [a, b1] = await ou(x1, y1), [c, d] = await ou(x2, y2); let S = await defile(); const S0 = S, N = 6;
      if(!doigt){ await p.mouse.move(a, b1); await p.mouse.down(); for(let i = 1; i <= N; i++){ await p.mouse.move(a + (c - a)*i/N, b1 + (d - b1)*i/N); S = Math.max(S, await defile()); } await p.mouse.up(); }
      else { await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:a, y:b1}]}); for(let i = 1; i <= N; i++){ await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:a + (c - a)*i/N, y:b1 + (d - b1)*i/N}]}); S = Math.max(S, await defile()); } await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); }
      await p.waitForTimeout(250); return Math.abs(Math.max(S, await defile()) - S0); };
    // toucher : un vrai appui de 60 ms, par le même canal que les glissés
    const tape = async (x, y) => { await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x, y}]}); await p.waitForTimeout(60); await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]}); };
    for(const doigt of (touch ? [false, true] : [false])){ const m = doigt ? 'doigt' : 'souris'; let n, D = [];
      await neuve();
      /* 4. le rectangle : toucher une rangée */
      n = await va('multiplier', '3'); if(!n) dit(false, m + ' · rectangle : page introuvable'); else { await p.evaluate(() => __P.S().at.pose(4, 0)); await p.waitForTimeout(150);
        const Y = await p.evaluate(() => { const R = [...document.querySelectorAll('#scene .c16c')].map(x => x.getBoundingClientRect()), ys = [...new Set(R.map(r => Math.round(r.top)))].sort((a, b) => a - b); return ys.map(y => { const r = R.find(q => Math.round(q.top) === y); return [r.left + r.width/2, r.top + r.height/2]; }); });
        for(const i of [0, 2]){ if(doigt) await tape(...Y[i]); else await p.mouse.click(...Y[i]); await p.waitForTimeout(120); } const c = await at('c'); dit(Y.length === 4 && c === 2, `${m} · rectangle (multiplier p${n}) : coupé en ${Y.length} rangées, en toucher 2 → ${c} prises`);
        if(doigt) await tape(...Y[0]); else await p.mouse.click(...Y[0]); await p.waitForTimeout(120); dit(await at('c') === 1, `${m} · rectangle : retoucher une rangée la rend`); if(doigt && w === 414 && hh === 896) await p.screenshot({path:'w/r2-gestes-rectangle.png'}); }
      /* 5. même coupe : le compteur recoupe vraiment la tablette */
      n = await va('addfrac', '2'); if(!n) dit(false, m + ' · même coupe : page introuvable'); else { const N = () => p.evaluate(() => [+document.getElementById('nparts').textContent, document.querySelectorAll('#scene .part').length]), a = await N(); const pl = p.locator('#plus'); doigt ? await pl.tap() : await pl.click(); await p.waitForTimeout(300); const c = await N();
        dit(c[0] === a[0] + 1 && c[1] > a[1], `${m} · même coupe (addfrac p${n}) : + → ${a[0]} puis ${c[0]} ; parts dessinées ${a[1]} puis ${c[1]} ; juste = ${await at('ok')}`); }
      /* 1. les chiffres glissent */
      n = await va('fois10', '3'); if(!n) dit(false, m + ' · chiffres qui glissent : page introuvable'); else {
        const g = await p.evaluate(() => { __P.S().at.pose(0); const C = [...document.querySelectorAll('#scene .gcol')].map(x => +x.getAttribute('width')), y = +document.querySelector('#scene .gcol').getAttribute('y') + 30; return {W:C[0], y}; });
        D.push(await tire(200, g.y, 200 - g.W, g.y + 20, doigt)); const k1 = await at('k'), l1 = await at('lit'); D.push(await tire(130, g.y, 130 + 2*g.W, g.y + 20, doigt)); const k2 = await at('k'), l2 = await at('lit');
        dit(k1 === 1 && k2 === -1, `${m} · chiffres (fois10 p${n}) : 1 colonne à gauche → rang ${k1} (« ${l1} »), puis 2 à droite → rang ${k2} (« ${l2} ») ; attendu 1 puis −1`);
        dit(l1 === '10' && l2 === '0,1', `${m} · chiffres : le nombre écrit suit (10 puis 0,1) → ${l1} puis ${l2}`);
        if(doigt && w === 414 && hh === 896) await p.screenshot({path:'w/r2-gestes-chiffres.png'}); }
      /* 2. aligner les virgules */
      n = await va('addvirgule', 'seul'); if(!n) dit(false, m + ' · aligner : page introuvable'); else {
        const W = await p.evaluate(() => { const X = [...document.querySelectorAll('#scene .c14sep')].map(x => +x.getAttribute('x1')); return X[1] - X[0]; }); await p.evaluate(() => __P.S().at.pose(1)); D.push(await tire(230, 100, 230 - W, 118, doigt)); const k = await at('k'), o = await at('ok');
        await p.evaluate(() => __P.S().at.pose(-1)); D.push(await tire(130, 100, 130 + W, 118, doigt)); const k2 = await at('k');
        dit(k === 0 && o === true && k2 === 0, `${m} · aligner (addvirgule p${n}) : trop à droite, tirer d'1 colonne à gauche → ${k} ; trop à gauche, tirer à droite → ${k2} ; attendu 0 et 0, juste = ${o}`);
        const al = await p.evaluate(() => { const V = [...document.querySelectorAll('#scene .c14ch.v')].map(x => { const r = x.getBoundingClientRect(); return r.left + r.width/2; }); return V.length > 1 ? Math.abs(V[0] - V[1]) : 99; }); dit(al < 2, `${m} · aligner : à l'écran, les deux virgules sont l'une sous l'autre (écart ${al.toFixed(1)} px)`); }
      /* 3. la ligne des relatifs */
      n = await va('relatifs', '4'); if(!n) dit(false, m + ' · ligne des relatifs : page introuvable'); else {
        const px = v => p.evaluate(v => { const sv = document.getElementById('scene'), t = [...sv.querySelectorAll('text')].find(x => x.textContent.trim().replace('−', '-') === String(v)); const b = t.getBBox(), c = sv.querySelector('.c20p'); return [b.x + b.width/2, +c.getAttribute('cy')]; }, v), lu = () => p.locator('#nparts').textContent();
        const dep = await lu(), A = await px(-3), B = await px(-5), C = await px(2); D.push(await tire(A[0], A[1], B[0], B[1] + 25, doigt)); const v1 = await lu(); D.push(await tire(B[0], B[1], C[0], C[1] + 25, doigt)); const v2 = await lu();
        dit(dep === '−3' && v1 === '−5' && v2 === '2' && await at('ok'), `${m} · ligne des relatifs (p${n}) : le pion part de ${dep}, tiré à −5 → ${v1}, puis tiré à 2 → ${v2}, juste`);
        const P = await p.evaluate(() => { const c = document.querySelector('#scene .c20p').getBoundingClientRect(), t = [...document.querySelectorAll('#scene text')].find(x => x.textContent.trim() === '2').getBoundingClientRect(); return Math.abs(c.left + c.width/2 - t.left - t.width/2); }); dit(P < 4, `${m} · ligne : à l'écran, le pion est au-dessus du 2 (écart ${P.toFixed(1)} px)`); if(doigt && w === 414 && hh === 896) await p.screenshot({path:'w/r2-gestes-ligne.png'}); }
      dit(D.length && D.every(x => x === 0), `${m} · la page n'a pas défilé pendant les ${D.length} gestes (${D.join(' ')})`); }
    /* 6. tout tient-il dans l'écran, sur chaque page des 25 chapitres ? Le dessin est-il écrasé ?
       Avant, le dessin faisait toujours 300 unités de haut et devait garder 130 px : une échelle de 130/300. Maintenant les pages recadrent leur dessin (cadre) : on garde la même exigence, sur l'échelle. */
    const CH = await p.evaluate(() => __P.CH.map(c => [c.id, c.scenes.length])), deb = [], petit = []; let nb = 0, min = 9;
    for(let ci = 0; ci < CH.length; ci++) for(let i = 0; i < CH[ci][1]; i++){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(200); nb++;
      const r = await p.evaluate(() => { const M = document.getElementById('milieu'), sc = document.getElementById('scene'), sv = sc.getBoundingClientRect(), vb = sc.viewBox.baseVal, W = innerWidth, H = innerHeight;
        const hors = [...document.querySelectorAll('#ans button, #next, #ask, #outils button')].filter(x => x.getClientRects().length).filter(x => { const q = x.getBoundingClientRect(); return q.right > W + 1 || q.bottom > H + 1 || q.left < -1 || q.top < -1; }).map(x => (x.id || x.textContent).slice(0, 20)); return {deb:M.scrollHeight - M.clientHeight, svh:Math.round(sv.height), ech:+Math.min(sv.width/vb.width, sv.height/vb.height).toFixed(2), hors:hors.join('|'), larg:document.documentElement.scrollWidth - W}; });
      if(r.deb > 6 || r.hors || r.larg > 0) deb.push(`${CH[ci][0]} p${i + 1} ${JSON.stringify(r)}`); if(r.svh > 0){ min = Math.min(min, r.ech); if(r.ech < 130/300) petit.push(`${CH[ci][0]} p${i + 1} ${JSON.stringify(r)}`); } }
    dit(!deb.length, `chaque page des ${CH.length} chapitres tient dans l'écran (${nb} pages)${deb.length ? ' — sauf : ' + deb.join(' ; ') : ''}`);
    dit(!petit.length, `aucun dessin écrasé (échelle la plus petite : ${min})${petit.length ? ' — sauf : ' + petit.join(' ; ') : ''}`);
    await ctx.close(); }
  console.log(`\n${ok} ok, ${ko} ratés · erreurs : ${errs.length}`, errs.slice(0, 4).join(' | ')); await b.close(); process.exit(ko || errs.length ? 1 : 0); })().catch(e => { console.log('ÉCHEC', e); console.log(`\n${ok} ok, ${ko + 1} ratés · erreurs : robot arrêté`); process.exit(1); });
