// Pour chaque page d'un chapitre : que montrent les vues liées, et suivent-elles ?
const { chromium } = require('playwright');
(async () => {
  const ci = +(process.argv[2] || 0), vues = (process.argv[3] || 'barre,bouteille').split(','), dir = process.argv[4] || 'lien1';
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 414, height: 896 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('file:///home/user/jeu-fractions/parts-et-virgules.html?test');
  await p.waitForFunction(() => window.__P && window.__P.CH);
  const n = await p.evaluate(ci => window.__P.CH[ci].scenes.length, ci);
  const id = await p.evaluate(ci => window.__P.CH[ci].id, ci);
  await p.evaluate(([id, vues]) => { const s = window.__P.save; s.lie = s.lie || {}; s.lie.c = s.lie.c || {}; s.lie.c[id] = { dock: vues, ouv: vues }; }, [id, vues]);
  for (let i = 0; i < n; i++) {
    await p.evaluate(([ci, i]) => { window.__P.scene(ci, i); }, [ci, i]);
    await p.waitForTimeout(450);
    const e = await p.evaluate(() => { const L = window.__P.lie; return { ask: document.getElementById('ask').textContent.slice(0, 70), mot: document.getElementById('lieMot').textContent, D: L.D.map(q => `${q.a}/${q.b}` + (q.tout ? ` tout${q.tout}` : '') + (q.secret ? ' secret' : '')), L: L.L.length, recoit: !!L.recoit, voile: L.voile(), caps: [...document.querySelectorAll('#lieVues .vue')].map(v => v.dataset.vue + ' : ' + (v.querySelector('.vcap') || {}).textContent) }; });
    console.log(`${ci}.${i + 1} | ${e.ask}\n     lu:${e.L} reçoit:${e.recoit} voile:${e.voile} D:${e.D.join(' ; ')} | « ${e.mot} » | ${e.caps.join(' | ')}`);
    await p.screenshot({ path: `${dir}/c${ci}-p${i + 1}.png` });
  }
  await b.close();
})();
