const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({viewport:{width:414, height:720}, hasTouch:true}), p = await c.newPage();
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(400);
  console.log(await p.evaluate(() => __P.OUTILS.map(o => [o.id, o.t, o.d || o.s || '', Object.keys(o).join(',')].join(' | ')).join('\n')));
  await p.evaluate(() => { __P.scene(1, 1); }); await p.waitForTimeout(400);
  const ids = await p.evaluate(() => __P.OUTILS.map(o => o.id));
  for(const id of ids){ await p.evaluate(id => { __P.fenOutil(id, 'ici'); }, id); await p.waitForTimeout(300);
    console.log(id + ' :: ' + await p.evaluate(id => { const f = document.querySelector(`.fen[data-id="${id}"]`); if(!f) return 'PAS DE FEN'; const sv = f.querySelector('.ovisu svg'); return [...f.querySelectorAll('.octl > *, .octl .st small, .otxt button, .ob > button')].map(e => e.tagName.toLowerCase() + '.' + (e.className || '') + '«' + (e.getAttribute('aria-label') || e.textContent.trim().slice(0, 40)) + '»').join(' ; ') + ' || svg.' + (sv ? sv.className.baseVal : '-') + ' handlers:' + (sv ? ['onpointerdown', 'onclick'].filter(k => sv[k]).join(',') : ''); }, id));
    await p.evaluate(id => { __P.fermeOutil(id); }, id); await p.waitForTimeout(80); }
  await b.close(); })();
