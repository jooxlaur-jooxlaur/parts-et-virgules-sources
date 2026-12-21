const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); for(const [W, H] of [[414, 896], [390, 844], [768, 1024], [1280, 800], [1024, 768]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:W < 1000, isMobile:W < 1000}), p = await c.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
    let n = 0, g = 0, deb = 0; const ou = [];
    for(const ci of [0, 1, 2, 4, 5, 10]){ const N = await p.evaluate(ci => __P.CH[ci].scenes.length, ci); for(let i = 0; i < Math.min(N, 6); i++){ await p.evaluate(([ci, i]) => { __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(350);
        const r = await p.evaluate(() => { const L = __P.lie, k = L.conf(); if(!k) return null; if(!k.ouv.length){ k.ouv = [k.dock[0]]; L.ecris(k); L.maj(); } const M = document.getElementById('milieu'), P = document.getElementById('play'); return {g:document.getElementById('cadre').classList.contains('grand'), v:L.voile(), d:Math.max(M.scrollHeight - M.clientHeight, P.scrollHeight - P.clientHeight)}; });
        if(!r || r.v) continue; n++; if(r.g){ g++; ou.push(ci + '.' + i); } if(r.d > 6) deb++; } }
    console.log(`${W}×${H} : ${n} pages avec vues, ${g} où la vue grandit [${ou.slice(0, 8)}], ${deb} qui débordent`); await c.close(); } await b.close(); })();
