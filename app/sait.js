const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const R = await p.evaluate(() => { const d = document.createElement('div'); return __P.CH.map((C, i) => i + ' ' + C.id + ' [' + C.scenes.length + 'p, défi ' + (typeof C.defi === 'function' ? 'fn' : C.defi.length) + ', seuil ' + C.seuil + '] ' + C.t + '\n' + (C.sait || []).map(x => { d.innerHTML = x; return '   · ' + d.textContent; }).join('\n')).join('\n'); });
  console.log(R); await b.close(); })();
