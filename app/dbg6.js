const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  console.log(await p.evaluate(ci => { const C = __P.CH[ci], o = __P.PONTS[C.id][1].oeil, L = sp => JSON.stringify(sp.txt || sp.lignes || sp.type).length, lg = q => L(q.g) + L(q.d), tri = v => o.paires.filter(q => !!q.pareil === v).sort((a, c) => lg(c) - lg(a));
      const vu = {}, uniq = L => L.filter(q => { const k = JSON.stringify(q.g); if(vu[k]) return false; vu[k] = 1; return true; }).slice(0, 5); const a = uniq(tri(true)), n = uniq(tri(false)); o.paires = a.concat(n); const P = __P.oeilPaires(o); return JSON.stringify([a.length, n.length, P.length, o.paires.map(q => q.pareil)]); }, 7));
  await b.close(); })();
