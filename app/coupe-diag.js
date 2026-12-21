const { chromium } = require('playwright');
(async () => {
  const f = process.argv[2], H = +(process.argv[3] || 700);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: H } });
  await p.goto('file://' + f + '?test'); await p.waitForFunction(() => window.__P && window.__P.CH);
  await p.evaluate(() => { const s = window.__P.save; s.lie = { c: { part: { dock: ['pizza', 'barre', 'bouteille'], ouv: ['barre', 'bouteille'] } } }; window.__P.scene(0, 0); }); await p.waitForTimeout(500);
  const d = () => p.evaluate(() => { const sv = document.getElementById('scene'), bb = sv.getBBox(), r = sv.getBoundingClientRect(), L = window.__P.lie; return { vb: sv.getAttribute('viewBox'), bbox: [Math.round(bb.y), Math.round(bb.y + bb.height)], crop: L.crop, px: Math.round(r.width) + '×' + Math.round(r.height), maxH: sv.style.maxHeight, par: sv.getAttribute('preserveAspectRatio'), cadre: document.getElementById('cadre').className, css: getComputedStyle(sv).overflow }; });
  console.log('avant', JSON.stringify(await d()));
  await p.locator('#ans button').first().click(); await p.waitForTimeout(900);
  console.log('après', JSON.stringify(await d())); await p.screenshot({ path: 'coupe1/diag.png' });
  // le dessin réel dépasse-t-il de la zone visible du svg ?
  console.log(JSON.stringify(await p.evaluate(() => { const sv = document.getElementById('scene'), R = sv.getBoundingClientRect(); let haut = 1e9, bas = -1e9; sv.querySelectorAll('circle,rect,path,text,line').forEach(x => { const q = x.getBoundingClientRect(); if(!q.width && !q.height) return; if(getComputedStyle(x).opacity === '0' || getComputedStyle(x).display === 'none') return; haut = Math.min(haut, q.top); bas = Math.max(bas, q.bottom); }); return { svg: [Math.round(R.top), Math.round(R.bottom)], dessin: [Math.round(haut), Math.round(bas)] }; })));
  await b.close();
})();
