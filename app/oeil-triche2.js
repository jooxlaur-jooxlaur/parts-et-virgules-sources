// le tricheur des 12 chapitres de calcul : peut-on avoir 9/10 au Coup d'œil sans faire le calcul ?
// Chaque ruse est essayée dans les deux sens (« → pareil » et « → pas pareil »). On regarde la part des séries à 9/10 ou plus.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(300);
  const R = await p.evaluate(() => { const out = {}, N = 4000;
    const t = sp => sp.type !== 'ecrit' ? '#' : sp.lignes ? sp.lignes.map(l => Array.isArray(l) ? l.map(x => Array.isArray(x) ? x.join('/') : x).join(' ') : l).join(' | ') : Array.isArray(sp.txt) ? sp.txt.map(x => Array.isArray(x) ? x.join('/') : x).join(' ') : String(sp.txt || sp.a + '/' + sp.b);
    const nbs = s => (s.replace(/(\d) (\d{3})/g, '$1$2').replace(/−/g, '-').match(/-?\d+(?:,\d+)?(?:\/\d+)?/g) || []).map(x => { const [a, c] = x.replace(',', '.').split('/'); return c ? a/c : +a; });
    const RUSES = {
      'un dessin':        q => q.g.type !== 'ecrit' || q.d.type !== 'ecrit',
      'zéro à la fin':    q => /,\d*0$/.test(t(q.g)) || /,\d*0$/.test(t(q.d)),
      'résultat plus grand que le 1er nombre': q => { const a = nbs(t(q.g)), c = nbs(t(q.d)); return a.length && c.length ? c[c.length - 1] > a[0] : false; },
      'résultat plus long': q => t(q.d).length > t(q.g).length,
      'un signe moins à droite': q => /−/.test(t(q.d)),
      'une fraction à droite': q => /\//.test(t(q.d)),
      'mêmes chiffres (sans les zéros)': q => t(q.g).replace(/[^1-9]/g, '').split('').sort().join('') === t(q.d).replace(/[^1-9]/g, '').split('').sort().join(''),
      'résultat entier':  q => /^[^,\/]*$/.test(t(q.d)) };
    for(const id of Object.keys(__P.PONTS)){ const o = __P.PONTS[id][1].oeil; if(!o.paires) continue;
      const st = {mal:0, trois:0, hasard:0, memoire:0}, sc = {}, n9 = {}; for(const k in RUSES){ sc[k] = 0; sc['non ' + k] = 0; n9[k] = 0; n9['non ' + k] = 0; } n9.hasard = 0; n9.memoire = 0; n9['toujours pareil'] = 0;
      for(let i = 0; i < N; i++){ const P = __P.oeilPaires(o); if(P.length !== 10 || P.filter(q => q.pareil).length !== 5) st.mal++;
        const vus = {}; let h = 0, m = 0; P.forEach(q => { const c = JSON.stringify(q.g); vus[c] = (vus[c] || 0) + 1; }); if(Object.values(vus).some(v => v > 2)) st.trois++;
        /* la mémoire : au 2e passage d'un même calcul, on répond le contraire de ce qui était vrai la 1re fois (le jeu dit « Juste » ou « Raté ») ; sinon au hasard */
        const su = {}; P.forEach(q => { const c = JSON.stringify(q.g); if(c in su){ if((!su[c]) === q.pareil) m++; } else { if((Math.random() < .5) === q.pareil) m++; su[c] = q.pareil; } if((Math.random() < .5) === q.pareil) h++; });
        st.hasard += h; st.memoire += m; if(h >= 9) n9.hasard++; if(m >= 9) n9.memoire++;
        for(const k in RUSES){ let s = 0; P.forEach(q => { if(!!RUSES[k](q) === q.pareil) s++; }); sc[k] += s; sc['non ' + k] += 10 - s; if(s >= 9) n9[k]++; if(10 - s >= 9) n9['non ' + k]++; } }
      const pire = Object.keys(n9).sort((a, c) => n9[c] - n9[a]).slice(0, 3).map(k => k + ' : ' + (100*n9[k]/N).toFixed(1) + ' % des séries à 9+' + (sc[k] !== undefined ? ' (moy. ' + (sc[k]/N).toFixed(1) + ')' : ''));
      out[id] = {paires:o.paires.length, mal:st.mal, trois:st.trois, hasard:(st.hasard/N).toFixed(2), memoire:(st.memoire/N).toFixed(2), max9:Math.max(...Object.values(n9))/N, pire}; }
    return out; });
  let alerte = 0; for(const id of Object.keys(R)){ const r = R[id]; if(r.max9 > .1 || r.mal || r.trois) alerte++; console.log((r.max9 > .1 || r.mal || r.trois ? 'ALERTE ' : 'ok     ') + id, JSON.stringify(r)); }
  console.log('alertes', alerte, 'erreurs', errs.length); await b.close(); })();
