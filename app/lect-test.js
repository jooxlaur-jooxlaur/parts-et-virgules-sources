/* « Lecture facile » : les pages tiennent-elles encore ? On compare chaque page avec et sans. */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const errs = []; let pages = 0, pire = 0; const neuf = [], casse = [];
  for(const [nom, vp] of [['tel', {width:414, height:720}], ['petit', {width:375, height:667}]]){ const p = await b.newPage({viewport:vp}); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test'); await p.waitForTimeout(500);
    const N = await p.evaluate(() => __P.CH.map(c => (c.scenes || []).length));
    const mes = () => p.evaluate(() => { const m = document.getElementById('milieu'), W = document.documentElement.clientWidth; const large = [...document.querySelectorAll('#ask, #note, #ans button, #vif')].filter(e => e.getBoundingClientRect().right > W + 1 || e.scrollWidth > e.clientWidth + 2).map(e => e.id || e.textContent.trim().slice(0, 30)); return {d:Math.max(0, m.scrollHeight - m.clientHeight), large, bw:document.documentElement.scrollWidth - W}; });
    for(let ci = 0; ci < N.length; ci++) for(let i = 0; i < N[ci]; i++){ await p.evaluate(([ci, i]) => { document.documentElement.classList.remove('lectFacile'); __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(200); const A = await mes();
      await p.evaluate(([ci, i]) => { document.documentElement.classList.add('lectFacile'); __P.scene(ci, i); }, [ci, i]); await p.waitForTimeout(200); const B = await mes(); pages++;
      if(B.d > A.d + 2){ neuf.push(`${nom} ch ${ci} page ${i} : dépasse de ${B.d} px (avant ${A.d})`); pire = Math.max(pire, B.d); }
      if(B.large.length > A.large.length || B.bw > 1) casse.push(`${nom} ch ${ci} page ${i} : sort sur le côté → ${B.large.join(', ')} ${B.bw}`); }
    await p.close(); }
  console.log(`${pages} pages comparées · pages qui dépassent en plus : ${neuf.length} (pire : ${pire} px) · textes qui sortent sur le côté : ${casse.length} · erreurs : ${errs.length ? errs.slice(0, 3).join(' | ') : 'aucune'}`);
  neuf.slice(0, 40).forEach(l => console.log('  ' + l)); casse.slice(0, 20).forEach(l => console.log('  CÔTÉ ' + l));
  await b.close(); })();
