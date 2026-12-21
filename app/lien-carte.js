// Carte du lien : pour chaque page, la leçon publie-t-elle un nombre ? peut-elle suivre une vue ?
const { chromium } = require('playwright');
(async () => {
  const f = process.argv[2] || '/home/user/jeu-fractions/parts-et-virgules.html';
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 896 } });
  p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file://' + f + '?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
  const CH = await p.evaluate(() => window.__P.CH.map(c => [c.id, c.scenes.length]));
  let T = { rien: 0, un: 0, deux: 0, voile: 0, n: 0 };
  for (let ci = 0; ci < CH.length; ci++) { const [id, n] = CH[ci]; let l = '';
    for (let i = 0; i < n; i++) { await p.evaluate(([ci, i]) => { window.__P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(260);
      const e = await p.evaluate(() => { const L = window.__P.lie; return { conf: !!L.conf(), lu: L.L.length, r: !!L.recoit, v: L.voile(), pari: L.pari, moi: L.moi }; });
      const k = !e.conf ? '·' : e.pari || e.moi ? 'p' : !e.lu ? '0' : e.r ? '2' : e.lu > 1 ? 'n' : '1'; l += k; T.n++; if (k === '0') T.rien++; else if (k === '1' || k === 'n') T.un++; else if (k === '2') T.deux++; else if (k === 'p') T.voile++; }
    console.log(String(ci).padStart(2) + ' ' + id.padEnd(11) + l); }
  console.log(JSON.stringify(T)); await b.close();
})();
