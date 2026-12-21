const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  for(const [nom, W, H, touch] of [['tel', 414, 720, true], ['pc', 1366, 800, false]]){ const c = await b.newContext({viewport:{width:W, height:H}, hasTouch:touch}), p = await c.newPage();
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400); await p.evaluate(() => { __P.scene(1, 1); }); await p.waitForTimeout(400);
    await p.evaluate(() => { __P.fenOutil('egales', 'ici'); }); await p.waitForTimeout(500);
    console.log('=====', nom); console.log(await p.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
      const out = []; const walk = (e, d) => { if(!vis(e) || d > 9) return; const cls = typeof e.className === 'string' ? e.className : (e.className.baseVal || ''); if(e.tagName === 'svg'){ out.push('  '.repeat(d) + 'svg.' + cls); return; }
        out.push('  '.repeat(d) + e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls ? '.' + cls.trim().replace(/\s+/g, '.') : '') + [...e.attributes].filter(a => a.name.startsWith('data-') || a.name === 'aria-label').map(a => `[${a.name}=${a.value.slice(0, 40)}]`).join('') + (e.children.length ? '' : ' «' + e.textContent.trim().slice(0, 30) + '»')); [...e.children].forEach(x => walk(x, d + 1)); };
      [...document.body.children].forEach(x => { if(x.id !== 'bureau' || true) walk(x, 0); }); return out.filter(l => !/section#home|#chaps|button\.chap/.test(l)).join('\n'); }));
    await p.screenshot({path:`inv2/${nom}-egales.png`}); await c.close(); }
  await b.close(); })();
