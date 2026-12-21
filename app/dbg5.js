const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => { const out = {}; for(const id of Object.keys(__P.PONTS)){ const o = __P.PONTS[id][1].oeil; if(!o.paires) continue; const calc = new Set(o.paires.map(q => JSON.stringify(q.g))), cO = new Set(o.paires.filter(q => q.pareil).map(q => JSON.stringify(q.g))), cN = new Set(o.paires.filter(q => !q.pareil).map(q => JSON.stringify(q.g)));
    let min = 99, rep = 0; for(let i = 0; i < 2000; i++){ const P = __P.oeilPaires(o); min = Math.min(min, P.length); if(new Set(P.map(q => JSON.stringify(q.g))).size < P.length) rep++; } out[id] = {calculs:calc.size, avecOui:cO.size, avecNon:cN.size, min, seriesAvecRepetition:rep}; } return JSON.stringify(out, null, 0); }));
  await b.close(); })();
