// liste toutes les paires écrites du Coup d'œil (12 chapitres de calcul), pour les vérifier une à une
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const R = await p.evaluate(() => { const out = {}, t = sp => sp.type === 'ecrit' ? (sp.lignes ? sp.lignes.map(l => Array.isArray(l) ? l.map(x => Array.isArray(x) ? x.join('/') : x).join(' ') : l).join(' | ') : Array.isArray(sp.txt) ? sp.txt.map(x => Array.isArray(x) ? x.join('/') : x).join(' ') : sp.txt || sp.a + '/' + sp.b) : '[' + sp.type + ' ' + sp.a + '/' + sp.b + (sp.n !== undefined ? ' n' + sp.n : '') + (sp.U ? ' U' + sp.U : '') + ']';
    for(const id of Object.keys(__P.PONTS)){ const o = __P.PONTS[id][1].oeil; if(!o.paires) continue; out[id] = o.paires.map(q => (q.pareil ? '= ' : '≠ ') + t(q.g) + '  ~  ' + t(q.d) + '   «' + (q.nom || '') + '»'); }
    return out; });
  for(const id of Object.keys(R)){ console.log('\n' + id + '  (' + R[id].filter(x => x[0] === '=').length + ' pareil, ' + R[id].filter(x => x[0] !== '=').length + ' non)'); R[id].forEach(l => console.log('  ' + l)); }
  console.log('erreurs', errs.length); await b.close(); })();
